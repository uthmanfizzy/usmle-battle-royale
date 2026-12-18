import test from 'node:test';
import assert from 'node:assert/strict';
import { stemClues } from './stemClues.js';

const make = (q, why) => ({ q, why, a: 1, o: ['Other', 'Answer'] });

test('separate clues open the corresponding sentence in stem order', () => {
  const q = make('High calcium and low phosphate. Why?', 'Low phosphate is the second clue. High calcium is the first clue.');
  const clues = stemClues(q);
  assert.deepEqual(clues.map(c => q.q.slice(c.start, c.end)), ['High calcium', 'low phosphate']);
  assert.deepEqual(clues.map(c => c.detail), [['High calcium is the first clue.'], ['Low phosphate is the second clue.']]);
});

test('preserves a negative qualifier', () => {
  const q = make('No fever after exposure. Why?', 'Fever would suggest another cause.');
  const [clue] = stemClues(q);
  assert.equal(q.q.slice(clue.start, clue.end), 'No fever');
});

test('short recall keeps the answer, does not borrow a comparison', () => {
  const q = make('CD4 binds?', 'Helper T cells.');
  const data = {papers: { 's1-test': [[0, 2], [1, 0]] }, facts: ['Distractor.', 'More detail.']};
  const [clue] = stemClues(q, 's1-test-0', data);
  assert.equal(q.q.slice(clue.start, clue.end), 'CD4');
  assert.equal(clue.answer, 'Answer');
  assert.deepEqual(clue.detail, ['Helper T cells.']);
  assert.deepEqual(stemClues(q, 's1-test-1', data)[0].detail, ['Helper T cells.', 'More detail.']);
});
