import test from 'node:test';
import assert from 'node:assert/strict';
import { trackerRows } from '../src/studyTrackerRows.mjs';

const members = [{ id: 'me', count: 4 }, { id: 'friend', count: 6 }, { id: 'private', count: 2 }];
const daily = {
  ready: true, share: true, me: 18, meKinds: { long: 10, medium: 8 },
  friends: { friend: { today: 11, kinds: { quick: 11 } }, unrelated: { today: 500 } },
};

test('switching periods re-ranks the same group without mutating session totals', () => {
  const mine = { count: 5, kinds: { quick: 5 } };
  const day = trackerRows(members, 'me', mine, daily);
  assert.deepEqual(day.map(m => m.count), [18, 11]);
  assert.deepEqual(day[0].kinds, daily.meKinds);
  assert.deepEqual(day[1].kinds, daily.friends.friend.kinds);
  assert.deepEqual(trackerRows(members, 'me', mine, null).map(m => m.count), [6, 5, 2]);
  assert.deepEqual(members.map(m => m.count), [4, 6, 2]);
});

test('private and unavailable counts cannot be mistaken for zero or session figures', () => {
  assert.deepEqual(trackerRows(members, 'me', null, { ...daily, ready: false }), []);
  const own = trackerRows(members, 'me', null, { ...daily, share: false, me: 0 });
  assert.deepEqual(own.map(m => [m.id, m.count]), [['me', 0]]);
});
