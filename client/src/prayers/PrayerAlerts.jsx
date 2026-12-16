import { useEffect, useState } from 'react';
import { chime, systemNotify } from '../tasks/alerts.mjs';
import { usePrayerSettings } from './preferences';
import { clock, reminderWindow } from './times.mjs';
import './prayers.css';

async function notify(title, body, tag) {
  if (window.Notification?.permission !== 'granted') return;
  try {
    const registration = await navigator.serviceWorker?.getRegistration();
    if (registration?.showNotification) {
      await registration.showNotification(title, { body, tag });
      return;
    }
  } catch { /* Try a desktop notification instead. */ }
  systemNotify(title, body, tag);
}

export default function PrayerAlerts() {
  const { key, enabled, place } = usePrayerSettings();
  const [alert, setAlert] = useState(null);
  useEffect(() => {
    if (!enabled) { setAlert(null); return; }
    const lastKey = key + ':last';
    let timer, dismiss, stopped = false;
    function deliver(due, tag) {
      if (stopped) return;
      let sound = true;
      try {
        sound = localStorage.getItem('medvale_sound') !== 'false';
        if (localStorage.getItem(lastKey) === tag) return;
        localStorage.setItem(lastKey, tag);
      } catch { /* Alerts still work without persistence. */ }
      if (sound) chime();
      if (document.hidden) notify('Time for ' + due.name, place.name + ' · ' + clock(place.timezone, due.time), tag);
    }
    let shown;
    function check() {
      clearTimeout(timer);
      const now = Date.now();
      const { due, next } = reminderWindow(place, now);
      if (due && due.time !== shown) {
        // Show the banner in every open tab, but chime and notify only once.
        shown = due.time;
        const tag = due.name + '-' + due.time;
        setAlert({ ...due, place });
        clearTimeout(dismiss);
        dismiss = setTimeout(() => setAlert(null), 120000);
        if (navigator.locks?.request) navigator.locks.request(lastKey, () => deliver(due, tag)).catch(() => deliver(due, tag));
        else deliver(due, tag);
      }
      // Also recover from a clock change or a suspended tab.
      timer = setTimeout(check, Math.min(15 * 60000, next ? next.time - now : Infinity));
    }
    check();
    document.addEventListener('visibilitychange', check);
    window.addEventListener('pageshow', check);
    return () => {
      stopped = true;
      clearTimeout(timer);
      clearTimeout(dismiss);
      document.removeEventListener('visibilitychange', check);
      window.removeEventListener('pageshow', check);
    };
  }, [enabled, place, key]);

  if (!enabled || alert?.place !== place) return null;
  return <aside className="prayer-alert" role="status">
    <div><strong>Time for {alert.name}</strong>
      <div>{clock(place.timezone, alert.time)} · {place.name}</div>
    </div>
    <button type="button" aria-label="Dismiss prayer reminder" onClick={() => setAlert(null)}>×</button>
  </aside>;
}
