import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { generateStepTwo, identifyClinical } from '../scripts/stepTwoConcepts.mjs';
import { rankConcepts, selectCorpus, stepTwoQuestion } from '../src/data/nbme/rankConcepts.mjs';
import { clinicalReview } from '../src/data/nbme/stepTwoTopics.mjs';

const read = name => JSON.parse(readFileSync(new URL('../src/data/nbme/' + name + '.json', import.meta.url)));
const index = read('stepTwoConcepts');
const cards = { ...read('conceptReview'), ...clinicalReview };

test('Step 2 analysis matches the practice catalogue without copies or CMS-style originals', async () => {
  assert.deepEqual(index, await generateStepTwo(), 'Regenerate with node scripts/stepTwoConcepts.mjs');
  assert.equal(Object.keys(index.forms).length, 42);
  assert.equal(Object.values(index.forms).reduce((sum, n) => sum + n, 0), 4069);
  assert.ok(Object.keys(index.forms).every(id => !/concise|neuro-x/.test(id)));
  for (const id of Object.keys(index.forms)) assert.ok(index.entries.some(e => e.refs[id]), id);
});

test('source selection recalculates repetition before individual form filtering', () => {
  const sample = { forms: { nbme1: 2, nbme2: 1, 'cms-im-3': 1 }, entries: [
    { name: 'A', refs: { nbme1: ['x'], 'cms-im-3': ['x'] }, count: 2 },
    { name: 'B', refs: { nbme1: ['x', 'y'], nbme2: ['x'], 'cms-im-3': ['x'] }, count: 4 },
  ] };
  assert.equal(selectCorpus(sample, '').entries.length, 2);
  assert.deepEqual(selectCorpus(sample, 'cms').entries, []);
  const nbme = selectCorpus(sample, 'nbme');
  assert.equal(nbme.entries.length, 1);
  assert.equal(nbme.entries[0].count, 3);
  const drill = rankConcepts(nbme.entries, { B: {} }, 'concept', 'nbme1');
  assert.equal(drill.covered, 2);
  assert.deepEqual(drill.rows[0].refs, { nbme1: ['x', 'y'] });
});

test('every source view has valid review cards, unique references and working rankings', () => {
  for (const source of ['', 'cms', 'nbme']) {
    const { entries, forms } = selectCorpus(index, source);
    const seen = new Set();
    for (const { name, count, refs } of entries) {
      assert.ok(cards[name]?.question && cards[name].answer && cards[name].subject, name);
      assert.ok(Object.keys(refs).length >= 2);
      assert.equal(count, Object.values(refs).flat().length);
      for (const [form, ids] of Object.entries(refs)) {
        assert.ok(form.startsWith(source) && forms[form]);
        assert.equal(new Set(ids).size, ids.length);
        for (const id of ids) seen.add(form + '/' + id);
      }
    }
    for (const mode of ['concept', 'system', 'subject', 'microbiology']) {
      const { rows, covered } = rankConcepts(entries, cards, mode);
      assert.ok(rows.length && covered > 0);
      assert.ok(rows.every((r, i) => !i || r.count <= rows[i - 1].count));
      if (mode === 'concept' || mode === 'subject') assert.equal(covered, seen.size);
    }
  }
});

test('previews follow practice positions across native IDs and never select review-only items', () => {
  const blocks = [{ practice: [{ id: 'sec1-q02' }], questions: [] }, { questions: [{ id: 21 }], reviewOnly: [{ id: 22 }] }];
  assert.equal(stepTwoQuestion(blocks, 'b1-q1').id, 'sec1-q02');
  assert.equal(stepTwoQuestion(blocks, 'b2-q1').id, 21);
  assert.equal(stepTwoQuestion(blocks, 'b2-q2'), undefined);
});

test('clinical focus ignores distractors, disputed keys and hidden clue markup', () => {
  const q = { stem: '{{Pain||Migraine}}. Which diagnosis?', options: [{ t: 'Ovarian torsion' }, { t: 'Sepsis' }] };
  assert.deepEqual(identifyClinical({ ...q, answer: 0 }), ['Ovarian torsion']);
  assert.deepEqual(identifyClinical({ ...q, reference: { entries: ['A', 'B'] } }), []);
});
