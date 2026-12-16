const test = require('node:test');
const assert = require('node:assert/strict');
const { attach, change, submission, next } = require('./taskInbox');
const { taskPush, allowedEndpoint } = require('./taskPush');

test('submission validates text and optional deadline, ignores sender settings', t => {
  t.mock.timers.enable({ apis: ['Date'], now: 1000 });
  const deadline = new Date(90000).toISOString();
  const task = submission({ text: '  Buy milk ', owner: 'other', minutes: 0, deadline });
  assert.equal(task.body, 'Buy milk');
  assert.equal(task.deadline, deadline);
  assert.equal(task.owner, undefined);
  assert.equal(Date.parse(task.next_at), 1801000);
  assert.equal(submission({ text: 'Call' }).deadline, null);
  for (const text of ['', ' ', 'x'.repeat(161), 123]) assert.equal(submission({ text }), null);
  for (const deadline of ['yesterday', new Date(0).toISOString(), 7])
    assert.equal(submission({ text: 'Call', deadline }), null);
});

test('hourly changes reset the timer, off and completion stop it, reopen respects interval', t => {
  t.mock.timers.enable({ apis: ['Date'], now: 10000 });
  const hourly = change({ done: false }, { minutes: 60 });
  assert.equal(Date.parse(hourly.next_at), 3610000);
  assert.equal(change(hourly, { minutes: 0 }).next_at, null);
  assert.equal(change(hourly, { minutes: -1 }), null);
  const done = { ...hourly, ...change(hourly, { done: true }) };
  assert.equal(done.next_at, null);
  assert.equal(change(done, { minutes: 5 }), null);
  assert.equal(change(done, { done: false }).next_at, hourly.next_at);
});

test('public submission routes only to the link owner and returns no inbox data', async () => {
  const handlers = {};
  const app = { get() {}, patch() {}, post(path, ...steps) { handlers[path] = steps.at(-1); } };
  const events = [];
  const room = { use() {}, on() {}, to: owner => ({ emit: (...args) => events.push([owner, ...args]) }) };
  let inserted;
  const db = {
    task_links: { select: () => ({ eq: (_, key) => ({ maybeSingle: () =>
      ({ data: key === 'a'.repeat(43) ? { owner: 'recipient' } : null }) }) }) },
    task_requests: { insert: row => { inserted = row; return {}; } },
    task_devices: { select: () => ({ eq: () => ({ data: [] }) }) },
  };
  const saved = process.env.SUPABASE_SERVICE_ROLE_KEY;
  delete process.env.SUPABASE_SERVICE_ROLE_KEY;
  try {
    attach({ app, io: { of: () => room }, secret: 'test', rateLimit: () => {}, supabase: { from: name => db[name] } });
  } finally { if (saved !== undefined) process.env.SUPABASE_SERVICE_ROLE_KEY = saved; }
  const res = { set() {}, status(code) { this.code = code; return this; }, json(data) { this.data = data; } };
  const send = token => handlers['/api/task-inbox/submit']({ body: { token, owner: 'other', text: 'Call' } }, res);
  await send('b'.repeat(43));
  assert.equal(res.code, 404);
  assert.equal(inserted, undefined);
  await send('a'.repeat(43));
  assert.equal(res.code, 201);
  assert.deepEqual(res.data, { sent: true });
  assert.equal(inserted.owner, 'recipient');
  assert.deepEqual(events, [['recipient', 'changed', inserted.id]]);
});

test('push uses a stable key, restricts destinations and drops expired subscriptions', async t => {
  const service = taskPush('test', 'https://example.com');
  assert.equal(service.publicKey, taskPush('test').publicKey);
  assert.equal(allowedEndpoint('https://fcm.googleapis.com.example.com/'), false);
  assert.equal(allowedEndpoint('http://fcm.googleapis.com/'), false);
  t.mock.method(global, 'fetch', async (_, options) => {
    assert.equal(options.redirect, 'error');
    assert.match(options.headers.Authorization, /^vapid t=/);
    assert.equal(options.body, undefined);
    return { status: 410 };
  });
  assert.equal(await service.send('https://fcm.googleapis.com/test'), false);
});

test('custom and one-off schedules validate, preserve cadence and skip missed intervals', t => {
  t.mock.timers.enable({ apis: ['Date'], now: 10000 });
  const firstAt = '2026-12-14T09:30:00.000Z';
  assert.equal(change({}, { minutes: 1440, firstAt }).next_at, firstAt);
  assert.equal(change({}, { minutes: 0, firstAt }).next_at, firstAt);
  assert.equal(next(0, firstAt), null);
  assert.equal(next(1440, firstAt, Date.parse('2026-12-17T09:30:12Z')), '2026-12-18T09:30:00.000Z');
  assert.equal(Date.parse(change({}, { minutes: 47 }).next_at), 10000 + 47 * 60000);
  for (const minutes of [null, -10, 1.5, 525601, '60']) assert.equal(change({}, { minutes }), null);
  for (const firstAt of ['bad', 456, '1970-01-01T00:00:00.000Z']) assert.equal(change({}, { minutes: 0, firstAt }), null);
});

test('friend tasks require an accepted relationship, use the signed-in name and preserve existing links', async () => {
  const posts = {};
  const auth = () => {};
  const events = [];
  const room = { use() {}, on() {}, to: owner => ({ emit: (...args) => events.push([owner, ...args]) }) };
  let inserted;
  const friend = 'f0000000-0000-0000-0000-000000000001';
  const pending = 'f0000000-0000-0000-0000-000000000002';
  const db = {
    friends: { select() {
      const filters = {};
      return {
        eq(key, value) { filters[key] = value; return this; },
        limit() {
          assert.equal(filters.status, 'accepted');
          return { data: filters.user_id === friend && filters.friend_id === 'me' ? [{ id: 1 }] : [] };
        },
      };
    } },
    users: { select: () => ({ eq: (key, sender) => {
      assert.equal(sender, 'me');
      return { single: () => ({ data: { username: 'Jamie' } }) };
    } }) },
    task_links: { upsert(row, opts) {
      assert.equal(row.owner, friend);
      assert.equal(opts.ignoreDuplicates, true);
      return {};
    } },
    task_requests: { insert: row => { inserted = row; return {}; } },
    task_devices: { select: () => ({ eq: () => ({ data: [] }) }) },
  };
  const app = { get() {}, patch() {}, post(path, ...handlers) { posts[path] = handlers; } };
  attach({ app, io: { of: () => room }, secret: 'test', rateLimit: () => {}, requireAuth: auth,
    supabase: { from: name => db[name] } });
  const handlers = posts['/api/task-inbox/friend'];
  assert.equal(handlers[0], auth);
  const res = { set() {}, status(code) { this.code = code; return this; }, json(data) { this.data = data; } };
  const send = recipient => handlers.at(-1)({ userId: 'me', body: {
    recipient, text: 'Call home', name: 'spoof', owner: 'other', minutes: 1,
  } }, res);
  for (const id of ['me', 'stranger', pending]) {
    await send(id);
    assert.equal(res.code, 403);
    assert.equal(inserted, undefined);
  }
  await send(friend);
  assert.equal(res.code, 201);
  assert.deepEqual(res.data, { sent: true });
  assert.equal(inserted.body, 'From Jamie\nCall home');
  assert.equal(inserted.owner, friend);
  assert.equal(inserted.minutes, undefined);
  assert.deepEqual(events, [[friend, 'changed', inserted.id]]);
});

test('editing a received task preserves attribution and changes only its text', () => {
  const original = { body: 'From Sam\nOriginal', minutes: 60, done: false };
  assert.deepEqual(change(original, { text: ' Updated ' }), { body: 'From Sam\nUpdated' });
  assert.deepEqual(change({ body: 'Original', done: true }, { text: 'New' }), { body: 'New' });
  assert.equal(change(original, { text: ' ' }), null);
  assert.equal(change(original, { text: 'From Alex\nReplaced' }), null);
  assert.equal(change(original, { text: 'a'.repeat(152) }), null);
  assert.equal(change(original, { text: 'a'.repeat(151) }).body.length, 160);
});
