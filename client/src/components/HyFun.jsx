import { useState } from 'react';
import { Backdrop, BANKS } from './HydQbank';
import { useUwcPrefs, uwcScreenProps, UwcSettings, UWC_LOOKS } from './UwcExtras';
import './HydQbank.css';
import './HyFun.css';

/**
 * HY Fun: Story Mode's hub for the quick high-yield Qbanks. Each tile opens
 * its own bank: HY Diseases (the subjects' disease cases), HY Pathology (the
 * same Qbank in its own colours) and HY Pharmacology (name the drug).
 *
 * HY Diseases 2 is the advanced sequel: atypical and multi-step presentations
 * of the same diseases. It is meant to unlock once a player completes HY
 * Diseases, and stays locked for everyone until it is built (`locked` below;
 * when it opens, swap that for a check of HY Diseases completion).
 *
 * Make it yours: the hub and all three banks share one set of display
 * settings (the MW Concise Settings sheet, stored apart from MW Concise's).
 * The hub shows the four looks as one-tap picks and opens the full sheet.
 */
const HYF = BANKS.diseases;
const TILES = [
  {
    id: 'diseases', href: '/hy-diseases', icon: '🩺', name: 'HY Diseases', tone: 'diseases',
    sub: 'Fast disease cases, system by system: tap the diagnosis, learn why, beat the clock.',
  },
  {
    id: 'diseases2', icon: '🧬', name: 'HY Diseases 2', tone: 'diseases2', locked: true,
    lockNote: 'Complete HY Diseases to unlock.',
    sub: 'The advanced round: atypical, layered presentations that make you work for the diagnosis.',
  },
  {
    id: 'patho', href: '/hy-pathology', icon: '🔬', name: 'HY Pathology', tone: 'patho',
    sub: 'Name the mechanism: General Pathology, Biochemistry, Endocrinology, Reproductive, Heme & Onc, Immunology, Psychiatry and Renal.',
  },
  {
    id: 'pharm', href: '/hy-pharmacology', icon: '💊', name: 'HY Pharmacology', tone: 'pharm',
    sub: 'Name the drug: uses, mechanisms, side effects, interactions and antidotes. Psychiatry is open.',
  },
];

export default function HyFun({ onExit }) {
  const [prefs, setPref, reset] = useUwcPrefs(HYF.prefsKey, HYF.prefDefaults);
  const [open, setOpen] = useState(false);
  return (
    <div className="hq-screen hq-screen--uwc hq-screen--hyf hf-screen" {...uwcScreenProps(prefs)}>
      <Backdrop />
      <div className="hq-wrap">
        <div className="hq-topbar">
          <button type="button" className="hq-back" onClick={onExit}>← Story Mode</button>
          <span className="hq-top-title">HY Fun</span>
          <button type="button" className="hf-gear" onClick={() => setOpen(true)} aria-label="Settings">⚙️ <span>Settings</span></button>
        </div>

        <header className="hq-hero">
          <span className="hq-kicker"><span className="hq-pulse-dot" /> HY Fun</span>
          <h1>High yield, <em>fast</em>.</h1>
          <p>Pick a bank. Every question ends with a short explanation and the six recall ratings, so you can come back to your knowledge gaps.</p>
        </header>

        <section className="hf-yours" aria-label="Make it yours">
          <div className="hf-yours-head">
            <b>🎨 Make it yours</b>
            <small>Applies to HY Diseases, Pathology and Pharmacology</small>
          </div>
          <div className="hf-looks" role="radiogroup" aria-label="Look">
            {UWC_LOOKS.map(l => (
              <button key={l.id} type="button" role="radio" aria-checked={prefs.look === l.id}
                className={`hf-look${prefs.look === l.id ? ' is-on' : ''}`}
                style={{ '--lb': l.p.bg, '--lc': l.p.card, '--lt': l.p.text, '--la': l.p.accent, '--la2': l.p.accent2 }}
                onClick={() => setPref(l.font ? { look: l.id, font: l.font } : { look: l.id })}>
                <span className="hf-look-pv" aria-hidden="true"><i /><i /><em /></span>
                <b>{l.label}</b>
              </button>
            ))}
          </div>
          <div className="hf-quick">
            <label className="hf-quick-row">
              <span>Text size</span>
              <input type="range" min="14" max="24" step="1" value={prefs.fontSize} onChange={(e) => setPref({ fontSize: Number(e.target.value) })} aria-label="Text size" />
              <b>{prefs.fontSize}px</b>
            </label>
            <div className="hf-quick-row">
              <span>Page width</span>
              <div className="hf-seg">
                {[['focused', 'Focused'], ['wide', 'Wide']].map(([id, label]) => (
                  <button key={id} type="button" className={prefs.width === id ? 'is-on' : ''} onClick={() => setPref({ width: id })}>{label}</button>
                ))}
              </div>
            </div>
            <div className="hf-quick-row">
              <span>Explanation</span>
              <div className="hf-seg">
                {[['stacked', 'Below'], ['q-left', 'Beside']].map(([id, label]) => (
                  <button key={id} type="button" className={prefs.split === id || (id === 'q-left' && prefs.split === 'exp-left') ? 'is-on' : ''} onClick={() => setPref({ split: id })}>{label}</button>
                ))}
              </div>
            </div>
          </div>
          <button type="button" className="hf-more" onClick={() => setOpen(true)}>All settings: colours, fonts, spacing, timing, sound, animation →</button>
        </section>

        <div className="hf-tiles">
          {TILES.map((t, i) => (t.soon || t.locked ? (
            <div key={t.id} className={`hf-tile hf-tile--${t.tone} is-soon${t.locked ? ' is-locked' : ''}`} style={{ '--i': i }} aria-disabled="true">
              <span className="hf-tile-icon" aria-hidden="true">{t.icon}</span>
              <span className="hf-tile-body">
                <span className="hf-tile-name">{t.name} <span className="hf-soon">🔒 {t.locked ? 'Locked' : 'Soon'}</span></span>
                <span className="hf-tile-sub">{t.sub}</span>
                {t.lockNote && <span className="hf-lock-note">{t.lockNote}</span>}
              </span>
            </div>
          ) : (
            <button key={t.id} type="button" className={`hf-tile hf-tile--${t.tone}`} style={{ '--i': i }} onClick={() => { window.location.href = t.href; }}>
              <span className="hf-tile-icon" aria-hidden="true">{t.icon}</span>
              <span className="hf-tile-body">
                <span className="hf-tile-name">{t.name}</span>
                <span className="hf-tile-sub">{t.sub}</span>
              </span>
              <span className="hf-tile-go" aria-hidden="true">→</span>
            </button>
          )))}
        </div>
      </div>
      {open && <UwcSettings prefs={prefs} setPref={setPref} reset={reset} onClose={() => setOpen(false)} variant="hyf" />}
    </div>
  );
}
