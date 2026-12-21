import PrayerEnds from './PrayerEnds';
import { useEffect, useRef, useState } from 'react';
import { askForAlerts } from '../tasks/alerts.mjs';
import { usePrayerSettings } from './preferences';
import { calendar, localDay, timetable, validPlace } from './times.mjs';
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

function downloadCalendar(place, enabled, early) {
  const url = URL.createObjectURL(new Blob([calendar(place, Date.now(), { enabled, early })], { type: 'text/calendar' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'prayer-reminders.ics';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

const options = [
  ['dashboard', 'Prayer times on dashboard', 'Show all five times and a countdown to the next prayer.'],
  ['menu', 'Prayer times in ☰ menu', 'Check the schedule from any page with the quick menu.'],
  ['early', 'Remind me 15 minutes before prayer', 'Get a heads-up before each of the five daily prayers.'],
  ['enabled', 'Prayer reminders', 'Show an alert when each prayer begins.'],
];

export default function PrayerSettings({ Toggle }) {
  const settings = usePrayerSettings();
  return <PrayerOptions key={settings.key} Toggle={Toggle} settings={settings} />;
}

function PrayerOptions({ Toggle, settings }) {
  const { enabled, early, dashboard, menu, place, key, save } = settings;
  const [pending, setPending] = useState({});
  const flags = place ? { enabled, early, dashboard, menu } : pending;
  const active = place && (enabled || early || dashboard || menu);
  const [choosing, setChoosing] = useState(false);
  const [error, setError] = useState('');
  const [now, setNow] = useState(Date.now);
  const [permission, setPermission] = useState(window.Notification?.permission);
  useEffect(() => {
    if (!active) return;
    const tick = () => { setNow(Date.now()); setPermission(window.Notification?.permission); };
    tick();
    const timer = setInterval(tick, 30000);
    window.addEventListener('focus', tick);
    return () => { clearInterval(timer); window.removeEventListener('focus', tick); };
  }, [active]);
  function update(location, changes = {}) {
    if (!save({ ...flags, ...changes, place: location })) {
      setError('Could not save prayer settings. Allow site storage and try again.');
      return;
    }
    setPending({}); setChoosing(false); setError('');
  }
  function toggle(id) {
    const changes = { [id]: !flags[id] };
    if (place) return update(place, changes);
    const next = { ...pending, ...changes };
    setPending(next);
    setChoosing(Object.values(next).some(Boolean));
  }
  const times = active && timetable(place, localDay(place.timezone, now));
  const next = active && times.upcoming.find(e => e.time > now);
  return <div className="stg-card">
    {options.map(([id, label, hint]) => (
      <div className="stg-row" key={id}>
        <span className="stg-row-label">{label}<small className="stg-row-hint">{hint}</small></span>
        <Toggle label={label} disabled={!key} on={!!flags[id]} onChange={() => toggle(id)} />
      </div>
    ))}
    {(place || choosing || error) && <div className="stg-row stg-row--stack prayer-options">
      {place && <div><strong>{place.name}</strong><small className="stg-row-hint">{place.timezone}</small></div>}
      {choosing && <>
        <span>Choose a location to save your prayer settings.</span>
        <LocationPicker onChoose={p => update(p)} />
      </>}
      <div className="prayer-buttons">
        <button type="button" onClick={() => { setPending({}); setChoosing(!choosing); }}>{choosing ? 'Cancel' : 'Change location'}</button>
        {place && !active && <button type="button" onClick={() => update(null)}>Forget location</button>}
      </div>
      {error && <small role="alert" className="stg-row-error">{error}</small>}
      {active && <>
        <div className="prayer-times" aria-label="Prayer times today">
          {times.today.map(e => <div key={e.name} className={next?.time === e.time ? 'is-next' : ''}>
            {e.name}<strong>{e.label}</strong>
          </div>)}
          <PrayerEnds sunrise={times.sunrise} midnight={times.midnight} />
        </div>
        <small className="stg-row-hint">Muslim World League · Fajr 18° · Isha 17°. Times follow your chosen location. Asr uses the standard shadow length. Islamic midnight is halfway between sunset and the next Fajr.</small>
        {Math.abs(place.latitude) > 48 && <small className="stg-row-hint">At high latitudes we use twilight-angle limits and, in polar conditions, estimates from a nearby latitude. Check local guidance.</small>}
      </>}
      {(enabled || early) && <>
        <small className="stg-row-hint">Reminders appear while Medvale is open.</small>
        {permission === 'granted' && <small className="stg-row-hint">Browser alerts enabled.</small>}
        <div className="prayer-buttons">
          {permission && permission !== 'granted' && <button type="button" onClick={async () => {
            try { await askForAlerts(Notification); setPermission(Notification.permission); setError(''); }
            catch (err) { setError(err.message); }
          }}>Enable browser alerts</button>}
          <button type="button" onClick={() => downloadCalendar(place, enabled, early)}>Export 30-day calendar</button>
        </div>
        <small className="stg-row-hint">For alerts when Medvale is closed, import the calendar and check its notifications. Turning reminders off here won’t remove imported events.</small>
      </>}
    </div>}
  </div>;
}
