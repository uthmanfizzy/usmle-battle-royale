import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { questionText } from '../src/data/nbme/exportQuestions.mjs';

const json = path => JSON.parse(readFileSync(new URL(path, import.meta.url)));
const keys = {
  11: 'BAECABFEBADEADEADDDDBBADEBFCADADDDDACGBDDFDACBAEAAABEDEEBDEDCEADCCAEBDDEDBEAAACAFCCDBAACABCBCABEECBAFADCFDCDBBEBBACCBCBBABBACCBCDDGEBCFEBDAAEABECCAACECACDAABBEEABBDBEABBHDDBDEECDDCDFEEEBACECBEBBBECAEA',
  12: 'ABECDCECAAAEABDEDFCDBDEADABABDEDBDCEEDAEBBADEEECEBBCAADECEGBAGDDCEDAEGCDDCEDAADADBDCBBBBEBEACCACBECAEBEDDCBBCDCAEDBEDEECCECECGCCEAEDCCEBCDEBDEACCCAEACCCCDDADBACEAECBACBDAEADCCECDDECCACDEBEAEAEEBAEADBB',
};

for (const form of [11, 12]) {
  const blocks = json('../src/data/nbme/step2Form' + form + '.json');
  const scored = blocks.flatMap(b => b.questions);
  const review = blocks.flatMap(b => b.reviewOnly || []);
  const all = [...scored, ...review].sort((a,b) => a.scan.n - b.scan.n);

  test('Step 2 CK Form ' + form + ' keeps missing audio out of scores and exports', () => {
    assert.deepEqual(blocks.map(b => b.questions.length), [...Array(9).fill(20), form === 11 ? 19 : 20]);
    assert.deepEqual(review.map(q => q.id), form === 11 ? ['sec4-q28'] : []);
    const text = questionText({name:'NBME ' + form}, blocks);
    assert.equal(text.match(/^NBME \d+ · Block /gm).length, scored.length);
    assert.doesNotMatch(text, /Correct Answer:|Educational Objective:|Score Report/);
    for (const q of review) {
      assert.equal(q.answer, null);
      assert.match(q.explain[0], /recording/);
      assert.ok(!text.includes(q.stem));
    }
  });

  test('Step 2 CK Form ' + form + ' matches 200 original keys, explanations and scans', () => {
    const images = Array.from({length:8}, (_,i) => json('../public/nbme-step2/form' + form + '/' + i + '.json')).flat();
    assert.equal(images.length, 200);
    assert.equal(new Set(images).size, 200);
    assert.equal(all.length, 200);
    all.forEach((q,i) => {
      assert.equal(q.id, 'sec' + (1 + Math.floor(i/50)) + '-q' + String(i%50 + 1).padStart(2,'0'));
      assert.deepEqual([q.scan.step,q.scan.form,q.scan.n],[2,form,i+1]);
      assert.equal(Buffer.from(images[i],'base64').toString('ascii',8,12),'WEBP');
      assert.ok(q.stem && q.options.every(o => o.t.trim()));
      const key = keys[form][i];
      const index = key.charCodeAt(0) - 65;
      if (!review.includes(q)) assert.equal(q.answer,index);
      assert.ok(q.explain.includes('Correct Answer: ' + key + '. ' + q.options[index].t));
      assert.ok(q.explain.some(s => s.startsWith('Incorrect Answer')));
      assert.match(q.explain.at(-1), /^Educational Objective:/);
    });
  });
}
