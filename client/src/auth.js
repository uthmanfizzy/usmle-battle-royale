const TOKEN_KEY  = 'authToken';
const USER_KEY   = 'user';
import { SERVER_URL } from './serverUrl';

export function getToken()              { return localStorage.getItem(TOKEN_KEY); }
export function setToken(token) {
  if (token !== getToken()) localStorage.removeItem(USER_KEY);
  localStorage.setItem(TOKEN_KEY, token);
  notifyTokenChange();
}
/** { Authorization } when signed in, else {}: for public endpoints that answer differently for the viewer (Daily Activity privacy). */
export function authHeaders()           { const t = getToken(); return t ? { Authorization: `Bearer ${t}` } : {}; }
export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  notifyTokenChange();
}

// The browser's storage event only fires in other tabs.
const tokenListeners = new Set();
function notifyTokenChange() {
  for (const listener of tokenListeners) listener();
}

export function subscribeToken(listener) {
  const onStorage = e => {
    if (e.key === TOKEN_KEY || e.key === null) listener();
  };
  tokenListeners.add(listener);
  window.addEventListener('storage', onStorage);
  return () => {
    tokenListeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

export function getCachedUser()         { try { return JSON.parse(localStorage.getItem(USER_KEY)); } catch { return null; } }
export function setCachedUser(user) {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  notifyIdentityChange();
}

export async function fetchMe({ signal } = {}) {
  const token = getToken();
  if (!token) return null;
  const request = new AbortController();
  const cancel = () => request.abort();
  if (signal?.aborted) return null;
  signal?.addEventListener('abort', cancel);
  const timeout = setTimeout(cancel, 15000);
  const obsolete = () => request.signal.aborted || token !== getToken();
  try {
    const res = await fetch(`${SERVER_URL}/auth/me`, {
      signal: request.signal,
      headers: { Authorization: `Bearer ${token}` },
    });
    // A delayed response must never clear or overwrite a newer login.
    if (obsolete()) return null;
    if (!res.ok) {
      if (res.status === 401) clearToken();
      return null;
    }
    const user = await res.json();
    if (obsolete() || !user?.id) return null;
    setCachedUser(user);
    // Cross-device theme sync — ThemeProvider listens and adopts server prefs
    try { window.dispatchEvent(new CustomEvent('mr-prefs-sync', { detail: user })); } catch {}
    return user;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
    signal?.removeEventListener('abort', cancel);
  }
}

export function redirectToGoogle() {
  window.location.href = `${SERVER_URL}/auth/google`;
}

export async function authFetch(path, options = {}) {
  const token = getToken();
  const res = await fetch(`${SERVER_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  return res;
}

// ── The guest's name ───────────────────────────────────────────────────────
// A guest has no account and no token, so a refresh used to throw them back
// to the landing page and make them type a name again. The name is the whole
// of a guest's identity here, so remembering it IS remembering the guest.
//
// Wrapped because storage throws in a private window and comes back empty
// after a clear; a guest who cannot be remembered simply signs in again.
const GUEST_KEY = 'mv_guest_name';

export function getGuestName() {
  try { return localStorage.getItem(GUEST_KEY) || ''; } catch { return ''; }
}

export function setGuestName(name) {
  try { localStorage.setItem(GUEST_KEY, String(name || '').slice(0, 20)); notifyIdentityChange(); } catch { /* not remembered */ }
}

export function clearGuestName() {
  try { localStorage.removeItem(GUEST_KEY); notifyIdentityChange(); } catch { /* nothing to clear */ }
}

// Profile details may arrive after the token, and guests can join without a reload.
const identityListeners = new Set();
function notifyIdentityChange() {
  for (const listener of identityListeners) listener();
}

export function subscribeIdentity(listener) {
  const offToken = subscribeToken(listener);
  const onStorage = e => {
    if (e.key === USER_KEY || e.key === GUEST_KEY) listener();
  };
  identityListeners.add(listener);
  window.addEventListener('storage', onStorage);
  return () => {
    offToken();
    identityListeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

export function getIdentity() {
  if (getToken()) {
    const id = getCachedUser()?.id;
    return id == null ? null : 'account:' + id;
  }
  const guest = getGuestName();
  return guest ? 'guest:' + guest : 'visitor';
}
