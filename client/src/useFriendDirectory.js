import { useEffect, useRef, useState } from 'react';
import { getToken } from './auth';
import { SERVER_URL } from './serverUrl';
import { FRIEND_REQUESTS_EVENT } from './friendRequests';

const EMPTY = { friends: null, presence: {} };

// Keep a single account's list in memory while the menu and its tabs close.
// Fetch names first so presence never blocks a conversation.
export function useFriendDirectory(userId, open = true) {
  const [data, setData] = useState(EMPTY);
  const refresh = useRef(null);
  useEffect(() => {
    if (!userId) return;
    let updated = 0;
    let active;
    const load = async (force = false) => {
      if (!force && (active || Date.now() - updated < 15000)) return;
      active?.abort();
      const controller = new AbortController();
      active = controller;
      const { signal } = controller;
      try {
        const response = await fetch(`${SERVER_URL}/api/friends/${userId}`, { signal });
        if (!response.ok) throw new Error();
        const rows = await response.json();
        if (!Array.isArray(rows) || signal.aborted) throw new Error();
        const friends = rows.map(f => f.user_id === userId ? f.friend : f.requester).filter(f => f?.id);
        updated = Date.now();
        setData(prev => ({ userId, friends, presence: prev.userId === userId ? prev.presence : {} }));
        if (!friends.length) return;
        const token = getToken();
        const result = await fetch(`${SERVER_URL}/api/users/online-status`, {
          method: 'POST', signal,
          headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
          body: JSON.stringify({ userIds: friends.map(f => f.id) }),
        });
        if (!result.ok) return;
        const presence = await result.json();
        if (!signal.aborted) setData({ userId, friends, presence: presence || {} });
      } catch {
        if (!signal.aborted) setData(prev => prev.userId === userId ? prev : { userId, friends: [], presence: {}, failed: true });
      } finally {
        if (active === controller) active = null;
      }
    };
    refresh.current = load;
    load();
    const changed = () => load(true);
    window.addEventListener(FRIEND_REQUESTS_EVENT, changed);
    return () => {
      active?.abort();
      refresh.current = null;
      window.removeEventListener(FRIEND_REQUESTS_EVENT, changed);
    };
  }, [userId]);
  useEffect(() => { if (open) refresh.current?.(); }, [open]);
  return data.userId === userId ? data : EMPTY;
}
