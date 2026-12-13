import { useEffect, useState } from 'react';
import { todayLocal, tomorrow } from './activityDay.mjs';

export function useLocalToday() {
  const [today, setToday] = useState(() => todayLocal());
  useEffect(() => {
    let timer;
    function refresh() {
      clearTimeout(timer);
      const now = new Date();
      setToday(todayLocal(now));
      timer = setTimeout(refresh, tomorrow(now) - now + 50);
    }
    refresh();
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('focus', refresh);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', refresh);
      window.removeEventListener('focus', refresh);
    };
  }, []);
  return today;
}
