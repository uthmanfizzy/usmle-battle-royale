import { CalculationMethod, Coordinates, HighLatitudeRule, PrayerTimes } from 'adhan';

export const prayers = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];

export function validPlace(place) {
  if (!place || !place.name || !place.timezone || !Number.isFinite(place.latitude) ||
      !Number.isFinite(place.longitude) || Math.abs(place.latitude) > 90 || Math.abs(place.longitude) > 180) return false;
  try { new Intl.DateTimeFormat('en', { timeZone: place.timezone }); return true; }
  catch { return false; }
}

export function localDay(timezone, now) {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: timezone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
}

export function clock(timezone, time) {
  return new Intl.DateTimeFormat('en-GB', { timeZone: timezone, hour: '2-digit', minute: '2-digit' }).format(time);
}

// Adhan reads calendar fields in the device zone and returns UTC instants.
// Supply the selected city's date, even if it is already tomorrow there.
export function schedule(place, day, offset = 0) {
  return dailyTimes(place, day, offset).events;
}

function dailyTimes(place, day, offset = 0) {
  const [y, m, d] = day.split('-').map(Number);
  const date = new Date(y, m - 1, d + offset, 12);
  const params = CalculationMethod.MuslimWorldLeague();
  params.highLatitudeRule = HighLatitudeRule.TwilightAngle;
  // In polar conditions move equatorward until both sunrise/sunset and
  // a valid afternoon shadow exist. Keep the original date and longitude.
  for (let lat = place.latitude; ; lat -= Math.sign(lat) * 0.5) {
    const times = new PrayerTimes(new Coordinates(lat, place.longitude), date, params);
    const events = prayers.map(name => ({ name, time: times[name.toLowerCase()].getTime() }));
    if (Math.abs(lat) <= 60 || events.every((e, i) => Number.isFinite(e.time) && (!i || e.time > events[i - 1].time))) {
      return {
        events: events.filter(e => Number.isFinite(e.time)),
        sunrise: times.sunrise.getTime(),
        sunset: times.sunset.getTime(),
      };
    }
  }
}

// Include yesterday's Isha if it falls after midnight. Wake-ups more than
// five minutes late skip the expired alert instead of replaying a backlog.
export function reminderWindow(place, now) {
  const day = localDay(place.timezone, now);
  const events = [-1, 0, 1].flatMap(n => schedule(place, day, n))
    .filter(e => Number.isFinite(e.time)).sort((a, b) => a.time - b.time);
  return {
    due: events.find(e => e.time <= now && now - e.time < 300000),
    next: events.find(e => e.time > now),
  };
}

const LEAD = 15 * 60000;

// Keep the prayer time for display and use a separate instant for delivery.
// Shifting the lookup clock also handles alerts across the city's midnight.
export function alertWindow(place, now, { enabled, early }) {
  const alerts = [];
  for (const lead of [0, LEAD]) {
    if (!(lead ? early : enabled)) continue;
    const { due, next } = reminderWindow(place, now + lead);
    for (const event of [due, next]) {
      if (event) alerts.push({ ...event, at: event.time - lead, early: lead > 0 });
    }
  }
  alerts.sort((a, b) => a.at - b.at);
  return {
    due: alerts.filter(event => event.at <= now).at(-1),
    next: alerts.find(event => event.at > now),
  };
}

// A local calendar import is optional for reminders when the app is closed.
export function calendar(place, now, { enabled = true, early = false } = {}) {
  const day = localDay(place.timezone, now);
  const stamp = t => new Date(t).toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Medvale//Prayer reminders//EN'];
  for (let n = 0; n < 30; n++) {
    for (const { name, time } of schedule(place, day, n)) {
      if (!Number.isFinite(time) || time < now) continue;
      lines.push('BEGIN:VEVENT', 'UID:' + name + '-' + time + '@medvale', 'DTSTAMP:' + stamp(now),
        'DTSTART:' + stamp(time), 'DURATION:PT5M', 'SUMMARY:' + name + ' prayer', 'TRANSP:TRANSPARENT');
      if (early && time - LEAD >= now) lines.push('BEGIN:VALARM', 'ACTION:DISPLAY', 'TRIGGER:-PT15M',
        'DESCRIPTION:' + name + ' in 15 minutes', 'END:VALARM');
      if (enabled) lines.push('BEGIN:VALARM', 'ACTION:DISPLAY', 'TRIGGER:PT0S',
        'DESCRIPTION:Time for ' + name, 'END:VALARM');
      lines.push('END:VEVENT');
    }
  }
  return [...lines, 'END:VCALENDAR', ''].join('\r\n');
}

// Keep the displayed day separate from the next event. In summer yesterday's
// Isha can still be ahead, and after Isha the next event is tomorrow's Fajr.
export function timetable(place, day) {
  const { events: today, sunrise, sunset } = dailyTimes(place, day);
  const tomorrow = schedule(place, day, 1);
  // Average absolute instants so the midpoint follows daylight saving changes.
  const midnight = (sunset + tomorrow.find(e => e.name === 'Fajr')?.time) / 2;
  const upcoming = [...schedule(place, day, -1), ...today, ...tomorrow]
    .sort((a, b) => a.time - b.time);
  return {
    sunrise: Number.isFinite(sunrise) ? clock(place.timezone, sunrise) : null,
    midnight: Number.isFinite(midnight) ? clock(place.timezone, midnight) : null,
    today: today.map(event => ({ ...event, label: clock(place.timezone, event.time) })),
    upcoming: upcoming.map(event => ({
      ...event, label: clock(place.timezone, event.time),
      tomorrow: localDay(place.timezone, event.time) > day,
    })),
  };
}

export function countdown(milliseconds) {
  const seconds = Math.max(0, Math.ceil(milliseconds / 1000));
  return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
    .map(n => String(n).padStart(2, '0')).join(':');
}
