import { useEffect, useRef, useState } from 'react';
import { sprintSfx } from '../sprintSfx';
import { setPsychosisCyber } from '../audio';
import './CyberBreach.css';

/**
 * Psychosis · Cyberpsychosis: the interlude before the two-choice round.
 *
 * Two parts, from the "Cyberpsychosis breach" and "Transition" designs:
 *   1. The breach (0 – 8.25 s): a neural feed losing control in four levels
 *      (SYNCING → WARNING → CYBERPSYCHOSIS → IT'S COMING), heart rate and
 *      neural sync climbing while humanity drains, a flatline, then ENGAGE
 *      slams in with a shockwave and a white flash.
 *   2. The transition (8.25 – 11.2 s): red tiles turn purple under a scan
 *      beam and fall away from the centre, onto the question page.
 * The server holds the first cyber question for CYBER_INTRO_MS (10 s), so it
 * lands just as the tiles start to fall; onDone fires once they are gone.
 *
 * The music follows it (audio.setPsychosisCyber): the track thins out during
 * the breach, cuts on the flatline and comes back harder on ENGAGE.
 * `msLeft` lets a player who reconnects mid-way join at the right point.
 */

const TOTAL_MS = 10000; // = the server's CYBER_INTRO_MS
const GLYPHS = '!<>-_\\/[]{}=+*^?#%&@$01ΣΞ¥ØÆ▓▒░';
const MSGS = ["IT'S COMING", "DON'T BLINK", 'HOLD THE LINE', 'NO WAY OUT', 'OVERRIDE', 'SIGNAL // LOST', 'WAKE UP', 'THEY SEE YOU', 'RUN', 'TOO LATE', 'FIGHT BACK', 'ERR 0xDEAD'];
const TRACKS = {
  bpm: [[0, 72], [1600, 96], [3200, 132], [5000, 168], [6300, 191]],
  hum: [[0, 100], [1600, 78], [3200, 44], [5000, 13], [6300, 0]],
  sync: [[0, 0], [1600, 36], [3200, 72], [5000, 97], [6300, 100]],
};
const STEPS = [
  [0, { lvl: 1, kicker: 'Neuro-link // handshake', title: 'SYNCING', warn: 'Implant feedback critical', sub: 'Calibrating neural interface', log: 'Handshake… OK' }],
  [800, { log: 'Cortex bridge… OK' }],
  [1600, { lvl: 2, kicker: 'Anomaly detected', title: 'WARNING', warn: 'Implant feedback critical', sub: 'Neural load exceeding safe threshold', log: 'Feedback +38dB' }],
  [2400, { log: 'Firewall breached' }],
  [3200, { lvl: 3, kicker: 'Integrity failing', title: 'CYBERPSYCHOSIS', warn: 'Humanity below threshold', sub: 'Override protocols offline', log: 'Limbic spike' }],
  [4100, { log: 'Ego boundary: ???' }],
  [5000, { lvl: 4, kicker: 'Losing control', title: "IT'S COMING", warn: 'Brace for impact', sub: 'Do not disconnect', log: 'CONTROL LOST' }],
  [5700, { title: 'NO TURNING BACK' }],
];
// Breach beats (ms from the start).
const T_FLAT = 6300, T_SLAM = 7000, T_FLASH = 8250, T_TR = 8250;
// Transition beats (ms from T_TR).
const TR_SCAN = 550, TR_FIGHT = 1350, TR_OUT = 1650, TR_DONE = 2950;

const TILES = (() => {
  const out = [];
  for (let r = 0; r < 9; r++) for (let c = 0; c < 16; c++) {
    const dx = (c + 0.5) / 16 - 0.5, dy = ((r + 0.5) / 9 - 0.5) * 0.6;
    const dist = Math.sqrt(dx * dx + dy * dy) / 0.58;
    out.push({ rd: r * 90, cd: Math.round(dist * 520 + Math.random() * 90) });
  }
  return out;
})();

const ECG_PATH = (() => {
  let d = 'M0 50';
  for (let x = 0; x < 2400; x += 200) {
    d += ` L${x + 55} 50 L${x + 65} 42 L${x + 75} 50 L${x + 92} 50 L${x + 98} 58 L${x + 104} 8 L${x + 111} 92 L${x + 117} 50 L${x + 140} 50 L${x + 152} 40 L${x + 166} 50 L${x + 200} 50`;
  }
  return d;
})();

function at(track, t) {
  if (t <= track[0][0]) return track[0][1];
  for (let i = 1; i < track.length; i++) {
    if (t <= track[i][0]) { const a = track[i - 1], b = track[i]; return a[1] + (b[1] - a[1]) * (t - a[0]) / (b[0] - a[0]); }
  }
  return track[track.length - 1][1];
}
function scramble(text, p) {
  let out = '';
  for (let i = 0; i < text.length; i++) out += (text[i] === ' ' || i < p * text.length) ? text[i] : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
  return out;
}
const reduced = () => { try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return false; } };

export default function CyberBreach({ msLeft = TOTAL_MS, count, onDone }) {
  // Where in the sequence we start (a reconnect can land mid-way).
  const startAt = useRef(Math.max(0, TOTAL_MS - msLeft));
  const t0 = useRef(performance.now() - startAt.current);
  const g = useRef({ text: {}, changedAt: {}, lvl: 1, log: '', msgs: [], lastMsg: 0, stepIx: 0, msgId: 0 });
  const [, force] = useState(0);
  const [state, setState] = useState({ flat: false, hit: false, slam: false, flash: false, wave: false, finalOn: false, bpmTxt: null });
  const [tr, setTr] = useState(null); // { cls, white, title }

  useEffect(() => {
    const timers = [];
    const later = (fn, ms) => { const d = ms - startAt.current; if (d >= 0) timers.push(setTimeout(fn, d)); else return true; return false; };
    const inTr = startAt.current >= T_TR;

    // Music and sound follow the picture.
    setPsychosisCyber(startAt.current < T_SLAM ? 'breach' : 'on');
    if (!inTr) {
      const beats = [0, 700, 1300, 1800, 2250, 2650, 3000, 3300, 3580, 3840, 4080, 4300, 4500, 4690, 4870, 5040, 5200, 5350, 5490, 5620, 5740, 5860, 5970, 6080, 6190];
      beats.forEach(b => later(() => sprintSfx.heartbeat(), b));
      later(() => sprintSfx.timeUp(), T_FLAT);
      later(() => { setPsychosisCyber('on'); sprintSfx.fight(); }, T_SLAM);
      later(() => sprintSfx.flash(), T_FLASH);
    }

    // Breach states.
    later(() => { g.current.msgs = []; setState(s => ({ ...s, flat: true, bpmTxt: '---' })); }, T_FLAT);
    later(() => setState(s => ({ ...s, flat: false, hit: true, slam: true, finalOn: true, wave: true, bpmTxt: '!!!' })), T_SLAM);
    later(() => setState(s => ({ ...s, slam: false })), T_SLAM + 500);
    later(() => setState(s => ({ ...s, flash: true })), T_FLASH);

    // Transition.
    const trTitle = (title) => ({ title, at: performance.now() });
    if (inTr) setTr({ cls: 'load scan', white: false, ...trTitle('Engage') });
    else later(() => setTr({ cls: '', white: true, ...trTitle(count ? `${count} questions · 2 choices` : 'Two choices') }), T_TR);
    later(() => setTr(s => s && { ...s, cls: 'load' }), T_TR + 30);
    later(() => setTr(s => s && { ...s, cls: 'load scan' }), T_TR + TR_SCAN);
    later(() => setTr(s => s && { ...s, white: false }), T_TR + 700);
    later(() => setTr(s => s && { ...s, ...trTitle('Engage') }), T_TR + TR_FIGHT);
    later(() => setTr(s => s && { ...s, cls: 'load scan out' }), T_TR + TR_OUT);
    if (later(() => onDone?.(), T_TR + TR_DONE)) onDone?.();

    const iv = setInterval(() => force(n => n + 1), 50);
    return () => { timers.forEach(clearTimeout); clearInterval(iv); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // One frame of the breach: steps, scrambled text, meters, flying messages.
  const now = performance.now();
  const t = now - t0.current;
  const G = g.current;
  while (G.stepIx < STEPS.length && STEPS[G.stepIx][0] <= t) {
    const p = STEPS[G.stepIx][1];
    for (const k of ['kicker', 'title', 'warn', 'sub']) if (p[k] !== undefined) { G.text[k] = p[k]; G.changedAt[k] = now; }
    if (p.lvl !== undefined) G.lvl = p.lvl;
    if (p.log !== undefined) G.log = p.log;
    G.stepIx += 1;
  }
  const shown = {};
  for (const k of ['kicker', 'title', 'warn', 'sub']) {
    const p = Math.min(1, (now - (G.changedAt[k] || 0)) / 420);
    shown[k] = p < 1 ? scramble(G.text[k] || '', p) : (G.text[k] || '');
  }
  const live = !state.flat && !state.hit;
  const lvl = state.flat ? 0 : state.hit ? 4 : G.lvl;
  const jit = lvl >= 3 ? (Math.random() - 0.5) * (lvl === 4 ? 14 : 6) : 0;
  const bpm = state.bpmTxt || String(Math.round(at(TRACKS.bpm, t) + jit));
  const hum = Math.round(Math.max(0, at(TRACKS.hum, t) + (lvl === 4 ? (Math.random() - 0.5) * 8 : 0)));
  const sync = Math.round(Math.min(100, at(TRACKS.sync, t)));
  if (live && !reduced()) {
    G.msgs = G.msgs.filter(m => now - m.born < 600);
    const every = G.lvl === 4 ? 140 : G.lvl === 3 ? 280 : 0;
    if (every && now - G.lastMsg > every) {
      G.lastMsg = now;
      G.msgs = [...G.msgs, { id: ++G.msgId, born: now, text: MSGS[Math.floor(Math.random() * MSGS.length)], x: Math.round(6 + Math.random() * 62), y: Math.round(12 + Math.random() * 70), cls: Math.random() < 0.4 ? 'alt' : '' }];
    }
  }
  const trShown = tr ? (Math.min(1, (now - tr.at) / 500) < 1 ? scramble(tr.title, (now - tr.at) / 500) : tr.title) : '';
  const cls = ['cp', `lvl${lvl}`, state.flat && 'flat', state.hit && 'hit', state.slam && 'slam'].filter(Boolean).join(' ');

  return (
    <div className="cyb-overlay" role="img" aria-label="Cyberpsychosis round starting">
      {!(tr && tr.cls.includes('scan')) && (
        <div className={cls}>
          <div className="cp-stage">
            <div className="cp-grid" />
            <div className="cp-pulse" />
            <svg className="cp-noise" aria-hidden="true"><filter id="cybNoise"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch" /><feColorMatrix type="saturate" values="0" /></filter><rect width="100%" height="100%" filter="url(#cybNoise)" /></svg>
            <div className="cp-ecg" aria-hidden="true"><svg className="cp-ecg-svg" viewBox="0 0 2400 100" preserveAspectRatio="none"><path d={ECG_PATH} /></svg></div>

            <div className="cp-hud" aria-hidden="true">
              <span className="cp-corner tl" /><span className="cp-corner tr" /><span className="cp-corner bl" /><span className="cp-corner br" />
              <div className="cp-hud-tl">
                <span className="cp-rec"><i className="cp-rec-dot" />Live neural feed</span>
                <span>Subject <b>#0451</b> · Implant <b>NX-9</b></span>
                <span>{G.log}</span>
              </div>
              <div className="cp-hud-tr">
                <div className="cp-bpm">{bpm}</div>
                <div>Heart rate · BPM</div>
              </div>
              <div className="cp-meter cp-meter--l">
                <div className="cp-meter-row"><span>Humanity</span><b>{hum}%</b></div>
                <div className="cp-meter-bar"><i style={{ width: `${hum}%` }} /></div>
              </div>
              <div className="cp-meter cp-meter--r">
                <div className="cp-meter-row"><span>Neural sync</span><b>{sync}%</b></div>
                <div className="cp-meter-bar"><i style={{ width: `${sync}%` }} /></div>
              </div>
            </div>

            <div className="cp-center">
              <div className="cp-kicker">{shown.kicker}</div>
              <div className="cp-title" data-text={shown.title}>{shown.title}</div>
              <div className="cp-warn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M12 3 2 21h20L12 3z" /><path d="M12 10v5M12 18v.01" /></svg>
                <span>{shown.warn}</span>
              </div>
              <div className="cp-sub">{shown.sub}</div>
            </div>

            <div className="cp-msgs">
              {G.msgs.map(m => <span key={m.id} className={`cp-msg ${m.cls}`} style={{ left: `${m.x}%`, top: `${m.y}%` }}>{m.text}</span>)}
            </div>
            <div className="cp-tears" aria-hidden="true">
              {[1, 2, 3, 4, 5, 6].map(n => <div key={n} className={`cp-tear t${n}`} />)}
            </div>
            <div className="cp-scan" />
            <div className="cp-vignette" />
            <div className="cp-black" />
          </div>
          {state.wave && <div className="cp-wave" />}
          <div className="cp-final" aria-live="assertive">
            {state.finalOn && <span className="cp-final-word" data-text="ENGAGE">ENGAGE</span>}
          </div>
          {state.flash && <div className="cp-flash" />}
        </div>
      )}

      {tr && (
        <div className={`tr ${tr.cls}`} aria-live="polite">
          <div className="tr-grid" aria-hidden="true">
            {TILES.map((x, i) => <div key={i} className="tr-tile" style={{ transitionDelay: `${x.rd}ms`, animationDelay: `${x.cd}ms` }} />)}
          </div>
          <div className="tr-beam" aria-hidden="true" />
          <div className="tr-text">
            <div className="tr-kicker">Cyberpsychosis · final third</div>
            <div className="tr-title">{trShown}</div>
            <div className="tr-bar" aria-hidden="true"><i className="tr-bar-fill" /></div>
          </div>
          {tr.white && <div className="tr-white" aria-hidden="true" />}
        </div>
      )}
    </div>
  );
}
