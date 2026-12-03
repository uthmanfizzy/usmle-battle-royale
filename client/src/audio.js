let ctx = null;
let muted = false;
let bgGain = null;
let bgNodes = [];
let gameGain = null;
let gameNodes = [];
// The Medathon's theme is a recording, not a synth patch, so it is an
// element rather than a graph of nodes. Declared up here because setMuted
// has to be able to reach it.
let medathonEl = null;
let medathonUnlock = null;
const MEDATHON_TRACK = '/assets/medathon-theme.mp3';
const MEDATHON_VOL = 0.34;

// How loud, as a fraction of the mix this file already balances: 1 is the
// level every sound in here was tuned against, 0 is silence. Mute is kept
// separate on purpose — turning the volume down to nothing and muting are
// different intentions, and coming back from one should not undo the other.
// Per device, like any volume control.
const VOLUME_KEY = 'mr_volume_v1';
const clampVol = (v) => Math.max(0, Math.min(1, Number(v)));

let volume = (() => {
  try {
    const raw = localStorage.getItem(VOLUME_KEY);
    if (raw === null) return 1;
    const v = clampVol(raw);
    return Number.isFinite(v) ? v : 1;
  } catch {
    return 1;
  }
})();

// Every oscillator, buffer and filter in this file ends at this node rather
// than at the speakers, so one number moves all of them together. The theme
// is the exception: it is an <audio> element outside the graph and carries
// the same number on its own, below.
let masterGain = null;

function getCtx() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

// The output everything connects to. Rebuilt if the context is ever replaced,
// so a node from an old context is never handed back.
function out() {
  const c = getCtx();
  if (!masterGain || masterGain.context !== c) {
    masterGain = c.createGain();
    masterGain.gain.value = muted ? 0 : volume;
    masterGain.connect(c.destination);
  }
  return masterGain;
}

/**
 * The context and output bus, for sounds made elsewhere (the minigames'
 * effects in minigameSfx.js). Routing them through out() means the player's
 * volume setting governs them like every other sound here; null when the app
 * is muted, so a caller can simply skip.
 */
export function sfxBus() {
  if (muted) return null;
  try { return { c: getCtx(), out: out() }; } catch { return null; }
}

export function getVolume() { return volume; }

export function setVolume(v) {
  volume = clampVol(v);
  if (!Number.isFinite(volume)) volume = 1;
  try { localStorage.setItem(VOLUME_KEY, String(volume)); } catch { /* not persisted */ }
  if (masterGain) masterGain.gain.value = muted ? 0 : volume;
  if (medathonEl) medathonEl.volume = muted ? 0 : MEDATHON_VOL * volume;
}

export function isMuted() { return muted; }

export function setMuted(val) {
  muted = val;
  if (bgGain) bgGain.gain.value = val ? 0 : 0.07;
  if (gameGain) gameGain.gain.value = val ? 0 : 0.09625;
  if (studyGain) studyGain.gain.value = val ? 0 : STUDY_VOL;
  // The theme is an <audio> element, so it is outside the gain graph above
  // and has to be muted on its own. Without this the mute button in the
  // Medathon HUD would silence everything except the music.
  if (medathonEl) medathonEl.volume = val ? 0 : MEDATHON_VOL * volume;
  // The graph's own output. Set last so it holds whatever the lines above
  // decided, at the level the player asked for.
  if (masterGain) masterGain.gain.value = val ? 0 : volume;
}

// ── HY Flashcards study music — "Quest Log" ─────────────────────────────────
// A cozy lo-fi chiptune loop in the spirit of an RPG overworld / save-room
// theme: game-flavoured, but slow (84 BPM), swung, soft and low-passed so it
// sits under reading instead of pulling focus. Deliberately unlike the bright
// quiz-show sequencer used by the competitive modes.
//
// 16-bar form (~46s) so it doesn't feel like a short nagging loop:
//   bars 0–3   intro      — warm pad, echoing arpeggio, bass, soft beat
//   bars 4–7   theme A    — pulse-wave lead joins
//   bars 8–11  theme B    — answering phrase, a little higher
//   bars 12–15 bridge     — new chords, sparse counter-line, and a quiet
//                            "level-up" chime on the turnaround back to bar 0
const STUDY_VOL = 0.12; // rendered RMS ≈ the old pad track's — quiet, under reading
const STUDY_BPM = 84;
const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);

// [bass root, chord tones] per bar. C major: Fmaj7 G6 Em7 Am7 ×3, then
// Dm7 G7 Cmaj7 Am7 for the bridge.
const QL_MAIN = [
  [41, [53, 57, 60, 64]], [43, [55, 59, 62, 64]], [40, [52, 55, 59, 62]], [45, [57, 60, 64, 67]],
];
const QL_BRIDGE = [
  [38, [50, 53, 57, 60]], [43, [55, 59, 62, 65]], [36, [48, 52, 55, 59]], [45, [57, 60, 64, 67]],
];
const QL_CHORDS = [...QL_MAIN, ...QL_MAIN, ...QL_MAIN, ...QL_BRIDGE];

// Lead phrases: [16th-note step, midi note, length in steps]
const QL_LEAD = {
  4:  [[0, 72, 3], [4, 69, 2], [6, 72, 2], [8, 76, 4], [14, 74, 2]],
  5:  [[0, 74, 3], [4, 71, 2], [6, 74, 2], [8, 79, 6]],
  6:  [[0, 76, 2], [2, 74, 2], [4, 71, 4], [10, 74, 2], [12, 76, 4]],
  7:  [[0, 72, 6], [8, 69, 2], [10, 72, 2], [12, 76, 4]],
  8:  [[0, 77, 4], [6, 76, 2], [8, 72, 4], [12, 69, 4]],
  9:  [[0, 71, 2], [2, 74, 2], [4, 79, 4], [10, 76, 2], [12, 74, 4]],
  10: [[0, 71, 6], [8, 67, 2], [10, 71, 2], [12, 74, 4]],
  11: [[0, 76, 8], [10, 72, 2], [12, 69, 4]],
  13: [[8, 74, 2], [10, 77, 2], [12, 79, 4]],
};
// Level-up chime on the last half-bar of the loop.
const QL_CHIME = [[8, 84], [10, 88], [12, 91], [14, 96]];
const QL_ARP = [0, 1, 2, 3, 2, 1, 2, 3];

let studyGain = null;
let studyInterval = null;
let pulseWave = null;
let pulseWaveCtx = null;

// 25% duty pulse — the classic handheld-console lead timbre.
function getPulseWave(c) {
  if (pulseWave && pulseWaveCtx === c) return pulseWave;
  const N = 32, duty = 0.25;
  const real = new Float32Array(N), imag = new Float32Array(N);
  for (let k = 1; k < N; k++) {
    real[k] = (2 / (k * Math.PI)) * Math.sin(k * Math.PI * duty);
  }
  pulseWave = c.createPeriodicWave(real, imag);
  pulseWaveCtx = c;
  return pulseWave;
}

function qlVoice(c, dest, { freq, t, dur, vol, wave, attack = 0.01, release = 0.08, vibrato = 0 }) {
  const osc = c.createOscillator();
  const gn = c.createGain();
  if (wave === 'pulse') osc.setPeriodicWave(getPulseWave(c));
  else osc.type = wave;
  osc.frequency.value = freq;
  gn.gain.setValueAtTime(0.0001, t);
  gn.gain.exponentialRampToValueAtTime(vol, t + attack);
  gn.gain.setValueAtTime(vol, t + Math.max(attack, dur - release));
  gn.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gn); gn.connect(dest);
  let lfo = null;
  if (vibrato) {
    // Delayed vibrato, like a chiptune lead holding a long note.
    lfo = c.createOscillator();
    const depth = c.createGain();
    lfo.frequency.value = 5.2;
    depth.gain.setValueAtTime(0, t);
    depth.gain.linearRampToValueAtTime(freq * vibrato, t + Math.min(0.35, dur));
    lfo.connect(depth); depth.connect(osc.frequency);
    lfo.start(t); lfo.stop(t + dur + 0.05);
  }
  osc.start(t); osc.stop(t + dur + 0.05);
}

export function startStudyMusic() {
  stopBgMusic();
  stopGameMusic();
  stopStudyMusic();
  if (muted) return;
  const c = getCtx();

  // Bus: voices -> warm low-pass -> master gain -> out. Arp and lead also feed
  // a soft dotted-8th echo for space.
  studyGain = c.createGain();
  studyGain.gain.value = STUDY_VOL;
  studyGain.connect(out());
  const tone = c.createBiquadFilter();
  tone.type = 'lowpass';
  tone.frequency.value = 3200;
  tone.Q.value = 0.5;
  tone.connect(studyGain);

  const STEP = 60 / STUDY_BPM / 4;
  const echo = c.createDelay(2);
  echo.delayTime.value = STEP * 3;
  const fb = c.createGain();
  fb.gain.value = 0.32;
  const echoOut = c.createGain();
  echoOut.gain.value = 0.35;
  echo.connect(fb); fb.connect(echo);
  echo.connect(echoOut); echoOut.connect(tone);
  const wet = c.createGain();
  wet.gain.value = 1;
  wet.connect(tone); wet.connect(echo);

  let step = 0;
  let nextTime = c.currentTime + 0.1;

  const scheduleStep = (s, t) => {
    const bar = Math.floor(s / 16) % 16;
    const i = s % 16;
    const [root, chord] = QL_CHORDS[bar];

    // Pad: soft triangle chord, swelling over the bar.
    if (i === 0) {
      chord.forEach(n => qlVoice(c, tone, {
        freq: midi(n), t, dur: STEP * 16, vol: 0.13, wave: 'triangle', attack: 0.6, release: 0.9,
      }));
    }

    // Arpeggio: chord an octave up on 8ths; the intro bars run it at half density.
    if (i % 2 === 0 && (bar >= 4 || i % 4 === 0)) {
      const n = chord[QL_ARP[i / 2]] + 12;
      qlVoice(c, wet, { freq: midi(n), t, dur: STEP * 1.6, vol: 0.07, wave: 'pulse', release: 0.12 });
    }

    // Bass: root, octave bounce, fifth.
    const bassHits = { 0: root, 6: root + 12, 10: root + 7 };
    if (bassHits[i] !== undefined) {
      qlVoice(c, tone, { freq: midi(bassHits[i]), t, dur: STEP * 2.6, vol: 0.34, wave: 'triangle', release: 0.15 });
    }

    // Lead.
    const phrase = QL_LEAD[bar];
    if (phrase) {
      for (const [st, n, len] of phrase) {
        if (st === i) {
          qlVoice(c, wet, {
            freq: midi(n), t, dur: STEP * len * 0.95, vol: 0.1, wave: 'pulse',
            attack: 0.015, release: 0.1, vibrato: len >= 4 ? 0.006 : 0,
          });
        }
      }
    }

    // Level-up chime on the loop turnaround.
    if (bar === 15) {
      for (const [st, n] of QL_CHIME) {
        if (st === i) qlVoice(c, wet, { freq: midi(n), t, dur: STEP * 1.4, vol: 0.05, wave: 'square', release: 0.1 });
      }
    }

    // Soft lo-fi beat — absent for the first two bars so it eases in.
    if (s >= 32) {
      if (i === 0 || i === 10) {
        const k = c.createOscillator();
        const kg = c.createGain();
        k.type = 'sine';
        k.frequency.setValueAtTime(110, t);
        k.frequency.exponentialRampToValueAtTime(45, t + 0.12);
        kg.gain.setValueAtTime(0.5, t);
        kg.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
        k.connect(kg); kg.connect(tone);
        k.start(t); k.stop(t + 0.2);
      }
      if (i === 8) schedNoise(c, tone, 0.12, t, 0.09, 1800);
      if (i % 2 === 0) schedNoise(c, tone, i % 4 === 2 ? 0.035 : 0.02, t, 0.03, 6500);
    }
  };

  // Look-ahead scheduler: timing comes from the audio clock, not setInterval,
  // so the groove doesn't drift or stutter when the tab is busy.
  const pump = () => {
    if (!studyGain) return;
    while (nextTime < c.currentTime + 0.15) {
      // Gentle swing on the off-16ths.
      const swing = step % 2 === 1 ? STEP * 0.12 : 0;
      scheduleStep(step, nextTime + swing);
      nextTime += STEP;
      step++;
    }
  };
  pump();
  studyInterval = setInterval(pump, 30);
}

export function stopStudyMusic() {
  if (studyInterval) { clearInterval(studyInterval); studyInterval = null; }
  if (studyGain) { studyGain.disconnect(); studyGain = null; }
}

export function playClick() {
  if (muted) return;
  const c = getCtx();
  const osc = c.createOscillator();
  const gn = c.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(800, c.currentTime);
  osc.frequency.exponentialRampToValueAtTime(400, c.currentTime + 0.02);
  gn.gain.setValueAtTime(0.15, c.currentTime);
  gn.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.02);
  osc.connect(gn);
  gn.connect(out());
  osc.start();
  osc.stop(c.currentTime + 0.02);
}

// ── Quiz-show step sequencer ───────────────────────────────────────────────────

// Shared noise buffer (generated once, reused for all percussion)
let noiseBuffer = null;
function getNoiseBuf(c) {
  if (noiseBuffer) return noiseBuffer;
  const len = Math.floor(c.sampleRate * 0.5);
  noiseBuffer = c.createBuffer(1, len, c.sampleRate);
  const d = noiseBuffer.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  return noiseBuffer;
}

function schedNote(c, dest, freq, type, vol, t, dur) {
  const osc = c.createOscillator();
  const gn = c.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gn.gain.setValueAtTime(vol, t);
  gn.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gn); gn.connect(dest);
  osc.start(t); osc.stop(t + dur + 0.01);
}

function schedNoise(c, dest, vol, t, dur, hpFreq) {
  const src = c.createBufferSource();
  const filter = c.createBiquadFilter();
  const gn = c.createGain();
  filter.type = 'highpass';
  filter.frequency.value = hpFreq;
  src.buffer = getNoiseBuf(c);
  src.start(t); src.stop(t + dur);
  gn.gain.setValueAtTime(vol, t);
  gn.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(filter); filter.connect(gn); gn.connect(dest);
}

// Quiz-show melody & bass patterns (16 steps = 2 bars of 8th notes)
// Key: C major   BPM: game=132, lobby=98
const MELODY_FREQS = [
  523.25, null, 659.25, null, 783.99, 659.25, 523.25, null,
  587.33, null, 698.46, null, 880.00, 783.99, 659.25, null,
];
const BASS_FREQS = [
  130.81, 164.81, 98.00, 123.47,
  130.81, null,   98.00, 123.47,
  110.00, 164.81, 110.00, 146.83,
  87.31,  110.00, 130.81, null,
];

function startSequencer(gainNode, bpm, withDrums) {
  const c = getCtx();
  const STEP = 60 / bpm / 2; // 8th-note duration in seconds
  let step = 0;

  const interval = setInterval(() => {
    if (!gainNode) return;
    const t = c.currentTime + 0.01; // small lookahead
    const s = step % 16;

    // Melody (triangle — bright, quiz-show feel)
    const mf = MELODY_FREQS[s];
    if (mf) schedNote(c, gainNode, mf, 'triangle', 0.28, t, STEP * 0.9);

    // Bass (sine — bouncy)
    const bf = BASS_FREQS[s];
    if (bf) schedNote(c, gainNode, bf, 'sine', 0.55, t, STEP * 0.8);

    if (withDrums) {
      // Kick on beats 1 & 3 (steps 0, 8)
      if (s === 0 || s === 8) {
        const ok = c.createOscillator();
        const gk = c.createGain();
        ok.type = 'sine';
        ok.frequency.setValueAtTime(130, t);
        ok.frequency.exponentialRampToValueAtTime(42, t + 0.1);
        gk.gain.setValueAtTime(0.9, t);
        gk.gain.exponentialRampToValueAtTime(0.0001, t + 0.13);
        ok.connect(gk); gk.connect(gainNode);
        ok.start(t); ok.stop(t + 0.14);
      }

      // Snare on beats 2 & 4 (steps 4, 12)
      if (s === 4 || s === 12) {
        schedNoise(c, gainNode, 0.45, t, 0.1, 800);
      }

      // Hi-hat every 8th note (all steps), very quiet
      schedNoise(c, gainNode, 0.1, t, 0.035, 7000);
    }

    step++;
  }, STEP * 1000);

  return interval;
}

let bgInterval = null;

export function startBgMusic() {
  if (psyTheme) return startPsychosisMusic();
  stopGameMusic();
  stopBgMusic();
  if (muted) return;
  const c = getCtx();
  bgGain = c.createGain();
  bgGain.gain.value = 0.07; // quieter for lobby (+40%)
  bgGain.connect(out());
  bgInterval = startSequencer(bgGain, 98, false); // slow, no drums
}

export function stopBgMusic() {
  if (bgInterval) { clearInterval(bgInterval); bgInterval = null; }
  bgNodes.forEach(({ osc, lfo }) => {
    try { osc.stop(); } catch (_) {}
    try { lfo.stop(); } catch (_) {}
  });
  bgNodes = [];
  if (bgGain) { bgGain.disconnect(); bgGain = null; }
}

export function startGameMusic() {
  if (psyTheme) return startPsychosisMusic();
  stopBgMusic();
  stopGameMusic();
  if (muted) return;
  const c = getCtx();
  gameGain = c.createGain();
  gameGain.gain.value = 0.09625; // full energy (+40%)
  gameGain.connect(out());
  gameNodes = [{ interval: startSequencer(gameGain, 132, true) }];
}

// ── Buzz Fun theme — "Honey Run" ─────────────────────────────────────────────
// Buzz Fun's own music, in place of the shared quiz sequencer: bouncy and
// light (112 BPM, F major), a marimba-ish pluck over I–vi–IV–V with a short
// buzzy bass, soft kick, finger snaps and a shaker, and once every eight bars
// a bee drifts across the top. An 8-bar loop with a second melody line so it
// does not repeat every four. It reuses gameGain / gameNodes, so everything
// that stops game music (game over, leaving, mute) stops this too.
//
// Scheduled with a look-ahead clock on the AudioContext rather than a bare
// setInterval per note, so it stays in time when the tab is busy.
const BUZZ_BPM = 112;
const BUZZ_GAIN = 0.09;
let buzzNoise = null;

function buzzNoiseBuffer(c) {
  if (buzzNoise && buzzNoise.sampleRate === c.sampleRate) return buzzNoise;
  const len = Math.floor(c.sampleRate * 0.5);
  buzzNoise = c.createBuffer(1, len, c.sampleRate);
  const d = buzzNoise.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  return buzzNoise;
}

const buzzMidi = (n) => 440 * Math.pow(2, (n - 69) / 12);

// Chords per bar (8 bars): F Dm Bb C | F Dm Bb C — as root MIDI notes.
const BUZZ_ROOTS = [41, 38, 46, 48, 41, 38, 46, 48];
// Melody: one entry per 8th note (8 per bar), MIDI or null. F major pentatonic.
const BUZZ_MELODY = [
  77, null, 76, 77, 81, null, 79, 77,   74, null, 72, 74, 77, null, 74, null,
  70, null, 72, 74, 77, 79, 77, null,   72, 74, 76, null, 79, null, 76, null,
  81, null, 79, 77, 81, 84, 81, null,   77, null, 76, 74, 72, null, 74, 77,
  74, 76, 77, null, 79, null, 81, 79,   77, null, null, 72, 76, null, 77, null,
];

function buzzPluck(c, dest, t, freq, peak) {
  for (const [mult, amp, type] of [[1, 1, 'triangle'], [4, 0.18, 'sine']]) {
    const o = c.createOscillator();
    o.type = type;
    o.frequency.value = freq * mult;
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak * amp, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);
    o.connect(g).connect(dest);
    o.start(t);
    o.stop(t + 0.36);
  }
}

function buzzBass(c, dest, t, freq) {
  const o = c.createOscillator();
  o.type = 'sawtooth';
  o.frequency.value = freq;
  const lp = c.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.setValueAtTime(900, t);
  lp.frequency.exponentialRampToValueAtTime(220, t + 0.2);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.5, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
  o.connect(lp).connect(g).connect(dest);
  o.start(t);
  o.stop(t + 0.3);
}

function buzzKick(c, dest, t) {
  const o = c.createOscillator();
  o.frequency.setValueAtTime(130, t);
  o.frequency.exponentialRampToValueAtTime(45, t + 0.12);
  const g = c.createGain();
  g.gain.setValueAtTime(0.7, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
  o.connect(g).connect(dest);
  o.start(t);
  o.stop(t + 0.2);
}

function buzzNoiseHit(c, dest, t, { freq, q = 1, peak, len }) {
  const src = c.createBufferSource();
  src.buffer = buzzNoiseBuffer(c);
  const bp = c.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.value = freq;
  bp.Q.value = q;
  const g = c.createGain();
  g.gain.setValueAtTime(peak, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  src.connect(bp).connect(g).connect(dest);
  src.start(t, Math.random() * 0.3);
  src.stop(t + len + 0.02);
}

function buzzBee(c, dest, t) {
  const o = c.createOscillator();
  o.type = 'sawtooth';
  o.frequency.setValueAtTime(220, t);
  o.frequency.linearRampToValueAtTime(300, t + 0.8);
  o.frequency.linearRampToValueAtTime(240, t + 1.6);
  const lfo = c.createOscillator();
  lfo.frequency.value = 26;
  const lg = c.createGain();
  lg.gain.value = 14;
  lfo.connect(lg).connect(o.frequency);
  const bp = c.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.value = 520;
  bp.Q.value = 5;
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(0.12, t + 0.5);
  g.gain.linearRampToValueAtTime(0.0001, t + 1.6);
  o.connect(bp).connect(g).connect(dest);
  o.start(t); lfo.start(t);
  o.stop(t + 1.7); lfo.stop(t + 1.7);
}

export function startBuzzMusic() {
  stopPsychosisMusic();
  stopBgMusic();
  stopGameMusic();
  if (muted) return;
  const c = getCtx();
  gameGain = c.createGain();
  gameGain.gain.value = BUZZ_GAIN;
  gameGain.connect(out());
  const dest = gameGain;
  const sixteenth = 60 / BUZZ_BPM / 4;
  let step = 0;                              // 16 per bar, 128 per loop
  let next = c.currentTime + 0.1;
  const tick = () => {
    if (gameGain !== dest) return;           // stopped or replaced
    while (next < c.currentTime + 0.15) {
      const s = step % 128;
      const bar = Math.floor(s / 16);
      const inBar = s % 16;
      const root = BUZZ_ROOTS[bar];
      // Drums
      if (inBar === 0 || inBar === 8 || (inBar === 14 && bar % 2 === 1)) buzzKick(c, dest, next);
      if (inBar === 4 || inBar === 12) buzzNoiseHit(c, dest, next, { freq: 1800, q: 1.2, peak: 0.35, len: 0.09 });
      if (inBar % 2 === 1) buzzNoiseHit(c, dest, next, { freq: 7000, q: 0.8, peak: inBar % 4 === 3 ? 0.14 : 0.08, len: 0.04 });
      // Bass: root, fifth, octave bounce
      if (inBar === 0) buzzBass(c, dest, next, buzzMidi(root));
      if (inBar === 6) buzzBass(c, dest, next, buzzMidi(root + 7));
      if (inBar === 8) buzzBass(c, dest, next, buzzMidi(root + 12));
      if (inBar === 12) buzzBass(c, dest, next, buzzMidi(root + 7));
      // Chord stabs on the off-beats, quiet
      if (inBar === 2 || inBar === 10) {
        const third = root === 38 ? 3 : 4;   // Dm is minor; F, Bb and C are major
        for (const n of [root + 24, root + 24 + third, root + 31]) buzzPluck(c, dest, next, buzzMidi(n), 0.045);
      }
      // Melody on 8th notes
      if (inBar % 2 === 0) {
        const note = BUZZ_MELODY[bar * 8 + inBar / 2];
        if (note) buzzPluck(c, dest, next, buzzMidi(note), 0.13);
      }
      // A bee drifts past once a loop
      if (s === 96) buzzBee(c, dest, next);
      next += sixteenth;
      step += 1;
    }
  };
  tick();
  gameNodes = [{ interval: setInterval(tick, 25) }];
}

// ── The Medathon theme ────────────────────────────────────────────────────
// The one piece of audio in the app that is a recording rather than
// something built out of oscillators: client/public/assets/medathon-theme.mp3,
// served from the site root.
//
// An <audio> element rather than an AudioContext buffer, because a buffer
// source cannot start until the whole file has been downloaded AND decoded —
// eight minutes of it — whereas the element starts as soon as it has enough
// to play and streams the rest.
//
// Autoplay: a browser will refuse to start audio on a page the person has
// not interacted with. The leader pressing Start is an interaction and so is
// clicking into a lobby, so this usually just plays — but someone who opened
// a link and has touched nothing would otherwise get silence for the whole
// race, so a refusal arms the first tap instead of being swallowed.
export function startMedathonMusic() {
  // Already running, or already waiting for a tap to start it. Two things
  // ask for the theme — the opening's own cue, four seconds before it hands
  // over, and the handover itself as a fallback for a skipped opening — and
  // the second must not cut the first back to the beginning.
  if (medathonEl) return;
  if (muted) return;

  const el = new Audio(MEDATHON_TRACK);
  el.loop = true;
  el.preload = 'auto';
  el.volume = 0;
  medathonEl = el;

  // Up over a second, so it arrives under the race rather than on top of it.
  const fadeIn = () => {
    const steps = 24;
    let i = 0;
    const id = setInterval(() => {
      if (medathonEl !== el) return clearInterval(id);
      i += 1;
      el.volume = muted ? 0 : MEDATHON_VOL * volume * (i / steps);
      if (i >= steps) clearInterval(id);
    }, 50);
  };

  const start = () => el.play().then(fadeIn);

  start().catch(() => {
    if (medathonUnlock) return;
    medathonUnlock = () => {
      const fn = medathonUnlock;
      medathonUnlock = null;
      document.removeEventListener('pointerdown', fn);
      document.removeEventListener('keydown', fn);
      if (medathonEl === el && !muted) start().catch(() => { /* nothing more to try */ });
    };
    document.addEventListener('pointerdown', medathonUnlock);
    document.addEventListener('keydown', medathonUnlock);
  });
}

export function stopMedathonMusic() {
  if (medathonUnlock) {
    document.removeEventListener('pointerdown', medathonUnlock);
    document.removeEventListener('keydown', medathonUnlock);
    medathonUnlock = null;
  }
  const el = medathonEl;
  medathonEl = null;
  if (!el) return;
  try {
    el.pause();
    // Drop the source as well as pausing, or the browser carries on
    // buffering a track nobody is listening to.
    el.removeAttribute('src');
    el.load();
  } catch { /* already gone */ }
}

export function stopGameMusic() {
  if (!psyTheme) stopPsychosisMusic();
  gameNodes.forEach(({ interval, osc, lfo }) => {
    if (interval) clearInterval(interval);
    try { if (osc) osc.stop(); } catch (_) {}
    try { if (lfo) lfo.stop(); } catch (_) {}
  });
  gameNodes = [];
  if (gameGain) { gameGain.disconnect(); gameGain = null; }
}

export function playCorrect() {
  if (muted) return;
  const c = getCtx();
  [523.3, 659.3, 783.9, 1046.5].forEach((freq, i) => {
    const t = c.currentTime + i * 0.1;
    const osc = c.createOscillator();
    const gn  = c.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gn.gain.setValueAtTime(0.25, t);
    gn.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
    osc.connect(gn);
    gn.connect(out());
    osc.start(t);
    osc.stop(t + 0.35);
  });
}

export function playWrong() {
  if (muted) return;
  const c = getCtx();
  const osc = c.createOscillator();
  const gn  = c.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(220, c.currentTime);
  osc.frequency.exponentialRampToValueAtTime(55, c.currentTime + 0.5);
  gn.gain.setValueAtTime(0.3, c.currentTime);
  gn.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.5);
  osc.connect(gn);
  gn.connect(out());
  osc.start();
  osc.stop(c.currentTime + 0.5);
}

export function playTick() {
  if (muted) return;
  const c = getCtx();
  const osc = c.createOscillator();
  const gn  = c.createGain();
  osc.type = 'square';
  osc.frequency.value = 1200;
  gn.gain.setValueAtTime(0.12, c.currentTime);
  gn.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.06);
  osc.connect(gn);
  gn.connect(out());
  osc.start();
  osc.stop(c.currentTime + 0.06);
}

// ── The Medathon threshold: one plucked string ─────────────────────────────
// Karplus–Strong, which is how you get a string rather than a beep: a short
// burst of noise is fed round a delay line one period long, and each lap is
// averaged with the lap before it. The averaging is a gentle low-pass, so the
// bright top of the pluck dies away first and the fundamental rings on — the
// way a real string behaves. Rendered into a buffer rather than played with
// oscillators because the whole point is the decay, and that is a filter, not
// an envelope.
//
// Deliberately the ONLY sound in the opening: no pad, no percussion, no
// sweetener. See MedathonIntro.jsx.
function pluckBuffer(c, freq, seconds) {
  const sr  = c.sampleRate;
  const len = Math.floor(sr * seconds);
  const buf = c.createBuffer(1, len, sr);
  const out = buf.getChannelData(0);

  const n = Math.max(2, Math.round(sr / freq));
  const line = new Float32Array(n);
  // The exciter: noise through a one-pole low-pass, so the attack is a
  // fingertip on a wound string rather than a snare crack.
  let lp = 0;
  for (let i = 0; i < n; i++) {
    lp += 0.52 * ((Math.random() * 2 - 1) - lp);
    line[i] = lp;
  }

  // Each slot of the line is rewritten once per LAP, not once per sample, so
  // this is per-cycle damping: at 147 Hz, 0.9915 lands the note ~40 dB down
  // after about three and a half seconds. The averaging on its own would
  // hardly touch the fundamental and the note would ring on for ever.
  const decay = 0.9915;
  let idx = 0;
  for (let i = 0; i < len; i++) {
    const cur = line[idx];
    out[i] = cur;
    line[idx] = decay * 0.5 * (cur + line[(idx + 1) % n]);
    idx = (idx + 1) % n;
  }

  // A long tail that never quite reaches zero reads as a cut-off, so the last
  // fifth is faded out properly.
  const fade = Math.floor(len * 0.2);
  for (let i = len - fade; i < len; i++) out[i] *= (len - i) / fade;
  return buf;
}

// A room for it to ring in: exponentially decaying noise as an impulse
// response. Short and dark — a wooden interior, not a cathedral.
function roomImpulse(c, seconds = 1.9) {
  const sr  = c.sampleRate;
  const len = Math.floor(sr * seconds);
  const buf = c.createBuffer(2, len, sr);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    for (let i = 0; i < len; i++) {
      d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
    }
  }
  return buf;
}

/**
 * The stamp as a racer's panel lands.
 *
 * Three things struck at once, which is what a hit is: a noise transient for
 * the slap of paper, a short band-passed body for the wood underneath it,
 * and a low sine dropping in pitch for the weight. Each panel is pitched a
 * little lower than the last, so four of them in a row read as a sequence
 * building rather than the same sample four times, and the final one — the
 * page settling — lands heavier and lower still.
 *
 * Restrained on purpose. A Medathon has no music, so these play into silence
 * and do not need to fight anything.
 */
export function playRosterStamp(index = 0, heavy = false) {
  if (muted) return;
  const c = getCtx();
  const t = c.currentTime;
  const step = Math.min(index, 5);
  const level = heavy ? 0.38 : 0.2;

  // The slap: filtered noise, over almost before it starts.
  const n = Math.floor(c.sampleRate * 0.1);
  const buf = c.createBuffer(1, n, c.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 7);
  const noise = c.createBufferSource();
  noise.buffer = buf;
  const nf = c.createBiquadFilter();
  nf.type = 'bandpass';
  nf.frequency.value = heavy ? 900 : 1500 - step * 130;
  nf.Q.value = 0.8;
  const ng = c.createGain();
  ng.gain.setValueAtTime(level * 0.8, t);
  ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
  noise.connect(nf); nf.connect(ng); ng.connect(out());

  // The weight: a sine dropping away under it.
  const body = heavy ? 74 : 132 - step * 11;
  const osc = c.createOscillator();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(body * 2.4, t);
  osc.frequency.exponentialRampToValueAtTime(body, t + 0.07);
  const og = c.createGain();
  og.gain.setValueAtTime(level, t);
  og.gain.exponentialRampToValueAtTime(0.0001, t + (heavy ? 0.42 : 0.26));
  osc.connect(og); og.connect(out());

  noise.start(t); noise.stop(t + 0.11);
  osc.start(t); osc.stop(t + (heavy ? 0.45 : 0.3));
}

export function playShojiPluck() {
  if (muted) return null;
  const c = getCtx();
  const t = c.currentTime;

  // D3. Low enough to feel like a resonant body, high enough to speak
  // immediately on a laptop speaker.
  const src = c.createBufferSource();
  src.buffer = pluckBuffer(c, 146.83, 4.2);

  // Takes the fizz off the attack without dulling the note.
  const tone = c.createBiquadFilter();
  tone.type = 'lowpass';
  tone.frequency.setValueAtTime(5200, t);
  tone.frequency.exponentialRampToValueAtTime(1300, t + 2.6);
  tone.Q.value = 0.4;

  // Deliberately well under the game's other sounds: it plays alone in a
  // dark room, where quiet carries, and it is the only thing a Medathon
  // makes a noise with.
  const dry = c.createGain();
  dry.gain.value = 0.22;

  const wet = c.createGain();
  wet.gain.value = 0.1;
  let verb = null;
  try {
    verb = c.createConvolver();
    verb.buffer = roomImpulse(c);
  } catch { verb = null; }

  src.connect(tone);
  tone.connect(dry);
  dry.connect(out());
  if (verb) {
    tone.connect(verb);
    verb.connect(wet);
    wet.connect(out());
  }

  src.start(t);
  src.stop(t + 4.3);
  return src;
}

export function playVictory() {
  if (muted) return;
  const c = getCtx();
  const notes = [523.3, 523.3, 523.3, 415.3, 523.3, 622.3, 783.9];
  const durs  = [0.12,  0.12,  0.12,  0.09,  0.12,  0.12,  0.55];
  let t = c.currentTime + 0.05;
  notes.forEach((freq, i) => {
    const osc = c.createOscillator();
    const gn  = c.createGain();
    osc.type = 'triangle';
    osc.frequency.value = freq;
    gn.gain.setValueAtTime(0.3, t);
    gn.gain.exponentialRampToValueAtTime(0.001, t + durs[i]);
    osc.connect(gn);
    gn.connect(out());
    osc.start(t);
    osc.stop(t + durs[i]);
    t += durs[i];
  });
}

export function playEliminated() {
  if (muted) return;
  const c = getCtx();
  const notes = [392, 370, 349, 294];
  let t = c.currentTime + 0.05;
  notes.forEach(freq => {
    const osc = c.createOscillator();
    const gn  = c.createGain();
    osc.type = 'triangle';
    osc.frequency.value = freq;
    gn.gain.setValueAtTime(0.22, t);
    gn.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
    osc.connect(gn);
    gn.connect(out());
    osc.start(t);
    osc.stop(t + 0.38);
    t += 0.32;
  });
}

// ── MedJinx: one answer revealed in the round's top three ──────────────────
// The rarer the answer, the bigger the hit. Each tier keeps everything the
// tier below it has and adds a layer, so the five read as one family growing
// rather than five unrelated sounds:
//   1 Common      a single soft chime
//   2 Recognised  + a second, higher note
//   3 Specific    + a full major arpeggio and a sparkle on top
//   4 Advanced    + a low impact and a brass chord swelling under it
//   5 Rare        + a sub-bass drop, a noise riser, a wide detuned chord and
//                   a long room tail — the "something rare just happened" one
// `first` (the winning answer) adds a little extra weight to whatever it is.
let mjxRoom = null;
export function playRarityReveal(tier = 1, first = false) {
  if (muted) return;
  const c = getCtx();
  const t = c.currentTime + 0.02;
  const T = Math.max(1, Math.min(5, Number(tier) || 1));
  const bus = c.createGain();
  bus.gain.value = 0.9;
  bus.connect(out());

  // A room for the bigger tiers to ring in.
  let wet = null;
  if (T >= 3) {
    if (!mjxRoom || mjxRoom.context !== c) {
      mjxRoom = c.createConvolver();
      mjxRoom.buffer = roomImpulse(c, 2.8);
      mjxRoom.connect(out());
    }
    wet = c.createGain();
    wet.gain.value = T === 5 ? 0.55 : T === 4 ? 0.35 : 0.2;
    wet.connect(mjxRoom);
  }
  const send = (node) => { node.connect(bus); if (wet) node.connect(wet); };

  const tone = (freq, at, dur, vol, type = 'triangle', attack = 0.005) => {
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type;
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(vol, at + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    o.connect(g); send(g);
    o.start(at); o.stop(at + dur + 0.02);
  };

  // Each tier sits a step higher, so they climb as well as grow.
  const root = [0, 523.25, 587.33, 659.25, 698.46, 783.99][T];

  // 5: the riser comes first, and everything else lands on the end of it.
  const hit = T === 5 ? t + 0.45 : t;
  if (T === 5) {
    const src = c.createBufferSource();
    src.buffer = getNoiseBuf(c);
    src.loop = true;
    const f = c.createBiquadFilter();
    f.type = 'bandpass';
    f.Q.value = 1.4;
    f.frequency.setValueAtTime(400, t);
    f.frequency.exponentialRampToValueAtTime(6000, hit);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.22, hit - 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, hit + 0.05);
    src.connect(f); f.connect(g); g.connect(bus);
    src.start(t); src.stop(hit + 0.08);
  }

  // 1+: the chime.
  tone(root, hit, 0.5 + T * 0.12, 0.16);
  tone(root * 2, hit, 0.3, 0.05, 'sine');

  // 2+: a second, higher note.
  if (T >= 2) tone(root * 1.5, hit + 0.09, 0.55 + T * 0.1, 0.13);

  // 3+: the rest of the arpeggio and a sparkle.
  if (T >= 3) {
    tone(root * 1.26, hit + 0.05, 0.8, 0.1);
    tone(root * 2, hit + 0.18, 0.9, 0.1);
    [3, 4, 5, 6].forEach((m, i) => tone(root * m, hit + 0.22 + i * 0.06, 0.35, 0.025, 'sine'));
  }

  // 4+: the impact and a brass chord swelling underneath.
  if (T >= 4) {
    const boom = c.createOscillator();
    const bg = c.createGain();
    boom.type = 'sine';
    boom.frequency.setValueAtTime(T === 5 ? 140 : 180, hit);
    boom.frequency.exponentialRampToValueAtTime(T === 5 ? 32 : 48, hit + (T === 5 ? 0.9 : 0.5));
    bg.gain.setValueAtTime(T === 5 ? 0.7 : 0.45, hit);
    bg.gain.exponentialRampToValueAtTime(0.0001, hit + (T === 5 ? 1.4 : 0.7));
    boom.connect(bg); bg.connect(bus);
    boom.start(hit); boom.stop(hit + 1.5);

    // The crack of the hit.
    const n = c.createBufferSource();
    n.buffer = getNoiseBuf(c);
    const nf = c.createBiquadFilter();
    nf.type = 'lowpass';
    nf.frequency.value = T === 5 ? 2400 : 1600;
    const ng = c.createGain();
    ng.gain.setValueAtTime(T === 5 ? 0.45 : 0.3, hit);
    ng.gain.exponentialRampToValueAtTime(0.0001, hit + 0.25);
    n.connect(nf); nf.connect(ng); send(ng);
    n.start(hit); n.stop(hit + 0.3);

    // Brass: detuned saws through a filter that opens.
    const chord = T === 5 ? [0.5, 0.75, 1, 1.26, 1.5, 2] : [0.5, 0.75, 1, 1.26];
    const lp = c.createBiquadFilter();
    lp.type = 'lowpass';
    lp.Q.value = 2;
    lp.frequency.setValueAtTime(300, hit);
    lp.frequency.exponentialRampToValueAtTime(T === 5 ? 4200 : 2400, hit + 0.35);
    lp.frequency.exponentialRampToValueAtTime(600, hit + (T === 5 ? 2.6 : 1.4));
    const cg = c.createGain();
    const len = T === 5 ? 2.8 : 1.5;
    cg.gain.setValueAtTime(0.0001, hit);
    cg.gain.exponentialRampToValueAtTime(T === 5 ? 0.12 : 0.09, hit + 0.08);
    cg.gain.setValueAtTime(T === 5 ? 0.12 : 0.09, hit + len * 0.45);
    cg.gain.exponentialRampToValueAtTime(0.0001, hit + len);
    lp.connect(cg); send(cg);
    for (const m of chord) {
      for (const det of (T === 5 ? [-9, 0, 9] : [-6, 6])) {
        const o = c.createOscillator();
        o.type = 'sawtooth';
        o.frequency.value = root * m * 0.5;
        o.detune.value = det;
        o.connect(lp);
        o.start(hit); o.stop(hit + len + 0.05);
      }
    }
  }

  // 5: a high bell over the top, rung twice.
  if (T === 5) {
    [0.35, 0.8].forEach((d) => {
      tone(root * 4, hit + d, 1.6, 0.06, 'sine');
      tone(root * 4 * 2.76, hit + d, 0.9, 0.02, 'sine');
    });
  }

  // The winning answer lands a touch heavier, whatever its tier.
  if (first && T < 4) {
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(160, hit);
    o.frequency.exponentialRampToValueAtTime(60, hit + 0.3);
    g.gain.setValueAtTime(0.35, hit);
    g.gain.exponentialRampToValueAtTime(0.0001, hit + 0.45);
    o.connect(g); g.connect(bus);
    o.start(hit); o.stop(hit + 0.5);
  }

  setTimeout(() => { try { bus.disconnect(); wet?.disconnect(); } catch { /* gone */ } }, 4000);
}

// ── Scan Master ─────────────────────────────────────────────────────────────
// A radiology-suite palette: soft sine bleeps, a filtered-noise scanner sweep,
// glassy chimes for a right read and a dull detuned buzz for a wrong one.

function smTone(c, dest, freq, at, dur, vol, type = 'sine', glideTo = null) {
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, at);
  if (glideTo) o.frequency.exponentialRampToValueAtTime(glideTo, at + dur);
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(vol, at + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  o.connect(g); g.connect(dest);
  o.start(at); o.stop(at + dur + 0.02);
}

/** The image is being "scanned in": a rising filtered sweep and two bleeps. */
export function playScanSweep() {
  if (muted) return;
  const c = getCtx();
  const t = c.currentTime;
  const src = c.createBufferSource();
  src.buffer = getNoiseBuf(c);
  src.loop = true;
  const f = c.createBiquadFilter();
  f.type = 'bandpass';
  f.Q.value = 6;
  f.frequency.setValueAtTime(300, t);
  f.frequency.exponentialRampToValueAtTime(3200, t + 1.2);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.09, t + 0.25);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 1.35);
  src.connect(f); f.connect(g); g.connect(out());
  src.start(t); src.stop(t + 1.4);
  smTone(c, out(), 880, t + 0.05, 0.12, 0.06);
  smTone(c, out(), 1320, t + 1.3, 0.18, 0.07);
}

/** Your answer is locked in. */
export function playScanLock() {
  if (muted) return;
  const c = getCtx();
  const t = c.currentTime;
  smTone(c, out(), 620, t, 0.07, 0.12, 'square');
  smTone(c, out(), 930, t + 0.05, 0.1, 0.08, 'triangle');
}

/** A right read. Higher and fuller the longer the streak. */
export function playScanCorrect(streak = 1) {
  if (muted) return;
  const c = getCtx();
  const t = c.currentTime;
  const lift = Math.min(streak - 1, 5) * 0.06;     // up to about a minor third
  const base = 659.25 * (1 + lift);
  [1, 1.26, 1.5, 2].forEach((m, i) => smTone(c, out(), base * m, t + i * 0.07, 0.45, 0.11, 'triangle'));
  smTone(c, out(), base * 4, t + 0.3, 0.6, 0.03, 'sine');
  if (streak >= 3) {
    // A shimmer on top once a streak is running.
    [5, 6, 8].forEach((m, i) => smTone(c, out(), base * m, t + 0.35 + i * 0.05, 0.3, 0.02, 'sine'));
  }
}

/** A wrong read, or time ran out. */
export function playScanWrong() {
  if (muted) return;
  const c = getCtx();
  const t = c.currentTime;
  smTone(c, out(), 196, t, 0.32, 0.12, 'sawtooth', 130);
  smTone(c, out(), 207, t, 0.32, 0.08, 'sawtooth', 138);
}

/** The last seconds of the clock. */
export function playScanCountdown(urgent = false) {
  if (muted) return;
  const c = getCtx();
  smTone(c, out(), urgent ? 1480 : 1100, c.currentTime, 0.06, 0.07, 'square');
}

/** The final standings. A bigger fanfare for first place. */
export function playScanFanfare(won = false) {
  if (muted) return;
  const c = getCtx();
  const t = c.currentTime;
  const notes = won
    ? [[523.25, 0], [659.25, 0.12], [783.99, 0.24], [1046.5, 0.38], [783.99, 0.56], [1046.5, 0.68]]
    : [[523.25, 0], [659.25, 0.14], [783.99, 0.28]];
  for (const [f, d] of notes) {
    smTone(c, out(), f, t + d, 0.5, 0.1, 'triangle');
    smTone(c, out(), f / 2, t + d, 0.5, 0.05, 'sine');
  }
}

// ── Psychosis theme — "Neon Ward" ──────────────────────────────────────────
// A darksynth / cyberpunk loop for the Psychosis online mode (mode id
// system_sprint): four-on-the-floor kick, a rolling 16th-note saw bass that
// the kick pumps, a delayed square arpeggio, a detuned pad and a lead that
// comes in on the second half of later loops. F minor, i-VI-III-VII, 112 BPM,
// 16 bars.
//
// It plays on the mode's home page, in its lobby and through the match.
// While the theme is switched on (setPsychosisTheme), startBgMusic and
// startGameMusic hand over to it, so the app's own lobby/game cues keep
// working without restarting the track. Unlike the older themes it keeps
// running while muted (the master gain is zero then), so unmuting brings the
// music straight back.
const PSY_BPM = 112;
// About four times the original level (0.11) at the default setting, behind
// a limiter so the loud default cannot clip; the player's own music volume
// (0–200%, kept in this browser) scales it from there.
const PSY_GAIN = 0.45;
const PSY_VOL_KEY = 'psy_music_vol';
let psyVol = (() => {
  try { const v = Number(localStorage.getItem(PSY_VOL_KEY)); return Number.isFinite(v) && localStorage.getItem(PSY_VOL_KEY) !== null ? Math.min(2, Math.max(0, v)) : 1; } catch { return 1; }
})();
/** Psychosis music volume, 0 to 2 (1 is the default level). */
export function getPsychosisVolume() { return psyVol; }
export function setPsychosisVolume(v) {
  psyVol = Math.min(2, Math.max(0, Number(v) || 0));
  try { localStorage.setItem(PSY_VOL_KEY, String(psyVol)); } catch { /* not persisted */ }
  if (psyGain) {
    try { psyGain.gain.setTargetAtTime(PSY_GAIN * psyVol, psyGain.context.currentTime, 0.05); } catch { psyGain.gain.value = PSY_GAIN * psyVol; }
  }
}
// Roots per bar (MIDI): Fm Fm Db Db Ab Ab Eb Eb, twice.
const PSY_ROOTS = [41, 41, 37, 37, 44, 44, 39, 39, 41, 41, 37, 37, 44, 44, 39, 39];
const PSY_MINOR = { 41: true, 37: false, 44: false, 39: false };
// Lead, one entry per 8th note across 8 bars, MIDI or null (F minor).
const PSY_LEAD = [
  77, null, null, 80, null, 79, 77, null,   75, null, 77, null, null, null, null, null,
  73, null, null, 77, null, 80, 82, null,   80, null, 77, null, null, null, null, null,
  80, null, null, 84, null, 82, 80, null,   79, null, 80, null, 75, null, null, null,
  75, null, 77, 79, null, 82, 79, null,     77, null, null, null, null, null, null, null,
];
// Cyberpsychosis change-up: 'off' (the normal track), 'breach' (drums and
// arp drop out under the breach animation, bass low and dark) or 'on' (the
// final-third round: 140 BPM, F phrygian Fm-Gb-Db-C, double-time hats, a
// syncopated kick, brighter bass and stabs instead of the melody).
const PSY_CYBER_BPM = 140;
const PSY_CYBER_ROOTS = [41, 41, 42, 42, 37, 37, 36, 36, 41, 41, 42, 42, 37, 37, 36, 36];
const PSY_CYBER_MINOR = { 41: true, 42: false, 37: false, 36: false };
let psyMode = 'off';
let psyTheme = false;
let psyGain = null;      // the track's bus
let psyDelay = null;
let psyInterval = null;
let psyNoise = null;

const psyFreq = (m) => 440 * Math.pow(2, (m - 69) / 12);

function psyNoiseBuf(c) {
  if (psyNoise && psyNoise.sampleRate === c.sampleRate) return psyNoise;
  const len = Math.floor(c.sampleRate * 1.2);
  const b = c.createBuffer(1, len, c.sampleRate);
  const d = b.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  psyNoise = b;
  return b;
}

function psyHit(c, dest, t, { type = 'bandpass', freq, q = 1, peak, len }) {
  const src = c.createBufferSource();
  src.buffer = psyNoiseBuf(c);
  const f = c.createBiquadFilter();
  f.type = type;
  f.frequency.value = freq;
  f.Q.value = q;
  const g = c.createGain();
  g.gain.setValueAtTime(peak, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  src.connect(f).connect(g).connect(dest);
  src.start(t, Math.random() * 0.8);
  src.stop(t + len + 0.02);
}

function psyKick(c, dest, t) {
  const o = c.createOscillator();
  o.frequency.setValueAtTime(150, t);
  o.frequency.exponentialRampToValueAtTime(42, t + 0.11);
  const g = c.createGain();
  g.gain.setValueAtTime(0.95, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.26);
  o.connect(g).connect(dest);
  o.start(t); o.stop(t + 0.3);
  // A click on top so it cuts through on laptop speakers.
  psyHit(c, dest, t, { type: 'highpass', freq: 3000, q: 0.7, peak: 0.12, len: 0.012 });
}

function psySnare(c, dest, t) {
  psyHit(c, dest, t, { freq: 1900, q: 0.6, peak: 0.42, len: 0.2 });
  const o = c.createOscillator();
  o.type = 'triangle';
  o.frequency.setValueAtTime(240, t);
  o.frequency.exponentialRampToValueAtTime(150, t + 0.08);
  const g = c.createGain();
  g.gain.setValueAtTime(0.3, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
  o.connect(g).connect(dest);
  o.start(t); o.stop(t + 0.14);
}

function psyBass(c, dest, t, freq, len, bright) {
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.34, t + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  const lp = c.createBiquadFilter();
  lp.type = 'lowpass';
  lp.Q.value = 7;
  lp.frequency.setValueAtTime(bright, t);
  lp.frequency.exponentialRampToValueAtTime(140, t + len);
  for (const det of [-7, 7]) {
    const o = c.createOscillator();
    o.type = 'sawtooth';
    o.frequency.value = freq;
    o.detune.value = det;
    o.connect(lp);
    o.start(t); o.stop(t + len + 0.02);
  }
  lp.connect(g).connect(dest);
}

function psyArp(c, dest, t, freq) {
  const o = c.createOscillator();
  o.type = 'square';
  o.frequency.value = freq;
  const lp = c.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.setValueAtTime(4200, t);
  lp.frequency.exponentialRampToValueAtTime(900, t + 0.12);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.055, t + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.13);
  o.connect(lp).connect(g);
  g.connect(dest);
  if (psyDelay) g.connect(psyDelay);
  o.start(t); o.stop(t + 0.16);
}

function psyPad(c, dest, t, root, minor, len) {
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(0.045, t + 0.6);
  g.gain.setValueAtTime(0.045, t + len - 0.5);
  g.gain.linearRampToValueAtTime(0.0001, t + len);
  const lp = c.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.setValueAtTime(700, t);
  lp.frequency.linearRampToValueAtTime(1600, t + len * 0.6);
  lp.frequency.linearRampToValueAtTime(800, t + len);
  for (const n of [root + 12, root + 12 + (minor ? 3 : 4), root + 19, root + 24]) {
    for (const det of [-11, 9]) {
      const o = c.createOscillator();
      o.type = 'sawtooth';
      o.frequency.value = psyFreq(n);
      o.detune.value = det;
      o.connect(lp);
      o.start(t); o.stop(t + len + 0.05);
    }
  }
  lp.connect(g).connect(dest);
}

function psyLead(c, dest, t, freq, len) {
  const o = c.createOscillator();
  o.type = 'sawtooth';
  o.frequency.setValueAtTime(freq * 0.985, t);
  o.frequency.exponentialRampToValueAtTime(freq, t + 0.05);
  const vib = c.createOscillator();
  vib.frequency.value = 5.5;
  const vg = c.createGain();
  vg.gain.setValueAtTime(0, t);
  vg.gain.linearRampToValueAtTime(freq * 0.012, t + len);
  vib.connect(vg).connect(o.frequency);
  const lp = c.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 2600;
  lp.Q.value = 3;
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.07, t + 0.02);
  g.gain.setValueAtTime(0.07, t + len * 0.7);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  o.connect(lp).connect(g);
  g.connect(dest);
  if (psyDelay) g.connect(psyDelay);
  o.start(t); vib.start(t);
  o.stop(t + len + 0.05); vib.stop(t + len + 0.05);
}

function psyRiser(c, dest, t, len) {
  const src = c.createBufferSource();
  src.buffer = psyNoiseBuf(c);
  src.loop = true;
  const f = c.createBiquadFilter();
  f.type = 'bandpass';
  f.Q.value = 1.5;
  f.frequency.setValueAtTime(400, t);
  f.frequency.exponentialRampToValueAtTime(7000, t + len);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.12, t + len);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len + 0.05);
  src.connect(f).connect(g).connect(dest);
  src.start(t); src.stop(t + len + 0.1);
}

/** Turn the Psychosis theme on or off for the lobby/game music cues. */
export function setPsychosisTheme(on) {
  psyTheme = Boolean(on);
  if (!psyTheme) stopPsychosisMusic();
}
export function isPsychosisTheme() { return psyTheme; }

/** Cyberpsychosis: 'off', 'breach' or 'on' (see psyMode). Takes effect on the next 16th. */
export function setPsychosisCyber(mode) {
  const m = mode === 'on' || mode === 'breach' ? mode : 'off';
  if (m === psyMode) return;
  const was = psyMode;
  psyMode = m;
  if (psyDelay) {
    try { psyDelay.delayTime.setTargetAtTime((60 / (m === 'on' ? PSY_CYBER_BPM : PSY_BPM)) * 0.75, psyDelay.context.currentTime, 0.05); } catch { /* old browsers */ }
  }
  // The round starts with an impact: a big kick and a noise crash.
  if (m === 'on' && was === 'breach' && psyGain) {
    try {
      const c = psyGain.context, t = c.currentTime + 0.01;
      psyKick(c, psyGain, t);
      psyHit(c, psyGain, t, { type: 'lowpass', freq: 5000, q: 0.4, peak: 0.5, len: 1.4 });
    } catch { /* no audio */ }
  }
}

export function startPsychosisMusic() {
  if (psyInterval) return;            // already playing: never restart mid-bar
  // Anything else that was playing gives way.
  if (bgInterval) { clearInterval(bgInterval); bgInterval = null; }
  bgNodes.forEach(({ osc, lfo }) => { try { osc.stop(); } catch (_) {} try { lfo.stop(); } catch (_) {} });
  bgNodes = [];
  if (bgGain) { bgGain.disconnect(); bgGain = null; }
  gameNodes.forEach(({ interval, osc, lfo }) => { if (interval) clearInterval(interval); try { if (osc) osc.stop(); } catch (_) {} try { if (lfo) lfo.stop(); } catch (_) {} });
  gameNodes = [];
  if (gameGain) { gameGain.disconnect(); gameGain = null; }
  stopMedathonMusic();

  let c;
  try { c = getCtx(); } catch { return; }
  const bus = c.createGain();
  bus.gain.value = PSY_GAIN * psyVol;
  // Limiter: keeps the louder default (and 200% on the slider) clean.
  const lim = c.createDynamicsCompressor();
  lim.threshold.value = -8;
  lim.knee.value = 6;
  lim.ratio.value = 12;
  lim.attack.value = 0.003;
  lim.release.value = 0.2;
  bus.connect(lim);
  lim.connect(out());
  bus.psyLimiter = lim;
  psyGain = bus;
  // Sidechain-style pump: pad, bass and arp go through this, which dips on every kick.
  const duck = c.createGain();
  duck.connect(bus);
  // Feedback delay for the arp and lead (dotted eighth).
  const dl = c.createDelay(1);
  dl.delayTime.value = (60 / PSY_BPM) * 0.75;
  const fb = c.createGain();
  fb.gain.value = 0.32;
  const dlf = c.createBiquadFilter();
  dlf.type = 'lowpass';
  dlf.frequency.value = 2400;
  dl.connect(dlf);
  dlf.connect(fb);
  fb.connect(dl);
  dlf.connect(duck);
  psyDelay = dl;

  const sixteenthOf = () => 60 / (psyMode === 'on' ? PSY_CYBER_BPM : PSY_BPM) / 4;
  let step = 0;                        // 16 per bar, 256 per loop
  let loop = 0;
  let next = c.currentTime + 0.12;
  const tick = () => {
    if (psyGain !== bus) return;
    while (next < c.currentTime + 0.2) {
      const sixteenth = sixteenthOf();
      const s = step % 256;
      const bar = Math.floor(s / 16);
      const inBar = s % 16;
      if (psyMode !== 'off') {
        cyberStep(c, bus, duck, next, bar, inBar, sixteenth);
        next += sixteenth;
        step += 1;
        if (step % 256 === 0) loop += 1;
        continue;
      }
      const root = PSY_ROOTS[bar];
      const minor = PSY_MINOR[root];
      const intro = loop === 0 && bar < 2;   // first two bars: no drums, filter opening
      if (inBar % 4 === 0) {
        duck.gain.cancelScheduledValues(next);
        duck.gain.setValueAtTime(0.35, next);
        duck.gain.linearRampToValueAtTime(1, next + sixteenth * 3);
      }
      if (!intro) {
        if (inBar % 4 === 0) psyKick(c, bus, next);
        if (inBar === 4 || inBar === 12) psySnare(c, bus, next);
        if (inBar % 2 === 1) psyHit(c, bus, next, { type: 'highpass', freq: 8000, q: 0.5, peak: 0.06, len: 0.03 });
        if (inBar % 4 === 2) psyHit(c, bus, next, { type: 'highpass', freq: 7000, q: 0.5, peak: 0.09, len: 0.16 });
      }
      // Rolling bass: off-beat 16ths (the kick owns the downbeats), octave jump on the last.
      if (inBar % 4 !== 0) {
        const oct = inBar % 4 === 3 ? 12 : 0;
        const bright = 500 + 1500 * ((bar % 8) / 7) * (intro ? 0.3 : 1);
        psyBass(c, duck, next, psyFreq(root - 12 + oct), sixteenth * 0.95, bright);
      }
      // Arp: chord tones in 16ths, two octaves up.
      const tones = [0, minor ? 3 : 4, 7, 12, 7, minor ? 3 : 4, 12, 15];
      if (!intro || inBar >= 8) psyArp(c, duck, next, psyFreq(root + 24 + tones[inBar % 8]));
      // Pad, a new chord every two bars.
      if (inBar === 0 && bar % 2 === 0) psyPad(c, duck, next, root, minor, sixteenth * 32);
      // Lead over the second half, from the second time round.
      if (inBar % 2 === 0 && bar >= 8 && loop >= 1) {
        const note = PSY_LEAD[(bar - 8) * 8 + inBar / 2];
        if (note) psyLead(c, bus, next, psyFreq(note), sixteenth * 3.6);
      }
      // A riser into the top of each 8-bar phrase.
      if (bar % 8 === 7 && inBar === 0) psyRiser(c, bus, next, sixteenth * 16);
      next += sixteenth;
      step += 1;
      if (step % 256 === 0) loop += 1;
    }
  };
  tick();
  psyInterval = setInterval(tick, 25);
}

/** One 16th of the Cyberpsychosis track ('breach' or 'on'). */
function cyberStep(c, bus, duck, t, bar, inBar, sixteenth) {
  const root = PSY_CYBER_ROOTS[bar];
  const minor = PSY_CYBER_MINOR[root];
  if (psyMode === 'breach') {
    // Under the breach: a low pulsing bass on the beat and the pad. The
    // animation's heartbeat carries the rhythm.
    if (inBar % 4 === 0) psyBass(c, duck, t, psyFreq(29), sixteenth * 3.5, 260);
    if (inBar === 0 && bar % 2 === 0) psyPad(c, duck, t, root, minor, sixteenth * 32);
    if (inBar === 8 && bar % 2 === 1) psyRiser(c, bus, t, sixteenth * 8);
    return;
  }
  // 'on': the round.
  if (inBar % 4 === 0) {
    duck.gain.cancelScheduledValues(t);
    duck.gain.setValueAtTime(0.25, t);
    duck.gain.linearRampToValueAtTime(1, t + sixteenth * 3);
  }
  if (inBar % 4 === 0 || inBar === 14) psyKick(c, bus, t);
  if (inBar === 4 || inBar === 12) psySnare(c, bus, t);
  if (bar % 4 === 3 && inBar >= 12) psySnare(c, bus, t);       // fill into each 4-bar phrase
  psyHit(c, bus, t, { type: 'highpass', freq: 8500, q: 0.5, peak: inBar % 2 ? 0.05 : 0.08, len: 0.025 });
  if (inBar % 4 === 2) psyHit(c, bus, t, { type: 'highpass', freq: 6500, q: 0.5, peak: 0.1, len: 0.18 });
  // Bass on every 16th the kick leaves, brighter, octave jumps.
  if (inBar % 4 !== 0) {
    const oct = inBar % 2 === 1 ? 12 : 0;
    psyBass(c, duck, t, psyFreq(root - 12 + oct), sixteenth * 0.9, 1400 + 900 * ((bar % 4) / 3));
  }
  // Arp an octave higher than the normal track, every 16th.
  const tones = [0, minor ? 3 : 4, 7, 12, 15, 12, 7, minor ? 3 : 4];
  psyArp(c, duck, t, psyFreq(root + 36 + tones[inBar % 8]));
  if (inBar === 0 && bar % 2 === 0) psyPad(c, duck, t, root, minor, sixteenth * 32);
  // Stabs on the off-beats instead of the melody.
  if (inBar === 3 || inBar === 6 || inBar === 10) psyLead(c, bus, t, psyFreq(root + 24 + (inBar === 6 ? 7 : 0)), sixteenth * 1.6);
  if (bar % 4 === 3 && inBar === 0) psyRiser(c, bus, t, sixteenth * 16);
}

export function stopPsychosisMusic() {
  psyMode = 'off';
  if (psyInterval) { clearInterval(psyInterval); psyInterval = null; }
  if (psyGain) {
    const g = psyGain;
    psyGain = null;
    try {
      const c = g.context;
      g.gain.setValueAtTime(g.gain.value, c.currentTime);
      g.gain.linearRampToValueAtTime(0.0001, c.currentTime + 0.25);
      setTimeout(() => { try { g.disconnect(); g.psyLimiter?.disconnect(); } catch (_) {} }, 400);
    } catch { try { g.disconnect(); g.psyLimiter?.disconnect(); } catch (_) {} }
  }
  if (psyDelay) { try { psyDelay.disconnect(); } catch (_) {} psyDelay = null; }
}
