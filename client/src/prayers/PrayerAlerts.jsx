import { useEffect, useState } from 'react';
import { chime, systemNotify } from '../tasks/alerts.mjs';
import { usePrayerSettings } from './preferences';
import { clock, alertWindow } from './times.mjs';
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
  const { key, enabled, early, place } = usePrayerSettings();
  const [alert, setAlert] = useState(null);
  useEffect(() => {
    if (!enabled && !early) { setAlert(null); return; }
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
      if (document.hidden) notify(due.title, place.name + ' · ' + clock(place.timezone, due.time), tag);
    }
    let shown;
    function check() {
      clearTimeout(timer);
      const now = Date.now();
      const { due, next } = alertWindow(place, now, { enabled, early });
      if (due && due.at !== shown) {
        // Show the banner in every open tab, but chime and notify only once.
        shown = due.at;
        const tag = due.name + '-' + due.at;
        const title = due.early ? due.name + ' in ' + Math.ceil((due.time - now) / 60000) + ' minutes' : 'Time for ' + due.name;
        const message = { ...due, title, place };
        setAlert(message);
        clearTimeout(dismiss);
        dismiss = setTimeout(() => setAlert(null), 120000);
        if (navigator.locks?.request) navigator.locks.request(lastKey, () => deliver(message, tag)).catch(() => deliver(message, tag));
        else deliver(message, tag);
      }
      // Also recover from a clock change or a suspended tab.
      timer = setTimeout(check, Math.min(15 * 60000, next ? next.at - now : Infinity));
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
  }, [enabled, early, place, key]);

  if (!alert || alert.place !== place || !(alert.early ? early : enabled)) return null;
  return <aside className="prayer-alert" role="status">
    <div><strong>{alert.title}</strong>
      <div>{clock(place.timezone, alert.time)} · {place.name}</div>
    </div>
    <button type="button" aria-label="Dismiss prayer reminder" onClick={() => setAlert(null)}>×</button>
  </aside>;
}
