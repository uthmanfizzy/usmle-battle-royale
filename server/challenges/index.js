'use strict';

/**
 * Personal Challenges — goals a player sets themselves over a stretch of days:
 * "finish all of Inner Circle in 30 days", "1,000 questions of any mode by
 * exam day", "40 hours of study this month", "study on 25 of the next 30 days".
 * A player can run several at once.
 *
 * Progress is never self-reported:
 *   kind 'cover'     distinct questions of a bank RATED in the window
 *                    (fa_question_ratings — Inner Circle, HY Fun Qbanks), out
 *                    of the bank's total. countPrior = also count questions
 *                    rated before the challenge began.
 *   kind 'questions' questions answered in a mode (activity_sessions)
 *   kind 'minutes'   minutes studied in a mode   (activity_sessions)
 *   kind 'days'      days with any study in a mode (activity_sessions)
 *
 * The list lives in personal_challenges (personal-challenges-migration.sql, a
 * manual Supabase run). Until that table exists the client keeps the list in
 * the browser and sends it with each progress request (POST .../progress).
 *
 * Challenge shape (cleanChallenges):
 *   { id, title, kind, scope, target, start: 'YYYY-MM-DD', end: 'YYYY-MM-DD',
 *     startTime: 'HH:MM' | '', countPrior, created }
 *   startTime: the player's local time on the start date when the challenge
 *   begins; work before it does not count ('' = start of the day).
 *   scope: for 'cover' a key of coverTargets() ('inner_circle',
 *   'inner_circle:cardio', 'hy_diseases' …); otherwise an
 *   activity_sessions.game_mode or '_all'.
 */

const innerCircle = require('../innercircle');
const hyFun = require('../hyfun');
const faHyq = require('../fahyq');
// Client-side Qbanks (MW Concise, HY Bigotry): their case ids, built by
// tools/challenge-banks/build.mjs.
let clientBanks = {};
try { ({ banks: clientBanks } = require('./banks.json')); }
catch (err) { console.warn('[challenges] banks.json unavailable —', err.message); }

const DAY_MS = 86400000;
const MAX = 20;

const isDate = (s) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s)
  && !Number.isNaN(Date.parse(`${s}T00:00:00Z`)) && new Date(`${s}T00:00:00Z`).toISOString().slice(0, 10) === s;
const isTime = (s) => typeof s === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(s);
const timeMin = (s) => (isTime(s) ? Number(s.slice(0, 2)) * 60 + Number(s.slice(3)) : 0);
const clampInt =(v, lo, hi) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : null;
};

// ── What a 'cover' challenge can cover ─────────────────────────────────────
let coverCache = null;
/** { key: { label, icon, mode, ids: Set, total, group } } */
function coverTargets() {
  if (coverCache) return coverCache;
  const out = {};
  const cat = innerCircle.catalog();
  const allIc = cat.systems.flatMap(s => s.ids);
  out.inner_circle = { label: 'Inner Circle — every system', icon: '⭕', mode: 'inner_circle', ids: new Set(allIc), group: 'Inner Circle' };
  for (const s of cat.systems) {
    out[`inner_circle:${s.id}`] = { label: `Inner Circle — ${s.name}`, icon: s.icon || '⭕', mode: 'inner_circle', ids: new Set(s.ids), group: 'Inner Circle' };
  }
  const HY = { hy_diseases: ['HY Diseases', '🩺'], hy_pathology: ['HY Pathology', '🔬'], hy_pharmacology: ['HY Pharmacology', '💊'] };
  for (const src of hyFun.SOURCES) {
    // Ratings are stored under the case id; the pool's ids are 'hyf_' + case id.
    const ids = hyFun.poolFor(src).map(q => String(q.id).replace(/^hyf_/, ''));
    if (ids.length) out[src] = { label: `${HY[src][0]} — whole Qbank`, icon: HY[src][1], mode: src, ids: new Set(ids), group: 'HY Fun Qbanks' };
  }
  // FA HY Qs: a bank per First Aid chapter (server code).
  const faAll = faHyq.CHAPTERS.flatMap(c => (faHyq.BANKS[c.id] || []).map(q => q.id));
  if (faAll.length) {
    out.fa_hy_qs = { label: 'FA HY Qs — every chapter', icon: '🎯', mode: 'fa_hy_qs', ids: new Set(faAll), group: 'First Aid' };
    for (const c of faHyq.CHAPTERS) {
      const ids = (faHyq.BANKS[c.id] || []).map(q => q.id);
      if (ids.length) out[`fa_hy_qs:${c.id}`] = { label: `FA HY Qs — ${c.name}`, icon: c.icon || '🎯', mode: 'fa_hy_qs', ids: new Set(ids), group: 'First Aid' };
    }
  }
  // MW Concise and HY Bigotry: whole bank, then each subject.
  for (const [mode, b] of Object.entries(clientBanks)) {
    const all = b.subjects.flatMap(x => x.ids);
    if (!all.length) continue;
    out[mode] = { label: `${b.label} — whole Qbank`, icon: b.icon, mode, ids: new Set(all), group: b.group };
    for (const x of b.subjects) {
      if (x.ids.length) out[`${mode}:${x.id}`] = { label: `${b.label} — ${x.name}`, icon: x.icon || b.icon, mode, ids: new Set(x.ids), group: b.group };
    }
  }
  for (const v of Object.values(out)) v.total = v.ids.size;
  coverCache = out;
  return out;
}

// Banks that live in the database (FA Images, Amboss 200 Concepts): read
// through the loader index.js hands to mount(), kept for 10 minutes.
let dbLoader = null;
let dbCache = { at: 0, targets: {} };
let dbPending = null;
async function dbTargets() {
  if (!dbLoader) return {};
  if (Date.now() - dbCache.at < 10 * 60000) return dbCache.targets;
  if (!dbPending) {
    dbPending = dbLoader().then(list => {
      const targets = {};
      for (const t of list || []) {
        const ids = new Set((t.ids || []).map(String));
        if (ids.size) targets[t.key] = { label: t.label, icon: t.icon, mode: t.mode, ids, total: ids.size, group: t.group };
      }
      dbCache = { at: Date.now(), targets };
      return targets;
    }).catch(err => {
      console.warn('[challenges] database banks unavailable —', err.message);
      return dbCache.targets;
    }).finally(() => { dbPending = null; });
  }
  return dbPending;
}

const DB_SCOPE = /^(?:fa_images|amboss_200)(?::[a-z0-9_]{1,40})?$/;

/** Every bank a 'cover' challenge can name. */
async function allTargets() {
  return { ...coverTargets(), ...(await dbTargets()) };
}

const publicTargets = (covers) => Object.entries(covers)
  .map(([key, v]) => ({ key, label: v.label, icon: v.icon, total: v.total, group: v.group }));

function cleanChallenges(raw, covers = coverTargets()) {
  return (Array.isArray(raw) ? raw : []).slice(0, MAX).map(c => {
    if (!c || typeof c !== 'object') return null;
    const kind = ['cover', 'questions', 'minutes', 'days'].includes(c.kind) ? c.kind : null;
    const scope = String(c.scope || '');
    if (!kind || !isDate(c.start) || !isDate(c.end) || c.end < c.start) return null;
    // A database bank (FA Images, Amboss 200) may be unreadable for a moment:
    // keep such a challenge, with the size it was saved with, rather than drop it.
    const dbScope = kind === 'cover' && !covers[scope] && DB_SCOPE.test(scope);
    if (kind === 'cover' ? !covers[scope] && !dbScope : !/^[a-z0-9_]{1,60}$/.test(scope)) return null;
    const span = Math.round((Date.parse(c.end) - Date.parse(c.start)) / DAY_MS) + 1;
    if (span > 730) return null;
    const target = kind === 'cover' ? (dbScope ? clampInt(c.target, 1, 100000) : covers[scope].total)
      : clampInt(c.target, 1, kind === 'days' ? span : kind === 'minutes' ? 200000 : 100000);
    if (!target) return null;
    return {
      id: String(c.id || '').replace(/[^\w-]/g, '').slice(0, 40) || Math.random().toString(36).slice(2, 10),
      title: String(c.title || '').trim().slice(0, 80),
      kind, scope, target,
      start: c.start, end: c.end,
      startTime: isTime(c.startTime) ? c.startTime : '',
      countPrior: kind === 'cover' && !!c.countPrior,
      created: typeof c.created === 'string' && !Number.isNaN(Date.parse(c.created)) ? new Date(c.created).toISOString() : new Date().toISOString(),
    };
  }).filter(Boolean);
}

// ── Progress ───────────────────────────────────────────────────────────────
async function readSessions(supabase, userId, fromIso, toIso) {
  const all = [];
  for (let from = 0; from < 20000; from += 1000) {
    const q = (cols) => supabase.from('activity_sessions').select(cols)
      .eq('user_id', userId).gte('ended_at', fromIso).lt('ended_at', toIso)
      .order('ended_at', { ascending: true }).range(from, from + 999);
    let { data, error } = await q('game_mode, duration_seconds, questions_answered, ended_at');
    if (error && /questions_answered/i.test(`${error.message} ${error.details || ''}`)) {
      ({ data, error } = await q('game_mode, duration_seconds, ended_at'));
    }
    if (error) throw error;
    all.push(...(data || []));
    if (!data || data.length < 1000) break;
  }
  return all;
}

async function readRatings(supabase, userId, mode) {
  const all = [];
  for (let from = 0; from < 20000; from += 1000) {
    const { data, error } = await supabase.from('fa_question_ratings')
      .select('question_id, updated_at').eq('user_id', userId).eq('mode', mode)
      .order('question_id', { ascending: true }).range(from, from + 999);
    if (error) throw error;
    all.push(...(data || []));
    if (!data || data.length < 1000) break;
  }
  return all;
}

/**
 * { [id]: { done, today, daily: [per-day amounts from start to today/end] } }
 * tz = getTimezoneOffset() of the player, so days are their local days.
 */
async function progressFor(supabase, userId, challenges, tz, covers = coverTargets()) {
  const out = {};
  if (!supabase || !challenges.length) return out;
  const startMs = (d) => Date.parse(`${d}T00:00:00Z`) + tz * 60000;
  const now = Date.now();
  const dayOf = (t, start) => Math.floor((t - startMs(start)) / DAY_MS);
  // The moment the challenge begins: its start date plus its start time.
  const beginMs = (c) => startMs(c.start) + timeMin(c.startTime) * 60000;

  const sessionChs = challenges.filter(c => c.kind !== 'cover');
  const coverChs = challenges.filter(c => c.kind === 'cover');

  if (sessionChs.length) {
    const from = Math.min(...sessionChs.map(c => startMs(c.start)));
    const to = Math.min(now + DAY_MS, Math.max(...sessionChs.map(c => startMs(c.end) + DAY_MS)));
    let rows = [];
    try { rows = await readSessions(supabase, userId, new Date(from).toISOString(), new Date(to).toISOString()); }
    catch (err) { console.warn('[challenges] sessions read failed —', err.message); }
    for (const c of sessionChs) {
      const span = dayOf(startMs(c.end), c.start) + 1;
      const daily = Array(span).fill(0);
      for (const r of rows) {
        if (c.scope !== '_all' && r.game_mode !== c.scope) continue;
        const t = Date.parse(r.ended_at);
        if (t < beginMs(c)) continue;
        const d = dayOf(t, c.start);
        if (d < 0 || d >= span) continue;
        if (c.kind === 'questions') daily[d] += Number(r.questions_answered) || 0;
        else if (c.kind === 'minutes') daily[d] += (Number(r.duration_seconds) || 0) / 60;
        else if ((Number(r.duration_seconds) || 0) > 0 || (Number(r.questions_answered) || 0) > 0) daily[d] = 1;
      }
      out[c.id] = summarise(daily, c, startMs, now);
    }
  }

  const byMode = new Map();
  for (const c of coverChs) {
    if (!covers[c.scope]) continue;
    const mode = covers[c.scope].mode;
    if (!byMode.has(mode)) {
      byMode.set(mode, readRatings(supabase, userId, mode).catch(err => {
        console.warn('[challenges] ratings read failed —', err.message);
        return [];
      }));
    }
  }
  for (const c of coverChs) {
    const t = covers[c.scope];
    if (!t) continue; // a database bank that could not be read just now
    const rows = await byMode.get(t.mode);
    const span = dayOf(startMs(c.end), c.start) + 1;
    const daily = Array(span).fill(0);
    let prior = 0;
    for (const r of rows) {
      if (!t.ids.has(String(r.question_id))) continue;
      const at = Date.parse(r.updated_at);
      const d = dayOf(at, c.start);
      if (at < beginMs(c)) { if (c.countPrior) prior += 1; }
      else if (d < span) daily[d] += 1;
    }
    out[c.id] = summarise(daily, c, startMs, now, prior);
  }
  return out;
}

function summarise(daily, c, startMs, now, prior = 0) {
  const todayIdx = Math.floor((now - startMs(c.start)) / DAY_MS);
  const round = (v) => Math.round(v * 10) / 10;
  const done = prior + daily.reduce((a, b) => a + b, 0);
  return {
    done: round(done),
    prior,
    today: todayIdx >= 0 && todayIdx < daily.length ? round(daily[todayIdx]) : 0,
    // Only the days so far; the client draws them.
    daily: daily.slice(0, Math.max(0, Math.min(daily.length, todayIdx + 1))).map(round),
  };
}

function mount(app, { supabase, requireAuth, rateLimit, isMissingTable, loadDbTargets }) {
  if (loadDbTargets) dbLoader = loadDbTargets;
  const tzOf = (v) => clampInt(v, -840, 840) ?? 0;

  async function readStored(userId, covers) {
    const { data, error } = await supabase.from('personal_challenges').select('challenges')
      .eq('user_id', userId).maybeSingle();
    if (error) {
      if (isMissingTable(error, 'personal_challenges')) return { missingTable: true, challenges: null };
      throw error;
    }
    return { challenges: data ? cleanChallenges(data.challenges, covers) : null };
  }

  app.get('/api/challenges/targets', rateLimit(60, 60000), async (req, res) => res.json({ targets: publicTargets(await allTargets()) }));

  // The stored list and its progress.
  app.get('/api/challenges', requireAuth, rateLimit(60, 60000), async (req, res) => {
    const covers = await allTargets();
    const out = { challenges: null, stored: false, missingTable: false, progress: {}, targets: publicTargets(covers) };
    if (!supabase) return res.json(out);
    try {
      const s = await readStored(req.userId, covers);
      out.missingTable = !!s.missingTable;
      if (s.challenges) { out.challenges = s.challenges; out.stored = true; }
    } catch (err) {
      console.warn('[challenges] read failed —', err.message);
    }
    out.progress = await progressFor(supabase, req.userId, out.challenges || [], tzOf(req.query.tz), covers);
    res.json(out);
  });

  // Progress for a list the client holds (browser-only until the table exists).
  app.post('/api/challenges/progress', requireAuth, rateLimit(60, 60000), async (req, res) => {
    const covers = await allTargets();
    const list = cleanChallenges(req.body?.challenges, covers);
    res.json({ progress: await progressFor(supabase, req.userId, list, tzOf(req.body?.tz), covers) });
  });

  app.put('/api/challenges', requireAuth, rateLimit(60, 60000), async (req, res) => {
    const challenges = cleanChallenges(req.body?.challenges, await allTargets());
    if (!supabase) return res.json({ ok: false });
    try {
      const { error } = await supabase.from('personal_challenges').upsert(
        { user_id: req.userId, challenges, updated_at: new Date().toISOString() },
        { onConflict: 'user_id' });
      if (error) {
        if (isMissingTable(error, 'personal_challenges')) return res.json({ ok: false, missingTable: true });
        console.error('[challenges] save failed —', error.message);
        return res.json({ ok: false });
      }
      res.json({ ok: true, challenges });
    } catch (err) {
      console.error('[challenges] save threw —', err.message);
      res.json({ ok: false });
    }
  });
}

module.exports = { mount, cleanChallenges, coverTargets, allTargets, progressFor };
