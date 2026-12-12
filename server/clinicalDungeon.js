/* Clinical Dungeon: online rooms, matchmaking, character select and the
 * battle relay for the static pages in client/public/clinical-dungeon.
 *
 * Everything lives in memory: a room is gone when its last player leaves
 * or the server restarts.
 *
 * A player is known by a pid the page keeps in sessionStorage, so moving
 * from the title screen to the arena (a new page, a new socket) keeps their
 * seat: a dropped socket holds its seat for GRACE_MS before it is freed.
 *
 * Room slots: 0 and 1 are team 1, 2 and 3 are team 2. In 1v1 only 0 and 2
 * are used. A slot is null (open), a human { kind: 'human', pid, name } or
 * a bot { kind: 'bot', name }. Each filled slot also carries hero and ready
 * for the character select.
 *
 * Phases: lobby (the room screen) -> select (character select in the
 * arena) -> battle -> back to lobby when the host returns there.
 */
'use strict';

const HEROES = ['kael', 'akuma', 'vermilion', 'kurogane']; // bots pick from these (they fit the front-left fighter)
const PICKS = HEROES.concat(['mira', 'taren', 'daxen']); // every character a player may choose
const BOT_NAMES = ['Dr. Byte', 'Nurse Pixel', 'MedBot 3000', 'Dr. Glitch', 'Scalpel.exe', 'Dr. Debug'];
const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const GRACE_MS = 30000;          // a seat survives a page change or a short drop
const QUEUE_BOT_FILL_MS = 12000; // 2v2 queue: start with bots after this long if two players wait
const SELECT_MS = 45000;         // character select locks everyone in after this long

const clean = (v, max) => String(v == null ? '' : v).replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, max);
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const sysId = (v) => (/^[a-z_]{1,20}$/.test(String(v || '')) ? String(v) : ''); // '' = every system

module.exports = function attachClinicalDungeon(io, { makeDeck }) {
  const rooms = new Map();   // code -> room
  const where = new Map();   // pid -> code
  const sockOf = new Map();  // pid -> socket
  const dropTimers = new Map(); // pid -> timeout
  const queues = { '1v1': [], '2v2': [] }; // [{ pid, name, at }]
  let queueTimer = null;

  const active = (room, i) => room.mode === '2v2' || i % 2 === 0;
  const cap = (room) => (room.mode === '2v2' ? 4 : 2);
  const team = (i) => (i < 2 ? 1 : 2);
  const humans = (room) => room.slots.filter((s) => s && s.kind === 'human');

  function newCode() {
    for (;;) {
      const c = Array.from({ length: 6 }, () => pick(CODE_CHARS.split(''))).join('');
      if (!rooms.has(c)) return c;
    }
  }

  function view(room) {
    return {
      code: room.code, name: room.name, mode: room.mode, priv: room.priv, hasPw: !!room.pw,
      host: room.host, phase: room.phase, auto: !!room.auto, system: room.system || '', now: Date.now(),
      slots: room.slots.map((s, i) => (s ? {
        kind: s.kind, pid: s.kind === 'human' ? s.pid : null, name: s.name, hero: s.hero || null, pickAt: s.pickAt || null,
        ready: !!s.ready, online: s.kind === 'bot' || sockOf.has(s.pid), team: team(i)
      } : null)),
      chat: room.chat.slice(-30),
      match: room.match ? { id: room.match.id, deck: room.match.deck, selectEnds: room.match.selectEnds, startAt: room.match.startAt } : null
    };
  }

  function emitRoom(room) {
    io.to('cd:' + room.code).emit('cd:room', view(room));
  }

  function sys(room, text) {
    room.chat.push({ sys: true, text, at: Date.now() });
    if (room.chat.length > 60) room.chat.splice(0, room.chat.length - 60);
  }

  function bindSocket(socket, pid) {
    const old = sockOf.get(pid);
    if (old && old.id !== socket.id) old.cdPid = null;
    sockOf.set(pid, socket);
    socket.cdPid = pid;
    const t = dropTimers.get(pid);
    if (t) { clearTimeout(t); dropTimers.delete(pid); }
    const code = where.get(pid);
    if (code && rooms.has(code)) socket.join('cd:' + code);
  }

  function seatOf(room, pid) {
    return room.slots.findIndex((s) => s && s.kind === 'human' && s.pid === pid);
  }

  function firstOpen(room, prefer) {
    const order = prefer === 2 ? [2, 3, 0, 1] : [0, 2, 1, 3];
    return order.find((i) => active(room, i) && !room.slots[i]);
  }

  function removeFromRoom(pid, why) {
    const code = where.get(pid);
    where.delete(pid);
    const room = code && rooms.get(code);
    const s = sockOf.get(pid);
    if (s) s.leave('cd:' + code);
    if (!room) return;
    const i = seatOf(room, pid);
    if (i < 0) return;
    const name = room.slots[i].name;
    room.slots[i] = null;
    if (!humans(room).length) { rooms.delete(code); return; }
    if (room.host === pid) {
      room.host = humans(room)[0].pid;
      sys(room, name + (why ? ' ' + why : ' left') + '. ' + humans(room)[0].name + ' is the host now.');
    } else sys(room, name + (why ? ' ' + why : ' left the room') + '.');
    if (room.phase === 'battle') {
      // a team with no players left loses; tell the arena
      io.to('cd:' + code).emit('cd:act', { type: 'left', slot: i, at: Date.now() });
    }
    if (room.phase === 'select' && room.slots.some((x, k) => active(room, k) && !x)) {
      // fill the empty seat with a bot so the match can still start
      room.slots[i] = { kind: 'bot', name: pick(BOT_NAMES), hero: pick(HEROES), ready: true };
    }
    emitRoom(room);
  }

  function makeRoom(hostPid, hostName, opts) {
    const code = newCode();
    const room = {
      code, name: clean(opts.name, 18) || 'My Room', mode: opts.mode === '1v1' ? '1v1' : '2v2',
      priv: !!opts.priv, pw: opts.priv ? clean(opts.pw, 16) : '', host: hostPid, phase: 'lobby',
      slots: [null, null, null, null], chat: [], match: null, auto: !!opts.auto, system: sysId(opts.system), created: Date.now()
    };
    rooms.set(code, room);
    if (hostPid) {
      room.slots[0] = { kind: 'human', pid: hostPid, name: hostName, hero: null, ready: false };
      where.set(hostPid, code);
      const s = sockOf.get(hostPid);
      if (s) s.join('cd:' + code);
      sys(room, hostName + ' opened the room.');
    }
    return room;
  }

  function seat(room, pid, name, at) {
    room.slots[at] = { kind: 'human', pid, name, hero: null, ready: false };
    where.set(pid, room.code);
    const s = sockOf.get(pid);
    if (s) s.join('cd:' + room.code);
  }

  function startSelect(room) {
    room.phase = 'select';
    room.slots.forEach((s, i) => {
      if (!s) return;
      if (!active(room, i)) return;
      if (s.kind === 'bot') { s.hero = s.hero || pick(HEROES); s.ready = true; }
      else { s.hero = s.hero || null; s.ready = false; }
    });
    room.match = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), deck: null, selectEnds: Date.now() + SELECT_MS, startAt: null };
    clearTimeout(room.selectTimer);
    room.selectTimer = setTimeout(() => launch(room, true), SELECT_MS + 500);
    sys(room, 'Choose your fighters!');
    emitRoom(room);
  }

  function launch(room, timedOut) {
    if (!rooms.has(room.code) || room.phase !== 'select') return;
    clearTimeout(room.selectTimer);
    room.slots.forEach((s, i) => {
      if (!s || !active(room, i)) return;
      if (!s.hero) s.hero = pick(HEROES);
      s.ready = true;
    });
    room.phase = 'battle';
    room.match.deck = makeDeck(room.system || '', 120);
    room.match.startAt = Date.now() + 1500;
    sys(room, timedOut ? 'Time is up: fighters locked in. Battle!' : 'Everyone is ready. Battle!');
    emitRoom(room);
  }

  function maybeLaunch(room) {
    if (room.phase !== 'select') return;
    const all = room.slots.every((s, i) => !active(room, i) || (s && s.hero && s.ready));
    if (all) launch(room, false);
  }

  // ── matchmaking ──
  function runQueues() {
    const now = Date.now();
    for (const mode of ['1v1', '2v2']) {
      queues[mode] = queues[mode].filter((e) => sockOf.has(e.pid));
      const need = mode === '1v1' ? 2 : 4;
      // players are only matched with others who chose the same system
      for (const system of [...new Set(queues[mode].map((e) => e.system))]) {
      const q = queues[mode].filter((e) => e.system === system);
      while (q.length >= need || (mode === '2v2' && q.length >= 2 && now - q[0].at >= QUEUE_BOT_FILL_MS)) {
        const group = q.splice(0, Math.min(need, q.length));
        queues[mode] = queues[mode].filter((e) => !group.includes(e));
        const room = makeRoom(null, null, { name: (group[0].queue === 'ranked' ? 'Ranked ' : 'Casual ') + mode, mode, auto: true, system });
        room.host = group[0].pid;
        // split the players across the two teams, bots fill the rest
        const order = mode === '1v1' ? [0, 2] : [0, 2, 1, 3];
        group.forEach((e, k) => seat(room, e.pid, e.name, order[k]));
        order.forEach((i) => { if (!room.slots[i]) room.slots[i] = { kind: 'bot', name: pick(BOT_NAMES), hero: null, ready: false }; });
        sys(room, 'Match found: ' + group.map((e) => e.name).join(', ') + '.');
        group.forEach((e) => { const s = sockOf.get(e.pid); if (s) s.emit('cd:matched', { code: room.code }); });
        startSelect(room);
      }
      }
    }
    const waiting = queues['1v1'].length + queues['2v2'].length;
    if (!waiting && queueTimer) { clearInterval(queueTimer); queueTimer = null; }
  }

  function unqueue(pid) {
    for (const m of ['1v1', '2v2']) queues[m] = queues[m].filter((e) => e.pid !== pid);
  }

  io.on('connection', (socket) => {
    const me = () => socket.cdPid;
    const myRoom = () => { const c = me() && where.get(me()); return c ? rooms.get(c) : null; };
    const isHost = (room) => room && room.host === me();
    const reply = (ack, v) => { if (typeof ack === 'function') ack(v); };

    socket.on('cd:hello', (d, ack) => {
      const pid = clean(d && d.pid, 40);
      if (!pid) return reply(ack, { ok: false });
      socket.cdName = clean(d.name, 18) || 'Doctor';
      bindSocket(socket, pid);
      const room = myRoom();
      if (room) {
        const i = seatOf(room, pid);
        if (i >= 0 && socket.cdName && room.slots[i].name !== socket.cdName && room.phase === 'lobby') room.slots[i].name = socket.cdName;
        emitRoom(room);
      }
      reply(ack, { ok: true, room: room ? view(room) : null });
    });

    socket.on('cd:create', (d, ack) => {
      if (!me()) return reply(ack, { ok: false, error: 'Not connected.' });
      unqueue(me());
      if (where.get(me())) removeFromRoom(me());
      const room = makeRoom(me(), socket.cdName, d || {});
      emitRoom(room);
      reply(ack, { ok: true, room: view(room) });
    });

    socket.on('cd:join', (d, ack) => {
      if (!me()) return reply(ack, { ok: false, error: 'Not connected to the server yet.' });
      const c = clean(d && d.code, 6).toUpperCase();
      const room = rooms.get(c);
      if (!room) return reply(ack, { ok: false, error: 'No room with code ' + c + '. Check the code with the host.' });
      if (seatOf(room, me()) >= 0) { socket.join('cd:' + c); where.set(me(), c); emitRoom(room); return reply(ack, { ok: true, room: view(room) }); }
      if (room.phase !== 'lobby') return reply(ack, { ok: false, error: 'That match has already started.' });
      if (room.priv && room.pw && clean(d.pw, 16) !== room.pw) return reply(ack, { ok: false, error: 'Wrong password for this private room.', needPw: true });
      let at = firstOpen(room);
      if (at === undefined) {
        // take a bot's seat if the room is full of bots
        at = [0, 2, 1, 3].find((i) => active(room, i) && room.slots[i] && room.slots[i].kind === 'bot');
      }
      if (at === undefined) return reply(ack, { ok: false, error: 'That room is full.' });
      unqueue(me());
      if (where.get(me())) removeFromRoom(me());
      seat(room, me(), socket.cdName, at);
      sys(room, socket.cdName + ' joined Team ' + team(at) + '.');
      emitRoom(room);
      reply(ack, { ok: true, room: view(room) });
    });

    // Quick play: a seat in a random open public room, or a new public room others can quick-join
    socket.on('cd:quick', (d, ack) => {
      if (!me()) return reply(ack, { ok: false, error: 'Not connected to the server yet.' });
      const cur = where.get(me()) && rooms.get(where.get(me()));
      const seatAt = (r) => {
        const open = firstOpen(r);
        return open !== undefined ? open : [0, 2, 1, 3].find((i) => active(r, i) && r.slots[i] && r.slots[i].kind === 'bot');
      };
      const want = sysId(d && d.system); // '' joins a room of any system
      const open = [...rooms.values()].filter((r) => r !== cur && !r.priv && !r.auto && r.phase === 'lobby' && humans(r).length && seatAt(r) !== undefined
        && (!want || (r.system || '') === want));
      unqueue(me());
      if (!open.length) {
        if (cur) removeFromRoom(me());
        const room = makeRoom(me(), socket.cdName, { name: 'Quick Play', mode: d && d.mode === '1v1' ? '1v1' : '2v2', system: want });
        sys(room, 'Waiting for players: anyone who presses Quick Play lands here.');
        emitRoom(room);
        return reply(ack, { ok: true, created: true, room: view(room) });
      }
      // fullest room first, so quick players end up together
      open.sort((a, b) => humans(b).length - humans(a).length || Math.random() - 0.5);
      const top = open.filter((r) => humans(r).length === humans(open[0]).length);
      const room = top[Math.floor(Math.random() * top.length)];
      if (cur) removeFromRoom(me());
      const at = seatAt(room);
      seat(room, me(), socket.cdName, at);
      sys(room, socket.cdName + ' quick-joined Team ' + team(at) + '.');
      emitRoom(room);
      reply(ack, { ok: true, created: false, room: view(room) });
    });

    socket.on('cd:leave', (d, ack) => {
      if (me()) { unqueue(me()); removeFromRoom(me()); }
      reply(ack, { ok: true });
    });

    socket.on('cd:update', (d) => {
      const room = myRoom();
      if (!isHost(room) || room.phase !== 'lobby' || !d) return;
      if (d.name != null) room.name = clean(d.name, 18) || 'Untitled Room';
      if (d.priv != null) { room.priv = !!d.priv; sys(room, room.priv ? 'Room is now private.' : 'Room is now public.'); if (!room.priv) room.pw = ''; }
      if (d.pw != null && room.priv) room.pw = clean(d.pw, 16);
      if (d.system != null && sysId(d.system) !== (room.system || '')) {
        room.system = sysId(d.system);
        sys(room, 'Questions: ' + (d.systemName ? clean(d.systemName, 30) : room.system || 'all systems') + '.');
      }
      if (d.mode === '1v1' || d.mode === '2v2') {
        if (d.mode !== room.mode) {
          room.mode = d.mode;
          if (room.mode === '1v1') {
            // fold each team onto its first seat, people before bots
            [[0, 1], [2, 3]].forEach(([a, b]) => {
              const keep = [room.slots[a], room.slots[b]].filter(Boolean).sort((p, q) => (q.kind === 'human') - (p.kind === 'human'));
              room.slots[a] = keep[0] || null; room.slots[b] = null;
              if (keep[1] && keep[1].kind === 'human') {
                // a second person on the team moves to the other team if there is room, else stays out of the match
                const other = a === 0 ? 2 : 0;
                if (!room.slots[other]) room.slots[other] = keep[1];
                else { where.delete(keep[1].pid); const s = sockOf.get(keep[1].pid); if (s) { s.leave('cd:' + room.code); s.emit('cd:kicked', { why: 'The room switched to 1v1 and there was no seat left.' }); } }
              }
            });
          }
          sys(room, 'Mode set to ' + room.mode + '.');
        }
      }
      emitRoom(room);
    });

    socket.on('cd:bot', (d) => {
      const room = myRoom();
      if (!isHost(room) || room.phase !== 'lobby' || !d) return;
      const i = Number(d.slot);
      if (!(i >= 0 && i < 4) || !active(room, i)) return;
      if (d.add && !room.slots[i]) {
        const used = room.slots.filter(Boolean).map((s) => s.name);
        const name = BOT_NAMES.find((n) => !used.includes(n)) || pick(BOT_NAMES);
        room.slots[i] = { kind: 'bot', name, hero: null, ready: false };
        sys(room, name + ' joined Team ' + team(i) + '.');
      } else if (!d.add && room.slots[i] && room.slots[i].kind === 'bot') {
        sys(room, room.slots[i].name + ' left the room.');
        room.slots[i] = null;
      }
      emitRoom(room);
    });

    socket.on('cd:swap', () => {
      const room = myRoom();
      if (!room || room.phase !== 'lobby') return;
      const i = seatOf(room, me());
      const t = (i < 2 ? [2, 3] : [0, 1]).find((k) => active(room, k) && !room.slots[k]);
      if (t === undefined) { socket.emit('cd:notice', { text: 'No open seat on the other team.' }); return; }
      room.slots[t] = room.slots[i]; room.slots[i] = null;
      sys(room, room.slots[t].name + ' moved to Team ' + team(t) + '.');
      emitRoom(room);
    });

    socket.on('cd:chat', (d) => {
      const room = myRoom();
      const text = clean(d && d.text, 120);
      if (!room || !text) return;
      room.chat.push({ who: socket.cdName, pid: me(), text, at: Date.now() });
      if (room.chat.length > 60) room.chat.splice(0, room.chat.length - 60);
      emitRoom(room);
    });

    socket.on('cd:start', (d, ack) => {
      const room = myRoom();
      if (!room) return reply(ack, { ok: false, error: 'You are not in a room.' });
      if (!isHost(room)) return reply(ack, { ok: false, error: 'Only the host can start the match.' });
      if (room.phase !== 'lobby') return reply(ack, { ok: false, error: 'The match has already started.' });
      const open = room.slots.filter((s, i) => active(room, i) && !s).length;
      if (open) return reply(ack, { ok: false, error: 'Fill every seat first: add bots to the open ones.' });
      if (d && d.system != null) room.system = sysId(d.system);
      startSelect(room);
      reply(ack, { ok: true });
    });

    socket.on('cd:pick', (d) => {
      const room = myRoom();
      if (!room || room.phase !== 'select') return;
      const i = seatOf(room, me());
      if (i < 0 || !PICKS.includes(d && d.hero)) return;
      if (room.slots[i].ready) return; // locked in
      // the order of picks decides who gets a contested arena spot (first come, first served)
      if (room.slots[i].hero !== d.hero) { room.slots[i].hero = d.hero; room.slots[i].pickAt = Date.now(); }
      emitRoom(room);
    });

    socket.on('cd:ready', (d) => {
      const room = myRoom();
      if (!room || room.phase !== 'select') return;
      const i = seatOf(room, me());
      if (i < 0) return;
      const s = room.slots[i];
      if (d && d.ready && !s.hero) return;
      s.ready = !!(d && d.ready);
      emitRoom(room);
      maybeLaunch(room);
    });

    socket.on('cd:launch', () => {
      const room = myRoom();
      if (isHost(room)) launch(room, false);
    });

    // battle: relay one player's actions to everyone else in the room
    socket.on('cd:act', (d) => {
      const room = myRoom();
      if (!room || room.phase !== 'battle' || !d || typeof d !== 'object') return;
      const i = seatOf(room, me());
      if (i < 0) return;
      const msg = { ...d, from: i, at: Date.now() };
      if (JSON.stringify(msg).length > 2000) return;
      socket.to('cd:' + room.code).emit('cd:act', msg);
    });

    // after a match: back to the room screen (anyone may go; the room follows the first)
    socket.on('cd:lobby', () => {
      const room = myRoom();
      if (!room || room.phase === 'lobby') return;
      room.phase = 'lobby';
      clearTimeout(room.selectTimer);
      room.slots.forEach((s) => { if (s) { s.ready = false; } });
      room.match = null;
      sys(room, 'Back in the room.');
      emitRoom(room);
    });

    socket.on('cd:queue', (d, ack) => {
      if (!me()) return reply(ack, { ok: false, error: 'Not connected.' });
      const mode = d && d.mode === '1v1' ? '1v1' : '2v2';
      if (where.get(me())) removeFromRoom(me());
      unqueue(me());
      queues[mode].push({ pid: me(), name: socket.cdName, at: Date.now(), queue: d && d.queue === 'ranked' ? 'ranked' : 'casual', system: sysId(d && d.system) });
      if (!queueTimer) queueTimer = setInterval(runQueues, 1000);
      runQueues();
      reply(ack, { ok: true, waiting: queues[mode].filter((e) => e.system === sysId(d && d.system)).length });
    });

    socket.on('cd:unqueue', (d, ack) => { if (me()) unqueue(me()); reply(ack, { ok: true }); });

    // open public rooms, for the Friends / rooms browser
    socket.on('cd:list', (d, ack) => {
      const list = [...rooms.values()]
        .filter((r) => !r.priv && !r.auto && r.phase === 'lobby')
        .map((r) => ({ code: r.code, name: r.name, mode: r.mode, system: r.system || '', players: r.slots.filter(Boolean).length, cap: cap(r),
          open: r.slots.some((s, i) => active(r, i) && (!s || s.kind === 'bot')), host: (r.slots.find((s) => s && s.pid === r.host) || {}).name || '' }))
        .filter((r) => r.open)
        .slice(0, 20);
      const online = [...sockOf.keys()].length;
      reply(ack, { rooms: list, online, queued: queues['1v1'].length + queues['2v2'].length });
    });

    socket.on('disconnect', () => {
      const pid = me();
      if (!pid || sockOf.get(pid) !== socket) return;
      sockOf.delete(pid);
      unqueue(pid);
      const room = myRoom();
      if (room) emitRoom(room);
      dropTimers.set(pid, setTimeout(() => {
        dropTimers.delete(pid);
        if (!sockOf.has(pid)) removeFromRoom(pid, 'disconnected');
      }, GRACE_MS));
    });
  });

  return { rooms };
};
