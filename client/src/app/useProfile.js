import { useEffect, useState } from 'react';
import { fetchMe, getToken, getCachedUser } from '../auth';

// A missing session and a temporarily unavailable profile have different UIs.
export function useProfile({ showCached = false } = {}) {
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState('loading');
  // Only use the snapshot for display. Every mount still checks the session.
  const [user, setUser] = useState(() => {
    if (!showCached || !getToken()) return null;
    const cached = getCachedUser();
    return cached?.id && cached.username ? cached : null;
  });

  useEffect(() => {
    const controller = new AbortController();
    fetchMe({ signal: controller.signal }).then(profile => {
      if (controller.signal.aborted) return;
      setUser(profile);
      setStatus(profile ? 'ready' : getToken() ? 'failed' : 'guest');
    });
    return () => controller.abort();
  }, [attempt]);

  function retry() {
    setStatus('loading');
    setAttempt(n => n + 1);
  }
  return { user, setUser, status, retry };
}
