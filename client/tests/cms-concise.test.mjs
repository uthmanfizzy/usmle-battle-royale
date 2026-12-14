import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CMS_FORMS, CMS_CONCISE_FORMS } from '../src/data/nbme/index.js';
import original from '../src/data/nbme/neuro3.js';
import concise from '../src/data/nbme/neuro3Concise.js';

const words = s => s.replace(/\{\{(.*?)\|\|.*?\}\}/g, '$1').trim().split(/\s+/).length;

test('Neuro 3 Concise keeps the clinical data, key and recall IDs but has separate progress', () => {
  const forms = [...CMS_FORMS, ...CMS_CONCISE_FORMS];
  assert.equal(new Set(forms.map(f => f.id)).size, forms.length);
  const questions = concise[0].questions;
  assert.equal(questions.length, 50);
  assert.equal(questions.length, CMS_CONCISE_FORMS[0].count);
  questions.forEach((q, i) => {
    const full = original[0].questions[i];
    assert.deepEqual(q.originalExplanation, { lines: full.explain, takeaway: full.takeaway }, q.id);
    assert.equal(full.originalExplanation, undefined);
    for (const field of ['id', 'answer', 'ask', 'image', 'labs', 'stem2']) {
      assert.deepEqual(q[field], full[field], q.id);
    }
    assert.deepEqual(q.options.map(o => o.t), full.options.map(o => o.t));
    assert.ok(words(q.stem) < words(full.stem), q.id);
    assert.match(q.stem, /\{\{.+?\|\|.+?\}\}/);
    assert.ok(q.explain[0] && q.explain[0] !== full.explain[0] && q.takeaway !== full.takeaway, q.id);
  });
  assert.match(questions[21].explain[0], /inferred/i);
});
