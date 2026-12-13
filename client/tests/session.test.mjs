import { after, afterEach, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { createServer } from 'vite';

const vite = await createServer({
  configFile: false, appType: 'custom',
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
});
after(() => vite.close());
const { parseLaunch } = await vite.ssrLoadModule('/src/app/launch.js');
const { gameEvents } = await vite.ssrLoadModule('/src/app/gameEvents.js');
const { createLobbySession } = await vite.ssrLoadModule('/src/app/lobby.js');
const auth = await vite.ssrLoadModule('/src/auth.js');

test('launch preserves bookmarks and gives invites priority over study links', () => {
  for (const story of ['mw', 'uw', 'fa', 'medrx', '1']) {
    assert.deepEqual(parseLaunch('?story=' + story), {
      phase: 'story_menu', sub: story === '1' ? null : story === 'mw' ? 'uw' : story,
    });
  }
  assert.deepEqual(parseLaunch('?play=1'), { phase: 'mode_split' });
  assert.deepEqual(parseLaunch('?training=1'), { phase: 'training_grounds' });
  assert.deepEqual(parseLaunch('?unknown=1'), {});
  assert.deepEqual(parseLaunch('?auth_error=1&join=ROOM'), { authError: true });
  assert.deepEqual(parseLaunch('?story=1&join=%20ab3%20&invite=5&inviteName=Sam'), {
    phase: 'play_page', join: 'AB3', invite: { id: '5', username: 'Sam' },
  });
});

test('game cleanup preserves shared invite listeners across remounts', () => {
  const socket = new EventEmitter();
  let invites = 0;
  socket.on('connect', () => invites++);
  for (let i = 0; i < 3; i++) {
    const events = gameEvents(socket);
    events.on('connect', () => assert.fail('stale reconnect'));
    events.on('game_start', () => assert.fail('stale game'));
    events.dispose();
    socket.emit('connect');
    socket.emit('game_start');
  }
  assert.equal(invites, 3);
});

test('newer timers supersede earlier ones and unmount clears pending work', async () => {
  const events = gameEvents(new EventEmitter());
  const results = [];
  events.schedule('freeze', () => results.push('old'), 0);
  events.schedule('freeze', () => results.push('new'), 0);
  await new Promise(resolve => setTimeout(resolve, 5));
  events.schedule('xp', () => results.push('stale'), 0);
  events.dispose();
  await new Promise(resolve => setTimeout(resolve, 5));
  assert.deepEqual(results, ['new']);
});

function lobbyFixture() {
  const sent = [], joined = [], errors = [];
  const socket = {
    timeout(ms) { this.ms = ms; return this; },
    emit(event, payload, ack) { sent.push({ event, payload, ack, ms: this.ms }); },
  };
  const lobby = createLobbySession(socket);
  const enter = event => lobby.enter(event, { username: 'Jo' },
    result => joined.push(result.lobbyId), error => errors.push(error));
  return { lobby, sent, joined, errors, enter };
}

test('double clicks and cancelled quick joins cannot overwrite the next lobby', () => {
  const { lobby, sent, joined, errors, enter } = lobbyFixture();
  enter('quick_join');
  enter('quick_join');
  assert.equal(sent.length, 1);
  assert.equal(sent[0].ms, 8000);
  lobby.leave();
  enter('create_lobby');
  assert.equal(sent[2].ms, 5000);
  sent[2].ack(null, { ok: true, lobbyId: 'NEW' });
  sent[0].ack(null, { ok: true, lobbyId: 'OLD', created: true });
  assert.equal(lobby.accepts('OLD'), false);
  assert.equal(lobby.active(), true);
  assert.equal(lobby.accepts('NEW'), true);
  assert.deepEqual(joined, ['NEW']);
  assert.deepEqual(errors, []);
  lobby.leave();
  assert.equal(lobby.accepts('NEW'), false);
  assert.equal(lobby.active(), false);
  assert.deepEqual(sent.map(s => s.event), ['quick_join', 'leave_lobby', 'create_lobby', 'leave_lobby']);
});

test('timeouts and malformed or rejected joins let the player retry', () => {
  const { sent, errors, joined, enter } = lobbyFixture();
  enter('quick_join');
  sent.at(-1).ack(new Error('timeout'));
  assert.equal(sent.at(-1).event, 'leave_lobby');
  enter('join_lobby');
  sent.at(-1).ack(null, { ok: false, error: 'Full room' });
  enter('join_lobby');
  sent.at(-1).ack(null, undefined);
  enter('join_lobby');
  sent.at(-1).ack(null, { ok: true, lobbyId: 'OPEN' });
  assert.match(errors[0], /timed out/);
  assert.equal(errors[1], 'Full room');
  assert.match(errors[2], /join lobby/);
  assert.deepEqual(joined, ['OPEN']);
});

const originalStorage = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
const originalFetch = globalThis.fetch;
beforeEach(() => {
  const items = new Map();
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: {
    getItem: key => items.get(key) ?? null,
    setItem: (key, value) => items.set(key, value),
    removeItem: key => items.delete(key),
  } });
  auth.setToken('first');
  auth.setCachedUser({ id: 1 });
});
afterEach(() => {
  globalThis.fetch = originalFetch;
  if (originalStorage) Object.defineProperty(globalThis, 'localStorage', originalStorage);
  else delete globalThis.localStorage;
});

test('temporary profile failures preserve the session and a retry refreshes it', async () => {
  for (const status of [429, 500, 503]) {
    globalThis.fetch = async () => new Response('', { status });
    assert.equal(await auth.fetchMe(), null);
    assert.equal(auth.getToken(), 'first');
  }
  globalThis.fetch = async () => { throw new Error('offline'); };
  assert.equal(await auth.fetchMe(), null);
  assert.deepEqual(auth.getCachedUser(), { id: 1 });
  globalThis.fetch = async () => Response.json({ id: 1, level: 4 });
  assert.equal((await auth.fetchMe()).level, 4);
  assert.equal(auth.getCachedUser().level, 4);
});

test('an expired session clears the token and profile', async () => {
  globalThis.fetch = async () => new Response('', { status: 401 });
  assert.equal(await auth.fetchMe(), null);
  assert.equal(auth.getToken(), null);
  assert.equal(auth.getCachedUser(), null);
});

test('old profile responses cannot clear or overwrite a newer login', async () => {
  for (const status of [200, 401]) {
    globalThis.fetch = async () => Response.json({ id: 1 }, { status });
    const request = auth.fetchMe();
    auth.setToken('other-' + status);
    assert.equal(auth.getCachedUser(), null);
    auth.setCachedUser({ id: 2 });
    assert.equal(await request, null);
    assert.equal(auth.getToken(), 'other-' + status);
    assert.deepEqual(auth.getCachedUser(), { id: 2 });
  }
});

test('aborted profile loads cannot update the cache after unmount', async () => {
  const controller = new AbortController();
  globalThis.fetch = async () => Response.json({ id: 1, level: 8 });
  const request = auth.fetchMe({ signal: controller.signal });
  controller.abort();
  assert.equal(await request, null);
  assert.deepEqual(auth.getCachedUser(), { id: 1 });
});

test('account tools react to sign in, sign out and other tabs without polling', (t) => {
  const previous = globalThis.window;
  globalThis.window = new EventTarget();
  t.after(() => {
    if (previous === undefined) delete globalThis.window;
    else globalThis.window = previous;
  });
  const tokens = [];
  const unsubscribe = auth.subscribeToken(() => tokens.push(auth.getToken()));
  auth.clearToken();
  auth.setToken('second');
  localStorage.setItem('authToken', 'third');
  window.dispatchEvent(Object.assign(new Event('storage'), { key: 'user' }));
  window.dispatchEvent(Object.assign(new Event('storage'), { key: 'authToken' }));
  unsubscribe();
  auth.clearToken();
  window.dispatchEvent(Object.assign(new Event('storage'), { key: null }));
  assert.deepEqual(tokens, [null, 'second', 'third']);
});

test('task list identities stay separate for visitors, guests and accounts', () => {
  assert.equal(auth.getIdentity(), 'account:1');
  auth.setToken('another');
  assert.equal(auth.getIdentity(), null);
  auth.setCachedUser({ id: 2 });
  assert.equal(auth.getIdentity(), 'account:2');
  auth.clearToken();
  assert.equal(auth.getIdentity(), 'visitor');
  auth.setGuestName('2');
  assert.equal(auth.getIdentity(), 'guest:2');
  auth.clearGuestName();
  assert.equal(auth.getIdentity(), 'visitor');
});
