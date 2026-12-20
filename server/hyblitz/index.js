'use strict';
const { addKind } = require('../social/answerKinds');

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
 *
 * Figures: decks built from Medworld (mw_*) or MedRx (mrx_*) questions carry
 * each question's stem figures (MedRx ones come from the imported MedRx pack). They are looked up when a game starts (opts.imagesFor) and
 * shown with the card to the host, and to the answerers whenever they may
 * see the question.
 *
 * Buzzer mode: with two or more answerers in the lobby (up to MAX_PLAYERS),
 * the host becomes the arbiter. Each card, the answerers race to buzz; the
 * server takes the first buzz it receives and locks the others out. The
 * arbiter rates that player (saved to THEIR progress, scored for them). After
 * Close or Missed that player is out for the card and the rest may buzz to
 * steal; Got it, everyone out, or the arbiter's "Next card" moves on. The
 * arbiter's "Buzz again" reopens the card: it drops an unrated buzz (say, an
 * accidental one) and lets everyone buzz again, including players already out. Each
 * answerer's game is saved as its own hy_blitz_games row.
 */

const crypto = require('crypto');

const KIND = { MECHANISM: 'Mechanism', ASSOCIATION: 'Association', BUZZWORD: 'Buzzword', TRIAD: 'Triad', DEFICIENCY: 'Deficiency', SIDE_EFFECT: 'Side effect' };
const hashId = (prefix, text) => `${prefix}-${crypto.createHash('sha1').update(text).digest('hex').slice(0, 10)}`;

// Medworld pulmonology: one Buzz Fun card per Medworld
// pulmonology question, already cut down to its single concept
// (server/buzzfun/medworld/pulmonology.js). Built from that file, so a card fixed
// there is fixed here too. Card id = the Medworld question id (PL-nnn).
// `wrong` (the Buzz Fun card's three wrong answers) feeds the arbiter's
// "one of these four" hint.
// The question each Medworld card asks (server/hyblitz/asks), shown under the
// clue so the answerer knows exactly what is wanted. check.js requires one per card.
const ASKS = {
  ...require('./asks/pulmonology'), ...require('./asks/cardiology1'), ...require('./asks/cardiology2'), ...require('./asks/immunology'),
};
const mwPulm = require('../buzzfun/medworld/pulmonology').map(r => ({
  id: r[0], topic: r[2], q: r[3], ask: ASKS[r[0]] || '', a: r[4], why: (r[6] || [])[0] || '', kind: KIND[r[1]] || '', wrong: r[5] || [],
}));
// Medworld cardiology: the same, from server/buzzfun/medworld/cardiology.js (CA-nnn).
const mwCardio = require('../buzzfun/medworld/cardiology').map(r => ({
  id: r[0], topic: r[2], q: r[3], ask: ASKS[r[0]] || '', a: r[4], why: (r[6] || [])[0] || '', kind: KIND[r[1]] || '', wrong: r[5] || [],
}));
// Medworld immunology: the same, from server/buzzfun/medworld/immunology.js (IM-nnn).
const mwImmuno = require('../buzzfun/medworld/immunology').map(r => ({
  id: r[0], topic: r[2], q: r[3], ask: ASKS[r[0]] || '', a: r[4], why: (r[6] || [])[0] || '', kind: KIND[r[1]] || '', wrong: r[5] || [],
}));
const icOb = require('./decks/ic_ob').map(r => ({ id: hashId('ob', r[1]), topic: r[0], q: r[1], a: r[2], why: r[3] || '', kind: '' }));
const icPsych = require('./decks/ic_psych').map(r => ({ id: hashId('psych', r[1]), topic: r[0], q: r[1], a: r[2], why: r[3] || '', kind: '' }));
// MedRx endocrinology: original HY Blitz cards, one per MedRx question (MRX-nnn).
const mrxEndo = require('./decks/mrx_endo').map(r => ({ id: r[0], topic: r[1], q: r[2], ask: r[3], a: r[4], wrong: r[5] || [], why: r[6] || '', kind: '' }));

const DECKS = {
  mw_pulm: { name: 'Pulmonology', icon: '🫁', rows: mwPulm },
  mw_cardio: { name: 'Cardiology', icon: '❤️', rows: mwCardio },
  mw_immuno: { name: 'Immunology', icon: '🛡️', rows: mwImmuno },
  mrx_endo: { name: 'Endocrinology', icon: '🦋', rows: mrxEndo },
  ic_ob: { name: 'Obstetrics', icon: '🤰', rows: icOb },
  ic_psych: { name: 'Psychiatry', icon: '💭', rows: icPsych },
};

const CATALOG = {
  step1: [
    {
      id: 'medworld', name: 'Medworld', icon: '🌍',
      decks: [
        { id: 'mw_pulm' },
        { id: 'mw_cardio' },
        { id: 'mw_immuno' },
        { id: 'mw_renal', name: 'Nephrology', icon: '💧', soon: true },
        { id: 'mw_endo', name: 'Endocrinology', icon: '🦋', soon: true },
      ],
    },
    { id: 'medrx', name: 'MedRx', icon: '💊', decks: [{ id: 'mrx_endo' }] },
    { id: 'amboss_quest', name: 'Amboss Quest', icon: '🧭', decks: [] },
  ],
  step2: [
    {
      id: 'inner_circle', name: 'Inner Circle', icon: '⭕',
      decks: [
        { id: 'ic_ob' },
        { id: 'ic_psych' },
        { id: 'ic_gyn', name: 'Gynecology', icon: '🌸', soon: true },
        { id: 'ic_cardio', name: 'Cardiology', icon: '❤️', soon: true },
        { id: 'ic_neuro', name: 'Neurology', icon: '🧠', soon: true },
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
const ctx = { db: null, logStudySession: null, imagesFor: null }; // set by attach()
const warned = new Set();
const warnOnce = (key, msg) => { if (!warned.has(key)) { warned.add(key); console.warn(msg); } };
const COUNTS = [10, 20, 30, 0]; // 0 = the whole deck
const TIMERS = [0, 5, 10, 20];  // seconds; 0 = no timer
const MAX_PLAYERS = 4;          // answerers per lobby (plus the host)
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
  return { id: r.id, topic: r.topic, q: r.q, ask: r.ask || '', a: r.a, why: r.why, kind: r.kind, wrong: r.wrong || [], images: room.images?.[r.id] || [] };
}

/**
 * The arbiter's extra hints for a card, weakest first. The host reveals them
 * one at a time (hyb:hint); a revealed hint is read out and also shown on the
 * answerers' screens.
 *   1. The answer's shape: each word's first letter and length ("M_____ w___").
 *   2. When the card has wrong answers (Medworld decks): "one of these four".
 */
const seeded = (id) => { let h = 0; for (const ch of String(id)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return () => ((h = (h * 1103515245 + 12345) >>> 0) / 4294967296); };
function hintsFor(c) {
  const out = [];
  const words = String(c.a).split(/\s+/).filter(Boolean);
  const shape = words.map(w => w.replace(/[A-Za-z]/g, (ch, i) => {
    const firstLetter = w.search(/[A-Za-z]/);
    return i === firstLetter ? ch : '_';
  })).join('  ');
  if (/[A-Za-z]/.test(c.a)) out.push({ kind: 'shape', label: `${words.length} word${words.length === 1 ? '' : 's'}`, text: shape });
  const wrong = (c.wrong || []).filter(Boolean);
  if (wrong.length >= 2) {
    const rnd = seeded(c.id);
    const opts = [c.a, ...wrong.slice(0, 3)];
    for (let i = opts.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [opts[i], opts[j]] = [opts[j], opts[i]]; }
    out.push({ kind: 'choices', label: `One of these ${opts.length}`, options: opts });
  }
  return out;
}

// Question flags: anyone in a game can report a card. Saved to hy_blitz_flags
// (hy-blitz-flags-migration.sql); also kept in memory since the last restart,
// so the admin list works before the table exists.
const FLAG_REASONS = { wrong_answer: 'Answer is wrong', unclear: 'Question is unclear', more_answers: 'Another answer should count', typo: 'Typo or formatting', other: 'Something else' };
const recentFlags = [];

// MedRx questions whose figure is the answer table of the original A–E choices:
// the card asks in its own words, so that figure would only confuse.
const NO_FIGURES = new Set(['MRX-336', 'MRX-2246']);

/** Load the figures for this game's cards (Medworld and MedRx decks), then show them. */
function loadImages(io, room) {
  room.images = {};
  if (!ctx.imagesFor || !/^(mw|mrx)_/.test(room.deck)) return;
  const ids = room.order.map(k => DECKS[room.deck].rows[k].id).filter(id => !NO_FIGURES.has(id));
  const startedAt = room.startedAt;
  Promise.resolve(ctx.imagesFor(ids)).then(found => {
    if (rooms.get(room.code) !== room || room.startedAt !== startedAt) return; // a newer game
    room.images = found || {};
    if (room.phase !== 'lobby') broadcast(io, room);
  }).catch(e => warnOnce('images', `[hy-blitz] figures not loaded: ${e.message}`));
}

// Answerers. room.players: [{ id (socket), pid (stable within the room), name, userId, progress }].
const first = (room) => room.players[0] || null;
const byPid = (room, pid) => room.players.find(p => p.pid === pid) || null;
const isBuzzer = (room) => room.mode === 'buzzer';

/** One answerer's standing in this deck, from their loaded progress. */
function standing(room, pl) {
  if (!pl || !pl.userId) return { signedIn: false };
  const rows = DECKS[room.deck].rows;
  const p = pl.progress;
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
  const p = first(room)?.progress;
  if (!p) return [];
  return DECKS[room.deck].rows.map((r, i) => (REVIEW.has(p.get(r.id)?.last_grade) ? i : -1)).filter(i => i >= 0);
}

/** A local calendar day number for a timestamp, in a player's time zone (getTimezoneOffset minutes). */
const localDay = (ms, tz) => Math.floor((ms - (Number.isFinite(tz) ? tz : 0) * 60000) / 86400000);

/**
 * Cards "done today": rated today for any answerer in the lobby (their saved
 * progress, in their own time zone), or dealt in an earlier game in this
 * lobby today (covers players who are not signed in). Returns a Set of
 * deck row indexes.
 */
function doneTodayIndexes(room) {
  const rows = DECKS[room.deck].rows;
  const ids = new Set();
  const now = Date.now();
  for (const pl of room.players) {
    if (!pl.progress) continue;
    const today = localDay(now, pl.tz);
    for (const [id, row] of pl.progress) {
      const t = Date.parse(row.updated_at || '');
      if (Number.isFinite(t) && localDay(t, pl.tz) === today) ids.add(id);
    }
  }
  const hostToday = localDay(now, room.hostTz);
  for (const [id, t] of room.dealt || []) if (localDay(t, room.hostTz) === hostToday) ids.add(id);
  const out = new Set();
  rows.forEach((r, i) => { if (ids.has(r.id)) out.add(i); });
  return out;
}

async function loadProgress(userId, deck) {
  const map = new Map();
  if (!ctx.db || !userId) return map;
  try {
    const { data, error } = await ctx.db.from('hy_blitz_progress')
      .select('card_id, last_grade, seen, got_it, close, missed, updated_at').eq('user_id', userId).eq('deck', deck).limit(5000);
    if (error) warnOnce('progress-read', `[hy-blitz] progress not loaded (run hy-blitz-migration.sql?): ${error.message}`);
    for (const r of data || []) map.set(r.card_id, r);
  } catch (e) { warnOnce('progress-read', `[hy-blitz] progress load failed: ${e.message}`); }
  return map;
}

/** One rating, written straight to that answerer's progress (not at game end, so a dropped game keeps it). */
function recordRating(room, pl, c, grade) {
  if (!pl || !pl.userId || !pl.progress) return;
  const prev = pl.progress.get(c.id) || { seen: 0, got_it: 0, close: 0, missed: 0 };
  const row = {
    user_id: pl.userId, deck: room.deck, card_id: c.id,
    last_grade: grade, seen: prev.seen + 1,
    got_it: prev.got_it + (grade === 'right' ? 1 : 0),
    close: prev.close + (grade === 'close' ? 1 : 0),
    missed: prev.missed + (grade === 'miss' ? 1 : 0),
    last_rated_by: room.hostUserId || null, last_rated_by_name: room.hostName,
    updated_at: new Date().toISOString(),
  };
  pl.progress.set(c.id, row);
  if (!ctx.db) return;
  Promise.resolve(ctx.db.from('hy_blitz_progress').upsert(row, { onConflict: 'user_id,deck,card_id' }))
    .then(({ error } = {}) => { if (error) warnOnce('progress-write', `[hy-blitz] progress not saved (run hy-blitz-migration.sql?): ${error.message}`); })
    .catch(e => warnOnce('progress-write', `[hy-blitz] progress save failed: ${e.message}`));
}

/**
 * Every rating given this game: { k (card), pid, name, grade }. In classic
 * mode there is one per card; in buzzer mode a card can have several (a miss
 * and then a steal) or none (skipped).
 */
const ratingsOf = (room, pid) => room.log.filter(e => pid == null || e.pid === pid);
const scoreOf = (room, pid) => ratingsOf(room, pid).reduce((s, e) => s + GRADES[e.grade], 0);

function scoreboard(room) {
  // Everyone who played this game, including anyone who has since left.
  const seen = new Map();
  for (const pl of room.players) seen.set(pl.pid, pl.name);
  for (const e of room.log) if (!seen.has(e.pid)) seen.set(e.pid, e.name);
  return [...seen.entries()].map(([pid, name]) => {
    const mine = ratingsOf(room, pid);
    const n = (g) => mine.filter(e => e.grade === g).length;
    return { pid, name, here: !!byPid(room, pid), score: scoreOf(room, pid), right: n('right'), close: n('close'), miss: n('miss') };
  }).sort((a, b) => b.score - a.score || b.right - a.right);
}

/** Per card in the results: who answered it and how. */
function cardResults(room) {
  return room.order.slice(0, room.done).map((_, k) => ({
    ...card(room, k),
    attempts: room.log.filter(e => e.k === k).map(e => ({ pid: e.pid, name: e.name, grade: e.grade })),
  }));
}

/** The state each person sees. The answer is in the host's view only. */
function view(room, forHost, pl) {
  const g = first(room);
  const v = {
    code: room.code, role: forHost ? 'host' : 'guest', phase: room.phase, mode: room.mode,
    maxPlayers: MAX_PLAYERS,
    hostName: room.hostName,
    guestName: g?.name || '', guestHere: !!g,
    players: room.players.map(p => ({ pid: p.pid, name: p.name, signedIn: !!p.userId })),
    me: pl ? pl.pid : null,
    deck: { id: room.deck, name: DECKS[room.deck].name, icon: DECKS[room.deck].icon, count: DECKS[room.deck].rows.length },
    sourceName: room.sourceName, source: room.source, step: room.step,
    settings: { ...room.settings },
    doneToday: room.phase === 'lobby' ? doneTodayIndexes(room).size : undefined,
    answerer: room.players.length > 1 ? { signedIn: false, many: true } : standing(room, forHost ? g : pl),
    total: room.order.length, index: room.i, rated: room.done,
    // One mark per card dealt so far, for the progress track: this viewer's
    // latest grade on it (the last grade given, for the host), or null (skipped).
    marks: room.phase === 'lobby' ? [] : room.order.slice(0, room.done).map((_, k) => {
      const tries = room.log.filter(e => e.k === k);
      const mine = pl ? tries.filter(e => e.pid === pl.pid).pop() : null;
      return (mine || (pl && isBuzzer(room) ? null : tries[tries.length - 1]))?.grade || null;
    }),
    score: room.players.length > 1 || isBuzzer(room) ? (pl ? scoreOf(room, pl.pid) : 0) : scoreOf(room, null),
    board: scoreboard(room),
  };
  if (room.phase === 'play') {
    const c = card(room, room.i);
    v.askedAt = room.askedAt;
    v.current = forHost || room.settings.showQuestion ? { id: c.id, topic: c.topic, kind: c.kind, q: c.q, ask: c.ask, images: c.images } : { id: c.id, topic: null, kind: null, q: null, ask: null, images: [] };
    if (forHost) { v.current.a = c.a; v.current.why = c.why; }
    // Hints: the host sees all of them (and how many are revealed); answerers
    // only the revealed ones.
    const hints = hintsFor(c);
    v.hintShown = Math.min(room.hint || 0, hints.length);
    v.hintMax = hints.length;
    v.hints = forHost ? hints : hints.slice(0, v.hintShown);
    if (isBuzzer(room)) {
      const b = room.buzz && byPid(room, room.buzz.pid);
      v.buzz = room.buzz ? { pid: room.buzz.pid, name: b?.name || room.buzz.name } : null;
      v.out = [...room.out];
      v.reopened = room.reopened || 0;
      v.attempts = room.log.filter(e => e.k === room.i).map(e => ({ pid: e.pid, name: e.name, grade: e.grade }));
    }
    const lastK = room.i - 1;
    if (lastK >= 0) {
      const tries = room.log.filter(e => e.k === lastK);
      const mine = pl ? tries.filter(e => e.pid === pl.pid).pop() : null;
      const final = tries[tries.length - 1];
      v.last = { ...card(room, lastK), grade: (mine || final)?.grade || null, by: final?.name || null, attempts: tries.map(e => ({ name: e.name, grade: e.grade })) };
    }
  }
  if (room.phase === 'done') {
    v.results = cardResults(room).map((r, k) => {
      const mine = pl ? r.attempts.filter(a => a.pid === pl.pid).pop() : null;
      return { ...r, grade: (mine || r.attempts[r.attempts.length - 1])?.grade || null, hinted: !!room.hinted?.has(k) };
    });
  }
  // The cards this viewer has flagged, and (host) how many flags each card has.
  const who = forHost ? 'host' : `p${pl?.pid}`;
  v.flagged = [...(room.flags || new Map()).entries()].filter(([, f]) => f.who === who).map(([, f]) => f.cardId);
  return v;
}

function broadcast(io, room) {
  if (room.hostId) io.to(room.hostId).emit('hyb:state', view(room, true, null));
  for (const pl of room.players) io.to(pl.id).emit('hyb:state', view(room, false, pl));
}

/** Save a finished game (fire and forget). Once per game, however it ended: one row per answerer. */
function saveGame(room) {
  const db = ctx.db;
  if (room.saved || !room.log.length) return;
  room.saved = true;
  logActivity(room);
  if (!db) return;
  const pids = [...new Set(room.log.map(e => e.pid))];
  for (const pid of pids) {
    const mine = ratingsOf(room, pid);
    const who = room.everyone.get(pid) || {};
    const n = (g) => mine.filter(e => e.grade === g).length;
    const row = {
      step: room.step, source: room.source, deck: room.deck, room_code: room.code,
      host_user_id: room.hostUserId || null, host_name: room.hostName,
      guest_user_id: who.userId || null, guest_name: who.name || null,
      planned: room.order.length, answered: mine.length,
      got_it: n('right'), close: n('close'), missed: n('miss'), score: scoreOf(room, pid),
      ended_early: room.done < room.order.length,
      show_question: room.settings.showQuestion, timer_seconds: room.settings.timer,
      started_at: new Date(room.startedAt).toISOString(),
      cards: mine.map(e => { const c = card(room, e.k); return { id: c.id, topic: c.topic, q: c.q, a: c.a, grade: e.grade, buzzer: isBuzzer(room) || undefined }; }),
    };
    Promise.resolve(db.from('hy_blitz_games').insert(row)).then(({ error } = {}) => {
      if (error) warnOnce('games', `[hy-blitz] game not saved (run hy-blitz-migration.sql?): ${error.message}`);
    }).catch(e => console.warn('[hy-blitz] save failed:', e.message));
  }
}

/** Daily Activity + Study Time for each signed-in player (host and every answerer). */
function logActivity(room) {
  if (!ctx.logStudySession) return;
  const endedAtMs = Date.now();
  const seconds = Math.max(0, Math.round((endedAtMs - (room.startedAt || endedAtMs)) / 1000));
  const subject = `${room.sourceName} · ${DECKS[room.deck].name}`;
  const players = [];
  function kindsFor(indices) {
    return indices.reduce((kinds, i) => {
      const c = card(room, i);
      return addKind(kinds, [c.q, c.ask]);
    }, {});
  }
  for (const [pid, who] of room.everyone) {
    const mine = ratingsOf(room, pid);
    if (!mine.length) continue;
    players.push({ id: who.userId, questions: mine.length, kinds: kindsFor(mine.map(e => e.k)), scorePct: Math.round((scoreOf(room, pid) / mine.length) * 100) });
  }
  players.push({ id: room.hostUserId, questions: room.done, kinds: kindsFor(Array.from({ length: room.done }, (_, i) => i)), scorePct: null }); // host: time + count, no score
  const done = new Set();
  for (const pl of players) {
    if (!pl.id || done.has(pl.id)) continue; // one row if someone plays two seats
    done.add(pl.id);
    Promise.resolve(ctx.logStudySession({
      userId: pl.id, gameMode: 'hy_blitz', subject, seconds, questions: pl.questions, kinds: pl.kinds,
      outcomeType: 'score_pct', scorePct: pl.scorePct, endedAtMs,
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

/** Remember that this lobby has dealt a card (for "skip cards done today"). */
function markDealt(room, k) {
  const r = DECKS[room.deck].rows[room.order[k]];
  if (r) { if (!room.dealt) room.dealt = new Map(); room.dealt.set(r.id, Date.now()); }
}

/** Move to the next card, or finish. */
function advance(room) {
  room.done = room.i + 1;
  markDealt(room, room.i);
  room.buzz = null; room.out = new Set(); room.hint = 0;
  if (room.i + 1 >= room.order.length) { room.phase = 'done'; saveGame(room); } else { room.i += 1; room.askedAt = Date.now(); }
}

/**
 * opts: { app, supabase, requireAuth, rateLimit, logStudySession } — all optional. Without
 * Supabase the game still runs; nothing is saved and history is empty.
 */
function attach(io, opts = {}) {
  const db = opts.supabase || null;
  ctx.db = db;
  ctx.logStudySession = opts.logStudySession || null;
  ctx.imagesFor = opts.imagesFor || null;
  // Admin → Online Games can turn HY Blitz off: no new rooms, no joining.
  const enabled = typeof opts.isEnabled === 'function' ? opts.isEnabled : () => true;
  const OFF = 'HY Blitz is turned off right now.';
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

  // Admin: flagged HY Blitz cards, open ones first. From hy_blitz_flags when it
  // exists, otherwise the in-memory list since the last restart.
  if (opts.app && opts.adminAuth) {
    opts.app.get('/admin/hy-blitz/flags', opts.adminAuth, async (req, res) => {
      const decks = Object.fromEntries(Object.entries(DECKS).map(([id, d]) => [id, `${d.icon} ${d.name}`]));
      if (db) {
        const { data, error } = await db.from('hy_blitz_flags').select('*')
          .order('resolved', { ascending: true }).order('created_at', { ascending: false }).limit(500);
        if (!error) return res.json({ flags: data || [], reasons: FLAG_REASONS, decks, stored: true });
        warnOnce('flags-read', `[hy-blitz] flags not read (run hy-blitz-flags-migration.sql?): ${error.message}`);
      }
      res.json({ flags: recentFlags, reasons: FLAG_REASONS, decks, stored: false });
    });
    opts.app.post('/admin/hy-blitz/flags/:id/resolve', opts.adminAuth, async (req, res) => {
      const id = String(req.params.id);
      const resolved = req.body?.resolved !== false;
      const mem = recentFlags.find(f => f.id === id);
      if (mem) { mem.resolved = resolved; return res.json({ ok: true }); }
      if (!db || !UUID_RE.test(id)) return res.status(404).json({ error: 'Flag not found.' });
      const { error } = await db.from('hy_blitz_flags').update({ resolved, resolved_at: resolved ? new Date().toISOString() : null }).eq('id', id);
      if (error) return res.status(500).json({ error: error.message });
      res.json({ ok: true });
    });
  }

  io.on('connection', (socket) => {
    const ack = (cb, x) => { if (typeof cb === 'function') cb(x); };
    const hostRoom = () => { const r = rooms.get(socket.data.hybCode); return r && r.hostId === socket.id ? r : null; };
    const myPlayer = () => {
      const r = rooms.get(socket.data.hybCode);
      const pl = r && r.players.find(p => p.id === socket.id);
      return pl ? { room: r, pl } : null;
    };

    socket.on('hyb:catalog', (_p, cb) => ack(cb, { ok: true, catalog: catalog() }));

    socket.on('hyb:create', (p = {}, cb) => {
      if (!enabled()) return ack(cb, { ok: false, error: OFF });
      const step = p.step === 'step2' ? 'step2' : 'step1';
      const source = (CATALOG[step] || []).find(s => s.id === p.source);
      if (!source || !source.decks.some(d => d.id === p.deck) || !DECKS[p.deck]) return ack(cb, { ok: false, error: 'That deck is not available yet.' });
      leave(io, socket);
      const room = {
        code: newCode(), step, source: source.id, sourceName: source.name, deck: p.deck,
        hostId: socket.id, hostName: clean(p.name, 20) || 'Host',
        hostUserId: socket.tokenUserId || null, hostTz: socket.tzOffset, saved: false, startedAt: 0, dealt: new Map(),
        settings: { showQuestion: p.showQuestion !== false, count: 20, timer: 10, pool: 'all', skipToday: p.skipToday === true },
        players: [], nextPid: 1, everyone: new Map(),
        mode: 'classic', phase: 'lobby', order: [], i: 0, done: 0, log: [], askedAt: 0,
        buzz: null, out: new Set(),
      };
      rooms.set(room.code, room);
      socket.data.hybCode = room.code;
      ack(cb, { ok: true, code: room.code });
      broadcast(io, room);
    });

    socket.on('hyb:join', (p = {}, cb) => {
      const room = rooms.get(clean(p.code, 8).toUpperCase());
      if (!room) return ack(cb, { ok: false, error: 'No lobby with that code.' });
      if (!enabled() && room.phase === 'lobby') return ack(cb, { ok: false, error: OFF });
      if (room.hostId === socket.id) return ack(cb, { ok: false, error: 'You are the host of this lobby.' });
      if (room.players.some(x => x.id === socket.id)) return ack(cb, { ok: true, code: room.code });
      if (room.phase !== 'lobby') return ack(cb, { ok: false, error: 'That game has already started. Ask the host to open the lobby again.' });
      if (room.players.length >= MAX_PLAYERS) return ack(cb, { ok: false, error: `That lobby is full (${MAX_PLAYERS} players).` });
      leave(io, socket);
      const pl = { id: socket.id, pid: room.nextPid++, name: clean(p.name, 20) || 'Friend', userId: socket.tokenUserId || null, tz: socket.tzOffset, progress: null };
      room.players.push(pl);
      if (room.players.length > 1) room.settings.pool = 'all'; // the review pile is one answerer's
      socket.data.hybCode = room.code;
      ack(cb, { ok: true, code: room.code });
      broadcast(io, room);
      // Load this answerer's progress for the deck. Checked again after the
      // await: they may have left.
      if (pl.userId) {
        loadProgress(pl.userId, room.deck).then(map => {
          if (rooms.get(room.code) !== room || !room.players.includes(pl)) return;
          pl.progress = map;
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
        if (typeof p.skipToday === 'boolean') room.settings.skipToday = p.skipToday;
        if (POOLS.includes(p.pool) && (p.pool === 'all' || room.players.length === 1)) room.settings.pool = p.pool;
      }
      broadcast(io, room);
    });

    socket.on('hyb:start', (_p, cb) => {
      const room = hostRoom(); if (!room) return ack(cb, { ok: false });
      if (!room.players.length) return ack(cb, { ok: false, error: 'Wait for a friend to join.' });
      const n = DECKS[room.deck].rows.length;
      const review = room.settings.pool === 'review' && room.players.length === 1;
      let pool = review ? reviewIndexes(room) : [...Array(n).keys()];
      if (!pool.length) return ack(cb, { ok: false, error: `${first(room).name} has nothing to review in this deck yet.` });
      if (room.settings.skipToday) {
        const done = doneTodayIndexes(room);
        pool = pool.filter(i => !done.has(i));
        if (!pool.length) return ack(cb, { ok: false, error: 'Every card here was already done today. Turn off "Skip cards done today" to play them again.' });
      }
      const take = room.settings.count ? Math.min(room.settings.count, pool.length) : pool.length;
      beginGame(io, room, shuffle(pool).slice(0, take));
      ack(cb, { ok: true });
    });

    // From the results: play the chosen cards of the game just finished again
    // (say, every card rated Close), with the same players.
    socket.on('hyb:redo', (p = {}, cb) => {
      const room = hostRoom(); if (!room || room.phase !== 'done') return ack(cb, { ok: false });
      if (!room.players.length) return ack(cb, { ok: false, error: 'Nobody is left to answer.' });
      const want = new Set((Array.isArray(p.ids) ? p.ids : []).map(String));
      const played = room.order.slice(0, room.done);
      const order = [...new Set(played.filter(ix => want.has(DECKS[room.deck].rows[ix].id)))];
      if (!order.length) return ack(cb, { ok: false, error: 'Pick at least one card to redo.' });
      beginGame(io, room, shuffle(order));
      ack(cb, { ok: true });
    });

    // Lobby: the host switches step, source or deck. Each answerer's progress
    // is reloaded for the new deck.
    socket.on('hyb:deck', (p = {}, cb) => {
      const room = hostRoom(); if (!room || room.phase !== 'lobby') return ack(cb, { ok: false });
      const step = p.step === 'step2' ? 'step2' : 'step1';
      const source = (CATALOG[step] || []).find(s => s.id === p.source);
      if (!source || !source.decks.some(d => d.id === p.deck) || !DECKS[p.deck]) return ack(cb, { ok: false, error: 'That deck is not available yet.' });
      Object.assign(room, { step, source: source.id, sourceName: source.name, deck: p.deck, dealt: new Map() });
      room.settings.pool = 'all';
      for (const pl of room.players) {
        pl.progress = null;
        if (!pl.userId) continue;
        loadProgress(pl.userId, room.deck).then(map => {
          if (rooms.get(room.code) !== room || !room.players.includes(pl) || room.deck !== p.deck) return;
          pl.progress = map;
          broadcast(io, room);
        });
      }
      ack(cb, { ok: true });
      broadcast(io, room);
    });

    function beginGame(io, room, order) {
      room.order = order;
      room.mode = room.players.length >= 2 ? 'buzzer' : 'classic';
      room.everyone = new Map(room.players.map(pl => [pl.pid, { name: pl.name, userId: pl.userId }]));
      room.i = 0; room.done = 0; room.log = []; room.buzz = null; room.out = new Set();
      room.hint = 0; room.hinted = new Set(); room.flags = new Map();
      room.phase = 'play'; room.askedAt = Date.now();
      room.saved = false; room.startedAt = Date.now();
      loadImages(io, room);
      broadcast(io, room);
    }

    // Buzzer mode: an answerer claims the card. The first buzz the server receives wins.
    socket.on('hyb:buzz', (p = {}) => {
      const me = myPlayer(); if (!me) return;
      const { room, pl } = me;
      if (room.phase !== 'play' || !isBuzzer(room) || p.index !== room.i) return;
      if (room.buzz || room.out.has(pl.pid)) return;
      room.buzz = { pid: pl.pid, name: pl.name, at: Date.now() };
      broadcast(io, room);
    });

    socket.on('hyb:rate', (p = {}) => {
      const room = hostRoom(); if (!room || room.phase !== 'play') return;
      if (!(p.grade in GRADES) || p.index !== room.i) return; // stale or double tap
      const c = card(room, room.i);
      if (!isBuzzer(room)) {
        const pl = first(room); if (!pl) return;
        room.log.push({ k: room.i, pid: pl.pid, name: pl.name, grade: p.grade });
        recordRating(room, pl, c, p.grade);
        advance(room);
        return broadcast(io, room);
      }
      // Buzzer mode: the arbiter rates whoever buzzed.
      if (!room.buzz || p.pid !== room.buzz.pid) return;
      const pl = byPid(room, room.buzz.pid);
      const name = pl?.name || room.buzz.name;
      room.log.push({ k: room.i, pid: room.buzz.pid, name, grade: p.grade });
      if (pl) recordRating(room, pl, c, p.grade);
      room.out.add(room.buzz.pid);
      room.buzz = null;
      const left = room.players.filter(x => !room.out.has(x.pid));
      if (p.grade === 'right' || !left.length) advance(room);
      else room.askedAt = Date.now(); // a fresh countdown for the steal
      broadcast(io, room);
    });

    // Buzzer mode: the arbiter reopens the current card for everyone (no rating given).
    socket.on('hyb:rebuzz', (p = {}) => {
      const room = hostRoom(); if (!room || room.phase !== 'play' || !isBuzzer(room)) return;
      if (p.index !== room.i) return;
      room.buzz = null; room.out = new Set(); room.askedAt = Date.now();
      room.reopened = (room.reopened || 0) + 1;
      broadcast(io, room);
    });

    // Buzzer mode: the arbiter moves on without a (further) rating.
    socket.on('hyb:next', (p = {}) => {
      const room = hostRoom(); if (!room || room.phase !== 'play' || !isBuzzer(room)) return;
      if (p.index !== room.i) return;
      advance(room);
      broadcast(io, room);
    });

    // The host reveals the next extra hint for the current card (either mode).
    socket.on('hyb:hint', (p = {}) => {
      const room = hostRoom(); if (!room || room.phase !== 'play' || p.index !== room.i) return;
      const max = hintsFor(card(room, room.i)).length;
      if ((room.hint || 0) >= max) return;
      room.hint = (room.hint || 0) + 1;
      room.hinted.add(room.i);
      broadcast(io, room);
    });

    // Anyone in the game flags a card they have seen (the current one or an
    // earlier one). One flag per person per card; a second one updates it.
    socket.on('hyb:flag', (p = {}, cb) => {
      const room = rooms.get(socket.data.hybCode);
      if (!room || room.phase === 'lobby') return ack(cb, { ok: false, error: 'No game to flag.' });
      const isHost = room.hostId === socket.id;
      const pl = isHost ? null : room.players.find(x => x.id === socket.id);
      if (!isHost && !pl) return ack(cb, { ok: false });
      const upTo = room.phase === 'done' ? room.done : room.i + 1;
      const k = room.order.slice(0, upTo).findIndex(ix => DECKS[room.deck].rows[ix].id === p.cardId);
      if (k < 0) return ack(cb, { ok: false, error: 'That card is not in this game.' });
      const reason = FLAG_REASONS[p.reason] ? p.reason : 'other';
      const note = clean(p.note, 400);
      const c = card(room, k);
      const who = isHost ? 'host' : `p${pl.pid}`;
      const name = isHost ? room.hostName : pl.name;
      const userId = isHost ? room.hostUserId : pl.userId;
      room.flags = room.flags || new Map();
      room.flags.set(`${who}:${c.id}`, { who, cardId: c.id, reason });
      const row = {
        deck: room.deck, step: room.step, source: room.source, card_id: c.id, topic: c.topic, question: c.q, answer: c.a,
        reason, note: note || null, role: isHost ? (isBuzzer(room) ? 'arbiter' : 'asker') : 'answerer',
        user_id: userId && UUID_RE.test(String(userId)) ? userId : null, user_name: name, room_code: room.code,
      };
      recentFlags.unshift({ ...row, id: `mem-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, created_at: new Date().toISOString(), resolved: false });
      if (recentFlags.length > 500) recentFlags.length = 500;
      if (ctx.db) {
        Promise.resolve(ctx.db.from('hy_blitz_flags').insert(row)).then(({ error } = {}) => {
          if (error) warnOnce('flags', `[hy-blitz] flag not saved (run hy-blitz-flags-migration.sql?): ${error.message}`);
        }).catch(e => warnOnce('flags', `[hy-blitz] flag save failed: ${e.message}`));
      }
      ack(cb, { ok: true });
      // Only the flagger's view changes; the others are not told.
      socket.emit('hyb:state', view(room, isHost, pl));
    });

    socket.on('hyb:end', () => {
      const room = hostRoom(); if (!room || room.phase !== 'play') return;
      room.done = room.i + (room.log.some(e => e.k === room.i) ? 1 : 0);
      if (room.done > room.i) markDealt(room, room.i);
      room.phase = 'done';
      saveGame(room);
      broadcast(io, room);
    });

    socket.on('hyb:again', () => {
      const room = hostRoom(); if (!room) return;
      room.phase = 'lobby'; room.order = []; room.i = 0; room.done = 0; room.log = []; room.buzz = null; room.out = new Set();
      room.mode = 'classic'; room.hint = 0;
      broadcast(io, room);
    });

    socket.on('hyb:leave', () => leave(io, socket));
    socket.on('disconnect', () => leave(io, socket));
  });
}

/** Host leaving closes the lobby; an answerer leaving frees their seat. */
function leave(io, socket) {
  const code = socket.data.hybCode;
  delete socket.data.hybCode;
  const room = code && rooms.get(code);
  if (!room) return;
  if (room.hostId === socket.id) {
    if (room.phase === 'play') saveGame(room);
    rooms.delete(code);
    for (const pl of room.players) io.to(pl.id).emit('hyb:closed', { reason: `${room.hostName} closed the lobby.` });
    return;
  }
  const pl = room.players.find(p => p.id === socket.id);
  if (!pl) return;
  room.players = room.players.filter(p => p !== pl);
  if (room.phase === 'play') {
    if (!room.players.length) {
      // Nobody left to answer: save what was played and go back to the lobby.
      saveGame(room);
      room.phase = 'lobby'; room.order = []; room.i = 0; room.done = 0; room.log = []; room.buzz = null; room.out = new Set(); room.mode = 'classic';
    } else if (isBuzzer(room)) {
      if (room.buzz?.pid === pl.pid) room.buzz = null;
      room.out.delete(pl.pid);
      if (room.players.every(x => room.out.has(x.pid))) advance(room);
    }
  }
  if (room.players.length !== 1) room.settings.pool = 'all';
  broadcast(io, room);
}

module.exports = { attach, catalog, DECKS, view, rooms, summarize, hintsFor, FLAG_REASONS, MAX_PLAYERS };
