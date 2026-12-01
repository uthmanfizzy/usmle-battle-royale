import { sfxBus } from './audio';
import { sfxEnabled } from './minigameSfx';

/**
 * HY Blitz's own sounds: an electric quiz-show buzzer set.
 *
 * Synthesised with Web Audio (no files) and routed through audio.js's bus, so
 * the app's volume and mute govern them. The minigames' 🔊 switch
 * (SfxToggle / minigameSfx) turns them off too. Kept short: a 30-card buzzer
 * race fires dozens of them.
 */

function env(g, t, peak, attack, release) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + release);
}

function tone(bus, { at = 0, freq = 440, to = null, dur = 0.2, peak = 0.1, type = 'sine', attack = 0.006 }) {
  const { c, out } = bus;
  const t = c.currentTime + at;
  const o = c.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  const g = c.createGain();
  env(g, t, peak, attack, dur);
  o.connect(g).connect(out);
  o.start(t);
  o.stop(t + attack + dur + 0.05);
}

/** A filtered noise burst: whooshes and swishes. */
function noise(bus, { at = 0, dur = 0.25, peak = 0.08, from = 600, to = 3000, q = 1.2 }) {
  const { c, out } = bus;
  const t = c.currentTime + at;
  const len = Math.max(1, Math.floor(c.sampleRate * (dur + 0.05)));
  const buf = c.createBuffer(1, len, c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource();
  src.buffer = buf;
  const bp = c.createBiquadFilter();
  bp.type = 'bandpass';
  bp.Q.value = q;
  bp.frequency.setValueAtTime(from, t);
  bp.frequency.exponentialRampToValueAtTime(to, t + dur);
  const g = c.createGain();
  env(g, t, peak, 0.02, dur);
  src.connect(bp).connect(g).connect(out);
  src.start(t);
  src.stop(t + dur + 0.06);
}

const play = (fn) => (...args) => {
  if (!sfxEnabled()) return;
  const bus = sfxBus();
  if (!bus) return;
  try { fn(bus, ...args); } catch { /* audio is a nicety */ }
};

export const hybSfx = {
  /** Someone joins the lobby: a bright two-note blip. */
  join: play((bus) => {
    tone(bus, { freq: 660, dur: 0.12, peak: 0.08, type: 'triangle' });
    tone(bus, { at: 0.08, freq: 990, dur: 0.18, peak: 0.08, type: 'triangle' });
  }),
  /** The game starts: a rising power-up sweep and a chord. */
  start: play((bus) => {
    tone(bus, { freq: 220, to: 880, dur: 0.45, peak: 0.06, type: 'sawtooth' });
    noise(bus, { dur: 0.45, peak: 0.05, from: 400, to: 5000 });
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(bus, { at: 0.35 + i * 0.06, freq: f, dur: 0.5, peak: 0.07, type: 'triangle' }));
  }),
  /** A new card lands: a quick whoosh. */
  card: play((bus) => {
    noise(bus, { dur: 0.22, peak: 0.07, from: 500, to: 4000, q: 0.9 });
    tone(bus, { at: 0.05, freq: 880, to: 1320, dur: 0.12, peak: 0.04, type: 'sine' });
  }),
  /** You buzzed first: the big game-show buzzer. */
  buzzMine: play((bus) => {
    tone(bus, { freq: 155, dur: 0.42, peak: 0.12, type: 'square', attack: 0.004 });
    tone(bus, { freq: 233, dur: 0.42, peak: 0.07, type: 'sawtooth', attack: 0.004 });
    tone(bus, { at: 0.02, freq: 1046.5, dur: 0.25, peak: 0.05, type: 'triangle' });
  }),
  /** Someone else buzzed: you are locked out (a short clunk). */
  lockout: play((bus) => {
    tone(bus, { freq: 300, to: 140, dur: 0.16, peak: 0.08, type: 'square' });
  }),
  /** The arbiter's screen: a buzz came in (a bell). */
  buzzIn: play((bus) => {
    [880, 1318.5].forEach((f, i) => tone(bus, { at: i * 0.07, freq: f, dur: 0.35, peak: 0.08, type: 'sine' }));
  }),
  /** Got it: a rising arpeggio, with a sparkle on a streak. */
  right: play((bus, streak = 1) => {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(bus, { at: i * 0.06, freq: f, dur: 0.32, peak: 0.08, type: 'triangle' }));
    if (streak >= 3) [1318.5, 1568, 2093].forEach((f, i) => tone(bus, { at: 0.28 + i * 0.05, freq: f, dur: 0.25, peak: 0.04, type: 'sine' }));
  }),
  /** Close: a "so near" wobble, two notes. */
  close: play((bus) => {
    tone(bus, { freq: 587.33, dur: 0.18, peak: 0.08, type: 'triangle' });
    tone(bus, { at: 0.13, freq: 554.37, dur: 0.3, peak: 0.08, type: 'triangle' });
  }),
  /** Missed: a falling "wah-wah". */
  miss: play((bus) => {
    tone(bus, { freq: 311, to: 233, dur: 0.28, peak: 0.08, type: 'sawtooth' });
    tone(bus, { at: 0.26, freq: 233, to: 155, dur: 0.4, peak: 0.08, type: 'sawtooth' });
  }),
  /** The arbiter skips the card. */
  skip: play((bus) => {
    noise(bus, { dur: 0.16, peak: 0.06, from: 3000, to: 600 });
  }),
  /** A hint is revealed: a magic sparkle. */
  hint: play((bus) => {
    [1568, 2093, 2637, 3136].forEach((f, i) => tone(bus, { at: i * 0.05, freq: f, dur: 0.22, peak: 0.04, type: 'sine' }));
  }),
  /** A card is flagged: a soft paper flap. */
  flag: play((bus) => {
    noise(bus, { dur: 0.1, peak: 0.07, from: 1800, to: 900, q: 2 });
    tone(bus, { at: 0.05, freq: 520, dur: 0.12, peak: 0.05, type: 'triangle' });
  }),
  /** The last seconds of the countdown. */
  tick: play((bus, left = 3) => {
    tone(bus, { freq: left <= 1 ? 1400 : 1000, dur: 0.05, peak: 0.07, type: 'square', attack: 0.002 });
  }),
  /** Time is up. */
  timeUp: play((bus) => {
    tone(bus, { freq: 196, dur: 0.5, peak: 0.08, type: 'square' });
    tone(bus, { freq: 185, dur: 0.5, peak: 0.06, type: 'square' });
  }),
  /** End of the game: a fanfare (won) or a gentle cadence. */
  finish: play((bus, won = true) => {
    const notes = won ? [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5] : [392, 523.25, 659.25];
    notes.forEach((f, i) => tone(bus, { at: i * 0.11, freq: f, dur: i === notes.length - 1 ? 0.7 : 0.18, peak: 0.08, type: 'triangle' }));
    if (won) noise(bus, { at: 0.55, dur: 0.6, peak: 0.04, from: 3000, to: 8000 });
  }),
};
