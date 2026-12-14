import test from 'node:test';
import assert from 'node:assert/strict';
import { CMS_FORMS, CMS_CONCISE_FORMS, NBME_FORMS } from '../src/data/nbme/index.js';
import { formStudyMode, countedQuestions } from '../src/data/nbme/tracking.js';

test('all practice forms map to their own tracker modes', () => {
  for (const f of CMS_CONCISE_FORMS) assert.equal(formStudyMode(f.id), 'cms_concise');
  for (const f of CMS_FORMS) assert.equal(formStudyMode(f.id), 'cms_forms');
  for (const f of NBME_FORMS) assert.equal(formStudyMode(f.id), 'nbme');
});

test('resuming tracks submitted Learn answers, selected exam answers and cleared choices', () => {
  const saved = { answers: { a: 0, b: 2 }, locked: { a: true } };
  assert.deepEqual([...countedQuestions(saved, true)], ['a']);
  assert.deepEqual([...countedQuestions(saved, false)], ['a', 'b']);
  assert.deepEqual([...countedQuestions({ ...saved, counted: ['a','b','c'] }, false)], ['a','b','c']);
  assert.equal(countedQuestions(null, false).size, 0);
});
