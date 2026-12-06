import { createContext, Fragment, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { NBME_FORMS, SECONDS_PER_QUESTION } from '../data/nbme';
import { MARK_CATS, markCat } from '../data/nbme/marks';
import { sfx, sfxEnabled, setSfxEnabled, onSfxChange } from '../minigameSfx';
import { createNbmeMusic, loadMusicPrefs, saveMusicPrefs } from '../nbmeMusic';
import NbmeAnalysis, { analysisAnswers } from './NbmeAnalysis';
import './Nbme.css';

/**
 * NBME — Story Mode → Step 2 CK. Pick a form (NBME 8 is open), a block, then:
 *
 *   • Learn mode: answer a question and the explanation opens at once. Every
 *     option can be tapped for why it is right or wrong, and wrong ones have a
 *     "When would this be right?" button. The key words of the vignette light
 *     up and can be tapped for what they tell you.
 *   • Exam mode: the real Step 2 CK pace (90 s a question, one clock for the
 *     block), free navigation and marking, and nothing is shown until the
 *     block is ended. Then the score, and every question in review.
 *
 * Display preferences (per device): a colour theme, the layout (stacked, or
 * question on the left and explanation on the right), the text size, where a
 * clue's note opens (below its paragraph, or next to the word), and colour-
 * coded explanations (data/nbme/marks.js). Sound uses the minigames' shared
 * on/off switch; the calm background music (nbmeMusic.js) has its own switch
 * and volume. Right-click (or long-press) an option to cross it out.
 *
 * Runs are kept on this device (localStorage) so a refresh does not lose a
 * block; scores are remembered per block and mode.
 */

const LETTERS = 'ABCDEFGHIJ';
const RUN_KEY = 'mv_nbme_run';
const SCORE_KEY = 'mv_nbme_scores';
const PREFS_KEY = 'mv_nbme_prefs';

export const NB_THEMES = [
  { id: 'auto', name: 'Auto', sw: ['#ffffff', '#0d1324'], note: 'Follows your device' },
  { id: 'clinic', name: 'Clinic', sw: ['#f4f6fb', '#4f46e5'] },
  { id: 'paper', name: 'Paper', sw: ['#f5ecd9', '#9a5b2e'] },
  { id: 'ocean', name: 'Ocean', sw: ['#eaf6f7', '#0e8a8f'] },
  { id: 'blossom', name: 'Blossom', sw: ['#fbf0f3', '#c2416b'] },
  { id: 'midnight', name: 'Midnight', sw: ['#0d1324', '#7c9cff'] },
  { id: 'aurora', name: 'Aurora', sw: ['#120f24', '#b28cff'] },
  { id: 'forest', name: 'Forest', sw: ['#0f1a15', '#4fd39a'] },
  { id: 'contrast', name: 'High contrast', sw: ['#000000', '#ffd400'] },
];
const SIZES = [{ id: 0, label: 'A', title: 'Small text' }, { id: 1, label: 'A', title: 'Medium text' }, { id: 2, label: 'A', title: 'Large text' }];

function load(key, fallback) {
  try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; } catch { return fallback; }
}
function save(key, value) {
  try {
    if (value == null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch { /* not remembered */ }
}

// ── Display preferences ─────────────────────────────────────────────────────
function usePrefs() {
  const [prefs, setPrefs] = useState(() => {
    const p = load(PREFS_KEY, {});
    return {
      theme: NB_THEMES.some(t => t.id === p.theme) ? p.theme : 'auto',
      layout: p.layout === 'split' ? 'split' : 'stack',
      size: [0, 1, 2].includes(p.size) ? p.size : 1,
      notes: p.notes === 'inline' ? 'inline' : 'below',
      colors: p.colors !== false,
    };
  });
  const update = useCallback((patch) => setPrefs(p => { const n = { ...p, ...patch }; save(PREFS_KEY, n); return n; }), []);
  // "Auto" follows the device's light/dark setting, live.
  const [dark, setDark] = useState(() => !!window.matchMedia?.('(prefers-color-scheme: dark)').matches);
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
    if (!mq) return undefined;
    const fn = (e) => setDark(e.matches);
    mq.addEventListener?.('change', fn);
    return () => mq.removeEventListener?.('change', fn);
  }, []);
  const theme = prefs.theme === 'auto' ? (dark ? 'midnight' : 'clinic') : prefs.theme;
  return { prefs, update, theme };
}

function useSound() {
  const [on, setOn] = useState(sfxEnabled);
  useEffect(() => onSfxChange(setOn), []);
  return [on, (v) => { setSfxEnabled(v); if (v) sfx.select(); }];
}

// Wide enough for the side-by-side layout?
function useWide(min = 1000) {
  const [wide, setWide] = useState(() => window.innerWidth >= min);
  useEffect(() => {
    const fn = () => setWide(window.innerWidth >= min);
    window.addEventListener('resize', fn);
    return () => window.removeEventListener('resize', fn);
  }, [min]);
  return wide;
}

// ── Background music ─────────────────────────────────────────────────────────
const MusicCtx = createContext(null);

function useMusic() {
  const ref = useRef(null);
  if (!ref.current) ref.current = createNbmeMusic();
  const [mp, setMp] = useState(loadMusicPrefs);
  const set = useCallback((patch) => setMp(p => { const n = { ...p, ...patch }; saveMusicPrefs(n); return n; }), []);
  const volRef = useRef(mp.vol);
  volRef.current = mp.vol;
  // Browsers only allow audio after a click or key press, so the music starts
  // with the first one (or at once if there has already been one).
  useEffect(() => {
    const m = ref.current;
    if (!mp.on) { m.stop(); return undefined; }
    const kick = () => m.start(volRef.current);
    if (navigator.userActivation?.hasBeenActive) kick();
    window.addEventListener('pointerdown', kick, { once: true });
    window.addEventListener('keydown', kick, { once: true });
    return () => { window.removeEventListener('pointerdown', kick); window.removeEventListener('keydown', kick); };
  }, [mp.on]);
  useEffect(() => { ref.current.setVolume(mp.vol); }, [mp.vol]);
  useEffect(() => () => ref.current.stop(), []);
  return { ...mp, set };
}

function MusicButton() {
  const music = useContext(MusicCtx);
  if (!music) return null;
  return (
    <button type="button" className={`nb-music-btn${music.on ? ' is-on' : ''}`} onClick={() => music.set({ on: !music.on })}
      aria-pressed={music.on} title={music.on ? 'Music on (click to turn off)' : 'Music off (click to turn on)'}>
      <span aria-hidden="true">{music.on ? '🎵' : '🔇'}</span>
      {music.on && <span className="nb-eq" aria-hidden="true"><i /><i /><i /></span>}
    </button>
  );
}

function DisplayMenu({ prefs, update, compact }) {
  const [open, setOpen] = useState(false);
  const [sound, setSound] = useSound();
  const music = useContext(MusicCtx);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey); };
  }, [open]);

  return (
    <div className="nb-dm" ref={ref}>
      <button type="button" className={`nb-dm-btn${open ? ' is-on' : ''}`} onClick={() => { setOpen(o => !o); sfx.pop(); }}
        aria-expanded={open} aria-haspopup="dialog" title="Display and sound">
        <span aria-hidden="true">🎨</span>{!compact && <span className="nb-dm-t">Display</span>}
      </button>
      {open && (
        <div className="nb-dm-pop" role="dialog" aria-label="Display settings">
          <div className="nb-dm-sec">
            <div className="nb-dm-h">Colour theme</div>
            <div className="nb-dm-themes">
              {NB_THEMES.map(t => (
                <button key={t.id} type="button" className={`nb-sw${prefs.theme === t.id ? ' is-on' : ''}`}
                  onClick={() => { update({ theme: t.id }); sfx.select(); }} aria-pressed={prefs.theme === t.id} title={t.note || t.name}>
                  <span className="nb-sw-dot" style={{ background: `linear-gradient(135deg, ${t.sw[0]} 50%, ${t.sw[1]} 50%)` }} />
                  <span className="nb-sw-name">{t.name}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="nb-dm-sec">
            <div className="nb-dm-h">Learn layout</div>
            <div className="nb-seg" role="group" aria-label="Layout">
              <button type="button" className={prefs.layout === 'stack' ? 'is-on' : ''} onClick={() => { update({ layout: 'stack' }); sfx.select(); }} aria-pressed={prefs.layout === 'stack'}>
                <span className="nb-lay nb-lay--stack" aria-hidden="true"><i /><i /></span> Stacked
              </button>
              <button type="button" className={prefs.layout === 'split' ? 'is-on' : ''} onClick={() => { update({ layout: 'split' }); sfx.select(); }} aria-pressed={prefs.layout === 'split'}>
                <span className="nb-lay nb-lay--split" aria-hidden="true"><i /><i /></span> Side by side
              </button>
            </div>
            <p className="nb-dm-note">Side by side puts the question on the left and the explanation on the right (on wide screens).</p>
          </div>
          <div className="nb-dm-row">
            <div className="nb-dm-sec">
              <div className="nb-dm-h">Text size</div>
              <div className="nb-seg nb-seg--size" role="group" aria-label="Text size">
                {SIZES.map(s => (
                  <button key={s.id} type="button" className={`nb-size-${s.id}${prefs.size === s.id ? ' is-on' : ''}`}
                    onClick={() => { update({ size: s.id }); sfx.select(); }} aria-pressed={prefs.size === s.id} title={s.title}>{s.label}</button>
                ))}
              </div>
            </div>
            <div className="nb-dm-sec">
              <div className="nb-dm-h">Sound effects</div>
              <button type="button" className={`nb-switch${sound ? ' is-on' : ''}`} role="switch" aria-checked={sound} onClick={() => setSound(!sound)}>
                <span className="nb-switch-track"><span className="nb-switch-knob" /></span>
                <span>{sound ? 'On' : 'Off'}</span>
              </button>
            </div>
          </div>
          {music && (
            <div className="nb-dm-sec">
              <div className="nb-dm-h">Background music</div>
              <div className="nb-music-row">
                <button type="button" className={`nb-switch${music.on ? ' is-on' : ''}`} role="switch" aria-checked={music.on} onClick={() => music.set({ on: !music.on })}>
                  <span className="nb-switch-track"><span className="nb-switch-knob" /></span>
                  <span>{music.on ? 'On' : 'Off'}</span>
                </button>
                <label className={`nb-vol${music.on ? '' : ' is-off'}`}>
                  <span aria-hidden="true">{music.vol === 0 ? '🔈' : music.vol < 0.5 ? '🔉' : '🔊'}</span>
                  <input type="range" min="0" max="100" step="1" value={Math.round(music.vol * 100)}
                    style={{ '--v': `${Math.round(music.vol * 100)}%` }}
                    onChange={(e) => music.set({ vol: Number(e.target.value) / 100, ...(music.on ? {} : { on: true }) })}
                    aria-label="Music volume" />
                  <b>{Math.round(music.vol * 100)}</b>
                </label>
              </div>
              <p className="nb-dm-note">A calm ambient soundtrack for long blocks.</p>
            </div>
          )}
          <div className="nb-dm-sec">
            <div className="nb-dm-h">Clue notes open</div>
            <div className="nb-seg" role="group" aria-label="Clue notes open">
              <button type="button" className={prefs.notes === 'below' ? 'is-on' : ''} onClick={() => { update({ notes: 'below' }); sfx.select(); }} aria-pressed={prefs.notes === 'below'}>
                <span aria-hidden="true">⬇</span> Below the paragraph
              </button>
              <button type="button" className={prefs.notes === 'inline' ? 'is-on' : ''} onClick={() => { update({ notes: 'inline' }); sfx.select(); }} aria-pressed={prefs.notes === 'inline'}>
                <span aria-hidden="true">💬</span> Next to the word
              </button>
            </div>
          </div>
          <div className="nb-dm-sec">
            <div className="nb-dm-h">Explanation highlights</div>
            <button type="button" className={`nb-switch${prefs.colors ? ' is-on' : ''}`} role="switch" aria-checked={prefs.colors} onClick={() => { update({ colors: !prefs.colors }); sfx.select(); }}>
              <span className="nb-switch-track"><span className="nb-switch-knob" /></span>
              <span>{prefs.colors ? 'Colour-coded by meaning' : 'Plain bold'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Inline text: **bold** and *italic*, nested once ────────────────────────
// With `qid` (explanation lines), a bold phrase that has a category in
// marks.js is drawn in that category's colour.
const CAT_BY_ID = Object.fromEntries(MARK_CATS.map(c => [c.id, c]));
function Inline({ text, qid }) {
  const parts = [];
  const re = /\*\*\*(.+?)\*\*\*|\*\*(.+?)\*\*|\*(.+?)\*/g;
  let last = 0; let m; let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[1] != null || m[2] != null) {
      const phrase = m[1] ?? m[2];
      const inner = m[1] != null ? <em>{m[1]}</em> : <Inline text={m[2]} />;
      const cat = qid ? markCat(qid, phrase) : null;
      parts.push(cat
        ? <strong key={k++} className={`nb-m nb-m--${cat}`} title={CAT_BY_ID[cat].label}>{inner}</strong>
        : <strong key={k++}>{inner}</strong>);
    } else parts.push(<em key={k++}>{m[3]}</em>);
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

// One sentence per line: entries split on "\n". Lines fade in one by one.
function Lines({ text, className }) {
  return (
    <div className={className}>
      {String(text).split('\n').map((l, i) => <p key={i} style={{ '--i': i }}><Inline text={l} /></p>)}
    </div>
  );
}

// ── Stem with clue spans: {{shown||note}} ───────────────────────────────────
function parseStem(stem) {
  const out = [];
  const re = /\{\{(.+?)\|\|(.+?)\}\}/g;
  let last = 0; let m;
  while ((m = re.exec(stem))) {
    if (m.index > last) out.push({ text: stem.slice(last, m.index) });
    out.push({ text: m[1], note: m[2] });
    last = re.lastIndex;
  }
  if (last < stem.length) out.push({ text: stem.slice(last) });
  return out;
}

function Stem({ text, part, showClues, active, onClue, seen }) {
  const segs = useMemo(() => parseStem(text), [text]);
  let n = 0;
  return (
    <p className="nb-stem">
      {segs.map((s, i) => {
        if (!s.note || !showClues) return <Fragment key={i}>{s.text}</Fragment>;
        const key = `${part}:${i}`;
        const order = n++;
        // A span, not a <button>: buttons are atomic and cannot wrap across
        // lines with the sentence around them.
        const toggle = (e) => onClue(active === key ? null : { key, text: s.text, note: s.note, part, el: e.currentTarget, x: e.clientX, y: e.clientY });
        return (
          <span
            key={i}
            role="button"
            tabIndex={0}
            aria-pressed={active === key}
            className={`nb-clue${active === key ? ' is-on' : ''}${seen[key] ? ' is-seen' : ''}`}
            style={{ '--i': order }}
            onClick={toggle}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); toggle(e); } }}
          >{s.text}</span>
        );
      })}
    </p>
  );
}

function ClueNote({ clue, onClose, onPlace, pos, floating }) {
  if (!clue) return null;
  return (
    <div className={`nb-note${floating ? ' nb-note--pop' : ''}`} role="status" key={clue.key}
      style={floating && pos ? { top: pos.top, left: pos.left, width: pos.width, '--arrow': `${pos.arrow}px` } : undefined}
      data-flip={floating && pos?.flip ? 'true' : undefined}>
      <div className="nb-note-head">
        <span className="nb-note-icon" aria-hidden="true">💡</span>
        <span className="nb-note-quote">
          <span className="nb-note-k">When you see this, think</span>
          “{clue.text.length > 90 ? `${clue.text.slice(0, 88)}…` : clue.text}”
        </span>
        {onPlace && (
          <button type="button" className="nb-note-place" onClick={onPlace}
            title={floating ? 'Open notes below the paragraph instead' : 'Open notes next to the word instead'}>
            {floating ? '⬇ Below' : '💬 By word'}
          </button>
        )}
        <button type="button" className="nb-note-x" onClick={onClose} aria-label="Close">×</button>
      </div>
      <Lines className="nb-note-body" text={clue.note} />
    </div>
  );
}

// Where a floating note goes: under the line of the clue that was clicked,
// centred on it and kept inside the question card; above it if there is no
// room below in the window.
function placeNote(clue, box) {
  if (!clue?.el || !box) return null;
  const b = box.getBoundingClientRect();
  const rects = [...clue.el.getClientRects()];
  const r = rects.find(x => clue.x >= x.left && clue.x <= x.right && clue.y >= x.top && clue.y <= x.bottom)
    || rects[rects.length - 1] || clue.el.getBoundingClientRect();
  const width = Math.min(400, b.width - 24);
  const mid = (r.left + r.right) / 2 - b.left;
  const left = Math.max(12, Math.min(b.width - width - 12, mid - width / 2));
  const arrow = Math.max(18, Math.min(width - 18, mid - left));
  const flip = r.bottom + 230 > window.innerHeight && r.top > 260;
  return { top: flip ? r.top - b.top - 10 : r.bottom - b.top + 10, left, width, arrow, flip };
}

function Labs({ rows }) {
  return (
    <div className="nb-labs-scroll">
      <table className="nb-labs">
        <tbody>
          {rows.map(([label, value, indent], i) => (
            <tr key={i} className={value ? '' : 'is-head'}>
              <td style={{ paddingLeft: `${(indent || 0) * 18 + 10}px` }}>{label}</td>
              <td>{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function fmtTime(s) {
  const t = Math.max(0, Math.round(s));
  const h = Math.floor(t / 3600); const m = Math.floor((t % 3600) / 60); const sec = t % 60;
  const mm = String(m).padStart(2, '0'); const ss = String(sec).padStart(2, '0');
  return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

// A little burst of confetti behind the verdict on a right answer.
function Burst() {
  return (
    <span className="nb-burst" aria-hidden="true">
      {Array.from({ length: 14 }, (_, i) => (
        <i key={i} style={{ '--a': `${(i / 14) * 360}deg`, '--d': `${40 + (i % 3) * 16}px` }} />
      ))}
    </span>
  );
}

// ── The question itself (shared by Learn, Exam and Review) ──────────────────
function QuestionView({ q, number, total, chosen, onChoose, locked, learn, split, justAnswered, prefs, update, struck, onStrike }) {
  // learn: show explanation / clues once locked. Exam: neither.
  const [clue, setClue] = useState(null);
  const [seen, setSeen] = useState({});
  const [open, setOpen] = useState({});     // option index → detail open
  const [when, setWhen] = useState({});     // option index → "when right" open

  useEffect(() => { setClue(null); setWhen({}); setSeen({}); }, [q.id]);
  // When the answer is revealed, open the chosen option's detail (and the right one).
  useEffect(() => {
    if (locked && learn) {
      const o = { [q.answer]: true };
      if (chosen != null) o[chosen] = true;
      setOpen(o);
    } else setOpen({});
  }, [locked, learn, q.id, q.answer, chosen]);

  const [focus, setFocus] = useState(null); // explanation legend: a category to spotlight
  const artRef = useRef(null);
  const [pos, setPos] = useState(null);
  const floating = prefs?.notes === 'inline';

  const showClues = locked && learn;
  const notePart = floating ? null : clue?.part;
  const pickClue = (c) => {
    setClue(c);
    if (c) { sfx.pop(); setSeen(s => ({ ...s, [c.key]: true })); }
  };
  const closeClue = useCallback(() => setClue(null), []);
  const swapPlace = update ? () => { update({ notes: floating ? 'below' : 'inline' }); sfx.select(); } : null;

  // Floating note: position it, keep it there on resize, close on Escape or a
  // click elsewhere (a click on another clue simply moves it).
  useLayoutEffect(() => {
    if (!floating || !clue) { setPos(null); return undefined; }
    const fn = () => setPos(placeNote(clue, artRef.current));
    fn();
    window.addEventListener('resize', fn);
    return () => window.removeEventListener('resize', fn);
  }, [floating, clue]);
  useEffect(() => {
    if (!floating || !clue) return undefined;
    const onDown = (e) => { if (!e.target.closest?.('.nb-note--pop, .nb-clue, .nb-clue-btn')) setClue(null); };
    const onKey = (e) => { if (e.key === 'Escape') setClue(null); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey); };
  }, [floating, clue]);
  useEffect(() => { setFocus(null); }, [q.id]);

  // Categories used in this explanation, in legend order.
  const cats = useMemo(() => {
    const used = new Set();
    q.explain.forEach(l => { for (const m of l.matchAll(/\*\*\*(.+?)\*\*\*|\*\*(.+?)\*\*/g)) { const c = markCat(q.id, m[1] ?? m[2]); if (c) used.add(c); } });
    return MARK_CATS.filter(c => used.has(c.id));
  }, [q]);
  const colored = prefs?.colors !== false;
  const stemProps = { showClues, active: clue?.key, onClue: pickClue, seen };
  const clueCount = useMemo(() => ((q.stem + (q.stem2 || '')).match(/\{\{/g) || []).length
    + (q.labClue ? 1 : 0) + (q.imageClue ? 1 : 0), [q]);
  const seenCount = Object.keys(seen).length;
  const right = chosen === q.answer;
  const twoCol = split && learn;

  const question = (
    <article className="nb-q" key={q.id} ref={artRef}>
      {floating && clue && pos && <ClueNote clue={clue} onClose={closeClue} onPlace={swapPlace} pos={pos} floating />}
      <div className="nb-q-meta">
        <span className="nb-q-num">Question <b>{number}</b> <span>of {total}</span></span>
        {showClues && <span className="nb-topic">{q.topic}</span>}
      </div>

      <Stem text={q.stem} part="stem" {...stemProps} />
      {notePart === 'stem' && <ClueNote clue={clue} onClose={closeClue} onPlace={swapPlace} />}

      {q.labs && (
        <div className="nb-labs-wrap">
          <Labs rows={q.labs} />
          {showClues && q.labClue && (
            <button type="button" className={`nb-clue-btn${clue?.key === 'labs' ? ' is-on' : ''}${seen.labs ? ' is-seen' : ''}`}
              onClick={(e) => pickClue(clue?.key === 'labs' ? null : { key: 'labs', part: 'labs', text: 'The laboratory values', note: q.labClue, el: e.currentTarget, x: e.clientX, y: e.clientY })}>
              🔎 What do these labs tell you?
            </button>
          )}
        </div>
      )}
      {notePart === 'labs' && <ClueNote clue={clue} onClose={closeClue} onPlace={swapPlace} />}

      {q.stem2 && <Stem text={q.stem2} part="stem2" {...stemProps} />}
      {notePart === 'stem2' && <ClueNote clue={clue} onClose={closeClue} onPlace={swapPlace} />}

      {q.image && (
        <figure className="nb-fig">
          <img src={q.image.src} alt={q.image.alt} loading="lazy" />
          {showClues && q.imageClue && (
            <button type="button" className={`nb-clue-btn${clue?.key === 'image' ? ' is-on' : ''}${seen.image ? ' is-seen' : ''}`}
              onClick={(e) => pickClue(clue?.key === 'image' ? null : { key: 'image', part: 'image', text: 'The photograph', note: q.imageClue, el: e.currentTarget, x: e.clientX, y: e.clientY })}>
              🔎 What does the image show?
            </button>
          )}
        </figure>
      )}
      {notePart === 'image' && <ClueNote clue={clue} onClose={closeClue} onPlace={swapPlace} />}

      <p className="nb-ask">{q.ask}</p>

      {showClues && (
        <div className="nb-clue-meter">
          <span>🔎 Clues explored</span>
          <span className="nb-clue-bar"><i style={{ width: `${clueCount ? (seenCount / clueCount) * 100 : 0}%` }} /></span>
          <b>{seenCount}/{clueCount}</b>
        </div>
      )}

      {!locked && onStrike && (
        <p className="nb-strike-hint"><span aria-hidden="true">✎</span> Right-click (or long-press) an option to cross it out.</p>
      )}
      <ol className={`nb-opts${locked && learn ? ' is-locked' : ''}`}>
        {q.options.map((o, i) => {
          const isRight = i === q.answer;
          const isChosen = i === chosen;
          let state = '';
          if (locked && learn) state = isRight ? ' is-right' : isChosen ? ' is-wrong' : ' is-dim';
          else if (isChosen) state = ' is-chosen';
          const detail = locked && learn && open[i];
          const fresh = justAnswered && (isRight || isChosen) ? ' is-fresh' : '';
          const isStruck = !locked && !!struck?.[i];
          return (
            <li key={i} className={`nb-opt${state}${fresh}${detail ? ' is-open' : ''}${isStruck ? ' is-struck' : ''}`} style={{ '--i': i }}
              onContextMenu={(e) => { if (!locked && onStrike) { e.preventDefault(); onStrike(i); } }}>
              <button
                type="button"
                className="nb-opt-btn"
                onClick={() => {
                  if (!locked) { onChoose(i); sfx.select(); } else if (learn) { setOpen(p => ({ ...p, [i]: !p[i] })); sfx.pop(); }
                }}
                aria-pressed={isChosen}
                aria-expanded={locked && learn ? !!open[i] : undefined}
              >
                <span className="nb-opt-letter">{LETTERS[i]}</span>
                <span className="nb-opt-text"><Inline text={o.t} /></span>
                {locked && learn && (
                  <span className="nb-opt-mark" aria-hidden="true">{isRight ? '✓' : isChosen ? '✗' : <span className="nb-chev">›</span>}</span>
                )}
                {locked && learn && isChosen && <span className="nb-sr">(your answer)</span>}
                {isStruck && <span className="nb-sr">(crossed out)</span>}
              </button>
              {detail && (
                <div className={`nb-opt-detail${isRight ? ' is-right' : ''}`}>
                  <div className="nb-opt-detail-h">{isRight ? 'Why this is the answer' : 'Why this is wrong here'}</div>
                  <Lines className="nb-lines" text={o.why} />
                  {!isRight && o.when && (
                    <>
                      <button type="button" className={`nb-when-btn${when[i] ? ' is-on' : ''}`}
                        onClick={() => { setWhen(p => ({ ...p, [i]: !p[i] })); sfx.pop(); }} aria-expanded={!!when[i]}>
                        <span aria-hidden="true">💡</span> {when[i] ? 'Hide' : 'When would this be the right answer?'}
                      </button>
                      {when[i] && (
                        <div className="nb-when">
                          <div className="nb-when-h">It would be right if…</div>
                          <Lines className="nb-lines" text={o.when} />
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ol>
      {locked && learn && !twoCol && (
        <p className="nb-tip">Tap any option to see why it is right or wrong, and when a wrong one would be right.</p>
      )}
    </article>
  );

  const explanation = locked && learn ? (
    <section className="nb-explain" key={`x${q.id}`}>
      <div className={`nb-verdict${right ? ' is-right' : ' is-wrong'}`}>
        {justAnswered && right && <Burst />}
        <span className="nb-verdict-icon" aria-hidden="true">{chosen == null ? '•' : right ? '✓' : '✗'}</span>
        <div>
          <div className="nb-verdict-t">{chosen == null ? 'Not answered' : right ? 'Correct' : 'Not quite'}</div>
          <div className="nb-verdict-s">
            {chosen != null && !right && <>You chose {LETTERS[chosen]}. </>}
            The answer is <b>{LETTERS[q.answer]}. {q.options[q.answer].t}</b>
          </div>
        </div>
      </div>
      {q.concept && (
        <div className="nb-concept">
          <span className="nb-concept-h"><span aria-hidden="true">🎯</span> The concept</span>
          <p><Inline text={q.concept} /></p>
        </div>
      )}
      <h3 className="nb-sec-h"><span aria-hidden="true">📘</span> Explanation</h3>
      {colored && cats.length > 0 && (
        <div className="nb-legend" role="group" aria-label="Highlight colours: tap one to spotlight it">
          {cats.map(c => (
            <button key={c.id} type="button" className={`nb-leg nb-leg--${c.id}${focus === c.id ? ' is-on' : ''}`}
              aria-pressed={focus === c.id} title={c.desc}
              onClick={() => { setFocus(f => (f === c.id ? null : c.id)); sfx.select(); }}>
              <span className="nb-leg-dot" aria-hidden="true" />{c.label}
            </button>
          ))}
        </div>
      )}
      <div className={`nb-lines nb-explain-lines${colored ? ' is-colored' : ''}`} data-focus={colored && focus ? focus : undefined}>
        {q.explain.map((s, i) => <p key={i} style={{ '--i': i }}><Inline text={s} qid={colored ? q.id : undefined} /></p>)}
      </div>
      {q.takeaway && (
        <div className="nb-takeaway" style={{ '--i': q.explain.length }}>
          <span className="nb-takeaway-h"><span aria-hidden="true">⭐</span> Take-home</span>
          <p><Inline text={q.takeaway} /></p>
        </div>
      )}
      {twoCol && <p className="nb-tip">Tap any option on the left to see why it is right or wrong, and the highlighted words to see why they matter.</p>}
    </section>
  ) : null;

  if (twoCol) {
    return (
      <div className="nb-split">
        <div className="nb-split-l">{question}</div>
        <aside className="nb-split-r" aria-label="Explanation">
          {explanation || (
            <div className="nb-await">
              <div className="nb-await-orb" aria-hidden="true" />
              <h3>Explanation</h3>
              <p>Choose an answer and press <b>Submit</b> to unlock the explanation here.</p>
              <ul className="nb-keys">
                <li><kbd>A</kbd>–<kbd>F</kbd> choose an option</li>
                <li><kbd>Enter</kbd> submit, then next</li>
                <li><kbd>←</kbd> <kbd>→</kbd> move between questions</li>
              </ul>
            </div>
          )}
        </aside>
      </div>
    );
  }
  return (
    <div className="nb-stack">
      {question}
      {explanation}
    </div>
  );
}

// ── Top bar pieces ──────────────────────────────────────────────────────────
function Progress({ value, tone }) {
  return <div className={`nb-progress${tone ? ` nb-progress--${tone}` : ''}`} aria-hidden="true"><i style={{ width: `${Math.max(0, Math.min(100, value))}%` }} /></div>;
}

// ── A block in progress ─────────────────────────────────────────────────────
function Runner({ form, block, mode, initial, onFinish, onQuit, prefs, update }) {
  const qs = block.questions;
  const learn = mode === 'learn';
  const wide = useWide();
  const runKey = `${RUN_KEY}:${form.id}:${block.id}:${mode}`;
  const [idx, setIdx] = useState(initial?.idx || 0);
  const [answers, setAnswers] = useState(initial?.answers || {});    // qid → option
  const [locked, setLocked] = useState(initial?.locked || {});       // learn: qid → true
  const [flags, setFlags] = useState(initial?.flags || {});          // qid → true
  const [struck, setStruck] = useState(initial?.struck || {});       // qid → { option: true }
  const [deadline] = useState(() => initial?.deadline || (learn ? null : Date.now() + qs.length * SECONDS_PER_QUESTION * 1000));
  const [startedAt] = useState(() => initial?.startedAt || Date.now());
  const [now, setNow] = useState(Date.now());
  const [navOpen, setNavOpen] = useState(false);
  const [confirmEnd, setConfirmEnd] = useState(false);
  const [justAnswered, setJustAnswered] = useState(null);           // qid just submitted (animations)
  const [dir, setDir] = useState(1);
  const warned = useRef({});
  const topRef = useRef(null);

  const q = qs[idx];
  const total = qs.length * SECONDS_PER_QUESTION;
  const left = deadline ? (deadline - now) / 1000 : null;

  // Keep the run on this device.
  useEffect(() => {
    save(runKey, { idx, answers, locked, flags, struck, deadline, startedAt });
  }, [runKey, idx, answers, locked, flags, struck, deadline, startedAt]);

  const finish = useCallback(() => {
    save(runKey, null);
    sfx.complete();
    onFinish({ answers, flags, seconds: Math.round((Date.now() - startedAt) / 1000) });
  }, [runKey, onFinish, answers, flags, startedAt]);

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => { if (left != null && left <= 0) finish(); }, [left, finish]);
  // A calm chime at 5 minutes and at 1 minute left.
  useEffect(() => {
    if (left == null) return;
    for (const mark of [300, 60]) {
      if (left <= mark && left > mark - 2 && !warned.current[mark]) { warned.current[mark] = true; sfx.warn(); }
    }
  }, [left]);

  useEffect(() => { topRef.current?.scrollIntoView({ block: 'start' }); }, [idx]);

  const go = useCallback((n) => {
    const to = Math.max(0, Math.min(qs.length - 1, n));
    if (to === idx) return;
    setDir(to > idx ? 1 : -1);
    setIdx(to); setNavOpen(false); setJustAnswered(null);
    sfx.next();
  }, [qs.length, idx]);
  // Choosing a crossed-out option un-crosses it; crossing out the chosen
  // option clears the choice (as on the real exam's interface).
  const choose = (i) => {
    setAnswers(a => ({ ...a, [q.id]: i }));
    setStruck(s => (s[q.id]?.[i] ? { ...s, [q.id]: { ...s[q.id], [i]: false } } : s));
  };
  const strike = (i) => {
    const on = !struck[q.id]?.[i];
    setStruck(s => ({ ...s, [q.id]: { ...s[q.id], [i]: on } }));
    if (on && answers[q.id] === i) setAnswers(a => { const n = { ...a }; delete n[q.id]; return n; });
    sfx.strike();
  };
  const submit = useCallback(() => {
    if (answers[q.id] == null || locked[q.id]) return;
    setLocked(l => ({ ...l, [q.id]: true }));
    setJustAnswered(q.id);
    if (answers[q.id] === q.answer) sfx.correct(); else sfx.wrong();
  }, [answers, locked, q]);
  const toggleFlag = useCallback(() => { setFlags(f => ({ ...f, [q.id]: !f[q.id] })); sfx.flag(); }, [q.id]);
  const isLocked = learn && !!locked[q.id];

  // Learn: running score and streak (in question order, answered ones only).
  const stats = useMemo(() => {
    let right = 0; let done = 0; let streak = 0;
    for (const x of qs) {
      if (!locked[x.id]) continue;
      done++;
      if (answers[x.id] === x.answer) { right++; streak++; } else streak = 0;
    }
    return { right, done, streak };
  }, [qs, locked, answers]);
  useEffect(() => {
    if (justAnswered && stats.streak >= 3 && answers[justAnswered] === qs.find(x => x.id === justAnswered)?.answer) sfx.sparkle();
  }, [justAnswered]); // eslint-disable-line react-hooks/exhaustive-deps

  // Keyboard: letters choose, Enter submits / moves on, arrows move, M marks.
  useEffect(() => {
    function onKey(e) {
      if (e.target.closest?.('input, textarea, [role="dialog"]') || e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toUpperCase();
      const n = LETTERS.indexOf(k);
      if (k.length === 1 && n >= 0 && n < q.options.length && !isLocked) { choose(n); sfx.select(); return; }
      if (k === 'M' && !learn) { toggleFlag(); return; }
      if (e.key === 'Enter') {
        // Enter on a focused control clicks it natively; only the option
        // buttons are taken over (so Enter after a click still submits).
        const ctl = e.target.closest?.('button, [role="button"]');
        if (ctl && !ctl.classList.contains('nb-opt-btn')) return;
        if (ctl) e.preventDefault();
        if (learn && !isLocked) submit();
        else if (idx < qs.length - 1) go(idx + 1);
      } else if (e.key === 'ArrowRight' && (!learn || isLocked)) go(idx + 1);
      else if (e.key === 'ArrowLeft') go(idx - 1);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [q, isLocked, learn, idx, qs.length, go, submit, toggleFlag]); // eslint-disable-line react-hooks/exhaustive-deps

  const answeredCount = qs.filter(x => answers[x.id] != null).length;
  const unanswered = qs.length - answeredCount;
  const lowTime = left != null && left < 300;
  const split = learn && prefs.layout === 'split' && wide;

  return (
    <div className={`nb-run${split ? ' is-split' : ''}`} ref={topRef}>
      <header className="nb-bar">
        <div className="nb-bar-l">
          <button type="button" className="nb-icon-btn" onClick={onQuit} title="Save and exit" aria-label="Save and exit">←</button>
          <div className="nb-bar-title">
            <strong>{form.name} · {block.name}</strong>
            <span className={`nb-mode-chip nb-mode-chip--${mode}`}>{learn ? 'Learn' : 'Exam'}</span>
          </div>
        </div>
        <div className="nb-bar-c">
          <button type="button" className="nb-navtoggle" onClick={() => { setNavOpen(o => !o); sfx.pop(); }} aria-expanded={navOpen}>
            <b>{idx + 1}</b><span>/ {qs.length}</span><span className={`nb-caret${navOpen ? ' is-up' : ''}`} aria-hidden="true">▾</span>
          </button>
        </div>
        <div className="nb-bar-r">
          {learn && stats.done > 0 && (
            <span className="nb-stat" title="Correct so far">
              <span className="nb-stat-acc">{Math.round((stats.right / stats.done) * 100)}%</span>
              {stats.streak >= 2 && <span className="nb-streak" key={stats.streak}>🔥 {stats.streak}</span>}
            </span>
          )}
          {left != null ? (
            <span className={`nb-clock${lowTime ? ' is-low' : ''}`} title="Block time remaining">
              <span className="nb-clock-ring" style={{ '--p': (left / total) * 100 }} aria-hidden="true" />
              {fmtTime(left)}
            </span>
          ) : (
            <span className="nb-clock is-up" title="Time spent">⏱ {fmtTime((now - startedAt) / 1000)}</span>
          )}
          {!learn && (
            <button type="button" className={`nb-flag${flags[q.id] ? ' is-on' : ''}`} onClick={toggleFlag} aria-pressed={!!flags[q.id]} title="Mark for review (M)">
              <span aria-hidden="true">{flags[q.id] ? '🚩' : '⚑'}</span><span className="nb-flag-t">{flags[q.id] ? 'Marked' : 'Mark'}</span>
            </button>
          )}
          <button type="button" className="nb-end-btn" onClick={() => { setConfirmEnd(true); sfx.pop(); }} title="End the block now and review every question">
            <span aria-hidden="true">⏹</span><span className="nb-end-btn-t">End &amp; review</span><span className="nb-end-btn-s">End</span>
          </button>
          <MusicButton />
          <DisplayMenu prefs={prefs} update={update} compact />
        </div>
        <Progress value={left != null ? (left / total) * 100 : ((learn ? stats.done : answeredCount) / qs.length) * 100}
          tone={left != null ? (lowTime ? 'low' : 'time') : 'done'} />
      </header>

      <div className={`nb-grid-wrap${navOpen ? ' is-open' : ''}`}>
        <div className="nb-grid" role="navigation" aria-label="Questions">
          {qs.map((x, i) => {
            const a = answers[x.id];
            let cls = '';
            if (learn && locked[x.id]) cls = a === x.answer ? ' is-right' : ' is-wrong';
            else if (a != null) cls = ' is-done';
            return (
              <button key={x.id} type="button" className={`nb-cell${cls}${i === idx ? ' is-here' : ''}`} onClick={() => go(i)} tabIndex={navOpen ? 0 : -1}>
                {i + 1}{flags[x.id] ? <i aria-label="marked">🚩</i> : null}
              </button>
            );
          })}
        </div>
      </div>

      <div className={`nb-stage nb-stage--${dir > 0 ? 'fwd' : 'back'}`} key={q.id}>
        <QuestionView q={q} number={idx + 1} total={qs.length} chosen={answers[q.id]}
          onChoose={choose} locked={isLocked} learn={learn} split={split} justAnswered={justAnswered === q.id}
          prefs={prefs} update={update} struck={struck[q.id]} onStrike={strike} />
      </div>

      <footer className="nb-foot">
        <button type="button" className="nb-btn nb-btn--ghost" onClick={() => go(idx - 1)} disabled={idx === 0}>← Previous</button>
        <span className="nb-foot-mid">{answeredCount}/{qs.length} answered</span>
        {learn && !isLocked ? (
          <button type="button" className="nb-btn nb-btn--go" onClick={submit} disabled={answers[q.id] == null}>Submit answer</button>
        ) : idx < qs.length - 1 ? (
          <button type="button" className="nb-btn nb-btn--go" onClick={() => go(idx + 1)}>Next →</button>
        ) : (
          <button type="button" className="nb-btn nb-btn--go" onClick={() => { setConfirmEnd(true); sfx.pop(); }}>{learn ? 'Finish block' : 'End block'}</button>
        )}
      </footer>
      <div className="nb-foot-2">
        <button type="button" className="nb-link" onClick={onQuit}>Save &amp; exit</button>
        <span className="nb-hint"><kbd>A</kbd>–<kbd>F</kbd> choose · <kbd>Enter</kbd> {learn ? 'submit / next' : 'next'}{!learn && <> · <kbd>M</kbd> mark</>}</span>
        <button type="button" className="nb-link" onClick={() => { setConfirmEnd(true); sfx.pop(); }}>End &amp; review</button>
      </div>

      {confirmEnd && (
        <div className="nb-modal" role="dialog" aria-modal="true" aria-labelledby="nb-end-h" onClick={(e) => { if (e.target === e.currentTarget) setConfirmEnd(false); }}>
          <div className="nb-modal-card">
            <div className="nb-modal-icon" aria-hidden="true">{learn ? '🏁' : '⏹'}</div>
            <h3 id="nb-end-h">{unanswered > 0 ? 'End early and review?' : learn ? 'Finish this block?' : 'End this block?'}</h3>
            <div className="nb-end-stats">
              <span><b>{answeredCount}</b> answered</span>
              <span className={unanswered ? 'is-warn' : ''}><b>{unanswered}</b> unanswered</span>
              {!learn && <span><b>{qs.filter(x => flags[x.id]).length}</b> marked</span>}
            </div>
            {unanswered > 0
              ? <p>Unanswered questions count as incorrect in your score. You can still review all {qs.length} questions with their explanations, including the ones you did not reach.</p>
              : <p>You will see your score and can review every question with its explanation.</p>}
            {!learn && <p className="nb-modal-note">Once the block is ended, you cannot change your answers.</p>}
            <div className="nb-modal-row">
              <button type="button" className="nb-btn nb-btn--ghost" onClick={() => setConfirmEnd(false)}>Keep going</button>
              <button type="button" className="nb-btn nb-btn--go" onClick={finish}>End &amp; review</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Score and review list ───────────────────────────────────────────────────
function useCountUp(target, ms = 1100) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { setV(target); return undefined; }
    let raf; const t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / ms);
      setV(Math.round(target * (1 - (1 - k) ** 3)));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
}

function Results({ form, block, mode, result, onReview, onRetake, onBack, prefs, update }) {
  const qs = block.questions;
  const [filter, setFilter] = useState('all');
  const correct = qs.filter(q => result.answers[q.id] === q.answer).length;
  const pct = Math.round((correct / qs.length) * 100);
  const shown = useCountUp(pct);
  const answered = qs.filter(q => result.answers[q.id] != null).length;
  const skipped = qs.length - answered;
  useEffect(() => { const t = setTimeout(() => (pct >= 70 ? sfx.fanfare() : sfx.complete()), 350); return () => clearTimeout(t); }, [pct]);

  // Accuracy by topic (first part of the topic label).
  const topics = useMemo(() => {
    const m = new Map();
    qs.forEach(q => {
      const t = q.topic.split(' / ')[0];
      const r = m.get(t) || { t, n: 0, ok: 0 };
      r.n++; if (result.answers[q.id] === q.answer) r.ok++;
      m.set(t, r);
    });
    return [...m.values()].sort((a, b) => b.n - a.n || a.t.localeCompare(b.t));
  }, [qs, result]);

  const rows = qs.map((q, i) => ({ q, i, a: result.answers[q.id], ok: result.answers[q.id] === q.answer, flag: !!result.flags?.[q.id] }))
    .filter(r => filter === 'all' || (filter === 'wrong' && !r.ok && r.a != null) || (filter === 'skip' && r.a == null) || (filter === 'flag' && r.flag));
  const verdict = pct >= 80 ? 'Outstanding' : pct >= 65 ? 'Strong work' : pct >= 50 ? 'Building up' : 'Keep going';

  return (
    <div className="nb-page nb-page--results">
      <div className="nb-topline">
        <button type="button" className="nb-back" onClick={onBack}>← Blocks</button>
        <span className="nb-top-r"><MusicButton /><DisplayMenu prefs={prefs} update={update} /></span>
      </div>
      <div className="nb-score">
        <div className="nb-score-ring" style={{ '--p': shown }}>
          <span><b>{shown}%</b><small>{correct}/{qs.length}</small></span>
        </div>
        <div className="nb-score-body">
          <span className="nb-eyebrow">{form.name} · {block.name} · {mode === 'learn' ? 'Learn' : 'Exam'}</span>
          <h2>{verdict}</h2>
          <p><strong>{correct}</strong> of {qs.length} correct · time {fmtTime(result.seconds)}
            {mode === 'exam' && <> of {fmtTime(qs.length * SECONDS_PER_QUESTION)}</>}</p>
          {skipped > 0 && (
            <p className="nb-early">
              <span aria-hidden="true">⏹</span> Ended early: <strong>{skipped}</strong> unanswered, counted as incorrect.
              {answered > 0 && <> On the {answered} you answered: <strong>{Math.round((correct / answered) * 100)}%</strong>.</>}
            </p>
          )}
          <div className="nb-row">
            <button type="button" className="nb-btn nb-btn--go" onClick={() => onReview(0)}>Review all questions</button>
            <button type="button" className="nb-btn nb-btn--ghost" onClick={onRetake}>Retake</button>
          </div>
        </div>
      </div>

      <section className="nb-topics">
        <h3 className="nb-sec-h">By subject</h3>
        <div className="nb-topic-grid">
          {topics.map((r, i) => (
            <div key={r.t} className="nb-topic-row" style={{ '--i': i }}>
              <span className="nb-topic-name">{r.t}</span>
              <span className="nb-topic-bar"><i style={{ width: `${(r.ok / r.n) * 100}%` }} /></span>
              <span className="nb-topic-n">{r.ok}/{r.n}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="nb-filter" role="group" aria-label="Filter">
        {[['all', 'All'], ['wrong', 'Incorrect'], ...(skipped ? [['skip', `Unanswered (${skipped})`]] : []), ['flag', 'Marked']].map(([id, label]) => (
          <button key={id} type="button" className={filter === id ? 'is-on' : ''} onClick={() => { setFilter(id); sfx.select(); }}>{label}</button>
        ))}
      </div>

      <ul className="nb-review-list">
        {rows.map(({ q, i, a, ok, flag }, n) => (
          <li key={q.id} style={{ '--i': n }}>
            <button type="button" onClick={() => onReview(i)} className={ok ? 'is-right' : a == null ? 'is-wrong is-skip' : 'is-wrong'}>
              <span className="nb-rl-n">{i + 1}</span>
              <span className="nb-rl-mark" aria-label={ok ? 'correct' : a == null ? 'unanswered' : 'incorrect'}>{ok ? '✓' : a == null ? '–' : '✗'}</span>
              <span className="nb-rl-topic">{q.topic}{flag ? ' 🚩' : ''}</span>
              <span className="nb-rl-ans">
                {a == null ? '—' : LETTERS[a]} <small>→ {LETTERS[q.answer]}</small>
              </span>
            </button>
          </li>
        ))}
        {!rows.length && <li className="nb-empty">Nothing here.</li>}
      </ul>
    </div>
  );
}

function Review({ form, block, result, start, onBack, prefs, update }) {
  const qs = block.questions;
  const wide = useWide();
  const [idx, setIdx] = useState(start);
  const [navOpen, setNavOpen] = useState(true);
  const topRef = useRef(null);
  useEffect(() => { topRef.current?.scrollIntoView({ block: 'start' }); }, [idx]);
  const go = (n) => { const to = Math.max(0, Math.min(qs.length - 1, n)); if (to !== idx) { setIdx(to); sfx.next(); } };
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest?.('[role="dialog"]')) return;
      if (e.key === 'ArrowRight') go(idx + 1); else if (e.key === 'ArrowLeft') go(idx - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });
  const q = qs[idx];
  const correct = qs.filter(x => result.answers[x.id] === x.answer).length;
  const split = prefs.layout === 'split' && wide;
  return (
    <div className={`nb-run${split ? ' is-split' : ''}`} ref={topRef}>
      <header className="nb-bar">
        <div className="nb-bar-l">
          <button type="button" className="nb-icon-btn" onClick={onBack} title="Back to score" aria-label="Back to score">←</button>
          <div className="nb-bar-title"><strong>{form.name} · {block.name}</strong><span className="nb-mode-chip nb-mode-chip--review">Review</span></div>
        </div>
        <div className="nb-bar-c">
          <button type="button" className="nb-navtoggle" onClick={() => setNavOpen(o => !o)} aria-expanded={navOpen}>
            <b>{idx + 1}</b><span>/ {qs.length}</span><span className={`nb-caret${navOpen ? ' is-up' : ''}`} aria-hidden="true">▾</span>
          </button>
        </div>
        <div className="nb-bar-r">
          <span className="nb-stat"><span className="nb-stat-acc">{correct}/{qs.length}</span></span>
          <MusicButton />
          <DisplayMenu prefs={prefs} update={update} compact />
        </div>
        <Progress value={((idx + 1) / qs.length) * 100} tone="done" />
      </header>
      <div className={`nb-grid-wrap${navOpen ? ' is-open' : ''}`}>
        <div className="nb-grid">
          {qs.map((x, i) => (
            <button key={x.id} type="button" onClick={() => go(i)} tabIndex={navOpen ? 0 : -1}
              className={`nb-cell${result.answers[x.id] === x.answer ? ' is-right' : ' is-wrong'}${i === idx ? ' is-here' : ''}`}>
              {i + 1}{result.flags?.[x.id] ? <i aria-label="marked">🚩</i> : null}
            </button>
          ))}
        </div>
      </div>
      <div className="nb-stage nb-stage--fwd" key={q.id}>
        <QuestionView q={q} number={idx + 1} total={qs.length} chosen={result.answers[q.id]} onChoose={() => {}} locked learn split={split}
          prefs={prefs} update={update} />
      </div>
      <footer className="nb-foot">
        <button type="button" className="nb-btn nb-btn--ghost" onClick={() => go(idx - 1)} disabled={idx === 0}>← Previous</button>
        <span className="nb-foot-mid">Review</span>
        {idx < qs.length - 1
          ? <button type="button" className="nb-btn nb-btn--go" onClick={() => go(idx + 1)}>Next →</button>
          : <button type="button" className="nb-btn nb-btn--go" onClick={onBack}>Done</button>}
      </footer>
    </div>
  );
}

// ── Hub ─────────────────────────────────────────────────────────────────────
export default function Nbme({ onExit }) {
  const exit = onExit || (() => { window.location.href = '/?story=1'; });
  const { prefs, update, theme } = usePrefs();
  const music = useMusic();
  const [formId, setFormId] = useState(null);
  const [blockId, setBlockId] = useState(null);
  const [mode, setMode] = useState(null);
  const [view, setView] = useState('forms'); // forms | blocks | mode | run | results | review | analyze
  const [result, setResult] = useState(null);
  const [reviewStart, setReviewStart] = useState(0);
  const [runSeed, setRunSeed] = useState(0);
  const [scores, setScores] = useState(() => load(SCORE_KEY, {}));
  const [reviewFrom, setReviewFrom] = useState('results'); // where Review's back button goes

  const form = NBME_FORMS.find(f => f.id === formId);
  const block = form?.blocks?.find(b => b.id === blockId);
  const runKey = form && block && mode ? `${RUN_KEY}:${form.id}:${block.id}:${mode}` : null;
  const saved = runKey ? load(runKey, null) : null;

  // The app scrolls #root, not the window.
  useEffect(() => { document.getElementById('root')?.scrollTo?.(0, 0); window.scrollTo(0, 0); }, [view]);

  const nav = (v) => { setView(v); sfx.next(); };
  function begin(m, fresh) {
    if (fresh) save(`${RUN_KEY}:${form.id}:${block.id}:${m}`, null);
    setMode(m); setRunSeed(s => s + 1); nav('run');
  }
  function onFinish(r, m = mode) {
    const key = `${form.id}:${block.id}:${m}`;
    const correct = block.questions.filter(q => r.answers[q.id] === q.answer).length;
    const next = { ...scores, [key]: { correct, total: block.questions.length, at: Date.now() } };
    setScores(next); save(SCORE_KEY, next);
    setResult(r); setView('results');
  }
  /** End a saved, half-done block without resuming it, and go to its results. */
  function endSaved(m) {
    const k = `${RUN_KEY}:${form.id}:${block.id}:${m}`;
    const s = load(k, null);
    if (!s) return;
    save(k, null); sfx.complete();
    setMode(m);
    onFinish({ answers: s.answers || {}, flags: s.flags || {}, seconds: Math.round((Date.now() - (s.startedAt || Date.now())) / 1000) }, m);
  }

  const shell = (child) => (
    <MusicCtx.Provider value={music}>
      <div className={`nb nb--t-${theme} nb--fs-${prefs.size}`}>
        <div className="nb-ambient" aria-hidden="true"><span /><span /><span /></div>
        {child}
      </div>
    </MusicCtx.Provider>
  );
  const shared = { prefs, update };

  if (view === 'run' && block) {
    return shell(
      <Runner key={runSeed} form={form} block={block} mode={mode} {...shared}
        initial={saved} onFinish={onFinish} onQuit={() => nav('mode')} />,
    );
  }
  if (view === 'results' && result) {
    return shell(
      <Results form={form} block={block} mode={mode} result={result} {...shared}
        onReview={(i) => { setReviewStart(i); setReviewFrom('results'); nav('review'); }}
        onRetake={() => begin(mode, true)} onBack={() => nav('blocks')} />,
    );
  }
  if (view === 'review' && result && block) {
    return shell(<Review key={`${block.id}:${reviewStart}`} form={form} block={block} result={result} start={reviewStart} {...shared} onBack={() => nav(reviewFrom)} />);
  }
  if (view === 'analyze' && form) {
    return shell(
      <NbmeAnalysis form={form} topRight={<><MusicButton /><DisplayMenu {...shared} /></>} onBack={() => nav('blocks')}
        onReview={(bid, i, entries) => {
          const b = form.blocks.find(x => x.id === bid);
          setBlockId(bid); setResult({ answers: analysisAnswers(b, entries), flags: {} });
          setReviewStart(i); setReviewFrom('analyze'); nav('review');
        }} />,
    );
  }

  return shell(
    <div className="nb-page" key={view}>
      {view === 'forms' && (
        <>
          <div className="nb-topline">
            <button type="button" className="nb-back" onClick={exit}>← Story Mode</button>
            <span className="nb-top-r"><MusicButton /><DisplayMenu {...shared} /></span>
          </div>
          <header className="nb-hero">
            <span className="nb-hero-badge" aria-hidden="true">📋</span>
            <span className="nb-eyebrow">Step 2 CK · Self-assessment</span>
            <h1>NBME <span className="nb-grad">Practice Forms</span></h1>
            <p>Learn each form question by question with clue-by-clue explanations, or sit it under real exam timing.</p>
          </header>
          <div className="nb-cards">
            {NBME_FORMS.map((f, i) => (
              f.blocks ? (
                <button key={f.id} type="button" className="nb-card is-open" style={{ '--i': i }} onClick={() => { setFormId(f.id); nav('blocks'); }}>
                  <span className="nb-card-chip">Open</span>
                  <span className="nb-card-num">{f.name.replace('NBME ', '')}</span>
                  <span className="nb-card-name">{f.name}</span>
                  <span className="nb-card-sub">{f.blocks.filter(b => b.questions).length} of {f.blocks.length} blocks ready</span>
                  <span className="nb-card-cta">Open form <span aria-hidden="true">→</span></span>
                </button>
              ) : (
                <div key={f.id} className="nb-card is-locked" style={{ '--i': i }} aria-disabled="true">
                  <span className="nb-card-num">{f.name.replace('NBME ', '')}</span>
                  <span className="nb-card-name">{f.name}</span>
                  <span className="nb-card-sub">🔒 Coming soon</span>
                </div>
              )
            ))}
          </div>
        </>
      )}

      {view === 'blocks' && form && (
        <>
          <div className="nb-topline">
            <button type="button" className="nb-back" onClick={() => nav('forms')}>← All forms</button>
            <span className="nb-top-r"><MusicButton /><DisplayMenu {...shared} /></span>
          </div>
          <header className="nb-hero">
            <span className="nb-eyebrow">Step 2 CK · Self-assessment</span>
            <h1><span className="nb-grad">{form.name}</span></h1>
            <p>{form.blurb}</p>
          </header>
          <button type="button" className="nb-analyze-cta" onClick={() => nav('analyze')}>
            <span className="nb-analyze-icon" aria-hidden="true">🔬</span>
            <span className="nb-analyze-t">
              <b>Already took {form.name}? Analyze my results</b>
              <small>Enter your answers, tag each miss (knowledge gap, careless, pattern recognition) and each right answer as high or low confidence, and get your weak spots.</small>
            </span>
            <span className="nb-analyze-go" aria-hidden="true">→</span>
          </button>
          <div className="nb-cards nb-cards--blocks">
            {form.blocks.map((b, i) => {
              if (!b.questions) {
                return (
                  <div key={b.id} className="nb-card is-locked" style={{ '--i': i }} aria-disabled="true">
                    <span className="nb-card-num">{i + 1}</span>
                    <span className="nb-card-name">{b.name}</span>
                    <span className="nb-card-sub">🔒 Coming soon</span>
                  </div>
                );
              }
              const sL = scores[`${form.id}:${b.id}:learn`];
              const sE = scores[`${form.id}:${b.id}:exam`];
              return (
                <button key={b.id} type="button" className="nb-card is-open" style={{ '--i': i }} onClick={() => { setBlockId(b.id); nav('mode'); }}>
                  <span className="nb-card-num">{i + 1}</span>
                  <span className="nb-card-name">{b.name}</span>
                  <span className="nb-card-sub">{b.questions.length} questions · {fmtTime(b.questions.length * SECONDS_PER_QUESTION)} exam time</span>
                  {(sL || sE) && (
                    <span className="nb-card-scores">
                      {sL && <span className="nb-pill nb-pill--learn">Learn {Math.round((sL.correct / sL.total) * 100)}%</span>}
                      {sE && <span className="nb-pill nb-pill--exam">Exam {Math.round((sE.correct / sE.total) * 100)}%</span>}
                    </span>
                  )}
                  <span className="nb-card-cta">Choose mode <span aria-hidden="true">→</span></span>
                </button>
              );
            })}
          </div>
        </>
      )}

      {view === 'mode' && form && block && (
        <>
          <div className="nb-topline">
            <button type="button" className="nb-back" onClick={() => nav('blocks')}>← {form.name}</button>
            <span className="nb-top-r"><MusicButton /><DisplayMenu {...shared} /></span>
          </div>
          <header className="nb-hero">
            <span className="nb-eyebrow">{form.name} · {block.name} · {block.questions.length} questions</span>
            <h1>How do you want to <span className="nb-grad">take it?</span></h1>
          </header>
          <div className="nb-modes">
            {['learn', 'exam'].map((m, i) => {
              const s = load(`${RUN_KEY}:${form.id}:${block.id}:${m}`, null);
              const isLearn = m === 'learn';
              return (
                <div key={m} className={`nb-mode nb-mode--${m}`} style={{ '--i': i }}>
                  <span className="nb-mode-icon" aria-hidden="true">{isLearn ? '📖' : '⏱️'}</span>
                  <h2>{isLearn ? 'Learn mode' : 'Exam mode'}</h2>
                  <p className="nb-mode-sub">{isLearn ? 'Understand every question, one at a time.' : 'Real Step 2 CK conditions.'}</p>
                  {isLearn ? (
                    <ul>
                      <li><span aria-hidden="true">✓</span>Answer and explanation right after each question.</li>
                      <li><span aria-hidden="true">✓</span>Tap any option for why it is wrong, and when it would be right.</li>
                      <li><span aria-hidden="true">✓</span>Tap highlighted clues in the vignette to see why they matter.</li>
                      <li><span aria-hidden="true">✓</span>Stacked or side-by-side layout. No time limit.</li>
                    </ul>
                  ) : (
                    <ul>
                      <li><span aria-hidden="true">✓</span>60 minutes per 40 questions (90 s each): <strong>{fmtTime(block.questions.length * SECONDS_PER_QUESTION)}</strong> for this block.</li>
                      <li><span aria-hidden="true">✓</span>Move freely and mark questions for review.</li>
                      <li><span aria-hidden="true">✓</span>No answers until you end the block.</li>
                      <li><span aria-hidden="true">✓</span>Ends automatically when time runs out.</li>
                    </ul>
                  )}
                  <div className="nb-row">
                    {s ? (
                      <>
                        <button type="button" className="nb-btn nb-btn--go" onClick={() => begin(m, false)}>
                          Resume <small className="nb-btn-sub">{Object.keys(s.answers || {}).length}/{block.questions.length} answered</small>
                        </button>
                        <button type="button" className="nb-btn nb-btn--ghost" onClick={() => endSaved(m)}>End &amp; review</button>
                        <button type="button" className="nb-btn nb-btn--ghost" onClick={() => begin(m, true)}>Start over</button>
                      </>
                    ) : (
                      <button type="button" className="nb-btn nb-btn--go" onClick={() => begin(m, true)}>Start {isLearn ? 'learning' : 'exam'} <span aria-hidden="true">→</span></button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>,
  );
}
