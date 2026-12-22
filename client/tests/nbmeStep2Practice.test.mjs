import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { questionText } from '../src/data/nbme/exportQuestions.mjs';

const json = path => JSON.parse(readFileSync(new URL(path, import.meta.url)));
for (const form of [3, 4]) {
  const blocks = json('../src/data/nbme/step2Form' + form + '.json');
  const items = blocks.flatMap(b => b.practice);
  test('Step 2 CK Form ' + form + ' keeps uncertain keys out of scores and exports', () => {
    assert.deepEqual(blocks.map(b => b.practice.length), [46,46,46,46]);
    assert.ok(blocks.every(b => b.questions.length === 0));
    assert.equal(questionText({ name: 'NBME ' + form }, blocks).trim(), '');
    for (const q of items) {
      assert.ok(!('answer' in q));
      assert.ok(q.options.length >= 4 && q.options.length <= 20);
      const letters = q.options.map((_, i) => String.fromCharCode(65 + i));
      assert.ok(letters.includes(q.reference.key));
      if (form === 4) assert.ok(letters.includes(q.reference.editedKey));
      else assert.equal(q.reference.editedKey, undefined);
    }
    if (form === 4) {
      assert.deepEqual(items.filter(q => q.reference.key !== q.reference.editedKey).map(q => q.id),
        ['sec1-q18','sec2-q14','sec2-q30','sec2-q46','sec3-q29','sec4-q06']);
      assert.equal(items.filter(q => q.reference.note).length, 151);
      assert.equal(items[111].options.length, 20);
    }
  });

  test('Step 2 CK Form ' + form + ' maps each original item to its own scan', () => {
    const images = Array.from({ length: 8 }, (_, i) => json('../public/nbme-step2/form' + form + '/' + i + '.json')).flat();
    assert.equal(images.length, 184);
    assert.equal(new Set(images).size, 184);
    items.forEach((q, i) => {
      assert.equal(q.id, 'sec' + (1 + Math.floor(i / 46)) + '-q' + String(i % 46 + 1).padStart(2, '0'));
      assert.equal(q.scan.step, 2);
      assert.equal(q.scan.form, form);
      assert.equal(q.scan.n, i + 1);
      assert.equal(Buffer.from(images[i], 'base64').toString('ascii', 8, 12), 'WEBP');
    });
  });
}
