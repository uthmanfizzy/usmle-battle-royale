import { useEffect, useRef, useState } from 'react';
import { SERVER_URL } from './serverUrl';

// This is a public endpoint. A simple GET avoids a CORS preflight.
// Keep the request scoped to one navigation, including StrictMode remounts.
async function loadSettings() {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(SERVER_URL + '/api/game-settings', {
      signal: controller.signal, cache: 'no-store',
    });
    if (!response.ok) return null;
    const data = await response.json();
    return data && typeof data === 'object' && !Array.isArray(data) ? data : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

let prepared;
export function preloadOnlineSettings() {
  prepared = { started: Date.now(), request: loadSettings() };
}

// Keep modes hidden until the server confirms which games are enabled.
export function useOnlineSettings() {
  const [settings, setSettings] = useState(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const active = useRef(null);
  useEffect(() => {
    let live = true;
    if (active.current?.attempt !== attempt) {
      const entry = prepared;
      prepared = null;
      const request = !attempt && entry && Date.now() - entry.started < 15000
        ? entry.request : loadSettings();
      active.current = { attempt, request };
    }
    const { request } = active.current;
    request.then(data => {
      if (!live) return;
      if (data) setSettings(data);
      else setFailed(true);
    });
    return () => { live = false; };
  }, [attempt]);

  function retry() {
    setFailed(false);
    setAttempt(n => n + 1);
  }
  return { settings, failed, retry };
}
