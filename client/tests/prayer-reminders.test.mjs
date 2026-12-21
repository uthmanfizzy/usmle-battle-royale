import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CalculationMethod, Coordinates, PrayerTimes } from 'adhan';
import { alertWindow, timetable, countdown, calendar, clock, localDay, prayers, reminderWindow, schedule, validPlace } from '../src/prayers/times.mjs';

const london = { name: 'London', latitude: 51.507, longitude: -0.128, timezone: 'Europe/London' };
const makkah = { name: 'Makkah', latitude: 21.4225, longitude: 39.8262, timezone: 'Asia/Riyadh' };

test('all five reminders use the Muslim World League preset in the selected city', () => {
  const params = CalculationMethod.MuslimWorldLeague();
  assert.equal(params.fajrAngle, 18);
  assert.equal(params.ishaAngle, 17);
  const expected = new PrayerTimes(new Coordinates(makkah.latitude, makkah.longitude), new Date(2026, 11, 14), params);
  const actual = schedule(makkah, '2026-12-14');
  assert.deepEqual(actual.map(e => e.name), prayers);
  assert.deepEqual(actual.map(e => e.time), prayers.map(name => expected[name.toLowerCase()].getTime()));
  assert.deepEqual(actual.map(e => clock(makkah.timezone, e.time)), ['05:31','12:16','15:20','17:41','18:55']);
});

test('calendar day uses the selected time zone across midnight and DST', () => {
  const time = Date.parse('2026-12-13T22:00:00Z');
  assert.equal(localDay(london.timezone, time), '2026-12-13');
  assert.equal(localDay(makkah.timezone, time), '2026-12-14');
  const before = schedule(london, '2026-03-28')[1].time;
  const after = schedule(london, '2026-03-29')[1].time;
  assert.match(clock(london.timezone, before), /^12:/);
  assert.match(clock(london.timezone, after), /^13:/);
  assert.ok(Math.abs(after - before - 86400000) <= 120000);
});

test('the reminder fires at the scheduled time, tolerates short delays and skips old alerts', () => {
  const times = schedule(london, '2026-12-14');
  for (const prayer of times) {
    assert.deepEqual(reminderWindow(london, prayer.time - 1).next, prayer);
    assert.deepEqual(reminderWindow(london, prayer.time).due, prayer);
    assert.deepEqual(reminderWindow(london, prayer.time + 60000).due, prayer);
    assert.equal(reminderWindow(london, prayer.time + 300000).due, undefined);
  }
  assert.deepEqual(reminderWindow(london, times.at(-1).time).next, schedule(london, '2026-12-15')[0]);
});

test('invalid coordinates and time zones are rejected and high latitudes stay ordered', () => {
  assert.ok(validPlace(london));
  assert.ok(!validPlace({ ...london, latitude: 91 }));
  assert.ok(!validPlace({ ...london, timezone: 'invalid' }));
  for (const day of ['2026-06-21', '2026-12-21']) {
    for (const latitude of [51.507, 69.65, -69.65]) {
      const times = schedule({ ...london, latitude }, day);
      assert.equal(times.length, 5);
      assert.ok(times.every((e,i) => Number.isFinite(e.time) && (!i || e.time > times[i-1].time)));
    }
  }
});

test('calendar exports future prayer alarms in UTC without location data', () => {
  const ics = calendar(london, Date.parse('2026-12-14T00:00:00Z'));
  assert.equal(ics.match(/BEGIN:VALARM/g).length, 150);
  assert.equal(new Set(ics.match(/UID:.+/g)).size, 150);
  assert.match(ics, /DTSTART:20261214T055500Z/);
  assert.doesNotMatch(ics, /London|51\.507/);
});

test('dashboard and menu count down to tomorrow after Isha in the chosen city', () => {
  const day = '2026-12-14';
  const { today, upcoming } = timetable(makkah, day);
  assert.deepEqual(today.map(event => event.name), prayers);
  assert.equal(today[4].label, '18:55');
  const next = upcoming.find(e => e.time > today[4].time);
  assert.equal(next.name, 'Fajr');
  assert.equal(next.tomorrow, true);
  assert.equal(next.time, schedule(makkah, day, 1)[0].time);
  assert.equal(countdown(3600000 + 120000 + 1), '01:02:01');
  assert.equal(countdown(-1000), '00:00:00');
});

test('the timer includes late Isha after the selected city crosses midnight', () => {
  const place = { ...makkah, timezone: 'Asia/Tokyo' };
  const midnight = Date.parse('2026-12-13T15:00:00Z');
  const { upcoming } = timetable(place, localDay(place.timezone, midnight));
  const next = upcoming.find(e => e.time > midnight);
  assert.equal(next.name, 'Isha');
  assert.equal(next.tomorrow, false);
  assert.equal(next.label, '00:55');
});

test('early reminders precede all five prayers and coexist with start alerts', () => {
  const both = { enabled: true, early: true };
  for (const event of schedule(london, '2026-12-14')) {
    const at = event.time - 900000;
    const early = { ...event, at, early: true };
    assert.deepEqual(alertWindow(london, at - 1, both).next, early);
    assert.deepEqual(alertWindow(london, at, both).due, early);
    assert.equal(alertWindow(london, at, both).next.at, event.time);
    assert.equal(alertWindow(london, at + 300000, both).due, undefined);
    assert.equal(alertWindow(london, event.time, both).due.early, false);
    assert.equal(alertWindow(london, event.time, { early: true }).due, undefined);
    assert.equal(alertWindow(london, at, { enabled: true }).due, undefined);
  }
});

test('early-only reminders roll over to Fajr and export the selected alarms', () => {
  const now = Date.parse('2026-12-14T23:30:00Z');
  const next = alertWindow(london, now, { early: true }).next;
  assert.equal(next.name, 'Fajr');
  assert.equal(next.at, schedule(london, '2026-12-15')[0].time - 900000);
  const early = calendar(london, now, { early: true, enabled: false });
  assert.match(early, /TRIGGER:-PT15M/);
  assert.doesNotMatch(early, /TRIGGER:PT0S/);
  const both = calendar(london, now, { early: true, enabled: true });
  assert.match(both, /TRIGGER:-PT15M/);
  assert.match(both, /TRIGGER:PT0S/);
});

test('end times display separately from the five prayer reminders', () => {
  const { sunrise, midnight, upcoming } = timetable(makkah, '2026-12-14');
  assert.equal(sunrise, '06:50');
  assert.equal(midnight, '23:36');
  assert.deepEqual(upcoming.map(e => e.name), [...prayers, ...prayers, ...prayers]);
});

test('Islamic midnight uses the following Fajr across a daylight saving change', () => {
  // London sunset at 18:27 GMT and next Fajr at 04:46 BST (03:46 GMT).
  const { midnight } = timetable(london, '2026-03-28');
  assert.equal(midnight, '23:06');
});
