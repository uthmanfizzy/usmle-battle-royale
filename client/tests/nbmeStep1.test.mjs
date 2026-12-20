import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const json = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));

for (const form of [1, 2, 5, 6, 11, 20, 21, 22, 23, 30]) test('NBME ' + form + ' has four complete blocks with unique rating keys and corresponding WebP scans', () => {
  const blocks = json(form === 1 ? '../src/data/nbme/step1.json' : '../src/data/nbme/step1Form' + form + '.json');
  assert.equal(blocks.length, 4);
  const images = Array.from({ length: 8 }, (_, page) => {
    const chunk = json('../public/nbme-step1/form' + form + '/' + page + '.json');
    assert.equal(chunk.length, 25);
    return chunk;
  }).flat();
  const ids = new Set();
  for (const [i, block] of blocks.entries()) {
    assert.equal(block.questions.length, 50);
    for (const [j, q] of block.questions.entries()) {
      const n = i * 50 + j;
      assert.equal(q.id, 'b' + (i + 1) + '-q' + String(j + 1).padStart(2, '0'));
      ids.add(q.id);
      assert.ok(q.stem && Number.isInteger(q.answer) && q.options[q.answer]?.t);
      assert.equal(q.scan.n, n + 1);
      assert.equal(q.scan.form ?? 1, form);
      const image = Buffer.from(images[n], 'base64');
      assert.equal(image.toString('ascii', 8, 12), 'WEBP');
      assert.equal(image.readUInt32LE(4) + 8, image.length);
    }
  }
  assert.equal(ids.size, 200);
});

test('NBME 3 retains source numbering and leaves incomplete items out of scoring', () => {
  const blocks = json('../src/data/nbme/step1Form3.json');
  assert.deepEqual(blocks.map(b => b.questions.length), [49, 49, 50, 50]);
  const scored = blocks.flatMap(b => b.questions);
  const review = blocks[0].reviewOnly;
  assert.equal(review.id, 'b1-q19');
  assert.equal(review.answer, null);
  assert.ok(!scored.some(q => q.id === review.id || q.id === 'b2-q50'));
  assert.equal(new Set(scored.map(q => q.id)).size, 198);
  const images = Array.from({length: 8}, (_, i) => json('../public/nbme-step1/form3/' + i + '.json')).flat();
  assert.equal(images.length, 199);
  for (const q of [...scored, review]) {
    const block = Number(q.id[1]);
    const number = Number(q.id.slice(-2));
    assert.equal(q.sourceNumber, number);
    assert.equal(q.scan.form, 3);
    assert.equal(q.scan.n, (block - 1) * 50 + number - (block > 2 ? 1 : 0));
    const image = Buffer.from(images[q.scan.n - 1], 'base64');
    assert.equal(image.toString('ascii', 8, 12), 'WEBP');
    assert.equal(image.readUInt32LE(4) + 8, image.length);
    if (q !== review) assert.ok(q.stem && Number.isInteger(q.answer) && q.options[q.answer]?.t);
  }
});

test('NBME 7 preserves all 200 scans and excludes the uncertain MRI key', () => {
  const blocks = json('../src/data/nbme/step1Form7.json');
  assert.deepEqual(blocks.map(b => b.questions.length), [50, 49, 50, 50]);
  const review = blocks[1].reviewOnly;
  assert.equal(review.id, 'b2-q16');
  assert.equal(review.answer, null);
  const images = Array.from({length: 8}, (_, i) => json('../public/nbme-step1/form7/' + i + '.json')).flat();
  assert.equal(images.length, 200);
  const all = [...blocks.flatMap(b => b.questions), review];
  assert.equal(new Set(all.map(q => q.id)).size, 200);
  for (const q of all) {
    const n = (Number(q.id[1]) - 1) * 50 + Number(q.id.slice(-2));
    assert.equal(q.scan.n, n);
    assert.equal(q.scan.form, 7);
    const image = Buffer.from(images[n - 1], 'base64');
    assert.equal(image.toString('ascii', 8, 12), 'WEBP');
    assert.equal(image.readUInt32LE(4) + 8, image.length);
    if (q !== review) assert.ok(q.stem && Number.isInteger(q.answer) && q.options[q.answer]?.t);
  }
});

test('NBME 31 preserves all scans and excludes both missing keys from scoring', () => {
  const blocks = json('../src/data/nbme/step1Form31.json');
  assert.deepEqual(blocks.map(b => b.questions.length), [49, 50, 50, 49]);
  const review = blocks.flatMap(b => b.reviewOnly ? [b.reviewOnly] : []);
  assert.deepEqual(review.map(q => q.id), ['b1-q41', 'b4-q08']);
  assert.ok(review.every(q => q.answer === null));
  const scored = blocks.flatMap(b => b.questions);
  assert.ok(scored.every(q => Number.isInteger(q.answer) && q.options[q.answer]?.t && q.explain.length));
  const images = Array.from({ length: 8 }, (_, i) => json('../public/nbme-step1/form31/' + i + '.json')).flat();
  assert.equal(images.length, 200);
  const all = [...scored, ...review].sort((a, b) => a.scan.n - b.scan.n);
  assert.equal(new Set(all.map(q => q.stem)).size, 200);
  all.forEach((q, i) => {
    assert.equal(q.id, 'b' + (Math.floor(i / 50) + 1) + '-q' + String(i % 50 + 1).padStart(2, '0'));
    assert.equal(q.sourceNumber, i % 50 + 1);
    assert.equal(q.scan.form, 31);
    assert.equal(q.scan.n, i + 1);
    assert.ok(q.stem && q.options.every(o => o.t));
    const image = Buffer.from(images[i], 'base64');
    assert.equal(image.toString('ascii', 8, 12), 'WEBP');
    assert.equal(image.readUInt32LE(4) + 8, image.length);
  });
});

test('NBME 27 provides 200 ordered scans for unscored review', () => {
  const blocks = json('../src/data/nbme/step1Form27.json');
  assert.deepEqual(blocks.map(b => b.questions.length), [50, 50, 50, 50]);
  const scans = Array.from({ length: 8 }, (_, i) => {
    const chunk = json('../public/nbme-step1/form27/' + i + '.json');
    assert.equal(chunk.length, 25);
    return chunk;
  }).flat();
  const questions = blocks.flatMap(b => b.questions);
  assert.equal(new Set(questions.map(q => q.stem)).size, 200);
  questions.forEach((q, i) => {
    assert.equal(q.answer, null);
    assert.equal(q.sourceNumber, i % 50 + 1);
    assert.equal(q.id, 'b' + (Math.floor(i / 50) + 1) + '-q' + String(q.sourceNumber).padStart(2, '0'));
    assert.equal(q.scan.form, 27);
    assert.equal(q.scan.n, i + 1);
    const image = Buffer.from(scans[i], 'base64');
    assert.equal(image.toString('ascii', 8, 12), 'WEBP');
    assert.equal(image.readUInt32LE(4) + 8, image.length);
  });
});
