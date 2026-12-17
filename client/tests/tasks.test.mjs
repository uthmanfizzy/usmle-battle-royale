import test from 'node:test';
import assert from 'node:assert/strict';
import { groupPending, pendingRows, movePriority, MINUTE, readTasks, schedule } from '../src/tasks/store.mjs';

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

import { takeDue, snooze } from '../src/tasks/store.mjs';

test('personal schedules are independent through edits, snooze and default changes', () => {
  const initial = schedule({ ...active, items: [
    ...active.items, { id: 'b', minutes: 1440 }, { id: 'c', minutes: 0 },
  ] }, 100);
  const { list, due } = takeDue(initial, initial.next);
  assert.deepEqual(due.map(t => t.id), ['a']);
  const delayed = snooze(list, due, initial.next);
  assert.equal(delayed.next, initial.next + 10 * MINUTE);
  assert.equal(delayed.items[1].next, 100 + 1440 * MINUTE);
  const defaultsOff = schedule({ ...delayed, minutes: 0 }, 500, true);
  assert.equal(defaultsOff.next, initial.items[1].next);
  assert.equal(defaultsOff.items[2].next, 0);
});

test('missed repeats produce one notification, a one-off expires and inactive tasks stay off', () => {
  const now = 100 + 150 * MINUTE;
  const initial = schedule({ minutes: 30, items: [
    { id: 'hour', next: 100, minutes: 60 },
    { id: 'once', next: 100, minutes: 0, once: true },
    { id: 'done', next: 100, done: true },
  ] }, now);
  const { list, due } = takeDue(initial, now);
  assert.deepEqual(due.map(t => t.id), ['hour', 'once']);
  assert.equal(list.next, 100 + 180 * MINUTE);
  assert.equal(list.items[1].next, 0);
  assert.equal(takeDue(list, now).due.length, 0);
});

test('pending reminders use actual next time, keep ties stable and separate disabled tasks', () => {
  const tasks = [
    { id: 'off', next: 0 },
    { id: 'long', minutes: 5, next: 8000 },
    { id: 'once', minutes: 0, next: 4000 },
    { id: 'repeat', minutes: 60, next: 4000 },
    { id: 'done', done: true, next: 1000 },
  ];
  const before = structuredClone(tasks);
  assert.deepEqual(groupPending(tasks), {
    scheduled: [tasks[2], tasks[3], tasks[1]], off: [tasks[0]],
  });
  assert.deepEqual(tasks, before);
});

test('received reminders sort across time zones and leave unscheduled requests last', () => {
  const off = { next_at: null };
  const early = { next_at: '2026-12-14T01:00:00+03:00' };
  const late = { next_at: '2026-12-13T23:00:00Z' };
  assert.deepEqual(groupPending([late, off, early]), { scheduled: [early, late], off: [off] });
});

test('priority crosses inbox boundaries without changing reminder order or storing request text', () => {
  const personal = [{ id: 'a', next: 5000 }, { id: 'b', next: 1000 }];
  const inbox = [{ id: 'a', body: 'Private request', next_at: null }];
  const rows = pendingRows(personal, inbox);
  const order = movePriority(rows, 2, 0);
  assert.deepEqual(order, ['received:a', 'personal:b', 'personal:a']);
  const changed = [{ id: 'new', next: 0 }, ...personal.map(t => ({ ...t, next: 0 }))];
  const ranked = pendingRows(changed, inbox, order);
  assert.deepEqual(ranked.map(r => r.key), [...order, 'personal:new']);
  assert.deepEqual(movePriority(ranked, 1, 2, order), ['received:a', 'personal:a', 'personal:b', 'personal:new']);
  assert.deepEqual(pendingRows(personal, inbox, undefined).map(r => r.task), [personal[1], personal[0], inbox[0]]);
});

test('reordering while the inbox loads preserves received and completed task positions', () => {
  const personal = [{ id: 'a' }, { id: 'b', done: true }, { id: 'c' }];
  const previous = ['received:x', 'personal:a', 'personal:b', 'personal:c'];
  const order = movePriority(pendingRows(personal, [], previous), 1, 0, previous);
  assert.deepEqual(order, ['received:x', 'personal:c', 'personal:b', 'personal:a']);
  assert.deepEqual(pendingRows(personal, [{ id: 'x' }], order).map(r => r.key),
    ['received:x', 'personal:c', 'personal:a']);
});
