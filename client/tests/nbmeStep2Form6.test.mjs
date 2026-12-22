import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { questionText } from '../src/data/nbme/exportQuestions.mjs';

const json = file => JSON.parse(readFileSync(new URL(file, import.meta.url)));
const blocks = json('../src/data/nbme/step2Form6.json');
const scored = blocks.flatMap(b => b.questions);
const review = blocks.flatMap(b => b.reviewOnly || []);

test('Step 2 CK Form 6 preserves source gaps and excludes incomplete items from scores and exports', () => {
  assert.deepEqual(blocks.map(b => b.questions.length), [20,20,20,20,20,20,20,20,17]);
  assert.deepEqual(review.map(q => q.id), ['sec1-q19','sec2-q06','sec2-q17','sec2-q34','sec2-q40','sec3-q17','sec4-q07']);
  assert.ok(review.every(q => q.answer === null));
  assert.equal(scored.length, 177);
  assert.ok(scored.every(q => Number.isInteger(q.answer)));
  const text = questionText({ name: 'NBME 6' }, blocks);
  assert.equal(text.match(/^NBME 6 · Block /gm).length, 177);
  assert.ok(!text.includes('Step Prep'));
});

test('Step 2 CK Form 6 pairs each scan with one question and its matched explanation', () => {
  const images = Array.from({length: 8}, (_, i) => json('../public/nbme-step2/form6/' + i + '.json')).flat();
  assert.equal(images.length, 184);
  const all = [...scored, ...review];
  assert.equal(new Set(all.map(q => q.scan.n)).size, images.length);
  const refs = new Set();
  for (const q of all) {
    assert.equal(q.scan.step, 2);
    assert.equal(q.scan.form, 6);
    assert.equal(Buffer.from(images[q.scan.n - 1], 'base64').toString('ascii', 8, 12), 'WEBP');
    const ref = q.explain.find(line => line.startsWith('Step Prep'));
    const n = q.scan.n - 1;
    assert.equal(q.id, 'sec' + (Math.floor(n / 46) + 1) + '-q' + String(n % 46 + 1).padStart(2, '0'));
    if (q.answer !== null) refs.add(ref.split(' · ')[1]);
    assert.ok(q.explain.at(-1).trim());
    assert.ok(q.stem && q.options.length >= 4 && q.options.every(o => o.t && o.t !== '?'));
    if (q.answer !== null) {
      assert.ok(q.options[q.answer]);
      assert.ok(ref.endsWith(String.fromCharCode(65 + q.answer) + '. ' + q.options[q.answer].t));
    }
  }
  assert.equal(refs.size, 177);
  const letters = scored.map(q => String.fromCharCode(65 + q.answer)).join('');
  assert.equal(letters, 'DBIHBAAADDEADAGCCBDCDCEFACBDHBFEACBGBALBCCEECDBBBADAECDADEFBEAAAHEGDBEBBBGCCDCCBCEECCADACEHEDBDEDEEBAACCGABBECCCBDCBFPDDBBDCGDFCAAEBAEEBAEDCABCBDABACEEADBCBADGEEFEEAAEDACABBEANC');
});
