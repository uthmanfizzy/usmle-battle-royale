import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import blocks from '../src/data/nbme/form13.js';
import { questionText } from '../src/data/nbme/exportQuestions.mjs';

const questions = blocks.flatMap(block => block.questions);
const key = 'ABDDBDADAAEAAEAEBAAEBCAADEBCCCDBEDBDCBCCCECBCBCFEDCEEBEEADEEBBECCCAFDDCAECEEEDBCBDDAEAEBDDDEFEDBDAEEGEAAEEBEABBFEDDADBDDDDADABBEDADDDCFICAECCCBEDBDBBDAFECEACDGCEDDEEEEDCABCBDAEEEADECBEAEABCECADDDEEABA';

test('Step 2 CK Form 13 retains saved question IDs, scoring and interactive review', () => {
  assert.deepEqual(blocks.map(b => b.questions.length), Array(10).fill(20));
  assert.equal(questions.map(q => String.fromCharCode(65 + q.answer)).join(''), key);
  questions.forEach((q, i) => {
    assert.equal(q.id, `13-${Math.floor(i / 50) + 1}-${i % 50 + 1}`);
    assert.equal(q.scan, undefined);
    assert.ok(q.topic && q.concept && q.explain.length && q.options.every(o => o.why));
  });
  const text = questionText({ name: 'NBME 13' }, blocks);
  assert.equal(text.match(/^NBME 13 · Block /gm).length, 200);
  assert.doesNotMatch(text, /sourceScans|Correct Answer:|Educational Objective:/);
});

for (const [kind, folder, size] of [['question', '', 25], ['answer', 'answers/', 10]]) {
  test(`Form 13 has a separate original ${kind} image for each item`, () => {
    for (let i = 0; i < questions.length; i += size) {
      const path = `../public/nbme-step2/form13/${folder}${i / size}.json`;
      const images = JSON.parse(readFileSync(new URL(path, import.meta.url)));
      assert.equal(images.length, size);
      images.forEach((data, j) => {
        const scan = questions[i + j].sourceScans[kind];
        assert.equal(scan.n, i + j + 1);
        assert.equal(scan.step, 2);
        assert.equal(scan.form, 13);
        assert.equal(Boolean(scan.answer), kind === 'answer');
        const image = Buffer.from(data, 'base64');
        assert.equal(image.toString('ascii', 8, 16), 'WEBPVP8 ');
        assert.equal(image.readUInt16LE(26), scan.width);
        assert.equal(image.readUInt16LE(28), scan.height);
      });
    }
  });
}
