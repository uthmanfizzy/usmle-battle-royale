import PrayerEnds from './PrayerEnds';
import { useEffect, useMemo, useState } from 'react';
import { usePrayerSettings } from './preferences';
import { countdown, localDay, timetable } from './times.mjs';
import './prayers.css';
import './dashboard.css';

export default function PrayerTimer({ surface = 'dashboard' }) {
  const settings = usePrayerSettings();
  if (!settings.place || !settings[surface]) return null;
  return <Schedule place={settings.place} surface={surface} />;
}

function Schedule({ place, surface }) {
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
  const { today, upcoming, sunrise, midnight } = useMemo(() => timetable(place, day), [place, day]);
  const next = upcoming.find(event => event.time > now);
  const times = <div className="pt-times" aria-label="Today's prayer times">
    {today.map(event => <div key={event.name} aria-current={event.time === next?.time ? 'time' : undefined}>
      {event.name}<strong>{event.label}</strong>
    </div>)}
    <PrayerEnds sunrise={sunrise} midnight={midnight} />
  </div>;

  if (surface === 'dashboard') {
    return (
      <section className="pt-schedule" aria-label="Prayer times">
        <div className="pt-place">
          <svg viewBox="0 0 32 32" aria-hidden="true" fill="currentColor">
            <path d="M26 22A13 13 0 0 1 10 4a13 13 0 1 0 16 18Z" />
            <path d="m21 4 1.5 5.5L28 11l-5.5 1.5L21 18l-1.5-5.5L14 11l5.5-1.5Z" />
          </svg>
          <div>
            <strong>Prayer times</strong>
            <span title={place.name}>{place.name}</span>
          </div>
        </div>
        {times}
        {next && <div className="pt-until">
          <span>{next.name}{next.tomorrow && ' tomorrow'} in</span>
          <strong role="timer" aria-label={'Time until ' + next.name}>{countdown(next.time - now)}</strong>
        </div>}
      </section>
    );
  }

  const heading = <div className="pt-heading">
    <span className="pt-location" title={place.name}>☾ Prayer times · {place.name}</span>
    {next && <div className="pt-count">
      <span>{next.name} {next.tomorrow && 'tomorrow '}{next.label}</span>
      <strong role="timer" aria-label={'Time until ' + next.name}>{countdown(next.time - now)}</strong>
    </div>}
  </div>;
  return <section className="prayer-timer" aria-label="Prayer times">{heading}{times}</section>;
}
