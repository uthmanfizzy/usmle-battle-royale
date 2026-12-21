const {test} = require('node:test');
const assert = require('node:assert/strict');
const {collectGaps} = require('../gaps')._test;

test('Retraining only includes weak, owned ratings and preserves question media and answer keys', async () => {
  const stone = require('../innercircle/challenge').BANKS.renal.find(q => q.id === 'icch_renal-b660bcc38e');
  const longStem = 'Clinical history. '.repeat(30) + 'What is the next step?';
  const longAnswer = 'Management and follow-up. '.repeat(8).trim();
  const data = {
    fa_question_ratings:[
      {user_id:'student',mode:'inner_circle_ch',question_id:stone.id,rating:'knowledge_gap'},
      ...['endo','ob'].map(ch=>({user_id:'student',mode:'fa_hy_qs',question_id:require('../fahyq').BANKS[ch][0].id,rating:'knowledge_gap'})),
      ...Array.from({length:1001}, (_,i)=>({user_id:'student',mode:'past_usmle',question_id:'s1-x01-'+i,rating:'knowledge_gap'})),
      {user_id:'other',mode:'past_usmle',question_id:'private',rating:'careless_miss'},
      {user_id:'student',mode:'past_usmle',question_id:'known',rating:'fully_understood'},
      {user_id:'student',mode:'past_usmle',question_id:'known2',rating:'long_term_memory'},
    ],
    medworld_question_ratings:[{user_id:'student',question_id:'M',rating:'careless_miss',questions:{
      question:longStem,choices:['A. One','B. '+longAnswer],correct:'B',image_url:'/test.png',game_modes:['medworld']}}],
    journey_question_ratings:[{user_id:'student',question_id:'J',source:'boss',rating:'somewhat_know'}],
    boss_questions:[{id:'J',question:'Question',options:['a','b'],correct:'A'}],
    hy_flashcard_ratings:[{user_id:'student',card_id:'C',rating:'lucky_guess'}],
    hy_flashcards:[{id:'C',front:'front',back:'back'}],
    amboss_qbank_answers:[{user_id:'student',question_id:'AQB-1',rating:'knowledge_gap'}],
    amboss_qbank:[{id:'AQB-1',stem:'Case',choices:[{letter:'A',text:'One'},{letter:'B',text:'Two'}],correct:'A'}],
  };
  const db = { from(table) {
    let rows=data[table] || [];
    return {
      select(){return this;}, order(){return this;},
      eq(key,v){rows=rows.filter(r=>r[key]===v);return this;},
      in(key,vs){rows=rows.filter(r=>vs.includes(r[key]));return this;},
      range(a,b){return {data:rows.slice(a,b+1)};},
      then(resolve){resolve({data:rows});},
    };
  }};
  const result=await collectGaps(db,'student',false,null,true);
  assert.deepEqual(result.problems,[]);
  assert.equal(result.fa.length,1006);
  assert.deepEqual(result.fa.filter(r=>r.mode==='fa_hy_qs').map(r=>r.step),[1,2]);
  assert.equal(result.fa.find(r=>r.mode==='journey_boss').a,'a');
  assert.equal(result.fa.find(r=>r.mode==='amboss_qbank').a,'One');
  assert.equal(result.fa.some(r=>r.mode==='hy_flashcards'),false);
  const replay = result.fa.find(r => r.id === stone.id);
  assert.equal(replay.q, stone.stem.replace(/\s+/g, ' ').trim());
  assert.equal(replay.explanation, stone.reason);
  assert.equal(result.medworld[0].q,longStem);
  assert.equal(result.medworld[0].a,longAnswer);
  assert.deepEqual(result.medworld[0].images,['/test.png']);
  assert.deepEqual(result.medworld[0].options,['One',longAnswer]);
  const external=await collectGaps(db,'student');
  assert.equal(external.fa.length,1004);
  assert.equal(external.medworld[0].q.length,400);
  assert.equal(external.medworld[0].a.length,160);
  assert.equal(external.medworld[0].options,undefined);
  assert.equal(external.medworld[0].images,undefined);
});
