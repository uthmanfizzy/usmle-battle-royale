import { useSyncExternalStore } from 'react';
import { authFetch } from './auth';

// ── Sharing a question with a friend (server/social/questionShares.js) ──────

const LETTER = /^[A-J]$/i;
const stripLetter = (s) => String(s).replace(/^\s*\(?[A-J][.)]\s+/, '').trim();
const text = (v) => {
  if (v == null) return '';
  if (typeof v === 'string' || typeof v === 'number') return String(v);
  return String(v.text ?? v.t ?? v.label ?? v.option ?? v.answer ?? v.body ?? '');
};
// Site markup: {{shown||note}} clues and **bold**.
const unmark = (s) => s.replace(/\{\{([^|}]*)\|\|[^}]*\}\}/g, '$1').replace(/\*\*/g, '');
const plain = (html) => {
  const s = unmark(Array.isArray(html) ? html.join('\n') : String(html ?? ''));
  if (!/[<&]/.test(s)) return s.trim();
  try { return (new DOMParser().parseFromString(`<div>${s.replace(/<br\s*\/?>/gi, '\n')}</div>`, 'text/html').body.textContent || '').trim(); } catch { return s; }
};

/**
 * The many question shapes across the site → { stem, choices, correct,
 * explanation, image, source }, or null when it can't be shared (no stem,
 * fewer than two choices, or no knowable right answer).
 */
export function toShareable(q, source = '') {
  if (!q || typeof q !== 'object') return null;
  const stem = [plain(q.question ?? q.stem ?? q.prompt ?? q.vignette ?? q.q ?? ''), q.ask ? plain(q.ask) : ''].filter(Boolean).join('\n\n');
  const raw = q.options ?? q.choices ?? q.opts ?? q.answers ?? q.o;
  if (!stem || !Array.isArray(raw) || raw.length < 2) return null;
  const choices = raw.map(o => stripLetter(plain(text(o))));
  if (choices.some(c => !c)) return null;
  let correct = -1;
  const key = q.correct ?? q.correctIndex ?? q.answer ?? q.correct_answer ?? q.a;
  if (Number.isInteger(key)) correct = key;
  else if (typeof key === 'string' && LETTER.test(key.trim())) correct = key.trim().toUpperCase().charCodeAt(0) - 65;
  else if (typeof key === 'string') correct = choices.findIndex(c => c.toLowerCase() === stripLetter(plain(key)).toLowerCase());
  if (correct < 0) correct = raw.findIndex(o => o && typeof o === 'object' && (o.correct === true || o.isCorrect === true || o.ok === true));
  if (!(correct >= 0 && correct < choices.length)) return null;
  const why = q.explanation ?? q.explain ?? (typeof q.why === 'string' ? q.why : null);
  const image = q.image_url ?? q.image ?? q.img ?? null;
  return {
    stem, choices, correct,
    explanation: why ? plain(why) : null,
    image: typeof image === 'string' && image.startsWith('https://') ? image : null,
    source: source || null,
  };
}

export async function shareQuestion(to, question) {
  const res = await authFetch('/api/question-shares', { method: 'POST', body: JSON.stringify({ to, question }) });
  let j = {};
  try { j = await res.json(); } catch { /* not JSON */ }
  if (!res.ok) throw new Error(j.error || 'Could not share the question.');
  return j;
}

export async function respondToShare(id, body) {
  const res = await authFetch(`/api/question-shares/${encodeURIComponent(id)}/respond`, { method: 'POST', body: JSON.stringify(body) });
  try { return await res.json(); } catch { return {}; }
}

// ── Am I in a live online match? (App.jsx sets this) ─────────────────────────
// A shared question never interrupts a live match; it waits until it ends.
let inMatch = false;
const matchSubs = new Set();
export function setInOnlineMatch(v) {
  if (inMatch === Boolean(v)) return;
  inMatch = Boolean(v);
  matchSubs.forEach(fn => fn());
}
export function useInOnlineMatch() {
  return useSyncExternalStore(fn => { matchSubs.add(fn); return () => matchSubs.delete(fn); }, () => inMatch);
}

// ── Pause whatever is running while a shared question is open ───────────────
// Timed modes either read usePauseHold() (SoloGame folds it into its own
// pause) or listen for PAUSE_EVENT and open their own pause screen.
export const PAUSE_EVENT = 'mv-pause';
let holds = 0;
const pauseSubs = new Set();
export function holdPause() {
  holds += 1;
  pauseSubs.forEach(fn => fn());
  window.dispatchEvent(new Event(PAUSE_EVENT));
  let done = false;
  return () => {
    if (done) return;
    done = true;
    holds -= 1;
    pauseSubs.forEach(fn => fn());
  };
}
export function usePauseHold() {
  return useSyncExternalStore(fn => { pauseSubs.add(fn); return () => pauseSubs.delete(fn); }, () => holds > 0);
}
