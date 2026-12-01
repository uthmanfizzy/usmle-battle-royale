'use strict';

/**
 * HY Blitz — a two-player rapid-fire game. The host (the asker) reads a
 * high-yield question out loud, the guest answers verbally, and the host
 * rates the answer: got it, close, or missed.
 *
 * Only the host's screen ever carries the answer. The guest's screen shows
 * the question only when the host allows it (otherwise a "say it out loud"
 * screen), and an answer reaches the guest only after it has been rated.
 *
 * Decks are code, rows of [topic, question, answer, why?, kind?]: `why` is a
 * line the asker can read out after rating, `kind` a small label (Buzzword,
 * Mechanism…). Sources are grouped by exam step; a source without decks
 * shows as coming soon.
 *
 * Every finished game is saved to hy_blitz_games (hy-blitz-migration.sql) when
 * Supabase is configured: who asked, who answered, the score and each card's
 * rating. Saving never blocks play; a missing table is logged once.
 */

const crypto = require('crypto');

const KIND = { MECHANISM: 'Mechanism', ASSOCIATION: 'Association', BUZZWORD: 'Buzzword', TRIAD: 'Triad', DEFICIENCY: 'Deficiency', SIDE_EFFECT: 'Side effect' };
const hashId = (prefix, text) => `${prefix}-${crypto.createHash('sha1').update(text).digest('hex').slice(0, 10)}`;

// Medworld pulmonology: one Buzz Fun card per Medworld (UWorld Adventure)
// pulmonology question, already cut down to its single concept
// (server/buzzfun/uworld/pulmonology.js). Built from that file, so a card fixed
// there is fixed here too. Card id = the Medworld question id (PL-nnn).
const mwPulm = require('../buzzfun/uworld/pulmonology').map(r => ({
  id: r[0], topic: r[2], q: r[3], a: r[4], why: (r[6] || [])[0] || '', kind: KIND[r[1]] || '',
}));
const icOb = require('./decks/ic_ob').map(r => ({ id: hashId('ob', r[1]), topic: r[0], q: r[1], a: r[2], why: r[3] || '', kind: '' }));

const DECKS = {
  mw_pulm: { name: 'Pulmonology', icon: '🫁', rows: mwPulm },
  ic_ob: { name: 'Obstetrics', icon: '🤰', rows: icOb },
};

const CATALOG = {
  step1: [
    {
      id: 'medworld', name: 'Medworld', icon: '🌍',
      decks: [
        { id: 'mw_pulm' },
        { id: 'mw_cardio', name: 'Cardiology', icon: '❤️', soon: true },
        { id: 'mw_renal', name: 'Nephrology', icon: '💧', soon: true },
        { id: 'mw_endo', name: 'Endocrinology', icon: '🦋', soon: true },
      ],
    },
    { id: 'amboss_quest', name: 'Amboss Quest', icon: '🧭', decks: [] },
  ],
  step2: [
    {
      id: 'inner_circle', name: 'Inner Circle', icon: '⭕',
      decks: [
        { id: 'ic_ob' },
        { id: 'ic_gyn', name: 'Gynecology', icon: '🌸', soon: true },
        { id: 'ic_cardio', name: 'Cardiology', icon: '❤️', soon: true },
        { id: 'ic_neuro', name: 'Neurology', icon: '🧠', soon: true },
        { id: 'ic_psych', name: 'Psychiatry', icon: '💭', soon: true },
      ],
    },
  ],
};

function catalog() {
  const out = {};
  for (const [step, sources] of Object.entries(CATALOG)) {
    out[step] = sources.map(s => ({
      id: s.id, name: s.name, icon: s.icon,
      decks: s.decks.map(d => DECKS[d.id]
        ? { id: d.id, name: DECKS[d.id].name, icon: DECKS[d.id].icon, count: DECKS[d.id].rows.length }
        : { id: d.id, name: d.name, icon: d.icon, soon: true }),
    }));
  }
  return out;
}

const GRADES = { right: 1, close: 0.5, miss: 0 };
const COUNTS = [10, 20, 30, 0]; // 0 = the whole deck
const TIMERS = [0, 5, 10, 20];  // seconds; 0 = no timer
const rooms = new Map();        // code -> room

const clean = (s, n) => String(s || '').replace(/[\u0000-\u001f]/g, '').trim().slice(0, n);

function newCode() {
  const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  for (;;) {
    let c = '';
    for (let i = 0; i < 5; i++) c += A[Math.floor(Math.random() * A.length)];
    if (!rooms.has(c)) return c;
  }
}

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

function card(room, i) {
  const r = DECKS[room.deck].rows[room.order[i]];
  return { id: r.id, topic: r.topic, q: r.q, a: r.a, why: r.why, kind: r.kind };
}

function score(room) {
  return room.ratings.reduce((s, g) => s + GRADES[g], 0);
}

/** The state each player sees. The answer is in the host's view only. */
function view(room, forHost) {
  const v = {
    code: room.code, role: forHost ? 'host' : 'guest', phase: room.phase,
    hostName: room.hostName, guestName: room.guestName, guestHere: !!room.guestId,
    deck: { id: room.deck, name: DECKS[room.deck].name, icon: DECKS[room.deck].icon, count: DECKS[room.deck].rows.length },
    sourceName: room.sourceName, step: room.step,
    settings: { ...room.settings },
    total: room.order.length, index: room.i, score: score(room), rated: room.ratings.length,
  };
  if (room.phase === 'play') {
    const c = card(room, room.i);
    v.askedAt = room.askedAt;
    v.current = forHost || room.settings.showQuestion ? { topic: c.topic, kind: c.kind, q: c.q } : { topic: null, kind: null, q: null };
    if (forHost) { v.current.a = c.a; v.current.why = c.why; }
    if (room.ratings.length) {
      const k = room.ratings.length - 1;
      v.last = { ...card(room, k), grade: room.ratings[k] };
    }
  }
  if (room.phase === 'done') {
    v.results = room.ratings.map((g, k) => ({ ...card(room, k), grade: g }));
  }
  return v;
}

function broadcast(io, room) {
  if (room.hostId) io.to(room.hostId).emit('hyb:state', view(room, true));
  if (room.guestId) io.to(room.guestId).emit('hyb:state', view(room, false));
}

/** Save a finished game (fire and forget). Once per game, however it ended. */
let warnedTable = false;
function saveGame(room, db) {
  if (!db || room.saved || !room.ratings.length) return;
  room.saved = true;
  const n = (g) => room.ratings.filter(x => x === g).length;
  const row = {
    step: room.step, source: room.source, deck: room.deck, room_code: room.code,
    host_user_id: room.hostUserId || null, host_name: room.hostName,
    guest_user_id: room.guestUserId || null, guest_name: room.guestName || null,
    planned: room.order.length, answered: room.ratings.length,
    got_it: n('right'), close: n('close'), missed: n('miss'), score: score(room),
    ended_early: room.ratings.length < room.order.length,
    show_question: room.settings.showQuestion, timer_seconds: room.settings.timer,
    started_at: new Date(room.startedAt).toISOString(),
    cards: room.ratings.map((g, k) => { const c = card(room, k); return { id: c.id, topic: c.topic, q: c.q, a: c.a, grade: g }; }),
  };
  Promise.resolve(db.from('hy_blitz_games').insert(row)).then(({ error } = {}) => {
    if (error && !warnedTable) { warnedTable = true; console.warn('[hy-blitz] game not saved (run hy-blitz-migration.sql?):', error.message); }
  }).catch(e => console.warn('[hy-blitz] save failed:', e.message));
}

/**
 * opts: { app, supabase, requireAuth, rateLimit } — all optional. Without
 * Supabase the game still runs; nothing is saved and history is empty.
 */
function attach(io, opts = {}) {
  const db = opts.supabase || null;
  leaveDb = db;
  if (opts.app && opts.requireAuth) {
    const limit = opts.rateLimit ? opts.rateLimit(30, 60000) : (_q, _r, next) => next();
    // The signed-in player's recent games, as asker or answerer.
    opts.app.get('/api/hy-blitz/history', limit, opts.requireAuth, async (req, res) => {
      if (!db) return res.json({ games: [] });
      const uid = req.userId;
      if (!/^[0-9a-f-]{36}$/i.test(String(uid))) return res.json({ games: [] });
      const { data, error } = await db.from('hy_blitz_games')
        .select('id, created_at, step, source, deck, host_user_id, host_name, guest_user_id, guest_name, planned, answered, got_it, close, missed, score')
        .or(`host_user_id.eq.${uid},guest_user_id.eq.${uid}`)
        .order('created_at', { ascending: false }).limit(10);
      if (error) return res.json({ games: [], error: 'History is not available yet.' });
      res.json({ games: (data || []).map(g => ({
        ...g, role: g.host_user_id === uid ? 'host' : 'guest',
        deckName: DECKS[g.deck]?.name || g.deck,
      })) });
    });
  }

  io.on('connection', (socket) => {
    const ack = (cb, x) => { if (typeof cb === 'function') cb(x); };
    const hostRoom = () => { const r = rooms.get(socket.data.hybCode); return r && r.hostId === socket.id ? r : null; };

    socket.on('hyb:catalog', (_p, cb) => ack(cb, { ok: true, catalog: catalog() }));

    socket.on('hyb:create', (p = {}, cb) => {
      const step = p.step === 'step2' ? 'step2' : 'step1';
      const source = (CATALOG[step] || []).find(s => s.id === p.source);
      if (!source || !source.decks.some(d => d.id === p.deck) || !DECKS[p.deck]) return ack(cb, { ok: false, error: 'That deck is not available yet.' });
      leave(io, socket);
      const room = {
        code: newCode(), step, source: source.id, sourceName: source.name, deck: p.deck,
        hostId: socket.id, hostName: clean(p.name, 20) || 'Host', guestId: null, guestName: '',
        hostUserId: socket.tokenUserId || null, guestUserId: null, saved: false, startedAt: 0,
        settings: { showQuestion: p.showQuestion !== false, count: 20, timer: 10 },
        phase: 'lobby', order: [], i: 0, ratings: [], askedAt: 0,
      };
      rooms.set(room.code, room);
      socket.data.hybCode = room.code;
      ack(cb, { ok: true, code: room.code });
      broadcast(io, room);
    });

    socket.on('hyb:join', (p = {}, cb) => {
      const room = rooms.get(clean(p.code, 8).toUpperCase());
      if (!room) return ack(cb, { ok: false, error: 'No lobby with that code.' });
      if (room.hostId === socket.id) return ack(cb, { ok: false, error: 'You are the host of this lobby.' });
      if (room.guestId && room.guestId !== socket.id) return ack(cb, { ok: false, error: 'That lobby already has a player.' });
      leave(io, socket);
      room.guestId = socket.id;
      room.guestName = clean(p.name, 20) || 'Friend';
      room.guestUserId = socket.tokenUserId || null;
      socket.data.hybCode = room.code;
      ack(cb, { ok: true, code: room.code });
      broadcast(io, room);
    });

    socket.on('hyb:settings', (p = {}) => {
      const room = hostRoom(); if (!room) return;
      if (typeof p.showQuestion === 'boolean') room.settings.showQuestion = p.showQuestion; // any time
      if (room.phase === 'lobby') {
        if (COUNTS.includes(p.count)) room.settings.count = p.count;
        if (TIMERS.includes(p.timer)) room.settings.timer = p.timer;
      }
      broadcast(io, room);
    });

    socket.on('hyb:start', (_p, cb) => {
      const room = hostRoom(); if (!room) return ack(cb, { ok: false });
      if (!room.guestId) return ack(cb, { ok: false, error: 'Wait for your friend to join.' });
      const n = DECKS[room.deck].rows.length;
      const take = room.settings.count ? Math.min(room.settings.count, n) : n;
      room.order = shuffle([...Array(n).keys()]).slice(0, take);
      room.i = 0; room.ratings = []; room.phase = 'play'; room.askedAt = Date.now();
      room.saved = false; room.startedAt = Date.now();
      ack(cb, { ok: true });
      broadcast(io, room);
    });

    socket.on('hyb:rate', (p = {}) => {
      const room = hostRoom(); if (!room || room.phase !== 'play') return;
      if (!(p.grade in GRADES) || p.index !== room.i) return; // stale or double tap
      room.ratings.push(p.grade);
      if (room.i + 1 >= room.order.length) { room.phase = 'done'; saveGame(room, db); } else { room.i += 1; room.askedAt = Date.now(); }
      broadcast(io, room);
    });

    socket.on('hyb:end', () => {
      const room = hostRoom(); if (!room || room.phase !== 'play') return;
      room.phase = 'done';
      saveGame(room, db);
      broadcast(io, room);
    });

    socket.on('hyb:again', () => {
      const room = hostRoom(); if (!room) return;
      room.phase = 'lobby'; room.order = []; room.i = 0; room.ratings = [];
      broadcast(io, room);
    });

    socket.on('hyb:leave', () => leave(io, socket));
    socket.on('disconnect', () => leave(io, socket));
  });
}

/** Host leaving closes the lobby; a guest leaving frees the seat. */
function leave(io, socket) {
  const r0 = socket.data.hybCode && rooms.get(socket.data.hybCode);
  if (r0 && r0.phase === 'play' && (r0.hostId === socket.id || r0.guestId === socket.id)) saveGame(r0, leaveDb);
  const code = socket.data.hybCode;
  delete socket.data.hybCode;
  const room = code && rooms.get(code);
  if (!room) return;
  if (room.hostId === socket.id) {
    rooms.delete(code);
    if (room.guestId) io.to(room.guestId).emit('hyb:closed', { reason: `${room.hostName} closed the lobby.` });
  } else if (room.guestId === socket.id) {
    room.guestId = null; room.guestName = '';
    if (room.phase === 'play') room.phase = 'lobby';
    broadcast(io, room);
  }
}

let leaveDb = null;
module.exports = { attach, catalog, DECKS, view, rooms };
