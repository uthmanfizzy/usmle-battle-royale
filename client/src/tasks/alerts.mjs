// Store the attribution as a first line so existing inboxes and old clients
// can read it without a database migration. The full entry is limited to 160.
export function taskText(name, text) {
  const sender = name.trim().replace(/\s+/g, ' ');
  return (sender ? 'From ' + sender + '\n' : '') + text.trim();
}

export function taskSender(task) {
  const match = /^From ([^\r\n]{1,40})\n([\s\S]+)$/.exec(task.body);
  return match ? { name: match[1], text: match[2] } : { name: '', text: task.body };
}

// Invoke from the click handler before waiting for any service worker or API.
export async function askForAlerts(notifications) {
  if (notifications.permission === 'granted') return;
  const result = notifications.permission === 'denied'
    ? 'denied' : await notifications.requestPermission();
  if (result === 'denied') {
    throw new Error('Notifications are blocked. Open site settings beside the address bar, set Notifications to Allow, then try again.');
  }
  if (result !== 'granted') {
    throw new Error('Permission wasn’t granted. Try again and choose Allow. In Chrome, look for the bell beside the address bar.');
  }
}

// Browsers require a user gesture before audio can start. Share one context
// across route changes and resume it after browser or OS suspension.
let context;
function unlock() {
  try {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!Audio) return;
    if (!context || context.state === 'closed') context = new Audio();
    if (context.state !== 'running') context.resume().catch(() => {});
  } catch { /* Visual reminders still work without Web Audio. */ }
}

export function listenForAudio() {
  const gestures = ['pointerdown', 'keydown', 'click'];
  for (const event of gestures) window.addEventListener(event, unlock, true);
  return () => {
    for (const event of gestures) window.removeEventListener(event, unlock, true);
  };
}

// A paused context (background tab, OS sleep) is resumed first, so the ping
// still sounds as long as the page was clicked once since it loaded.
export async function chime() {
  if (!context || context.state === 'closed') return;
  if (context.state !== 'running') {
    try { await Promise.race([context.resume(), new Promise(r => setTimeout(r, 1500))]); } catch { /* blocked */ }
    if (context.state !== 'running') return;
  }
  // Coalesce duplicate socket events and simultaneous reminders across tabs.
  try {
    const last = Number(localStorage.getItem('mv_task_chime'));
    if (Date.now() - last < 900) return;
    localStorage.setItem('mv_task_chime', String(Date.now()));
  } catch { /* Storage can be disabled. */ }
  try {
    [659.25, 987.77].forEach((frequency, i) => {
      const start = context.currentTime + i * 0.14;
      const tone = context.createOscillator();
      const volume = context.createGain();
      tone.frequency.value = frequency;
      volume.gain.setValueAtTime(0, start);
      volume.gain.linearRampToValueAtTime(0.13, start + 0.012);
      volume.gain.exponentialRampToValueAtTime(0.0001, start + 0.48);
      tone.connect(volume);
      volume.connect(context.destination);
      tone.start(start);
      tone.stop(start + 0.5);
    });
  } catch { /* Audio loss must never interrupt task delivery. */ }
}

// A system notification as well, for when Medvale is in a background tab.
export function systemNotify(title, body, tag) {
  try {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    const n = new Notification(title, { body, tag, renotify: true });
    n.onclick = () => { window.focus(); n.close(); };
  } catch { /* Some mobile browsers only allow this from a service worker. */ }
}

// Ask once, from the click that sets a reminder (browsers need a gesture).
export function offerNotifications() {
  try {
    if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission().catch(() => {});
  } catch { /* unsupported */ }
}
