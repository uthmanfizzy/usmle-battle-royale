// Which friend the Study Tracker box (top right, every page) is comparing you
// with. Chosen from the friends drop-down's right-click menu; kept in
// localStorage so it survives page changes and reloads until closed.

const KEY = 'mv_study_tracker';
const EVT = 'mv-study-tracker';

export function getTrackedFriend() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || 'null');
    return v && v.id ? v : null;
  } catch { return null; }
}

export function trackFriend(friend) {
  const v = friend ? { id: friend.id, username: friend.username || 'Friend', avatar_url: friend.avatar_url || null } : null;
  try {
    // Opening (or closing) the tracker starts the "since start" count afresh.
    localStorage.removeItem(SINCE_KEY);
    if (v) localStorage.setItem(KEY, JSON.stringify(v));
    else localStorage.removeItem(KEY);
  } catch { /* private window: still works for this page */ }
  window.dispatchEvent(new CustomEvent(EVT, { detail: v }));
}

export function onTrackedFriendChange(fn) {
  const h = (e) => fn(e.detail ?? null);
  const s = (e) => { if (e.key === KEY) fn(getTrackedFriend()); };
  window.addEventListener(EVT, h);
  window.addEventListener('storage', s);
  return () => { window.removeEventListener(EVT, h); window.removeEventListener('storage', s); };
}

// ── "Since the tracker started" ─────────────────────────────────────────────
// The server only knows TODAY's counts. To compare from the moment the
// tracker was opened, the box keeps a running total here: every poll adds
// how much each count moved since the last one (a count that drops means
// that player's day rolled over at midnight, so the new count is all new).
// Kept with the friend, so it survives reloads; opening the tracker again
// (or on another friend) starts afresh.
const SINCE_KEY = 'mv_study_tracker_since_v1';
const VIEW_KEY = 'mv_study_tracker_view_v1';
export const SINCE_FIELDS = ['me', 'them', 'me_quick', 'me_medium', 'me_long', 'them_quick', 'them_medium', 'them_long'];

export function getSince(friendId) {
  try {
    const v = JSON.parse(localStorage.getItem(SINCE_KEY) || 'null');
    return v && v.friendId === friendId ? v : null;
  } catch { return null; }
}

/** Fold the latest server counts ({ field: number | null }) into the running totals. */
export function advanceSince(friendId, cur) {
  const prev = getSince(friendId) || { friendId, startedAt: Date.now(), last: {}, acc: {} };
  const s = { ...prev, last: { ...prev.last }, acc: { ...prev.acc } };
  for (const k of SINCE_FIELDS) {
    const v = cur[k];
    if (v == null || !Number.isFinite(v)) continue;   // not known yet: no baseline
    const l = s.last[k];
    if (l == null) { s.last[k] = v; s.acc[k] = s.acc[k] || 0; continue; }
    s.acc[k] = (s.acc[k] || 0) + (v >= l ? v - l : v);
    s.last[k] = v;
  }
  try { localStorage.setItem(SINCE_KEY, JSON.stringify(s)); } catch { /* private mode */ }
  return s;
}

/** The running total for one field, with `shown` (today, maybe ahead of the server) on top. */
export function sinceValue(s, k, shown) {
  if (!s) return 0;
  const l = s.last?.[k];
  const extra = l != null && Number.isFinite(shown) && shown >= l ? shown - l : 0;
  return (s.acc?.[k] || 0) + extra;
}

/** 'start' (since the tracker opened, the default) or 'today'. */
export function getTrackerView() {
  try { return localStorage.getItem(VIEW_KEY) === 'today' ? 'today' : 'start'; } catch { return 'start'; }
}
export function setTrackerView(v) {
  try { localStorage.setItem(VIEW_KEY, v === 'today' ? 'today' : 'start'); } catch { /* private mode */ }
}
