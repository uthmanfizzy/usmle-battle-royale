import test from 'node:test';
import assert from 'node:assert/strict';
import { finishPlan, sessionQuestions } from '../src/utils/ambossPlan.mjs';

test('forecast includes today, rounds partial days up and handles year boundaries', () => {
  const today = new Date(2026, 11, 31, 15);
  assert.equal(finishPlan(40, 40, today).finish.getTime(), today.getTime());
  assert.deepEqual(finishPlan(41, 40, today), { days: 2, finish: new Date(2027, 0, 1, 15) });
  assert.equal(finishPlan(0, 40).days, 0);
  for (const invalid of [0, -1, 1.5, NaN]) assert.equal(finishPlan(40, invalid), null);
});

test('limited sessions advance through unanswered questions before reviewing older attempts', () => {
  const items = [{id: 1, last: {answered_at: '2026-03-04'}}, {id: 2}, {id: 3, last: {answered_at: '2026-03-02'}}, {id: 4}];
  assert.deepEqual(sessionQuestions(items, 3, false).map(q => q.id), [2, 4, 3]);
  assert.deepEqual(sessionQuestions(items, 2, true).map(q => q.id).sort(), [2, 4]);
  assert.deepEqual(sessionQuestions(items, 0, false), items);
  assert.deepEqual(sessionQuestions(items, 50, false), items);
  assert.deepEqual(items.map(q => q.id), [1, 2, 3, 4]);
});
