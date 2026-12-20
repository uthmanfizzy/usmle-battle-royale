import StudyExport from './StudyExport';
import QuestionNotes from './QuestionNotes';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { sfx } from '../minigameSfx';
import { useFaRatings, useMyFaRatings, FA_RATING_FILTERS } from './FARatings';
import { RateBar, RateChip, WEAK } from './EthicsRate';
import './EthicsQbank.css';

const askFor = q => q.ask || 'Which of the following is the most appropriate response?';

/**
 * Ethics Qbank, shared by Amboss HY Ethics and Kaplan 100 HY Ethics.
 *
 * Built for learning, not just testing:
 *   - "Nudge me" shows the reasoning steps BEFORE you answer (marked as used)
 *   - cross out options you have ruled out, as on the exam
 *   - after you submit, every option explains itself in place (why it is
 *     right, or exactly why it fails), then "Why it's right", "How to work
 *     it out" and one line to remember
 *   - six recall ratings (fa_question_ratings, under the page's rating mode;
 *     question ids are aq01… / kq01…, so they never clash with game ids)
 *   - the block summary breaks results down by topic and offers a review of
 *     every miss or weak rating
 *
 * A question: { id, topic, stem, ask, opts: [{ t, why }] (FIRST is correct,
 * shuffled at runtime), right, steps: [...], remember }.
 * Last result per question is kept on this device for "unanswered" / "missed".
 */

const LETTERS = 'ABCDE';
const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const load = (k) => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* per device only */ } };
const SOURCES = [
  { id: 'all', label: 'All questions' },
  { id: 'new', label: 'Unanswered' },
  { id: 'missed', label: 'Missed last time' },
  { id: 'rated', label: 'By my rating' },
];

// ── Setup ───────────────────────────────────────────────────────────────────
function Setup({ ratingMode, bank, topics, last, ratings, signedIn, ratingProblem, onStart, title }) {
  const [picked, setPicked] = useState(() => topics.map(t => t.id));
  const [source, setSource] = useState('all');
  const [rates, setRates] = useState(['knowledge_gap', 'careless_miss', 'lucky_guess']);
  const [count, setCount] = useState(10);
  const inSource = (q) => source === 'all' ? true
    : source === 'new' ? !last[q.id]
      : source === 'missed' ? last[q.id] === 'bad'
        : rates.includes(ratings[q.id] || 'unrated');
  const pool = bank.filter(q => picked.includes(q.topic) && inSource(q));
  const n = Math.min(count, pool.length);
  const done = bank.filter(q => last[q.id]).length;
  const right = bank.filter(q => last[q.id] === 'ok').length;
  const all = picked.length === topics.length;

  return (
    <div className="eq-setup">
      <header className="eq-hero">
        <p className="eq-kicker">{title} · Qbank</p>
        <h2>Learn it by working it</h2>
        <StudyExport modes={ratingMode} />
        <p className="eq-sub">Exam-style vignettes. Stuck? Ask for a nudge before you answer. After you submit, every option tells you why it is right or wrong.</p>
        <div className="eq-meter" aria-label={`${done} of ${bank.length} answered`}>
          <div><span style={{ width: `${(done / bank.length) * 100}%` }} /></div>
          <small>{done}/{bank.length} answered · {done ? Math.round((right / done) * 100) : 0}% right last time</small>
        </div>
      </header>

      <section className="eq-block">
        <div className="eq-block-head">
          <h3>Topics</h3>
          <button type="button" className="eq-link" onClick={() => setPicked(all ? [] : topics.map(t => t.id))}>{all ? 'Clear' : 'Select all'}</button>
        </div>
        <div className="eq-chips">
          {topics.map(t => {
            const on = picked.includes(t.id);
            const tn = bank.filter(q => q.topic === t.id).length;
            return (
              <button key={t.id} type="button" className={`eq-chip${on ? ' is-on' : ''}`} aria-pressed={on}
                onClick={() => setPicked(on ? picked.filter(x => x !== t.id) : [...picked, t.id])}>
                <span aria-hidden="true">{t.icon}</span> {t.name} <b>{tn}</b>
              </button>
            );
          })}
        </div>
      </section>

      <section className="eq-block">
        <h3>Questions</h3>
        <div className="eq-chips">
          {SOURCES.map(s => (
            <button key={s.id} type="button" className={`eq-chip${source === s.id ? ' is-on' : ''}`} aria-pressed={source === s.id}
              disabled={s.id === 'rated' && !signedIn} onClick={() => setSource(s.id)}>{s.label}</button>
          ))}
        </div>
        {source === 'rated' && (
          <div className="eq-chips eq-chips--sub">
            {FA_RATING_FILTERS.map(f => {
              const on = rates.includes(f.key);
              const fn = bank.filter(q => picked.includes(q.topic) && (ratings[q.id] || 'unrated') === f.key).length;
              return (
                <button key={f.key} type="button" className={`eq-chip eq-chip--sm${on ? ' is-on' : ''}`} aria-pressed={on}
                  onClick={() => setRates(on ? rates.filter(k => k !== f.key) : [...rates, f.key])}>
                  <span aria-hidden="true">{f.icon}</span> {f.label} <b>{fn}</b>
                </button>
              );
            })}
          </div>
        )}
        {source === 'rated' && ratingProblem === 'missing_table' && <p className="eq-warn">Ratings are not available yet: the database table needs creating.</p>}
      </section>

      <section className="eq-block">
        <h3>Block size</h3>
        <div className="eq-chips">
          {[5, 10, 20, 40].map(c => (
            <button key={c} type="button" className={`eq-chip${count === c ? ' is-on' : ''}`} aria-pressed={count === c} onClick={() => setCount(c)}>{c}</button>
          ))}
        </div>
      </section>

      <div className="eq-start-row">
        <button type="button" className="eq-go" disabled={!n} onClick={() => onStart(shuffle(pool).slice(0, n))}>
          {n ? `Start ${n} question${n === 1 ? '' : 's'}` : 'No questions match'}
        </button>
        <span className="eq-muted">{pool.length} in this pool</span>
      </div>
    </div>
  );
}

// ── One question ────────────────────────────────────────────────────────────
function Question({ ratingMode, q, idx, total, topic, rating, onRate, signedIn, ratingProblem, onDone, results }) {
  const opts = useMemo(() => shuffle(q.opts.map((o, i) => ({ ...o, ok: i === 0 }))), [q]);
  const [pick, setPick] = useState(null);
  const [done, setDone] = useState(false);
  const [struck, setStruck] = useState({});
  const [nudge, setNudge] = useState(false);
  const expRef = useRef(null);
  const ok = done && opts[pick].ok;
  const rightIdx = opts.findIndex(o => o.ok);

  const submit = useCallback(() => {
    if (pick === null || done) return;
    setDone(true);
    if (opts[pick].ok) sfx.correct(); else sfx.wrong();
    setTimeout(() => expRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300);
  }, [pick, done, opts]);
  const next = useCallback(() => onDone({ q, ok: opts[pick].ok, hinted: nudge }), [onDone, q, opts, pick, nudge]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest?.('input, textarea')) return;
      const i = LETTERS.indexOf(e.key.toUpperCase());
      if (!done && i >= 0 && i < opts.length && !struck[i]) { setPick(i); return; }
      if (e.key === 'Enter') { e.preventDefault(); if (done) next(); else submit(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [done, opts, struck, submit, next]);

  return (
    <div className="eq-q">
      <div className="eq-q-top">
        <span className="eq-q-n">Question {idx + 1} of {total}</span>
        <span className="eq-q-topic">{topic?.icon} {topic?.name}</span>
        <span className="eq-q-score">✓ {results.filter(r => r.ok).length} · ✗ {results.filter(r => !r.ok).length}</span>
      </div>
      <div className="eq-track" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => <i key={i} className={i < results.length ? (results[i].ok ? 'ok' : 'bad') : i === idx ? 'now' : ''} />)}
      </div>

      <article className="eq-stem">
        <p>{q.stem}</p>
        <p className="eq-ask">{askFor(q)}</p>
      </article>

      {!done && (
        <div className={`eq-nudge${nudge ? ' is-open' : ''}`}>
          {nudge ? (
            <>
              <p className="eq-nudge-h">🧭 Work it out</p>
              <ol>{q.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
            </>
          ) : (
            <button type="button" className="eq-nudge-btn" onClick={() => { setNudge(true); sfx.select(); }}>🧭 Nudge me: show the reasoning steps</button>
          )}
        </div>
      )}

      <div className="eq-opts" role="radiogroup" aria-label="Answer choices">
        {opts.map((o, i) => {
          const st = !done ? (pick === i ? ' is-picked' : '') : o.ok ? ' is-right' : pick === i ? ' is-wrong' : ' is-other';
          return (
            <div key={o.t} className={`eq-opt${st}${struck[i] && !done ? ' is-struck' : ''}`}>
              <button type="button" role="radio" aria-checked={pick === i} className="eq-opt-main" disabled={done || struck[i]}
                onClick={() => { setPick(i); sfx.select(); }}>
                <span className="eq-opt-l">{LETTERS[i]}</span>
                <span className="eq-opt-t">{o.t}</span>
                {done && <span className="eq-opt-mark" aria-hidden="true">{o.ok ? '✓' : pick === i ? '✗' : ''}</span>}
              </button>
              {!done && (
                <button type="button" className="eq-strike" aria-label={struck[i] ? `Restore ${LETTERS[i]}` : `Cross out ${LETTERS[i]}`}
                  title={struck[i] ? 'Restore' : 'Cross out'}
                  onClick={() => { setStruck(s => ({ ...s, [i]: !s[i] })); if (pick === i) setPick(null); }}>
                  {struck[i] ? '↺' : '✕'}
                </button>
              )}
              {done && (
                <p className={`eq-opt-why ${o.ok ? 'ok' : 'bad'}`}>
                  <b>{o.ok ? 'Why this is right: ' : 'Why not: '}</b>{o.why}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {!done && (
        <div className="eq-submit-row">
          <button type="button" className="eq-go" disabled={pick === null} onClick={submit}>Submit answer</button>
          <span className="eq-muted">Tip: tap ✕ to cross out options you have ruled out.</span>
        </div>
      )}

      {done && (
        <section ref={expRef} className={`eq-exp ${ok ? 'ok' : 'bad'}`}>
          <p className="eq-verdict">{ok ? '✓ Correct' : `✗ The answer is ${LETTERS[rightIdx]}`}{nudge && <span className="eq-hinted"> · nudge used</span>}</p>
          <div className="eq-exp-sec">
            <h4>Why it’s right</h4>
            <p>{q.right}</p>
          </div>
          <div className="eq-exp-sec">
            <h4>How to work it out</h4>
            <ol>{q.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
          </div>
          <div className="eq-remember">
            <span>Remember</span>
            <p>{q.remember}</p>
          </div>
          <QuestionNotes bank={ratingMode} id={q.id} />
          <RateBar id={q.id} current={rating} onRate={onRate} signedIn={signedIn} problem={ratingProblem} />
          <button type="button" className="eq-go eq-next" onClick={next}>{idx + 1 >= total ? 'Finish block →' : 'Next question →'}</button>
        </section>
      )}
    </div>
  );
}

// ── Block summary ───────────────────────────────────────────────────────────
function Summary({ results, topics, ratings, onReview, onNew }) {
  const right = results.filter(r => r.ok).length;
  const pct = results.length ? Math.round((right / results.length) * 100) : 0;
  const fix = results.filter(r => !r.ok || WEAK.includes(ratings[r.q.id])).map(r => r.q);
  const byTopic = topics.map(t => {
    const rs = results.filter(r => r.q.topic === t.id);
    return { t, n: rs.length, ok: rs.filter(r => r.ok).length };
  }).filter(x => x.n);
  return (
    <div className="eq-sum">
      <div className="eq-sum-card">
        <p className="eq-kicker">Block complete</p>
        <div className="eq-ring" style={{ '--p': pct }}><span>{pct}%</span></div>
        <p className="eq-sum-line">{right} of {results.length} correct{results.some(r => r.hinted) ? ` · nudge used on ${results.filter(r => r.hinted).length}` : ''}</p>
        <div className="eq-sum-actions">
          {fix.length > 0 && <button type="button" className="eq-go" onClick={() => onReview(fix)}>Review {fix.length} to fix</button>}
          <button type="button" className="eq-ghost" onClick={onNew}>New block</button>
        </div>
        <p className="eq-muted">“To fix” = answered wrong, or rated as not solid yet.</p>
      </div>
      <section className="eq-block">
        <h3>By topic</h3>
        {byTopic.map(({ t, n, ok }) => (
          <div key={t.id} className="eq-bar">
            <span className="eq-bar-name">{t.icon} {t.name}</span>
            <span className="eq-bar-track"><i style={{ width: `${(ok / n) * 100}%` }} /></span>
            <span className="eq-bar-n">{ok}/{n}</span>
          </div>
        ))}
      </section>
      <section className="eq-block">
        <h3>Your answers</h3>
        <ol className="eq-sum-list">
          {results.map(r => (
            <li key={r.q.id} className={r.ok ? 'ok' : 'bad'}>
              <span className="eq-sum-mark">{r.ok ? '✓' : '✗'}</span>
              <div>
                <p className="eq-sum-stem">{r.q.stem.length > 150 ? `${r.q.stem.slice(0, 150)}…` : r.q.stem}</p>
                <p className="eq-sum-rem"><b>Remember:</b> {r.q.remember} {ratings[r.q.id] && <RateChip rating={ratings[r.q.id]} />}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

// ── Page section ────────────────────────────────────────────────────────────
export default function EthicsQbank({ bank, topics, ratingMode, storeKey, title, onAnswer, onPlaying }) {
  const [phase, setPhase] = useState('setup');
  const [list, setList] = useState([]);
  const [idx, setIdx] = useState(0);
  const [results, setResults] = useState([]);
  const [last, setLast] = useState(() => load(storeKey));
  const mine = useMyFaRatings(ratingMode, phase === 'setup');
  const runIds = useMemo(() => list.map(q => q.id), [list]);
  const run = useFaRatings(ratingMode, runIds);
  const ratings = useMemo(() => ({ ...mine.ratings, ...run.ratings }), [mine.ratings, run.ratings]);

  useEffect(() => { onPlaying?.(phase === 'run'); }, [phase, onPlaying]);

  const start = (qs) => { setList(qs); setIdx(0); setResults([]); setPhase('run'); sfx.select(); window.scrollTo(0, 0); document.querySelector('.ae, .ke')?.scrollTo?.(0, 0); };
  const done = useCallback((r) => {
    onAnswer?.(r.ok, [r.q.stem, askFor(r.q)]);
    setLast(l => { const nl = { ...l, [r.q.id]: r.ok ? 'ok' : 'bad' }; save(storeKey, nl); return nl; });
    const next = [...results, r];
    setResults(next);
    if (idx + 1 >= list.length) { sfx.complete(); setPhase('done'); }
    else { sfx.next(); setIdx(i => i + 1); }
    window.scrollTo(0, 0); document.querySelector('.ae, .ke')?.scrollTo?.(0, 0);
  }, [results, idx, list, storeKey, onAnswer]);

  const topicOf = (id) => topics.find(t => t.id === id);
  return (
    <div className="eq">
      {phase === 'setup' && <Setup ratingMode={ratingMode} bank={bank} topics={topics} last={last} ratings={ratings} signedIn={run.signedIn} ratingProblem={mine.problem} onStart={start} title={title} />}
      {phase === 'run' && list[idx] && (
        <Question ratingMode={ratingMode} key={list[idx].id + idx} q={list[idx]} idx={idx} total={list.length} topic={topicOf(list[idx].topic)} results={results}
          rating={ratings[list[idx].id]} onRate={run.rate} signedIn={run.signedIn} ratingProblem={run.problem} onDone={done} />
      )}
      {phase === 'done' && <Summary results={results} topics={topics} ratings={ratings} onReview={(qs) => start(shuffle(qs))} onNew={() => setPhase('setup')} />}
    </div>
  );
}
