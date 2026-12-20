const { test } = require('node:test');
const assert = require('node:assert/strict');
const { BANKS, run, mount } = require('../faalgo');

const bank = new Map(Object.values(BANKS).flat().map(q => [q.id, q]));
const mixed = options => run({ chapter: 'mixed', ...options });

test('mixed blocks draw from distinct chapters when possible and preserve answer keys', () => {
  const questions = mixed({ count: 20 });
  assert.equal(questions.length, 20);
  assert.equal(new Set(questions.map(q => bank.get(q.id).chapter)).size, 20);
  for (const q of questions) {
    assert.equal(q.options[q.correct], bank.get(q.id).answer);
    assert.equal(q.ref, bank.get(q.id).ref);
  }
});

test('run endpoint balances selected chapters and limits difficulty', () => {
  let post;
  mount({ get() {}, post(path, limit, handler) { post = handler; } }, { rateLimit: () => {} });
  const body = { chapter: 'mixed', chapters: ['neuro', 'cardio'], count: 10, diffs: ['M'] };
  post({ body }, { json({ questions }) {
    assert.equal(questions.length, 10);
    for (const chapter of body.chapters) {
      assert.equal(questions.filter(q => bank.get(q.id).chapter === chapter && q.diff === 'M').length, 5);
    }
  } });
});

test('ratings, unrated questions and chapter selection intersect without duplicates', () => {
  const [keep, skip] = BANKS.neuro;
  const questions = mixed({ chapters: ['neuro', 'tx', 'tx'], count: 40,
    ids: [keep.id, BANKS.gi[0].id], unrated: true, rated: [keep.id, skip.id] });
  assert.equal(questions.length, 40);
  assert.equal(new Set(questions.map(q => q.id)).size, 40);
  assert.ok(questions.every(q => ['neuro', 'tx'].includes(bank.get(q.id).chapter) && q.id !== skip.id));
  assert.deepEqual(mixed({ chapters: ['neuro'], ids: [keep.id, BANKS.gi[0].id] }).map(q => q.id), [keep.id]);
  assert.deepEqual(mixed({ chapters: ['unknown'] }), []);
});

test('All covers the entire bank and single chapter runs still respect algorithms', () => {
  const all = mixed({ chapters: [], count: 0 });
  assert.equal(all.length, bank.size);
  assert.deepEqual(new Set(all.map(q => q.id)), new Set(bank.keys()));
  const sec = BANKS.neuro[0].sec;
  const single = run({ chapter: 'neuro', sections: [sec], count: 0 });
  assert.deepEqual(new Set(single.map(q => q.id)), new Set(BANKS.neuro.filter(q => q.sec === sec).map(q => q.id)));
});
