import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { Backdrop } from './HydBackdrop';
import { HY_PREFERENCES } from '../hyd/preferences';
import { useUwcPrefs, uwcScreenProps, UwcSettings } from './UwcExtras';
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
 * HY Diseases, HY Pathology and HY Pharmacology each have a Rapid version
 * (one-line questions, components/HyRapid.jsx): a small ⚡ Rapid button
 * beside the tile (`rapid` below).
 *
 * Make it yours: the hub and all three banks share one set of display
 * settings (the MW Concise Settings sheet, stored apart from MW Concise's).
 * The hub's ⚙️ Settings opens that sheet.
 *
 * Step 2 CK has its own HY Fun (/hy-fun-step2, `step={2}`): the same hub with
 * its own banks, none of Step 1's. First: Best Next Step.
 */
const TILES = [
  {
    id: 'diseases', href: '/hy-diseases', rapid: '/hy-diseases-rapid', icon: '🩺', name: 'HY Diseases', tone: 'diseases',
    sub: 'Fast disease cases, system by system: tap the diagnosis, learn why, beat the clock.',
  },
  {
    id: 'diseases2', icon: '🧬', name: 'HY Diseases 2', tone: 'diseases2', locked: true,
    lockNote: 'Complete HY Diseases to unlock.',
    sub: 'The advanced round: atypical, layered presentations that make you work for the diagnosis.',
  },
  {
    id: 'patho', href: '/hy-pathology', rapid: '/hy-pathology-rapid', icon: '🔬', name: 'HY Pathology', tone: 'patho',
    sub: 'Name the mechanism: General Pathology, Biochemistry, Endocrinology, Reproductive, Heme & Onc, Immunology, Psychiatry and Renal.',
  },
  {
    id: 'pharm', href: '/hy-pharmacology', rapid: '/hy-pharmacology-rapid', icon: '💊', name: 'HY Pharmacology', tone: 'pharm',
    sub: 'Name the drug: uses, mechanisms, side effects, interactions and antidotes. Psychiatry is open.',
  },
  {
    id: 'words', href: '/hy-words', icon: '💬', name: 'HY Words', tone: 'words',
    sub: 'See the word, think the disease: buzzwords from question stems, one reflex at a time. Heme & Onc (110), Microbiology (135), Gastroenterology (121), Neurology (161) and MSK & Skin (147) are open.',
  },
  {
    id: 'bigotry', href: '/hy-bigotry', icon: '🌍', name: 'HY Bigotry', tone: 'bigotry',
    sub: 'Who walks in with what: ancestry, place and job point to the classic diagnosis. 111 questions — Sarcoid, Tay-Sachs, valley fever and more.',
  },
  {
    id: 'risk', href: '/hy-risk-factors', icon: '🎯', name: 'Risk Factors', tone: 'risk',
    sub: '#1 risk factors, most common causes and most serious complications, system by system — plus teratogens and military medicine. 279 quick questions.',
  },
  {
    id: 'anatomy', href: '/hy-anatomy', icon: '🦴', name: 'HY Anatomy', tone: 'anat',
    sub: 'The 100 most important anatomy and embryology concepts: nerve injuries, landmarks, vessels, clefts and cysts, region by region. 240 quick questions.',
  },
  {
    id: 'prognosis', href: '/hy-prognosis', icon: '🔮', name: 'HY Prognosis', tone: 'prog',
    sub: 'How diseases run and end: natural course, good and bad prognostic factors, long-term risks and causes of death, and what to counsel. 120 quick questions.',
  },
  {
    id: 'past', href: '/past-usmle?step=1', icon: '📜', name: 'Past USMLE', tone: 'past',
    sub: 'Questions rebuilt from recalls of real exam sittings: pick Step 1 or Step 2 CK, the year and the month, then play the paper. Step 1: April 2023 (182), June 2023 (66) and July 2023 (129). Step 2 CK: 15 July 2023 (815) and 28 July 2023 (117). Checked answers, simple explanations and recall ratings.',
  },
];

// Step 2 CK's HY Fun: its own game modes, not Step 1's.
const TILES_STEP2 = [
  {
    id: 'nextstep', href: '/hy-next-step', icon: '🩺', name: 'Best Next Step', tone: 'nstep',
    sub: 'Every Step 2 CK disease: the best initial test, the most accurate test, the next step or the treatment, plus every card from your Anki deck. 347 questions: all of GI and 12 more systems.',
  },
  {
    id: 'words2', href: '/hy-words-step2', icon: '💬', name: 'HY Words', tone: 'words',
    sub: 'See the clue, know the next step: a phrase from a stem, the test or treatment it calls for, and the disease behind it. Neurology is open: 215 cards.',
  },
  {
    id: 'screening', href: '/hy-screening', icon: '🩻', name: 'HY Screening', tone: 'scr',
    sub: 'USPSTF screening and prevention: who, when, which test, how often, high-risk colon schedules, the grades, and what not to screen. 145 quick questions.',
  },
  {
    id: 'past2', href: '/past-usmle?step=2', icon: '📜', name: 'Past USMLE', tone: 'past',
    sub: 'Step 2 CK questions rebuilt from recalls of real sittings: choose the year and month, then play the paper. Open: 15 July 2023 (815 questions) and 28 July 2023 (117, with exam pictures), with checked answers, simple explanations and recall ratings.',
  },
];

export default function HyFun({ onExit, step = 1 }) {
  const navigate = useNavigate();
  const step2 = step === 2;
  const tiles = step2 ? TILES_STEP2 : TILES;
  const [prefs, setPref, reset] = useUwcPrefs(HY_PREFERENCES.prefsKey, HY_PREFERENCES.prefDefaults);
  const [open, setOpen] = useState(false);
  return (
    <div className="hq-screen hq-screen--uwc hq-screen--hyf hf-screen" {...uwcScreenProps(prefs)}>
      <Backdrop />
      <div className="hq-wrap">
        <div className="hq-topbar">
          <button type="button" className="hq-back" onClick={onExit}>← Training Grounds</button>
          <span className="hq-top-title">{step2 ? 'HY Fun · Step 2 CK' : 'HY Fun'}</span>
          <button type="button" className="hf-gear" onClick={() => setOpen(true)} aria-label="Settings">⚙️ <span>Settings</span></button>
        </div>

        <header className="hq-hero">
          <span className="hq-kicker"><span className="hq-pulse-dot" /> {step2 ? 'HY Fun · Step 2 CK' : 'HY Fun'}</span>
          {step2 ? <h1>Know the <em>next step</em>.</h1> : <h1>High yield, <em>fast</em>.</h1>}
          <p>Pick a bank. Every question ends with a short explanation and the six recall ratings, so you can come back to your knowledge gaps.</p>
        </header>

        <div className="hf-tiles">
          {tiles.map((t, i) => (t.soon || t.locked ? (
            <div key={t.id} className={`hf-tile hf-tile--${t.tone} is-soon${t.locked ? ' is-locked' : ''}`} style={{ '--i': i }} aria-disabled="true">
              <span className="hf-tile-icon" aria-hidden="true">{t.icon}</span>
              <span className="hf-tile-body">
                <span className="hf-tile-name">{t.name} <span className="hf-soon">🔒 {t.locked ? 'Locked' : 'Soon'}</span></span>
                <span className="hf-tile-sub">{t.sub}</span>
                {t.lockNote && <span className="hf-lock-note">{t.lockNote}</span>}
              </span>
            </div>
          ) : (
            <div key={t.id} className={t.rapid ? 'hf-row' : 'hf-row hf-row--solo'}>
              <button type="button" className={`hf-tile hf-tile--${t.tone}`} style={{ '--i': i }} onClick={() => { navigate(t.href); }}>
                <span className="hf-tile-icon" aria-hidden="true">{t.icon}</span>
                <span className="hf-tile-body">
                  <span className="hf-tile-name">{t.name}</span>
                  <span className="hf-tile-sub">{t.sub}</span>
                </span>
                <span className="hf-tile-go" aria-hidden="true">→</span>
              </button>
              {t.rapid && (
                <button type="button" className={`hf-rapid hf-rapid--${t.tone}`} style={{ '--i': i }}
                  onClick={() => { navigate(t.rapid); }} aria-label={`${t.name} Rapid`} title={`${t.name} Rapid: one-line questions`}>
                  <span className="hf-rapid-bolt" aria-hidden="true">⚡</span>
                  <span className="hf-rapid-label">Rapid</span>
                </button>
              )}
            </div>
          )))}
        </div>
      </div>
      {open && <UwcSettings prefs={prefs} setPref={setPref} reset={reset} onClose={() => setOpen(false)} variant="hyf" />}
    </div>
  );
}
