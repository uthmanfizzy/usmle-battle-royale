import { useEffect, useState } from 'react';
import { fetchMe, getToken } from '../auth';

// A missing session and a temporarily unavailable profile have different UIs.
export function useProfile() {
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState('loading');
  const [user, setUser] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    fetchMe({ signal: controller.signal }).then(profile => {
      if (controller.signal.aborted) return;
      if (profile) setUser(profile);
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
