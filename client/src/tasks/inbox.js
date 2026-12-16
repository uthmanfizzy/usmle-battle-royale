import { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import { getToken, subscribeToken } from '../auth';
import { askForAlerts, chime } from './alerts.mjs';
import { SERVER_URL } from '../serverUrl';

const api = SERVER_URL + '/api/task-inbox';
export async function request(path, data, token, method = 'POST') {
  const response = await fetch(api + path, {
    method: data ? method : 'GET',
    headers: {
      ...(data && { 'Content-Type': 'application/json' }),
      ...(token && { Authorization: 'Bearer ' + token }),
    },
    body: data && JSON.stringify(data),
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) {
    const result = await response.json().catch(() => null);
    throw new Error(result?.error || 'Could not save. Please try again.');
  }
  return response.json();
}

const scope = '/task-alerts/';
const deviceKey = 'mv_task_device';
export async function toggleDevice(publicKey, owner, enabled, token) {
  if (!enabled) {
    const registration = await navigator.serviceWorker.getRegistration(scope);
    const subscription = await registration?.pushManager.getSubscription();
    if (subscription) {
      await subscription.unsubscribe();
      await request('/device', { enabled, endpoint: subscription.endpoint }, token);
    }
    localStorage.removeItem(deviceKey);
    return;
  }
  await askForAlerts(Notification);
  const registration = await navigator.serviceWorker.register('/task-alerts.js', { scope });
  const worker = registration.installing || registration.waiting;
  if (!registration.active && worker) await new Promise((resolve, reject) => {
    worker.onstatechange = () => {
      if (worker.state === 'activated') resolve();
      if (worker.state === 'redundant') reject(new Error('Could not enable notifications.'));
    };
  });
  const subscription = await registration.pushManager.subscribe({
    userVisibleOnly: true, applicationServerKey: publicKey,
  });
  if (token !== getToken()) return subscription.unsubscribe();
  await request('/device', { enabled, endpoint: subscription.endpoint }, token);
  localStorage.setItem(deviceKey, owner);
}

export function useInbox(owner) {
  const refreshInbox = useRef(null);
  const [inbox, setInbox] = useState({ items: [] });
  const [alert, setAlert] = useState(null);
  const [error, setError] = useState('');
  const [device, setDevice] = useState(false);
  const pushActive = useRef(false);
  const [token, setToken] = useState(() => owner && getToken());
  useEffect(() => {
    if (!owner) return;
    return subscribeToken(() => {
      if (getToken() === token) return;
      setToken(getToken());
      if (localStorage.getItem(deviceKey) === owner)
        toggleDevice(null, owner, false, token).catch(() => {});
    });
  }, [owner, token]);

  useEffect(() => {
    if (!owner || !token) return;
    let live = true;
    let version = 0;
    const seenKey = 'mv_task_seen:' + owner;
    let previous = {};
    try { previous = JSON.parse(localStorage.getItem(seenKey)) || {}; } catch {}
    let announced;
    const socket = io(SERVER_URL + '/task-inbox', { auth: { token } });
    async function sync(id) {
      const current = ++version;
      if (id) announced = id;
      try {
        const data = await request('', null, token);
        if (!live || current !== version || token !== getToken()) return;
        const pending = data.items.filter(item => !item.done);
        const fresh = pending.find(item => item.id === announced) ||
          pending.find(item => previous[item.id] !== item.reminded_at);
        announced = null;
        // Subscribed devices use the system sound. Otherwise chime once,
        // even when a socket event and a refresh both see the same task.
        if (fresh && previous[fresh.id] !== fresh.reminded_at &&
            (!pushActive.current || window.Notification?.permission !== 'granted')) chime();
        previous = Object.fromEntries(data.items.map(item => [item.id, item.reminded_at]));
        try { localStorage.setItem(seenKey, JSON.stringify(previous)); } catch {}
        setInbox(data);
        setError('');
        setAlert(old => fresh || pending.find(item => item.id === old?.id));
      } catch {
        if (live && current === version) setError('Shared tasks unavailable. Retrying…');
      }
    }
    refreshInbox.current = sync;
    socket.on('connect', () => sync());
    socket.on('changed', sync);
    sync();
    const refresh = () => { if (!document.hidden) sync(); };
    document.addEventListener('visibilitychange', refresh);
    const timer = setInterval(() => { refresh(); }, 30000);
    if (localStorage.getItem(deviceKey) === owner && 'serviceWorker' in navigator)
      navigator.serviceWorker.getRegistration(scope).then(reg => reg?.pushManager.getSubscription())
        .then(sub => { if (live) { pushActive.current = !!sub; setDevice(!!sub); } }).catch(() => {});
    return () => {
      live = false;
      socket.disconnect();
      clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, [owner, token]);

  async function update(path, data) {
    if (!token || token !== getToken()) throw new Error('Sign in again.');
    await request(path, data, token, path === '/link' ? 'POST' : 'PATCH');
    await refreshInbox.current?.();
  }
  return { ...inbox, alert, dismiss: () => setAlert(null), error, update, device,
    toggle: async () => {
      await toggleDevice(inbox.publicKey, owner, !device, token);
      pushActive.current = !device;
      setDevice(!device);
    } };
}
