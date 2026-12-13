import { getIdentity } from '../auth';

const KEY = 'mv_psychosis_seat_v1';

// Tab-local so opening another game or signing in as another player never
// silently joins this match. Only the server decides who owns a seat.
export function rememberSeat(ticket) {
  try {
    if (ticket) sessionStorage.setItem(KEY, JSON.stringify({ ...ticket, owner: getIdentity(), at: Date.now() }));
    else sessionStorage.removeItem(KEY);
  } catch { /* In-memory reconnect still works without session storage. */ }
}

export function savedSeat() {
  try {
    const t = JSON.parse(sessionStorage.getItem(KEY));
    if (t?.key && t.owner === getIdentity() && Date.now() - t.at < 60 * 60000) return t;
  } catch { /* private browsing */ }
  return null;
}

// A deployment can retire a pending lazy chunk. Reload at most once, and
// only if this tab can resume its match after loading the new assets.
export function recoverChunk(e) {
  if (!savedSeat() || !navigator.onLine) return;
  try {
    const key = KEY + '_reload';
    if (Date.now() - Number(sessionStorage.getItem(key)) < 60000) return;
    sessionStorage.setItem(key, String(Date.now()));
    e.preventDefault();
    window.location.reload();
  } catch { /* leave the normal error boundary in control */ }
}
