/**
 * Medworld Rapid sound effects, synthesised with WebAudio (no audio files).
 * Soft, short and musical so they reward without nagging. The context is
 * made on the first sound, which always follows a tap or key press.
 */
let ctx = null;
let master = null;

function audio() {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.32;
    // A touch of echo makes the chimes feel airy.
    const delay = ctx.createDelay();
    delay.delayTime.value = 0.16;
    const fb = ctx.createGain();
    fb.gain.value = 0.22;
    const wet = ctx.createGain();
    wet.gain.value = 0.28;
    master.connect(ctx.destination);
    master.connect(delay);
    delay.connect(fb); fb.connect(delay);
    delay.connect(wet); wet.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
}

/** One enveloped note. */
function note(freq, { at = 0, dur = 0.25, type = 'sine', gain = 0.5, attack = 0.008, glide = 0 } = {}) {
  const a = audio();
  if (!a) return;
  const t = a.currentTime + at;
  const o = a.createOscillator();
  const g = a.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (glide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq * glide), t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(master);
  o.start(t); o.stop(t + dur + 0.05);
}

/** A short filtered noise puff (whoosh). */
function puff({ at = 0, dur = 0.22, from = 600, to = 2400, gain = 0.18 } = {}) {
  const a = audio();
  if (!a) return;
  const t = a.currentTime + at;
  const len = Math.floor(a.sampleRate * dur);
  const buf = a.createBuffer(1, len, a.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  const src = a.createBufferSource();
  src.buffer = buf;
  const f = a.createBiquadFilter();
  f.type = 'bandpass'; f.Q.value = 1.2;
  f.frequency.setValueAtTime(from, t);
  f.frequency.exponentialRampToValueAtTime(to, t + dur);
  const g = a.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + dur * 0.35);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f); f.connect(g); g.connect(master);
  src.start(t); src.stop(t + dur + 0.02);
}

const C5 = 523.25, E5 = 659.25, G5 = 783.99, A5 = 880, B5 = 987.77, C6 = 1046.5, E6 = 1318.5, G6 = 1568;

export const SFX = {
  tap() { note(880, { dur: 0.06, type: 'triangle', gain: 0.18 }); },
  right() {
    note(E5, { dur: 0.35, type: 'triangle', gain: 0.45 });
    note(G5, { at: 0.07, dur: 0.35, type: 'triangle', gain: 0.42 });
    note(C6, { at: 0.14, dur: 0.6, type: 'sine', gain: 0.5 });
    note(E6, { at: 0.14, dur: 0.5, type: 'sine', gain: 0.12 });
  },
  wrong() {
    note(220, { dur: 0.32, type: 'triangle', gain: 0.4, glide: 0.75 });
    note(207.65, { at: 0.09, dur: 0.4, type: 'sine', gain: 0.32, glide: 0.7 });
  },
  timeout() {
    note(392, { dur: 0.18, type: 'square', gain: 0.08 });
    note(311.13, { at: 0.16, dur: 0.4, type: 'triangle', gain: 0.3, glide: 0.8 });
  },
  tick() { note(1760, { dur: 0.04, type: 'sine', gain: 0.12 }); },
  reveal() { note(G6, { dur: 0.12, type: 'sine', gain: 0.07 }); },
  next() { puff({ dur: 0.2, from: 500, to: 3000, gain: 0.12 }); },
  streak(n) {
    const run = [C6, E6, G6, 2093];
    const k = Math.min(run.length, 2 + Math.floor(n / 3));
    for (let i = 0; i < k; i++) note(run[i], { at: 0.22 + i * 0.06, dur: 0.3, type: 'sine', gain: 0.22 });
  },
  finish(pct) {
    const seq = pct >= 80 ? [C5, E5, G5, C6, E6, G6] : pct >= 50 ? [C5, E5, G5, C6] : [A5, G5, E5, C5];
    seq.forEach((f, i) => note(f, { at: i * 0.11, dur: 0.5, type: 'triangle', gain: 0.32 }));
    if (pct >= 80) [C6, E6, G6].forEach(f => note(f, { at: seq.length * 0.11, dur: 1.1, type: 'sine', gain: 0.2 }));
    else note(B5 / 2, { at: seq.length * 0.11, dur: 0.8, type: 'sine', gain: 0.15 });
  },
};

/** play(name, arg) unless muted. */
export function play(on, name, arg) {
  if (!on) return;
  try { SFX[name]?.(arg); } catch { /* audio unavailable */ }
}
