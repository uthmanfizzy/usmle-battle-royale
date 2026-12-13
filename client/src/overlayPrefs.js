import { useSyncExternalStore } from 'react';

// Which floating helpers show on screen, chosen in the menu circle and kept
// in this browser. Turning one off only hides its button: the menu still
// opens it, and task reminders still fire.
const KEY = 'mv_overlay_prefs_v1';
const DEFAULTS = { tasks: true, cardCircle: false };
const EVT = 'mv-overlay-prefs';

let cache = null;
function read() {
  if (cache) return cache;
  try { cache = { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { cache = { ...DEFAULTS }; }
  return cache;
}

export function setOverlayPref(name, value) {
  cache = { ...read(), [name]: value };
  try { localStorage.setItem(KEY, JSON.stringify(cache)); } catch { /* private mode */ }
  window.dispatchEvent(new Event(EVT));
}

function subscribe(fn) {
  const onStorage = (e) => { if (e.key === KEY) { cache = null; fn(); } };
  window.addEventListener(EVT, fn);
  window.addEventListener('storage', onStorage);
  return () => { window.removeEventListener(EVT, fn); window.removeEventListener('storage', onStorage); };
}

export function useOverlayPrefs() {
  return useSyncExternalStore(subscribe, read);
}

/** Open the Everyday Tasks panel from anywhere (e.g. the menu circle). */
export const OPEN_TASKS = 'mv-open-tasks';

// The menu circle's Tasks tab hands Everyday Tasks a spot to draw its list
// in (or null to take it back). Kept here too for a list that mounts later.
export const DOCK_TASKS = 'mv-dock-tasks';
let dock = null;
export const getTasksDock = () => dock;
export function dockTasks(el) {
  dock = el;
  window.dispatchEvent(new CustomEvent(DOCK_TASKS, { detail: el }));
}
