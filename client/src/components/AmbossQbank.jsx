import StudyExport from './StudyExport';
import { conciseStem } from '../utils/ambossConcise.mjs';
import ExplanationHighlightToolbar from './ExplanationHighlightToolbar';
import { completionPercent, createAnswerQueue } from '../utils/bankProgress.mjs';
import { useBankRefresh } from '../useBankRefresh';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { authFetch, getToken } from '../auth';
import { reviewPlan } from '../utils/ambossClues.mjs';
import { buildStemModel, renderStem, renderTokenText } from '../utils/renderStem';
import { sfx } from '../minigameSfx';
import { useStudySession } from '../studySession';
import { useStudyActivity } from '../studyPresence';
import SfxToggle from './SfxToggle';
import { FA_RATING_GROUPS as RATING_GROUPS, FA_RATINGS as RATINGS, FA_UNRATED as UNRATED } from './FARatings';
import { dailyProgress, dayStart, finishPlan, mixSystems, sessionQuestions } from '../utils/ambossPlan.mjs';
import { concisePoints, decisionPoint, explanationLines } from '../utils/ambossExplanation.mjs';
import './AmbossQbank.css';

/**
 * Amboss Quest → Qbank (/amboss-qbank). Worked like a real qbank, block by
 * block, in tutor mode:
 *
 *   PICK     one or more systems (mixed in one session), optionally narrowed
 *            to blocks ("Blocks on"), filtered by the student's own recall
 *            rating (or All), in order or shuffled. The hero tracks progress
 *            through the available bank.
 *   SESSION  one vignette at a time with its figures. 💡 Hint opens AMBOSS's
 *            hint without giving the answer away. Strike out a choice with
 *            right-click (or its ✕), pick one, Submit. Then every choice opens
 *            its own explanation, figures included; the correct one and the
 *            one picked open by themselves.
 *   REVIEW   score, every question with its result; jump back into any of
 *            them, or run just the ones missed.
 *
 * Content: /api/amboss-qbank/* (Supabase tables amboss_qbank + _answers,
 * amboss-qbank-migration.sql), imported by an admin from a local pack.
 */

const LETTERS = 'ABCDEFGHIJ';
const RATING_FILTERS = [...RATINGS, UNRATED];
const ratingOf = (key) => RATINGS.find(r => r.key === key);
const THEMES = ['Forest', 'Midnight', 'Sky', 'Lavender', 'Mint', 'Sand'];
const FULL_PREF_KEY = 'mv_aqb_prefs_v2';
const SYSTEM_ICON = { pulmonology: '🫁', cardiology: '❤️', nephrology: '🫘', gastroenterology: '🍽️', neurology: '🧠', endocrinology: '🦋', reproductive: '🤰', haematology_oncology: '🩸', musculoskeletal: '🦴', psychiatry: '🧩', immunology: '🛡️', microbiology: '🦠', biochemistry: '🧬', pharmacology: '💊', pathology: '🔬' };

function loadPrefs(key) {
  try { return JSON.parse(localStorage.getItem(key)) || {}; } catch { return {}; }
}

// Only the visible phase of the current question consumes time. Keep the
// millisecond balance across navigation and pauses, independent of tick delays.
function Countdown({ balances, id, duration, onExpire }) {
  const [seconds, setSeconds] = useState(() => Math.ceil((balances.get(id) ?? duration * 1000) / 1000));
  useEffect(() => {
    const end = performance.now() + (balances.get(id) ?? duration * 1000);
    const remaining = () => Math.max(0, end - performance.now());
    const timer = setInterval(() => {
      const left = remaining();
      setSeconds(Math.ceil(left / 1000));
      if (!left) { clearInterval(timer); onExpire?.(); }
    }, 200);
    return () => {
      balances.set(id, remaining());
      clearInterval(timer);
    };
  }, [balances, id, duration, onExpire]);
  return <strong role="timer" className={seconds <= 10 ? 'aqb-low' : ''}>
    {onExpire ? '' : 'Review · '}{seconds ? seconds + 's' : onExpire ? 'Time’s up' : 'Done'}
  </strong>;
}

function FigureViewer({ src, onClose, onPause }) {
  const dialog = useRef(null);
  const frame = useRef(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = dialog.current;
    el.showModal();
    return () => el.close();
  }, []);
  useEffect(() => {
    const el = frame.current;
    el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
    el.scrollTop = (el.scrollHeight - el.clientHeight) / 2;
  }, [scale]);
  return <dialog className="aqb-lightbox" ref={dialog} aria-label="Figure" onCancel={onClose}>
    <div className="aqb-view-tools">
      <button type="button" onClick={onPause}>Pause</button>
      <button type="button" aria-label="Zoom out" disabled={scale === 1} onClick={() => setScale(scale - 1)}>−</button>
      <button type="button" onClick={() => setScale(1)}>Fit</button>
      <button type="button" aria-label="Zoom in" disabled={scale === 4} onClick={() => setScale(scale + 1)}>+</button>
      <button type="button" onClick={onClose}>Close</button>
    </div>
    <div ref={frame} className="aqb-image-frame">
      <img src={src} alt="Figure, enlarged" style={{width: scale * 100 + '%', height: scale * 100 + '%'}}
        onClick={() => setScale(scale === 1 ? 2 : 1)} />
    </div>
  </dialog>;
}

function StudyStem({ q, submitted, marks, onChange }) {
  const stem = useRef(null);
  function removeRange(start, end) {
    onChange(marks.flatMap(mark => {
      if (mark.end <= start || mark.start >= end) return [mark];
      const rest = [];
      if (mark.start < start) rest.push({ ...mark, end: start });
      if (mark.end > end) rest.push({ ...mark, start: end });
      return rest;
    }));
  }
  return <>
    {submitted ? <ReviewedStem q={q} marks={marks} stemRef={stem} /> :
      <div ref={stem} className="aqb-stem stem-text">{renderStem(q.stem, { highlights: marks })}</div>}
    <ExplanationHighlightToolbar key={submitted ? 'review' : 'answer'} containerRef={stem}
      closeToSelection highlights={marks} onRemoveRange={removeRange}
      onCreate={({ start, end, color }) => onChange([...marks, { start, end, color }])} />
  </>;
}

function Figure({ src, onZoom, alt }) {
  return (
    <button type="button" className="aqb-fig" onClick={() => onZoom(src)} title="Enlarge">
      <img src={src} alt={alt} loading="lazy" />
      <span className="aqb-fig-zoom" aria-hidden="true">⤢</span>
    </button>
  );
}

// ── Block picker ────────────────────────────────────────────────────────────
// The selection is a list of "system:block" keys, so one session can mix any
// blocks of any systems. With blocks off (the default) a system is picked
// whole and only its question count shows; "Blocks on" opens each picked
// system's blocks to fine-tune it.
const selKey = (sys, block) => `${sys}:${block}`;
const fmt = (n) => n.toLocaleString('en-US');

function CountField({ label, value, onChange, placeholder }) {
  return <label className="aqb-count">
    {label}
    <input type="text" inputMode="numeric" maxLength={7} placeholder={placeholder}
      value={value} onChange={e => {
        const next = e.target.value;
        if (/^\d*$/.test(next)) onChange(next.replace(/^0+/, ''));
      }} />
  </label>;
}

function Today({ progress, compact = false }) {
  const { count, target, left } = progress;
  const percent = completionPercent(count, target);
  return <div className={'aqb-today' + (compact ? ' aqb-today--mini' : '')} role="status">
    <div><strong>Today · {fmt(count)}{target > 0 && ' / ' + fmt(target)}</strong>
      {target > 0 && <b>{percent}%</b>}
    </div>
    {target > 0 && <span className="aqb-bar" aria-hidden="true">
      <i className="aqb-bar-right" style={{ width: percent + '%' }} />
    </span>}
    {!compact && <small>
      {target > 0 && (left ? fmt(left) + ' to go. ' : 'Goal reached! ')}
      Each question counts once per day across Qbank and Concise. Resets at local midnight.
    </small>}
  </div>;
}

function useToday() {
  const [start, setStart] = useState(dayStart);
  useEffect(() => {
    let timer;
    function check() {
      clearTimeout(timer);
      setStart(dayStart());
      const next = new Date();
      next.setHours(24, 0, 0, 0);
      timer = setTimeout(check, Math.max(1, next.getTime() - Date.now()));
    }
    check();
    document.addEventListener('visibilitychange', check);
    return () => { clearTimeout(timer); document.removeEventListener('visibilitychange', check); };
  }, []);
  return start;
}

function Picker({ progress, quick, strict, setStrict, daily, setDaily, limit, setLimit, catalog, error, setup, sel, setSel, showBlocks, setShowBlocks, rateSel, setRateSel, order, setOrder, onStart, starting, startError }) {
  const systems = catalog || [];
  const all = systems.flatMap(s => s.blocks.map(b => ({ ...b, sys: s.id })));
  const chosen = all.filter(b => sel.includes(selKey(b.sys, b.block)));
  const ratingCount = (key) => chosen.reduce((n, b) => n + ((b.ratings || {})[key] || 0), 0);
  const chosenTotal = chosen.reduce((n, b) => n + b.total, 0);
  const pool = rateSel.length ? rateSel.reduce((n, k) => n + ratingCount(k), 0) : chosenTotal;

  // Whole-bank progress, measured against the full AMBOSS bank.
  const bankTotal = all.reduce((n, b) => n + b.total, 0);
  const done = all.reduce((n, b) => n + b.answered, 0);
  const plan = finishPlan(bankTotal - done, Number(daily));
  const size = limit ? Math.min(pool, Number(limit)) : pool;
  const rated = all.reduce((n, b) => n + b.total - ((b.ratings || {}).unrated || 0), 0);
  const bankRatings = RATINGS.map(r => ({ ...r, n: all.reduce((n, b) => n + ((b.ratings || {})[r.key] || 0), 0) }));

  const sysKeys = (s) => s.blocks.map(b => selKey(s.id, b.block));
  const sysState = (s) => { const k = sysKeys(s); const n = k.filter(x => sel.includes(x)).length; return n === 0 ? 'off' : n === k.length ? 'on' : 'part'; };
  const toggleSys = (s) => {
    sfx.select();
    const k = sysKeys(s);
    const wasOn = sysState(s) === 'on';
    setSel(p => (wasOn ? p.filter(x => !k.includes(x)) : [...new Set([...p, ...k])]));
  };
  const toggleBlock = (sys, block) => { sfx.select(); const k = selKey(sys, block); setSel(p => (p.includes(k) ? p.filter(x => x !== k) : [...p, k])); };
  const toggleRating = (k) => { sfx.select(); setRateSel(p => (p.includes(k) ? p.filter(x => x !== k) : [...p, k])); };
  const pickedSystems = systems.filter(s => sysState(s) !== 'off');

  return (
    <div className="aqb-picker">
      <section className="aqb-hero">
        <p className="aqb-kicker">Amboss Quest · Qbank</p>
        <h1>AMBOSS Qbank{quick && ' Concise'}</h1>
        <p className="aqb-sub">{quick
          ? '40 seconds to answer. The 45-second review timer is a guide. Tap highlighted clues or any choice after answering. Progress and ratings are shared with Qbank.'
          : 'Pick any systems, mix them, and study by how well you know each question.'}</p>
        {catalog && (
          <div className="aqb-bank">
            <div className="aqb-bank-top">
              <span className="aqb-bank-total"><b>{fmt(bankTotal)}</b> questions in this Qbank</span>
              <span className="aqb-bank-pct">{completionPercent(done, bankTotal)}% complete</span>
            </div>
            <span className="aqb-bar aqb-bar--bank" aria-hidden="true">
              <i className="aqb-bar-right" style={{ width: `${completionPercent(done, bankTotal)}%` }} />
            </span>
            <div className="aqb-hero-stats">
              <span><b>{fmt(done)}</b> done</span>
              <span><b>{fmt(rated)}</b> rated</span>
              <span><b>{fmt(bankTotal - done)}</b> to go</span>
            </div>
            {bankTotal > 0 && <Today progress={progress} />}
            {bankTotal > 0 && <div className="aqb-plan">
              <CountField label="Daily question goal" value={daily} onChange={setDaily} placeholder="e.g. 60" />
              <div className="aqb-estimate" role="status">
                {!plan ? 'Set a daily goal to estimate your finish date.' : plan.days === 0 ? <b>Qbank complete</b> : <>
                  <b>Estimated finish · {plan.finish.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</b>
                  <span>{fmt(plan.days)} {plan.days === 1 ? 'day' : 'days'} assuming new questions daily</span>
                </>}
              </div>
            </div>}
            {rated > 0 && (
              <div className="aqb-rate-tally">
                {bankRatings.filter(r => r.n).map(r => (
                  <span key={r.key} className="aqb-rchip is-static"><span aria-hidden="true">{r.icon}</span> {r.label} <b>{fmt(r.n)}</b></span>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {catalog && <StudyExport modes="amboss_qbank" step={1} />}
      {setup && <p className="aqb-error">The Qbank is not set up yet. An admin needs to run <code>amboss-qbank-migration.sql</code> and import a question pack.</p>}
      {error && <p className="aqb-error">{error}</p>}
      {!catalog && !error && <div className="aqb-loading"><span /><span /><span /></div>}

      {systems.length > 0 && (
        <section className="aqb-panel">
          <div className="aqb-panel-head">
            <h2>Systems &amp; subjects</h2>
            <div className="aqb-panel-tools">
              <button type="button" className="aqb-link" onClick={() => { sfx.select(); setSel(all.map(b => selKey(b.sys, b.block))); }}>Select all</button>
              <button type="button" className="aqb-link" onClick={() => { sfx.select(); setSel([]); }}>Clear</button>
              <button type="button" className={`aqb-toggle${showBlocks ? ' is-on' : ''}`} aria-pressed={showBlocks}
                onClick={() => { sfx.select(); setShowBlocks(v => !v); }}>
                <span className="aqb-toggle-track" aria-hidden="true"><i /></span> Blocks {showBlocks ? 'on' : 'off'}
              </button>
            </div>
          </div>
          <p className="aqb-note">Pick one or more; mixing systems puts them in one session.</p>
          <div className="aqb-systems">
            {systems.map(s => {
              const state = sysState(s);
              const total = s.blocks.reduce((n, b) => n + b.total, 0);
              const sdone = s.blocks.reduce((n, b) => n + b.answered, 0);
              const picked = s.blocks.filter(b => sel.includes(selKey(s.id, b.block)));
              return (
                <button key={s.id} type="button" className={`aqb-block aqb-sys${state !== 'off' ? ' is-on' : ''}${state === 'part' ? ' is-part' : ''}`}
                  aria-pressed={state === 'on' ? true : state === 'part' ? 'mixed' : false} onClick={() => toggleSys(s)}>
                  <span className="aqb-block-check" aria-hidden="true">{state === 'on' ? '✓' : state === 'part' ? '–' : ''}</span>
                  <span className="aqb-sys-name"><span aria-hidden="true">{SYSTEM_ICON[s.id] || '🗂️'}</span> {s.name}</span>
                  <span className="aqb-block-meta"><b>{total}</b> questions{state === 'part' ? ` · ${picked.reduce((n, b) => n + b.total, 0)} picked` : ''}</span>
                  <span className="aqb-bar" aria-hidden="true"><i className="aqb-bar-right" style={{ width: `${total ? (sdone / total) * 100 : 0}%` }} /></span>
                  <span className="aqb-block-meta">{sdone ? `${sdone}/${total} done` : 'Not started'}</span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {showBlocks && pickedSystems.map(s => (
        <section key={s.id} className="aqb-panel">
          <div className="aqb-panel-head"><h2>{SYSTEM_ICON[s.id] || '🗂️'} {s.name} · blocks</h2></div>
          <div className="aqb-blocks">
            {s.blocks.map(b => {
              const on = sel.includes(selKey(s.id, b.block));
              return (
                <button key={b.block} type="button" className={`aqb-block${on ? ' is-on' : ''}`} aria-pressed={on} onClick={() => toggleBlock(s.id, b.block)}>
                  <span className="aqb-block-check" aria-hidden="true">{on ? '✓' : ''}</span>
                  <span className="aqb-block-name">Block {b.block}</span>
                  <span className="aqb-block-meta">{b.total} questions</span>
                  <span className="aqb-bar" aria-hidden="true"><i className="aqb-bar-right" style={{ width: `${b.total ? (b.answered / b.total) * 100 : 0}%` }} /></span>
                  <span className="aqb-block-meta">{b.answered ? `${b.answered}/${b.total} done` : 'Not started'}</span>
                </button>
              );
            })}
          </div>
        </section>
      ))}
      {showBlocks && !pickedSystems.length && systems.length > 0 && (
        <p className="aqb-note aqb-note--pad">Pick a system above to see its blocks.</p>
      )}

      {systems.length > 0 && (
        <section className="aqb-panel aqb-opts">
          <div>
            <h2>Questions by rating</h2>
            <div className="aqb-rating-filter" role="group" aria-label="Which ratings to study">
              <button type="button" className={`aqb-rchip${!rateSel.length ? ' is-on' : ''}`} aria-pressed={!rateSel.length}
                onClick={() => { sfx.select(); setRateSel([]); }}>
                <span aria-hidden="true">📚</span> All <b>{chosen.length ? chosenTotal : '–'}</b>
              </button>
              {RATING_FILTERS.map(r => (
                <button key={r.key} type="button" className={`aqb-rchip${rateSel.includes(r.key) ? ' is-on' : ''}`}
                  aria-pressed={rateSel.includes(r.key)} onClick={() => toggleRating(r.key)}>
                  <span aria-hidden="true">{r.icon}</span> {r.label} <b>{chosen.length ? ratingCount(r.key) : '–'}</b>
                </button>
              ))}
            </div>
          </div>
          <div className="aqb-size">
            <CountField label="Questions per block" value={limit} onChange={setLimit} placeholder="All" />
            <button type="button" className="aqb-clear-size" disabled={!limit} onClick={() => setLimit('')}>All</button>
            <small>{pool ? fmt(pool) + ' available' : 'Choose a question pool'}
              {size < pool && (order === 'mix' ? ' · Unanswered first within each system' : ' · Unanswered first')}
              {pool > 0 && Number(limit) > pool && ' · Using all available questions'}
            </small>
          </div>
          <div>
            <h2>Order</h2>
            <div className="aqb-seg" role="group" aria-label="Question order">
              {Object.entries({ ordered: 'In order', shuffled: 'Shuffled', mix: 'Mix systems' })
                .filter(([key]) => key !== 'mix' || pickedSystems.length > 1)
                .map(([key, label]) => (
                  <button key={key} type="button" className={order === key ? 'is-on' : ''}
                    aria-pressed={order === key} onClick={() => { sfx.select(); setOrder(key); }}>
                    {label}
                  </button>
                ))}
            </div>
            {pickedSystems.length > 1 && <p className="aqb-note">
              {order === 'mix' && 'One question per available system in random order each round. '}
              System labels stay hidden throughout this block.
            </p>}
          </div>
        </section>
      )}

      {systems.length > 0 && (
        <div className="aqb-start">
          <label className="aqb-time-setting">
            <input type="checkbox" checked={strict} onChange={e => setStrict(e.target.checked)} />
            <span><b>Require an answer after {quick ? 40 : 60} seconds</b>
              <small>{strict ? 'Hide the question and hints until you submit a choice.' : 'Keep reading and navigating after time runs out.'}</small>
            </span>
          </label>
          {startError && <p className="aqb-error">{startError}</p>}
          <button type="button" className="aqb-btn aqb-btn--go" disabled={!chosen.length || !pool || starting} onClick={onStart}>
            {starting ? 'Loading…' : !chosen.length ? 'Pick a system' : !pool ? 'No questions with that rating' : `Start · ${fmt(size)} question${size === 1 ? '' : 's'}`}
          </button>
        </div>
      )}
    </div>
  );
}

// Run the matcher only for submitted questions. A new question remounts
// this component so an open clue never follows the student to the next one.
function ReviewedStem({ q, marks, stemRef }) {
  const [active, setActive] = useState(null);
  const wrap = useRef(null);
  const popup = useRef(null);
  const { byToken, takeaway } = useMemo(() => {
    const tokens = buildStemModel(q.stem || '').flatMap(block => {
      if (block.type === 'prose') return block.lines.map(t => ({ ...t, prose: true }));
      if (block.type === 'table') return block.rows.flat();
      return block.rows.flatMap(row => [row.nameTok, row.valTok].filter(Boolean));
    });
    const correct = q.choices.find(c => c.letter === q.correct);
    const summary = concisePoints(correct?.explanation || [], true, true, q.stem).join(' ');
    return reviewPlan(q, tokens, marks, summary);
  }, [q, marks]);

  function close() {
    active?.button.focus({ preventScroll: true });
    setActive(null);
  }

  useEffect(() => {
    if (!active) return;
    const dismiss = event => {
      if (!popup.current?.contains(event.target) && !active.button.contains(event.target)) setActive(null);
    };
    const escape = event => {
      if (event.key === 'Escape') {
        active.button.focus({ preventScroll: true });
        setActive(null);
      }
    };
    popup.current?.scrollIntoView({ block: 'nearest' });
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('keydown', escape);
    };
  }, [active]);

  function toggle(button, clue, id) {
    if (active?.id === id) return close();
    const bounds = wrap.current.getBoundingClientRect();
    const lines = button.getClientRects();
    const rect = lines[lines.length - 1] || button.getBoundingClientRect();
    const width = Math.min(300, bounds.width);
    const left = Math.max(0, Math.min(rect.left - bounds.left, bounds.width - width));
    const arrow = Math.max(14, Math.min(width - 14, rect.left - bounds.left - left + Math.min(60, rect.width / 2)));
    setActive({ ...clue, id, button, left, width, arrow, top: rect.bottom - bounds.top + 8 });
  }

  function renderToken(tok, segments, key) {
    const clues = byToken.get(tok.start) || [];
    if (!clues.length) return renderTokenText(tok, segments, key);
    const slice = (start, end) => renderTokenText({
      text: tok.text.slice(start, end), start: tok.start + start, end: tok.start + end,
      marks: tok.marks?.map(m => ({ ...m, start: m.start - start, end: m.end - start })),
    }, segments, key + '-' + start);
    let cursor = 0;
    const parts = [];
    for (const clue of clues) {
      const id = tok.start + clue.start;
      if (cursor < clue.start) parts.push(slice(cursor, clue.start));
      parts.push(<span role="button" tabIndex={0} className="aqb-clue" key={id} aria-expanded={active?.id === id}
        aria-controls={active?.id === id ? 'aqb-clue-note' : undefined}
        onKeyDown={e => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggle(e.currentTarget, clue, id);
          }
        }}
        onClick={e => toggle(e.currentTarget, clue, id)}>{slice(clue.start, clue.end)}</span>);
      cursor = clue.end;
    }
    if (cursor < tok.text.length) parts.push(slice(cursor, tok.text.length));
    return parts;
  }

  const stem = renderStem(q.stem, { renderToken, highlights: marks });
  return <div className="aqb-reviewed" ref={wrap}>
    {byToken.size ? <p className="aqb-clue-tip">Tap underlined text to review the reasoning.</p> :
      <button type="button" className="aqb-clue" aria-expanded={active?.id === 'case'}
        onClick={e => toggle(e.currentTarget, takeaway, 'case')}>Review this case</button>}
    <div ref={stemRef} className="aqb-stem stem-text">{stem}</div>
    {active && <aside id="aqb-clue-note" ref={popup} className="aqb-clue-note" aria-live="polite"
      role="dialog" aria-label="Clinical clue"
      style={{ top: active.top, left: active.left, width: active.width, '--arrow': active.arrow + 'px' }}>
      <header><strong>💡 {active.heading || (active.mechanism ? 'Why it happens' : active.note.endsWith('?') || /^(check|consider|assess|exclude|calculate|map) /i.test(active.note)
        ? 'What to consider' : 'Why it matters')}</strong>
        <button type="button" aria-label="Close clue" onClick={close}>×</button>
      </header>
      {active.mechanism || active.note}
    </aside>}
  </div>;
}

// ── One question ────────────────────────────────────────────────────────────
function renderExplanation(text, choice, stem) {
  return renderStem(text, {
    renderToken(tok, segments, key) {
      // renderStem labels prose with p and handles lab and table cells separately.
      if (!key.startsWith('p')) return renderTokenText(tok, segments, key);
      return explanationLines(tok.text, choice, stem).map(line => {
        const start = tok.start + line.start;
        const marks = (tok.marks || []).map(m => ({
          ...m, start: m.start - line.start, end: m.end - line.start,
        }));
        const emphasis = line.marks.map(m => ({ ...m, start: start + m.start, end: start + m.end }));
        const token = { text: line.text, start, end: start + line.text.length, marks };
        return <span className="aqb-sentence" key={start}>{renderTokenText(token, [...segments, ...emphasis], key)}</span>;
      });
    },
  });
}

function Question({ locked, q, quick, onVersion, onMarks, concise, setConcise, sysName, pos, total, st, onPick, onStrike, onHint, onSubmit, onToggleExp, onZoom, onRate, rateProblem, signedIn }) {
  const submitted = st.submitted;
  const brief = useMemo(() => quick ? { ...q, stem: conciseStem(q.stem) } : q, [q, quick]);
  const original = quick && st.original;
  const marks = original ? st.originalMarks : st.marks;
  const correctIdx = LETTERS.indexOf(q.correct);
  return (
    <article className="aqb-q">
      <header className="aqb-q-head">
        <span className="aqb-q-pos">Question {pos + 1} <small>of {total}</small></span>
        {!locked && marks.length > 0 && <button type="button" className="aqb-undo" aria-label="Undo highlight"
          onClick={() => onMarks(marks.slice(0, -1))}>↶ Undo</button>}
        {!locked && sysName && <span className="aqb-q-tag">{sysName} · Block {q.block} · #{q.num}</span>}
      </header>

      {locked ? <p role="alert" className="aqb-timeout">Time’s up. Choose an answer and submit to see the question again.</p> : <>
      {quick && brief.stem !== q.stem && (
        <div className="aqb-explanation-mode">
          <strong>Case</strong>
          <div className="aqb-seg" role="group" aria-label="Case wording">
            {[false, true].map(full => (
              <button type="button" key={String(full)} aria-pressed={original === full}
                className={original === full ? 'is-on' : ''} onClick={() => onVersion(full)}>
                {full ? 'Original' : 'Concise'}
              </button>
            ))}
          </div>
        </div>
      )}
      <StudyStem key={q.id + original} q={original ? q : brief} submitted={submitted} marks={marks} onChange={onMarks} />
      {q.stem_images?.length > 0 && (
        <div className="aqb-figs">{q.stem_images.map((u, i) => <Figure key={i} src={u} onZoom={onZoom} alt={`Figure ${i + 1}`} />)}</div>
      )}

      <div className="aqb-hint-row">
        <button type="button" className={`aqb-hint-btn${st.hint ? ' is-on' : ''}`} disabled={!q.hint} onClick={onHint}
          title={q.hint ? 'Show a hint (H)' : 'No hint for this question'}>
          💡 {q.hint ? (st.hint ? 'Hide hint' : 'Hint') : 'No hint'}
        </button>
      </div>
      {st.hint && q.hint && (
        <aside className="aqb-hint">
          <b>Hint</b>
          <div>{renderStem(q.hint)}</div>
        </aside>
      )}

      </>}
      {submitted && (
        <div className="aqb-explanation-mode">
          <strong>Explanations</strong>
          <div className="aqb-seg" role="group" aria-label="Explanation length">
            {[false, true].map(short => (
              <button key={String(short)} type="button" aria-pressed={concise === short}
                className={concise === short ? 'is-on' : ''}
                onClick={() => setConcise(short)}>{short ? 'High yield' : 'Full'}</button>
            ))}
          </div>
        </div>
      )}
      <ol className="aqb-choices">
        {q.choices.map((c, i) => {
          const isPicked = st.pick === i;
          const struck = st.struck.includes(i);
          const isRight = submitted && i === correctIdx;
          const isWrong = submitted && isPicked && i !== correctIdx;
          const open = submitted && st.open.includes(i);
          const reason = open && decisionPoint(q, c);
          const points = open && concise ? concisePoints(c.explanation, isRight, true, q.stem) : [];
          const more = points.filter(point => !reason.text.includes(point.replaceAll('**', '')));
          const cls = ['aqb-choice', isPicked && 'is-picked', struck && 'is-struck', isRight && 'is-right', isWrong && 'is-wrong', submitted && 'is-done'].filter(Boolean).join(' ');
          return (
            <li key={`${q.id}-${c.letter}`} className={cls}>
              <div className="aqb-choice-row">
                <button type="button" className="aqb-choice-main"
                  onClick={() => (submitted ? onToggleExp(i) : onPick(i))}
                  onContextMenu={(e) => { if (!submitted) { e.preventDefault(); onStrike(i); } }}>
                  <span className="aqb-letter">{c.letter}</span>
                  <span className="aqb-choice-text">{c.text}</span>
                  {submitted && <span className="aqb-mark" aria-hidden="true">{isRight ? '✓' : isWrong ? '✗' : (open ? '▴' : '▾')}</span>}
                </button>
                {!submitted && (
                  <button type="button" className="aqb-strike" onClick={() => onStrike(i)} title={struck ? 'Bring back' : 'Strike out'} aria-label={struck ? `Bring back ${c.letter}` : `Strike out ${c.letter}`}>
                    {struck ? '↺' : '✕'}
                  </button>
                )}
              </div>
              {open && (
                <div className="aqb-exp">
                  <div className="aqb-brief">
                    <strong>{isRight ? 'Why it fits' : 'Why it doesn’t fit'}</strong>
                    <div className="aqb-decision">
                      <b>{reason.title}</b>
                      {renderExplanation(reason.text, c.text, q.stem)}
                    </div>
                    {more.length > 0 && <ul>{more.map((point, j) => <li key={j}>{renderExplanation(point, c.text, q.stem)}</li>)}</ul>}
                  </div>
                  {c.explanation.filter(b => b.type === 'images' || (!points.length && b.text?.trim() !== reason.text)).sort((a, b) => (a.type === 'but') - (b.type === 'but')).map((b, bi) => (
                    b.type === 'images'
                      ? <div key={bi} className="aqb-figs">{b.images.map((u, k) => <Figure key={k} src={u} onZoom={onZoom} alt={`${c.letter} figure ${k + 1}`} />)}</div>
                      : (
                        <div key={bi} className={`aqb-exp-text aqb-exp-text--${b.type}`}>
                          {b.type === 'but' && <span className="aqb-exp-label">Good to know</span>}
                          {renderExplanation(b.text, c.text, q.stem)}
                        </div>
                      )
                  ))}
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {!submitted && (
        <div className="aqb-actions">
          <button type="button" className="aqb-btn aqb-btn--go" disabled={st.pick == null} onClick={onSubmit}>Submit</button>
          <span className="aqb-tip">Keys: A–{q.choices[q.choices.length - 1].letter} pick · Enter submit{!locked && ' · H hint'} · right-click strikes out</span>
        </div>
      )}
      {submitted && (
        <p className={`aqb-verdict ${st.pick === correctIdx ? 'ok' : 'bad'}`}>
          {st.pick === correctIdx ? 'Correct.' : `Incorrect. The answer is ${q.correct}.`}{st.hint ? ' (hint used)' : ''} Tap any choice to read its explanation.
        </p>
      )}
      {submitted && signedIn && (
        <div className="aqb-rate" role="group" aria-label="How well did you know this?">
          <span className="aqb-rate-head">How well did you know it?</span>
          {RATING_GROUPS.map(g => (
            <div key={g.label} className="aqb-rate-group">
              <span className="aqb-rate-label">{g.label}</span>
              <div className="aqb-rate-row">
                {g.items.map(it => (
                  <button key={it.key} type="button" className={`aqb-rate-btn${st.rating === it.key ? ' is-on' : ''}`}
                    aria-pressed={st.rating === it.key} onClick={() => onRate(it.key)}>
                    <span aria-hidden="true">{it.icon}</span> {it.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
          {rateProblem === 'missing_column' && <span className="aqb-rate-warn">Ratings are not saving yet: the Qbank tables need the rating column (re-run amboss-qbank-migration.sql).</span>}
          {rateProblem === 'failed' && <span className="aqb-rate-warn">That rating did not save. Check your connection and pick it again.</span>}
        </div>
      )}
    </article>
  );
}

// ── Review ─────────────────────────────────────────────────────────────────
function Review({ qs, states, onOpen, onMissed, onBack }) {
  const done = qs.map((q, i) => ({ q, i, s: states[i] })).filter(x => x.s?.submitted);
  const right = done.filter(x => x.s.pick === LETTERS.indexOf(x.q.correct)).length;
  const pct = done.length ? Math.round((right / done.length) * 100) : 0;
  return (
    <div className="aqb-review">
      <section className="aqb-hero">
        <p className="aqb-kicker">Session complete</p>
        <h1>{pct}% correct</h1>
        <p className="aqb-sub">{right} of {done.length} answered correctly{done.length < qs.length ? ` · ${qs.length - done.length} left unanswered` : ''}.</p>
        {done.some(x => x.s.rating) && (
          <div className="aqb-rate-tally">
            {RATINGS.map(r => ({ ...r, n: done.filter(x => x.s.rating === r.key).length })).filter(r => r.n).map(r => (
              <span key={r.key} className="aqb-rchip is-static"><span aria-hidden="true">{r.icon}</span> {r.label} <b>{r.n}</b></span>
            ))}
          </div>
        )}
        <div className="aqb-start">
          {done.length > right && <button type="button" className="aqb-btn aqb-btn--go" onClick={onMissed}>Redo the {done.length - right} I missed</button>}
          <button type="button" className="aqb-btn" onClick={onBack}>Back to blocks</button>
        </div>
      </section>
      <section className="aqb-panel">
        <h2>Every question</h2>
        <ul className="aqb-review-list">
          {qs.map((q, i) => {
            const s = states[i];
            const ok = s?.submitted && s.pick === LETTERS.indexOf(q.correct);
            return (
              <li key={q.id}>
                <button type="button" onClick={() => onOpen(i)}>
                  <span className={`aqb-dot ${!s?.submitted ? '' : ok ? 'ok' : 'bad'}`}>{i + 1}</span>
                  <span className="aqb-review-text">{q.stem.split('\n')[0].slice(0, 150)}…</span>
                  <span className="aqb-review-ans">{s?.rating && <span title={ratingOf(s.rating)?.label}>{ratingOf(s.rating)?.icon} </span>}{s?.submitted ? `${LETTERS[s.pick]} → ${q.correct}` : '—'}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}

// rating starts as the student's saved one, so re-doing a question shows it.
const freshState = (q) => ({ pick: null, marks: [], original: false, originalMarks: [], struck: [], hint: false, submitted: false, open: [], rating: q?.last?.rating || null });

export default function AmbossQbank({ quick = false }) {
  const prefKey = quick ? 'mv_aqb_concise_prefs_v1' : FULL_PREF_KEY;
  const prefs = useMemo(() => loadPrefs(prefKey), [prefKey]);
  const [phase, setPhase] = useState('pick');
  const [catalog, setCatalog] = useState(null);
  const [setup, setSetup] = useState(false);
  const [error, setError] = useState('');
  const [sel, setSel] = useState(Array.isArray(prefs.sel) ? prefs.sel : []);
  const [showBlocks, setShowBlocks] = useState(Boolean(prefs.showBlocks));
  const [rateSel, setRateSel] = useState(Array.isArray(prefs.rateSel) ? prefs.rateSel : []);
  const [rateProblem, setRateProblem] = useState(null);
  const [writes] = useState(createAnswerQueue);
  const [daily, setDaily] = useState(() => loadPrefs('mv_aqb_goal_v1').daily ?? (prefs.daily || '60'));
  const [recent, setRecent] = useState(() => new Map());
  const today = useToday();
  const progress = useMemo(() => dailyProgress(recent, daily, today), [recent, daily, today]);
  useEffect(() => {
    try { localStorage.setItem('mv_aqb_goal_v1', JSON.stringify({ daily })); } catch { /* device storage disabled */ }
  }, [daily]);
  const [limit, setLimit] = useState(prefs.limit || '');
  const [strict, setStrict] = useState(prefs.strict !== false);
  const [concise, setConcise] = useState(prefs.highYield !== false);
  const [shuffle, setShuffle] = useState(Boolean(prefs.shuffle));
  const [theme, setTheme] = useState(THEMES.includes(prefs.theme) ? prefs.theme : THEMES[0]);
  const [multiOrder, setMultiOrder] = useState(prefs.multiOrder || 'mix');
  const multiple = new Set(sel.map(key => key.split(':')[0])).size > 1;
  const order = multiple ? multiOrder : (shuffle ? 'shuffled' : 'ordered');
  const setOrder = value => multiple ? setMultiOrder(value) : setShuffle(value === 'shuffled');
  const [starting, setStarting] = useState(false);
  const [startError, setStartError] = useState('');
  const [qs, setQs] = useState([]);
  const [states, setStates] = useState([]);
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [balances, setBalances] = useState(() => new Map());
  const [zoom, setZoom] = useState(null);

  // The page is its own fixed scroller, so window.scrollTo does nothing here.
  const rootRef = useRef(null);
  const toTop = useCallback((smooth) => rootRef.current?.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' }), []);

  const q = qs[idx];
  const st = states[idx] || freshState(q);
  const study = useStudySession({ mode: 'amboss_qbank', active: phase === 'run' && !paused, subject: q?.system || null });
  useStudyActivity(phase === 'run' && !paused ? 'Amboss Qbank' : null, null, 'amboss_qbank');

  const refresh = useBankRefresh(phase === 'pick');
  useEffect(() => {
    if (phase !== 'pick') return;
    if (!getToken()) { setError('Sign in to use the Qbank.'); return; }
    const controller = new AbortController();
    const {signal} = controller;
    async function load() {
      const saved = await writes.settle();
      if (signal.aborted) return;
      const res = await authFetch('/api/amboss-qbank/catalog', {signal, cache:'no-store'});
      const d = await res.json();
      if (signal.aborted) return;
      if (!res.ok || !Array.isArray(d.systems)) throw Error();
      setCatalog(d.systems);
      setRecent(new Map(d.recentAnswers || []));
      setSetup(Boolean(d.setup));
      setError(!saved ? 'Some changes did not save. Progress shows saved answers only.'
        : !d.systems.length && !d.setup ? 'No Qbank questions have been added yet.' : '');
      const live = new Set(d.systems.flatMap(s => s.blocks.map(b => selKey(s.id, b.block))));
      setSel(p => p.filter(k => live.has(k)));
    }
    load().catch(() => {
      if (!signal.aborted) setError('Could not load the Qbank. Check your connection and try again.');
    });
    return () => controller.abort();
  }, [phase, refresh, writes]);
  useEffect(() => {
    try { localStorage.setItem(prefKey, JSON.stringify({ sel, showBlocks, rateSel, shuffle, multiOrder, theme, strict, highYield: concise, daily, limit })); } catch { /* not remembered */ }
  }, [prefKey, sel, showBlocks, rateSel, shuffle, multiOrder, theme, strict, concise, daily, limit]);
  const sysNames = useMemo(() => new Map((catalog || []).map(s => [s.id, s.name])), [catalog]);

  function begin(list) {
    setBalances(new Map());
    setQs(list); setStates(list.map(q => freshState(q))); setIdx(0); setRateProblem(null);
    setPhase('run'); study.flush(); study.touch();
    toTop(false);
  }

  async function start() {
    setStarting(true); setStartError('');
    try {
      const params = new URLSearchParams({ sel: sel.join(',') });
      if (rateSel.length) params.set('ratings', rateSel.join(','));
      const r = await authFetch(`/api/amboss-qbank/questions?${params}`);
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || 'Could not load the questions.');
      const list = d.questions || [];
      if (!list.length) throw new Error(rateSel.length ? 'No questions in that selection have that rating.' : 'No questions came back.');
      begin(order === 'mix'
        ? mixSystems(list, Number(limit))
        : sessionQuestions(list, Number(limit), order === 'shuffled'));
    } catch (e) { setStartError(e.message); }
    setStarting(false);
  }

  const patch = useCallback((fn) => setStates(ss => { const n = ss.slice(); n[idx] = fn(n[idx] || freshState(qs[idx])); return n; }), [idx, qs]);

  const locked = strict && st.expired && !st.submitted;
  const expire = useCallback(() => {
    if (!strict) return;
    setZoom(null);
    patch(s => ({ ...s, expired: true }));
    toTop(false);
  }, [strict, patch, toTop]);

  const pick = useCallback((i) => { if (st.submitted) return; sfx.select(); study.touch(); patch(s => ({ ...s, pick: i, struck: s.struck.filter(x => x !== i) })); }, [st.submitted, patch, study]);
  const strike = useCallback((i) => { if (st.submitted) return; study.touch(); patch(s => ({ ...s, struck: s.struck.includes(i) ? s.struck.filter(x => x !== i) : [...s.struck, i], pick: s.pick === i ? null : s.pick })); }, [st.submitted, patch, study]);
  const hint = useCallback(() => { if (!q?.hint) return; sfx.select(); study.touch(); patch(s => ({ ...s, hint: !s.hint })); }, [q, patch, study]);
  const toggleExp = useCallback((i) => { study.touch(); patch(s => ({ ...s, open: s.open.includes(i) ? s.open.filter(x => x !== i) : [...s.open, i] })); }, [patch, study]);

  const submit = useCallback(() => {
    if (!q || st.submitted || st.pick == null) return;
    const correctIdx = LETTERS.indexOf(q.correct);
    const right = st.pick === correctIdx;
    patch(s => ({ ...s, submitted: true, open: [...new Set([correctIdx, s.pick])] }));
    const submittedAt = Date.now();
    setRecent(prev => new Map(prev).set(q.id, submittedAt));
    study.count(right, q.stem);
    if (right) sfx.correct(); else sfx.wrong();
    const token = getToken();
    writes.save(q.id, async () => {
      if (getToken() !== token) throw Error();
      const res = await authFetch('/api/amboss-qbank/answer', {
        keepalive: true, signal: AbortSignal.timeout?.(10000),
        method: 'POST',
        body: JSON.stringify({ question_id: q.id, choice: LETTERS[st.pick], used_hint: st.hint }),
      });
      if (!res.ok) throw Error();
    });
  }, [q, st, patch, study, writes]);

  const rate = useCallback((key) => {
    if (!q || !st.submitted) return;
    sfx.select(); study.touch();
    patch(s => ({ ...s, rating: key }));
    const id = q.id;
    const token = getToken();
    writes.save(id, async () => {
      if (getToken() !== token) throw Error();
      try {
        const res = await authFetch('/api/amboss-qbank/rate', {
          method: 'POST', keepalive: true, signal: AbortSignal.timeout?.(10000),
          body: JSON.stringify({ question_id: id, rating: key }),
        });
        const data = await res.json();
        if (!res.ok || !data.ok) throw Error(data.reason);
        setRateProblem(null);
      } catch (e) {
        setRateProblem(e.message === 'missing_column' ? 'missing_column' : 'failed');
        throw e;
      }
    });
  }, [q, st.submitted, patch, study, writes]);

  const go = useCallback((to) => {
    if (locked || to < 0 || to >= qs.length) return;
    study.touch(); sfx.next?.();
    setIdx(to);
    toTop(true);
  }, [locked, qs.length, study, toTop]);

  const finish = useCallback(() => { study.flush(); sfx.complete?.(); setPhase('review'); toTop(false); }, [study, toTop]);

  useEffect(() => {
    if (paused || phase !== 'run' || !q) return undefined;
    const onKey = (e) => {
      if (zoom) return;
      if (e.target.closest?.('input, textarea, select, .aqb-tools, .aqb-pause, .aqb-undo, .expl-hl-toolbar, .expl-hl-sticky, .aqb-explanation-mode, .aqb-clue, .aqb-clue-note')) return;
      const k = e.key.toUpperCase();
      const li = LETTERS.indexOf(k);
      if (k.length === 1 && li >= 0 && li < q.choices.length && !st.submitted) { pick(li); return; }
      if (!locked && k === 'H') { hint(); return; }
      if (e.key === 'Enter') { if (!st.submitted) submit(); else if (idx + 1 < qs.length) go(idx + 1); else finish(); return; }
      if (e.key === 'ArrowRight') go(idx + 1);
      if (e.key === 'ArrowLeft') go(idx - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [locked, paused, phase, q, st.submitted, idx, qs.length, zoom, pick, hint, submit, go, finish]);

  function pause() {
    study.flush();
    setZoom(null);
    setPaused(true);
  }

  if (paused) return <div className="aqb aqb-paused" data-palette={theme}>
    <div><h1>Session paused</h1>
      <button type="button" autoFocus className="aqb-btn aqb-btn--go" onClick={() => setPaused(false)}>Resume</button>
    </div>
  </div>;

  const answered = states.filter(s => s?.submitted).length;
  const rightCount = qs.reduce((n, qq, i) => n + (states[i]?.submitted && states[i].pick === LETTERS.indexOf(qq.correct) ? 1 : 0), 0);

  return (
    <div className="aqb" data-palette={theme} ref={rootRef}>
      <header className={phase === 'run' ? 'aqb-top aqb-running' : 'aqb-top'}>
        {phase === 'run'
          ? <button type="button" className="aqb-back" disabled={locked} onClick={finish} aria-label="End session">■ End<span> session</span></button>
          : <button type="button" className="aqb-back" onClick={() => { window.location.href = '/amboss-quest'; }}>← Amboss Quest</button>}
        {phase === 'run'
          ? <button type="button" className="aqb-pause" onClick={pause}><span aria-hidden="true">Ⅱ</span> Pause</button>
          : <span className="aqb-brand">🗂️ <b>{quick ? 'Concise' : 'Qbank'}</b></span>}
        <label className="aqb-theme">
          <span>Theme</span>
          <select aria-label="Qbank theme" value={theme} onChange={e => setTheme(e.target.value)}>
            {THEMES.map(name => <option key={name}>{name}</option>)}
          </select>
        </label>
        <SfxToggle />
      </header>

      {phase === 'run' && (
        <div className="aqb-session">
          <div className="aqb-tools">
            {!st.submitted && <Countdown duration={quick ? 40 : 60} onExpire={expire} key={q.id} balances={balances} id={q.id} />}
            {quick && st.submitted && <Countdown duration={45} key={q.id + ':review'} balances={balances} id={q.id + ':review'} />}
            <span className="aqb-brand"><b>{quick ? 'Concise' : 'Qbank'}</b><small> · {answered}/{qs.length} done · {rightCount} correct</small></span>
          </div>
        <Today progress={progress} compact />
        <nav className="aqb-nav" aria-label="Questions in this session">
          {qs.map((qq, i) => {
            const s = states[i];
            const cls = !s?.submitted ? '' : s.pick === LETTERS.indexOf(qq.correct) ? 'ok' : 'bad';
            return (
              <button key={qq.id} type="button" disabled={locked} className={`aqb-dot ${cls}${i === idx ? ' is-cur' : ''}`} onClick={() => go(i)} aria-label={`Question ${i + 1}`}>{i + 1}</button>
            );
          })}
        </nav>
        </div>
      )}

      <main className="aqb-main">
        {phase === 'review' && <Today progress={progress} />}
        {phase === 'pick' && (
          <Picker progress={progress} quick={quick} strict={strict} setStrict={setStrict} daily={daily} setDaily={setDaily} limit={limit} setLimit={setLimit}
            catalog={catalog} error={error} setup={setup} sel={sel} setSel={setSel} showBlocks={showBlocks} setShowBlocks={setShowBlocks}
            rateSel={rateSel} setRateSel={setRateSel} order={order} setOrder={setOrder} onStart={start} starting={starting} startError={startError} />
        )}
        {phase === 'run' && q && (
          <>
            <Question locked={locked} q={q} quick={quick}
              onVersion={original => patch(s => ({ ...s, original }))}
              onMarks={marks => patch(s => ({ ...s, [s.original ? 'originalMarks' : 'marks']: marks }))}
              concise={concise} setConcise={setConcise} sysName={multiple ? null : sysNames.get(q.system)} pos={idx} total={qs.length} st={st} onPick={pick} onStrike={strike} onHint={hint}
              onSubmit={submit} onToggleExp={toggleExp} onZoom={setZoom}
              onRate={rate} rateProblem={rateProblem} signedIn={Boolean(getToken())} />
            {!locked && <div className="aqb-pager">
              <button type="button" className="aqb-btn" disabled={idx === 0} onClick={() => go(idx - 1)}>← Previous</button>
              {idx + 1 < qs.length
                ? <button type="button" className={`aqb-btn${st.submitted ? ' aqb-btn--go' : ''}`} onClick={() => go(idx + 1)}>Next →</button>
                : <button type="button" className="aqb-btn aqb-btn--go" onClick={finish}>Finish</button>}
            </div>}
          </>
        )}
        {phase === 'review' && (
          <Review qs={qs} states={states}
            onOpen={(i) => { setIdx(i); setPhase('run'); toTop(false); }}
            onMissed={() => {
              const missed = qs.filter((qq, i) => states[i]?.submitted && states[i].pick !== LETTERS.indexOf(qq.correct));
              begin(order === 'mix' ? mixSystems(missed) : missed);
            }}
            onBack={() => { setCatalog(null); setPhase('pick'); }} />
        )}
      </main>

      {zoom && <FigureViewer src={zoom} onClose={() => setZoom(null)} onPause={pause} />}
    </div>
  );
}
