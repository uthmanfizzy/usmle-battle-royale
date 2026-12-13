import test from 'node:test';
import assert from 'node:assert/strict';
import { MINUTE, readTasks, schedule } from '../src/tasks/store.mjs';

const active = { items: [{ id: 'a', text: 'Call home', done: false }], minutes: 30 };

test('a first task starts the clock and editing or adding keeps the deadline', () => {
  const list = schedule(active, 100);
  assert.equal(list.next, 100 + 30 * MINUTE);
  assert.equal(schedule({ ...list, items: [...list.items, { done: false }] }, 500).next, list.next);
  assert.equal(schedule(list, list.next, true).next, list.next + 30 * MINUTE);
});

test('completion and disabling stop reminders, reopening starts a fresh interval', () => {
  const done = schedule({ ...active, next: 100, items: [{ done: true }] });
  assert.equal(done.next, 0);
  assert.equal(schedule({ ...done, items: active.items }, 800).next, 800 + 30 * MINUTE);
  assert.equal(schedule({ ...active, next: 100, minutes: 0 }).next, 0);
  assert.equal(schedule({ ...active, next: 100, minutes: 5 }, 200, true).next, 200 + 5 * MINUTE);
});

test('reload preserves an overdue task or a snooze and tolerates bad storage', t => {
  const old = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  t.after(() => {
    if (old) Object.defineProperty(globalThis, 'localStorage', old);
    else delete globalThis.localStorage;
  });
  const values = { a: JSON.stringify({ ...active, next: 77 }), b: 'invalid' };
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: { getItem: key => values[key] } });
  assert.equal(readTasks('a').next, 77);
  assert.deepEqual(readTasks('b').items, []);
  assert.equal(readTasks('missing').next, 0);
  const next = Date.now() + 10 * MINUTE;
  values.a = JSON.stringify({ ...active, next });
  assert.equal(readTasks('a').next, next);
});
