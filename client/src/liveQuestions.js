import { useEffect, useRef, useState } from 'react';
import { getToken, authFetch } from './auth';
import { SERVER_URL } from './serverUrl';

// The live "questions today" counter friends can see (Friends page + the home
// page's Friends panel). Every answered question calls noteAnswered(); answers
// are batched a moment and sent to /api/live/answered, which keeps the count
// for the player's own local day. Whether friends SEE it is the player's
// choice (setLiveShare) — counting always happens, so the number is right the
// moment they switch sharing on. Guests send nothing.
//
// Wired into useStudySession().count (the qbanks and FA modes) and SoloGame
// (Solo, Training Grounds, Journey, Medworld). Multiplayer matches are counted
// on the server when they end.

const FLUSH_MS = 1500;
let pending = 0;
let timer = null;

/**
 * Question LENGTH, so friends can see what kind of work a count is:
 *   quick  — one-line rapid recall (Inner Circle Rapid Recall, Medworld
 *            Rapid, MedRx Rapid, the HY Fun Rapid banks),
 *   medium — short vignettes (Medworld Concise, Inner Circle Clinical
 *            Application, the HY Diseases / Pathology / Pharmacology qbanks,
 *            Amboss 200 Concepts Concise, Past USMLE, CMS Concise),
 *   long   — full vignettes (Medworld Original, Inner Circle Challenge,
 *            Amboss 200 Concepts, CMS Forms, NBME Forms).
 * Anything else counts toward the total only.
 */
export const QUESTION_LENGTHS = ['quick', 'medium', 'long'];
const LENGTH_OF_MODE = {
  inner_circle: 'quick', mw_rapid: 'quick', medrx_rapid: 'quick', divine_intervention: 'quick',
  hy_diseases_rapid: 'quick', hy_pathology_rapid: 'quick', hy_pharmacology_rapid: 'quick',
  cms_concise: 'medium', cms_forms: 'long', nbme: 'long',
  uw_concise: 'medium', inner_circle_ca: 'medium',
  hy_diseases: 'medium', hy_pathology: 'medium', hy_pharmacology: 'medium',
  amboss_200_concise: 'medium', past_usmle: 'medium',
  medworld: 'long', inner_circle_ch: 'long', fa_algorithms: 'long', amboss_200_concepts_practice: 'long',
};
/** Modes whose cards are not questions (buzzword drills): they never reach
 *  the Study Tracker's question counts. */
const NOT_QUESTIONS = new Set(['hy_words']);
export const countsAsQuestion = (mode) => !NOT_QUESTIONS.has(mode);
/** 'quick' | 'medium' | 'long' | null for a study mode id. */
export const questionLength = (mode) => LENGTH_OF_MODE[mode] || null;
let pendingKinds = { quick: 0, medium: 0, long: 0 };

function flush(keepalive = false) {
  clearTimeout(timer);
  timer = null;
  const token = getToken();
  const kindsLeft = pendingKinds;
  pendingKinds = { quick: 0, medium: 0, long: 0 };
  if (!pending || !token) { pending = 0; return; }
  while (pending > 0) {
    const n = Math.min(pending, 50);
    pending -= n;
    // Hand out this batch's share of each length (never more than n in all).
    let room = n;
    const kinds = {};
    for (const k of QUESTION_LENGTHS) {
      const take = Math.min(kindsLeft[k], room);
      if (take > 0) { kinds[k] = take; kindsLeft[k] -= take; room -= take; }
    }
    fetch(`${SERVER_URL}/api/live/answered`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ n, kinds, date: new Date().toLocaleDateString('en-CA'), tz: new Date().getTimezoneOffset() }),
      ...(keepalive ? { keepalive: true } : {}),
    }).catch(() => {});
  }
}

if (typeof window !== 'undefined') window.addEventListener('pagehide', () => flush(true));

/** Fired on window for each noteAnswered() (detail = { n, kind }): the Study Tracker box ticks at once. */
export const ANSWERED_EVENT = 'mv-answered';

/** One (or more) questions answered just now; `kind` = 'quick' | 'medium' | 'long' when known. */
export function noteAnswered(n = 1, kind = null) {
  if (!getToken()) return;
  pending += n;
  if (QUESTION_LENGTHS.includes(kind)) pendingKinds[kind] += n;
  try { window.dispatchEvent(new CustomEvent(ANSWERED_EVENT, { detail: { n, kind } })); } catch { /* old browser */ }
  if (!timer) timer = setTimeout(() => flush(), FLUSH_MS);
}

export async function getLiveMe() {
  const res = await authFetch('/api/live/me');
  if (!res.ok) throw new Error('live/me failed');
  return res.json();
}

export async function setLiveShare(share) {
  const res = await authFetch('/api/live/share', { method: 'PUT', body: JSON.stringify({ share }) });
  if (!res.ok) throw new Error('live/share failed');
  return res.json();
}

/**
 * Friends' live counts, polled while mounted.
 * → { loading, available, share, me, meKinds, friends: { [userId]: { today, kinds, lastAnswerAt } }, refresh }
 */
export function useFriendsLive(pollMs = 10000, enabled = true) {
  const [state, setState] = useState({ loading: true, ready: false, available: true, share: false, me: 0, friends: {} });
  const alive = useRef(true);
  const sequence = useRef(0);
  const load = useRef(async () => {});
  load.current = async () => {
    const request = ++sequence.current;
    const token = getToken();
    if (!token) { setState({ loading: false, ready: false, share: false, me: 0, friends: {} }); return; }
    try {
      const res = await authFetch('/api/live/friends');
      const data = await res.json();
      if (!alive.current || request !== sequence.current || token !== getToken()) return;
      if (res.ok) {
        // Answers still in the local batch are not in the server snapshot yet.
        const meKinds = data.meKinds && { ...data.meKinds };
        if (meKinds) for (const kind of QUESTION_LENGTHS) meKinds[kind] = (meKinds[kind] || 0) + pendingKinds[kind];
        setState({
          loading: false, ready: data.available !== false && Number.isFinite(data.me),
          available: data.available !== false, share: Boolean(data.share),
          me: (data.me || 0) + pending, meKinds, friends: data.share ? data.friends || {} : {},
        });
      }
      // A server without these endpoints yet reads as "not available".
      else setState(s => ({ ...s, loading: false, available: res.status === 404 ? false : s.available }));
    } catch {
      if (alive.current && request === sequence.current) setState(s => ({ ...s, loading: false }));
    }
  };
  useEffect(() => {
    alive.current = true;
    if (!enabled) {
      alive.current = false;
      setState(s => s.ready ? { ...s, ready: false, loading: true, friends: {} } : s);
      return;
    }
    const answered = ({ detail }) => setState(prev => {
      if (!prev.ready) return prev;
      const n = (typeof detail === 'object' ? detail?.n : detail) || 1;
      const kind = detail?.kind;
      const meKinds = prev.meKinds && QUESTION_LENGTHS.includes(kind)
        ? { ...prev.meKinds, [kind]: (prev.meKinds[kind] || 0) + n } : prev.meKinds;
      return { ...prev, me: prev.me + n, meKinds };
    });
    const refresh = () => { if (!document.hidden) load.current(); };
    load.current();
    window.addEventListener(ANSWERED_EVENT, answered);
    document.addEventListener('visibilitychange', refresh);
    const t = setInterval(refresh, pollMs);
    return () => {
      alive.current = false;
      clearInterval(t);
      window.removeEventListener(ANSWERED_EVENT, answered);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, [pollMs, enabled]);
  return { ...state, refresh: () => load.current() };
}

/** Unread message counts per friend id, polled while mounted. */
export function useUnreadMessages(pollMs = 20000) {
  const [counts, setCounts] = useState({});
  const load = useRef(async () => {});
  load.current = async () => {
    if (!getToken()) return;
    try {
      const res = await authFetch('/api/messages/unread');
      const data = await res.json();
      if (res.ok) setCounts(data.counts || {});
    } catch { /* keep last */ }
  };
  useEffect(() => {
    load.current();
    const t = setInterval(() => { if (!document.hidden) load.current(); }, pollMs);
    return () => clearInterval(t);
  }, [pollMs]);
  return { counts, refresh: () => load.current(), clear: (id) => setCounts(c => { const n = { ...c }; delete n[id]; return n; }) };
}
