import test from 'node:test';
import assert from 'node:assert/strict';
import { conciseStem } from '../src/utils/ambossConcise.mjs';

test('compresses a case without using the answer or dropping findings', () => {
  const original = 'A 28-year-old woman comes to the physician because of a 3-day history of **dyspnea**. She denies chest pain. Physical examination reveals no edema. Which of the following is the most likely diagnosis?';
  assert.equal(conciseStem(original), '28y woman presents with 3 days of **dyspnea**. Denies chest pain. Exam shows no edema.\nMost likely diagnosis?');
});

test('preserves table rows, thresholds, timing, and negative prompts', () => {
  const table = 'Test | Result\nBlood pressure is 90 | 90/60 mm Hg';
  const text = 'An 8-month-old boy has fever. His temperature is 38.5°C. Respiratory rate is 42/min.\n' + table + '\nWhich of the following is LEAST likely after 2 hours?';
  assert.equal(conciseStem(text), '8mo boy has fever. Temp 38.5°C. RR 42/min.\n' + table + '\nWhich of the following is LEAST likely after 2 hours?');
});

test('keeps unrecognized and image-only cases intact', () => {
  for (const stem of ['', 'See figure.', 'A patient taking 0.25 mg daily has no history of seizures.']) {
    assert.equal(conciseStem(stem), stem);
  }
});
