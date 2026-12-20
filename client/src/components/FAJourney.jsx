import StudyExport from './StudyExport';
import QuestionNotes from './QuestionNotes';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { SERVER_URL } from '../serverUrl';
import { getToken } from '../auth';
import { sfx } from '../minigameSfx';
import SfxToggle from './SfxToggle';
import { useStudySession } from '../studySession';
import { useStudyActivity } from '../studyPresence';
import { useFaRatings, useMyFaRatings, FARatingBar } from './FARatings';
import './FAImages.css';
import './FAHYQs.css';
import './FAJourney.css';

/**
 * FA Qbank (Step 2 CK) — Clinical Journeys.
 *
 * Every high-yield fact becomes a small journey: Knowledge (the First Aid
 * fact) → Clinical Instinct (what the finding means) → Algorithm Lab (one
 * case, switchable variables, a stored outcome for every combination) →
 * Examiner Mode (an unfamiliar NBME-style vignette). Only the current layer
 * is on screen; the next opens after the student confirms.
 *
 * Journeys come from the server (server/fajourney). Per-layer progress is
 * saved there (fa_journey_progress); the FIRST attempt at a layer is kept
 * write-once, so retries and exploration are tracked apart from it. Signed
 * out, or before the table exists, progress lives in this browser.
 */

const LAYER = {
  l1: { n: 1, name: 'Knowledge', icon: '📘', verb: 'Know the fact' },
  l2: { n: 2, name: 'Clinical Instinct', icon: '🔎', verb: 'Understand the finding' },
  l3: { n: 3, name: 'Algorithm Lab', icon: '🧪', verb: 'Change the circumstances' },
  l4: { n: 4, name: 'Examiner Mode', icon: '🎓', verb: 'Apply it cold' },
};
const ALL_LAYERS = ['l1', 'l2', 'l3', 'l4'];
const MODES = [
  { id: 'full', name: 'Full Journey', icon: '🧭', sub: 'All layers, one concept at a time.', layers: ALL_LAYERS },
  { id: 'quick', name: 'Quick Recall', icon: '⚡', sub: 'Knowledge and Clinical Instinct only.', layers: ['l1', 'l2'] },
  { id: 'exam', name: 'Exam Practice', icon: '🎓', sub: 'Examiner Mode vignettes only.', layers: ['l4'] },
  { id: 'weak', name: 'Weakness Review', icon: '🎯', sub: 'Only the layers you got wrong, plus journeys you rated weak.', layers: null },
];
const WEAK_RATINGS = ['knowledge_gap', 'careless_miss', 'lucky_guess'];
const LETTERS = ['A', 'B', 'C', 'D', 'E'];
const COUNTS = [5, 10, 0];
const LOCAL_KEY = 'mv_fa_journey_progress';

// One sentence per line, ==gold== marks (the FA HY Qs explanation style).
const SENTENCE_BREAK = /(?<=[.!?](?:["”')]|==)*)\s+(?=(?:==)?["“(]?[A-Z0-9α-ωΑ-Ω])/;
function Explanation({ text, className = 'fahq-expl' }) {
  let open = false;
  const lines = String(text || '').split(SENTENCE_BREAK).map(sentence => sentence.split('==').map((p, i) => {
    const gold = i === 0 ? open : (open = !open);
    if (!p) return null;
    return gold ? <mark key={i} className="fahq-hy">{p}</mark> : <span key={i}>{p}</span>;
  }));
  return <div className={className}>{lines.map((l, i) => <p key={i} className="fahq-line" style={{ '--i': i }}>{l}</p>)}</div>;
}

// ── Progress ────────────────────────────────────────────────────────────────
const authHeaders = () => {
  const t = getToken();
  return t ? { 'Content-Type': 'application/json', Authorization: `Bearer ${t}` } : null;
};
const readLocal = () => { try { return JSON.parse(localStorage.getItem(LOCAL_KEY) || '{}') || {}; } catch { return {}; } };
const writeLocal = (p) => { try { localStorage.setItem(LOCAL_KEY, JSON.stringify(p)); } catch { /* full or private */ } };

/** The server's merge, mirrored: the first attempt is write-once. */
function mergeState(saved = {}, inc = {}) {
  const out = { ...saved };
  for (const l of ALL_LAYERS) {
    const v = inc[l];
    if (!v) continue;
    const s = out[l] || {};
    out[l] = {
      first: s.first !== undefined ? s.first : v.first,
      last: v.last !== undefined ? v.last : s.last,
      tries: Math.max(s.tries || 0, v.tries || 0),
      ...(l === 'l3' ? { explored: Math.max(s.explored || 0, v.explored || 0) } : {}),
    };
  }
  if (inc.done && !out.completed_at) out.completed_at = new Date().toISOString();
  return out;
}
const isRight = (l, v) => (l === 'l3' ? Boolean(v && v.total && v.right === v.total) : v === true);
/** Layers whose latest attempt was wrong (the Algorithm Lab: any miss). */
const weakLayers = (state) => ALL_LAYERS.filter(l => state?.[l] && state[l].last !== undefined && !isRight(l, state[l].last));

function useProgress() {
  const [progress, setProgress] = useState(() => readLocal());
  const [problem, setProblem] = useState(null);   // null | 'local' | 'missing_table' | 'failed'
  const serverOk = useRef(false);
  useEffect(() => {
    const h = authHeaders();
    if (!h) { setProblem('local'); return undefined; }
    let live = true;
    fetch(`${SERVER_URL}/api/fa-journey/progress`, { headers: h })
      .then(r => r.json())
      .then(d => {
        if (!live) return;
        if (d.reason) { setProblem(d.reason === 'missing_table' ? 'missing_table' : 'failed'); return; }
        serverOk.current = true;
        setProgress(d.progress || {});
      })
      .catch(() => { if (live) setProblem('failed'); });
    return () => { live = false; };
  }, []);

  const save = useCallback((jid, inc) => {
    setProgress(p => {
      const next = { ...p, [jid]: mergeState(p[jid], inc) };
      writeLocal(next);
      return next;
    });
    const h = authHeaders();
    if (!h) return;
    fetch(`${SERVER_URL}/api/fa-journey/progress`, { method: 'POST', headers: h, body: JSON.stringify({ journey_id: jid, state: inc }) })
      .then(r => r.json())
      .then(d => {
        if (d.ok) { serverOk.current = true; setProblem(null); setProgress(p => ({ ...p, [jid]: d.state })); }
        else setProblem(d.reason === 'missing_table' ? 'missing_table' : 'failed');
      })
      .catch(() => setProblem('failed'));
  }, []);
  return { progress, save, problem };
}

// ── Pieces ──────────────────────────────────────────────────────────────────
function RunningHeader({ right, sub }) {
  return (
    <header className="fai-run">
      <span className="fai-run-tab"><b>FA</b><i>SECTION II</i></span>
      <span className="fai-run-band">
        <b>FA QBANK</b>
        <span className="fai-run-sub">▸ {sub || 'CLINICAL JOURNEYS'}</span>
        <span className="fai-run-right">{right}</span>
      </span>
    </header>
  );
}

/** The four-segment indicator: which layer you are on, and how the others went. */
function LayerBar({ j, current, played, state, run }) {
  return (
    <ol className="fj-bar" aria-label="Journey layers">
      {ALL_LAYERS.map(l => {
        const na = l === 'l3' && !j.l3;
        const inBlock = played.includes(l);
        const res = run?.[l];
        let cls = 'fj-seg';
        if (na) cls += ' is-na';
        else if (l === current) cls += ' is-on';
        else if (res) cls += isRight(l, res.result) ? ' is-right' : ' is-wrong';
        else if (!inBlock) cls += ' is-off';
        const saved = state?.[l]?.last;
        return (
          <li key={l} className={cls} aria-current={l === current ? 'step' : undefined}>
            <span className="fj-seg-fill" />
            <span className="fj-seg-name"><span aria-hidden="true">{LAYER[l].icon}</span> {LAYER[l].n}. {LAYER[l].name}</span>
            <small>
              {na ? 'not needed here'
                : res ? (l === 'l3' ? `${res.result.right}/${res.result.total}` : isRight(l, res.result) ? 'correct' : 'missed')
                  : l === current ? LAYER[l].verb
                    : !inBlock ? (saved !== undefined ? (isRight(l, saved) ? 'done before ✓' : 'missed before') : 'not in this block')
                      : 'locked'}
            </small>
          </li>
        );
      })}
    </ol>
  );
}

/** A multiple-choice layer (Knowledge, Clinical Instinct, Examiner Mode). */
function McqLayer({ kind, L, onDone, last, retry }) {
  const [picked, setPicked] = useState(null);
  const noteRef = useRef(null);
  const answered = picked !== null;
  const right = answered && picked === L.correct;
  const answer = useCallback((i) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === L.correct) sfx.correct(); else sfx.wrong();
  }, [picked, L.correct]);
  useEffect(() => {
    function key(e) {
      if (e.target.closest?.('input, textarea, select')) return;
      if (!answered && /^[1-5]$/.test(e.key) && Number(e.key) <= L.options.length) answer(Number(e.key) - 1);
    }
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [answered, answer, L.options.length]);
  useEffect(() => {
    if (answered) setTimeout(() => noteRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 250);
  }, [answered]);

  return (
    <div className="fj-layer">
      {retry && <p className="fj-retry">Revisiting this layer. It updates your latest result; your first attempt is kept.</p>}
      <p className="fahq-stem">{L.stem}</p>
      <div className="fai-table" role="group" aria-label="Options">
        <div className="fai-th"><span>OPTION</span><span>ANSWER</span></div>
        {L.options.map((o, i) => {
          let cls = '';
          if (answered) cls = i === L.correct ? ' is-right' : i === picked ? ' is-wrong' : ' is-dim';
          return (
            <button key={o} type="button" className={`fai-row${cls}`} style={{ '--i': i }} disabled={answered} onClick={() => answer(i)}>
              <span className="fai-row-key">{LETTERS[i]}<small>{i + 1}</small></span>
              <span className="fai-row-text"><span className="fai-ink">{o}</span></span>
              {answered && i === L.correct && <span className="fai-mark fai-mark--tick" aria-label="correct">✓</span>}
              {answered && i === picked && i !== L.correct && <span className="fai-mark fai-mark--cross" aria-label="your answer">✗</span>}
            </button>
          );
        })}
      </div>
      {answered && (
        <aside ref={noteRef} className={`fai-note${right ? ' is-right' : ' is-wrong'}`}>
          <span className="fai-note-head">{right ? 'Correct' : 'Not quite'} — {L.options[L.correct]}</span>
          {kind === 'l1' && (
            <>
              <Explanation text={L.explanation} />
              {L.page && <span className="fahq-review">Review: {L.book || 'First Aid'} p. {L.page}</span>}
            </>
          )}
          {kind === 'l2' && (
            <dl className="fj-why">
              <dt>What the finding means</dt><dd>{L.means}</dd>
              <dt>Why it matters</dt><dd>{L.matters}</dd>
              <dt>How it changes your thinking</dt><dd>{L.shift}</dd>
              <dt className="fj-rule">Rule to carry</dt><dd className="fj-rule">{L.rule}</dd>
            </dl>
          )}
          {kind === 'l4' && (
            <dl className="fj-why">
              <dt>Decisive clues</dt>
              <dd><ul className="fj-clues">{L.clues.map(c => <li key={c}>{c}</li>)}</ul></dd>
              <dt>Reasoning</dt><dd>{L.reasoning}</dd>
              <dt>Closest alternative: {L.closest.option}</dt><dd>{L.closest.why}</dd>
              <dt>When the other answers would be right</dt>
              <dd><ul className="fj-others">{L.others.map(o => <li key={o.option}><b>{o.option}.</b> {o.when}</li>)}</ul></dd>
              <dt className="fj-rule">Exam rule</dt><dd className="fj-rule">{L.rule}</dd>
            </dl>
          )}
          <button type="button" className="fai-next" onClick={() => onDone(right)} autoFocus>
            {last ? 'See the journey report' : 'Continue journey'} <span aria-hidden="true">▸</span>
          </button>
        </aside>
      )}
    </div>
  );
}

const keyOf = (lab, vals) => lab.variables.map(v => `${v.id}=${vals[v.id]}`).join('|');
const ruleOf = (lab, vals) => lab.rules[lab.table[keyOf(lab, vals)]] || null;
const labelOf = (lab, id, v) => lab.variables.find(x => x.id === id).options.find(o => o.v === v)?.label || v;
const choiceLabel = (lab, id) => lab.choices.find(c => c.id === id)?.label || id;

/**
 * Algorithm Lab: one case, switchable variables. Each change hides the
 * previous answer until the student predicts again; the reveal names what
 * changed and why the decision moved or held. Scored once per scenario.
 */
function AlgorithmLab({ lab, onDone, last, retry }) {
  const base = useMemo(() => Object.fromEntries(lab.variables.map(v => [v.id, v.base])), [lab]);
  const [vals, setVals] = useState(base);
  const [revealed, setRevealed] = useState(null);       // { vals, rule, pick }
  const [prev, setPrev] = useState(null);                // the scenario revealed before this one
  const [seen, setSeen] = useState({});                  // comboKey -> { pick, right|null }
  const noteRef = useRef(null);

  const rule = ruleOf(lab, vals);
  const key = keyOf(lab, vals);
  const showing = revealed && keyOf(lab, revealed.vals) === key;
  const scored = Object.values(seen).filter(s => s.right !== null);
  const right = scored.filter(s => s.right).length;
  const playable = Object.values(lab.table).filter(i => lab.rules[i] && lab.rules[i].invalid === undefined).length;
  const need = Math.min(2, playable);
  const canFinish = Object.keys(seen).length >= need && scored.length >= 1;

  function change(id, v) {
    if (vals[id] === v) return;
    sfx.select();
    if (showing) setPrev(revealed);
    setVals(x => ({ ...x, [id]: v }));
  }
  function predict(choiceId) {
    if (!rule || rule.invalid !== undefined || showing) return;
    const r = rule.answer !== undefined ? choiceId === rule.answer : null;
    if (r === true) sfx.correct(); else if (r === false) sfx.wrong(); else sfx.select();
    if (!seen[key]) setSeen(s => ({ ...s, [key]: { pick: choiceId, right: r } }));
    setRevealed({ vals, rule, pick: choiceId, first: !seen[key] });
    setTimeout(() => noteRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 200);
  }

  const changed = showing && prev ? lab.variables.filter(v => prev.vals[v.id] !== vals[v.id]) : [];
  // Highlight what differs from the last revealed scenario, before and after the new prediction.
  const diffBase = showing ? prev : revealed;
  const moved = diffBase ? lab.variables.filter(v => diffBase.vals[v.id] !== vals[v.id]) : [];
  const prevAns = prev?.rule?.answer;
  const nowAns = rule?.answer;

  return (
    <div className="fj-layer fj-lab">
      {retry && <p className="fj-retry">Revisiting the lab. Your first-pass score is kept; this run updates your latest.</p>}
      <div className="fj-case">
        <span className="fj-case-tag">CASE</span>
        <p>{lab.case}</p>
        <dl className="fj-case-now">
          {lab.variables.map(v => (
            <div key={v.id} className={moved.some(c => c.id === v.id) ? 'is-changed' : ''}>
              <dt>{v.label}</dt><dd>{labelOf(lab, v.id, vals[v.id])}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="fj-vars">
        {lab.variables.map(v => (
          <fieldset key={v.id} className="fj-var">
            <legend>{v.label}</legend>
            <div className="fj-seg-ctl" role="radiogroup" aria-label={v.label}>
              {v.options.map(o => {
                const would = ruleOf(lab, { ...vals, [v.id]: o.v });
                const bad = would && would.invalid !== undefined;
                return (
                  <button key={o.v} type="button" role="radio" aria-checked={vals[v.id] === o.v}
                    className={`fj-opt${vals[v.id] === o.v ? ' is-on' : ''}${bad ? ' is-bad' : ''}`}
                    title={bad ? 'Not a consistent combination: select it to see why' : undefined}
                    onClick={() => change(v.id, o.v)}>
                    {o.label}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>

      {rule && rule.invalid !== undefined ? (
        <div className="fj-invalid" role="status">
          <b>Not a combination you would meet.</b> {rule.invalid}
        </div>
      ) : (
        <div className="fj-predict">
          <p className="fj-ask"><span>{showing ? 'Your prediction' : 'Predict'}:</span> {lab.ask}</p>
          <div className="fj-choices" role="group" aria-label="Predictions">
            {lab.choices.map(c => {
              let cls = 'fj-choice';
              if (showing) {
                if (rule.answer === c.id) cls += ' is-right';
                else if (revealed.pick === c.id) cls += rule.answer !== undefined ? ' is-wrong' : ' is-picked';
                else cls += ' is-dim';
              }
              return <button key={c.id} type="button" className={cls} disabled={showing} onClick={() => predict(c.id)}>{c.label}</button>;
            })}
          </div>
        </div>
      )}

      {showing && (
        <aside ref={noteRef} className={`fai-note fj-reveal${rule.answer === undefined ? ' is-amb' : revealed.pick === rule.answer ? ' is-right' : ' is-wrong'}`}>
          {rule.answer !== undefined ? (
            <span className="fai-note-head">{revealed.pick === rule.answer ? 'Correct' : 'Not quite'} — {choiceLabel(lab, rule.answer)}</span>
          ) : (
            <span className="fai-note-head">No single right answer — {rule.ambiguous}</span>
          )}
          {changed.length > 0 && (
            <div className="fj-diff">
              <span className="fj-diff-head">You changed</span>
              {changed.map(v => (
                <span key={v.id} className="fj-diff-row">
                  <b>{v.label}:</b> {labelOf(lab, v.id, prev.vals[v.id])} <span aria-hidden="true">→</span> {labelOf(lab, v.id, vals[v.id])}
                </span>
              ))}
              <span className={`fj-diff-verdict${prevAns === nowAns ? ' is-same' : ''}`}>
                {nowAns === undefined
                  ? 'The decision is no longer clear-cut. Read why below.'
                  : prevAns === undefined
                    ? `The decision is clear again: ${choiceLabel(lab, nowAns).toLowerCase()}.`
                  : prevAns === nowAns
                    ? `The decision did not change: still ${choiceLabel(lab, nowAns).toLowerCase()}.`
                    : `The decision changed: ${choiceLabel(lab, prevAns)} → ${choiceLabel(lab, nowAns)}.`}
              </span>
            </div>
          )}
          <Explanation text={rule.why} />
          {!revealed.first && <p className="fj-note-small">You had already predicted this scenario, so it is not scored again.</p>}
          <p className="fj-hint">Change any variable above to test another scenario. The answer stays hidden until you predict again.</p>
        </aside>
      )}

      <div className="fj-lab-foot">
        <span className="fj-lab-tally">
          Scenarios explored <b>{Object.keys(seen).length}/{playable}</b>
          {scored.length > 0 && <> · Correct predictions <b>{right}/{scored.length}</b></>}
        </span>
        <button type="button" className="fai-start fj-lab-done" disabled={!canFinish}
          onClick={() => onDone({ right, total: scored.length, explored: Object.keys(seen).length })}>
          {canFinish ? (last ? 'See the journey report' : 'Continue journey') : `Try at least ${need} scenarios`} <span aria-hidden="true">▸</span>
        </button>
      </div>
    </div>
  );
}

/** The compact report after a journey: per-layer first attempt and latest, revisit, rating. */
function Report({ j, played, state, run, onRevisit, onNext, lastInBlock, rating }) {
  const fmt = (l, v) => (v === undefined ? '—' : l === 'l3' ? `${v.right}/${v.total}` : v ? '✓' : '✗');
  return (
    <div className="fj-report">
      <span className="fai-kicker">JOURNEY REPORT</span>
      <h2 className="fj-report-title">{j.concept}</h2>
      <table className="fj-report-table">
        <thead><tr><th>Layer</th><th>First attempt</th><th>Latest</th><th /></tr></thead>
        <tbody>
          {ALL_LAYERS.map(l => {
            if (l === 'l3' && !j.l3) {
              return <tr key={l} className="is-na"><td>{LAYER[l].icon} {LAYER[l].name}</td><td colSpan={3}>Not needed for this concept</td></tr>;
            }
            const s = state?.[l] || {};
            const latestWrong = s.last !== undefined && !isRight(l, s.last);
            return (
              <tr key={l}>
                <td>{LAYER[l].icon} {LAYER[l].name}{run?.[l] ? '' : played.includes(l) ? '' : <small> (not in this block)</small>}</td>
                <td className={s.first !== undefined ? (isRight(l, s.first) ? 'ok' : 'bad') : ''}>{fmt(l, s.first)}</td>
                <td className={s.last !== undefined ? (isRight(l, s.last) ? 'ok' : 'bad') : ''}>{fmt(l, s.last)}{s.tries > 1 ? <small> · {s.tries} tries</small> : null}</td>
                <td>{latestWrong && <button type="button" className="fj-revisit" onClick={() => onRevisit(l)}>Revisit</button>}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <QuestionNotes bank="fa_journey" id={j.id} />
      <FARatingBar questionId={j.id} current={rating.ratings[j.id]} onRate={rating.rate}
        problem={rating.problem} signedIn={rating.signedIn} mode={rating.mode} />
      <details className="fj-sources">
        <summary>Sources and review status</summary>
        <ul>{j.refs.map(r => <li key={r.src}>{r.src}{r.page ? `, p. ${r.page}` : ''}</li>)}</ul>
        <p>Written in original wording and checked by script against these sources on {j.review?.checked || '—'}.
          {j.review?.status === 'draft' ? ' Not yet reviewed by a clinician. Flag anything that looks wrong.' : ''}</p>
      </details>
      <button type="button" className="fai-start" onClick={onNext} autoFocus>
        {lastInBlock ? 'Finish the block' : 'Next clinical journey'} <span aria-hidden="true">▸</span>
      </button>
    </div>
  );
}

function Summary({ results, onAgain, onExit }) {
  const by = Object.fromEntries(ALL_LAYERS.map(l => [l, { right: 0, total: 0 }]));
  for (const r of results) {
    for (const l of ALL_LAYERS) {
      const v = r.run[l]?.result;
      if (v === undefined) continue;
      if (l === 'l3') { by.l3.right += v.right; by.l3.total += v.total; } else { by[l].total += 1; if (v) by[l].right += 1; }
    }
  }
  const label = { l1: 'Knowledge accuracy', l2: 'Clinical interpretation', l3: 'Decisions across variations', l4: 'Exam application' };
  return (
    <div className="fai-page fai-notes">
      <div className="fai-sectionbar">▸ BLOCK REPORT</div>
      <div className="fai-notes-grid">
        <div className="fai-notes-score">
          <span className="fai-kicker">YOUR BLOCK</span>
          <b className="fai-big">{results.length}</b>
          <span className="fai-notes-line">{results.length === 1 ? 'journey' : 'journeys'} completed</span>
          <div className="fahq-sections">
            {ALL_LAYERS.filter(l => by[l].total).map(l => (
              <span key={l}><i>{LAYER[l].n}. {label[l]}</i><b>{by[l].right}/{by[l].total}</b>
                <em style={{ width: `${(by[l].right / by[l].total) * 100}%` }} /></span>
            ))}
          </div>
          <div className="fai-notes-actions">
            <button type="button" className="fai-start" onClick={onAgain}>Another block <span aria-hidden="true">▸</span></button>
            <button type="button" className="fai-back" onClick={onExit}>← First Aid Journey</button>
          </div>
        </div>
        <div className="fai-ruled">
          <span className="fai-ruled-head">Journeys in this block</span>
          {results.map((r, i) => (
            <div key={r.j.id} className="fai-ruled-row fj-sum-row" style={{ '--i': i }}>
              <span className="fj-sum-dots">
                {ALL_LAYERS.map(l => {
                  const v = r.run[l]?.result;
                  return <i key={l} className={v === undefined ? '' : isRight(l, v) ? 'ok' : 'bad'} title={LAYER[l].name} />;
                })}
              </span>
              <span><b>{r.j.concept}</b><small>{r.j.title}</small></span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Opener ──────────────────────────────────────────────────────────────────
function Opener({ catalog, error, mode, setMode, systems, setSystems, count, setCount, pool, onStart, onOne, onExit, progress, problem }) {
  const sys = catalog?.systems || [];
  const toggle = (id) => { sfx.select(); setSystems(s => (s.includes(id) ? s.filter(x => x !== id) : [...s, id])); };
  const done = (jid) => Boolean(progress[jid]?.completed_at);
  return (
    <div className="fai-opener">
      <div className="fai-opener-main">
        <button type="button" className="fai-back" onClick={onExit}>← First Aid Journey</button>
        <p className="fai-kicker">STEP 2 CK · CLINICAL JOURNEYS</p>
        <div className="fai-kicker-rule" />
        <h1 className="fai-title">FA Qbank</h1>
        <StudyExport modes="fa_journey" />
        <blockquote className="fai-quote">
          “Know the fact. Understand the finding. Change the circumstances. Apply it cold.”
          <cite>—every question, as a journey</cite>
        </blockquote>
        <ol className="fj-ladder">
          {ALL_LAYERS.map(l => <li key={l}><span aria-hidden="true">{LAYER[l].icon}</span><b>{LAYER[l].name}</b><small>{LAYER[l].verb}</small></li>)}
        </ol>
        <p className="fai-lede">
          Each concept is a journey of three or four layers: the First Aid fact, what the finding really means,
          an Algorithm Lab where you switch the variables and predict how the decision changes, and an
          unfamiliar exam vignette. Finish one concept before moving to the next.
        </p>

        <div className="fai-setup">
          <span className="fai-setup-label">BLOCK SETTING</span>
          <div className="fj-modes" role="radiogroup" aria-label="Block setting">
            {MODES.map(m => (
              <button key={m.id} type="button" role="radio" aria-checked={mode === m.id}
                className={`fj-mode${mode === m.id ? ' is-on' : ''}`} onClick={() => { sfx.select(); setMode(m.id); }}>
                <span aria-hidden="true">{m.icon}</span><b>{m.name}</b><small>{m.sub}</small>
              </button>
            ))}
          </div>
        </div>
        <div className="fai-setup">
          <span className="fai-setup-label">SYSTEMS <small className="fahq-hint">(none picked = all)</small></span>
          <div className="fai-counts" role="group" aria-label="Systems">
            {sys.map(s => (
              <button key={s.id} type="button" className={`fai-count fahq-sec${systems.includes(s.id) ? ' is-on' : ''}`}
                aria-pressed={systems.includes(s.id)} onClick={() => toggle(s.id)}>
                {s.icon} {s.name} <small>{s.count}</small>
              </button>
            ))}
          </div>
        </div>
        <div className="fai-setup">
          <span className="fai-setup-label">JOURNEYS PER BLOCK</span>
          <div className="fai-counts" role="group" aria-label="Journeys per block">
            {COUNTS.map(n => (
              <button key={n} type="button" className={`fai-count${count === n ? ' is-on' : ''}`} aria-pressed={count === n}
                onClick={() => { sfx.select(); setCount(n); }}>{n || 'All'}</button>
            ))}
          </div>
        </div>
        {problem === 'local' && <p className="fahq-hint fahq-rate-note">Signed out: progress is kept in this browser only. Sign in to keep it with your account.</p>}
        {problem === 'missing_table' && <p className="fahq-hint fahq-rate-note">Progress is saving in this browser only for now (the fa_journey_progress table is not set up yet).</p>}
        {error && <p className="fai-error">{error}</p>}
        <button type="button" className="fai-start" disabled={!pool.length} onClick={onStart}>
          {pool.length ? `Start — ${count && count < pool.length ? count : pool.length} ${pool.length === 1 ? 'journey' : 'journeys'}`
            : !catalog ? 'Loading…' : mode === 'weak' ? 'Nothing to review yet: no missed layers or weak ratings' : 'No journeys here yet'}
          <span aria-hidden="true">▸</span>
        </button>
        <SfxToggle className="fai-sfx" />
      </div>

      <nav className="fai-toc fj-toc" aria-label="Curriculum">
        {sys.map(s => {
          const inv = catalog.inventory?.[s.id];
          const js = catalog.journeys.filter(j => j.system === s.id);
          const sections = inv?.sections || [...new Set(js.map(j => j.section))].map(id => ({ id, journeys: js.filter(j => j.section === id).map(j => j.id), todo: [] }));
          return (
            <div key={s.id} className="fj-toc-sys">
              <span className="fj-toc-head">{s.icon} {s.name}</span>
              {sections.map(sec => (
                <div key={sec.id} className="fj-toc-sec">
                  <span className="fj-toc-secname">{sec.id}</span>
                  {sec.journeys.map(jid => {
                    const j = js.find(x => x.id === jid);
                    if (!j) return null;
                    return (
                      <button key={jid} type="button" className={`fai-toc-row fj-toc-j${done(jid) ? ' is-done' : ''}`} onClick={() => onOne(jid)}
                        title="Play this journey now">
                        <span>{done(jid) ? '✓' : '▸'} {j.concept}</span><b>{j.layers}L</b>
                      </button>
                    );
                  })}
                  {(sec.todo || []).map(t => <span key={t} className="fj-toc-todo">○ {t}</span>)}
                </div>
              ))}
            </div>
          );
        })}
      </nav>
    </div>
  );
}

// ── Page ────────────────────────────────────────────────────────────────────
function shuffle(a) { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const k = Math.floor(Math.random() * (i + 1)); [r[i], r[k]] = [r[k], r[i]]; } return r; }

export default function FAJourney({ onExit }) {
  const exit = onExit || (() => { window.location.href = '/?story=fa'; });
  const [catalog, setCatalog] = useState(null);
  const [error, setError] = useState('');
  const [mode, setMode] = useState('full');
  const [systems, setSystems] = useState([]);
  const [count, setCount] = useState(5);
  const [phase, setPhase] = useState('opener');     // opener | run | summary
  const [queue, setQueue] = useState([]);           // [{ j, layers }]
  const [qi, setQi] = useState(0);
  const [li, setLi] = useState(0);                  // index into queue[qi].layers; past the end = report
  const [revisit, setRevisit] = useState(null);     // a layer being revisited from the report
  const [runs, setRuns] = useState({});             // jid -> { layer: { result, firstEver } }
  const [layerKey, setLayerKey] = useState(0);
  const { progress, save, problem } = useProgress();
  const mine = useMyFaRatings('fa_journey', phase === 'opener');
  const study = useStudySession({ mode: 'fa_journey', active: phase === 'run' });
  useStudyActivity(phase === 'run' ? 'FA Clinical Journeys' : null, null, 'fa_journey');
  useEffect(() => { if (phase === 'summary') study.flush(); }, [phase]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    fetch(`${SERVER_URL}/api/fa-journey/catalog`)
      .then(r => r.json())
      .then(setCatalog)
      .catch(() => setError('Could not reach the library. Check your connection and try again.'));
  }, []);

  // Which journeys (and which of their layers) the chosen setting would play.
  const plan = useMemo(() => {
    if (!catalog) return [];
    const js = catalog.journeys.filter(j => !systems.length || systems.includes(j.system));
    const has = (j, l) => l !== 'l3' || j.layers === 4;
    if (mode !== 'weak') {
      const want = MODES.find(m => m.id === mode).layers;
      return js.map(j => ({ id: j.id, layers: want.filter(l => has(j, l)) })).filter(x => x.layers.length);
    }
    return js.map(j => {
      const missed = weakLayers(progress[j.id]).filter(l => has(j, l));
      if (missed.length) return { id: j.id, layers: missed };
      if (WEAK_RATINGS.includes(mine.ratings[j.id])) return { id: j.id, layers: ALL_LAYERS.filter(l => has(j, l)) };
      return null;
    }).filter(Boolean);
  }, [catalog, systems, mode, progress, mine.ratings]);

  async function begin(items) {
    setError('');
    try {
      const r = await fetch(`${SERVER_URL}/api/fa-journey/run`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ids: items.map(x => x.id) }),
      });
      const d = await r.json();
      const byId = Object.fromEntries((d.journeys || []).map(j => [j.id, j]));
      const q = items.filter(x => byId[x.id]).map(x => ({ j: byId[x.id], layers: x.layers }));
      if (!q.length) throw new Error('No journeys came back.');
      study.flush(); study.touch();
      setQueue(q); setQi(0); setLi(0); setRevisit(null); setRuns({}); setLayerKey(k => k + 1);
      setPhase('run');
      window.scrollTo(0, 0);
    } catch (e) { setError(e.message); }
  }
  const start = () => {
    // Unfinished journeys first (in book order), then the rest shuffled.
    const fresh = plan.filter(p => !progress[p.id]?.completed_at);
    const rest = shuffle(plan.filter(p => progress[p.id]?.completed_at));
    const ordered = mode === 'weak' ? shuffle(plan) : [...fresh, ...rest];
    begin(count ? ordered.slice(0, count) : ordered);
  };
  const startOne = (jid) => {
    const j = catalog.journeys.find(x => x.id === jid);
    begin([{ id: jid, layers: ALL_LAYERS.filter(l => l !== 'l3' || j.layers === 4) }]);
  };

  const cur = queue[qi];
  const layer = revisit || cur?.layers[li];
  const inReport = cur && !revisit && li >= cur.layers.length;

  function finishLayer(l, outcome) {
    const jid = cur.j.id;
    const saved = progress[jid]?.[l];
    const firstEver = !saved || saved.first === undefined;
    const entry = l === 'l3'
      ? { first: firstEver ? { right: outcome.right, total: outcome.total } : undefined, last: { right: outcome.right, total: outcome.total }, tries: (saved?.tries || 0) + 1, explored: outcome.explored }
      : { first: firstEver ? outcome : undefined, last: outcome, tries: (saved?.tries || 0) + 1 };
    const finishing = !revisit && li + 1 >= cur.layers.length;
    // A Full Journey run (all layers) completes the journey.
    const done = finishing && ALL_LAYERS.filter(x => x !== 'l3' || cur.j.l3).every(x => cur.layers.includes(x));
    save(jid, { [l]: entry, ...(done ? { done: true } : {}) });
    setRuns(r => ({ ...r, [jid]: { ...(r[jid] || {}), [l]: { result: l === 'l3' ? { right: outcome.right, total: outcome.total } : outcome, firstEver } } }));
    if (!revisit) study.count(isRight(l, outcome), l === 'l3' ? [cur.j.l3.case, cur.j.l3.ask] : cur.j[l].stem);
    study.touch();
    sfx.next();
    if (revisit) setRevisit(null); else setLi(i => i + 1);
    setLayerKey(k => k + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function nextJourney() {
    study.touch();
    if (qi + 1 >= queue.length) { sfx.fanfare(); setPhase('summary'); window.scrollTo(0, 0); return; }
    setQi(i => i + 1); setLi(0); setLayerKey(k => k + 1);
    window.scrollTo(0, 0);
  }

  const rating = useFaRatings('fa_journey', phase === 'opener' ? null : queue.map(x => x.j.id));
  const summaryResults = queue.filter(x => runs[x.j.id]).map(x => ({ j: x.j, run: runs[x.j.id] }));
  const lastLayer = cur && !revisit && li === cur.layers.length - 1;

  return (
    <div className="fai fahq fj">
      <RunningHeader sub={phase === 'run' && cur ? cur.j.section.toUpperCase() : null}
        right={phase === 'run' ? <button type="button" className="fai-run-quit" onClick={() => setPhase('summary')}>Close book</button> : null} />
      <main className="fai-sheet">
        {phase === 'opener' && (
          <Opener catalog={catalog} error={error} mode={mode} setMode={setMode} systems={systems} setSystems={setSystems}
            count={count} setCount={setCount} pool={plan} onStart={start} onOne={startOne} onExit={exit}
            progress={progress} problem={problem} />
        )}
        {phase === 'run' && cur && (
          <div className="fai-page fj-page">
            <div className="fai-sectionbar">▸ JOURNEY {qi + 1} OF {queue.length} — {cur.j.concept.toUpperCase()}</div>
            <div className="fj-wrap">
              <LayerBar j={cur.j} current={inReport ? null : layer} played={cur.layers} state={progress[cur.j.id]} run={runs[cur.j.id]} />
              {!inReport && (
                <h2 className="fj-layer-title">
                  <span className="fj-layer-n">{LAYER[layer].n}</span> {LAYER[layer].name}
                  <small>{cur.j.title}</small>
                </h2>
              )}
              {!inReport && layer !== 'l3' && (
                <McqLayer key={`${cur.j.id}-${layer}-${layerKey}`} kind={layer} L={cur.j[layer]} last={lastLayer || Boolean(revisit)} retry={Boolean(revisit)}
                  onDone={(r) => finishLayer(layer, r)} />
              )}
              {!inReport && layer === 'l3' && (
                <AlgorithmLab key={`${cur.j.id}-l3-${layerKey}`} lab={cur.j.l3} last={lastLayer || Boolean(revisit)} retry={Boolean(revisit)}
                  onDone={(o) => finishLayer('l3', o)} />
              )}
              {inReport && (
                <Report j={cur.j} played={cur.layers} state={progress[cur.j.id]} run={runs[cur.j.id]}
                  onRevisit={(l) => { sfx.select(); setRevisit(l); setLayerKey(k => k + 1); window.scrollTo(0, 0); }}
                  onNext={nextJourney} lastInBlock={qi + 1 >= queue.length} rating={rating} />
              )}
            </div>
          </div>
        )}
        {phase === 'summary' && <Summary results={summaryResults} onAgain={() => setPhase('opener')} onExit={exit} />}
      </main>
    </div>
  );
}
