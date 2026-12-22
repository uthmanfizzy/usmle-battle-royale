import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { questionText } from '../src/data/nbme/exportQuestions.mjs';

const json = file => JSON.parse(readFileSync(new URL(file, import.meta.url)));
const blocks = json('../src/data/nbme/step2Form7.json');
const scored = blocks.flatMap(b => b.questions);
const review = blocks.flatMap(b => b.reviewOnly || []);

test('Step 2 CK Form 7 preserves source gaps and excludes incomplete items from scores and exports', () => {
  assert.deepEqual(blocks.map(b => b.questions.length), [20,20,20,20,20,20,20,20,14]);
  assert.deepEqual(review.map(q => q.id), ['sec1-q10','sec2-q46']);
  assert.ok(review.every(q => q.answer === null));
  const ids = new Set([...scored, ...review].map(q => q.id));
  assert.equal(ids.size, 176);
  const missing = [];
  for (let s = 1; s <= 4; s++) for (let i = 1; i <= 46; i++) {
    const id = 'sec' + s + '-q' + String(i).padStart(2, '0');
    if (!ids.has(id)) missing.push(id);
  }
  assert.deepEqual(missing, ['sec1-q46','sec3-q22','sec3-q23','sec3-q46','sec4-q04','sec4-q08','sec4-q10','sec4-q32']);
  const text = questionText({ name: 'NBME 7' }, blocks);
  assert.equal(text.match(/^NBME 7 · Block /gm).length, 174);
  assert.ok(!text.includes('Step Prep'));
});

test('Step 2 CK Form 7 pairs each scan with one question and its matched explanation', () => {
  const images = Array.from({length: 8}, (_, i) => json('../public/nbme-step2/form7/' + i + '.json')).flat();
  assert.equal(images.length, 176);
  const all = [...scored, ...review];
  assert.equal(new Set(all.map(q => q.scan.n)).size, images.length);
  const refs = new Set();
  for (const q of all) {
    assert.equal(q.scan.step, 2);
    assert.equal(q.scan.form, 7);
    assert.equal(Buffer.from(images[q.scan.n - 1], 'base64').toString('ascii', 8, 12), 'WEBP');
    const ref = q.explain.find(line => line.startsWith('Step Prep'));
    refs.add(ref.split(' · ')[1]);
    assert.ok(q.explain.at(-1).trim());
    assert.ok(q.stem && q.options.length >= 4 && q.options.every(o => o.t && o.t !== '?'));
    if (q.answer !== null) {
      assert.ok(q.options[q.answer]);
      assert.ok(ref.endsWith(String.fromCharCode(65 + q.answer) + '. ' + q.options[q.answer].t));
    }
  }
  assert.equal(refs.size, 176);
  for (const [id, letter] of Object.entries({
    'sec1-q22':'L', 'sec3-q10':'D', 'sec3-q13':'D', 'sec3-q27':'I', 'sec3-q28':'B',
    'sec4-q16':'F', 'sec4-q19':'I', 'sec4-q27':'I', 'sec4-q29':'C',
  })) assert.equal(scored.find(q => q.id === id).answer, letter.charCodeAt(0) - 65);
});
