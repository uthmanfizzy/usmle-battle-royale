import { useCallback, useEffect, useRef, useState } from 'react';
import { authFetch, getCachedUser, getToken } from '../auth';
import { ymd } from '../planner/plan';

/**
 * Personal Challenges: the player's own multi-day goals, and how far along
 * each is. Progress comes from the server (ratings for "finish a bank",
 * activity_sessions for the rest), so nothing here is self-reported.
 *
 * Until the personal_challenges table exists the list is kept in this
 * browser, and its progress is asked for with POST /api/challenges/progress.
 */

export const KINDS = [
  { id: 'cover', label: 'Finish a question bank', icon: '🏁', unit: 'questions', hint: 'Every question in the bank, done (rated) by the deadline.' },
  { id: 'questions', label: 'Answer N questions', icon: '❓', unit: 'questions', hint: 'Questions answered in a mode, or in any mode.' },
  { id: 'minutes', label: 'Study for N hours', icon: '⏱️', unit: 'hours', hint: 'Active study time in a mode, or in any mode.' },
  { id: 'days', label: 'Study on N days', icon: '📅', unit: 'days', hint: 'Days you study at all — a consistency goal.' },
];
export const kindInfo = (id) => KINDS.find(k => k.id === id) || KINDS[0];

const DAY_MS = 86400000;
export const parseDay = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
export const addDays = (s, n) => { const d = parseDay(s); d.setDate(d.getDate() + n); return ymd(d); };
export const daysBetween = (a, b) => Math.round((parseDay(b) - parseDay(a)) / DAY_MS);
export const today = () => ymd(new Date());
export const newId = () => Math.random().toString(36).slice(2, 10);
export const isTime = (s) => typeof s === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(s);
/** When the challenge begins: its start date at its start time (local). */
export const startMoment = (c) => {
  const d = parseDay(c.start);
  if (isTime(c.startTime)) d.setHours(Number(c.startTime.slice(0, 2)), Number(c.startTime.slice(3)));
  return d;
};
/** "13:00" in the player's own clock style (1:00 PM where that's usual). */
export const fmtTime = (s) => {
  if (!isTime(s)) return '';
  const d = new Date(2000, 0, 1, Number(s.slice(0, 2)), Number(s.slice(3)));
  return d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' });
};

/**
 * Everything the page shows about one challenge.
 * p = { done, today, daily } from the server (or undefined while loading).
 * Amounts are in the challenge's own unit; minutes are shown as hours.
 */
export function challengeStatus(c, p) {
  const now = today();
  const span = daysBetween(c.start, c.end) + 1;
  // A start time (e.g. 13:00) keeps it "starting soon" until then on the start day.
  const begun = Date.now() >= startMoment(c).getTime();
  const dayNo = begun ? Math.min(span, Math.max(0, daysBetween(c.start, now) + 1)) : 0; // 1-based; 0 = not begun
  const daysLeft = now > c.end ? 0 : !begun ? span : daysBetween(now, c.end) + 1;
  const done = p ? p.done : 0;
  const left = Math.max(0, c.target - done);
  const pct = Math.min(100, (done / c.target) * 100);
  // What should be done by the end of yesterday, at an even pace.
  const expected = c.target * Math.max(0, dayNo - 1) / span;
  const doneToday = p ? p.today : 0;
  // Today's share: what's left at the start of today, spread over the days left.
  const leftAtDayStart = Math.max(0, c.target - (done - doneToday));
  const perDay = daysLeft ? leftAtDayStart / daysLeft : left;

  let status;
  if (done >= c.target) status = 'done';
  else if (!begun) status = 'upcoming';
  else if (now > c.end) status = 'missed';
  else if (c.kind === 'days') {
    // Can still be done only if enough days remain.
    status = left > daysLeft ? 'missed' : done + 0.001 >= expected ? 'on-track' : 'behind';
  } else status = done + 0.001 >= expected ? 'on-track' : 'behind';

  return {
    span, dayNo, daysLeft, done, left, pct, expected, perDay, doneToday,
    todayMet: c.kind === 'days' ? doneToday >= 1 : doneToday >= perDay - 0.001,
    expectedPct: Math.min(100, (expected / c.target) * 100),
    status,
  };
}

export const STATUS_LABEL = { done: 'Complete', 'on-track': 'On track', behind: 'Behind', missed: 'Missed', upcoming: 'Starts soon' };

/** An amount in the challenge's unit, for people. */
export function fmtAmount(c, v, { short = false } = {}) {
  if (c.kind === 'minutes') {
    const m = Math.max(0, Math.round(v));
    if (m < 60) return `${m}m`;
    const h = Math.floor(m / 60), r = m % 60;
    return r ? `${h}h ${r}m` : `${h}h`;
  }
  const n = Math.max(0, Math.ceil(v - 0.001)).toLocaleString();
  if (short) return n;
  if (c.kind === 'days') return `${n} day${n === '1' ? '' : 's'}`;
  return `${n} question${n === '1' ? '' : 's'}`;
}

// ── Loading and saving ────────────────────────────────────────────────────
const localKey = () => `mv_challenges_${getCachedUser()?.id || 'me'}`;
function readLocal() {
  try { const s = localStorage.getItem(localKey()); const v = s ? JSON.parse(s) : null; return Array.isArray(v) ? v : null; } catch { return null; }
}
function writeLocal(list) {
  try { localStorage.setItem(localKey(), JSON.stringify(list)); } catch { /* memory only */ }
}

export function useChallenges() {
  const [state, setState] = useState(() => ({
    loading: !!getToken(), list: readLocal() || [], progress: {}, targets: [], localOnly: false,
    error: getToken() ? '' : 'signin',
  }));
  const timer = useRef(0);
  const pending = useRef(null);
  const tz = new Date().getTimezoneOffset();

  const progressOf = useCallback(async (list) => {
    try {
      const r = await authFetch('/api/challenges/progress', { method: 'POST', body: JSON.stringify({ challenges: list, tz }) });
      const d = await r.json();
      setState(s => ({ ...s, progress: d.progress || {} }));
    } catch { /* progress stays as it was */ }
  }, [tz]);

  const load = useCallback(async () => {
    if (!getToken()) return;
    try {
      const r = await authFetch(`/api/challenges?tz=${tz}`);
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const d = await r.json();
      const local = readLocal();
      // The server's list wins once it has one; until the table exists the
      // browser's copy is the list, and its progress is asked for separately.
      const list = pending.current || (d.stored ? d.challenges : local) || [];
      setState(s => ({ ...s, loading: false, list, progress: d.progress || {}, targets: d.targets || [], localOnly: !!d.missingTable, error: '' }));
      if (d.stored) writeLocal(d.challenges);
      if (!d.stored && list.length) progressOf(list);
      // First save after the table appears: move the browser's list up.
      if (!d.stored && !d.missingTable && local?.length) {
        authFetch('/api/challenges', { method: 'PUT', body: JSON.stringify({ challenges: local }) }).catch(() => {});
      }
    } catch {
      setState(s => ({ ...s, loading: false, error: 'offline' }));
    }
  }, [tz, progressOf]);

  useEffect(() => { load(); }, [load]);

  const flush = useCallback(async () => {
    clearTimeout(timer.current);
    const list = pending.current;
    if (!list) return;
    pending.current = null;
    try {
      const r = await authFetch('/api/challenges', { method: 'PUT', body: JSON.stringify({ challenges: list }) });
      const d = await r.json();
      if (d.missingTable) setState(s => ({ ...s, localOnly: true }));
    } catch { /* kept in this browser */ }
  }, []);

  useEffect(() => () => { flush(); }, [flush]);

  const save = useCallback((list, { refresh = false } = {}) => {
    writeLocal(list);
    setState(s => ({ ...s, list }));
    pending.current = list;
    clearTimeout(timer.current);
    timer.current = setTimeout(flush, 400);
    if (refresh) progressOf(list);
  }, [flush, progressOf]);

  return { ...state, save, reload: load };
}
