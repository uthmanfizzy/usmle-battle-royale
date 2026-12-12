import { useEffect, useMemo, useState } from 'react';
import { Backdrop } from './HydQbank';
import { PAPERS, MONTHS } from '../hyd/pastStep1/june2023';
import './HydQbank.css';
import './PastStep1.css';

/**
 * Past Step 1 (HY Fun): questions rebuilt from recalls of real Step 1
 * sittings (hyd/pastStep1). The player picks a year, then a month (when the
 * source gives one), then plays the paper: tap an answer, read why, next.
 *
 * Choices are shuffled per run, so the right answer is not always in the
 * same place. Results are kept in this browser (mv_past_step1_v1: the last
 * result per question), for the "missed" filter and the paper's score.
 * Study time comes from <StudyTracked mode="past_step1"> in main.jsx.
 */
const STORE = 'mv_past_step1_v1';
const LETTERS = 'ABCDEFGH';
const load = () => { try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch { return {}; } };
const qid = (paper, i) => `${paper.id}-${i}`;
const monthName = (p) => (p.month ? MONTHS[p.month - 1] : 'Whole year');

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// One question of a run, with its choices in a shuffled order.
function makeItem(paper, i) {
  const q = paper.questions[i];
  return { key: qid(paper, i), q, order: shuffle(q.o.map((_, k) => k)) };
}

export default function PastStep1({ onExit }) {
  const [results, setResults] = useState(load);
  const years = useMemo(() => [...new Set(PAPERS.map(p => p.year))].sort((a, b) => b - a), []);
  const [year, setYear] = useState(years.length === 1 ? years[0] : null);
  const [paper, setPaper] = useState(null);
  const [run, setRun] = useState(null); // { items, i, picked, right }
  const [zoom, setZoom] = useState(false);

  const papersOfYear = year == null ? [] : PAPERS.filter(p => p.year === year).sort((a, b) => (b.month || 0) - (a.month || 0));

  const paperScore = (p) => {
    let seen = 0, right = 0;
    p.questions.forEach((_, i) => { const r = results[qid(p, i)]; if (r != null) { seen++; right += r; } });
    return { seen, right, total: p.questions.length };
  };

  const start = (p, onlyMissed) => {
    let idx = p.questions.map((_, i) => i);
    if (onlyMissed) idx = idx.filter(i => results[qid(p, i)] === 0);
    if (!idx.length) return;
    setPaper(p);
    setRun({ items: idx.map(i => makeItem(p, i)), i: 0, picked: null, right: 0 });
  };

  const item = run?.items[run.i];
  const pick = (k) => {
    if (!run || run.picked != null) return;
    const ok = k === item.q.a;
    setRun(r => ({ ...r, picked: k, right: r.right + (ok ? 1 : 0) }));
    setResults(prev => {
      const next = { ...prev, [item.key]: ok ? 1 : 0 };
      try { localStorage.setItem(STORE, JSON.stringify(next)); } catch { /* private mode */ }
      return next;
    });
  };
  const next = () => { setZoom(false); setRun(r => ({ ...r, i: r.i + 1, picked: null })); window.scrollTo({ top: 0 }); };

  // Keys: 1-5 / A-E answer, Enter or → for next.
  useEffect(() => {
    if (!item) return undefined;
    const onKey = (e) => {
      if (e.target.closest?.('input, textarea')) return;
      if (run.picked == null) {
        const n = /^[1-9]$/.test(e.key) ? +e.key - 1 : LETTERS.indexOf(e.key.toUpperCase());
        if (n >= 0 && n < item.order.length) pick(item.order[n]);
      } else if (e.key === 'Enter' || e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const back = () => {
    if (run) { setRun(null); setZoom(false); return; }
    if (paper) { setPaper(null); return; }
    if (year != null && years.length > 1) { setYear(null); return; }
    onExit();
  };
  const backLabel = run ? '← Paper' : paper ? '← Months' : (year != null && years.length > 1 ? '← Years' : '← HY Fun');

  let body;
  if (run && item) {
    const { q } = item;
    const answered = run.picked != null;
    const ok = run.picked === q.a;
    body = (
      <div className="ps1-quiz">
        <div className="ps1-meta">
          <span className="ps1-chip">{paper.title}</span>
          <span className="ps1-chip ps1-chip--dim">Recall #{q.n} · {q.s}</span>
          <span className="ps1-count">{run.i + 1} / {run.items.length}</span>
        </div>
        <div className="ps1-bar"><i style={{ width: `${((run.i + (answered ? 1 : 0)) / run.items.length) * 100}%` }} /></div>

        <p className="ps1-stem">{q.q}</p>
        {q.img && (
          <button type="button" className={`ps1-fig${zoom ? ' is-zoom' : ''}`} onClick={() => setZoom(z => !z)} aria-label={zoom ? 'Shrink the figure' : 'Enlarge the figure'}>
            <img src={q.img} alt={q.imgAlt || 'Figure from the recall notes'} />
            <span className="ps1-fig-cap">Figure from the recall notes · tap to {zoom ? 'shrink' : 'enlarge'}</span>
          </button>
        )}

        <div className="ps1-opts">
          {item.order.map((k, pos) => {
            let cls = 'ps1-opt';
            if (answered) {
              if (k === q.a) cls += ' is-right';
              else if (k === run.picked) cls += ' is-wrong';
              else cls += ' is-dim';
            }
            return (
              <button key={k} type="button" className={cls} onClick={() => pick(k)} disabled={answered}>
                <span className="ps1-letter">{LETTERS[pos]}</span>
                <span>{q.o[k]}</span>
              </button>
            );
          })}
        </div>

        {answered && (
          <div className={`ps1-exp ${ok ? 'is-right' : 'is-wrong'}`}>
            <div className="ps1-verdict">{ok ? '✅ Correct' : `❌ The answer is ${LETTERS[item.order.indexOf(q.a)]}: ${q.o[q.a]}`}</div>
            <p className="ps1-why"><b>Why:</b> {q.why}</p>
            {q.note && <p className="ps1-note"><b>From the recall:</b> {q.note}</p>}
            <button type="button" className="ps1-next" onClick={next} autoFocus>
              {run.i + 1 < run.items.length ? 'Next question →' : 'See my score →'}
            </button>
          </div>
        )}
      </div>
    );
  } else if (run) {
    const pct = Math.round((run.right / run.items.length) * 100);
    const missed = paper.questions.filter((_, i) => results[qid(paper, i)] === 0).length;
    body = (
      <div className="ps1-done">
        <div className="ps1-ring" style={{ '--p': pct }}><span>{pct}%</span></div>
        <h2>{run.right} of {run.items.length} right</h2>
        <p className="ps1-dim">{paper.title} · {paper.source}</p>
        <div className="ps1-actions">
          {missed > 0 && <button type="button" className="ps1-next" onClick={() => start(paper, true)}>Retry the {missed} I missed</button>}
          <button type="button" className="ps1-ghost" onClick={() => start(paper, false)}>Play the whole paper again</button>
          <button type="button" className="ps1-ghost" onClick={() => setRun(null)}>Back to papers</button>
        </div>
      </div>
    );
  } else if (paper) {
    const sc = paperScore(paper);
    const missed = paper.questions.filter((_, i) => results[qid(paper, i)] === 0).length;
    const subjects = [...new Set(paper.questions.map(q => q.s))];
    body = (
      <div className="ps1-paper">
        <span className="ps1-kick">{paper.year} · {monthName(paper)}</span>
        <h2>{paper.title}</h2>
        <p className="ps1-dim">{paper.source}. {paper.questions.length} questions rebuilt from the recall notes, each with the answer checked and a short explanation.</p>
        <div className="ps1-subjects">{subjects.map(s => <span key={s} className="ps1-chip ps1-chip--dim">{s}</span>)}</div>
        {sc.seen > 0 && <p className="ps1-dim">Done so far: {sc.seen} of {sc.total}, {sc.right} right.</p>}
        <div className="ps1-actions">
          <button type="button" className="ps1-next" onClick={() => start(paper, false)}>Start the paper →</button>
          {missed > 0 && <button type="button" className="ps1-ghost" onClick={() => start(paper, true)}>Only the {missed} I missed</button>}
        </div>
        <p className="ps1-fine">Recalls are students' memories of the exam, not the real questions. Choices that were not remembered were added, and anything changed is marked "From the recall".</p>
      </div>
    );
  } else {
    body = (
      <>
        <header className="hq-hero">
          <span className="hq-kicker"><span className="hq-pulse-dot" /> HY Fun · Past Step 1</span>
          <h1>Real exams, <em>remembered</em>.</h1>
          <p>Questions rebuilt from recalls of past Step 1 sittings. Choose the year, then the month, and play the paper.</p>
        </header>
        <h3 className="ps1-step">1 · Choose the year</h3>
        <div className="ps1-years">
          {years.map(y => (
            <button key={y} type="button" className={`ps1-year${y === year ? ' is-on' : ''}`} onClick={() => setYear(y)}>
              <b>{y}</b>
              <span>{PAPERS.filter(p => p.year === y).length} paper{PAPERS.filter(p => p.year === y).length === 1 ? '' : 's'}</span>
            </button>
          ))}
        </div>
        {year != null && (
          <>
            <h3 className="ps1-step">2 · Choose the month</h3>
            <div className="ps1-months">
              {papersOfYear.map(p => {
                const sc = paperScore(p);
                return (
                  <button key={p.id} type="button" className="ps1-month" onClick={() => setPaper(p)}>
                    <span className="ps1-month-name">{monthName(p)}</span>
                    <span className="ps1-dim">{p.day ? `Sitting of ${p.day} ${monthName(p)} · ` : ''}{p.questions.length} questions</span>
                    {sc.seen > 0 && <span className="ps1-month-score">{sc.right}/{sc.seen} right</span>}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </>
    );
  }

  return (
    <div className="hq-screen hq-screen--uwc hq-screen--hyf ps1-screen">
      <Backdrop />
      <div className="hq-wrap">
        <div className="hq-topbar">
          <button type="button" className="hq-back" onClick={back}>{backLabel}</button>
          <span className="hq-top-title">Past Step 1</span>
          <span className="ps1-spacer" />
        </div>
        {body}
      </div>
    </div>
  );
}
