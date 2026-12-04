import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CASES, CATEGORIES, keyOf, ageText, sexWord, avatarOf, canPair,
} from '../epi/classicPatientData';
import { sfx } from '../minigameSfx';
import SfxToggle from './SfxToggle';
import './ClassicPatient.css';

/**
 * HY Bigotry (was Classic Patient; part of HY Fun) — learn who walks in with what.
 *
 * Every vignette opens with the patient: age, sex, ancestry, where they live
 * or have been, what they do. Those words shift the odds on purpose, and this
 * game drills hearing them.
 *
 *   NAME THE DIAGNOSIS — a patient card comes up (no findings), pick the
 *     classic diagnosis. One clinical clue can be revealed for half points.
 *   FIND THE PATIENT   — a diagnosis comes up, pick the classic patient out
 *     of four cards.
 *
 * Choices are never two right answers: cases whose key is the same or close
 * ("Irish" and "Northern European") are never offered side by side
 * (canPair in epi/classicPatientData.js).
 *
 * Nothing is saved to the server — like the other minigames, a run is practice.
 */

const RUN_LENGTH = 10;
const POINTS = 10;
const CLUE_POINTS = 5;
const STREAK_BONUS = 2;   // per answer once the streak reaches 3

const MODES = {
  dx:  { label: 'Name the diagnosis', icon: '🩺', blurb: 'See the patient, name the classic diagnosis.' },
  who: { label: 'Find the patient',   icon: '🔎', blurb: 'See the diagnosis, pick its classic patient.' },
};
const CAT_FILTERS = {
  all: { label: 'Everything', icon: '🌍' },
  ...Object.fromEntries(Object.entries(CATEGORIES).map(([k, v]) => [k, { label: v.label, icon: v.icon }])),
};

const shuffle = (a) => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

const load = (k, ok, d) => { try { const v = localStorage.getItem(k); return ok.includes(v) ? v : d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, v); } catch { /* not remembered */ } };

/** Three distractors that can sit beside the target — look-alikes first. */
function distractorsFor(t) {
  const fits = shuffle(CASES.filter(o => o.cat === t.cat && canPair(t, o)));
  const ordered = [...fits.filter(o => o.group === t.group), ...fits.filter(o => o.group !== t.group)];
  const out = [];
  for (const o of ordered) {
    // A same-group look-alike makes it a real decision; cap it at two so a
    // round is not four near-identical tick fevers.
    if (o.group === t.group && out.filter(x => x.group === t.group).length >= 2) continue;
    if (out.some(x => x.dx === o.dx)) continue;
    out.push(o);
    if (out.length === 3) break;
  }
  // Fallback for small pools: anything pairable with the target.
  for (const o of fits) { if (out.length === 3) break; if (!out.includes(o) && !out.some(x => x.dx === o.dx)) out.push(o); }
  return out;
}

function buildRounds(cat) {
  const pool = cat === 'all' ? CASES : CASES.filter(c => c.cat === cat);
  return shuffle(pool).slice(0, RUN_LENGTH).map(t => ({ t, options: shuffle([t, ...distractorsFor(t)]) }));
}

function Facts({ c, showKey = true }) {
  const key = keyOf(c);
  const rows = [
    c.who && { icon: '🧬', label: 'Ancestry', v: c.who },
    c.where && { icon: '📍', label: 'Place', v: c.where },
    c.exp && { icon: '🛠️', label: 'Exposure', v: c.exp },
  ].filter(Boolean);
  return (
    <ul className="cp-facts">
      {rows.map(r => (
        <li key={r.label} className={showKey && r.v === key ? 'is-key' : ''}>
          <span aria-hidden="true">{r.icon}</span>
          <small>{r.label}</small>
          <b>{r.v}</b>
        </li>
      ))}
    </ul>
  );
}

function PatientCard({ c, big = false, children }) {
  return (
    <div className={`cp-card${big ? ' is-big' : ''}`} data-cat={c.cat}>
      <div className="cp-band" aria-hidden="true" />
      <div className="cp-card-head">
        <span className="cp-avatar" aria-hidden="true">{avatarOf(c)}</span>
        <div>
          <div className="cp-card-kicker">Patient</div>
          <div className="cp-card-who">{ageText(c)} {sexWord(c)}</div>
        </div>
      </div>
      <Facts c={c} />
      {children}
    </div>
  );
}

function Atlas({ onBack }) {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('ancestry');
  const needle = q.trim().toLowerCase();
  const groups = useMemo(() => {
    const list = CASES.filter(c => (needle ? true : c.cat === cat))
      .filter(c => !needle || [keyOf(c), c.dx, c.clue, c.why, c.who, c.where, c.exp]
        .some(s => s && s.toLowerCase().includes(needle)));
    const by = new Map();
    for (const c of list) {
      const k = keyOf(c);
      if (!by.has(k)) by.set(k, []);
      by.get(k).push(c);
    }
    return [...by.entries()];
  }, [cat, needle]);

  return (
    <section className="cp-atlas">
      <div className="cp-atlas-top">
        <button type="button" className="cp-btn is-ghost" onClick={onBack}>← Back</button>
        <h2>Pattern Atlas</h2>
      </div>
      <p className="cp-lede">Every classic patient in the game, grouped by the words that carry the pattern.</p>
      <div className="cp-atlas-controls">
        <input
          className="cp-search" type="search" value={q} placeholder="Search a disease, a place, a job…"
          onChange={e => setQ(e.target.value)} aria-label="Search the atlas"
        />
        {!needle && (
          <div className="cp-seg" role="tablist">
            {Object.entries(CATEGORIES).map(([k, v]) => (
              <button key={k} type="button" role="tab" aria-selected={cat === k}
                className={cat === k ? 'is-on' : ''} onClick={() => setCat(k)}>
                <span aria-hidden="true">{v.icon}</span> {v.label}
              </button>
            ))}
          </div>
        )}
      </div>
      {groups.length === 0 && <p className="cp-empty">Nothing matches “{q}”.</p>}
      <div className="cp-atlas-grid">
        {groups.map(([k, list]) => (
          <div key={k} className="cp-atlas-group" data-cat={list[0].cat}>
            <h3><span aria-hidden="true">{CATEGORIES[list[0].cat].icon}</span> {k}</h3>
            <ul>
              {list.map(c => (
                <li key={c.id}>
                  <div className="cp-atlas-row">
                    <span className="cp-atlas-pt">{avatarOf(c)} {ageText(c)} {sexWord(c)}</span>
                    <b>{c.dx}</b>
                  </div>
                  <p>{c.why}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function ClassicPatient({ onExit }) {
  const [phase, setPhase] = useState('intro');   // intro | run | summary | atlas
  const [mode, setMode] = useState(() => load('mv_cp_mode', Object.keys(MODES), 'dx'));
  const [cat, setCat] = useState(() => load('mv_cp_cat', Object.keys(CAT_FILTERS), 'all'));
  const [rounds, setRounds] = useState([]);
  const [ri, setRi] = useState(0);
  const [picked, setPicked] = useState(null);
  const [clue, setClue] = useState(false);
  const [log, setLog] = useState([]);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(0);

  // The page scrolls inside .cp (position: fixed), not the window.
  const rootRef = useRef(null);
  useEffect(() => { rootRef.current?.scrollTo?.(0, 0); }, [phase, ri]);

  const round = rounds[ri] || null;
  const t = round?.t;
  const answered = picked != null;

  const start = () => {
    sfx.select();
    setRounds(buildRounds(cat));
    setRi(0); setPicked(null); setClue(false);
    setLog([]); setScore(0); setStreak(0); setBest(0);
    setPhase('run');
  };

  const answer = (o) => {
    if (answered) return;
    const right = o.id === t.id;
    const nextStreak = right ? streak + 1 : 0;
    const pts = right ? (clue ? CLUE_POINTS : POINTS) + (nextStreak >= 3 ? STREAK_BONUS : 0) : 0;
    setPicked(o.id);
    setStreak(nextStreak);
    setBest(b => Math.max(b, nextStreak));
    setScore(s => s + pts);
    setLog(l => [...l, { t, right, pts, clue }]);
    if (right) sfx.correct(); else sfx.wrong();
  };

  const next = () => {
    if (ri + 1 >= rounds.length) {
      sfx.complete();
      setPhase('summary');
        return;
    }
    sfx.next();
    setRi(i => i + 1); setPicked(null); setClue(false);
  };

  const correctCount = log.filter(l => l.right).length;

  return (
    <div className="cp" ref={rootRef}>
      <div className="cp-top">
        <button type="button" className="cp-back" onClick={phase === 'run' || phase === 'atlas' ? () => setPhase('intro') : onExit}>
          {phase === 'run' ? '← Quit run' : phase === 'atlas' ? '← Back' : '← HY Fun'}
        </button>
        <div className="cp-hud">
          {phase === 'run' && (
            <>
              <span>Case <b>{ri + 1}</b>/{rounds.length}</span>
              <span>Score <b>{score}</b></span>
              <span className={streak >= 3 ? 'is-hot' : ''}>Streak <b>{streak}</b>{streak >= 3 ? ' 🔥' : ''}</span>
            </>
          )}
          <SfxToggle />
        </div>
      </div>

      {phase === 'intro' && (
        <section className="cp-intro">
          <div>
            <p className="cp-kicker">Epidemiology · Pattern recognition</p>
            <h1 className="cp-title">HY Bigotry</h1>
            <p className="cp-lede">
              Every vignette tells you <em>who</em> walks in before it tells you what is wrong — a
              35-year-old African American woman, an Ashkenazi Jewish infant, a man back from
              Arizona. Learn to hear those words.
            </p>
            <p className="cp-note">
              Ancestry, place and exposure raise the odds; they never make the diagnosis on their own.
              Learn the pattern — then still look at the findings.
            </p>

            <h3 className="cp-h">Mode</h3>
            <div className="cp-choice">
              {Object.entries(MODES).map(([k, v]) => (
                <button key={k} type="button" className={mode === k ? 'is-on' : ''}
                  onClick={() => { sfx.select(); setMode(k); save('mv_cp_mode', k); }}>
                  <span className="cp-choice-i" aria-hidden="true">{v.icon}</span>
                  <b>{v.label}</b>
                  <small>{v.blurb}</small>
                </button>
              ))}
            </div>

            <h3 className="cp-h">Patterns</h3>
            <div className="cp-seg">
              {Object.entries(CAT_FILTERS).map(([k, v]) => (
                <button key={k} type="button" className={cat === k ? 'is-on' : ''}
                  onClick={() => { sfx.select(); setCat(k); save('mv_cp_cat', k); }}>
                  <span aria-hidden="true">{v.icon}</span> {v.label}
                </button>
              ))}
            </div>

            <div className="cp-actions">
              <button type="button" className="cp-btn" onClick={start}>Start — {RUN_LENGTH} patients</button>
              <button type="button" className="cp-btn is-ghost" onClick={() => { sfx.select(); setPhase('atlas'); }}>
                📖 Pattern Atlas
              </button>
            </div>
          </div>

          <div className="cp-intro-stack" aria-hidden="true">
            {['sarcoid', 'tay-sachs', 'cocci'].map((id, i) => {
              const c = CASES.find(x => x.id === id);
              return (
                <div key={id} className="cp-intro-card" style={{ '--i': i }}>
                  <PatientCard c={c}>
                    <div className="cp-intro-dx">→ {c.dx}</div>
                  </PatientCard>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {phase === 'atlas' && <Atlas onBack={() => setPhase('intro')} />}

      {phase === 'run' && t && (
        <section className="cp-run" key={ri}>
          {mode === 'dx' ? (
            <>
              <p className="cp-prompt">Who walks in — what is the classic diagnosis?</p>
              <PatientCard c={t} big>
                <div className={`cp-clue${clue || answered ? ' is-open' : ''}`}>
                  {clue || answered ? (
                    <><span aria-hidden="true">🔍</span> {t.clue}</>
                  ) : (
                    <button type="button" onClick={() => { sfx.pop(); setClue(true); }}>
                      🔍 Show one finding <small>(half points)</small>
                    </button>
                  )}
                </div>
              </PatientCard>
              <div className="cp-options">
                {round.options.map((o, i) => {
                  const state = !answered ? '' : o.id === t.id ? ' is-right' : o.id === picked ? ' is-wrong' : ' is-dim';
                  return (
                    <button key={o.id} type="button" className={`cp-opt${state}`} disabled={answered} onClick={() => answer(o)}>
                      <span className="cp-opt-l">{'ABCD'[i]}</span>
                      <span className="cp-opt-t">{o.dx}</span>
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <>
              <p className="cp-prompt">Which patient is the classic picture of…</p>
              <div className="cp-dx-banner">{t.dx}</div>
              <div className="cp-pick">
                {round.options.map(o => {
                  const state = !answered ? '' : o.id === t.id ? ' is-right' : o.id === picked ? ' is-wrong' : ' is-dim';
                  return (
                    <button key={o.id} type="button" className={`cp-pick-btn${state}`} disabled={answered} onClick={() => answer(o)}>
                      <PatientCard c={o}>
                        {answered && <div className="cp-pick-dx">{o.id === t.id ? '✓ ' : ''}{o.dx}</div>}
                      </PatientCard>
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {answered && (
            <div className={`cp-feedback${picked === t.id ? ' is-right' : ' is-wrong'}`}>
              <div className="cp-fb-head">
                <b>{picked === t.id ? (clue ? 'Right — with a clue' : 'Right!') : 'Not this time'}</b>
                {picked === t.id && <span>+{log[log.length - 1]?.pts ?? 0}</span>}
              </div>
              <p className="cp-fb-pattern">
                <span className="cp-tag">{keyOf(t)}</span> + {ageText(t)} {sexWord(t)} → <b>{t.dx}</b>
              </p>
              {mode === 'who' && <p className="cp-fb-clue">🔍 {t.clue}</p>}
              <p className="cp-fb-why">{t.why}</p>
              <button type="button" className="cp-btn" onClick={next} autoFocus>
                {ri + 1 >= rounds.length ? 'See results' : 'Next patient →'}
              </button>
            </div>
          )}
        </section>
      )}

      {phase === 'summary' && (
        <section className="cp-summary">
          <p className="cp-kicker">Shift over</p>
          <h1 className="cp-title">{score} points</h1>
          <div className="cp-stats">
            <span><b>{correctCount}</b>/{log.length} correct</span>
            <span><b>{best}</b> best streak</span>
            <span><b>{log.filter(l => l.clue).length}</b> clues used</span>
          </div>
          <ul className="cp-review">
            {log.map((l, i) => (
              <li key={i} className={l.right ? 'is-right' : 'is-wrong'}>
                <span className="cp-review-mark" aria-hidden="true">{l.right ? '✓' : '✗'}</span>
                <span className="cp-review-pt">{ageText(l.t)} {sexWord(l.t)} · <i>{keyOf(l.t)}</i></span>
                <b>{l.t.dx}</b>
              </li>
            ))}
          </ul>
          <div className="cp-actions">
            <button type="button" className="cp-btn" onClick={start}>Another shift</button>
            <button type="button" className="cp-btn is-ghost" onClick={() => setPhase('atlas')}>📖 Pattern Atlas</button>
            <button type="button" className="cp-btn is-ghost" onClick={() => setPhase('intro')}>Change mode</button>
          </div>
        </section>
      )}
    </div>
  );
}
