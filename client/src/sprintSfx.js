import { sfxBus } from './audio';

/**
 * System Sprint's sounds: a starting line, a stopwatch and a crowd that
 * cheers a streak. Synthesised with Web Audio through audio.js's bus, so the
 * app's volume and mute apply. Nothing here loops; every sound is one shot.
 */

function env(g, t, peak, attack, release) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + release);
}

function tone(bus, { at = 0, freq = 660, dur = 0.16, peak = 0.08, type = 'sine', glide = 0, attack = 0.004 }) {
  const { c, out } = bus;
  const t = c.currentTime + at;
  const o = c.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (glide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + glide), t + dur);
  const g = c.createGain();
  env(g, t, peak, attack, dur);
  o.connect(g).connect(out);
  o.start(t);
  o.stop(t + attack + dur + 0.05);
}

/** A short burst of filtered noise: whooshes, snares, the starter's pistol. */
function noise(bus, { at = 0, dur = 0.25, peak = 0.08, from = 400, to = 4000, q = 0.8, type = 'bandpass', attack = 0.01 }) {
  const { c, out } = bus;
  const t = c.currentTime + at;
  const len = Math.max(1, Math.floor(c.sampleRate * (dur + attack + 0.05)));
  const buf = c.createBuffer(1, len, c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource();
  src.buffer = buf;
  const f = c.createBiquadFilter();
  f.type = type;
  f.Q.value = q;
  f.frequency.setValueAtTime(from, t);
  f.frequency.exponentialRampToValueAtTime(Math.max(40, to), t + dur);
  const g = c.createGain();
  env(g, t, peak, attack, dur);
  src.connect(f).connect(g).connect(out);
  src.start(t);
  src.stop(t + attack + dur + 0.05);
}

const play = (fn) => (...args) => {
  const bus = sfxBus();
  if (bus) { try { fn(bus, ...args); } catch { /* audio is a nicety */ } }
};

export const sprintSfx = {
  // Home page and menu taps.
  tap: play((b) => tone(b, { freq: 1180, dur: 0.035, peak: 0.035, type: 'triangle' })),
  hover: play((b) => tone(b, { freq: 1600, dur: 0.02, peak: 0.015, type: 'sine' })),
  // Quick join / create: a rev and a rising whoosh.
  launch: play((b) => {
    noise(b, { dur: 0.45, peak: 0.07, from: 300, to: 5000, q: 1.2 });
    tone(b, { freq: 220, dur: 0.4, peak: 0.05, type: 'sawtooth', glide: 440 });
  }),
  // 3 - 2 - 1 beeps, then GO.
  count: play((b) => tone(b, { freq: 660, dur: 0.16, peak: 0.08, type: 'square' })),
  go: play((b) => {
    tone(b, { freq: 1320, dur: 0.35, peak: 0.09, type: 'square' });
    noise(b, { dur: 0.18, peak: 0.08, from: 2000, to: 600, type: 'highpass', q: 0.5, attack: 0.002 });
  }),
  // A new question sweeps in.
  question: play((b) => {
    noise(b, { dur: 0.22, peak: 0.05, from: 900, to: 4200, q: 1.4 });
    tone(b, { at: 0.06, freq: 740, dur: 0.08, peak: 0.05, type: 'square' });
    tone(b, { at: 0.15, freq: 1110, dur: 0.1, peak: 0.05, type: 'square' });
  }),
  // Answer locked in.
  lock: play((b) => { tone(b, { freq: 520, dur: 0.06, peak: 0.06, type: 'triangle' }); tone(b, { at: 0.04, freq: 780, dur: 0.05, peak: 0.04, type: 'triangle' }); }),
  right: play((b) => {
    tone(b, { freq: 660, dur: 0.1, peak: 0.08, type: 'triangle' });
    tone(b, { at: 0.08, freq: 880, dur: 0.1, peak: 0.08, type: 'triangle' });
    tone(b, { at: 0.16, freq: 1320, dur: 0.22, peak: 0.08, type: 'triangle' });
  }),
  wrong: play((b) => {
    tone(b, { freq: 240, dur: 0.18, peak: 0.08, type: 'sawtooth', glide: -60 });
    tone(b, { at: 0.14, freq: 170, dur: 0.3, peak: 0.08, type: 'sawtooth', glide: -70 });
  }),
  // A streak: the longer it is, the higher the run of notes climbs.
  streak: play((b, n = 3) => {
    const base = 523 * Math.pow(2, Math.min(n - 3, 6) / 12);
    [0, 4, 7, 12].forEach((st, i) => tone(b, { at: 0.2 + i * 0.07, freq: base * Math.pow(2, st / 12), dur: 0.16, peak: 0.06, type: 'square' }));
  }),
  // The last five seconds: a tick, and a heartbeat thump under it.
  tick: play((b) => tone(b, { freq: 1500, dur: 0.03, peak: 0.035, type: 'square' })),
  heartbeat: play((b) => {
    tone(b, { freq: 70, dur: 0.12, peak: 0.16, type: 'sine', glide: -20 });
    tone(b, { at: 0.16, freq: 62, dur: 0.14, peak: 0.12, type: 'sine', glide: -18 });
  }),
  timeUp: play((b) => { tone(b, { freq: 440, dur: 0.5, peak: 0.07, type: 'square', glide: -220 }); }),
  // The answer is shown.
  reveal: play((b) => {
    noise(b, { dur: 0.3, peak: 0.04, from: 5000, to: 800, q: 0.9 });
    tone(b, { freq: 392, dur: 0.18, peak: 0.05, type: 'triangle' });
    tone(b, { at: 0.1, freq: 587, dur: 0.26, peak: 0.05, type: 'triangle' });
  }),
  // Peeking at why an option is wrong.
  peek: play((b) => tone(b, { freq: 900, dur: 0.05, peak: 0.04, type: 'sine', glide: 300 })),
  vote: play((b) => tone(b, { freq: 880, dur: 0.06, peak: 0.05, type: 'triangle' })),
  finish: play((b) => [523, 659, 784, 1047].forEach((f, i) => tone(b, { at: i * 0.11, freq: f, dur: 0.22, peak: 0.08, type: 'triangle' }))),
  fanfare: play((b) => {
    const notes = [[523, 0], [659, 0.12], [784, 0.24], [1047, 0.36], [784, 0.56], [1047, 0.68]];
    notes.forEach(([f, at]) => { tone(b, { at, freq: f, dur: 0.2, peak: 0.07, type: 'square' }); tone(b, { at, freq: f / 2, dur: 0.2, peak: 0.04, type: 'triangle' }); });
    noise(b, { at: 0.68, dur: 0.6, peak: 0.05, from: 3000, to: 8000, type: 'highpass', q: 0.4 });
  }),
};
