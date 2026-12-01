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
 *
 * Progress belongs to the ANSWERER: each rating the asker gives is written at
 * once to hy_blitz_progress under the answerer's account (one row per user,
 * deck and card: the latest grade and running counts). The asker can then
 * draw a game from every card or only from the answerer's review pile (cards
 * whose latest grade was Close or Missed). A guest who is not signed in plays
 * normally but builds no progress.
 *
 * Daily Activity: when a game ends, each signed-in player gets one
 * activity_sessions row (game_mode 'hy_blitz') and the Study Time credit,
 * through the server's own logStudySession.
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
const REVIEW = new Set(['close', 'miss']); // the "got it wrong" pile
const POOLS = ['all', 'review'];
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const ctx = { db: null, logStudySession: null }; // set by attach()
const warned = new Set();
const warnOnce = (key, msg) => { if (!warned.has(key)) { warned.add(key); console.warn(msg); } };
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

/** The answerer's standing in this deck, from their loaded progress. */
function standing(room) {
  if (!room.guestUserId) return { signedIn: false };
  const rows = DECKS[room.deck].rows;
  const p = room.guestProgress;
  if (!p) return { signedIn: true, loading: true, total: rows.length };
  let seen = 0, right = 0, review = 0;
  for (const r of rows) {
    const g = p.get(r.id)?.last_grade;
    if (!g) continue;
    seen += 1;
    if (g === 'right') right += 1; else if (REVIEW.has(g)) review += 1;
  }
  return { signedIn: true, total: rows.length, seen, right, review };
}

function reviewIndexes(room) {
  const p = room.guestProgress;
  if (!p) return [];
  return DECKS[room.deck].rows.map((r, i) => (REVIEW.has(p.get(r.id)?.last_grade) ? i : -1)).filter(i => i >= 0);
}

async function loadProgress(userId, deck) {
  const map = new Map();
  if (!ctx.db || !userId) return map;
  try {
    const { data, error } = await ctx.db.from('hy_blitz_progress')
      .select('card_id, last_grade, seen, got_it, close, missed').eq('user_id', userId).eq('deck', deck).limit(5000);
    if (error) warnOnce('progress-read', `[hy-blitz] progress not loaded (run hy-blitz-migration.sql?): ${error.message}`);
    for (const r of data || []) map.set(r.card_id, r);
  } catch (e) { warnOnce('progress-read', `[hy-blitz] progress load failed: ${e.message}`); }
  return map;
}

/** One rating, written straight to the answerer's progress (not at game end, so a dropped game keeps it). */
function recordRating(room, c, grade) {
  if (!room.guestUserId || !room.guestProgress) return;
  const prev = room.guestProgress.get(c.id) || { seen: 0, got_it: 0, close: 0, missed: 0 };
  const row = {
    user_id: room.guestUserId, deck: room.deck, card_id: c.id,
    last_grade: grade, seen: prev.seen + 1,
    got_it: prev.got_it + (grade === 'right' ? 1 : 0),
    close: prev.close + (grade === 'close' ? 1 : 0),
    missed: prev.missed + (grade === 'miss' ? 1 : 0),
    last_rated_by: room.hostUserId || null, last_rated_by_name: room.hostName,
    updated_at: new Date().toISOString(),
  };
  room.guestProgress.set(c.id, row);
  if (!ctx.db) return;
  Promise.resolve(ctx.db.from('hy_blitz_progress').upsert(row, { onConflict: 'user_id,deck,card_id' }))
    .then(({ error } = {}) => { if (error) warnOnce('progress-write', `[hy-blitz] progress not saved (run hy-blitz-migration.sql?): ${error.message}`); })
    .catch(e => warnOnce('progress-write', `[hy-blitz] progress save failed: ${e.message}`));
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
    answerer: standing(room),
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
function saveGame(room) {
  const db = ctx.db;
  if (room.saved || !room.ratings.length) return;
  room.saved = true;
  logActivity(room);
  if (!db) return;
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
    if (error) warnOnce('games', `[hy-blitz] game not saved (run hy-blitz-migration.sql?): ${error.message}`);
  }).catch(e => console.warn('[hy-blitz] save failed:', e.message));
}

/** Daily Activity + Study Time for each signed-in player (asker and answerer). */
function logActivity(room) {
  if (!ctx.logStudySession) return;
  const endedAtMs = Date.now();
  const seconds = Math.max(0, Math.round((endedAtMs - (room.startedAt || endedAtMs)) / 1000));
  const answered = room.ratings.length;
  const pct = answered ? Math.round((score(room) / answered) * 100) : null;
  const subject = `${room.sourceName} · ${DECKS[room.deck].name}`;
  const players = [
    { id: room.guestUserId, scorePct: pct, outcomeType: 'score_pct' }, // the answerer's score
    { id: room.hostUserId, scorePct: null, outcomeType: 'score_pct' }, // asker: time + count, no score of their own
  ];
  const done = new Set();
  for (const pl of players) {
    if (!pl.id || done.has(pl.id)) continue; // one row if someone plays both seats
    done.add(pl.id);
    Promise.resolve(ctx.logStudySession({
      userId: pl.id, gameMode: 'hy_blitz', subject, seconds, questions: answered,
      outcomeType: pl.outcomeType, scorePct: pl.scorePct, endedAtMs,
    })).catch(e => console.warn('[hy-blitz] activity not logged:', e.message));
  }
}

/** Per deck, from a user's progress rows: seen, latest grades, review pile. */
function summarize(rows) {
  const out = {};
  for (const [id, d] of Object.entries(DECKS)) {
    const ids = new Set(d.rows.map(r => r.id));
    const mine = rows.filter(r => r.deck === id && ids.has(r.card_id));
    const by = (g) => mine.filter(r => r.last_grade === g).length;
    out[id] = {
      name: d.name, icon: d.icon, total: d.rows.length, seen: mine.length,
      right: by('right'), close: by('close'), miss: by('miss'),
      ratedBy: [...new Set(mine.map(r => r.last_rated_by_name).filter(Boolean))].slice(0, 5),
    };
  }
  return out;
}

/**
 * opts: { app, supabase, requireAuth, rateLimit, logStudySession } — all optional. Without
 * Supabase the game still runs; nothing is saved and history is empty.
 */
function attach(io, opts = {}) {
  const db = opts.supabase || null;
  ctx.db = db;
  ctx.logStudySession = opts.logStudySession || null;
  if (opts.app && opts.requireAuth) {
    const limit = opts.rateLimit ? opts.rateLimit(30, 60000) : (_q, _r, next) => next();
    // The signed-in player's recent games, as asker or answerer.
    opts.app.get('/api/hy-blitz/history', limit, opts.requireAuth, async (req, res) => {
      if (!db) return res.json({ games: [] });
      const uid = req.userId;
      if (!UUID_RE.test(String(uid))) return res.json({ games: [] });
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

    // The signed-in player's progress as an ANSWERER, per deck: the ratings
    // their friends gave them.
    opts.app.get('/api/hy-blitz/progress', limit, opts.requireAuth, async (req, res) => {
      const uid = req.userId;
      if (!db || !UUID_RE.test(String(uid))) return res.json({ decks: summarize([]) });
      const { data, error } = await db.from('hy_blitz_progress')
        .select('deck, card_id, last_grade, last_rated_by_name').eq('user_id', uid).limit(20000);
      if (error) return res.json({ decks: summarize([]), error: 'Progress is not available yet.' });
      res.json({ decks: summarize(data || []) });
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
        settings: { showQuestion: p.showQuestion !== false, count: 20, timer: 10, pool: 'all' },
        guestProgress: null,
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
      room.guestProgress = null;
      room.settings.pool = 'all';
      socket.data.hybCode = room.code;
      ack(cb, { ok: true, code: room.code });
      broadcast(io, room);
      // Load the answerer's progress for this deck, then show the host the
      // review pile. Checked again after the await: they may have left.
      if (room.guestUserId) {
        const uid = room.guestUserId;
        loadProgress(uid, room.deck).then(map => {
          if (rooms.get(room.code) !== room || room.guestUserId !== uid) return;
          room.guestProgress = map;
          broadcast(io, room);
        });
      }
    });

    socket.on('hyb:settings', (p = {}) => {
      const room = hostRoom(); if (!room) return;
      if (typeof p.showQuestion === 'boolean') room.settings.showQuestion = p.showQuestion; // any time
      if (room.phase === 'lobby') {
        if (COUNTS.includes(p.count)) room.settings.count = p.count;
        if (TIMERS.includes(p.timer)) room.settings.timer = p.timer;
        if (POOLS.includes(p.pool)) room.settings.pool = p.pool;
      }
      broadcast(io, room);
    });

    socket.on('hyb:start', (_p, cb) => {
      const room = hostRoom(); if (!room) return ack(cb, { ok: false });
      if (!room.guestId) return ack(cb, { ok: false, error: 'Wait for your friend to join.' });
      const n = DECKS[room.deck].rows.length;
      const pool = room.settings.pool === 'review' ? reviewIndexes(room) : [...Array(n).keys()];
      if (!pool.length) return ack(cb, { ok: false, error: `${room.guestName} has nothing to review in this deck yet.` });
      const take = room.settings.count ? Math.min(room.settings.count, pool.length) : pool.length;
      room.order = shuffle(pool).slice(0, take);
      room.i = 0; room.ratings = []; room.phase = 'play'; room.askedAt = Date.now();
      room.saved = false; room.startedAt = Date.now();
      ack(cb, { ok: true });
      broadcast(io, room);
    });

    socket.on('hyb:rate', (p = {}) => {
      const room = hostRoom(); if (!room || room.phase !== 'play') return;
      if (!(p.grade in GRADES) || p.index !== room.i) return; // stale or double tap
      room.ratings.push(p.grade);
      recordRating(room, card(room, room.i), p.grade);
      if (room.i + 1 >= room.order.length) { room.phase = 'done'; saveGame(room); } else { room.i += 1; room.askedAt = Date.now(); }
      broadcast(io, room);
    });

    socket.on('hyb:end', () => {
      const room = hostRoom(); if (!room || room.phase !== 'play') return;
      room.phase = 'done';
      saveGame(room);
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
  if (r0 && r0.phase === 'play' && (r0.hostId === socket.id || r0.guestId === socket.id)) saveGame(r0);
  const code = socket.data.hybCode;
  delete socket.data.hybCode;
  const room = code && rooms.get(code);
  if (!room) return;
  if (room.hostId === socket.id) {
    rooms.delete(code);
    if (room.guestId) io.to(room.guestId).emit('hyb:closed', { reason: `${room.hostName} closed the lobby.` });
  } else if (room.guestId === socket.id) {
    room.guestId = null; room.guestName = ''; room.guestUserId = null; room.guestProgress = null; room.settings.pool = 'all';
    if (room.phase === 'play') room.phase = 'lobby';
    broadcast(io, room);
  }
}

module.exports = { attach, catalog, DECKS, view, rooms, summarize };
