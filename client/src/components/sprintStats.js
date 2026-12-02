/**
 * System Sprint's personal stats, kept in this browser (per username) and
 * shown on the System Sprint home page. Recorded once per finished match from
 * the game_over payload: the player's place, correct answers, best streak and
 * how they did on every topic that came up.
 */

const KEY = 'ssp_stats_v1';
const keyFor = (username) => `${KEY}:${String(username || 'guest').toLowerCase()}`;

export const EMPTY_STATS = {
  matches: 0, wins: 0, multiplayer: 0, correct: 0, seen: 0, bestStreak: 0,
  best: null,          // { correct, total, pct, at }
  topics: {},          // topic -> { r, n }
  recent: [],          // newest first: { at, correct, total, place, players, exam, system }
};

export function loadSprintStats(username) {
  try {
    const raw = localStorage.getItem(keyFor(username));
    if (!raw) return { ...EMPTY_STATS, topics: {}, recent: [] };
    const s = JSON.parse(raw);
    return { ...EMPTY_STATS, ...s, topics: s.topics || {}, recent: Array.isArray(s.recent) ? s.recent : [] };
  } catch {
    return { ...EMPTY_STATS, topics: {}, recent: [] };
  }
}

/** Add one finished match. Returns the new stats (or null if nothing to add). */
export function recordSprint(username, result, myId) {
  const rows = result?.players || [];
  const me = rows.find(r => r.id === myId) || rows.find(r => r.username === username);
  const total = result?.total || 0;
  if (!me || !total) return null;
  const s = loadSprintStats(username);
  const humans = rows.filter(r => !r.isBot).length;
  s.matches += 1;
  if (rows.length > 1) {
    s.multiplayer += 1;
    if (me.place === 1) s.wins += 1;
  }
  s.correct += me.correct || 0;
  s.seen += total;
  s.bestStreak = Math.max(s.bestStreak || 0, me.bestStreak || 0);
  const pct = Math.round(((me.correct || 0) / total) * 100);
  // A best run needs at least 10 questions, so a 3-question sprint can't own it.
  if (total >= 10 && (!s.best || pct > s.best.pct || (pct === s.best.pct && me.correct > s.best.correct))) {
    s.best = { correct: me.correct, total, pct, at: Date.now() };
  }
  for (const h of result.history || []) {
    const pick = h.picks ? h.picks[me.id] : undefined;
    const t = s.topics[h.topic] || { r: 0, n: 0 };
    t.n += 1;
    if (pick != null && pick === h.correctIndex) t.r += 1;
    s.topics[h.topic] = t;
  }
  s.recent = [{
    at: Date.now(), correct: me.correct || 0, total, place: me.place, players: rows.length, humans,
    exam: result.exam || 'all', system: result.system?.name || 'Psychiatry',
  }, ...s.recent].slice(0, 8);
  try { localStorage.setItem(keyFor(username), JSON.stringify(s)); } catch { /* storage full or blocked */ }
  return s;
}

// ── Questions done, for "skip questions done today / since a date" ─────────
// { questionId: lastShownMs } per username, in this browser. A question counts
// as done once it has been shown in a match. Sent to the server (ss_seen)
// whenever the player is in a Psychosis lobby; the host's setting decides
// whether it is used.
const SEEN_KEY = 'ssp_seen_v1';
const seenKeyFor = (username) => `${SEEN_KEY}:${String(username || 'guest').toLowerCase()}`;
const SEEN_KEEP_MS = 400 * 24 * 60 * 60 * 1000;

export function loadSeen(username) {
  try {
    const raw = JSON.parse(localStorage.getItem(seenKeyFor(username)) || '{}');
    return raw && typeof raw === 'object' ? raw : {};
  } catch {
    return {};
  }
}

export function markSeen(username, id) {
  if (!id) return;
  const seen = loadSeen(username);
  seen[id] = Date.now();
  const cutoff = Date.now() - SEEN_KEEP_MS;
  for (const k of Object.keys(seen)) if (!(seen[k] >= cutoff)) delete seen[k];
  try { localStorage.setItem(seenKeyFor(username), JSON.stringify(seen)); } catch { /* storage full or blocked */ }
}

/** How many questions this browser has done since `fromMs`. */
export function seenSince(username, fromMs) {
  const seen = loadSeen(username);
  return Object.values(seen).filter(ts => ts >= fromMs).length;
}

/** Local midnight today, or of a 'YYYY-MM-DD' date, as a timestamp. */
export function startOfDay(dateStr) {
  if (dateStr && /^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    const [y, m, d] = dateStr.split('-').map(Number);
    return new Date(y, m - 1, d).getTime();
  }
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

export function todayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
