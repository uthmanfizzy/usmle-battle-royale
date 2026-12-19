import test from 'node:test';
import assert from 'node:assert/strict';
import { weak, byMode, matchesExam, filterItems, lengthOf, prepare, mix, choices, ratingRequest } from '../src/gaps/retraining.js';

const row = (mode,id,rating='knowledge_gap',words=4) => ({mode,id,rating,q:'stem '.repeat(words),a:'answer'});
const filters = {ratings:weak,sizes:['short','medium','long'],query:''};
test('only weak, playable, distinct questions from each source are eligible', () => {
  const data = prepare([row('a',1,'fully_understood'),row('a',1),row('b',1),row('b',1),
    row('a',2,'long_term_memory'),row('a',3,'unrated'),row('a',4,'careless_miss'),
    row('a',5,'somewhat_know'), row('b',5,'lucky_guess'),{...row('b',6),a:''}]);
  assert.equal(data.missing,1);
  assert.deepEqual(data.items.map(q => q.key),['b:1','a:4','a:5','b:5']);
});
test('size filters use stem words and can intersect ratings, a range and a topic', () => {
  assert.deepEqual([40,41,100,101].map(lengthOf),['short','medium','medium','long']);
  const {items} = prepare([{...row('a',1,'knowledge_gap',101),system:'Cardiology',options:['long '.repeat(200)]},
    row('a',2,'lucky_guess',120),row('b',3)]);
  assert.deepEqual(filterItems(items,{...filters,sizes:['long'],ratings:['knowledge_gap'],query:'CARD',max:101,min:90}).map(i=>i.id),[1]);
  assert.equal(filterItems(items,{...filters,sizes:[]}).length,0);
});
test('300 Inner Circle plus 123 FA gaps split evenly, redistribute caps, never repeat', () => {
  const {items}=prepare(Array.from({length:423},(_,i)=>row(i<300?'inner_circle':'fa_hy_qs',i)));
  const pools=byMode(items);
  assert.equal(byMode(mix(pools,[],{},40,true)).get('inner_circle').length,20);
  const block=mix(pools,[],{fa_hy_qs:3},20,true);
  assert.equal(byMode(block).get('inner_circle').length,17);
  assert.equal(new Set(block.map(q=>q.key)).size,20);
  assert.equal(mix(pools,['inner_circle'],{},500,false).length,123);
  assert.equal(mix(pools,[],{inner_circle:'0',fa_hy_qs:'0'},40,true).length,0);
  assert.equal(mix(pools,[],{},500,true).length,423);
});
test('shuffle preserves original answer positions for grading and images, missing keys use recall', () => {
  const item={a:'right',options:['right','wrong','third']};
  assert.equal(choices(item,()=>0).find(o=>o.text===item.a).i,0);
  assert.equal(choices({...item,fixed:true})[0].text,'right');
  assert.deepEqual(choices({...item,a:'unknown'}),[]);
  assert.deepEqual(choices({...item,options:['right','right']}),[]);
});
test('each review writes through its original mode', () => {
  const request = mode => ratingRequest({mode,id:'1'},'fully_understood');
  assert.deepEqual(request('inner_circle'),['/api/fa-ratings',{mode:'inner_circle',question_id:'1',rating:'fully_understood'}]);
  assert.equal(request('journey_boss')[1].source,'boss');
  assert.equal(request('journey')[1].source,'journey');
  assert.equal(request('hy_flashcards')[0],'/api/hy-flashcards/1/rate');
  assert.equal(request('anki')[0],'/api/anki/cards/1/rate');
  assert.equal(request('amboss_qbank')[0],'/api/amboss-qbank/rate');
  assert.equal(ratingRequest({store:'medworld',mode:'clinical',id:'a/b'},weak[0])[0],'/api/medworld-questions/a%2Fb/rate');
});

test('exam selection scopes the mode list, counts and mixed blocks to the same questions', () => {
  const one = [row('journey',1),row('nbme_forms','nbme-s1-23-0'),row('past_usmle','s1-2023-07-1'),
    row('hy_words','hyw_1'),{...row('fa_hy_qs','endo-x'),step:1},row('medworld',1)];
  const two = [row('inner_circle',1),row('inner_circle_ca',1),row('inner_circle_ch',1),
    row('fa_algorithms',1),row('fa_journey',1),row('nbme_forms','nbme-13-0'),
    row('past_usmle','s2-2023-07-2'),row('hy_words','hyw2_1'),{...row('fa_hy_qs','ob-x'),step:2},
    {...row('anki',1),deckStep:'step2'}];
  const other = ['oet','saudi_mle','ore_lds','hy_flashcards','unknown'].map(mode=>row(mode,1));
  for (const [exam, expected] of [[1,one],[2,two]]) {
    const {items} = prepare([...one,...two,...other]);
    const pools = byMode(filterItems(items.filter(q=>matchesExam(q,exam)),filters));
    assert.deepEqual([...pools.keys()],expected.map(q=>q.mode));
    assert.deepEqual(new Set(mix(pools,[],{},100,true).map(q=>q.key)),new Set(prepare(expected).items.map(q=>q.key)));
  }
});
