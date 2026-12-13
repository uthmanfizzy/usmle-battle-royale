'use strict';
const { randomBytes, createHmac } = require('node:crypto');
const { checkpoints, TTL } = require('./checkpoints');

const nonce = () => randomBytes(16).toString('hex');

function move(map, from, to) {
  if (!map?.has(from)) return;
  map.set(to, map.get(from));
  map.delete(from);
}

// Socket IDs change on reconnect. Move every reference, including historical
// picks used on the results screen and the host's selected skip histories.
function rebind(lobby, player, id) {
  const s = lobby.ss;
  const old = player.id;
  if (old === id) return;
  for (const map of [lobby.players, lobby.ssPicks, s.trackOf, s.totals, s.record, s.answers]) move(map, old, id);
  if (s.votes.delete(old)) s.votes.add(id);
  if (lobby.hostId === old) lobby.hostId = id;
  player.id = id;
  for (const opts of [lobby.ssOptions, s.opts]) {
    if (opts?.skipPlayers) opts.skipPlayers = opts.skipPlayers.map(x => x === old ? id : x);
  }
  const history = s.trackHistory ? Object.values(s.trackHistory).flat() : s.history;
  for (const h of history) {
    if (Object.hasOwn(h.picks, old)) {
      h.picks[id] = h.picks[old];
      delete h.picks[old];
    }
  }
  for (const rv of s.reveals ? Object.values(s.reveals) : [s.reveal]) {
    if (!rv) continue;
    for (const row of [...rv.results, ...rv.standings]) if (row.id === old) row.id = id;
  }
}

module.exports = function recovery({ io, lobbies, store, secret = nonce(), lobbyPayload, pause, resume, sync, expire }) {
  const db = checkpoints(store);
  const drops = new Map();
  const signature = (run, key, socket) => createHmac('sha256', secret)
    .update('psychosis:' + run + ':' + key + ':' + (socket.tokenUserId || 'guest')).digest('hex');

  function start(lobby) {
    const run = lobby.ss.run = nonce();
    for (const p of lobby.players.values()) {
      if (p.isBot) continue;
      const socket = io.sockets.sockets.get(p.id);
      if (!socket) continue;
      const key = p.sprintKey = nonce();
      socket.emit('ss_seat', { lobbyId: lobby.id, run, key, proof: signature(run, key, socket) });
    }
    db.write(lobby);
  }

  function clear(p) {
    clearTimeout(drops.get(p));
    drops.delete(p);
  }

  function hold(lobby, p) {
    clear(p);
    p.disconnectedAt = Date.now();
    const timer = setTimeout(() => {
      drops.delete(p);
      if (lobbies.get(lobby.id) === lobby && p.disconnectedAt) expire(lobby, p);
    }, TTL);
    timer.unref?.();
    drops.set(p, timer);
  }

  function disconnect(socket) {
    const lobby = lobbies.get(socket.lobbyId);
    const p = lobby?.players.get(socket.id);
    if (!p?.sprintKey || lobby.status !== 'system_sprint') return false;
    hold(lobby, p);
    if (![...lobby.players.values()].some(x => !x.isBot && !x.disconnectedAt)) pause(lobby);
    db.write(lobby);
    return true;
  }

  async function join(socket, ticket, ack) {
    const { lobbyId, run, key, proof } = ticket || {};
    if (typeof ack !== 'function') return;
    const reject = () => ack({ ok: false });
    if (![key, run].every(x => typeof x === 'string' && /^[a-f0-9]{32}$/.test(x)) ||
        typeof lobbyId !== 'string' || proof !== signature(run, key, socket)) return reject();
    let lobby = lobbies.get(lobbyId);
    if (!lobby) {
      const saved = await db.load(run);
      if (!socket.connected || socket.lobbyId) return reject();
      // Two players may have been downloading the same checkpoint.
      lobby = lobbies.get(lobbyId);
      if (!lobby && saved?.id === lobbyId && saved.ss.run === run &&
          [...saved.players.values()].some(p => p.sprintKey === key)) {
        lobby = { ...saved, gameMode: 'system_sprint', status: 'system_sprint', answers: new Map(), correctCounts: new Map() };
        lobby.ss.pausedAt ||= saved.savedAt;
        for (const p of lobby.players.values()) if (!p.isBot) hold(lobby, p);
        lobbies.set(lobbyId, lobby);
      }
    }
    if (lobby?.ss?.run !== run || lobby.status !== 'system_sprint' ||
        (socket.lobbyId && socket.lobbyId !== lobbyId)) return reject();
    const p = [...lobby.players.values()].find(x => x.sprintKey === key);
    if (!p || (lobby.players.has(socket.id) && p.id !== socket.id)) return reject();
    const old = io.sockets.sockets.get(p.id);
    if (old && old !== socket) {
      old.leave(lobbyId);
      old.lobbyId = null;
      old.emit('ss_replaced');
    }
    clear(p);
    p.disconnectedAt = null;
    rebind(lobby, p, socket.id);
    socket.lobbyId = lobbyId;
    socket.join(lobbyId);
    if (lobby.ss.pausedAt) resume(lobby);
    ack({ ok: true, username: p.username });
    io.to(lobbyId).emit('lobby_update', lobbyPayload(lobby));
    sync(socket);
    db.write(lobby);
  }

  function end(lobby) {
    db.write(lobby, true);
    for (const p of lobby.players.values()) clear(p);
  }
  return { start, disconnect, end, save: db.write, flush: db.flush, attach(socket) {
    socket.on('ss_rejoin', (ticket, ack) => join(socket, ticket, ack).catch(err => {
      console.warn('[Psychosis resume]', err.message);
      if (typeof ack === 'function') ack({ ok: false, retry: true });
    }));
  } };
};
