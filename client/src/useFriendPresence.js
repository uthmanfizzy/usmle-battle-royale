import { useEffect, useState } from 'react';
import { authFetch } from './auth';

// Session membership can outlast a browser tab. Only live presence reports
// what friends are doing. Discard stale responses when the list changes.
export function useFriendPresence(ids) {
  const [snapshot, setSnapshot] = useState(null);
  useEffect(() => {
    setSnapshot(null);
    if (!ids) return;
    let active;
    async function poll() {
      active?.abort();
      if (document.hidden || !navigator.onLine) {
        setSnapshot(null);
        return;
      }
      const controller = new AbortController();
      active = controller;
      const { signal } = controller;
      const timeout = setTimeout(() => {
        controller.abort();
        if (active === controller) setSnapshot(null);
      }, 9000);
      try {
        const res = await authFetch('/api/users/online-status', {
          method: 'POST', signal, body: JSON.stringify({ userIds: ids.split(',') }),
        });
        if (!res.ok) throw new Error();
        const presence = await res.json();
        if (!signal.aborted) setSnapshot({ ids, presence });
      } catch {
        if (!signal.aborted) setSnapshot(null);
      } finally {
        clearTimeout(timeout);
      }
    }
    poll();
    const timer = setInterval(poll, 10000);
    const events = ['focus', 'online', 'offline', 'pageshow'];
    for (const event of events) window.addEventListener(event, poll);
    document.addEventListener('visibilitychange', poll);
    return () => {
      active?.abort();
      active = null;
      clearInterval(timer);
      for (const event of events) window.removeEventListener(event, poll);
      document.removeEventListener('visibilitychange', poll);
    };
  }, [ids]);
  return snapshot?.ids === ids ? snapshot?.presence || {} : {};
}
