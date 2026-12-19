// Hiding the panel is local to this tab. Never modify the shared session or
// its recovery cache. Keep only the last dismissed panel per account.
const listeners = new Set();
const memory = new Map();

export function subscribeTrackerVisibility(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function key(userId) {
  return 'mv_tracker_hidden_v1:' + userId;
}

function context(session) {
  return session ? [session.id, session.startedAt || 'waiting', session.openedAt || 0].join(':') : 'none';
}

const requestId = request => request.sessionId + ':' + request.at;

export function trackerHidden(userId, {session, incoming}) {
  if (!userId) return false;
  let hidden = memory.get(userId);
  if (hidden === undefined) {
    try { hidden = JSON.parse(sessionStorage.getItem(key(userId))); }
    catch { return false; }
  }
  // A new invitation or a different session should still get attention.
  return hidden?.context === context(session) && Array.isArray(hidden.requests)
    && incoming.every(request => hidden.requests.includes(requestId(request)));
}

export function setTrackerHidden(userId, tracker) {
  if (!userId) return;
  const value = tracker ? {
    context: context(tracker.session),
    requests: tracker.incoming.map(requestId),
  } : null;
  memory.set(userId, value);
  try {
    if (value) sessionStorage.setItem(key(userId), JSON.stringify(value));
    else sessionStorage.removeItem(key(userId));
  } catch { /* Memory still works when storage is disabled. */ }
  for (const notify of listeners) notify();
}
