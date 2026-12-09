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
