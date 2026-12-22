import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { questionText } from '../src/data/nbme/exportQuestions.mjs';

const json = path => JSON.parse(readFileSync(new URL(path, import.meta.url)));
const blocks = json('../src/data/nbme/step2Form10.json');
const scored = blocks.flatMap(b => b.questions);
const review = blocks.flatMap(b => b.reviewOnly || []);
const all = [...scored, ...review].sort((a,b) => a.scan.n - b.scan.n);

test('Step 2 CK Form 10 excludes missing cardiac audio from scoring and export', () => {
  assert.deepEqual(blocks.map(b => b.questions.length), [20,20,20,20,20,20,20,20,20,19]);
  assert.deepEqual(review.map(q => q.id), ['sec1-q25']);
  assert.equal(review[0].answer, null);
  assert.match(review[0].explain[0], /recording/);
  const text = questionText({name:'NBME 10'}, blocks);
  assert.equal(text.match(/^NBME 10 · Block /gm).length, 199);
  assert.ok(!text.includes(review[0].stem));
  assert.doesNotMatch(text, /Correct Answer:|Educational Objective:/);
});

test('Step 2 CK Form 10 matches all 200 original keys, explanations and scans', () => {
  const keys = 'AAFECDBBBEEBEDDDEDDEBDEEDEBCFEDEBBDDBEECBDADDDDBDBACDGDDEBBAADAACCDDACABDAAEDECEEDDEBDACACDFBACDAEBCAAAABADEBCFFBCEAAFCBDEAABEBABBBBDCBDGDBEAEBDEDEEECGDCBDEBDDCIDCEECEABDCAAAGECDEDDAAEEFCDBDFDCDACEAEE';
  const images = Array.from({length:8}, (_,i) => json('../public/nbme-step2/form10/' + i + '.json')).flat();
  assert.equal(new Set(images).size, 200);
  assert.equal(all.length, 200);
  all.forEach((q,i) => {
    assert.equal(q.id, 'sec' + (1 + Math.floor(i/50)) + '-q' + String(i%50 + 1).padStart(2,'0'));
    assert.deepEqual([q.scan.step,q.scan.form,q.scan.n],[2,10,i+1]);
    assert.equal(Buffer.from(images[i],'base64').toString('ascii',8,12),'WEBP');
    assert.ok(q.stem && q.options.every(o => o.t.trim()));
    const index = keys.charCodeAt(i) - 65;
    if (i !== 24) assert.equal(q.answer,index);
    assert.ok(q.explain.includes('Correct Answer: ' + keys[i] + '. ' + q.options[index].t));
    assert.ok(q.explain.some(s => s.startsWith('Incorrect Answer')));
    if (i !== 199) assert.match(q.explain.at(-1), /^Educational Objective:/);
  });
});
