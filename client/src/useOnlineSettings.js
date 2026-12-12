import { useEffect, useState } from 'react';
import { authFetch } from './auth';

// A missing setting in a successful response means "use the mode default".
// While waiting for a response, no game should be assumed to be public.
export function useOnlineSettings() {
  const [settings, setSettings] = useState(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    authFetch('/api/game-settings', { signal: controller.signal, cache: 'no-store' })
      .then(res => {
        if (!res.ok) throw new Error('Settings unavailable');
        return res.json();
      })
      .then(data => {
        if (!data || typeof data !== 'object') throw new Error('Invalid settings');
        if (!controller.signal.aborted) setSettings(data);
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [attempt]);

  function retry() {
    setFailed(false);
    setAttempt(n => n + 1);
  }
  return { settings, failed, retry };
}
