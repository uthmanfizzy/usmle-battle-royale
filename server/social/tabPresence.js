const PRESENCE_TTL_MS = 150 * 1000;
const FOREGROUND_TTL_MS = 45 * 1000; // Three missed 15s heartbeats.
/** Live view of a user's tabs: { beat, idle, activity, since }, { beat, gone } or null. */
function tabPresence(entry, now) {
  if (!entry) return null;
  let latest = null, visible = null;
  for (const [id, t] of entry.tabs) {
    if (now - t.beat >= (t.hidden ? PRESENCE_TTL_MS : FOREGROUND_TTL_MS)) { entry.tabs.delete(id); continue; }
    if (!latest || t.beat > latest.beat) latest = t;
    if (!t.hidden && (!visible || t.beat > visible.beat)) visible = t;
  }
  if (!latest) return { beat: entry.lastBeat || 0, gone: true };
  const shown = visible || latest;   // what's on screen, else the last tab used
  return { beat: latest.beat, idle: !visible, activity: shown.activity, since: shown.since };
}

module.exports = { tabPresence, PRESENCE_TTL_MS };
