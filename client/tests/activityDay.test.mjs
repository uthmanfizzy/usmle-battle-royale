import test from 'node:test';
import assert from 'node:assert/strict';
import { todayLocal, shiftDate, tomorrow, readActivityDay } from '../src/utils/activityDay.mjs';

test('local days include exactly their own sessions and notes across clock changes', async t => {
  const original = process.env.TZ;
  t.after(() => {
    if (original === undefined) delete process.env.TZ;
    else process.env.TZ = original;
  });
  let rows;
  const requests = t.mock.method(globalThis, 'fetch', async url => {
    const params = new URL(url).searchParams;
    const start = Date.parse(params.get('date') + 'T00:00:00Z') + Number(params.get('tz')) * 60000;
    const sessions = rows.filter(s => Date.parse(s.ended_at) >= start && Date.parse(s.ended_at) < start + 86400000);
    return Response.json({ sessions, notes: Object.fromEntries(sessions.map(s => [s.ended_at, 'note'])) });
  });
  for (const [zone, date, hours, first] of [
    ['Europe/London', '2026-07-10', 24, '2026-07-09T23:00:00Z'],
    ['Europe/London', '2026-03-29', 23, '2026-03-29T00:00:00Z'],
    ['Europe/London', '2026-10-25', 25, '2026-10-24T23:00:00Z'],
    ['Asia/Kathmandu', '2026-01-01', 24, '2025-12-31T18:15:00Z'],
    ['America/Los_Angeles', '2026-12-13', 24, '2026-12-13T08:00:00Z'],
  ]) {
    process.env.TZ = zone;
    const start = Date.parse(first);
    const end = start + hours * 3600000;
    assert.equal(todayLocal(new Date(start)), date);
    assert.equal(todayLocal(new Date(end)), shiftDate(date, 1));
    assert.equal(+tomorrow(new Date(start)), end);
    rows = [start - 1, start, start + 7200000, end - 1, end].map((ms, id) => ({ id, ended_at: new Date(ms).toISOString() }));
    const before = requests.mock.callCount();
    const result = await readActivityDay('https://example.com/activity', date, {});
    assert.deepEqual(result.sessions.map(s => s.id), [1, 2, 3]);
    assert.equal(Object.keys(result.notes).length, 3);
    assert.equal(requests.mock.callCount() - before, hours > 24 ? 2 : 1);
  }
});

test('a private timeline remains hidden', async t => {
  t.mock.method(globalThis, 'fetch', async () => Response.json({ hidden: true, visibility: 'friends' }));
  const day = await readActivityDay('https://example.com/activity', '2026-12-13', {});
  assert.deepEqual(day, { hidden: true, visibility: 'friends', sessions: [] });
});
