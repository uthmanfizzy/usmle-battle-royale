import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { NBME_FORMS, SECONDS_PER_QUESTION } from '../data/nbme';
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
 * Runs are kept on this device (localStorage) so a refresh does not lose a
 * block; scores are remembered per block and mode.
 */

const LETTERS = 'ABCDEFGHIJ';
const RUN_KEY = 'mv_nbme_run';
const SCORE_KEY = 'mv_nbme_scores';

function load(key, fallback) {
  try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; } catch { return fallback; }
}
function save(key, value) {
  try {
    if (value == null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch { /* not remembered */ }
}

// ── Inline text: **bold** and *italic*, nested once ────────────────────────
function Inline({ text }) {
  const parts = [];
  const re = /\*\*(.+?)\*\*|\*(.+?)\*/g;
  let last = 0; let m; let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[1] != null) parts.push(<strong key={k++}><Inline text={m[1]} /></strong>);
    else parts.push(<em key={k++}>{m[2]}</em>);
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

// One sentence per line: entries split on "\n".
function Lines({ text, className }) {
  return (
    <div className={className}>
      {String(text).split('\n').map((l, i) => <p key={i}><Inline text={l} /></p>)}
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

function Stem({ text, part, showClues, active, onClue }) {
  const segs = useMemo(() => parseStem(text), [text]);
  return (
    <p className="nb-stem">
      {segs.map((s, i) => {
        if (!s.note) return <Fragment key={i}>{s.text}</Fragment>;
        if (!showClues) return <Fragment key={i}>{s.text}</Fragment>;
        const key = `${part}:${i}`;
        // A span, not a <button>: buttons are atomic and cannot wrap across
        // lines with the sentence around them.
        const toggle = () => onClue(active === key ? null : { key, text: s.text, note: s.note, part });
        return (
          <span
            key={i}
            role="button"
            tabIndex={0}
            aria-pressed={active === key}
            className={`nb-clue${active === key ? ' is-on' : ''}`}
            onClick={toggle}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); toggle(); } }}
          >{s.text}</span>
        );
      })}
    </p>
  );
}

function ClueNote({ clue, onClose }) {
  if (!clue) return null;
  return (
    <div className="nb-note" role="status">
      <div className="nb-note-head">
        <span className="nb-note-icon" aria-hidden="true">🔎</span>
        <span className="nb-note-quote">“{clue.text.length > 90 ? `${clue.text.slice(0, 88)}…` : clue.text}”</span>
        <button type="button" className="nb-note-x" onClick={onClose} aria-label="Close">×</button>
      </div>
      <Lines className="nb-note-body" text={clue.note} />
    </div>
  );
}

function Labs({ rows }) {
  return (
    <table className="nb-labs">
      <tbody>
        {rows.map(([label, value, indent], i) => (
          <tr key={i}>
            <td style={{ paddingLeft: `${(indent || 0) * 18 + 4}px` }}>{label}</td>
            <td>{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function fmtTime(s) {
  const t = Math.max(0, Math.round(s));
  const h = Math.floor(t / 3600); const m = Math.floor((t % 3600) / 60); const sec = t % 60;
  const mm = String(m).padStart(2, '0'); const ss = String(sec).padStart(2, '0');
  return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

// ── The question itself (shared by Learn, Exam and Review) ──────────────────
function QuestionView({ q, number, total, chosen, onChoose, locked, learn }) {
  // learn: show explanation / clues once locked. Exam: neither.
  const [clue, setClue] = useState(null);
  const [open, setOpen] = useState({});     // option index → detail open
  const [when, setWhen] = useState({});     // option index → "when right" open

  useEffect(() => { setClue(null); setWhen({}); }, [q.id]);
  // When the answer is revealed, open the chosen option's detail (and the right one).
  useEffect(() => {
    if (locked && learn) {
      const o = { [q.answer]: true };
      if (chosen != null) o[chosen] = true;
      setOpen(o);
    } else setOpen({});
  }, [locked, learn, q.id, q.answer, chosen]);

  const showClues = locked && learn;
  const activeKey = clue?.key;
  const notePart = clue?.part;
  const stemProps = { showClues, active: activeKey, onClue: setClue };

  return (
    <article className="nb-q">
      <div className="nb-q-meta">
        <span>Item {number} of {total}</span>
        {showClues && <span className="nb-topic">{q.topic}</span>}
      </div>

      <Stem text={q.stem} part="stem" {...stemProps} />
      {notePart === 'stem' && <ClueNote clue={clue} onClose={() => setClue(null)} />}

      {q.labs && (
        <div className="nb-labs-wrap">
          <Labs rows={q.labs} />
          {showClues && q.labClue && (
            <button type="button" className={`nb-clue-btn${notePart === 'labs' ? ' is-on' : ''}`}
              onClick={() => setClue(notePart === 'labs' ? null : { key: 'labs', part: 'labs', text: 'The laboratory values', note: q.labClue })}>
              🔎 What do these labs tell you?
            </button>
          )}
        </div>
      )}
      {notePart === 'labs' && <ClueNote clue={clue} onClose={() => setClue(null)} />}

      {q.stem2 && <Stem text={q.stem2} part="stem2" {...stemProps} />}
      {notePart === 'stem2' && <ClueNote clue={clue} onClose={() => setClue(null)} />}

      {q.image && (
        <figure className="nb-fig">
          <img src={q.image.src} alt={q.image.alt} loading="lazy" />
          {showClues && q.imageClue && (
            <button type="button" className={`nb-clue-btn${notePart === 'image' ? ' is-on' : ''}`}
              onClick={() => setClue(notePart === 'image' ? null : { key: 'image', part: 'image', text: 'The photograph', note: q.imageClue })}>
              🔎 What does the image show?
            </button>
          )}
        </figure>
      )}
      {notePart === 'image' && <ClueNote clue={clue} onClose={() => setClue(null)} />}

      <p className="nb-ask">{q.ask}</p>

      {showClues && (
        <p className="nb-tip">Tip: tap the <span className="nb-clue nb-clue--demo">highlighted words</span> in the question to see why they matter.</p>
      )}

      <ol className="nb-opts">
        {q.options.map((o, i) => {
          const isRight = i === q.answer;
          const isChosen = i === chosen;
          let state = '';
          if (locked && learn) state = isRight ? ' is-right' : isChosen ? ' is-wrong' : ' is-dim';
          else if (isChosen) state = ' is-chosen';
          const detail = locked && learn && open[i];
          return (
            <li key={i} className={`nb-opt${state}`}>
              <button
                type="button"
                className="nb-opt-btn"
                onClick={() => {
                  if (!locked) onChoose(i);
                  else if (learn) setOpen(p => ({ ...p, [i]: !p[i] }));
                }}
                aria-pressed={isChosen}
                aria-expanded={locked && learn ? !!open[i] : undefined}
              >
                <span className="nb-opt-letter">{LETTERS[i]}</span>
                <span className="nb-opt-text"><Inline text={o.t} /></span>
                {locked && learn && (
                  <span className="nb-opt-mark" aria-hidden="true">{isRight ? '✓' : isChosen ? '✗' : (open[i] ? '▾' : '▸')}</span>
                )}
                {locked && learn && isChosen && <span className="nb-sr">(your answer)</span>}
              </button>
              {detail && (
                <div className={`nb-opt-detail${isRight ? ' is-right' : ''}`}>
                  <div className="nb-opt-detail-h">{isRight ? '✓ Why this is the answer' : '✗ Why this is wrong here'}</div>
                  <Lines className="nb-lines" text={o.why} />
                  {!isRight && o.when && (
                    <>
                      <button type="button" className={`nb-when-btn${when[i] ? ' is-on' : ''}`}
                        onClick={() => setWhen(p => ({ ...p, [i]: !p[i] }))} aria-expanded={!!when[i]}>
                        💡 {when[i] ? 'Hide' : 'When would this be the right answer?'}
                      </button>
                      {when[i] && <Lines className="nb-when" text={o.when} />}
                    </>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {locked && learn && (
        <section className="nb-explain">
          <div className={`nb-verdict${chosen === q.answer ? ' is-right' : ' is-wrong'}`}>
            {chosen == null ? `Not answered — the answer is ${LETTERS[q.answer]}.`
              : chosen === q.answer ? `✓ Correct — ${LETTERS[q.answer]}. ${q.options[q.answer].t}`
                : `✗ You chose ${LETTERS[chosen]}. The answer is ${LETTERS[q.answer]}. ${q.options[q.answer].t}`}
          </div>
          <h3>Explanation</h3>
          <div className="nb-lines nb-explain-lines">
            {q.explain.map((s, i) => <p key={i}><Inline text={s} /></p>)}
          </div>
          {q.takeaway && (
            <div className="nb-takeaway"><span>Take-home</span><p><Inline text={q.takeaway} /></p></div>
          )}
          <p className="nb-tip">Tap any other option above to see why it is wrong, and when it would be right.</p>
        </section>
      )}
    </article>
  );
}

// ── A block in progress ─────────────────────────────────────────────────────
function Runner({ form, block, mode, initial, onFinish, onQuit }) {
  const qs = block.questions;
  const learn = mode === 'learn';
  const runKey = `${RUN_KEY}:${form.id}:${block.id}:${mode}`;
  const [idx, setIdx] = useState(initial?.idx || 0);
  const [answers, setAnswers] = useState(initial?.answers || {});    // qid → option
  const [locked, setLocked] = useState(initial?.locked || {});       // learn: qid → true
  const [flags, setFlags] = useState(initial?.flags || {});          // qid → true
  const [deadline] = useState(() => initial?.deadline || (learn ? null : Date.now() + qs.length * SECONDS_PER_QUESTION * 1000));
  const [startedAt] = useState(() => initial?.startedAt || Date.now());
  const [now, setNow] = useState(Date.now());
  const [navOpen, setNavOpen] = useState(false);
  const [confirmEnd, setConfirmEnd] = useState(false);
  const topRef = useRef(null);

  const q = qs[idx];
  const left = deadline ? (deadline - now) / 1000 : null;

  // Keep the run on this device.
  useEffect(() => {
    save(runKey, { idx, answers, locked, flags, deadline, startedAt });
  }, [runKey, idx, answers, locked, flags, deadline, startedAt]);

  const finish = useCallback(() => {
    save(runKey, null);
    onFinish({ answers, flags, seconds: Math.round((Date.now() - startedAt) / 1000) });
  }, [runKey, onFinish, answers, flags, startedAt]);

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => { if (left != null && left <= 0) finish(); }, [left, finish]);

  useEffect(() => { topRef.current?.scrollIntoView({ block: 'start' }); }, [idx]);

  const go = useCallback((n) => { setIdx(Math.max(0, Math.min(qs.length - 1, n))); setNavOpen(false); }, [qs.length]);
  const choose = (i) => setAnswers(a => ({ ...a, [q.id]: i }));
  const submit = () => { if (answers[q.id] != null) setLocked(l => ({ ...l, [q.id]: true })); };
  const isLocked = learn && !!locked[q.id];

  // Keyboard: letters choose, Enter submits / moves on, arrows move.
  useEffect(() => {
    function onKey(e) {
      if (e.target.closest?.('input, textarea') || e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toUpperCase();
      const n = LETTERS.indexOf(k);
      if (n >= 0 && n < q.options.length && k.length === 1 && !isLocked) { setAnswers(a => ({ ...a, [q.id]: n })); return; }
      if (e.key === 'Enter') {
        if (learn && !isLocked && answers[q.id] != null) setLocked(l => ({ ...l, [q.id]: true }));
        else if (idx < qs.length - 1 && (!learn || isLocked)) go(idx + 1);
      } else if (e.key === 'ArrowRight' && (!learn || isLocked)) go(idx + 1);
      else if (e.key === 'ArrowLeft') go(idx - 1);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [q, isLocked, learn, answers, idx, qs.length, go]);

  const answeredCount = qs.filter(x => answers[x.id] != null).length;
  const unanswered = qs.length - answeredCount;
  const lowTime = left != null && left < 300;

  return (
    <div className="nb-run" ref={topRef}>
      <header className="nb-bar">
        <div className="nb-bar-l">
          <strong>{form.name} · {block.name}</strong>
          <span className="nb-mode-chip">{learn ? 'Learn' : 'Exam'}</span>
        </div>
        <div className="nb-bar-c">
          <button type="button" className="nb-navtoggle" onClick={() => setNavOpen(o => !o)} aria-expanded={navOpen}>
            Item {idx + 1} / {qs.length} ▾
          </button>
        </div>
        <div className="nb-bar-r">
          {left != null ? (
            <span className={`nb-clock${lowTime ? ' is-low' : ''}`} title="Block time remaining">⏱ {fmtTime(left)}</span>
          ) : (
            <span className="nb-clock is-up" title="Time spent">⏱ {fmtTime((now - startedAt) / 1000)}</span>
          )}
          {!learn && (
            <button type="button" className={`nb-flag${flags[q.id] ? ' is-on' : ''}`} onClick={() => setFlags(f => ({ ...f, [q.id]: !f[q.id] }))}>
              {flags[q.id] ? '🚩 Marked' : '⚑ Mark'}
            </button>
          )}
        </div>
      </header>

      {navOpen && (
        <div className="nb-grid" role="navigation" aria-label="Questions">
          {qs.map((x, i) => {
            const a = answers[x.id];
            let cls = '';
            if (learn && locked[x.id]) cls = a === x.answer ? ' is-right' : ' is-wrong';
            else if (a != null) cls = ' is-done';
            return (
              <button key={x.id} type="button" className={`nb-cell${cls}${i === idx ? ' is-here' : ''}`} onClick={() => go(i)}>
                {i + 1}{flags[x.id] ? <i aria-label="marked">🚩</i> : null}
              </button>
            );
          })}
        </div>
      )}

      <QuestionView q={q} number={idx + 1} total={qs.length} chosen={answers[q.id]}
        onChoose={choose} locked={isLocked} learn={learn} />

      <footer className="nb-foot">
        <button type="button" className="nb-btn nb-btn--ghost" onClick={() => go(idx - 1)} disabled={idx === 0}>← Previous</button>
        {learn && !isLocked ? (
          <button type="button" className="nb-btn" onClick={submit} disabled={answers[q.id] == null}>Submit answer</button>
        ) : idx < qs.length - 1 ? (
          <button type="button" className="nb-btn" onClick={() => go(idx + 1)}>Next →</button>
        ) : (
          <button type="button" className="nb-btn" onClick={() => setConfirmEnd(true)}>{learn ? 'Finish block' : 'End block'}</button>
        )}
      </footer>
      <div className="nb-foot-2">
        <button type="button" className="nb-link" onClick={onQuit}>Save &amp; exit</button>
        <span>{answeredCount} of {qs.length} answered</span>
        <button type="button" className="nb-link" onClick={() => setConfirmEnd(true)}>{learn ? 'Finish block' : 'End block'}</button>
      </div>

      {confirmEnd && (
        <div className="nb-modal" role="dialog" aria-modal="true" aria-labelledby="nb-end-h">
          <div className="nb-modal-card">
            <h3 id="nb-end-h">{learn ? 'Finish this block?' : 'End this block?'}</h3>
            {unanswered > 0 && <p>You have <strong>{unanswered}</strong> unanswered question{unanswered === 1 ? '' : 's'}.</p>}
            {!learn && <p>Once the block is ended, you cannot change your answers. You will see your score and the full explanations.</p>}
            <div className="nb-modal-row">
              <button type="button" className="nb-btn nb-btn--ghost" onClick={() => setConfirmEnd(false)}>Go back</button>
              <button type="button" className="nb-btn" onClick={finish}>{learn ? 'Finish' : 'End block'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Score and review list ───────────────────────────────────────────────────
function Results({ form, block, mode, result, onReview, onRetake, onBack }) {
  const qs = block.questions;
  const [filter, setFilter] = useState('all');
  const correct = qs.filter(q => result.answers[q.id] === q.answer).length;
  const pct = Math.round((correct / qs.length) * 100);
  const rows = qs.map((q, i) => ({ q, i, a: result.answers[q.id], ok: result.answers[q.id] === q.answer, flag: !!result.flags?.[q.id] }))
    .filter(r => filter === 'all' || (filter === 'wrong' && !r.ok) || (filter === 'flag' && r.flag));

  return (
    <div className="nb-page">
      <div className="nb-score">
        <div className="nb-score-ring" style={{ '--p': pct }}>
          <span>{pct}%</span>
        </div>
        <div>
          <h2>{form.name} · {block.name} — {mode === 'learn' ? 'Learn' : 'Exam'}</h2>
          <p><strong>{correct}</strong> of {qs.length} correct · time {fmtTime(result.seconds)}
            {mode === 'exam' && <> of {fmtTime(qs.length * SECONDS_PER_QUESTION)}</>}</p>
          <div className="nb-row">
            <button type="button" className="nb-btn" onClick={() => onReview(0)}>Review all questions</button>
            <button type="button" className="nb-btn nb-btn--ghost" onClick={onRetake}>Retake</button>
            <button type="button" className="nb-btn nb-btn--ghost" onClick={onBack}>Blocks</button>
          </div>
        </div>
      </div>

      <div className="nb-filter" role="group" aria-label="Filter">
        {[['all', 'All'], ['wrong', 'Incorrect'], ['flag', 'Marked']].map(([id, label]) => (
          <button key={id} type="button" className={filter === id ? 'is-on' : ''} onClick={() => setFilter(id)}>{label}</button>
        ))}
      </div>

      <ul className="nb-review-list">
        {rows.map(({ q, i, a, ok, flag }) => (
          <li key={q.id}>
            <button type="button" onClick={() => onReview(i)} className={ok ? 'is-right' : 'is-wrong'}>
              <span className="nb-rl-n">{i + 1}</span>
              <span className="nb-rl-mark" aria-label={ok ? 'correct' : 'incorrect'}>{ok ? '✓' : '✗'}</span>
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

function Review({ form, block, result, start, onBack }) {
  const qs = block.questions;
  const [idx, setIdx] = useState(start);
  const topRef = useRef(null);
  useEffect(() => { topRef.current?.scrollIntoView({ block: 'start' }); }, [idx]);
  const q = qs[idx];
  return (
    <div className="nb-run" ref={topRef}>
      <header className="nb-bar">
        <div className="nb-bar-l"><strong>{form.name} · {block.name}</strong><span className="nb-mode-chip">Review</span></div>
        <div className="nb-bar-c" />
        <div className="nb-bar-r"><button type="button" className="nb-link nb-link--light" onClick={onBack}>Back to score</button></div>
      </header>
      <div className="nb-grid">
        {qs.map((x, i) => (
          <button key={x.id} type="button" onClick={() => setIdx(i)}
            className={`nb-cell${result.answers[x.id] === x.answer ? ' is-right' : ' is-wrong'}${i === idx ? ' is-here' : ''}`}>{i + 1}</button>
        ))}
      </div>
      <QuestionView q={q} number={idx + 1} total={qs.length} chosen={result.answers[q.id]} onChoose={() => {}} locked learn />
      <footer className="nb-foot">
        <button type="button" className="nb-btn nb-btn--ghost" onClick={() => setIdx(i => i - 1)} disabled={idx === 0}>← Previous</button>
        {idx < qs.length - 1
          ? <button type="button" className="nb-btn" onClick={() => setIdx(i => i + 1)}>Next →</button>
          : <button type="button" className="nb-btn" onClick={onBack}>Done</button>}
      </footer>
    </div>
  );
}

// ── Hub ─────────────────────────────────────────────────────────────────────
export default function Nbme({ onExit }) {
  const exit = onExit || (() => { window.location.href = '/?story=1'; });
  const [formId, setFormId] = useState(null);
  const [blockId, setBlockId] = useState(null);
  const [mode, setMode] = useState(null);
  const [view, setView] = useState('forms'); // forms | blocks | mode | run | results | review
  const [result, setResult] = useState(null);
  const [reviewStart, setReviewStart] = useState(0);
  const [runSeed, setRunSeed] = useState(0);
  const [scores, setScores] = useState(() => load(SCORE_KEY, {}));

  const form = NBME_FORMS.find(f => f.id === formId);
  const block = form?.blocks?.find(b => b.id === blockId);
  const runKey = form && block && mode ? `${RUN_KEY}:${form.id}:${block.id}:${mode}` : null;
  const saved = runKey ? load(runKey, null) : null;

  // The app scrolls #root, not the window.
  useEffect(() => { document.getElementById('root')?.scrollTo?.(0, 0); window.scrollTo(0, 0); }, [view]);

  function begin(m, fresh) {
    if (fresh) save(`${RUN_KEY}:${form.id}:${block.id}:${m}`, null);
    setMode(m); setRunSeed(s => s + 1); setView('run');
  }
  function onFinish(r) {
    const key = `${form.id}:${block.id}:${mode}`;
    const correct = block.questions.filter(q => r.answers[q.id] === q.answer).length;
    const next = { ...scores, [key]: { correct, total: block.questions.length, at: Date.now() } };
    setScores(next); save(SCORE_KEY, next);
    setResult(r); setView('results');
  }

  if (view === 'run' && block) {
    return (
      <div className="nb">
        <Runner key={runSeed} form={form} block={block} mode={mode}
          initial={saved} onFinish={onFinish} onQuit={() => setView('mode')} />
      </div>
    );
  }
  if (view === 'results' && result) {
    return (
      <div className="nb">
        <Results form={form} block={block} mode={mode} result={result}
          onReview={(i) => { setReviewStart(i); setView('review'); }}
          onRetake={() => begin(mode, true)} onBack={() => setView('blocks')} />
      </div>
    );
  }
  if (view === 'review' && result) {
    return (
      <div className="nb">
        <Review form={form} block={block} result={result} start={reviewStart} onBack={() => setView('results')} />
      </div>
    );
  }

  return (
    <div className="nb">
      <div className="nb-page">
        {view === 'forms' && (
          <>
            <button type="button" className="nb-back" onClick={exit}>← Story Mode</button>
            <header className="nb-hero">
              <span className="nb-hero-icon" aria-hidden="true">📋</span>
              <h1>NBME Self-Assessments</h1>
              <p>Step 2 CK practice forms. Learn each one question by question, or sit it under real exam timing.</p>
            </header>
            <div className="nb-cards">
              {NBME_FORMS.map(f => (
                f.blocks ? (
                  <button key={f.id} type="button" className="nb-card" onClick={() => { setFormId(f.id); setView('blocks'); }}>
                    <span className="nb-card-name">{f.name}</span>
                    <span className="nb-card-sub">{f.blurb}</span>
                    <span className="nb-card-cta">Open ›</span>
                  </button>
                ) : (
                  <div key={f.id} className="nb-card is-locked" aria-disabled="true">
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
            <button type="button" className="nb-back" onClick={() => setView('forms')}>← All forms</button>
            <header className="nb-hero">
              <h1>{form.name}</h1>
              <p>{form.blurb}</p>
            </header>
            <div className="nb-cards">
              {form.blocks.map(b => {
                if (!b.questions) {
                  return (
                    <div key={b.id} className="nb-card is-locked" aria-disabled="true">
                      <span className="nb-card-name">{b.name}</span>
                      <span className="nb-card-sub">🔒 Coming soon</span>
                    </div>
                  );
                }
                const sL = scores[`${form.id}:${b.id}:learn`];
                const sE = scores[`${form.id}:${b.id}:exam`];
                return (
                  <button key={b.id} type="button" className="nb-card" onClick={() => { setBlockId(b.id); setView('mode'); }}>
                    <span className="nb-card-name">{b.name}</span>
                    <span className="nb-card-sub">{b.questions.length} questions · {fmtTime(b.questions.length * SECONDS_PER_QUESTION)} exam time</span>
                    {(sL || sE) && (
                      <span className="nb-card-scores">
                        {sL && <span>Learn: {sL.correct}/{sL.total}</span>}
                        {sE && <span>Exam: {sE.correct}/{sE.total}</span>}
                      </span>
                    )}
                    <span className="nb-card-cta">Choose mode ›</span>
                  </button>
                );
              })}
            </div>
          </>
        )}

        {view === 'mode' && form && block && (
          <>
            <button type="button" className="nb-back" onClick={() => setView('blocks')}>← {form.name}</button>
            <header className="nb-hero">
              <h1>{form.name} · {block.name}</h1>
              <p>{block.questions.length} questions. How do you want to take it?</p>
            </header>
            <div className="nb-modes">
              {['learn', 'exam'].map(m => {
                const s = load(`${RUN_KEY}:${form.id}:${block.id}:${m}`, null);
                const isLearn = m === 'learn';
                return (
                  <div key={m} className={`nb-mode nb-mode--${m}`}>
                    <span className="nb-mode-icon" aria-hidden="true">{isLearn ? '📖' : '⏱️'}</span>
                    <h2>{isLearn ? 'Learn mode' : 'Exam mode'}</h2>
                    {isLearn ? (
                      <ul>
                        <li>See the answer and a full explanation right after each question.</li>
                        <li>Tap any option to see why it is wrong, and when it would be right.</li>
                        <li>Tap the highlighted words in the vignette to see why they matter.</li>
                        <li>No time limit.</li>
                      </ul>
                    ) : (
                      <ul>
                        <li>Real Step 2 CK timing: 60 minutes per 40 questions (90 seconds each), so <strong>{fmtTime(block.questions.length * SECONDS_PER_QUESTION)}</strong> for this block.</li>
                        <li>Move freely between questions and mark them for review.</li>
                        <li>No answers or explanations until you end the block.</li>
                        <li>The block ends automatically when time runs out.</li>
                      </ul>
                    )}
                    <div className="nb-row">
                      {s ? (
                        <>
                          <button type="button" className="nb-btn" onClick={() => begin(m, false)}>Resume</button>
                          <button type="button" className="nb-btn nb-btn--ghost" onClick={() => begin(m, true)}>Start over</button>
                        </>
                      ) : (
                        <button type="button" className="nb-btn" onClick={() => begin(m, true)}>Start {isLearn ? 'learning' : 'exam'}</button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
