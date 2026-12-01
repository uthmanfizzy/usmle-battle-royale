import { Backdrop } from './HydQbank';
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
 */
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
  return (
    <div className="hq-screen hf-screen">
      <Backdrop />
      <div className="hq-wrap">
        <div className="hq-topbar">
          <button type="button" className="hq-back" onClick={onExit}>← Story Mode</button>
          <span className="hq-top-title">HY Fun</span>
          <span className="hf-spacer" aria-hidden="true" />
        </div>

        <header className="hq-hero">
          <span className="hq-kicker"><span className="hq-pulse-dot" /> HY Fun</span>
          <h1>High yield, <em>fast</em>.</h1>
          <p>Pick a bank. Every question ends with a short explanation and the six recall ratings, so you can come back to your knowledge gaps.</p>
        </header>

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
    </div>
  );
}
