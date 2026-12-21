import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const json = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));

test('Step 1 has readable stem and choice fields for every scored, unscored and review-only item', () => {
  const { forms } = json('../src/data/nbme/stepOneConcepts.json');
  for (const form of Object.keys(forms).filter(id => /^\d+$/.test(id))) {
    const blocks = json('../src/data/nbme/step1' + (form === '1' ? '' : 'Form' + form) + '.json');
    const questions = blocks.flatMap(b => [...b.questions, ...(b.practice || []), ...[b.reviewOnly || []].flat()]);
    for (const q of questions) {
      const context = 'Form ' + form + ' ' + q.id;
      assert.ok(q.stem.trim(), context);
      assert.ok(q.options.length >= 2, context);
      for (const option of q.options) assert.ok(option.t.trim(), context);
      assert.equal(String(q.scan.form ?? 1), form, context);
    }
  }
});

for (const form of [1, 2, 5, 6, 11, 12, 16, 17, 20, 21, 22, 23, 25, 26, 28, 30, 33]) test('NBME ' + form + ' has four complete blocks with unique rating keys and corresponding WebP scans', () => {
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
      if (form === 25) assert.ok(q.explain?.length);
      if (form === 17) assert.ok(q.explain[0].startsWith('Supplied answer key — ' + String.fromCharCode(65 + q.answer) + '. '));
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

for (const [form, counts, missing] of [
  [24, [50, 50, 49, 50], ['b3-q16']],
  [27, [49, 50, 50, 49], ['b1-q29', 'b4-q50']],
  [29, [50, 50, 50, 49], ['b4-q35']],
  [31, [49, 50, 50, 49], ['b1-q41', 'b4-q08']],
]) test('NBME ' + form + ' preserves all scans and excludes missing keys from scoring', () => {
  const blocks = json('../src/data/nbme/step1Form' + form + '.json');
  assert.deepEqual(blocks.map(b => b.questions.length), counts);
  const review = blocks.flatMap(b => b.reviewOnly ? [b.reviewOnly] : []);
  assert.deepEqual(review.map(q => q.id), missing);
  assert.ok(review.every(q => q.answer === null));
  const scored = blocks.flatMap(b => b.questions);
  assert.ok(scored.every(q => Number.isInteger(q.answer) && q.options[q.answer]?.t && q.explain.length));
  const images = Array.from({ length: 8 }, (_, i) => json('../public/nbme-step1/form' + form + '/' + i + '.json')).flat();
  assert.equal(images.length, 200);
  const all = [...scored, ...review].sort((a, b) => a.scan.n - b.scan.n);
  assert.equal(new Set(all.map(q => q.stem)).size, 200);
  all.forEach((q, i) => {
    assert.equal(q.id, 'b' + (Math.floor(i / 50) + 1) + '-q' + String(i % 50 + 1).padStart(2, '0'));
    assert.equal(q.sourceNumber, i % 50 + 1);
    assert.equal(q.scan.form, form);
    assert.equal(q.scan.n, i + 1);
    assert.ok(q.stem && q.options.every(o => o.t));
    const image = Buffer.from(images[i], 'base64');
    assert.equal(image.toString('ascii', 8, 12), 'WEBP');
    assert.equal(image.readUInt32LE(4) + 8, image.length);
  });
});

test('NBME 28 includes review paragraphs and a matching answer scan for every question', () => {
  const blocks = json('../src/data/nbme/step1Form28.json');
  for (const q of blocks.flatMap(b => b.questions)) {
    assert.ok(Array.isArray(q.explain) && q.explain.length && q.explain.every(p => p.trim()));
    assert.equal(q.scan.answerImage, '/nbme-step1/form28/answers/' + q.scan.n + '.webp');
    const image = readFileSync(new URL('../public' + q.scan.answerImage, import.meta.url));
    assert.equal(image.toString('ascii', 8, 12), 'WEBP');
    assert.equal(image.readUInt32LE(4) + 8, image.length);
  }
});

test('NBME 13 preserves source numbering and excludes disputed and missing answers', () => {
  const blocks = json('../src/data/nbme/step1Form13.json');
  const missing = [[21, 37, 49], [7, 30, 43, 48], [], []];
  const review = blocks.flatMap(b => b.reviewOnly || []);
  assert.deepEqual(review.map(q => q.id), ['b2-q23', 'b2-q31', 'b4-q50']);
  assert.ok(review.every(q => q.answer === null));
  assert.deepEqual(blocks.map(b => b.questions.length), [47, 44, 50, 49]);
  const pages = Array.from({ length: 8 }, (_, i) => json('../public/nbme-step1/form13/' + i + '.json'));
  assert.deepEqual(pages.map(p => p.length), [25, 25, 25, 25, 25, 25, 25, 18]);
  const images = pages.flat();
  let n = 0;
  for (const [i, block] of blocks.entries()) {
    const items = block.questions.concat(block.reviewOnly || []).sort((a, b) => a.sourceNumber - b.sourceNumber);
    const numbers = Array.from({ length: 50 }, (_, j) => j + 1).filter(j => !missing[i].includes(j));
    assert.deepEqual(items.map(q => q.sourceNumber), numbers);
    for (const q of items) {
      assert.equal(q.id, 'b' + (i + 1) + '-q' + String(q.sourceNumber).padStart(2, '0'));
      assert.ok(q.stem && q.explain?.length && q.options.every(o => o.t));
      if (!review.includes(q)) assert.ok(Number.isInteger(q.answer) && q.options[q.answer]?.t);
      assert.equal(q.scan.form, 13);
      assert.equal(q.scan.n, ++n);
      const image = Buffer.from(images[n - 1], 'base64');
      assert.equal(image.toString('ascii', 8, 12), 'WEBP');
      assert.equal(image.readUInt32LE(4) + 8, image.length);
    }
  }
  assert.equal(n, images.length);
});

test('NBME 15 skips only Block 2 question 50 and keeps scan and answer numbering aligned', () => {
  const blocks = json('../src/data/nbme/step1Form15.json');
  assert.deepEqual(blocks.map(b => b.questions.length), [50, 49, 50, 50]);
  const pages = Array.from({ length: 8 }, (_, i) => json('../public/nbme-step1/form15/' + i + '.json'));
  assert.deepEqual(pages.map(p => p.length), [25, 25, 25, 25, 25, 25, 25, 24]);
  const images = pages.flat();
  const questions = blocks.flatMap(b => b.questions);
  assert.equal(new Set(questions.map(q => q.stem)).size, 199);
  for (const [i, q] of questions.entries()) {
    const source = i < 99 ? i : i + 1;
    assert.equal(q.id, 'b' + (Math.floor(source / 50) + 1) + '-q' + String(source % 50 + 1).padStart(2, '0'));
    assert.equal(q.sourceNumber, source % 50 + 1);
    assert.equal(q.scan.form, 15);
    assert.equal(q.scan.n, i + 1);
    assert.ok(q.stem && q.options.every(o => o.t) && Number.isInteger(q.answer) && q.options[q.answer]);
    const image = Buffer.from(images[i], 'base64');
    assert.equal(image.toString('ascii', 8, 12), 'WEBP');
    assert.equal(image.readUInt32LE(4) + 8, image.length);
  }
  // The highlighted choice can differ from the filled radio button in the screenshot.
  assert.equal(questions[42].answer, 4);
  assert.equal(questions[81].answer, 3);
  assert.equal(questions[165].answer, 5);
});

test('NBME 18 offers 200 unscored practice items with matching scans and no graded questions', () => {
  const blocks = json('../src/data/nbme/step1Form18.json');
  assert.equal(blocks.length, 4);
  const scans = Array.from({ length: 8 }, (_, i) => {
    const page = json('../public/nbme-step1/form18/' + i + '.json');
    assert.equal(page.length, 25);
    return page;
  }).flat();
  assert.equal(new Set(scans).size, 200);
  for (const [i, block] of blocks.entries()) {
    assert.deepEqual(block.questions, []);
    assert.equal(block.practice.length, 50);
    for (const [j, q] of block.practice.entries()) {
      assert.equal(q.id, 'b' + (i + 1) + '-q' + String(j + 1).padStart(2, '0'));
      assert.equal(q.answer, null);
      assert.ok(q.stem && q.options.length >= 4 && q.options.every(o => o.t));
      assert.equal(q.scan.form, 18);
      assert.equal(q.scan.n, i * 50 + j + 1);
      const image = Buffer.from(scans[q.scan.n - 1], 'base64');
      assert.equal(image.toString('ascii', 8, 12), 'WEBP');
      assert.equal(image.readUInt32LE(4) + 8, image.length);
    }
  }
});

test('NBME 4 skips only Block 2 question 1 and keeps scan and answer numbering aligned', () => {
  const blocks = json('../src/data/nbme/step1Form4.json');
  assert.deepEqual(blocks.map(b => b.questions.length), [50, 49, 50, 50]);
  const pages = Array.from({ length: 8 }, (_, i) => json('../public/nbme-step1/form4/' + i + '.json'));
  assert.deepEqual(pages.map(p => p.length), [25, 25, 25, 25, 25, 25, 25, 24]);
  const images = pages.flat();
  const questions = blocks.flatMap(b => b.questions);
  assert.equal(new Set(questions.map(q => q.stem)).size, 199);
  for (const [i, q] of questions.entries()) {
    const source = i < 50 ? i : i + 1;
    assert.equal(q.id, 'b' + (Math.floor(source / 50) + 1) + '-q' + String(source % 50 + 1).padStart(2, '0'));
    assert.equal(q.sourceNumber, source % 50 + 1);
    assert.equal(q.scan.form, 4);
    assert.equal(q.scan.n, i + 1);
    assert.ok(q.stem && q.options.every(o => o.t) && Number.isInteger(q.answer) && q.options[q.answer]);
    const image = Buffer.from(images[i], 'base64');
    assert.equal(image.toString('ascii', 8, 12), 'WEBP');
    assert.equal(image.readUInt32LE(4) + 8, image.length);
  }
  // Use the highlighted row or figure label, even when the screenshot shows another selection.
  assert.equal(questions[1].answer, 3);
  assert.equal(questions[20].answer, 7);
  assert.equal(questions[58].answer, 3);
  assert.equal(questions.filter(q => q.explain.length).length, 2);
});

test('NBME 19 skips only Block 2 question 4 and keeps scan and answer numbering aligned', () => {
  const blocks = json('../src/data/nbme/step1Form19.json');
  assert.deepEqual(blocks.map(b => b.questions.length), [50, 49, 50, 50]);
  const pages = Array.from({ length: 8 }, (_, i) => json('../public/nbme-step1/form19/' + i + '.json'));
  assert.deepEqual(pages.map(p => p.length), [25, 25, 25, 25, 25, 25, 25, 24]);
  const images = pages.flat();
  const questions = blocks.flatMap(b => b.questions);
  assert.equal(new Set(questions.map(q => q.stem)).size, 199);
  for (const [i, q] of questions.entries()) {
    const source = i < 53 ? i : i + 1;
    assert.equal(q.id, 'b' + (Math.floor(source / 50) + 1) + '-q' + String(source % 50 + 1).padStart(2, '0'));
    assert.equal(q.sourceNumber, source % 50 + 1);
    assert.equal(q.scan.form, 19);
    assert.equal(q.scan.n, i + 1);
    assert.ok(q.stem && q.options.every(o => o.t) && Number.isInteger(q.answer) && q.options[q.answer]);
    const image = Buffer.from(images[i], 'base64');
    assert.equal(image.toString('ascii', 8, 12), 'WEBP');
    assert.equal(image.readUInt32LE(4) + 8, image.length);
  }
  // The answer slides highlight the second column for these questions.
  for (const [id, answer] of [['b3-q31', 8], ['b4-q48', 5]]) {
    const q = questions.find(item => item.id === id);
    assert.equal(q.options.length, 10);
    assert.equal(q.answer, answer);
  }
  assert.equal(questions[2].answer, 3);
  assert.equal(questions[150].sourceNumber, 2);
});

test('NBME 32 retains all 200 scans and leaves four missing or tentative answers unscored', () => {
  const blocks = json('../src/data/nbme/step1Form32.json');
  assert.deepEqual(blocks.map(b => b.questions.length), [48, 49, 49, 50]);
  const review = blocks.flatMap(b => b.reviewOnly || []);
  assert.deepEqual(review.map(q => q.id), ['b1-q04', 'b1-q29', 'b2-q18', 'b3-q11']);
  assert.ok(review.every(q => q.answer === null));
  const scored = blocks.flatMap(b => b.questions);
  assert.ok(scored.every(q => Number.isInteger(q.answer) && q.options[q.answer]?.t));
  const scans = Array.from({ length: 8 }, (_, page) => {
    const chunk = json('../public/nbme-step1/form32/' + page + '.json');
    assert.equal(chunk.length, 25);
    return chunk;
  }).flat();
  assert.equal(new Set(scans).size, 200);
  const all = [...scored, ...review].sort((a, b) => a.scan.n - b.scan.n);
  assert.equal(new Set(all.map(q => q.stem)).size, 200);
  for (const [i, q] of all.entries()) {
    assert.equal(q.id, 'b' + (Math.floor(i / 50) + 1) + '-q' + String(i % 50 + 1).padStart(2, '0'));
    assert.equal(q.scan.form, 32);
    assert.equal(q.scan.n, i + 1);
    assert.ok(q.stem && q.explain.length && q.options.length >= 3 && q.options.every(o => o.t));
    const image = Buffer.from(scans[i], 'base64');
    assert.equal(image.toString('ascii', 8, 12), 'WEBP');
    assert.equal(image.readUInt32LE(4) + 8, image.length);
  }
});

test('NBME 33 preserves marked answers and restored choice counts', () => {
  const questions = json('../src/data/nbme/step1Form33.json').flatMap(b => b.questions);
  for (const [number, letter, count] of [
    [27, 'D', 6], [52, 'E', 6], [54, 'F', 6], [63, 'C', 10], [92, 'B', 5],
    [113, 'C', 5], [120, 'A', 5], [143, 'C', 5], [152, 'B', 5], [158, 'B', 5], [196, 'B', 6],
  ]) {
    const q = questions[number - 1];
    assert.equal(q.options.length, count);
    assert.equal(q.answer, letter.charCodeAt(0) - 65);
  }
});

for (const [edition, counts, key] of [
  ['Old', [40, 40, 39], 'BACCACCCABACBCEDADAACFABBEEECCCACABBAEEBBAADBEDDCDDECAEBCACAEEBBBDDDEEEDAABCCBADBDBEADDCBDCCACEEADEEABCBEAAAAFABCDAEEEA'],
  ['New', [40, 40, 40], 'BEDAEABBGDHBEDADACACFDEBABAAAABCDDCACEABDBABDAAECBDABBACCEEDCCDDEBDAFBDEBACCDBFEDDECDACDEAAAFBCBBDDADDBACCCEEDDDBBBABCDF'],
]) test(edition + ' Free 120 preserves source numbers, answers, explanations and scans', () => {
  const form = 'free120-' + edition.toLowerCase();
  const blocks = json('../src/data/nbme/step1Free120' + edition + '.json');
  assert.deepEqual(blocks.map(b => b.questions.length), counts);
  const questions = blocks.flatMap(b => b.questions);
  const images = Array.from({ length: 5 }, (_, i) => json('../public/nbme-step1/form' + form + '/' + i + '.json')).flat();
  assert.equal(images.length, key.length);
  assert.equal(questions.length, key.length);
  for (const [i, q] of questions.entries()) {
    assert.equal(q.sourceNumber, i + 1);
    assert.equal(q.id, 'b' + (1 + Math.floor(i / 40)) + '-q' + String(i + 1).padStart(2, '0'));
    assert.ok(q.stem && q.options[q.answer]?.t);
    assert.ok(q.explain[0].trim());
    assert.equal(String.fromCharCode(65 + q.answer), key[i]);
    assert.equal(q.scan.form, form);
    assert.equal(q.scan.n, i + 1);
    assert.equal(Buffer.from(images[i], 'base64').toString('ascii', 8, 12), 'WEBP');
  }
});
