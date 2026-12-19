import { useEffect, useState } from 'react';

// Returning from another device or a restored browser tab invalidates the
// picker's totals. An active question block keeps its original questions.
export function useBankRefresh(enabled) {
  const [version, setVersion] = useState(0);
  useEffect(() => {
    if (!enabled) return;
    let timer;
    function refresh() {
      clearTimeout(timer);
      if (!document.hidden) timer = setTimeout(() => setVersion(n => n + 1), 100);
    }
    const events = ['focus', 'online', 'pageshow'];
    for (const event of events) window.addEventListener(event, refresh);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      clearTimeout(timer);
      for (const event of events) window.removeEventListener(event, refresh);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, [enabled]);
  return version;
}
