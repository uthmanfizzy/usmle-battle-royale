import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { generate, identify } from '../scripts/nbmeConcepts.mjs';

test('Step 1 ranking contains current, unique references across multiple forms', () => {
  const index = JSON.parse(readFileSync(new URL('../src/data/nbme/stepOneConcepts.json', import.meta.url)));
  assert.deepEqual(index, generate(), 'Run node scripts/nbmeConcepts.mjs to update the index');
  assert.equal(Object.keys(index.forms).filter(key => /^\d+$/.test(key)).length, 29);
  assert.equal(index.forms['free120-new'], 120);
  assert.ok(index.entries.some(e => e.refs['free120-new']));
  assert.equal(index.forms['free120-old'], 119);
  assert.ok(index.entries.some(e => e.refs['free120-old']));
  assert.equal(index.forms[18], 200);
  assert.ok(index.entries.some(e => e.refs[18]));
  let previous = Infinity;
  for (const { refs, count } of index.entries) {
    assert.ok(count <= previous);
    previous = count;
    assert.ok(Object.keys(refs).length >= 2);
    assert.equal(count, Object.values(refs).flat().length);
    for (const ids of Object.values(refs)) {
      assert.equal(new Set(ids).size, ids.length);
      for (const id of ids) assert.match(id, /^b\d+-q\d+$/);
    }
  }
});

test('matches keyed choices once and ignores distractors', () => {
  const q = { stem: 'Which organism?', options: [{ t: 'Escherichia coli' }, { t: 'Staphylococcus aureus' }],
    answer: 0, explain: ['E. coli is correct. Incorrect choices include Staphylococcus aureus.'] };
  assert.deepEqual(identify(q), ['Escherichia coli']);
  assert.deepEqual(identify({ ...q, answer: null, explain: [] }), []);
  assert.ok(!identify({ stem: 'What increases insulin sensitivity?' }).includes('Sensitivity and specificity'));
});
