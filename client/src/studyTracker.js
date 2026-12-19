import { useEffect, useState } from 'react';
import { getToken, getIdentity, authFetch } from './auth';

// The Study Tracker is a shared session: you send a study request to a
// friend, and counting starts for both of you only when they accept. Anyone
// in the session can invite another friend. The server keeps the session
// (server/social/studySessions.js); this module polls it once for the whole
// page so the tracker box and the friends menu read the same state.
//
// The server holds sessions in memory, so a redeploy forgets them. The last
// state is kept here and, when the server comes back with a new boot id and
// no session, it is handed back via /api/study/resume.

const POLL_MS = 5000;
const CACHE_KEY = 'mv_study_session_v2';
const EMPTY = { loaded: false, session: null, incoming: [], error: '' };

let state = EMPTY;
const subs = new Set();
let timer = null;
let generation = 0;
let writing = 0;
let poll = null;

const emit = () => subs.forEach(fn => fn(state));
const readCache = () => { try { return JSON.parse(localStorage.getItem(CACHE_KEY) || 'null'); } catch { return null; } };
const writeCache = (v) => { try { if (v) localStorage.setItem(CACHE_KEY, JSON.stringify(v)); else localStorage.removeItem(CACHE_KEY); } catch { /* private mode */ } };

async function take(res, current, resumeOk = true) {
  let j = null;
  try { j = await res.json(); } catch { /* not JSON */ }
  if (!current()) return state;
  if (!j || !('session' in j)) {
    state = { ...state, loaded: true, error: j?.error || (res.ok ? '' : 'The study tracker is unavailable right now.') };
    emit();
    return state;
  }
  const cached = readCache();
  if (resumeOk && cached?.owner && cached?.owner === getIdentity() && !j.session && cached?.session?.startedAt && cached.boot && cached.boot !== j.boot
      && (cached.session.members || []).length >= 2) {
    // The server restarted and forgot the session: rebuild it once.
    writeCache(null);
    const r = await authFetch('/api/study/resume', { method: 'POST', body: JSON.stringify(cached.session) }).catch(() => null);
    if (r) return take(r, current, false);
    if (!current()) return state;
  }
  writeCache(j.session ? { owner: getIdentity(), boot: j.boot, session: j.session } : null);
  state = { loaded: true, session: j.session, incoming: j.incoming || [], error: res.ok ? '' : (j.error || '') };
  emit();
  return state;
}

// A poll begun before a join or leave must never overwrite its response.
function requestGuard() {
  const id = ++generation;
  const token = getToken();
  return () => generation === id && token === getToken();
}

export async function refreshStudy() {
  if (!getToken()) { state = { ...EMPTY, loaded: true }; emit(); return state; }
  if (writing) return state;
  if (poll?.current()) return poll.promise;
  const current = requestGuard();
  const promise = authFetch('/api/study/state', {cache:'no-store', signal:AbortSignal.timeout?.(12000)})
    .then(res => take(res, current)).catch(() => state)
    .finally(() => { if (poll?.current === current) poll = null; });
  poll = {current, promise};
  return promise;
}
const post = async (path, body) => {
  const current = requestGuard();
  writing++;
  try {
    const res = await authFetch(path, { method: 'POST', body: JSON.stringify(body || {}) });
    return await take(res, current, false);
  } catch {
    if (current()) { state = { ...state, error: 'Could not reach the server.' }; emit(); }
    return state;
  } finally {
    writing--;
    if (!writing && !current()) refreshStudy();
  }
};

export const openStudyTracker = () => post('/api/study/open');
/** Send a study request to a friend (or invite them into your running session). */
export const sendStudyRequest = (userId) => post('/api/study/invite', { userId });
export const answerStudyRequest = (sessionId, accept) => post('/api/study/respond', { sessionId, accept });
export const cancelStudyRequest = (userId) => post('/api/study/cancel', { userId });
export const leaveStudySession = () => post('/api/study/leave');
/** Reset everyone's count in the running session to 0, starting now. */
export const restartStudySession = () => post('/api/study/restart');

function refreshVisible() {
  if (!document.hidden) refreshStudy();
}
function start() {
  if (timer) return;
  refreshStudy();
  timer = setInterval(refreshVisible, POLL_MS);
  document.addEventListener('visibilitychange', refreshVisible);
  for (const event of ['focus', 'online', 'pageshow']) window.addEventListener(event, refreshVisible);
}
function stop() {
  clearInterval(timer);
  timer = null;
  document.removeEventListener('visibilitychange', refreshVisible);
  for (const event of ['focus', 'online', 'pageshow']) window.removeEventListener(event, refreshVisible);
}

/** → { loaded, session, incoming, error } kept live while mounted. */
export function useStudyTracker() {
  const [s, setS] = useState(state);
  useEffect(() => {
    subs.add(setS);
    setS(state);
    start();
    return () => { subs.delete(setS); if (!subs.size) stop(); };
  }, []);
  return s;
}
