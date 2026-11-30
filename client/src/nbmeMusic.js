import { sfxBus } from './audio';

/**
 * NBME's background music: a slow, calm ambient bed for long reading blocks.
 * Made live with Web Audio (nothing to download):
 *
 *   • warm pad chords that swell and fade over ~9 seconds each,
 *     Cmaj9 → Am9 → Fmaj9 → Gsus2, through a soft low-pass and a long
 *     generated reverb;
 *   • a deep sine bass under each chord;
 *   • a few sparse bell notes from the C major pentatonic scale, placed at
 *     random so the loop never repeats exactly;
 *   • a faint "sea" of filtered noise that slowly breathes in and out.
 *
 * No drums and nothing percussive, so it stays in the background while you
 * read. Routed through audio.js's output bus (the app's volume and mute
 * apply); it has its own on/off and volume, remembered per device.
 */

const KEY = 'mv_nbme_music';
export function loadMusicPrefs() {
  try {
    const p = JSON.parse(localStorage.getItem(KEY) || '{}');
    return { on: p.on !== false, vol: Number.isFinite(p.vol) ? Math.max(0, Math.min(1, p.vol)) : 0.5 };
  } catch { return { on: true, vol: 0.5 }; }
}
export function saveMusicPrefs(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* not remembered */ } }

const CHORD_SEC = 9;
const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
const PROG = [
  { bass: 36, notes: [55, 59, 62, 64, 67] },   // Cmaj9:  G B D E G
  { bass: 33, notes: [55, 59, 60, 64, 67] },   // Am9:    G B C E G
  { bass: 29, notes: [57, 60, 64, 67, 69] },   // Fmaj9:  A C E G A
  { bass: 31, notes: [55, 57, 62, 67, 69] },   // Gsus2:  G A D G A
];
const PENTA = [72, 74, 76, 79, 81, 84, 86, 88];  // C major pentatonic, upper octaves
const LEVEL = 0.55;                                // overall level at volume 1

function impulse(c, seconds = 4.5, decay = 2.6) {
  const len = Math.floor(c.sampleRate * seconds);
  const b = c.createBuffer(2, len, c.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = b.getChannelData(ch);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
  }
  return b;
}

export function createNbmeMusic() {
  let bus = null, master = null, dry = null, wet = null, timer = null, nextT = 0, idx = 0, sea = null, seaLfo = null;
  let vol = 0.5;

  function pad(t, midi, len) {
    const { c } = bus;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.045, t + 2.8);
    g.gain.setValueAtTime(0.045, t + len - 3);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len + 1.5);
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 950; lp.Q.value = 0.3;
    g.connect(lp); lp.connect(dry); lp.connect(wet);
    // Two slightly detuned voices for a slow chorus shimmer.
    [[-4, 'sine'], [4, 'triangle']].forEach(([cents, type]) => {
      const o = c.createOscillator(); o.type = type; o.frequency.value = hz(midi); o.detune.value = cents;
      const og = c.createGain(); og.gain.value = type === 'sine' ? 1 : 0.45;
      o.connect(og); og.connect(g);
      o.start(t); o.stop(t + len + 1.6);
    });
  }

  function bass(t, midi, len) {
    const { c } = bus;
    const o = c.createOscillator(); o.type = 'sine'; o.frequency.value = hz(midi);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.09, t + 2);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len + 1);
    o.connect(g); g.connect(dry); g.connect(wet);
    o.start(t); o.stop(t + len + 1.1);
  }

  function bell(t, midi) {
    const { c } = bus;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.035, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 3.2);
    g.connect(wet); g.connect(dry);
    [[1, 1], [2.0, 0.25], [3.99, 0.06]].forEach(([mul, amt]) => {
      const o = c.createOscillator(); o.type = 'sine'; o.frequency.value = hz(midi) * mul;
      const og = c.createGain(); og.gain.value = amt;
      o.connect(og); og.connect(g);
      o.start(t); o.stop(t + 3.3);
    });
  }

  function schedule(t) {
    const ch = PROG[idx % PROG.length];
    ch.notes.forEach((n, i) => pad(t + i * 0.18, n, CHORD_SEC + 1));
    bass(t, ch.bass, CHORD_SEC);
    // One to three bells, somewhere inside the chord.
    const count = 1 + Math.floor(Math.random() * 3);
    for (let k = 0; k < count; k++) {
      const at = t + 1.2 + Math.random() * (CHORD_SEC - 2.5);
      bell(at, PENTA[Math.floor(Math.random() * PENTA.length)]);
    }
    idx++;
  }

  function tick() {
    const { c } = bus;
    while (nextT < c.currentTime + 1) { schedule(nextT); nextT += CHORD_SEC; }
  }

  function startSea() {
    const { c } = bus;
    const len = c.sampleRate * 4;
    const b = c.createBuffer(1, len, c.sampleRate);
    const d = b.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) { last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = last * 3.5; } // brown-ish noise
    const src = c.createBufferSource(); src.buffer = b; src.loop = true;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 600;
    const g = c.createGain(); g.gain.value = 0.05;
    // A slow breath: gain swells over ~12 s.
    const lfo = c.createOscillator(); lfo.frequency.value = 0.08;
    const depth = c.createGain(); depth.gain.value = 0.035;
    lfo.connect(depth); depth.connect(g.gain);
    src.connect(lp); lp.connect(g); g.connect(dry);
    src.start(); lfo.start();
    sea = src; seaLfo = lfo;
  }

  const target = () => Math.max(0.0001, vol * LEVEL);

  return {
    get playing() { return !!timer; },
    setVolume(v) {
      vol = Math.max(0, Math.min(1, v));
      if (master && bus) {
        const { c } = bus;
        master.gain.cancelScheduledValues(c.currentTime);
        master.gain.setTargetAtTime(target(), c.currentTime, 0.15);
      }
    },
    start(v) {
      if (v != null) vol = v;
      if (timer) return;
      bus = sfxBus();
      if (!bus) return;                       // the app is muted
      const { c, out } = bus;
      if (c.state === 'suspended') c.resume().catch(() => {});
      master = c.createGain();
      master.gain.setValueAtTime(0.0001, c.currentTime);
      master.gain.exponentialRampToValueAtTime(target(), c.currentTime + 4);   // slow fade in
      master.connect(out);
      dry = c.createGain(); dry.gain.value = 0.55; dry.connect(master);
      const verb = c.createConvolver(); verb.buffer = impulse(c);
      wet = c.createGain(); wet.gain.value = 0.7; wet.connect(verb); verb.connect(master);
      startSea();
      nextT = c.currentTime + 0.2; idx = Math.floor(Math.random() * PROG.length);
      timer = setInterval(tick, 400);
      tick();
    },
    stop() {
      if (!timer) return;
      clearInterval(timer); timer = null;
      const m = master, c = bus?.c, s = sea, l = seaLfo;
      sea = null; seaLfo = null;
      if (m && c) {
        m.gain.cancelScheduledValues(c.currentTime);
        m.gain.setValueAtTime(Math.max(0.0001, m.gain.value), c.currentTime);
        m.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 1.2);   // fade out
        setTimeout(() => {
          [s, l].forEach(n => { try { n?.stop(); } catch { /* already */ } });
          try { m.disconnect(); } catch { /* gone */ }
        }, 1300);
      }
    },
  };
}
