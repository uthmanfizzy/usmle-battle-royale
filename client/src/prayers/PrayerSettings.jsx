import { useEffect, useRef, useState } from 'react';
import { askForAlerts } from '../tasks/alerts.mjs';
import { usePrayerSettings } from './preferences';
import { calendar, clock, localDay, reminderWindow, schedule, validPlace } from './times.mjs';
import './prayers.css';

function LocationPicker({ onChoose }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const request = useRef(null);
  useEffect(() => () => request.current?.abort(), []);

  async function search(e) {
    e.preventDefault();
    if (!query.trim() || busy) return;
    setBusy(true); setResults([]); setError('');
    const controller = new AbortController();
    request.current = controller;
    const timeout = setTimeout(() => controller.abort(), 12000);
    try {
      const url = new URL('https://geocoding-api.open-meteo.com/v1/search');
      url.searchParams.set('name', query.trim());
      url.searchParams.set('count', '6');
      const res = await fetch(url, { signal: controller.signal, referrerPolicy: 'no-referrer' });
      if (!res.ok) throw new Error();
      const data = await res.json();
      const places = (data.results || []).filter(validPlace).map(p => ({
        name: [...new Set([p.name, p.admin1, p.country].filter(Boolean))].join(', '),
        latitude: p.latitude, longitude: p.longitude, timezone: p.timezone,
      }));
      setResults(places);
      if (!places.length) setError('No matching city. Try another spelling or a nearby town.');
    } catch { setError('City search is unavailable. Try your current location or search again.'); }
    finally { clearTimeout(timeout); setBusy(false); }
  }

  function locate() {
    setBusy(true); setError(''); setResults([]);
    navigator.geolocation.getCurrentPosition(({ coords }) => {
      setBusy(false);
      const latitude = Number(coords.latitude.toFixed(2));
      const longitude = Number(coords.longitude.toFixed(2));
      setResults([{ name: `Current location (${latitude}, ${longitude})`, latitude, longitude,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone }]);
    }, () => {
      setBusy(false); setError('Location unavailable. Search for a city instead.');
    }, { timeout: 12000, maximumAge: 300000 });
  }

  return <div className="prayer-picker">
    <form onSubmit={search}>
      <input type="search" aria-label="City for prayer times" placeholder="Search city or town" value={query}
        onChange={e => setQuery(e.target.value)} maxLength={100} required />
      <button type="submit" disabled={busy || !query.trim()}>Search</button>
    </form>
    {navigator.geolocation && <button type="button" disabled={busy} onClick={locate}>Use current location</button>}
    <small className="stg-row-hint">City searches go to <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo</a>. Your selected location stays in this browser.</small>
    {busy && <small role="status">Finding locations…</small>}
    {error && <small role="alert" className="stg-row-error">{error}</small>}
    {results.length > 0 && <small>Choose a result to save this location.</small>}
    {results.map(p => <button type="button" key={p.latitude + ':' + p.longitude} onClick={() => onChoose(p)}>
      {p.name} <small>{p.timezone}</small>
    </button>)}
  </div>;
}

function downloadCalendar(place) {
  const url = URL.createObjectURL(new Blob([calendar(place, Date.now())], { type: 'text/calendar' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'prayer-reminders.ics';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

export default function PrayerSettings({ Toggle }) {
  const { enabled, place, key, save } = usePrayerSettings();
  const [choosing, setChoosing] = useState(false);
  const [error, setError] = useState('');
  const [now, setNow] = useState(Date.now);
  const [permission, setPermission] = useState(window.Notification?.permission);
  useEffect(() => {
    if (!enabled) return;
    const tick = () => { setNow(Date.now()); setPermission(window.Notification?.permission); };
    tick();
    const timer = setInterval(tick, 30000);
    window.addEventListener('focus', tick);
    return () => { clearInterval(timer); window.removeEventListener('focus', tick); };
  }, [enabled]);
  function update(location, on) {
    if (!save(location, on)) { setError('Could not save reminders. Allow site storage and try again.'); return; }
    setChoosing(false); setError('');
  }
  const events = enabled ? schedule(place, localDay(place.timezone, now)) : [];
  const next = enabled && reminderWindow(place, now).next;
  const configuring = choosing && !place;
  return <div className="stg-card">
    <div className="stg-row">
      <span className="stg-row-label">Prayer reminders
        <small className="stg-row-hint">Muslim World League · Fajr 18° · Isha 17°</small>
      </span>
      <Toggle label="Prayer reminders" disabled={!key} on={enabled || configuring}
        onChange={() => place ? update(place, !enabled) : setChoosing(!choosing)} />
    </div>
    {(place || choosing || error) && <div className="stg-row stg-row--stack prayer-options">
      {place && <div><strong>{place.name}</strong><small className="stg-row-hint">{place.timezone}</small></div>}
      {choosing && <>
        <span>Select a location to enable all five reminders.</span>
        <LocationPicker onChoose={p => update(p, true)} />
      </>}
      <div className="prayer-buttons">
        <button type="button" onClick={() => setChoosing(!choosing)}>{choosing ? 'Cancel' : 'Change location'}</button>
        {place && !enabled && <button type="button" onClick={() => update(null, false)}>Forget location</button>}
      </div>
      {error && <small role="alert" className="stg-row-error">{error}</small>}
      {enabled && <>
        <div className="prayer-times" aria-label="Prayer times today">
          {events.map(e => <div key={e.name} className={next?.time === e.time ? 'is-next' : ''}>
            {e.name}<strong>{clock(place.timezone, e.time)}</strong>
          </div>)}
        </div>
        <small className="stg-row-hint">Reminders appear while Medvale is open. Times follow your chosen location. Asr uses the standard shadow length.</small>
        {Math.abs(place.latitude) > 48 && <small className="stg-row-hint">At high latitudes we use twilight-angle limits and, in polar conditions, estimates from a nearby latitude. Check local guidance.</small>}
        {permission === 'granted' && <small className="stg-row-hint">Browser alerts enabled.</small>}
        <div className="prayer-buttons">
          {permission && permission !== 'granted' && <button type="button" onClick={async () => {
            try { await askForAlerts(Notification); setPermission(Notification.permission); setError(''); }
            catch (err) { setError(err.message); }
          }}>Enable browser alerts</button>}
          <button type="button" onClick={() => downloadCalendar(place)}>Export 30-day calendar</button>
        </div>
        <small className="stg-row-hint">For alerts when Medvale is closed, import the calendar and check its notifications. Turning reminders off here won’t remove imported events.</small>
      </>}
    </div>}
  </div>;
}
