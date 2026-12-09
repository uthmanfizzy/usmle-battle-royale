import { useCallback, useEffect, useState } from 'react';
import { authFetch } from './auth';
import { SERVER_URL } from './serverUrl';

// Friend requests sent TO the signed-in player, polled so they show up
// without a reload: the top bar's friends badge, the friends drop-down and
// the home page's Friends panel all read this. Accept / decline go through
// the same endpoints as the Friends page.

const POLL_MS = 30000;
const EVT = 'mv-friend-requests-changed';

export function useFriendRequests(user) {
  const [requests, setRequests] = useState([]);

  const load = useCallback(async () => {
    if (!user?.id) { setRequests([]); return; }
    try {
      const res = await fetch(`${SERVER_URL}/api/friends/requests/${user.id}`);
      const data = await res.json();
      setRequests(Array.isArray(data) ? data : []);
    } catch { /* keep last */ }
  }, [user?.id]);

  useEffect(() => {
    load();
    const t = setInterval(() => { if (!document.hidden) load(); }, POLL_MS);
    window.addEventListener(EVT, load);
    return () => { clearInterval(t); window.removeEventListener(EVT, load); };
  }, [load]);

  const act = async (fn) => {
    const ok = await fn().catch(() => false);
    window.dispatchEvent(new Event(EVT));   // every badge/list refreshes
    return ok;
  };
  const accept = (id) => act(async () => {
    const res = await authFetch('/api/friends/accept', { method: 'POST', body: JSON.stringify({ requestId: id }) });
    return res.ok;
  });
  const decline = (id) => act(async () => {
    const res = await authFetch(`/api/friends/${id}`, { method: 'DELETE' });
    return res.ok;
  });

  return { requests, accept, decline, refresh: load };
}

/** Tell every useFriendRequests (and friend list) to reload, e.g. after accepting elsewhere. */
export function friendRequestsChanged() {
  window.dispatchEvent(new Event(EVT));
}
export const FRIEND_REQUESTS_EVENT = EVT;
