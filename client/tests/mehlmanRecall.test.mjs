import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const html = readFileSync(new URL('../mehlman-recall.html', import.meta.url), 'utf8');
const parse = runInNewContext('(' + html.slice(html.indexOf('function parseBank'), html.indexOf('const current=')) + ')');
const banks = Array.from(html.matchAll(/<script type="text\/plain" data-recall="([^"]+)"[^>]*>([\s\S]*?)<\/script>/g),
  ([, id, raw]) => ({ id, ...parse(raw) }));

for (const [id, lastPage] of [['hemeonc', 42], ['gastrointestinal', 32]]) {
  test(id + ' covers the teaching pages with paragraph explanations', () => {
    const { cards } = banks.find(b => b.id === id);
    const pages = Array.from({length: lastPage - 1}, (_, i) => i + 2);
    assert.deepEqual(new Set(cards.map(c => Number(c.page))), new Set(pages));
    assert.equal(new Set(cards.map(c => c.q)).size, cards.length);
    assert.ok(cards.every(c => c.why.split(/\s+/).length >= 30));
  });
}

test('Mehlman Recall offers only the current built-in subjects', () => {
  assert.deepEqual(Array.from(banks, b => [b.id, b.cards.length]), [
    ['biochemistry', 190], ['hemeonc', 150], ['gastrointestinal', 180],
    ['cardiology', 233], ['pulmonary', 180], ['renal', 184], ['endocrine', 180],
    ['neurology', 161], ['psychiatry', 189], ['immunology', 180], ['genetics', 224],
    ['biostatistics', 185], ['ethics', 229], ['neuroanatomy', 231], ['dermatology', 243],
  ]);
});

test('every subject figure exists and points at real questions', () => {
  const figures = Object.fromEntries(Array.from(html.matchAll(/recallFigures\.(\w+)=(\[.*\])/g),
    ([, id, json]) => [id, JSON.parse(json)]));
  assert.equal(Object.keys(figures).length, 12);
  for (const [id, list] of Object.entries(figures)) {
    const { cards } = banks.find(b => b.id === id);
    assert.ok(list.length >= 5, id);
    for (const [src, title, numbers] of list) {
      assert.ok(src.startsWith('/recall/' + id + '/') && title, src);
      assert.ok(existsSync(new URL('../public' + src, import.meta.url)), src);
      assert.ok(numbers.length && numbers.every(n => Number.isInteger(n) && n >= 1 && n <= cards.length), src);
    }
  }
});

for (const bank of banks) {
  test(bank.id + ' has four distinct choices and an explanation per question', () => {
    for (const card of bank.cards) {
      const label = bank.id + ' #' + (card.id + 1);
      assert.ok(card.q && card.why.length >= 100 && bank.topics[card.t], label);
      assert.equal(card.options.length, 4, label);
      assert.equal(card.options[0], card.a, label);
      assert.ok(card.options.every(s => s.trim()), label);
      assert.equal(new Set(card.options.map(s => s.trim().toLowerCase().replace(/\.$/, ''))).size, 4, label);
    }
  });
}

import { syncRecall } from '../src/recallSync.mjs';

const keys = ['unrated','knowledge_gap','careless_miss','lucky_guess','somewhat_know','fully_understood','long_term_memory'];
const ok = body => ({ok:true,json:async()=>body});
const setup = (data, request) => syncRecall({
  subject:'hemeonc', ids:[0,1], data, ratingKeys:keys, request,
  save(){}, refresh(){}, status(){},
});

test('account rating loads preserve local bookmarks and concurrent changes', async () => {
  const data = {0:{saved:true},1:{pending:true,rating:2}};
  const sync = setup(data, async (path,opts) => {
    if (opts) {
      assert.deepEqual(JSON.parse(opts.body),{mode:'mehlman_recall',question_id:'hemeonc-2',rating:'careless_miss'});
      return ok({ok:true});
    }
    return ok({ratings:{'hemeonc-1':'somewhat_know','hemeonc-2':'knowledge_gap'}});
  });
  await sync.load();
  assert.deepEqual(data,{0:{saved:true,rating:4},1:{rating:2}});
});

test('last rating wins across a delayed write and failed writes remain pending', async () => {
  const data = {0:{rating:1,pending:true}};
  const sent = [];
  const sync = setup(data, async (path,opts) => {
    sent.push(JSON.parse(opts.body).rating);
    return ok({ok:sent.length !== 2});
  });
  const first = sync.send(0);
  data[0].rating = 6;
  await sync.send(0);
  await first;
  assert.deepEqual(sent,['knowledge_gap','long_term_memory']);
  assert.equal(data[0].pending,true);
  await sync.send(0);
  assert.equal(data[0].pending,undefined);
});

test('explanation paragraphs preserve medical abbreviations and decimal values', () => {
  const render = runInNewContext('(' + html.slice(html.indexOf('function explanation('), html.indexOf('const biochemFigures=')) + ')');
  assert.equal(render('H. pylori causes ulcers. Vitamin K. Levels reached 1.5 mg/L.'),
    '<p>H. pylori causes ulcers.</p><p>Vitamin K.</p><p>Levels reached 1.5 mg/L.</p>');
  for (const { cards } of banks) {
    for (const { why } of cards) {
      assert.equal(render(why).replaceAll('</p><p>', ' ').slice(3,-4), why);
    }
  }
});

test('review has its own pausable timer and waits for a rating', () => {
  let now = 0, nextTick, nextQuestion, timeouts = 0;
  const element = { classList: {toggle(){}}, style: {}, setAttribute(){} };
  element.parentElement = element;
  const context = {
    ids:[4,5], at:0, view:0, rapid:false, revealed:false, modal:{open:false}, viewer:{open:false},
    finishReview(){nextQuestion="rating"}, document:{hidden:false,querySelector:()=>null,querySelectorAll:()=>[]}, $:()=>element,
    read:()=>false, performance:{now:()=>now},
    setTimeout(fn){nextTick=fn}, clearTimeout(){nextTick=null},
    answer(){timeouts++}, jump(n){nextQuestion=n}, syncMusic(){},
  };
  runInNewContext(html.slice(html.indexOf('const questionMs='), html.indexOf('function explanation(')), context);
  context.study=context.startClock;
  context.startClock();
  assert.equal(element.textContent,'25s');
  now=18000;
  context.showReview();
  assert.equal(element.textContent,'20s');
  now+=8000;
  context.togglePause();
  assert.equal(nextTick,null);
  now+=40000;
  context.togglePause();
  assert.equal(element.textContent,'12s');
  now+=11999;
  nextTick();
  assert.equal(nextQuestion,undefined);
  now++;
  nextTick();
  assert.equal(nextQuestion,'rating');
  assert.equal(timeouts,0);
});

test('biochemistry uses named reactions and links diagrams to valid questions', () => {
  const { cards } = banks.find(b => b.id === 'biochemistry');
  for (const card of cards) {
    for (const option of card.options) assert.doesNotMatch(option, /^steps? \d/i);
  }
  const figures = runInNewContext(html.slice(html.indexOf('const biochemFigures='), html.indexOf('function figureFor')) + '\nbiochemFigures');
  const seen = new Set();
  for (const [name, title, numbers] of figures) {
    assert.ok(title && readFileSync(new URL('../public/recall/' + name + '.png', import.meta.url)).length);
    for (const n of numbers) {
      assert.ok(cards[n-1] && !seen.has(n));
      seen.add(n);
    }
  }
});

test('every biochemistry distractor has its own rationale and comparison', () => {
  const notes = JSON.parse(readFileSync(new URL('../src/recallBiochem.json', import.meta.url)));
  const { cards } = banks.find(b => b.id === 'biochemistry');
  assert.equal(Object.keys(notes).length, cards.length);
  for (const card of cards) {
    const { intro, choices } = notes[card.id + 1];
    assert.ok(intro.length > 45);
    assert.deepEqual(Object.keys(choices).sort(), Array.from(card.options.slice(1)).sort());
    for (const [why, when] of Object.values(choices)) {
      assert.ok(why.length > 10 && when.length > 10 && why !== when);
    }
  }
});

test('rating gate uses the current session, including after a timeout', () => {
  const state = {
    ids:[2,3], at:0, marks:{}, revealed:true, reviewing:true, ratingOnly:false,
    pauseClock(){}, persist(){}, study(){}, window:{scrollTo(){}},
  };
  runInNewContext(html.slice(html.indexOf('function needsRating()'), html.indexOf('const questionMs=')), state);
  assert.equal(state.needsRating(), true);
  state.finishReview();
  assert.equal(state.ratingOnly, true);
  assert.equal(state.at, 0);
  state.marks[2]=1;
  assert.equal(state.needsRating(), false);
});

import { recallPrompt } from '../src/recallPrompt.mjs';
const rapid = JSON.parse(readFileSync(new URL('../src/recallRapid.json', import.meta.url)));
for (const { id, cards } of banks) {
  test(id + ' has a shorter rapid cue for each original card in order', () => {
    assert.equal(rapid[id].length, cards.length);
    assert.equal(new Set(rapid[id]).size, cards.length);
    for (const card of cards) {
      const cue = rapid[id][card.id];
      assert.ok(cue.trim() && cue.length < card.q.length, id + ' #' + (card.id + 1));
      assert.doesNotMatch(cue, /[<>]/);
    }
  });
}

test('rapid export includes unanswered cards, original keys and the requested limit', () => {
  const items = banks.flatMap(({ id, cards }) => cards.map(c => ({
    system: id, q: rapid[id][c.id], a: c.a, rating: 'unrated',
  })));
  const options = { items, exam: 'Step 1', focus: 'Mechanisms', maxQs: items.length };
  const full = recallPrompt(options, true);
  for (const [i, item] of items.entries()) assert.ok(full.includes(`${i + 1}. ${item.q} → ${item.a}`));
  const limited = recallPrompt({ ...options, maxQs: 10 }, true);
  assert.ok(limited.includes('Mechanisms') && limited.includes(items[9].q));
  assert.ok(!limited.includes(items[10].q));
  const start = items.length - 20;
  const last = recallPrompt({ ...options, maxQs: 50, start }, true);
  assert.ok(last.includes('20 Mehlman') && last.includes(items.at(-1).q));
  assert.ok(!last.includes(items[start - 1].q));
  assert.equal(recallPrompt({ ...options, items: [] }, true), '');
});

test('rapid MCQs, rapid flashcards and standard questions resume independently', () => {
  const mode = runInNewContext('(' + html.slice(html.indexOf('function recallMode'), html.indexOf('const subjectHome=')) + ')');
  for (const [name, choices, rapid, isMCQ, sessionKey] of [
    [null, true, false, true, 'session'],
    ['rapid', true, true, false, 'rapidSession'],
    ['rapid-mcq', true, true, true, 'rapidMcqSession'],
    ['rapid-mcq', false, true, false, 'rapidSession'],
  ]) {
    assert.deepEqual({...mode(name, choices)}, {rapid, isMCQ, sessionKey});
  }
});

test('sync refreshes the rating date when a question is marked the same way again', async () => {
  const data = {0:{rating:1,ratedAt:'2026-03-01T12:00:00Z'}};
  const stamp = '2026-03-10T12:00:00Z';
  await setup(data, async () => ok({ratings:{'hemeonc-1':'knowledge_gap'},ratedAt:{'hemeonc-1':stamp}})).load();
  assert.equal(data[0].ratedAt,stamp);
});
