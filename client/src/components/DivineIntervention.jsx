import StudyExport from './StudyExport';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { sfx } from '../minigameSfx';
import SfxToggle from './SfxToggle';
import { useStudySession } from '../studySession';
import { useStudyActivity } from '../studyPresence';
import { FOLDERS, GROUPS, questionsOf, folderById, subsOf } from '../divine/folders';
import { useFaRatings, useMyFaRatings, FARatingBar, FARatingTally, FA_RATING_FILTERS } from './FARatings';
import './DivineIntervention.css';

/**
 * Divine Intervention: a Step 2 CK Story Mode qbank written from the Divine
 * Intervention Step 2 podcast notes. Eleven specialty folders and five
 * high-yield general folders; each folder can be played as a quiz or read as
 * a colour-coded handbook (blue presentation, purple pathophysiology, orange
 * diagnosis, green management, red complications/contraindications, yellow
 * pearls). Every answer opens the full handbook card it came from.
 *
 * Ratings: the six recall ratings shared with the other qbanks, saved in
 * fa_question_ratings under mode 'divine_intervention' (run
 * divine-intervention-ratings-migration.sql once). Any quiz setup (a folder,
 * or a custom mix of folders and their subsections) can be narrowed to the
 * questions the student gave chosen ratings, and sized to any count.
 */

const MODE = 'divine_intervention';
const LETTERS = ['A', 'B', 'C', 'D', 'E'];
const COUNTS = [10, 20, 40, 0];

const SECTION = {
  present: 'Clinical Presentation',
  risk: 'Risk Factors & Associations',
  patho: 'Pathophysiology',
  dx: 'Diagnosis',
  tx: 'Management',
  comp: 'Complications',
  contra: 'Contraindications',
  pearls: 'High-Yield Pearls',
};

const ALL_QUESTIONS = () => FOLDERS.flatMap(f => questionsOf(f));

// The app scrolls #root, not the window.
function toTop(smooth) {
  const opts = { top: 0, behavior: smooth ? 'smooth' : 'auto' };
  document.getElementById('root')?.scrollTo(opts);
  window.scrollTo(opts);
}

function shuffle(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// **bold** → <strong>; everything else is plain text.
function Rich({ text }) {
  const parts = String(text).split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, i) => (p.startsWith('**') && p.endsWith('**') && p.length > 4
    ? <strong key={i}>{p.slice(2, -2)}</strong>
    : <span key={i}>{p}</span>));
}

function Line({ line }) {
  if (line && Array.isArray(line.t)) {
    const [head, ...body] = line.t;
    return (
      <div className="di-table-wrap">
        <table className="di-table">
          <thead><tr>{head.map((h, i) => <th key={i}><Rich text={h} /></th>)}</tr></thead>
          <tbody>{body.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}><Rich text={c} /></td>)}</tr>)}</tbody>
        </table>
      </div>
    );
  }
  if (line && Array.isArray(line.f)) {
    return (
      <ol className="di-flow">
        {line.f.map((s, i) => <li key={i}><span className="di-flow-n">{i + 1}</span><span><Rich text={s} /></span></li>)}
      </ol>
    );
  }
  const s = String(line);
  if (s.startsWith('! ')) return <p className="di-check"><span aria-hidden="true">⚠️ </span><Rich text={s.slice(2)} /></p>;
  if (s.startsWith('> ')) return <li className="di-nested"><Rich text={s.slice(2)} /></li>;
  return <li><Rich text={s} /></li>;
}

// Group consecutive bullet lines into one <ul>; tables, flows and callouts sit between.
function SectionBody({ lines }) {
  const out = [];
  let bullets = [];
  const flush = () => { if (bullets.length) { out.push(<ul key={`u${out.length}`} className="di-ul">{bullets}</ul>); bullets = []; } };
  lines.forEach((l, i) => {
    const isBullet = typeof l === 'string' && !l.startsWith('! ');
    if (isBullet) bullets.push(<Line key={i} line={l} />);
    else { flush(); out.push(<Line key={i} line={l} />); }
  });
  flush();
  return out;
}

export function DivineCard({ card }) {
  return (
    <article className="di-card">
      <header className="di-card-head">
        <span className="di-card-sub">{card.sub}</span>
        <h3>{card.title}</h3>
        {card.ep ? <span className="di-card-ep">Ep {card.ep}</span> : null}
      </header>
      {card.s.map((sec, i) => {
        const [raw, ...lines] = sec;
        const [key, custom] = String(raw).split(/:(.+)/);
        return (
          <section key={i} className={`di-sec di-sec--${key}`}>
            <h4>{custom || SECTION[key] || key}</h4>
            <SectionBody lines={lines} />
          </section>
        );
      })}
    </article>
  );
}

/**
 * How many questions, and which ratings. `base` is the selection before the
 * rating filter; `rf` empty means any rating.
 */
function Setup({ base, mine, rf, setRf, count, setCount, onStart }) {
  const ratingOf = (q) => mine.ratings[q.id] || 'unrated';
  const pool = rf.length ? base.filter(q => rf.includes(ratingOf(q))) : base;
  const n = Math.min(count || pool.length, pool.length);
  const tally = useMemo(() => {
    const t = {};
    base.forEach(q => { const k = ratingOf(q); t[k] = (t[k] || 0) + 1; });
    return t;
  }, [base, mine.ratings]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="di-setup">
      <h3 className="di-setup-h">Study by your rating</h3>
      {mine.signedIn ? (
        <>
          <div className="di-counts">
            <button type="button" className={`di-chip${!rf.length ? ' is-on' : ''}`} onClick={() => setRf([])}>Any rating</button>
            {FA_RATING_FILTERS.map(r => (
              <button key={r.key} type="button" disabled={!tally[r.key] && !rf.includes(r.key)}
                className={`di-chip${rf.includes(r.key) ? ' is-on' : ''}`}
                onClick={() => setRf(cur => (cur.includes(r.key) ? cur.filter(x => x !== r.key) : [...cur, r.key]))}>
                <span aria-hidden="true">{r.icon}</span> {r.label} <b className="di-chip-n">{tally[r.key] || 0}</b>
              </button>
            ))}
          </div>
          {mine.problem === 'missing_table' && <p className="di-warn">Ratings are not saving yet: the ratings table needs setting up in the database.</p>}
          {mine.problem === 'failed' && <p className="di-warn">Could not load your ratings. Check your connection.</p>}
        </>
      ) : <p className="di-hint">Sign in to rate questions and study them by rating.</p>}

      <h3 className="di-setup-h">How many questions?</h3>
      <div className="di-counts">
        {COUNTS.map(c => (
          <button key={c} type="button" className={`di-chip${count === c ? ' is-on' : ''}`} onClick={() => setCount(c)}>{c || 'All'}</button>
        ))}
        <label className="di-count-in">
          <span>Or type</span>
          <input type="number" min="1" max={pool.length || 1} inputMode="numeric" placeholder="e.g. 15"
            value={count && !COUNTS.includes(count) ? count : ''}
            onChange={e => { const v = parseInt(e.target.value, 10); setCount(v > 0 ? v : 0); }} />
        </label>
      </div>
      <p className="di-setup-n">{pool.length} question{pool.length === 1 ? '' : 's'} match your choices</p>
      <button type="button" className="di-btn di-btn--big" disabled={!pool.length} onClick={() => onStart(pool)}>
        Start {n} question{n === 1 ? '' : 's'}
      </button>
      <p className="di-hint">Keys: 1-5 or A-E to answer, Enter for next. Rate each question after you answer it.</p>
    </div>
  );
}

export default function DivineIntervention({ onExit }) {
  const exit = onExit || (() => { window.location.href = '/?story=1'; });
  const [phase, setPhase] = useState('home');     // home | folder | mix | run | results
  const [fid, setFid] = useState(null);           // folder id, 'all' (quick mix) or 'mix' (custom)
  const [mixSel, setMixSel] = useState({});       // custom mix: folder id -> chosen subsections ([] = all)
  const [rf, setRf] = useState([]);               // rating filter ([] = any)
  const [runSrc, setRunSrc] = useState(null);     // { pool, count } behind the current block
  const [tab, setTab] = useState('quiz');         // quiz | handbook
  const [subs, setSubs] = useState([]);           // chosen subsections (empty = all)
  const [count, setCount] = useState(20);
  const [qs, setQs] = useState([]);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [results, setResults] = useState([]);
  const [openCard, setOpenCard] = useState(null);
  const [showCard, setShowCard] = useState(true);

  const folder = fid === 'all'
    ? { id: 'all', name: 'All folders', icon: '✨', cards: [] }
    : fid === 'mix' ? { id: 'mix', name: 'Custom mix', icon: '🧩', cards: [] }
      : folderById(fid);
  const subject = folder ? folder.name : null;

  const study = useStudySession({ mode: MODE, active: phase === 'run', subject });
  useStudyActivity(phase === 'run' ? 'Divine Intervention' : null, subject, MODE);
  useEffect(() => { if (phase === 'results') study.flush(); }, [phase]); // eslint-disable-line react-hooks/exhaustive-deps

  const totals = useMemo(() => {
    const t = {};
    for (const f of FOLDERS) t[f.id] = { cards: f.cards.length, q: f.cards.reduce((n, c) => n + c.q.length, 0) };
    return t;
  }, []);
  const grand = Object.values(totals).reduce((n, t) => n + t.q, 0);

  const pool = useMemo(() => {
    if (!folder || folder.id === 'all' || folder.id === 'mix') return [];
    return questionsOf(folder, subs.length ? (c => subs.includes(c.sub)) : null);
  }, [folder, subs]);

  const mixPool = useMemo(() => FOLDERS.filter(f => mixSel[f.id]).flatMap(f => {
    const chosen = mixSel[f.id];
    return questionsOf(f, chosen.length ? (c => chosen.includes(c.sub)) : null);
  }), [mixSel]);

  // Every rating this student gave, for "study by rating" (reloads on return).
  const mine = useMyFaRatings(MODE, ['home', 'folder', 'mix'].includes(phase));
  const runIds = useMemo(() => qs.map(x => x.id), [qs]);
  const runRatings = useFaRatings(MODE, runIds);

  const openFolder = (id) => {
    sfx.select();
    setFid(id); setSubs([]); setTab('quiz'); setOpenCard(null);
    setPhase('folder'); toTop();
  };

  const openMix = () => {
    sfx.select();
    setFid('mix'); setOpenCard(null);
    setPhase('mix'); toTop();
  };

  const toggleMixFolder = (id) => setMixSel(cur => {
    const nextSel = { ...cur };
    if (nextSel[id]) delete nextSel[id]; else nextSel[id] = [];
    return nextSel;
  });
  const toggleMixSub = (id, sub) => setMixSel(cur => {
    const have = cur[id] || [];
    return { ...cur, [id]: have.includes(sub) ? have.filter(x => x !== sub) : [...have, sub] };
  });

  // A fresh block drawn from a pool (remembered so "New block" can redraw).
  const startFrom = (from, n) => {
    setRunSrc({ pool: from, count: n });
    start(shuffle(from).slice(0, n || from.length));
  };

  const start = (chosen) => {
    if (!chosen || !chosen.length) return;
    const ready = chosen.map(q => {
      const order = shuffle([0, 1, 2, 3, 4]);
      return { ...q, order, correct: order.indexOf(0) };
    });
    study.flush();
    study.touch();
    sfx.select();
    setQs(ready); setIdx(0); setPicked(null); setResults([]); setShowCard(true);
    setPhase('run'); toTop();
  };

  const q = qs[idx];
  const answer = useCallback((i) => {
    if (!q || picked !== null) return;
    setPicked(i);
    const right = i === q.correct;
    if (right) sfx.correct(); else sfx.wrong();
    setResults(rs => [...rs, { q, right }]);
    study.count(right, q.stem);
  }, [q, picked, study]);

  const next = useCallback(() => {
    study.touch();
    if (idx + 1 >= qs.length) { sfx.fanfare(); setPhase('results'); toTop(); return; }
    sfx.next();
    setIdx(n => n + 1); setPicked(null);
    toTop(true);
  }, [idx, qs.length, study]);

  useEffect(() => {
    if (phase !== 'run') return undefined;
    const onKey = (e) => {
      if (e.target && /input|textarea|select/i.test(e.target.tagName)) return;
      const k = e.key.toLowerCase();
      const n = '12345'.indexOf(k) >= 0 ? '12345'.indexOf(k) : 'abcde'.indexOf(k);
      if (picked === null && n >= 0) { e.preventDefault(); answer(n); }
      else if (picked !== null && (k === 'enter' || k === 'arrowright' || k === ' ')) { e.preventDefault(); next(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, picked, answer, next]);

  const backTo = fid === 'all' ? 'home' : fid === 'mix' ? 'mix' : 'folder';

  const goBack = () => {
    sfx.select();
    if (openCard) { setOpenCard(null); return; }
    if (phase === 'home') { exit(); return; }
    if (phase === 'folder' || phase === 'mix') { setPhase('home'); toTop(); return; }
    if (phase === 'run') study.flush();
    setPhase(backTo); toTop();
  };

  const right = results.filter(r => r.right).length;
  const missed = results.filter(r => !r.right);

  return (
    <div className="di">
      <div className="di-glow" aria-hidden="true" />
      <header className="di-top">
        <button type="button" className="di-back" onClick={goBack}>← Back</button>
        <div className="di-brand">
          <span className="di-brand-mark" aria-hidden="true">🙏</span>
          <span>Divine Intervention</span>
          <span className="di-brand-step">Step 2 CK</span>
        </div>
        <SfxToggle className="di-sfx" />
      </header>

      <main className="di-main">
        {openCard ? (
          <div className="di-handbook-one">
            <DivineCard card={openCard} />
            <button type="button" className="di-btn di-btn--ghost" onClick={() => setOpenCard(null)}>Close card</button>
          </div>
        ) : phase === 'home' ? (
          <>
            <section className="di-hero">
              <h1>Divine Intervention</h1>
              <p>Step 2 CK questions and a colour-coded handbook, written from the Divine Intervention podcast notes.
                Pick a specialty or a high-yield topic.</p>
              <StudyExport modes={MODE} />
              <div className="di-hero-row">
                <span className="di-pill">{grand} questions</span>
                <button type="button" className="di-btn" onClick={openMix}>
                  🧩 Build your own mix
                </button>
                <button type="button" className="di-btn di-btn--ghost" onClick={() => { setFid('all'); setSubs([]); startFrom(ALL_QUESTIONS(), 20); }}>
                  ✨ Quick 20 from everything
                </button>
              </div>
              <ul className="di-legend" aria-label="Colour key">
                {['present', 'patho', 'dx', 'tx', 'comp', 'pearls'].map(k => (
                  <li key={k} className={`di-legend-i di-legend-i--${k}`}>{k === 'comp' ? 'Complications / contraindications' : SECTION[k]}</li>
                ))}
              </ul>
            </section>
            {GROUPS.map(g => (
              <section key={g.id} className="di-group">
                <h2>{g.label}</h2>
                <div className="di-grid">
                  {FOLDERS.filter(f => f.group === g.id).map(f => {
                    const t = totals[f.id];
                    const empty = !t.q;
                    return (
                      <button key={f.id} type="button" className={`di-tile${empty ? ' is-empty' : ''}`}
                        onClick={() => !empty && openFolder(f.id)} disabled={empty}>
                        <span className="di-tile-num">{f.num}</span>
                        <span className="di-tile-icon" aria-hidden="true">{f.icon}</span>
                        <span className="di-tile-name">{f.name}</span>
                        <span className="di-tile-blurb">{f.blurb}</span>
                        <span className="di-tile-count">{empty ? 'Coming with the next part of the notes' : `${t.q} questions · ${t.cards} cards`}</span>
                      </button>
                    );
                  })}
                </div>
              </section>
            ))}
          </>
        ) : phase === 'folder' && folder ? (
          <section className="di-folder">
            <div className="di-folder-head">
              <span className="di-folder-icon" aria-hidden="true">{folder.icon}</span>
              <div>
                <span className="di-tile-num">{folder.num}</span>
                <h1>{folder.name}</h1>
                <p>{folder.blurb}</p>
                <StudyExport modes={MODE} />
              </div>
            </div>
            <div className="di-tabs" role="tablist">
              <button type="button" role="tab" aria-selected={tab === 'quiz'} className={tab === 'quiz' ? 'is-on' : ''} onClick={() => setTab('quiz')}>Quiz</button>
              <button type="button" role="tab" aria-selected={tab === 'handbook'} className={tab === 'handbook' ? 'is-on' : ''} onClick={() => setTab('handbook')}>Handbook</button>
            </div>

            {subsOf(folder).length > 1 && (
              <div className="di-subs">
                <button type="button" className={`di-chip${!subs.length ? ' is-on' : ''}`} onClick={() => setSubs([])}>All</button>
                {subsOf(folder).map(s => (
                  <button key={s} type="button" className={`di-chip${subs.includes(s) ? ' is-on' : ''}`}
                    onClick={() => setSubs(cur => (cur.includes(s) ? cur.filter(x => x !== s) : [...cur, s]))}>{s}</button>
                ))}
              </div>
            )}

            {tab === 'quiz' ? (
              <Setup base={pool} mine={mine} rf={rf} setRf={setRf} count={count} setCount={setCount}
                onStart={from => startFrom(from, count)} />
            ) : (
              <div className="di-handbook">
                {folder.cards.filter(c => !subs.length || subs.includes(c.sub)).map(c => <DivineCard key={c.id} card={c} />)}
              </div>
            )}
          </section>
        ) : phase === 'mix' ? (
          <section className="di-folder di-mix">
            <div className="di-folder-head">
              <span className="di-folder-icon" aria-hidden="true">🧩</span>
              <div>
                <h1>Build your own mix</h1>
                <p>Pick any systems and topics to mix together, narrow a folder to its subsections, then choose how many questions and which ratings.</p>
                <StudyExport modes={MODE} />
              </div>
            </div>
            <div className="di-after-row">
              <button type="button" className="di-btn di-btn--ghost" onClick={() => setMixSel(Object.fromEntries(FOLDERS.filter(f => totals[f.id].q).map(f => [f.id, []])))}>Select everything</button>
              <button type="button" className="di-btn di-btn--ghost" onClick={() => setMixSel({})}>Clear</button>
            </div>
            {GROUPS.map(g => (
              <div key={g.id} className="di-mix-group">
                <h2>{g.label}</h2>
                <div className="di-mix-grid">
                  {FOLDERS.filter(f => f.group === g.id && totals[f.id].q).map(f => {
                    const on = Boolean(mixSel[f.id]);
                    return (
                      <button key={f.id} type="button" aria-pressed={on} className={`di-mixchip${on ? ' is-on' : ''}`} onClick={() => toggleMixFolder(f.id)}>
                        <span className="di-mixchip-box" aria-hidden="true">{on ? '✓' : ''}</span>
                        <span aria-hidden="true">{f.icon}</span>
                        <span className="di-mixchip-name">{f.name}</span>
                        <span className="di-mixchip-n">{totals[f.id].q}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
            {FOLDERS.filter(f => mixSel[f.id] && subsOf(f).length > 1).map(f => (
              <div key={f.id} className="di-mix-narrow">
                <h3>{f.icon} {f.name}: which parts?</h3>
                <div className="di-subs">
                  <button type="button" className={`di-chip${!mixSel[f.id].length ? ' is-on' : ''}`} onClick={() => setMixSel(cur => ({ ...cur, [f.id]: [] }))}>All of it</button>
                  {subsOf(f).map(sub => (
                    <button key={sub} type="button" className={`di-chip${mixSel[f.id].includes(sub) ? ' is-on' : ''}`} onClick={() => toggleMixSub(f.id, sub)}>{sub}</button>
                  ))}
                </div>
              </div>
            ))}
            {Object.keys(mixSel).length ? (
              <Setup base={mixPool} mine={mine} rf={rf} setRf={setRf} count={count} setCount={setCount}
                onStart={from => startFrom(from, count)} />
            ) : <p className="di-setup-n">Pick at least one folder above to start.</p>}
          </section>
        ) : phase === 'run' && q ? (
          <section className="di-run">
            <div className="di-progress" aria-label={`Question ${idx + 1} of ${qs.length}`}>
              <div className="di-progress-bar" style={{ transform: `scaleX(${(idx + (picked !== null ? 1 : 0)) / qs.length})` }} />
            </div>
            <div className="di-run-meta">
              <span>{idx + 1} / {qs.length}</span>
              <span>{q.card.sub}</span>
              <span>{right} correct</span>
            </div>
            <p className="di-stem">{q.stem}</p>
            <ol className="di-options">
              {q.order.map((oi, pos) => {
                const done = picked !== null;
                const isRight = pos === q.correct;
                const cls = !done ? '' : isRight ? ' is-right' : pos === picked ? ' is-wrong' : ' is-dim';
                return (
                  <li key={pos}>
                    <button type="button" className={`di-opt${cls}`} onClick={() => answer(pos)} disabled={done}>
                      <span className="di-opt-l">{LETTERS[pos]}</span>
                      <span className="di-opt-t">{q.options[oi]}</span>
                      {done && isRight && <span className="di-opt-mark" aria-label="correct">✓</span>}
                      {done && pos === picked && !isRight && <span className="di-opt-mark" aria-label="your answer, wrong">✗</span>}
                    </button>
                  </li>
                );
              })}
            </ol>
            {picked !== null && (
              <div className="di-after">
                <p className={`di-why ${picked === q.correct ? 'is-right' : 'is-wrong'}`}>
                  <strong>{picked === q.correct ? 'Correct. ' : `Answer: ${q.options[0]}. `}</strong>{q.why}
                </p>
                <div className="di-after-row">
                  <button type="button" className="di-btn di-btn--ghost" onClick={() => setShowCard(v => !v)}>
                    {showCard ? 'Hide' : 'Show'} the handbook card
                  </button>
                  <button type="button" className="di-btn" onClick={next}>{idx + 1 >= qs.length ? 'See results' : 'Next →'}</button>
                </div>
                <FARatingBar questionId={q.id} current={runRatings.ratings[q.id]} onRate={runRatings.rate}
                  onNext={next} problem={runRatings.problem} signedIn={runRatings.signedIn} mode={runRatings.mode} />
                {showCard && <DivineCard card={q.card} />}
              </div>
            )}
          </section>
        ) : phase === 'results' ? (
          <section className="di-results">
            <h1>{right} / {results.length}</h1>
            <p className="di-results-sub">{results.length ? Math.round((right / results.length) * 100) : 0}% correct · {subject}</p>
            <FARatingTally ids={results.map(r => r.q.id)} ratings={runRatings.ratings} />
            <div className="di-after-row">
              {missed.length > 0 && <button type="button" className="di-btn" onClick={() => start(missed.map(r => r.q))}>Retry the {missed.length} missed</button>}
              {runSrc && <button type="button" className="di-btn di-btn--ghost" onClick={() => startFrom(runSrc.pool, runSrc.count)}>New block</button>}
              <button type="button" className="di-btn di-btn--ghost" onClick={() => { setPhase(backTo); toTop(); }}>Done</button>
            </div>
            {missed.length > 0 && (
              <>
                <h2>Missed</h2>
                <ul className="di-missed">
                  {missed.map((r, i) => (
                    <li key={i}>
                      <p className="di-missed-stem">{r.q.stem}</p>
                      <p className="di-missed-a"><strong>{r.q.options[0]}</strong>. {r.q.why}</p>
                      <button type="button" className="di-link" onClick={() => { setOpenCard(r.q.card); toTop(); }}>Open card: {r.q.card.title}</button>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>
        ) : null}
      </main>
    </div>
  );
}
