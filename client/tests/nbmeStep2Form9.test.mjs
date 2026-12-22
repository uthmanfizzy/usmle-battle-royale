import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { questionText } from '../src/data/nbme/exportQuestions.mjs';

const json = path => JSON.parse(readFileSync(new URL(path, import.meta.url)));
const blocks = json('../src/data/nbme/step2Form9.json');
const items = blocks.flatMap(b => b.questions);

test('Step 2 CK Form 9 preserves source order and scores all 200 supplied keys', () => {
  assert.deepEqual(blocks.map(b => b.questions.length), Array(10).fill(20));
  assert.equal(items.map(q => String.fromCharCode(65 + q.answer)).join(''),
    'AEEBCGBFACECEEBEAACAAEEBDEBACDFEEBECCBCCDBBABCEEDDEDDBBDECCDEDDBDEADDCADAEDEBEAEEEDCEDLADEEBDDBBCAACBGDBDCEABEEECAECFCDCCCAEADBEAABFBEDFDBABDBDECBBEBAADBBBDDEEBEDBFADCAAEGADCEBADCAFDBCIAAEABBABCCEEBAC');
  items.forEach((q,i) => {
    assert.equal(q.id, 'sec' + (1 + Math.floor(i / 50)) + '-q' + String(i % 50 + 1).padStart(2, '0'));
    assert.ok(q.topic.split(' / ')[0] && q.stem && q.options.every(o => o.t.trim()));
    assert.equal(q.explain[0], 'Correct Answer: ' + String.fromCharCode(65 + q.answer) + '. ' + q.options[q.answer].t);
    assert.match(q.explain[2], /^Incorrect Answers?:/);
    assert.match(q.explain[3], /^Educational Objective:/);
  });
  const text = questionText({ name: 'NBME 9' }, blocks);
  assert.equal(text.match(/^NBME 9 · Block /gm).length, 200);
  assert.doesNotMatch(text, /Correct Answer:|Educational Objective:|Score Report/);
  assert.match(items[92].stem, /900 mg/);
  assert.match(items[194].stem, /7\.32/);
});

test('Step 2 CK Form 9 joins 19 continuation pages and serves one scan per question', () => {
  const scans = Array.from({length:8}, (_, i) => json('../public/nbme-step2/form9/' + i + '.json')).flat();
  assert.equal(scans.length, 200);
  assert.equal(new Set(scans).size, 200);
  items.forEach(({scan},i) => {
    assert.deepEqual([scan.step, scan.form, scan.n], [2, 9, i+1]);
    assert.equal(Buffer.from(scans[i], 'base64').toString('ascii', 8, 12), 'WEBP');
  });
});
