import test from 'node:test';
import assert from 'node:assert/strict';
import { finishPlan, mixSystems, sessionQuestions } from '../src/utils/ambossPlan.mjs';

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

const bank = ['heart', 'lung', 'brain'].flatMap(system =>
  [1, 2, 3].map(n => ({ system, id: system + n, last: n === 1 ? {} : null })));

test('mixed blocks randomize rounds, avoid adjacent repeats and prefer fresh questions per system', () => {
  const original = structuredClone(bank);
  for (const value of [0, 0.5, 0.99]) {
    const mixed = mixSystems(bank, 6, () => value);
    assert.equal(new Set(mixed).size, 6);
    assert.ok(mixed.every((q, i) => !q.last && q.system !== mixed[i - 1]?.system));
    for (const start of [0, 3]) {
      assert.equal(new Set(mixed.slice(start, start + 3).map(q => q.system)).size, 3);
    }
  }
  assert.notEqual(mixSystems(bank, 1, () => 0)[0].system, mixSystems(bank, 1, () => 0.99)[0].system);
  assert.deepEqual(bank, original);
});

test('mixed blocks handle uneven, empty and review-only pools without dropping or duplicating questions', () => {
  const uneven = bank.slice(0, 4);
  for (const limit of [0, undefined, 99]) {
    const mixed = mixSystems(uneven, limit);
    assert.equal(mixed.length, uneven.length);
    assert.deepEqual(new Set(mixed), new Set(uneven));
    assert.notEqual(mixed[0].system, mixed[1].system);
  }
  assert.deepEqual(mixSystems([], 10), []);
  assert.equal(mixSystems(bank.filter(q => q.last), 2).length, 2);
  assert.equal(mixSystems(bank.slice(0, 3), 2).length, 2);
});

import { dayStart, dailyProgress } from '../src/utils/ambossPlan.mjs';
test('today uses local calendar boundaries, counts a retry once and allows exceeding the goal', () => {
  const start = dayStart(new Date(2026, 2, 8, 13));
  const next = new Date(2026, 2, 9).getTime();
  const answers = new Map([['old', start - 1], ['a', start], ['b', next - 1], ['new', next]]);
  assert.deepEqual(dailyProgress(answers, '60', start), { count: 2, target: 60, left: 58 });
  answers.set('a', start + 3000);
  assert.deepEqual(dailyProgress(answers, '1', start), { count: 2, target: 1, left: 0 });
  assert.deepEqual(dailyProgress(answers, '', next), { count: 1, target: 0, left: 0 });
});
