import { sfxBus } from './audio';

/**
 * System Sprint's sounds — a starting line and a stopwatch. Synthesised with
 * Web Audio through audio.js's bus, so the app's volume and mute apply.
 */

function env(g, t, peak, attack, release) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + release);
}

function tone(bus, { at = 0, freq = 660, dur = 0.16, peak = 0.08, type = 'sine', glide = 0 }) {
  const { c, out } = bus;
  const t = c.currentTime + at;
  const o = c.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (glide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + glide), t + dur);
  const g = c.createGain();
  env(g, t, peak, 0.004, dur);
  o.connect(g).connect(out);
  o.start(t);
  o.stop(t + dur + 0.05);
}

const play = (fn) => (...args) => {
  const bus = sfxBus();
  if (bus) { try { fn(bus, ...args); } catch { /* audio is a nicety */ } }
};

export const sprintSfx = {
  // A new question: two quick rising pips, like a starter's beep.
  question: play((b) => { tone(b, { freq: 740, dur: 0.09, peak: 0.07, type: 'square' }); tone(b, { at: 0.11, freq: 1110, dur: 0.12, peak: 0.07, type: 'square' }); }),
  // Answer locked in.
  lock: play((b) => tone(b, { freq: 520, dur: 0.07, peak: 0.06, type: 'triangle' })),
  right: play((b) => { tone(b, { freq: 660, dur: 0.12, peak: 0.08 }); tone(b, { at: 0.09, freq: 990, dur: 0.18, peak: 0.08 }); }),
  wrong: play((b) => tone(b, { freq: 220, dur: 0.28, peak: 0.08, type: 'sawtooth', glide: -90 })),
  // The last five seconds.
  tick: play((b) => tone(b, { freq: 1500, dur: 0.03, peak: 0.035, type: 'square' })),
  vote: play((b) => tone(b, { freq: 880, dur: 0.06, peak: 0.05, type: 'triangle' })),
  finish: play((b) => [523, 659, 784, 1047].forEach((f, i) => tone(b, { at: i * 0.11, freq: f, dur: 0.22, peak: 0.08, type: 'triangle' }))),
};
