const test = require('node:test');
const assert = require('node:assert/strict');
const attachSocial = require('../social');

const uuid = n => '00000000-0000-0000-0000-' + String(n).padStart(12, '0');
const [alice, bob, outsider, id] = [1, 2, 3, 4].map(uuid);

function setup(friends = true) {
  const message = { id, sender_id: alice, recipient_id: bob, body: 'hi' };
  const events = [];
  const routes = {};
  const register = (path, ...handlers) => { routes[path] = handlers.at(-1); };
  const supabase = {
    from(table) {
      const filters = {};
      let patch;
      return {
        select() { return this; },
        eq(key, value) { filters[key] = value; return this; },
        update(value) { patch = value; return this; },
        limit() {
          assert.equal(table, 'friends');
          return { data: friends && filters.status === 'accepted' ? [{ id }] : [] };
        },
        maybeSingle() {
          assert.equal(table, 'direct_messages');
          if (!Object.entries(filters).every(([k, v]) => message[k] === v)) return { data: null };
          if (patch) Object.assign(message, patch);
          return { data: message };
        },
      };
    },
  };
  attachSocial({
    app: { get: register, post: register, put: register }, supabase,
    requireAuth() {}, rateLimit: () => () => {},
    io: { to: room => ({ emit: (name, change) => events.push({ room, name, change }) }) },
  });
  async function react(userId, emoji) {
    const res = { code: 200, status(n) { this.code = n; return this; }, json(v) { this.body = v; } };
    await routes['/api/messages/:id/reaction']({ userId, params: { id }, body: { emoji } }, res);
    return res.code;
  }
  return { message, events, react };
}

test('both participants may change and remove their own reaction independently', async () => {
  const { message, events, react } = setup();
  assert.equal(await react(alice, '👍'), 200);
  assert.deepEqual(events.map(e => e.room), ['user_' + alice, 'user_' + bob]);
  assert.ok(events.every(e => e.name === 'message_reaction'));
  assert.equal(await react(bob, '❤️'), 200);
  assert.equal(await react(alice, '🔥'), 200);
  assert.equal(message.sender_reaction, '🔥');
  assert.equal(await react(bob, null), 200);
  assert.equal(message.sender_reaction, '🔥');
  assert.equal(message.recipient_reaction, null);
  assert.equal(message.body, 'hi');
});

test('reject invalid reactions, unrelated users and former friends', async () => {
  const { react, events } = setup();
  assert.equal(await react(alice, 'abc'), 400);
  assert.equal(await react(alice, undefined), 400);
  assert.equal(await react(outsider, '🔥'), 404);
  assert.equal(await setup(false).react(bob, '🔥'), 403);
  assert.equal(events.length, 0);
});
