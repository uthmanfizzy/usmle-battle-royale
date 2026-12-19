import { useEffect, useRef } from 'react';
import { getToken } from './auth';

// "Online, and studying what" — shown to friends on the Friends page.
//
// Every signed-in tab sends a small heartbeat to the server every 15s saying
// which study mode (if any) is on screen. Study pages declare themselves with
// useStudyActivity(); when several are mounted at once (Medworld's subject page
// with its game on top) the most recently mounted one wins, and unmounting
// falls back to the one underneath.

import { SERVER_URL } from './serverUrl';
const BEAT_MS = 15000;

const stack = [];            // [{ key, activity }]
let nextKey = 1;
let timer = null;

const current = () => (stack.length ? stack[stack.length - 1].activity : null);

// One id per open tab, so a background tab can't hide the one in front: the
// server reads someone as "idle" only when every tab they have open is hidden.
const TAB_ID = Math.random().toString(36).slice(2, 12);

// Away = the tab is hidden (minimised, another tab in front) or the window has
// lost focus (clicked into another app or window).
const isAway = () => document.hidden || (typeof document.hasFocus === 'function' && !document.hasFocus());

function beat(closing = false) {
  const token = getToken();
  if (!token) return;
  fetch(`${SERVER_URL}/api/presence/heartbeat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ activity: current(), tab: TAB_ID, hidden: isAway(), closing }),
    keepalive: true,
  }).catch(() => {});
}

// A change of activity goes out straight away (debounced a moment, so a page
// that mounts and immediately refines its detail sends once).
let soon = null;
function beatSoon() {
  clearTimeout(soon);
  soon = setTimeout(() => beat(), 400);
}

export function startPresenceHeartbeat() {
  if (timer) return () => {};
  beat();
  timer = setInterval(() => beat(), BEAT_MS);
  // Going to the background and coming back both report at once, so friends
  // see Idle / Online flip without waiting for the next beat.
  const onVisible = () => beat();
  // Focus can flicker (a dialog, an alert), so focus changes report a moment
  // later, once things settle.
  const onFocusChange = () => beatSoon();
  const onLeave = () => { clearTimeout(soon); beat(true); };
  document.addEventListener('visibilitychange', onVisible);
  window.addEventListener('focus', onFocusChange);
  window.addEventListener('blur', onFocusChange);
  window.addEventListener('pagehide', onLeave);
  window.addEventListener('pageshow', onVisible);
  return () => {
    clearInterval(timer);
    timer = null;
    document.removeEventListener('visibilitychange', onVisible);
    window.removeEventListener('focus', onFocusChange);
    window.removeEventListener('blur', onFocusChange);
    window.removeEventListener('pagehide', onLeave);
    window.removeEventListener('pageshow', onVisible);
  };
}

/**
 * Declare what this screen is studying while it is mounted.
 * `label` is the mode ("Medworld"), `detail` the subject/deck/level.
 * Pass a null label to declare nothing.
 */
export function useStudyActivity(label, detail = null, mode = null) {
  // One stack slot for the component's whole life, updated in place, so a
  // page underneath refining its detail never jumps above the game on top.
  const keyRef = useRef(0);
  if (!keyRef.current) keyRef.current = nextKey++;
  useEffect(() => {
    const key = keyRef.current;
    return () => {
      const i = stack.findIndex(e => e.key === key);
      if (i !== -1) { stack.splice(i, 1); beatSoon(); }
    };
  }, []);
  useEffect(() => {
    const key = keyRef.current;
    const i = stack.findIndex(e => e.key === key);
    if (!label) {
      if (i !== -1) { stack.splice(i, 1); beatSoon(); }
      return;
    }
    const activity = { mode: mode || null, label, detail: detail || null };
    if (i === -1) stack.push({ key, activity });
    else stack[i] = { key, activity };
    beatSoon();
  }, [label, detail, mode]);
}
