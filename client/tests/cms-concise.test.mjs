import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CMS_FORMS, CMS_CONCISE_FORMS } from '../src/data/nbme/index.js';

const words = s => s.replace(/\{\{(.*?)\|\|.*?\}\}/g, '$1').trim().split(/\s+/).length;

test('every concise form has a full form and its own id', () => {
  const forms = [...CMS_FORMS, ...CMS_CONCISE_FORMS];
  assert.equal(new Set(forms.map(f => f.id)).size, forms.length);
  for (const f of CMS_CONCISE_FORMS) {
    assert.ok(CMS_FORMS.some(full => `${full.id}-concise` === f.id), f.id);
  }
});

for (const form of CMS_CONCISE_FORMS) {
  test(`${form.name} keeps the clinical data, key and recall IDs`, async () => {
    const blocks = await form.load();
    const questions = blocks.flatMap(b => b.questions);
    assert.equal(questions.length, form.count);
    questions.forEach(q => {
      const full = q.original;
      assert.ok(full, q.id);
      assert.equal(full.original, undefined);
      for (const field of ['id', 'answer', 'ask', 'image', 'labs', 'stem2']) {
        assert.deepEqual(q[field], full[field], q.id);
      }
      assert.deepEqual(q.options.map(o => o.t), full.options.map(o => o.t), q.id);
      assert.ok(words(q.stem) < words(full.stem), `${q.id} stem is not shorter`);
      assert.match(q.stem, /\{\{.+?\|\|.+?\}\}/, q.id);
      assert.ok(q.explain.length && q.explain[0] !== full.explain[0], q.id);
      assert.ok(q.takeaway && q.takeaway !== full.takeaway, q.id);
    });
  });
}
