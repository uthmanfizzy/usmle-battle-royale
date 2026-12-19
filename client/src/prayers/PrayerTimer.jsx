import { useEffect, useMemo, useState } from 'react';
import { usePrayerSettings } from './preferences';
import { countdown, localDay, timetable } from './times.mjs';
import './prayers.css';

export default function PrayerTimer({ surface = 'dashboard', floating = false }) {
  const settings = usePrayerSettings();
  if (!settings.place || !settings[surface]) return null;
  return <Schedule place={settings.place} floating={floating} />;
}

function Schedule({ place, floating }) {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    let timer;
    function tick() {
      clearTimeout(timer);
      if (document.hidden) return;
      const time = Date.now();
      setNow(time);
      timer = setTimeout(tick, 1000 - time % 1000);
    }
    tick();
    document.addEventListener('visibilitychange', tick);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', tick);
    };
  }, []);
  const day = localDay(place.timezone, now);
  const { today, upcoming } = useMemo(() => timetable(place, day), [place, day]);
  const next = upcoming.find(event => event.time > now);
  const heading = <div className="pt-heading">
    <span className="pt-location" title={place.name}>☾ Prayer times · {place.name}</span>
    {next && <div className="pt-count">
      <span>{next.name} {next.tomorrow && 'tomorrow '}{next.label}</span>
      <strong role="timer" aria-label={'Time until ' + next.name}>{countdown(next.time - now)}</strong>
    </div>}
  </div>;
  const times = <div className="pt-times" aria-label="Today's prayer times">
    {today.map(event => <div key={event.name} aria-current={event.time === next?.time ? 'time' : undefined}>
      {event.name}<strong>{event.label}</strong>
    </div>)}
  </div>;

  // The illustrated dashboards fill the viewport with a fixed scene.
  if (floating) return <details className="prayer-timer pt-floating">
    <summary>{heading}</summary>{times}
  </details>;
  return <section className="prayer-timer" aria-label="Prayer times">{heading}{times}</section>;
}
