import StudyExport from './StudyExport';
import { optionDisplay } from '../hyd/pastStep1/optionDisplay';
import PastStem from './PastStem';
import QuestionNotes from './QuestionNotes';
import { useEffect, useMemo, useState } from 'react';
import { useStudyLoader } from '../app/useStudyLoader';
import { Backdrop } from './HydBackdrop';
import { PAPERS, MONTHS, STEPS } from '../hyd/pastStep1';
import { explanationLines } from '../hyd/pastStep1/explanation';
import StepOneStudy from './StepOneStudy';
import { bankRatings } from '../hyd/pastStep1/study';
import { uniqueQuestions, loadBlock } from '../hyd/pastStep1/unique';
import { useStudySession } from '../studySession';
import { useFaRatings, useMyFaRatings, FARatingBar, FA_RATING_FILTERS } from './FARatings';
import './HydQbank.css';
import './PastUsmle.css';

/**
 * Past USMLE (HY Fun): questions rebuilt from recalls of real USMLE sittings
 * (hyd/pastStep1). The player picks the exam (Step 1 or Step 2 CK), the year,
 * then the month (when the source gives one), then plays the paper: tap an
 * answer, read why, rate how well they knew it, next.
 *
 * Choices are shuffled per run, so the right answer is not always in the same
 * place. Each question's last result is kept in this browser
 * (mv_past_step1_v1), for the "missed" filter and the paper's score.
 *
 * Ratings: the six recall ratings, saved in fa_question_ratings under mode
 * 'past_usmle' (past-usmle-ratings-migration.sql), question_id =
 * `<paper id>-<index>`, eg s1-2023-06-12. The paper screen can start a run
 * from the questions given one rating ("study by rating").
 *
 * Study time + Study Tracker: useStudySession mode 'past_usmle', counted as
 * MEDIUM questions (liveQuestions.js).
 */
const BANK = { id: 'unique-step1', title: 'Step 1 Qbank', source: 'All years' };
const MODE = 'past_usmle';
const STORE = 'mv_past_step1_v1';
const LETTERS = 'ABCDEFGH';
// Results saved before papers had a step prefix ('2023-06-4') are Step 1's.
const load = () => {
  try {
    const raw = JSON.parse(localStorage.getItem(STORE)) || {};
    return Object.fromEntries(Object.entries(raw).map(([k, v]) => [/^\d{4}-/.test(k) ? `s1-${k}` : k, v]));
  } catch { return {}; }
};
const qid = (paper, i) => paper.questions?.[i]?.originalId ?? `${paper.id}-${i}`;
const monthName = (p) => (p.month ? MONTHS[p.month - 1] : 'Whole year');
// Recall collections with no date carry year 0 and are listed as "Undated",
// one paper per collection, each shown by its title.
const yearName = (y) => (y ? String(y) : 'Undated');
// A paper may carry a label (e.g. "1st quarter") to name it within its year.
const paperName = (p) => p.label || (p.year ? monthName(p) : p.title);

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

// Loading a comparison should never start a run or change either rating.
function WorkedExample({ sourceKey, question }) {
  const [link, setLink] = useState(null);
  const [example, setExample] = useState(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let active = true;
    import('../hyd/pastStep1/examples.json').then(({ default: links }) => {
      if (active) setLink(links[sourceKey]);
    }).catch(() => {});
    return () => { active = false; };
  }, [sourceKey]);
  if (!link) return null;
  const [key, choice] = link;
  const split = key.lastIndexOf('-');
  const paper = PAPERS.find(p => p.id === key.slice(0, split));
  if (!paper) return null;
  async function open(event) {
    if (!event.currentTarget.open || example) return;
    setFailed(false);
    try {
      const rows = await paper.load();
      const row = rows[Number(key.slice(split + 1))];
      if (!row) throw Error('Missing example');
      setExample(row);
    } catch {
      setFailed(true);
    }
  }
  return (
    <details className="ps1-why" onToggle={open}>
      <summary style={{ cursor: 'pointer' }}>
        {choice === question.a ? 'Worked example' : 'When another choice fits'} · {question.o[choice]}
      </summary>
      {example ? <>
        <p>{example.q}</p>
        <p><b>{example.o[example.a]}</b> · {example.why}</p>
        <small>{paper.title} · Recall #{example.n}</small>
      </> : failed ? 'Unable to load this case. Reopen to retry.' : 'Loading case…'}
    </details>
  );
}

export default function PastUsmle({ onExit }) {
  const [results, setResults] = useState(load);
  const startStep = Number(new URLSearchParams(window.location.search).get('step')) || null;
  const [step, setStep] = useState(STEPS.some(s => s.id === startStep) ? startStep : null);
  const [year, setYear] = useState(null);
  const [paper, setPaper] = useState(null);
  const papers = useStudyLoader();
  const [run, setRun] = useState(null); // { items, i, picked, right }
  const [zoom, setZoom] = useState(false);

  const [reviewFacts, setReviewFacts] = useState(null);
  useEffect(() => {
    if (step !== 1 || reviewFacts) return;
    let active = true;
    import('../hyd/pastStep1/reviewFacts.json')
      .then(module => { if (active) setReviewFacts(module.default); })
      .catch(() => { /* Offline study still has the paper's own rationale. */ });
    return () => { active = false; };
  }, [step, reviewFacts]);

  const stepInfo = STEPS.find(s => s.id === step);
  const stepPapers = useMemo(() => PAPERS.filter(p => p.step === step), [step]);
  const [blockSize, setBlockSize] = useState(20);
  const inBank = paper?.id === BANK.id;
  const bank = useMemo(() => uniqueQuestions(stepPapers), [stepPapers]);
  const years = useMemo(() => [...new Set(stepPapers.map(p => p.year))].sort((a, b) => b - a), [stepPapers]);
  // One year only: no need to make the player choose it.
  const shownYear = year ?? (years.length === 1 ? years[0] : null);
  const papersOfYear = shownYear == null ? [] : stepPapers.filter(p => p.year === shownYear).sort((a, b) => (b.month || 0) - (a.month || 0) || (a.order || 0) - (b.order || 0));

  const item = run?.items[run.i];
  // Keep assessment wording separate from the source used for scoring and review.
  const choices = useMemo(() => item ? optionDisplay(item.q.o) : [], [item]);
  const done = run && !item;
  const [system, setSystem] = useState('');
  const [filter, setFilter] = useState('unseen');
  const study = useStudySession({ mode: MODE, active: Boolean(run) && !done, subject: stepInfo?.short || null });
  const runIds = useMemo(() => (run ? run.items.map(it => it.key) : []), [run?.items]); // eslint-disable-line react-hooks/exhaustive-deps
  const { ratings, rate, problem, signedIn } = useFaRatings(MODE, runIds);
  const mine = useMyFaRatings(MODE, (Boolean(paper) || step === 1) && !run);
  const saved = useMemo(() => bankRatings(mine.ratings), [mine.ratings]);

  const paperScore = (p) => {
    let seen = 0, right = 0;
    for (let i = 0; i < p.count; i++) {
      const r = results[qid(p, i)];
      if (r != null) { seen++; right += r; }
    }
    return { seen, right, total: p.count };
  };

  // which: 'all' | 'missed' | a rating key ('unrated' = never rated).
  const pickIdx = (p, which) => {
    const all = p.questions.map((_, i) => i);
    if (which === 'all') return all;
    if (which === 'missed') return all.filter(i => results[qid(p, i)] === 0);
    if (which === 'unrated') return all.filter(i => !mine.ratings[qid(p, i)]);
    return all.filter(i => mine.ratings[qid(p, i)] === which);
  };
  const start = (p, which = 'all') => {
    const idx = pickIdx(p, which);
    if (!idx.length) return;
    setPaper(p);
    setRun({ items: idx.map(i => makeItem(p, i)), i: 0, picked: null, right: 0 });
    window.scrollTo({ top: 0 });
  };

  function startBlock(pool) {
    const refs = shuffle(pool).slice(0, blockSize);
    papers.open({ ...BANK, load: () => loadBlock(refs) }, questions => start({ ...BANK, questions }));
  }

  const pick = (k) => {
    if (!run || run.picked != null) return;
    const ok = k === item.q.a;
    study.count(ok);
    setRun(r => ({ ...r, picked: k, right: r.right + (ok ? 1 : 0) }));
    setResults(prev => {
      const next = { ...prev, [item.key]: ok ? 1 : 0 };
      try { localStorage.setItem(STORE, JSON.stringify(next)); } catch { /* private mode */ }
      return next;
    });
  };
  // Moves on from question `from` only, so a rating's delayed auto-advance
  // and a Next click on the same question never skip one.
  const next = (from = run?.i) => {
    setZoom(false);
    setRun(r => (r && r.i === from && r.picked != null ? { ...r, i: r.i + 1, picked: null } : r));
    window.scrollTo({ top: 0 });
  };
  useEffect(() => { if (done) study.flush(); }, [done, study]);

  // Keys: 1-5 / A-E answer, Enter or → for next.
  useEffect(() => {
    if (!item) return undefined;
    const onKey = (e) => {
      if (e.target.closest?.('input, textarea, .hq-stem-wrap') || (inBank && e.key === 'Enter' && e.target.closest?.('button'))) return;
      if (run.picked == null) {
        const n = /^[1-9]$/.test(e.key) ? +e.key - 1 : LETTERS.indexOf(e.key.toUpperCase());
        if (n >= 0 && n < item.order.length) pick(item.order[n]);
      } else if (e.key === 'Enter' || e.key === 'ArrowRight') next(run.i);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const back = () => {
    papers.cancel();
    if (run) { if (!done) study.flush(); if (inBank) setPaper(null); setRun(null); setZoom(false); return; }
    if (paper) { setPaper(null); return; }
    if (year != null && years.length > 1) { setYear(null); return; }
    if (step != null) { setStep(null); setYear(null); return; }
    onExit();
  };
  const backLabel = inBank ? '← Step 1 Qbank' : run ? '← Paper' : paper ? '← Months' : (year != null && years.length > 1) ? '← Years' : step != null ? '← Exams' : '← HY Fun';

  let body;
  if (run && item) {
    const { q } = item;
    const answered = run.picked != null;
    const ok = run.picked === q.a;
    body = (
      <div className={inBank ? 'ps1-quiz qb-quiz' : 'ps1-quiz'}>
        <div className="ps1-meta">
          <span className="ps1-chip">{stepInfo?.short} · {q.originalTitle || paper.title}</span>
          <span className="ps1-chip ps1-chip--dim">Recall #{q.n} · {q.s}</span>
          <span className="ps1-count">{run.i + 1} / {run.items.length}</span>
        </div>
        <div className="ps1-bar"><i style={{ width: `${((run.i + (answered ? 1 : 0)) / run.items.length) * 100}%` }} /></div>

        <PastStem key={item.key} question={q} answered={answered} questionKey={item.key} reviewFacts={reviewFacts} />
        {q.img && (
          <button type="button" className={`ps1-fig${zoom ? ' is-zoom' : ''}`} onClick={() => setZoom(z => !z)} aria-label={zoom ? 'Shrink the figure' : 'Enlarge the figure'}>
            <img src={q.img} alt={q.imgAlt || 'Figure from the recall notes'} />
            <span className="ps1-fig-cap">Figure from the recall notes · tap to {zoom ? 'shrink' : 'enlarge'}</span>
          </button>
        )}

        <div className="ps1-opts" style={{ gridAutoRows: answered ? 'auto' : '1fr' }}>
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
                <span style={{ overflowWrap: 'anywhere' }}>{answered ? q.o[k] : choices[k]}</span>
              </button>
            );
          })}
        </div>

        {answered && (
          <div className={`ps1-exp ${ok ? 'is-right' : 'is-wrong'}`}>
            <div className="ps1-verdict">{ok ? '✅ Correct' : `❌ The answer is ${LETTERS[item.order.indexOf(q.a)]}: ${q.o[q.a]}`}</div>
            {step === 1 ? (
              <p className="ps1-why">
                <b>High-yield explanation</b>
                {explanationLines(q, item.key, reviewFacts).map((line, index) => (
                  <span key={index} style={{ display: 'block', marginTop: '0.35em' }}>{line}</span>
                ))}
              </p>
            ) : <p className="ps1-why"><b>Why:</b> {q.why}</p>}
            {q.why.trim().split(/\s+/).length <= 5 && (
              <WorkedExample key={item.key} question={q} sourceKey={item.key} />
            )}
            {paper.pdf && <a style={{ color: 'inherit' }} href={`${paper.pdf}#page=${q.n}`} target="_blank" rel="noopener noreferrer">View original notes · page {q.n} ↗</a>}
            {q.note && <p className="ps1-note"><b>From the recall:</b> {q.note}</p>}
            {q.comments?.length > 0 && (
              <section className="ps1-note" aria-label="Comments">
                <b>Comments</b>
                {q.comments.map((comment, i) => <div key={i}>{comment}</div>)}
              </section>
            )}
            <QuestionNotes bank={MODE} id={item.key} question={item.q} source="Past USMLE" />
            <FARatingBar questionId={item.key} current={ratings[item.key] || (inBank ? saved[item.key] : undefined)} onRate={rate} onNext={() => next(run.i)} problem={problem} signedIn={signedIn} />
            {problem === 'missing_mode' && <p className="ps1-warn">Ratings are not saving yet: past-usmle-ratings-migration.sql needs running in the database.</p>}
            <button type="button" className="ps1-next" onClick={() => next(run.i)} autoFocus>
              {run.i + 1 < run.items.length ? 'Next question →' : 'See my score →'}
            </button>
          </div>
        )}
      </div>
    );
  } else if (done) {
    const pct = Math.round((run.right / run.items.length) * 100);
    const missed = pickIdx(paper, 'missed').length;
    body = (
      <div className="ps1-done">
        <div className="ps1-ring" style={{ '--p': pct }}><span>{pct}%</span></div>
        <h2>{run.right} of {run.items.length} right</h2>
        <p className="ps1-dim">{!inBank && stepInfo?.short + ' · '}{paper.title} · {paper.source}</p>
        <div className="ps1-actions">
          {inBank && <button type="button" className="ps1-next" onClick={back}>Build next block →</button>}
          {missed > 0 && <button type="button" disabled={!!papers.pending} className="ps1-next" onClick={() => start(paper, 'missed')}>Retry the {missed} I missed</button>}
          <button type="button" className="ps1-ghost" disabled={!!papers.pending} onClick={() => start(paper, 'all')}>{inBank ? 'Repeat this block' : 'Play the whole paper again'}</button>
          {!inBank && <button type="button" className="ps1-ghost" onClick={back}>Back to the paper</button>}
          {papers.error && <p className="ps1-warn" role="alert">{papers.error}</p>}
        </div>
      </div>
    );
  } else if (paper) {
    const sc = paperScore(paper);
    const missed = pickIdx(paper, 'missed').length;
    const subjects = [...new Set(paper.questions.map(q => q.s))];
    const byRating = FA_RATING_FILTERS.map(r => ({ ...r, n: pickIdx(paper, r.key).length }));
    const anyRated = byRating.some(r => r.key !== 'unrated' && r.n);
    body = (
      <div className="ps1-paper">
        <span className="ps1-kick">{stepInfo?.name} · {yearName(paper.year)} · {paperName(paper)}</span>
        <h2>{paper.title}</h2>
        <StudyExport modes={MODE} step={step} />
        <p className="ps1-dim">{paper.source}. {paper.questions.length} {paper.pdf
          ? 'practice questions with explanations, one adapted from each page. The original notes include unverified answers.'
          : 'questions rebuilt from the recall notes, each with the answer checked and a short explanation.'}</p>
        <div className="ps1-subjects">{subjects.map(s => <span key={s} className="ps1-chip ps1-chip--dim">{s}</span>)}</div>
        {sc.seen > 0 && <p className="ps1-dim">Done so far: {sc.seen} of {sc.total}, {sc.right} right.</p>}
        <div className="ps1-actions">
          <button type="button" className="ps1-next" onClick={() => start(paper, 'all')}>Start the paper →</button>
          {paper.pdf && <a className="ps1-ghost" href={paper.pdf} target="_blank" rel="noopener noreferrer">Open full PDF ↗</a>}
          {missed > 0 && <button type="button" className="ps1-ghost" onClick={() => start(paper, 'missed')}>Only the {missed} I missed</button>}
        </div>
        {mine.signedIn && anyRated && (
          <div className="ps1-byrating">
            <h3 className="ps1-step">Study by your rating</h3>
            <div className="ps1-rate-chips">
              {byRating.map(r => (
                <button key={r.key} type="button" className="ps1-rate-chip" disabled={!r.n} onClick={() => start(paper, r.key)}>
                  <span aria-hidden="true">{r.icon}</span> {r.label} <b>{r.n}</b>
                </button>
              ))}
            </div>
          </div>
        )}
        {mine.problem === 'missing_table' && <p className="ps1-warn">Ratings are not saving yet: the ratings table needs creating in the database.</p>}
        <p className="ps1-fine">Recalls are students' memories of the exam, not the real questions. Choices that were not remembered were added, and anything changed is marked "From the recall".</p>
      </div>
    );
  } else if (step == null) {
    body = (
      <>
        <header className="hq-hero">
          <span className="hq-kicker"><span className="hq-pulse-dot" /> HY Fun · Past USMLE</span>
          <h1>Real exams, <em>remembered</em>.</h1>
          <p>Questions rebuilt from recalls of past USMLE sittings. Study the Step 1 Qbank or choose a paper by date.</p>
        </header>
        <StudyExport modes={MODE} step={step} />
        <h3 className="ps1-step">1 · Choose the exam</h3>
        <div className="ps1-exams">
          {STEPS.map(s => {
            const ps = PAPERS.filter(p => p.step === s.id);
            const n = ps.reduce((t, p) => t + p.count, 0);
            return (
              <button key={s.id} type="button" className={`ps1-exam ps1-exam--${s.id}`} disabled={!ps.length} onClick={() => { setStep(s.id); setYear(null); }}>
                <span className="ps1-exam-icon" aria-hidden="true">{s.icon}</span>
                <b>{s.name}</b>
                <span>{ps.length ? `${ps.length} paper${ps.length === 1 ? '' : 's'} · ${n} questions` : 'Coming soon'}</span>
              </button>
            );
          })}
        </div>
      </>
    );
  } else {
    body = (
      <>
      <StudyExport modes={MODE} step={step} />
        {step === 1 ? (
          <StepOneStudy bank={bank} results={results} mine={mine} ratings={saved}
            system={system} setSystem={setSystem} filter={filter} setFilter={setFilter}
            size={blockSize} setSize={setBlockSize} start={startBlock}
            pending={!!papers.pending} error={papers.error} />
        ) : (
          <header className="hq-hero">
            <span className="hq-kicker"><span className="hq-pulse-dot" /> Past USMLE · {stepInfo.name}</span>
            <h1>{stepInfo.name}, <em>remembered</em>.</h1>
            <p>Choose the year, then the month, and play the paper.</p>
          </header>
        )}
        <h3 className="ps1-step">{step === 1 ? 'Browse original papers by year' : '2 · Choose the year'}</h3>
        <div className="ps1-years">
          {years.map(y => {
            const k = stepPapers.filter(p => p.year === y).length;
            return (
              <button key={y} type="button" className={`ps1-year${y === shownYear ? ' is-on' : ''}`} onClick={() => { papers.cancel(); setYear(y); }}>
                <b>{yearName(y)}</b>
                <span>{k} paper{k === 1 ? '' : 's'}</span>
              </button>
            );
          })}
        </div>
        {shownYear != null && (
          <>
            <h3 className="ps1-step">{shownYear ? '3 · Choose the month' : '3 · Choose the recall set'}</h3>
            {step !== 1 && papers.error && <p className="ps1-warn" role="alert">{papers.error}</p>}
            <div className="ps1-months">
              {papersOfYear.map(p => {
                const sc = paperScore(p);
                return (
                  <button key={p.id} type="button" className="ps1-month" disabled={!!papers.pending}
                    onClick={() => papers.open(p, questions => setPaper({ ...p, questions }))}>
                    <span className="ps1-month-name" aria-live="polite">{papers.pending === p.id ? 'Loading…' : paperName(p)}</span>
                    <span className="ps1-dim">{p.day ? `Sitting of ${p.day} ${monthName(p)} · ` : ''}{p.count} questions</span>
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
    <div className="hq-screen hq-screen--uwc hq-screen--hyf ps1-screen" onPointerDown={study.touch} onKeyDown={study.touch}>
      <Backdrop />
      <div className={step === 1 && !paper ? 'hq-wrap qb-wrap' : 'hq-wrap'}>
        <div className="hq-topbar">
          <button type="button" className="hq-back" onClick={back}>{backLabel}</button>
          <span className="hq-top-title">Past USMLE</span>
          <span className="ps1-spacer" />
        </div>
        {body}
      </div>
    </div>
  );
}
