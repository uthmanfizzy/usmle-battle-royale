'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { EventEmitter } = require('node:events');
const createGame = require('./game');
const { createStore, TTL } = require('./checkpoints');

function backend() {
  const objects = new Map();
  const api = {
    upload: async (name, bytes) => { objects.set(name, bytes); return {}; },
    download: async name => objects.has(name) ? { data: new Blob([objects.get(name)]) } : { error: { status: 404 } },
    remove: async names => { names.forEach(name => objects.delete(name)); return {}; },
    list: async () => ({ data: [] }),
  };
  return { getBucket: async () => ({ data: {} }), from: () => api, objects };
}

function server(storage) {
  const lobbies = new Map();
  const sockets = new Map();
  const io = { sockets: { sockets }, to: () => ({ emit() {} }) };
  const game = createGame({
    io, lobbies, shuffle: a => [...a], lobbyPayload: () => ({}), secret: 'test-only',
    store: createStore(storage, 'test-only'), awardXP: async () => {},
  });
  function connect(id, user = 'user') {
    const socket = Object.assign(new EventEmitter(), {
      id, tokenUserId: user, connected: true, join() {}, leave() {},
      request(event, data) { return new Promise(resolve => this.emit(event, data, resolve)); },
    });
    sockets.set(id, socket);
    game.attach(socket);
    return socket;
  }
  function start(ids) {
    const lobby = { id: 'ROOM', hostId: ids[0], players: new Map(), gameMode: 'system_sprint',
      ssOptions: { hy: true, exam: 'each', count: 10, cyber: true }, ssPicks: new Map() };
    lobbies.set(lobby.id, lobby);
    const tickets = {};
    for (const id of ids) {
      const socket = connect(id);
      socket.lobbyId = lobby.id;
      lobby.players.set(id, { id, username: id });
      lobby.ssPicks.set(id, id === ids[0] ? 'step1' : 'step2');
      socket.on('ss_seat', ticket => { tickets[id] = ticket; });
    }
    game.start(lobby);
    return { lobby, tickets };
  }
  return { game, sockets, start, connect, lobbies };
}

test('a replacement server resumes each player on their own track with original picks and host', async t => {
  t.mock.timers.enable({ apis: ['Date', 'setTimeout'], now: Date.now() });
  const storage = backend();
  const first = server(storage);
  const { lobby, tickets } = first.start(['a', 'b']);
  t.mock.timers.tick(5000);
  const index = lobby.ss.tracks.step1[0].correctIndex;
  first.sockets.get('a').emit('ss_answer', { index });
  first.game.disconnect(first.sockets.get('a'));
  first.game.disconnect(first.sockets.get('b'));
  await first.game.flush();
  t.mock.timers.tick(30000);
  const second = server(storage);
  const a = second.connect('new-a');
  const b = second.connect('new-b');
  const other = second.connect('other', 'other');
  assert.equal((await other.request('ss_rejoin', tickets.a)).ok, false);
  assert.equal((await a.request('ss_rejoin', { ...tickets.a, key: tickets.b.key })).ok, false);
  assert.equal(second.lobbies.size, 0);
  let mine;
  a.on('ss_mine', x => { mine = x; });
  const joined = await Promise.all([a.request('ss_rejoin', tickets.a), b.request('ss_rejoin', tickets.b)]);
  assert.ok(joined.every(x => x.ok));
  const restored = second.lobbies.get('ROOM');
  assert.equal(restored.hostId, a.id);
  assert.equal(restored.ss.trackOf.get(b.id), 'step2');
  assert.equal(mine.index, index);
  assert.equal((await a.request('ss_answer', { index })).reason, 'answered');
  b.emit('ss_answer', { index: 0 });
  t.mock.timers.tick(700);
  assert.equal(restored.ss.phase, 'explain');
  assert.equal(restored.ss.totals.get(a.id).points, 1);
  a.emit('ss_skip', {});
  second.game.disconnect(a);
  const reloaded = second.connect('reload');
  const events = [];
  reloaded.on('ss_question', q => events.push(q.index));
  reloaded.on('ss_reveal', r => events.push(r.voted));
  assert.ok((await reloaded.request('ss_rejoin', tickets.a)).ok);
  assert.deepEqual(events, [1, true]);
  assert.equal(restored.ss.trackHistory.step1[0].picks.reload, index);
  b.emit('ss_skip', {});
  t.mock.timers.tick(250);
  assert.equal(restored.ss.idx, 1);
  assert.equal((await reloaded.request('ss_answer', { index, round: 1 })).reason, 'stale');
  second.game.reset(restored);
  await second.game.flush();
  assert.equal(storage.objects.size, 0);
});

test('an abandoned solo match pauses and expires, without running through unseen questions', async t => {
  t.mock.timers.enable({ apis: ['Date', 'setTimeout'], now: Date.now() });
  const storage = backend();
  const { start, game, sockets, lobbies } = server(storage);
  const { lobby } = start(['a']);
  t.mock.timers.tick(6000);
  assert.ok(game.disconnect(sockets.get('a')));
  await game.flush();
  t.mock.timers.tick(TTL - 1);
  assert.equal(lobby.ss.idx, 0);
  assert.equal(lobby.ss.phase, 'question');
  t.mock.timers.tick(1);
  await game.flush();
  assert.equal(lobbies.size, 0);
  assert.equal(storage.objects.size, 0);
});
