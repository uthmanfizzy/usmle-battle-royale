import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { generateOverlap } from '../scripts/nbmeOverlap.mjs';
import { signature, bankSignature } from '../../server/nbmeOverlap.mjs';
import { compareBanks, conceptOverlap, questionOverlap } from '../src/data/nbme/compareBanks.mjs';

test('same wording requires the full prompt and choices, independent of key and ordering', () => {
  const q = signature('1', 'Which diagnosis?', ['Gout', 'Asthma'], 0, '');
  const same = bankSignature({ id: '2', question: 'Which  DIAGNOSIS?', options: ['Asthma', 'Gout'], correct: 'B' });
  assert.equal(same.exact, q.exact);
  const other = signature('3', 'Which diagnosis?', ['Gout', 'Pneumonia'], 0, '');
  assert.notEqual(other.exact, q.exact);
  const result = compareBanks([q], [same, other]);
  assert.equal(result.exact.length, 1);
  assert.equal(result.topic.length, 0);
  assert.deepEqual(q.topics, ['Gout']);
});

test('AMBOSS and original bank adapters separate explanation evidence from questions', () => {
  const a = bankSignature({ id: 'a', stem: 'Which drug?', correct: 'A', choices: [
    { letter: 'A', text: 'First' },
    { letter: 'B', text: 'Second', explanation: [{ type: 'why', text: 'For gout.' }] },
  ] });
  const b = bankSignature({ id: 'b', question: 'Which drug?', options: ['First', 'Second'],
    correct: 'A', why_others_wrong: { B: 'For gout.' } });
  assert.deepEqual(a, { ...b, id: 'a' });
  assert.deepEqual(a.topics, []);
  assert.deepEqual(a.extra, ['Gout']);
  assert.doesNotMatch(JSON.stringify(a), /First|Second|Which drug/);
});

test('direction is stable, notes alone never match each other and each item counts once', () => {
  const bank = [{ id: 'a', topics: ['A'], extra: ['B'] }];
  const form = [
    { form: '3', id: 'q1', topics: ['B'], extra: ['A'] },
    { form: '4', id: 'q1', topics: [], extra: ['A'] },
    { form: '5', id: 'q1', topics: [], extra: ['B'] },
    { form: '6', id: 'q1', topics: ['A'], extra: [] },
  ];
  const reverse = compareBanks(form, bank);
  assert.deepEqual(Object.values(reverse).map(rows => rows.length), [0, 1, 1, 1, 1]);
  assert.equal(compareBanks(bank, form).topic.length, 1);
  assert.equal(compareBanks(bank, form.slice(0, 2)).bankNotes.length, 1);
  assert.equal(compareBanks(bank, [form[1]]).formNotes.length, 1);
});

test('published index reflects all current forms and local question banks', async () => {
  const read = name => JSON.parse(readFileSync(new URL('../src/data/nbme/' + name + '.json', import.meta.url)));
  const saved = read('stepOneOverlap');
  const generated = await generateOverlap();
  for (const [id, count] of Object.entries(read('stepOneConcepts').forms)) {
    assert.equal(saved.forms[id].length, count);
    assert.deepEqual(saved.forms[id], generated.forms[id]);
  }
  for (const key of ['concise', 'ethics', 'rapid']) {
    assert.ok(saved[key].length);
    assert.equal(new Set(saved[key].map(q => q.id)).size, saved[key].length);
    assert.deepEqual(saved[key], generated[key]);
  }
});

test('bank comparison counts unique topics and distinct questions in each direction', () => {
  const q = (id, topics, extra = [], exact = null) => ({ id, topics, extra, exact });
  const left = [q('1', ['A', 'B', 'C']), q('2', ['A']), q('3', [], ['D']), q('4', [], [], 'same')];
  const right = [q('1', ['A', 'B']), q('2', ['D'], ['C']), q('3', [], [], 'same')];
  const { groups, total } = conceptOverlap(left, right);
  assert.equal(total, 4);
  assert.deepEqual(groups.shared.map(r => r.name), ['A', 'B']);
  assert.equal(groups.shared[0].left.length, 2);
  assert.equal(groups.shared[0].right.length, 1);
  assert.deepEqual(groups.left.map(r => r.name), ['C']);
  assert.deepEqual(groups.right.map(r => r.name), ['D']);
  const forward = questionOverlap(left, right);
  assert.equal(forward.matched.length, 3);
  assert.equal(forward.exact, 1);
  assert.deepEqual(forward.unmatched, [left[2]]);
  assert.deepEqual(forward.matched.find(r => r.item === left[0]).links.map(l => l.name), ['A', 'B']);
  assert.equal(questionOverlap(right, left).matched.length, 2);
  assert.equal(conceptOverlap([], []).total, 0);
});
