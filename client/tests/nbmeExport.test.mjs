import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { questionText } from '../src/data/nbme/exportQuestions.mjs';

test('NBME text contains only pre-submit content, including labs and choices', () => {
  const q = {
    stem: 'A {{patient||hidden clue}} has symptoms.', labs: [['Lab', '42']],
    stem2: 'History', image: { alt: 'hidden diagnosis' }, ask: 'Which?',
    options: [{ t: 'First', why: 'hidden rationale' }, { t: 'Second' }],
    answer: 1, explain: ['hidden answer'], topic: 'hidden diagnosis',
  };
  assert.equal(questionText({name:'Form'}, [{name:'Block 2', questions:[q]}]),
    'Form · Block 2 · Question 1\nA patient has symptoms.\nLab — 42\nHistory\n[See original figure]\nWhich?\nA) First\nB) Second');
});

for (const form of [1, 2, 5, 6, 11, 20, 21, 22, 23, 28, 30]) test('whole NBME ' + form + ' and individual blocks export without ratings', () => {
  const blocks = JSON.parse(readFileSync(new URL(form === 1 ? '../src/data/nbme/step1.json' : '../src/data/nbme/step1Form' + form + '.json', import.meta.url)));
  for (const subset of [blocks, ...blocks.map(b => [b])]) {
    const text = questionText({name:'NBME ' + form}, subset);
    assert.equal(text.match(new RegExp("^NBME " + form + " · Block ", "gm")).length, subset.length * 50);
    for (const b of subset) for (const q of b.questions) {
      assert.ok(text.includes(q.stem));
      assert.ok(q.options.every(o => text.includes(o.t)));
    }
  }
});

test('NBME 3 export skips incomplete questions and preserves the next number', () => {
  const blocks = JSON.parse(readFileSync(new URL('../src/data/nbme/step1Form3.json', import.meta.url)));
  const text = questionText({name: 'NBME 3'}, blocks);
  assert.equal(text.match(/^NBME 3 · Block /gm).length, 198);
  assert.ok(text.includes('Block 1 · Question 20'));
  assert.ok(!text.includes('Block 1 · Question 19'));
  assert.ok(!text.includes('Block 2 · Question 50'));
});

test('NBME 7 exports 199 scored questions and preserves source numbers', () => {
  const blocks = JSON.parse(readFileSync(new URL('../src/data/nbme/step1Form7.json', import.meta.url)));
  const text = questionText({name: 'NBME 7'}, blocks);
  assert.equal(text.match(/^NBME 7 · Block /gm).length, 199);
  assert.ok(!text.includes('Block 2 · Question 16'));
  assert.ok(text.includes('Block 2 · Question 17'));
  assert.ok(text.includes('Block 2 · Question 50'));
});
