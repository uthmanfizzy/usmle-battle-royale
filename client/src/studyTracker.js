import { useEffect, useState } from 'react';
import { getToken, authFetch } from './auth';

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

const emit = () => subs.forEach(fn => fn(state));
const readCache = () => { try { return JSON.parse(localStorage.getItem(CACHE_KEY) || 'null'); } catch { return null; } };
const writeCache = (v) => { try { if (v) localStorage.setItem(CACHE_KEY, JSON.stringify(v)); else localStorage.removeItem(CACHE_KEY); } catch { /* private mode */ } };

async function take(res, { resumeOk = true } = {}) {
  let j = null;
  try { j = await res.json(); } catch { /* not JSON */ }
  if (!j || !('session' in j)) {
    state = { ...state, loaded: true, error: j?.error || (res.ok ? '' : 'The study tracker is unavailable right now.') };
    emit();
    return state;
  }
  const cached = readCache();
  if (resumeOk && !j.session && cached?.session?.startedAt && cached.boot && cached.boot !== j.boot
      && (cached.session.members || []).length >= 2) {
    // The server restarted and forgot the session: rebuild it once.
    writeCache(null);
    const r = await authFetch('/api/study/resume', { method: 'POST', body: JSON.stringify(cached.session) }).catch(() => null);
    if (r) return take(r, { resumeOk: false });
  }
  writeCache(j.session ? { boot: j.boot, session: j.session } : null);
  state = { loaded: true, session: j.session, incoming: j.incoming || [], error: res.ok ? '' : (j.error || '') };
  emit();
  return state;
}

export async function refreshStudy() {
  if (!getToken()) { state = { ...EMPTY, loaded: true }; emit(); return state; }
  try { return await take(await authFetch('/api/study/state')); } catch { return state; }
}
const post = async (path, body) => {
  try { return await take(await authFetch(path, { method: 'POST', body: JSON.stringify(body || {}) })); } catch {
    state = { ...state, error: 'Could not reach the server.' }; emit(); return state;
  }
};

/** Send a study request to a friend (or invite them into your running session). */
export const sendStudyRequest = (userId) => post('/api/study/invite', { userId });
export const answerStudyRequest = (sessionId, accept) => post('/api/study/respond', { sessionId, accept });
export const cancelStudyRequest = (userId) => post('/api/study/cancel', { userId });
export const leaveStudySession = () => post('/api/study/leave');
/** Reset everyone's count in the running session to 0, starting now. */
export const restartStudySession = () => post('/api/study/restart');

function start() {
  if (timer) return;
  refreshStudy();
  timer = setInterval(() => { if (!document.hidden) refreshStudy(); }, POLL_MS);
}
function stop() { clearInterval(timer); timer = null; }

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
