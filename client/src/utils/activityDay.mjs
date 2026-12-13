export function todayLocal(d = new Date()) {
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
}

export function tomorrow(d) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1);
}

// Move the calendar label independently of changes in the clock.
export function shiftDate(date, days) {
  const d = new Date(date + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

// The API takes one offset and returns exactly 24 hours. On a short day
// discard the overhang. On a long day cover the extra hour with a second
// request and deduplicate the overlap. Apply the same bounds to break notes.
export async function readActivityDay(url, date, headers) {
  const start = Date.parse(date + 'T00:00:00');
  const end = Date.parse(shiftDate(date, 1) + 'T00:00:00');
  const utc = Date.parse(date + 'T00:00:00Z');
  const offsets = [(start - utc) / 60000];
  if (end - start > 86400000) offsets.push((end - utc - 86400000) / 60000);
  const pages = await Promise.all(offsets.map(async tz => {
    const r = await fetch(url + '?date=' + date + '&tz=' + tz, { headers, cache: 'no-store' });
    if (!r.ok) throw new Error('Could not load activity');
    return r.json();
  }));
  const hidden = pages.find(p => p.hidden);
  if (hidden) return { hidden: true, visibility: hidden.visibility, sessions: [] };
  const inDay = iso => Date.parse(iso) >= start && Date.parse(iso) < end;
  const sessions = new Map();
  const notes = {}, kinds = {};
  for (const page of pages) {
    for (const s of page.sessions || []) if (inDay(s.ended_at)) sessions.set(s.id, s);
    for (const [key, note] of Object.entries(page.notes || {})) if (inDay(key)) notes[key] = note;
    for (const [key, kind] of Object.entries(page.kinds || {})) if (inDay(key)) kinds[key] = kind;
  }
  return { ...pages[0], sessions: [...sessions.values()], notes, kinds };
}
