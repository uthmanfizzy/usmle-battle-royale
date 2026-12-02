import { sfxBus } from './audio';

/**
 * MW Concise sounds. Synthesised (no files), routed through audio.js's bus,
 * and controlled from MW Concise's own settings (useUwcPrefs):
 *   soundOn      master switch
 *   volume       0–100
 *   soundStyle   'soft' (marimba and felt piano), 'chime' (glassy bells),
 *                'arcade' (bright monitor beeps)
 *   sfxAnswer    right / wrong / streak / block start and finish
 *   sfxClock     last-seconds ticks and time-up
 *   sfxTaps      taps, clue pop-ups, highlighter, cross-out, recall cards
 *
 * Same calls as hydSfx (card, tap, correct, wrong, streak, tick, timeUp,
 * next, start, complete) plus reveal, flip, rate, mark and cross.
 */

const cfg = { soundOn: true, volume: 70, soundStyle: 'soft', sfxAnswer: true, sfxClock: true, sfxTaps: true };
export function setUwcSound(prefs) {
  for (const k of Object.keys(cfg)) if (prefs && prefs[k] !== undefined) cfg[k] = prefs[k];
}

function env(g, t, peak, attack, release) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + release);
}

function tone({ c, out }, { at = 0, freq, dur = 0.2, peak = 0.1, type = 'sine', glide = 0, attack = 0.006 }) {
  const t = c.currentTime + at;
  const o = c.createOscillator(); o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (glide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + glide), t + dur);
  const g = c.createGain(); env(g, t, peak, attack, dur);
  o.connect(g).connect(out);
  o.start(t); o.stop(t + attack + dur + 0.05);
}

// A struck note in the chosen style.
function note(bus, { at = 0, freq, dur = 0.4, peak = 0.08 }) {
  if (cfg.soundStyle === 'arcade') {
    tone(bus, { at, freq, dur: Math.min(dur, 0.12), peak: peak * 0.8, type: 'square' });
  } else if (cfg.soundStyle === 'chime') {
    for (const [m, a] of [[1, 1], [2.76, 0.35], [5.4, 0.12]]) tone(bus, { at, freq: freq * m, dur: dur * 1.4, peak: peak * a });
  } else {
    // soft: a marimba-like body (fundamental + quick 4th partial)
    tone(bus, { at, freq, dur, peak, type: 'sine', attack: 0.004 });
    tone(bus, { at, freq: freq * 4, dur: dur * 0.18, peak: peak * 0.25, type: 'sine', attack: 0.002 });
  }
}

function noise({ c, out }, { at = 0, dur = 0.2, freq = 1200, peak = 0.05, sweep = 2 }) {
  const t = c.currentTime + at;
  const b = c.createBuffer(1, Math.floor(c.sampleRate * dur), c.sampleRate);
  const d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const s = c.createBufferSource(); s.buffer = b;
  const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.setValueAtTime(freq, t);
  f.frequency.exponentialRampToValueAtTime(freq * sweep, t + dur);
  const g = c.createGain(); env(g, t, peak, 0.015, dur);
  s.connect(f).connect(g).connect(out);
  s.start(t); s.stop(t + dur + 0.05);
}

// Run a sound if its group is on, at the chosen volume.
const play = (group, fn) => (...args) => {
  if (!cfg.soundOn || (group && !cfg[group])) return;
  const base = sfxBus();
  if (!base) return;
  try {
    const g = base.c.createGain();
    g.gain.value = Math.max(0, Math.min(1, cfg.volume / 100)) * 1.4;
    g.connect(base.out);
    fn({ c: base.c, out: g }, ...args);
    setTimeout(() => { try { g.disconnect(); } catch { /* gone */ } }, 4000);
  } catch { /* audio is a nicety */ }
};

const C5 = 523.25, E5 = 659.25, G5 = 783.99, A5 = 880, C6 = 1046.5, D6 = 1174.66, E6 = 1318.5, G4 = 392;

export const uwcSfx = {
  /** A new case slides in: a soft page turn. */
  card: play('sfxTaps', (bus) => {
    noise(bus, { dur: 0.18, freq: 900, peak: 0.03, sweep: 1.8 });
    note(bus, { at: 0.08, freq: G5, dur: 0.12, peak: 0.03 });
  }),
  /** Taps on buttons, chips and clues. */
  tap: play('sfxTaps', (bus) => { note(bus, { freq: A5 * 2, dur: 0.05, peak: 0.025 }); }),
  /** Right answer: a rising major arpeggio, longer with a streak. */
  correct: play('sfxAnswer', (bus, streak = 1) => {
    [C5, E5, G5, C6].forEach((f, i) => note(bus, { at: i * 0.07, freq: f, dur: 0.45, peak: 0.075 }));
    if (streak >= 3) note(bus, { at: 0.32, freq: E6, dur: 0.7, peak: 0.055 });
    if (streak >= 5) note(bus, { at: 0.42, freq: G5 * 2, dur: 0.8, peak: 0.045 });
  }),
  /** Wrong answer: two low falling notes, gentle, not harsh. */
  wrong: play('sfxAnswer', (bus) => {
    note(bus, { freq: 311.13, dur: 0.35, peak: 0.08 });
    note(bus, { at: 0.16, freq: 233.08, dur: 0.55, peak: 0.08 });
  }),
  /** Every 5 in a row: a quick sparkle. */
  streak: play('sfxAnswer', (bus) => {
    [C6, D6, E6, G5 * 2].forEach((f, i) => note(bus, { at: 0.6 + i * 0.05, freq: f, dur: 0.2, peak: 0.035 }));
  }),
  /** Last seconds on the answer clock. */
  tick: play('sfxClock', (bus, secondsLeft = 5) => {
    tone(bus, { freq: secondsLeft <= 1 ? 1568 : 1175, dur: 0.04, peak: 0.04, type: cfg.soundStyle === 'arcade' ? 'square' : 'triangle' });
  }),
  /** Answer clock ran out. */
  timeUp: play('sfxClock', (bus) => {
    note(bus, { freq: A5, dur: 0.2, peak: 0.06 });
    note(bus, { at: 0.18, freq: E5, dur: 0.2, peak: 0.06 });
    note(bus, { at: 0.36, freq: C5, dur: 0.45, peak: 0.06 });
  }),
  /** Moving to the next case. */
  next: play('sfxTaps', (bus) => { note(bus, { freq: E5, dur: 0.08, peak: 0.04 }); note(bus, { at: 0.06, freq: A5, dur: 0.1, peak: 0.04 }); }),
  /** Block started. */
  start: play('sfxAnswer', (bus) => {
    noise(bus, { dur: 0.35, freq: 500, peak: 0.03 });
    [G4, C5, E5, G5].forEach((f, i) => note(bus, { at: 0.08 + i * 0.09, freq: f, dur: 0.45, peak: 0.06 }));
  }),
  /** Block finished: a short fanfare. */
  complete: play('sfxAnswer', (bus) => {
    [C5, E5, G5, C6].forEach((f, i) => note(bus, { at: i * 0.12, freq: f, dur: 0.6, peak: 0.07 }));
    note(bus, { at: 0.55, freq: E6, dur: 1.1, peak: 0.06 });
  }),
  /** The explanation opens / reading time ran out. */
  reveal: play('sfxTaps', (bus) => { noise(bus, { dur: 0.25, freq: 1400, peak: 0.022, sweep: 0.5 }); }),
  /** A recall card turns over. */
  flip: play('sfxTaps', (bus) => {
    noise(bus, { dur: 0.08, freq: 2400, peak: 0.03, sweep: 0.6 });
    note(bus, { at: 0.05, freq: C6, dur: 0.12, peak: 0.03 });
  }),
  /** A recall rating is saved. */
  rate: play('sfxTaps', (bus) => { note(bus, { freq: G5, dur: 0.1, peak: 0.045 }); note(bus, { at: 0.07, freq: C6, dur: 0.18, peak: 0.045 }); }),
  /** A highlighter mark. */
  mark: play('sfxTaps', (bus) => { noise(bus, { dur: 0.12, freq: 3000, peak: 0.025, sweep: 1.3 }); }),
  /** A choice crossed out. */
  cross: play('sfxTaps', (bus) => { noise(bus, { dur: 0.09, freq: 1800, peak: 0.03, sweep: 0.5 }); }),
  /** Preview in the settings panel. */
  preview: play(null, (bus) => {
    [C5, E5, G5].forEach((f, i) => note(bus, { at: i * 0.08, freq: f, dur: 0.4, peak: 0.07 }));
  }),
};

export default uwcSfx;
