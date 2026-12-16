const test = require('node:test');
const assert = require('node:assert/strict');
const attachSocial = require('../social');

const userId = '12345678-1234-1234-1234-123456789abc';

test('private daily counts include the owner and roll over at local midnight', async t => {
  t.mock.timers.enable({ apis: ['Date'], now: Date.parse('2026-06-11T22:59:59Z') });
  const register = (path, ...stack) => { routes[path] = stack.at(-1); };
  const routes = {};
  const supabase = {
    from(table) {
      assert.equal(table, 'live_question_counts');
      return {
        select() { return this; },
        in: async () => ({ data: [{
          user_id: userId, share: false, day: '2026-06-11', tz_offset: -60,
          count: 38, kinds: { long: 35, medium: 3 },
        }] }),
      };
    },
  };
  attachSocial({ app: { get: register, post: register, put: register }, supabase, rateLimit: () => () => {} });
  const read = async () => {
    let result;
    await routes['/api/live/friends']({ userId }, { json(data) { result = data; } });
    return result;
  };
  const before = await read();
  assert.equal(before.me, 38);
  assert.deepEqual(before.meKinds, { quick: 0, medium: 3, long: 35 });
  assert.equal(before.share, false);
  assert.deepEqual(before.friends, {});
  t.mock.timers.tick(1000);
  const after = await read();
  assert.equal(after.me, 0);
  assert.deepEqual(after.meKinds, { quick: 0, medium: 0, long: 0 });
});
