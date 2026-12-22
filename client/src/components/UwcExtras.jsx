import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { authFetch } from '../auth';
import { withSourceImage } from '../hyd/uwc/imageStem.mjs';
import { renderStem, segmentStem } from '../utils/renderStem';
import { THEMES as ANKI_THEMES, FONTS, ensureFont } from './anki/ankiCore';
import './UwcExtras.css';
import './UwcLooks.css';
import './UwcMotion.css';
import { uwcSfx } from '../uwcSfx';

/**
 * MW Concise extras, used by HydQbank only for the "uwc" bank:
 *  - display preferences (colour theme, font, size, spacing, width, motion),
 *    the same palettes and choices as the Anki mode, kept in this browser;
 *  - the "MW Original" side panel, which loads the bank question a Concise
 *    case was written around (its `src`, eg NP-008).
 */
const PREFS_KEY = 'mv_uwc_prefs_v1';

// Looks: whole styles (colour, type, decoration and motion together). Arcade
// is the original game look and the only one that takes a colour theme; the
// others are fixed palettes built for long study sessions. Picking a look also
// picks its typeface (the Font setting can still change it afterwards).
export const UWC_LOOKS = [
  { id: 'arcade', label: 'Arcade', blurb: 'Glow, streak bursts, moving background', font: 'sans',
    p: { bg: '#120b03', card: '#2a1a08', text: '#fff6e8', dim: '#d9bf98', accent: '#ffb547', accent2: '#ff7a59' } },
  { id: 'exam', label: 'Exam', blurb: 'Clean and light, like test day', font: 'sans',
    p: { bg: '#eef1f5', card: '#ffffff', text: '#1d2733', dim: '#6a7686', accent: '#2f5fb3', accent2: '#2f5fb3' } },
  { id: 'night', label: 'Night focus', blurb: 'Low-glare slate for late sessions', font: 'sans',
    p: { bg: '#0f141b', card: '#18202a', text: '#cfd7e1', dim: '#8693a3', accent: '#7fb0c9', accent2: '#c9a86a' } },
  { id: 'paper', label: 'Paper', blurb: 'Warm sepia page with serif type', font: 'serif',
    p: { bg: '#efe6d2', card: '#fbf6ea', text: '#2b2418', dim: '#76684f', accent: '#9a4a1f', accent2: '#2f5d7c' } },
];

// 'system' keeps each system's own colours (nephrology amber, endocrine
// violet...); the rest are the Anki palettes.
export const UWC_THEMES = [
  { id: 'system', label: 'By system', swatch: ['#ffb547', '#a26bff'] },
  ...ANKI_THEMES,
];
export { FONTS };
const SPACING = [
  { id: 'cosy', label: 'Cosy' },
  { id: 'comfy', label: 'Comfortable' },
  { id: 'airy', label: 'Airy' },
];
const WIDTHS = [
  { id: 'focused', label: 'Focused' },
  { id: 'wide', label: 'Wide' },
];
// Where the explanation goes once a question is answered (wide screens only;
// phones always stack).
const SPLIT = [
  { id: 'stacked', label: 'Stacked' },
  { id: 'q-left', label: 'Question left' },
  { id: 'exp-left', label: 'Explanation left' },
];
const MOTION = [
  { id: 'full', label: 'Full' },
  { id: 'reduced', label: 'Reduced' },
  { id: 'off', label: 'Still' },
];

// Page animations (separate from the background): how much moves, and how fast.
const ANIM = [
  { id: 'full', label: 'Full' },
  { id: 'subtle', label: 'Subtle' },
  { id: 'off', label: 'Off' },
];
const ANIM_SPEED = [
  { id: 'slow', label: 'Slow' },
  { id: 'normal', label: 'Normal' },
  { id: 'fast', label: 'Fast' },
];
const SOUND_STYLES = [
  { id: 'soft', label: 'Soft' },
  { id: 'chime', label: 'Chime' },
  { id: 'arcade', label: 'Arcade' },
];
// Clock lengths in seconds; 0 = no clock (answer: wait; read: the explanation waits).
const ANSWER_TIMES = [0, 20, 30, 40, 60, 90];
const READ_TIMES = [0, 15, 30, 45, 55, 60, 90];
const CHOICE_LAYOUTS = [
  { id: 'grid', label: 'Two columns' },
  { id: 'list', label: 'One column' },
];
export const MARK_COLOURS = [
  { id: 'yellow', label: 'Yellow', css: 'rgba(255, 216, 77, 0.55)' },
  { id: 'green', label: 'Green', css: 'rgba(110, 231, 160, 0.5)' },
  { id: 'pink', label: 'Pink', css: 'rgba(255, 143, 197, 0.5)' },
  { id: 'blue', label: 'Blue', css: 'rgba(125, 196, 255, 0.5)' },
];
// Settings sections, in panel order (the tabs at the top jump to them).
const SECTIONS = [
  { id: 'look', label: 'Look', icon: '🎨' },
  { id: 'text', label: 'Text', icon: '🔤' },
  { id: 'layout', label: 'Layout', icon: '▦' },
  { id: 'timing', label: 'Timing', icon: '⏱' },
  { id: 'sound', label: 'Sound', icon: '🔊' },
  { id: 'motion', label: 'Animation', icon: '✨' },
  { id: 'study', label: 'Study tools', icon: '🧠' },
];

const reducedBySystem = () => {
  try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return false; }
};
export const UWC_DEFAULTS = {
  look: 'arcade',
  confidence: true,   // ask "sure / unsure" before answering
  labFlags: false,    // lab table: show high / low / normal
  labRanges: false,   // lab table: show the normal range beside each value
  theme: 'system',
  font: 'sans',
  fontSize: 18,       // px, stem and explanation text
  lineHeight: 'relaxed',
  spacing: 'comfy',
  width: 'focused',
  split: 'stacked',
  motion: 'full',
  // Page animations
  anim: 'full',
  animSpeed: 'normal',
  // Timing (seconds; 0 = no clock)
  answerS: 40,
  readS: 55,
  read55: true,
  // Sound
  soundOn: true,
  volume: 70,
  soundStyle: 'soft',
  sfxAnswer: true,
  sfxClock: true,
  sfxTaps: true,
  // Layout and study tools
  choiceLayout: 'grid',
  recallCards: true,  // "Lock it in" hides each detail until tapped
  hintsDefault: false,// show the stem's bold clues from the start
  skipArrows: false,  // leave ↑ / ↓ table questions out of new blocks
  markColour: 'yellow',
  showStreak: true,   // streak and score in the top bar
};
// key / defaults: another bank's own store and starting values (HY Fun keeps
// its settings apart from MW Concise's).
function baseOf(defaults) {
  const reduced = reducedBySystem();
  return { ...UWC_DEFAULTS, motion: reduced ? 'reduced' : 'full', anim: reduced ? 'subtle' : 'full', ...defaults };
}
function load(key, defaults) {
  const base = baseOf(defaults);
  try {
    const v = JSON.parse(localStorage.getItem(key) || 'null');
    if (!v || typeof v !== 'object') return base;
    // Migrate previous MW defaults once. A later explicit 45 stays at 45.
    if (key === PREFS_KEY && !v.read55 && (v.readS === 45 || (!v.read45 && v.readS === 40))) {
      v.readS = base.readS;
    }
    return { ...base, ...v };
  } catch { return base; }
}

export function useUwcPrefs(key = PREFS_KEY, defaults = null) {
  const [prefs, setPrefs] = useState(() => load(key, defaults));
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(prefs)); } catch { /* not remembered */ }
  }, [key, prefs]);
  useEffect(() => { ensureFont(prefs.font); }, [prefs.font]);
  const set = useCallback((patch) => setPrefs(p => ({ ...p, ...patch })), []);
  const reset = useCallback(() => setPrefs(baseOf(defaults)), [defaults]);
  return [prefs, set, reset];
}

// Attributes and CSS variables for the .hq-screen root.
export function uwcScreenProps(prefs) {
  const font = (FONTS.find(f => f.id === prefs.font) || FONTS[0]).css;
  return {
    'data-uwc-look': prefs.look,
    'data-uwc-theme': prefs.theme,
    'data-uwc-spacing': prefs.spacing,
    'data-uwc-width': prefs.width,
    'data-uwc-split': prefs.split,
    'data-uwc-motion': prefs.motion,
    'data-uwc-anim': prefs.anim || 'full',
    'data-uwc-choices': prefs.choiceLayout || 'grid',
    style: {
      '--uwc-anim-k': prefs.animSpeed === 'slow' ? 1.5 : prefs.animSpeed === 'fast' ? 0.6 : 1,
      '--uwc-mark': (MARK_COLOURS.find(m => m.id === prefs.markColour) || MARK_COLOURS[0]).css,
      '--uwc-size': `${prefs.fontSize}px`,
      '--uwc-font': font,
      '--uwc-lh': prefs.lineHeight === 'relaxed' ? 1.72 : 1.5,
    },
  };
}

function Seg({ value, options, onPick, label }) {
  return (
    <div className="uwc-seg" role="radiogroup" aria-label={label}>
      {options.map(o => (
        <button
          key={o.id}
          type="button"
          role="radio"
          aria-checked={value === o.id}
          className={value === o.id ? 'is-on' : ''}
          onClick={() => onPick(o.id)}
        >{o.label}</button>
      ))}
    </div>
  );
}

// The case's lab values as a table under the stem. Two switches, remembered
// on this device: show each value's high / low / normal flag, and show the
// normal range so the student can judge it themselves. Rows that carry a
// clue note are marked when Hints are on, and open their note once answered.
const FLAG_TEXT = { high: '↑ High', low: '↓ Low', normal: 'Normal' };
export function UwcLabTable({ rows, showFlags, showRanges, onFlags, onRanges, live, hints }) {
  const [open, setOpen] = useState(null);
  if (!rows?.length) return null;
  return (
    <div className={`uwc-labt${showFlags ? ' has-flags' : ''}${showRanges ? ' has-ranges' : ''}`}>
      <div className="uwc-labt-head">
        <b>🧪 Labs</b>
        <div className="uwc-labt-switches">
          <button type="button" className={`uwc-labt-sw${showFlags ? ' is-on' : ''}`} aria-pressed={showFlags} onClick={onFlags} title="Show whether each value is high, low or normal">↑↓ High / low</button>
          <button type="button" className={`uwc-labt-sw${showRanges ? ' is-on' : ''}`} aria-pressed={showRanges} onClick={onRanges} title="Show the normal range beside each value">📏 Normal range</button>
        </div>
      </div>
      <div className="uwc-labt-scroll"><table>
        <thead>
          <tr>
            <th scope="col">Test</th>
            <th scope="col">Result</th>
            {showFlags && <th scope="col">Flag</th>}
            {showRanges && <th scope="col" className="uwc-labt-rcol">Normal</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => {
            const canOpen = live && r.note;
            return [
              <tr
                key={`${r.name}-${i}`}
                className={`${r.note && (hints || live) ? 'is-clue' : ''}${canOpen ? ' can-open' : ''}${open === i ? ' is-open' : ''}`}
                onClick={canOpen ? () => setOpen(open === i ? null : i) : undefined}
                tabIndex={canOpen ? 0 : undefined}
                onKeyDown={canOpen ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpen(open === i ? null : i); } } : undefined}
                aria-expanded={canOpen ? open === i : undefined}
              >
                <th scope="row">{r.name}{canOpen && <span className="uwc-labt-q" aria-hidden="true">?</span>}</th>
                <td className="uwc-labt-val">{r.value}{r.unit && /\d$/.test(String(r.value)) ? <small> {r.unit}</small> : null}{showRanges && <small className="uwc-labt-sub">Normal {r.range}{r.unit && !r.ctx ? ` ${r.unit}` : ''}</small>}</td>
                {showFlags && <td><span className={`uwc-labt-flag is-${r.flag || 'none'}`}>{FLAG_TEXT[r.flag] || '—'}</span></td>}
                {showRanges && <td className="uwc-labt-range uwc-labt-rcol">{r.range}{r.unit && !r.ctx ? ` ${r.unit}` : ''}</td>}
              </tr>,
              open === i && (
                <tr key={`${r.name}-${i}-note`} className="uwc-labt-note">
                  <td colSpan={2 + (showFlags ? 1 : 0) + (showRanges ? 1 : 0)}>💡 {r.note}</td>
                </tr>
              ),
            ];
          })}
        </tbody>
      </table></div>
      {live && rows.some(r => r.note) && <small className="uwc-labt-tip">Tap a marked row to see why it matters.</small>}
    </div>
  );
}

// A thumbnail of a look: its page, a card with stem lines, and two choices.
function LookPreview({ p, serif }) {
  return (
    <span className="uwc-look-pv" aria-hidden="true" style={{ background: p.bg, fontFamily: serif ? 'Georgia, serif' : 'inherit' }}>
      <span className="uwc-look-card" style={{ background: p.card, borderColor: `${p.dim}55` }}>
        <i style={{ background: p.text, width: '92%' }} />
        <i style={{ background: p.text, width: '78%' }} />
        <i style={{ background: p.accent, width: '40%' }} />
        <span className="uwc-look-opts">
          <em style={{ borderColor: p.accent, background: `${p.accent}22` }} />
          <em style={{ borderColor: `${p.dim}66` }} />
        </span>
      </span>
      <span className="uwc-look-dot" style={{ background: p.accent2 }} />
    </span>
  );
}

function useEscape(onClose) {
  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') { e.stopPropagation(); onClose(); } };
    window.addEventListener('keydown', k, true);
    return () => window.removeEventListener('keydown', k, true);
  }, [onClose]);
}

// A settings switch bound to one preference.
function PrefToggle({ prefs, setPref, k, title, sub }) {
  return (
    <button type="button" className={`uwc-toggle${prefs[k] ? ' is-on' : ''}`} role="switch" aria-checked={!!prefs[k]} onClick={() => setPref({ [k]: !prefs[k] })}>
      <span className="uwc-toggle-knob" aria-hidden="true" />
      <span><b>{title}</b>{sub && <small>{sub}</small>}</span>
    </button>
  );
}

// One titled block of the settings panel; the tabs scroll to it by data-sec.
function Section({ id, title, children }) {
  return (
    <section className="uwc-sec" data-sec={id}>
      <h3 className="uwc-sec-title"><span aria-hidden="true">{SECTIONS.find(x => x.id === id)?.icon}</span> {title}</h3>
      {children}
    </section>
  );
}

export function UwcSettings({ prefs, setPref, reset, onClose, variant = 'uwc' }) {
  const hyf = variant === 'hyf';
  const closeRef = useRef(null);
  const bodyRef = useRef(null);
  const [active, setActive] = useState('look');
  useEffect(() => { closeRef.current?.focus(); }, []);
  useEscape(onClose);
  // Tabs jump to a section; scrolling highlights the section in view.
  const jump = (id) => {
    setActive(id);
    bodyRef.current?.querySelector(`[data-sec="${id}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const onScroll = () => {
    const box = bodyRef.current; if (!box) return;
    const top = box.getBoundingClientRect().top + 60;
    let cur = SECTIONS[0].id;
    for (const sec of box.querySelectorAll('[data-sec]')) if (sec.getBoundingClientRect().top <= top) cur = sec.dataset.sec;
    setActive(cur);
  };
  const secs = (list, zero) => list.map(n => ({ id: n, label: n ? `${n}s` : zero }));

  return (
    <div className="uwc-back uwc-back--left" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="uwc-sheet uwc-sheet--left" role="dialog" aria-modal="true" aria-label="Settings">
        <div className="uwc-sheet-head">
          <div>
            <b>Settings</b>
            <small>Saved on this device · changes apply instantly</small>
          </div>
          <button type="button" ref={closeRef} className="uwc-x" onClick={onClose} aria-label="Close settings">✕</button>
        </div>
        <nav className="uwc-tabs" aria-label="Settings sections">
          {SECTIONS.map(x => (
            <button key={x.id} type="button" className={active === x.id ? 'is-on' : ''} aria-current={active === x.id ? 'true' : undefined} onClick={() => jump(x.id)}>
              <span aria-hidden="true">{x.icon}</span> {x.label}
            </button>
          ))}
        </nav>

        <div className="uwc-sheet-body" ref={bodyRef} onScroll={onScroll}>
          <Section id="look" title="Look">
            <div className="uwc-field">
              <span className="uwc-label">Style</span>
              <div className="uwc-looks" role="radiogroup" aria-label="Look">
                {UWC_LOOKS.map(l => (
                  <button
                    key={l.id}
                    type="button"
                    role="radio"
                    aria-checked={prefs.look === l.id}
                    className={`uwc-look${prefs.look === l.id ? ' is-on' : ''}`}
                    onClick={() => setPref(l.font ? { look: l.id, font: l.font } : { look: l.id })}
                  >
                    <LookPreview p={l.p} serif={l.font === 'serif'} />
                    <b>{l.label}</b>
                    <small>{l.blurb}</small>
                  </button>
                ))}
              </div>
            </div>
            {prefs.look === 'arcade' && <div className="uwc-field">
              <span className="uwc-label">Colour theme</span>
              <div className="uwc-themes">
                {UWC_THEMES.map(t => (hyf && t.id === 'system' ? { ...t, label: 'Bank colours' } : t)).map(t => (
                  <button
                    key={t.id}
                    type="button"
                    className={`uwc-swatch${prefs.theme === t.id ? ' is-on' : ''}`}
                    aria-pressed={prefs.theme === t.id}
                    onClick={() => setPref({ theme: t.id })}
                  >
                    <span className="uwc-swatch-dot" style={{ background: `linear-gradient(135deg, ${t.swatch[0]}, ${t.swatch[1]})` }} />
                    {t.label}
                  </button>
                ))}
              </div>
            </div>}
            <div className="uwc-field">
              <span className="uwc-label">Highlighter colour</span>
              <div className="uwc-themes">
                {MARK_COLOURS.map(m => (
                  <button key={m.id} type="button" className={`uwc-swatch${prefs.markColour === m.id ? ' is-on' : ''}`} aria-pressed={prefs.markColour === m.id} onClick={() => setPref({ markColour: m.id })}>
                    <span className="uwc-swatch-dot" style={{ background: m.css }} />{m.label}
                  </button>
                ))}
              </div>
            </div>
          </Section>

          <Section id="text" title="Text">
            <div className="uwc-field">
              <span className="uwc-label">Font</span>
              <Seg label="Font" value={prefs.font} options={FONTS} onPick={(id) => setPref({ font: id })} />
            </div>
            <label className="uwc-field">
              <span className="uwc-label uwc-label--row">Text size <b>{prefs.fontSize}px</b></span>
              <input type="range" min="14" max="26" step="1" value={prefs.fontSize} onChange={e => setPref({ fontSize: Number(e.target.value) })} />
            </label>
            <div className="uwc-field">
              <span className="uwc-label">Line height</span>
              <Seg label="Line height" value={prefs.lineHeight} options={[{ id: 'normal', label: 'Normal' }, { id: 'relaxed', label: 'Relaxed' }]} onPick={(id) => setPref({ lineHeight: id })} />
            </div>
          </Section>

          <Section id="layout" title="Layout">
            <div className="uwc-field">
              <span className="uwc-label">Spacing</span>
              <Seg label="Spacing" value={prefs.spacing} options={SPACING} onPick={(id) => setPref({ spacing: id })} />
            </div>
            <div className="uwc-field">
              <span className="uwc-label">Page width</span>
              <Seg label="Page width" value={prefs.width} options={WIDTHS} onPick={(id) => setPref({ width: id })} />
            </div>
            <div className="uwc-field">
              <span className="uwc-label">Answer choices</span>
              <Seg label="Answer choices" value={prefs.choiceLayout} options={CHOICE_LAYOUTS} onPick={(id) => setPref({ choiceLayout: id })} />
            </div>
            <div className="uwc-field">
              <span className="uwc-label">Explanation layout</span>
              <Seg label="Explanation layout" value={prefs.split} options={SPLIT} onPick={(id) => setPref({ split: id })} />
              <small className="uwc-hint">Side by side on screens 1000px and wider; phones always stack.</small>
            </div>
            <div className="uwc-field">
              <PrefToggle prefs={prefs} setPref={setPref} k="showStreak" title="Show streak and score" sub="The 🔥 streak and ✓ count in the top bar." />
            </div>
          </Section>

          <Section id="timing" title="Timing">
            <div className="uwc-field">
              <span className="uwc-label">Time to answer</span>
              <Seg label="Time to answer" value={prefs.answerS} options={secs(ANSWER_TIMES, 'No clock')} onPick={(n) => setPref({ answerS: n })} />
            </div>
            <div className="uwc-field">
              <span className="uwc-label">Time to read the explanation</span>
              <Seg label="Time to read" value={prefs.readS} options={secs(hyf ? READ_TIMES.filter(t => t !== 55) : READ_TIMES, 'No clock')} onPick={(n) => setPref({ readS: n })} />
              <small className="uwc-hint">With no reading clock the explanation waits for you. Clocks pause while a pop-up is open.</small>
            </div>
          </Section>

          <Section id="sound" title="Sound">
            <div className="uwc-field">
              <PrefToggle prefs={prefs} setPref={setPref} k="soundOn" title="Sound effects" sub="Answers, clock, taps and the end-of-block fanfare." />
            </div>
            <div className={`uwc-sub${prefs.soundOn ? '' : ' is-off'}`}>
              <label className="uwc-field">
                <span className="uwc-label uwc-label--row">Volume <b>{prefs.volume}%</b></span>
                <input type="range" min="0" max="100" step="5" value={prefs.volume} disabled={!prefs.soundOn}
                  onChange={e => setPref({ volume: Number(e.target.value) })}
                  onPointerUp={() => uwcSfx.preview()} onKeyUp={() => uwcSfx.preview()} />
              </label>
              <div className="uwc-field">
                <span className="uwc-label">Style</span>
                <Seg label="Sound style" value={prefs.soundStyle} options={SOUND_STYLES} onPick={(id) => { setPref({ soundStyle: id }); setTimeout(() => uwcSfx.preview(), 30); }} />
              </div>
              <div className="uwc-field">
                <span className="uwc-label">Play sounds for</span>
                <PrefToggle prefs={prefs} setPref={setPref} k="sfxAnswer" title="Right and wrong answers" sub="Plus streaks and the start and end of a block." />
                <PrefToggle prefs={prefs} setPref={setPref} k="sfxClock" title="The clock" sub="Ticks in the last 5 seconds and time-up." />
                <PrefToggle prefs={prefs} setPref={setPref} k="sfxTaps" title="Taps and tools" sub="Buttons, clue pop-ups, highlighter, cross-out, recall cards." />
              </div>
              <button type="button" className="uwc-preview" onClick={() => uwcSfx.preview()} disabled={!prefs.soundOn}>▶ Play a sample</button>
            </div>
          </Section>

          <Section id="motion" title="Animation">
            <div className="uwc-field">
              <span className="uwc-label">Page animations</span>
              <Seg label="Page animations" value={prefs.anim} options={ANIM} onPick={(id) => setPref({ anim: id })} />
              <small className="uwc-hint">Cards sliding in, choices appearing, right and wrong feedback, the explanation unfolding.</small>
            </div>
            <div className="uwc-field">
              <span className="uwc-label">Animation speed</span>
              <Seg label="Animation speed" value={prefs.animSpeed} options={ANIM_SPEED} onPick={(id) => setPref({ animSpeed: id })} />
            </div>
            <div className="uwc-field">
              <span className="uwc-label">Background motion</span>
              <Seg label="Background motion" value={prefs.motion} options={MOTION} onPick={(id) => setPref({ motion: id })} />
            </div>
          </Section>

          <Section id="study" title="Study tools">
            <div className="uwc-field">
              <PrefToggle prefs={prefs} setPref={setPref} k="confidence" title="Confidence check" sub="Mark sure or unsure before you answer; results list lucky guesses and confident misses." />
              <PrefToggle prefs={prefs} setPref={setPref} k="hintsDefault" title="Hints on from the start" sub="Show the stem's key clues in bold on every question." />
              {!hyf && <PrefToggle prefs={prefs} setPref={setPref} k="skipArrows" title="Skip arrow questions" sub="Leave questions answered with a table of ↑ / ↓ changes out of new blocks." />}
              <PrefToggle prefs={prefs} setPref={setPref} k="recallCards" title="Recall cards" sub={'"Lock it in" hides each detail until you tap. Off: every point is shown.'} />
              <small className="uwc-hint">On every question: right-click or long-press a choice to cross it out, and 🖍 Highlight to mark the stem.</small>
            </div>
          </Section>

          <button type="button" className="uwc-reset" onClick={reset}>Reset everything to defaults</button>
        </div>
      </div>
    </div>
  );
}

// The bank question behind a Concise case, in a drawer from the right.
export function UwcOriginal({ srcId, onClose }) {
  const [state, setState] = useState({ status: 'loading' });
  const [showAnswer, setShowAnswer] = useState(false);
  const closeRef = useRef(null);
  useEffect(() => { closeRef.current?.focus(); }, []);
  useEscape(onClose);

  useEffect(() => {
    let alive = true;
    setState({ status: 'loading' }); setShowAnswer(false);
    authFetch(`/api/medworld-questions/by-id/${encodeURIComponent(srcId)}`)
      .then(async r => {
        if (!alive) return;
        if (r.status === 401) return setState({ status: 'signin' });
        if (r.status === 404) return setState({ status: 'missing' });
        if (!r.ok) return setState({ status: 'error' });
        const { question } = await r.json();
        if (alive) setState({ status: 'ok', q: question });
      })
      .catch(() => alive && setState({ status: 'error' }));
    return () => { alive = false; };
  }, [srcId]);

  const q = state.q;
  const options = q && (Array.isArray(q.options) ? q.options : Object.values(q.options || {}));
  const letter = (i) => 'ABCDEFGHIJ'[i];
  const isCorrect = (opt, i) => q && (q.correct === opt || q.correct === letter(i) || q.correct === i);

  return (
    <div className="uwc-drawer-back" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <aside className="uwc-drawer" role="dialog" aria-modal="true" aria-label={`MW Original question ${srcId}`}>
        <div className="uwc-sheet-head">
          <div>
            <b>📄 MW Original</b>
            <small>{srcId} · ❚❚ clock paused</small>
          </div>
          <button type="button" ref={closeRef} className="uwc-x" onClick={onClose} aria-label="Close original question">✕</button>
        </div>

        <div className="uwc-drawer-body">
          {state.status === 'loading' && <p className="uwc-note">Loading the question…</p>}
          {state.status === 'signin' && <p className="uwc-note">Sign in to open the original question.</p>}
          {state.status === 'missing' && <p className="uwc-note">Question {srcId} is not in the bank yet.</p>}
          {state.status === 'error' && <p className="uwc-note">Could not load the question. Check your connection and try again.</p>}
          {state.status === 'ok' && q && (
            <>
              <div className="uwc-orig-stem stem-text">{renderStem(q.question)}</div>
              <UwcFigures images={Array.isArray(q.stem_images) && q.stem_images.length ? q.stem_images : q.image_url ? [q.image_url] : []} />
              {options?.length > 0 && (
                <ol className="uwc-orig-opts">
                  {options.map((o, i) => (
                    <li key={i} className={showAnswer && isCorrect(o, i) ? 'is-right' : ''}>
                      <span className="uwc-orig-l">{letter(i)}</span>
                      <span>{typeof o === 'string' ? o : o?.text || ''}</span>
                    </li>
                  ))}
                </ol>
              )}
              {!showAnswer ? (
                <button type="button" className="uwc-reveal" onClick={() => setShowAnswer(true)}>Show answer and explanation</button>
              ) : q.explanation ? (
                <div className="uwc-orig-exp">
                  <span className="uwc-label">Explanation</span>
                  <div className="stem-text">{renderStem(q.explanation)}</div>
                </div>
              ) : null}
            </>
          )}
        </div>
      </aside>
    </div>
  );
}

// Attach each case's MW Original answer options (c.orig = { options, correct })
// so the run's choices match the MW Original game mode. Cases whose question
// is missing, or a failed / slow request (4 s), keep their own choices.
export async function withOriginalOptions(list) {
  const ids = [...new Set(list.map(c => c.src).filter(Boolean))];
  if (!ids.length) return list;
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 4000);
  const found = {};
  try {
    for (let i = 0; i < ids.length; i += 100) {
      const r = await authFetch(`/api/medworld-questions/options?imageStems=1&ids=${encodeURIComponent(ids.slice(i, i + 100).join(','))}`, { signal: ctl.signal });
      if (!r.ok) break;
      Object.assign(found, (await r.json()).options || {});
    }
  } catch {
    // Keep completed batches. Never ask a known picture question without its figure.
  } finally {
    clearTimeout(timer);
  }
  return list.map(c => {
    const o = found[c.src];
    const okLetter = o && /^[A-J]$/.test(o.correct) && o.correct.charCodeAt(0) - 65 < o.options.length;
    if (!okLetter || !o.options.every(x => typeof x === 'string')) {
      return c.requiresFigure || o?.images?.length ? null : c;
    }
    const item = withSourceImage({ ...c, orig: o }, o);
    if (item?.sourceImage) {
      const raw = item.s.replace(/\*\*/g, '');
      if (segmentStem(raw).some(b => b.type !== 'prose')) item.formattedSource = raw;
    }
    return item;
  }).filter(Boolean);
}

export function UwcSourceTable({ text, stemRef }) {
  return <div ref={stemRef} className="hq-stem stem-text">{renderStem(text)}</div>;
}

// A question's figures (stem images). Tap one to see it full screen.
export function UwcFigures({ images }) {
  const [big, setBig] = useState(null);
  useEffect(() => {
    if (big == null) return undefined;
    const k = (e) => { if (e.key === 'Escape') { e.stopPropagation(); setBig(null); } };
    window.addEventListener('keydown', k, true);
    return () => window.removeEventListener('keydown', k, true);
  }, [big]);
  const list = (images || []).filter(u => typeof u === 'string' && u);
  if (!list.length) return null;
  return (
    <>
      <div className="uwc-figs">
        {list.map((u, i) => (
          <button key={u} type="button" className="uwc-fig" onClick={() => setBig(u)} aria-label={`Open figure ${i + 1} full screen`}>
            <img src={u} alt={`Figure ${i + 1}`} loading="lazy" />
            {list.length > 1 && <span className="uwc-fig-n">{i + 1}</span>}
          </button>
        ))}
      </div>
      {/* Rendered at the page root: inside the question card (which animates,
          so it holds a transform) "fixed" would be trapped in the card and the
          explanation panel would paint over the figure. */}
      {big && createPortal(
        <div className="uwc-lightbox" role="dialog" aria-modal="true" aria-label="Figure" onClick={() => setBig(null)}>
          <img src={big} alt="Figure, full size" />
          <button type="button" className="uwc-x uwc-lightbox-x" onClick={() => setBig(null)} aria-label="Close figure">✕</button>
        </div>,
        document.body,
      )}
    </>
  );
}
