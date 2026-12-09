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

function flush(keepalive = false) {
  clearTimeout(timer);
  timer = null;
  const token = getToken();
  if (!pending || !token) { pending = 0; return; }
  while (pending > 0) {
    const n = Math.min(pending, 50);
    pending -= n;
    fetch(`${SERVER_URL}/api/live/answered`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ n, date: new Date().toLocaleDateString('en-CA'), tz: new Date().getTimezoneOffset() }),
      ...(keepalive ? { keepalive: true } : {}),
    }).catch(() => {});
  }
}

if (typeof window !== 'undefined') window.addEventListener('pagehide', () => flush(true));

/** Fired on window for each noteAnswered() (detail = n): the Study Tracker box ticks at once. */
export const ANSWERED_EVENT = 'mv-answered';

/** One (or more) questions answered just now. */
export function noteAnswered(n = 1) {
  if (!getToken()) return;
  pending += n;
  try { window.dispatchEvent(new CustomEvent(ANSWERED_EVENT, { detail: n })); } catch { /* old browser */ }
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
 * → { loading, available, share, me, friends: { [userId]: { today, lastAnswerAt } }, refresh }
 */
export function useFriendsLive(pollMs = 10000, enabled = true) {
  const [state, setState] = useState({ loading: true, available: true, share: false, me: 0, friends: {} });
  const alive = useRef(true);
  const load = useRef(async () => {});
  load.current = async () => {
    if (!getToken()) { setState(s => ({ ...s, loading: false, share: false })); return; }
    try {
      const res = await authFetch('/api/live/friends');
      const data = await res.json();
      if (!alive.current) return;
      if (res.ok) setState({ loading: false, available: data.available !== false, share: Boolean(data.share), me: data.me || 0, friends: data.friends || {} });
      // A server without these endpoints yet reads as "not available".
      else setState(s => ({ ...s, loading: false, available: res.status === 404 ? false : s.available }));
    } catch {
      if (alive.current) setState(s => ({ ...s, loading: false }));
    }
  };
  useEffect(() => {
    alive.current = true;
    if (!enabled) return () => { alive.current = false; };
    load.current();
    const t = setInterval(() => { if (!document.hidden) load.current(); }, pollMs);
    return () => { alive.current = false; clearInterval(t); };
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
