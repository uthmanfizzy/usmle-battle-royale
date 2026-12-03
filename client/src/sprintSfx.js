import { sfxBus } from './audio';

/**
 * Psychosis (system_sprint) sound effects: neon, glitchy, punchy. All
 * synthesised with Web Audio through audio.js's bus, so the app's volume and
 * mute apply. A shared echo (a short feedback delay) and a soft-clip
 * distortion give the cyberpunk edge; nothing here loops.
 */

const fx = new WeakMap(); // AudioContext -> { echo, crush }

function chain(bus) {
  const { c, out } = bus;
  let f = fx.get(c);
  if (!f || f.out !== out) {
    // Echo: dotted-eighth-ish delay with a darkened feedback path.
    const echo = c.createDelay(1);
    echo.delayTime.value = 0.18;
    const fb = c.createGain();
    fb.gain.value = 0.28;
    const lp = c.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 3200;
    const wet = c.createGain();
    wet.gain.value = 0.45;
    echo.connect(lp);
    lp.connect(fb);
    fb.connect(echo);
    lp.connect(wet);
    wet.connect(out);
    // Soft clip for the gritty hits.
    const crush = c.createWaveShaper();
    const curve = new Float32Array(1024);
    for (let i = 0; i < 1024; i++) {
      const x = (i / 1023) * 2 - 1;
      curve[i] = Math.tanh(x * 4) / Math.tanh(4);
    }
    crush.curve = curve;
    crush.connect(out);
    f = { echo, crush, out };
    fx.set(c, f);
  }
  return f;
}

function env(g, t, peak, attack, release) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + release);
}

function tone(bus, { at = 0, freq = 660, dur = 0.16, peak = 0.08, type = 'sine', glide = 0, attack = 0.004, detune = 0, echo = false, dirty = false, lp = 0 }) {
  const { c, out } = bus;
  const f = chain(bus);
  const t = c.currentTime + at;
  const o = c.createOscillator();
  o.type = type;
  o.detune.value = detune;
  o.frequency.setValueAtTime(freq, t);
  if (glide) o.frequency.exponentialRampToValueAtTime(Math.max(25, freq + glide), t + dur);
  const g = c.createGain();
  env(g, t, peak, attack, dur);
  let node = o;
  if (lp) {
    const filt = c.createBiquadFilter();
    filt.type = 'lowpass';
    filt.frequency.setValueAtTime(lp, t);
    filt.Q.value = 4;
    node.connect(filt);
    node = filt;
  }
  node.connect(g);
  g.connect(dirty ? f.crush : out);
  if (echo) g.connect(f.echo);
  o.start(t);
  o.stop(t + attack + dur + 0.05);
}

/** Filtered noise burst: whooshes, snares, crashes, static. */
function noise(bus, { at = 0, dur = 0.25, peak = 0.08, from = 400, to = 4000, q = 0.8, type = 'bandpass', attack = 0.01, echo = false }) {
  const { c, out } = bus;
  const f = chain(bus);
  const t = c.currentTime + at;
  const len = Math.max(1, Math.floor(c.sampleRate * (dur + attack + 0.05)));
  const buf = c.createBuffer(1, len, c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  const src = c.createBufferSource();
  src.buffer = buf;
  const filt = c.createBiquadFilter();
  filt.type = type;
  filt.Q.value = q;
  filt.frequency.setValueAtTime(from, t);
  filt.frequency.exponentialRampToValueAtTime(Math.max(40, to), t + dur);
  const g = c.createGain();
  env(g, t, peak, attack, dur);
  src.connect(filt).connect(g).connect(out);
  if (echo) g.connect(f.echo);
  src.start(t);
  src.stop(t + attack + dur + 0.05);
}

/** A digital glitch: a few random square blips in quick succession. */
function glitch(bus, { at = 0, n = 6, peak = 0.04, lo = 300, hi = 2400 } = {}) {
  for (let i = 0; i < n; i++) {
    tone(bus, { at: at + i * 0.022, freq: lo + Math.random() * (hi - lo), dur: 0.018, peak, type: 'square' });
  }
}

/** A sub-bass impact: the thump under the big moments. */
function impact(bus, { at = 0, peak = 0.32, from = 160, dur = 0.5 } = {}) {
  tone(bus, { at, freq: from, glide: -(from - 32), dur, peak, type: 'sine' });
  noise(bus, { at, dur: 0.08, peak: peak * 0.4, from: 3000, to: 300, type: 'lowpass', attack: 0.002 });
}

// A limiter in front of the app's output, so the loud hits (the countdown,
// FIGHT) can be pushed hard without clipping into harsh distortion.
const limiters = new WeakMap(); // output node -> limiter
function limited(bus) {
  let lim = limiters.get(bus.out);
  if (!lim) {
    lim = bus.c.createDynamicsCompressor();
    lim.threshold.value = -6;
    lim.knee.value = 4;
    lim.ratio.value = 14;
    lim.attack.value = 0.002;
    lim.release.value = 0.18;
    lim.connect(bus.out);
    limiters.set(bus.out, lim);
  }
  return { c: bus.c, out: lim };
}

const play = (fn) => (...args) => {
  const bus = sfxBus();
  if (bus) { try { fn(limited(bus), ...args); } catch { /* audio is a nicety */ } }
};

// The 3-2-1-FIGHT countdown (and the FIGHT hit the cyber breach reuses) plays
// at about twice its first level so it cuts through the music.
const LOUD = 2.2;

const midi = (m) => 440 * Math.pow(2, (m - 69) / 12);

export const sprintSfx = {
  // Home page and menu taps: a crisp digital tick.
  tap: play((b) => { tone(b, { freq: 1400, dur: 0.03, peak: 0.035, type: 'square', lp: 5000 }); tone(b, { at: 0.012, freq: 2100, dur: 0.02, peak: 0.02, type: 'sine' }); }),
  hover: play((b) => tone(b, { freq: 1800, dur: 0.018, peak: 0.012, type: 'sine' })),
  // Quick join / create: a power-up rev into a zap.
  launch: play((b) => {
    noise(b, { dur: 0.5, peak: 0.06, from: 300, to: 6000, q: 1.6 });
    tone(b, { freq: 110, dur: 0.45, peak: 0.06, type: 'sawtooth', glide: 660, lp: 2400, dirty: true });
    tone(b, { at: 0.42, freq: 1760, dur: 0.12, peak: 0.05, type: 'square', glide: -900, echo: true });
  }),
  // 3, 2, 1: a deep synth stab over a sub hit, rising a step each time.
  count: play((b, n = 3) => {
    const base = { 3: 41, 2: 43, 1: 46 }[n] || 41;
    impact(b, { peak: 0.26 * LOUD, from: 140 });
    for (const [m, det] of [[base + 24, -12], [base + 24, 12], [base + 31, 0], [base + 36, 0]]) {
      tone(b, { freq: midi(m), dur: 0.42, peak: 0.035 * LOUD, type: 'sawtooth', detune: det, lp: 2200, echo: true });
    }
    noise(b, { dur: 0.6, peak: 0.035 * LOUD, from: 6000, to: 900, q: 0.7, echo: true });
  }),
  // FIGHT: a huge distorted chord, a crash and a glitch stutter.
  fight: play((b) => {
    impact(b, { peak: 0.4 * LOUD, from: 190, dur: 0.8 });
    for (const [m, det] of [[53, -14], [53, 14], [60, -8], [65, 8], [68, 0], [72, 0]]) {
      tone(b, { freq: midi(m), dur: 0.9, peak: 0.05 * LOUD, type: 'sawtooth', detune: det, dirty: true, echo: true });
    }
    noise(b, { dur: 1.1, peak: 0.12 * LOUD, from: 9000, to: 2500, type: 'highpass', q: 0.4, attack: 0.003 });
    glitch(b, { at: 0.08, n: 8, peak: 0.035 * LOUD });
  }),
  // The white flash as the countdown hands over to the first question.
  flash: play((b) => {
    noise(b, { dur: 0.5, peak: 0.07 * LOUD, from: 1200, to: 8000, q: 1.2, attack: 0.002 });
    tone(b, { freq: 2600, dur: 0.3, peak: 0.03 * LOUD, type: 'sine', glide: -1800, echo: true });
  }),
  // A new question: a laser sweep in and two quick data blips.
  question: play((b) => {
    noise(b, { dur: 0.22, peak: 0.05, from: 900, to: 5200, q: 1.6 });
    tone(b, { freq: 2400, dur: 0.16, peak: 0.035, type: 'sawtooth', glide: -1900, lp: 4000 });
    tone(b, { at: 0.14, freq: 988, dur: 0.06, peak: 0.045, type: 'square', echo: true });
    tone(b, { at: 0.21, freq: 1480, dur: 0.08, peak: 0.045, type: 'square', echo: true });
  }),
  // Answer locked in.
  lock: play((b) => { tone(b, { freq: 330, dur: 0.06, peak: 0.07, type: 'square', lp: 1800 }); tone(b, { at: 0.035, freq: 660, dur: 0.06, peak: 0.05, type: 'triangle' }); }),
  // Right: a bright rising synth arpeggio with a sparkle on top.
  right: play((b) => {
    [72, 76, 79, 84].forEach((m, i) => tone(b, { at: i * 0.055, freq: midi(m), dur: 0.16, peak: 0.06, type: 'sawtooth', lp: 3600, echo: true }));
    tone(b, { at: 0.22, freq: midi(96), dur: 0.35, peak: 0.025, type: 'sine', echo: true });
    noise(b, { at: 0.2, dur: 0.3, peak: 0.025, from: 8000, to: 12000, type: 'highpass' });
  }),
  // Wrong: a distorted falling buzz and a burst of static.
  wrong: play((b) => {
    tone(b, { freq: 180, dur: 0.35, peak: 0.12, type: 'sawtooth', glide: -110, dirty: true });
    tone(b, { freq: 186, dur: 0.35, peak: 0.08, type: 'square', glide: -116, dirty: true });
    glitch(b, { at: 0.02, n: 5, peak: 0.03, lo: 120, hi: 700 });
    noise(b, { dur: 0.25, peak: 0.05, from: 2000, to: 400, q: 0.6 });
  }),
  // A streak: the longer it is, the higher the run climbs, with a power chord.
  streak: play((b, n = 3) => {
    const base = 60 + Math.min(n - 3, 7);
    [0, 4, 7, 12, 16].forEach((st, i) => tone(b, { at: 0.18 + i * 0.05, freq: midi(base + st), dur: 0.14, peak: 0.05, type: 'square', lp: 4200, echo: true }));
    impact(b, { at: 0.18, peak: 0.16, from: 120, dur: 0.3 });
  }),
  // The last five seconds: a digital tick and a heartbeat thump under it.
  tick: play((b) => tone(b, { freq: 1800, dur: 0.025, peak: 0.035, type: 'square', lp: 6000 })),
  heartbeat: play((b) => {
    tone(b, { freq: 68, dur: 0.12, peak: 0.2, type: 'sine', glide: -22 });
    tone(b, { at: 0.17, freq: 60, dur: 0.14, peak: 0.15, type: 'sine', glide: -18 });
  }),
  timeUp: play((b) => {
    tone(b, { freq: 880, dur: 0.6, peak: 0.06, type: 'sawtooth', glide: -760, dirty: true });
    glitch(b, { at: 0.1, n: 6, peak: 0.03 });
  }),
  // The answer is shown: a reverse-swell into a chord.
  reveal: play((b) => {
    noise(b, { dur: 0.32, peak: 0.05, from: 500, to: 6000, q: 1.2, attack: 0.25 });
    [65, 68, 72].forEach((m) => tone(b, { at: 0.28, freq: midi(m), dur: 0.4, peak: 0.035, type: 'triangle', echo: true }));
  }),
  // Peeking at why an option is wrong: a data-scan chirp.
  peek: play((b) => { tone(b, { freq: 700, dur: 0.07, peak: 0.04, type: 'square', glide: 900, lp: 3000 }); tone(b, { at: 0.05, freq: 1900, dur: 0.04, peak: 0.02, type: 'sine', echo: true }); }),
  vote: play((b) => { tone(b, { freq: 880, dur: 0.05, peak: 0.05, type: 'square', lp: 3000 }); tone(b, { at: 0.05, freq: 1320, dur: 0.07, peak: 0.04, type: 'square', lp: 3000 }); }),
  finish: play((b) => {
    [60, 64, 67, 72].forEach((m, i) => tone(b, { at: i * 0.1, freq: midi(m), dur: 0.22, peak: 0.06, type: 'sawtooth', lp: 3000, echo: true }));
    impact(b, { at: 0.3, peak: 0.18 });
  }),
  // Winning: a synthwave fanfare over a crash.
  fanfare: play((b) => {
    const notes = [[60, 0], [64, 0.12], [67, 0.24], [72, 0.36], [67, 0.56], [72, 0.68], [76, 0.8]];
    notes.forEach(([m, at]) => {
      tone(b, { at, freq: midi(m), dur: 0.24, peak: 0.06, type: 'sawtooth', lp: 3800, echo: true });
      tone(b, { at, freq: midi(m - 12), dur: 0.24, peak: 0.04, type: 'square', lp: 1600 });
    });
    impact(b, { at: 0.8, peak: 0.3, dur: 0.8 });
    noise(b, { at: 0.8, dur: 1.2, peak: 0.07, from: 9000, to: 3000, type: 'highpass', q: 0.4 });
  }),
};
