import { sfxBus } from '../../audio';

/**
 * Anki page sounds. Synthesised (no files), routed through audio.js's bus so
 * the app-wide mute and volume govern them, then through this page's own gain
 * so the student's Anki volume and toggles apply on top.
 *
 * The palette is glassy and soft: sine and triangle partials, short
 * envelopes, nothing that competes with reading.
 */

let local = null; // { c, gain, out }
let settings = { enabled: true, ui: true, volume: 0.7 };
let lastHover = 0;

export function configureSfx(next) {
  settings = { ...settings, ...next };
  if (local) local.gain.gain.value = settings.volume;
  if (ambient) ambient.master.gain.setTargetAtTime(settings.enabled ? AMBIENT_LEVEL * settings.volume : 0, ambient.c.currentTime, 0.4);
}

function bus() {
  if (!settings.enabled) return null;
  const b = sfxBus();
  if (!b) return null;
  if (!local || local.c !== b.c || local.out !== b.out) {
    const gain = b.c.createGain();
    gain.gain.value = settings.volume;
    gain.connect(b.out);
    local = { c: b.c, gain, out: b.out };
  }
  return { c: local.c, out: local.gain };
}

function env(g, t, peak, attack, release) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + release);
}

function tone({ c, out }, { at = 0, freq, dur = 0.2, peak = 0.08, type = 'sine', glide = 0, attack = 0.006, pan = 0 }) {
  const t = c.currentTime + at;
  const o = c.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (glide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + glide), t + dur);
  const g = c.createGain();
  env(g, t, peak, attack, dur);
  let node = o.connect(g);
  if (pan && c.createStereoPanner) {
    const p = c.createStereoPanner();
    p.pan.value = pan;
    node = node.connect(p);
  }
  node.connect(out);
  o.start(t);
  o.stop(t + attack + dur + 0.05);
}

function bell(b, { at = 0, freq, dur = 0.6, peak = 0.06, pan = 0 }) {
  for (const [m, a] of [[1, 1], [2.01, 0.35], [3.02, 0.12], [4.2, 0.05]]) {
    tone(b, { at, freq: freq * m, dur: dur / Math.sqrt(m), peak: peak * a, pan });
  }
}

function noise({ c, out }, { at = 0, dur = 0.3, from = 400, to = 2400, peak = 0.05, q = 0.8 }) {
  const t = c.currentTime + at;
  const buf = c.createBuffer(1, Math.floor(c.sampleRate * dur), c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const s = c.createBufferSource();
  s.buffer = buf;
  const f = c.createBiquadFilter();
  f.type = 'bandpass';
  f.Q.value = q;
  f.frequency.setValueAtTime(from, t);
  f.frequency.exponentialRampToValueAtTime(to, t + dur);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + dur * 0.4);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f).connect(g).connect(out);
  s.start(t);
  s.stop(t + dur + 0.05);
}

const play = (fn, { ui = false } = {}) => (...args) => {
  if (ui && !settings.ui) return;
  const b = bus();
  if (!b) return;
  try { fn(b, ...args); } catch { /* audio is a nicety */ }
};

// C major pentatonic, two octaves: every chime lands in key with the others.
const PENTA = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];

export const sfx = {
  /** 34 — a barely-there tonal tick. Throttled so sweeping across cards is not a drumroll. */
  hover: play((b) => {
    const now = performance.now();
    if (now - lastHover < 70) return;
    lastHover = now;
    tone(b, { freq: 1760, dur: 0.035, peak: 0.012, type: 'sine' });
  }, { ui: true }),

  /** 35 — a tactile click: a tiny pitched tap over a soft transient. */
  click: play((b) => {
    tone(b, { freq: 520, dur: 0.05, peak: 0.05, type: 'triangle', glide: -180 });
    noise(b, { dur: 0.03, from: 3000, to: 5000, peak: 0.015, q: 2 });
  }, { ui: true }),

  /** 38 — a soft airy whoosh for moving between screens and cards. */
  whoosh: play((b, dir = 1) => {
    noise(b, { dur: 0.32, from: dir > 0 ? 500 : 2600, to: dir > 0 ? 2600 : 500, peak: 0.035, q: 0.6 });
  }),

  /** Card flip: a papery swish with a gentle lift. */
  flip: play((b) => {
    noise(b, { dur: 0.22, from: 900, to: 3200, peak: 0.03, q: 1.2 });
    tone(b, { at: 0.04, freq: 392, dur: 0.12, peak: 0.02, type: 'sine', glide: 200 });
  }),

  /** 39 — a delicate shimmer as the answer comes into focus. */
  reveal: play((b) => {
    [6, 7, 5, 7].forEach((i, n) => tone(b, { at: 0.05 + n * 0.045, freq: PENTA[i], dur: 0.22, peak: 0.016, pan: (n % 2 ? 0.3 : -0.3) }));
  }),

  /** 36 — a pleasant crystalline chime; brighter the better you knew it. */
  correct: play((b, level = 1) => {
    const steps = level >= 3 ? [2, 4, 5, 7] : level === 2 ? [2, 4, 5] : [2, 4];
    steps.forEach((i, n) => bell(b, { at: n * 0.07, freq: PENTA[i], dur: 0.7, peak: 0.045 }));
  }),

  /** 37 — a gentle low tone: information, not punishment. */
  incorrect: play((b, level = 1) => {
    tone(b, { freq: 196, dur: 0.32, peak: 0.06, type: 'triangle', glide: -40 });
    if (level >= 2) tone(b, { at: 0.12, freq: 146.83, dur: 0.38, peak: 0.05, type: 'sine', glide: -20 });
  }),

  /** Streak tick: a rising pluck that climbs with the streak. */
  streak: play((b, n = 1) => {
    const f = PENTA[Math.min(PENTA.length - 1, 2 + (n % 6))] * 2;
    tone(b, { freq: f, dur: 0.18, peak: 0.03, type: 'triangle' });
    tone(b, { at: 0.06, freq: f * 1.5, dur: 0.22, peak: 0.02 });
  }),

  /** 40 — a celebratory chime for a badge. */
  achievement: play((b) => {
    [0, 2, 4, 5, 7].forEach((i, n) => bell(b, { at: n * 0.09, freq: PENTA[i], dur: 0.9, peak: 0.05, pan: (n - 2) * 0.2 }));
    noise(b, { at: 0.35, dur: 0.6, from: 4000, to: 9000, peak: 0.012, q: 0.5 });
  }),

  /** 41 — a short musical flourish at the end of a session. */
  complete: play((b) => {
    const chord = [261.63, 329.63, 392, 523.25];
    chord.forEach((f, n) => tone(b, { at: n * 0.08, freq: f, dur: 1.4, peak: 0.035, type: 'triangle', attack: 0.02 }));
    [4, 5, 7].forEach((i, n) => bell(b, { at: 0.45 + n * 0.12, freq: PENTA[i], dur: 1.1, peak: 0.045 }));
  }),
};

// ── 42 — ambient atmosphere ────────────────────────────────────────────────
// A slow, warm pad: two detuned voices per note of an open fifth, low-passed,
// breathing on an LFO. Very quiet; off unless the student turns it on.
const AMBIENT_LEVEL = 0.05;
let ambient = null;

export function startAmbient() {
  if (ambient) return;
  const b = sfxBus();
  if (!b) return;
  const { c } = b;
  const master = c.createGain();
  master.gain.value = 0.0001;
  const lp = c.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 700;
  lp.Q.value = 0.4;
  master.connect(b.out);
  lp.connect(master);
  const lfo = c.createOscillator();
  lfo.frequency.value = 0.06;
  const lfoGain = c.createGain();
  lfoGain.gain.value = 260;
  lfo.connect(lfoGain).connect(lp.frequency);
  lfo.start();
  const voices = [];
  for (const f of [110, 164.81, 220, 329.63]) {
    for (const det of [-6, 6]) {
      const o = c.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = f;
      o.detune.value = det;
      const g = c.createGain();
      g.gain.value = f > 200 ? 0.08 : 0.14;
      o.connect(g).connect(lp);
      o.start();
      voices.push(o);
    }
  }
  ambient = { c, master, voices, lfo };
  master.gain.setTargetAtTime(settings.enabled ? AMBIENT_LEVEL * settings.volume : 0, c.currentTime, 1.5);
}

export function stopAmbient() {
  if (!ambient) return;
  const a = ambient;
  ambient = null;
  a.master.gain.setTargetAtTime(0.0001, a.c.currentTime, 0.5);
  setTimeout(() => {
    try { a.voices.forEach(v => v.stop()); a.lfo.stop(); a.master.disconnect(); } catch { /* already gone */ }
  }, 2500);
}
