import Nbme30Reference from './Nbme30Reference';
import NbmeQuestionExport from './NbmeQuestionExport';
import { OriginalScan, SourceReview } from './NbmeScan';
import StudyExport from './StudyExport';
import { Fragment, Suspense, lazy, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { FA_RATING_FILTERS, FA_RATING_GROUPS, useFaRatings, useMyFaRatings } from './FARatings';
import { CMS_CONCISE_FORMS, CMS_FORMS, FAMILY_MEDICINE_CMS_FORMS, INTERNAL_MEDICINE_CMS_FORMS, NEUROLOGY_CMS_FORMS, NEUROLOGY_ORIGINAL_FORMS, OBGYN_CMS_FORMS, PSYCHIATRY_CMS_FORMS, SURGERY_CMS_FORMS, LETTERS, NBME_FORMS, STEP1_NBME_FORMS, SECONDS_PER_QUESTION } from '../data/nbme';
import { useStudyLoader } from '../app/useStudyLoader';
import { BLOCK_SIZE } from '../data/nbme/blocks';
import { MARK_CATS, markCat } from '../data/nbme/marks';
import { sfx } from '../minigameSfx';
import { NB_THEMES, load, save, usePrefs, useWide, useMusic, MusicCtx, MusicButton, DisplayMenu } from './nbmeShell';
import NbmeAnalysis, { analysisAnswers, ANALYSIS_KEY } from './NbmeAnalysis';
import { useStudySession } from '../studySession';
import { formStudyMode, countedQuestions } from '../data/nbme/tracking.js';
import './Nbme.css';

const NbmeImages = lazy(() => import('./NbmeImages'));
const ConceptQuest = lazy(() => import('./ConceptQuest'));
const NbmeConcepts = lazy(() => import('./NbmeConcepts'));

export { NB_THEMES };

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
 * Display preferences (per device): a colour theme, the layout (stacked, or
 * question on the left and explanation on the right), the text size, where a
 * clue's note opens (below its paragraph, or next to the word), and colour-
 * coded explanations (data/nbme/marks.js). Sound uses the minigames' shared
 * on/off switch; the calm background music (nbmeMusic.js) has its own switch
 * and volume. Right-click (or long-press) an option to cross it out.
 *
 * Runs are kept on this device (localStorage) so a refresh does not lose a
 * block; scores are remembered per block and mode.
 */


const RUN_KEY = 'mv_nbme_run';
const SCORE_KEY = 'mv_nbme_scores';


// ── Inline text: **bold** and *italic*, nested once ────────────────────────
// With `qid` (explanation lines), a bold phrase that has a category in
// marks.js is drawn in that category's colour.
const CAT_BY_ID = Object.fromEntries(MARK_CATS.map(c => [c.id, c]));
function Inline({ text, qid }) {
  const parts = [];
  const re = /\*\*\*(.+?)\*\*\*|\*\*(.+?)\*\*|\*(.+?)\*/g;
  let last = 0; let m; let k = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[1] != null || m[2] != null) {
      const phrase = m[1] ?? m[2];
      const inner = m[1] != null ? <em>{m[1]}</em> : <Inline text={m[2]} />;
      const cat = qid ? markCat(qid, phrase) : null;
      parts.push(cat
        ? <strong key={k++} className={`nb-m nb-m--${cat}`} title={CAT_BY_ID[cat].label}>{inner}</strong>
        : <strong key={k++}>{inner}</strong>);
    } else parts.push(<em key={k++}>{m[3]}</em>);
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

// One sentence per line: entries split on "\n". Lines fade in one by one.
function Lines({ text, className }) {
  return (
    <div className={className}>
      {String(text).split('\n').map((l, i) => <p key={i} style={{ '--i': i }}><Inline text={l} /></p>)}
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

// Student highlights: character ranges over the displayed stem text, kept per
// question for the session. Select text to mark it; tap a mark to clear it.
const userMarks = new Map();

function offsetIn(root, node, off) {
  const r = document.createRange();
  r.selectNodeContents(root);
  r.setEnd(node, off);
  return r.toString().length;
}

// Split one piece of text (starting at absolute offset 'at') by the marks.
function marked(text, at, marks, onUnmark) {
  if (!marks?.length) return text;
  const out = [];
  let pos = 0;
  for (const [a, b] of marks) {
    const s = Math.max(a - at, pos), e = Math.min(b - at, text.length);
    if (e <= s) continue;
    if (s > pos) out.push(text.slice(pos, s));
    out.push(<mark key={a} className="nb-umark" title="Tap to remove highlight"
      onClick={(ev) => { ev.stopPropagation(); onUnmark(a); }}>{text.slice(s, e)}</mark>);
    pos = e;
  }
  if (pos < text.length) out.push(text.slice(pos));
  return out;
}

function Stem({ text, part, showClues, active, onClue, seen, markKey }) {
  const segs = useMemo(() => parseStem(text), [text]);
  const ref = useRef(null);
  const key = `${markKey}:${part}`;
  const [marks, setMarks] = useState(() => userMarks.get(key) || []);
  useEffect(() => { setMarks(userMarks.get(key) || []); }, [key]);
  const save = (m) => { userMarks.set(key, m); setMarks(m); };
  const onUp = () => {
    const sel = window.getSelection?.();
    if (!sel || sel.isCollapsed || !ref.current) return;
    const r = sel.getRangeAt(0);
    if (!ref.current.contains(r.startContainer) || !ref.current.contains(r.endContainer)) return;
    let a = offsetIn(ref.current, r.startContainer, r.startOffset);
    let b = offsetIn(ref.current, r.endContainer, r.endOffset);
    if (b - a < 2) return;
    // Merge with any overlapping marks.
    const keep = [];
    for (const [x, y] of marks) { if (y < a || x > b) keep.push([x, y]); else { a = Math.min(a, x); b = Math.max(b, y); } }
    save([...keep, [a, b]].sort((p, q) => p[0] - q[0]));
    sel.removeAllRanges();
  };
  const unmark = (a) => save(marks.filter(m => m[0] !== a));
  let n = 0;
  let at = 0;
  return (
    <p className="nb-stem" ref={ref} onMouseUp={onUp} onTouchEnd={onUp}>
      {segs.map((s, i) => {
        const start = at; at += s.text.length;
        const body = marked(s.text, start, marks, unmark);
        if (!s.note || !showClues) return <Fragment key={i}>{body}</Fragment>;
        const key = `${part}:${i}`;
        const order = n++;
        // A span, not a <button>: buttons are atomic and cannot wrap across
        // lines with the sentence around them.
        const toggle = (e) => onClue(active === key ? null : { key, text: s.text, note: s.note, part, el: e.currentTarget, x: e.clientX, y: e.clientY });
        return (
          <span
            key={i}
            role="button"
            tabIndex={0}
            aria-pressed={active === key}
            className={`nb-clue${active === key ? ' is-on' : ''}${seen[key] ? ' is-seen' : ''}`}
            style={{ '--i': order }}
            onClick={toggle}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); toggle(e); } }}
          >{body}</span>
        );
      })}
    </p>
  );
}

function ClueNote({ clue, onClose, onPlace, pos, floating }) {
  if (!clue) return null;
  return (
    <div className={`nb-note${floating ? ' nb-note--pop' : ''}`} role="status" key={clue.key}
      style={floating && pos ? { top: pos.top, left: pos.left, width: pos.width, '--arrow': `${pos.arrow}px` } : undefined}
      data-flip={floating && pos?.flip ? 'true' : undefined}>
      <div className="nb-note-head">
        <span className="nb-note-icon" aria-hidden="true">💡</span>
        <span className="nb-note-quote">
          <span className="nb-note-k">When you see this, think</span>
          “{clue.text.length > 90 ? `${clue.text.slice(0, 88)}…` : clue.text}”
        </span>
        {onPlace && (
          <button type="button" className="nb-note-place" onClick={onPlace}
            title={floating ? 'Open notes below the paragraph instead' : 'Open notes next to the word instead'}>
            {floating ? '⬇ Below' : '💬 By word'}
          </button>
        )}
        <button type="button" className="nb-note-x" onClick={onClose} aria-label="Close">×</button>
      </div>
      <Lines className="nb-note-body" text={clue.note} />
    </div>
  );
}

// Where a floating note goes: under the line of the clue that was clicked,
// centred on it and kept inside the question card; above it if there is no
// room below in the window.
function placeNote(clue, box) {
  if (!clue?.el || !box) return null;
  const b = box.getBoundingClientRect();
  const rects = [...clue.el.getClientRects()];
  const r = rects.find(x => clue.x >= x.left && clue.x <= x.right && clue.y >= x.top && clue.y <= x.bottom)
    || rects[rects.length - 1] || clue.el.getBoundingClientRect();
  const width = Math.min(400, b.width - 24);
  const mid = (r.left + r.right) / 2 - b.left;
  const left = Math.max(12, Math.min(b.width - width - 12, mid - width / 2));
  const arrow = Math.max(18, Math.min(width - 18, mid - left));
  const flip = r.bottom + 230 > window.innerHeight && r.top > 260;
  return { top: flip ? r.top - b.top - 10 : r.bottom - b.top + 10, left, width, arrow, flip };
}

function Labs({ rows }) {
  return (
    <div className="nb-labs-scroll">
      <table className="nb-labs">
        <tbody>
          {rows.map(([label, value, indent], i) => (
            <tr key={i} className={value ? '' : 'is-head'}>
              <td style={{ paddingLeft: `${(indent || 0) * 18 + 10}px` }}>{label}</td>
              <td>{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function fmtTime(s) {
  const t = Math.max(0, Math.round(s));
  const h = Math.floor(t / 3600); const m = Math.floor((t % 3600) / 60); const sec = t % 60;
  const mm = String(m).padStart(2, '0'); const ss = String(sec).padStart(2, '0');
  return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

// A little burst of confetti behind the verdict on a right answer.
function Burst() {
  return (
    <span className="nb-burst" aria-hidden="true">
      {Array.from({ length: 14 }, (_, i) => (
        <i key={i} style={{ '--a': `${(i / 14) * 360}deg`, '--d': `${40 + (i % 3) * 16}px` }} />
      ))}
    </span>
  );
}

// ── The question itself (shared by Learn, Exam and Review) ──────────────────
function CmsRecall({ recall, id }) {
  if (!recall.signedIn) return <p className="nb-tip">Sign in to save your recall ratings.</p>;
  return (
    <div className="nb-recall" role="group" aria-label="Rate your recall">
      <strong>How well did you know it?</strong>
      {FA_RATING_GROUPS.map(group => (
        <div key={group.label} role="group" aria-label={group.label}>
          {group.items.map(item => (
            <button type="button" key={item.key} aria-pressed={recall.ratings[id] === item.key}
              onClick={() => recall.rate(id, item.key)}>
              <span aria-hidden="true">{item.icon}</span> {item.label}
            </button>
          ))}
        </div>
      ))}
      {recall.problem && <p role="alert">{recall.problem === 'failed'
        ? 'Could not sync ratings. Check your connection and rate again.'
        : 'Rating storage for these forms needs a database update. Changes are not saved.'}</p>}
    </div>
  );
}

function QuestionView({ recall, q, visibleStem, number, total, chosen, onChoose, locked, learn, split, justAnswered, prefs, update, struck, onStrike }) {
  // learn: show explanation / clues once locked. Exam: neither.
  const [clue, setClue] = useState(null);
  const [seen, setSeen] = useState({});
  const [originalId, setOriginalId] = useState(null);
  const readingOriginal = q.original && originalId === q.id;
  const stem = readingOriginal ? q.original.stem : q.stem;
  useEffect(() => {
    if (visibleStem) visibleStem.current = { id: q.id, stem };
  }, [visibleStem, q.id, stem]);
  const [open, setOpen] = useState({});     // option index → detail open
  const [when, setWhen] = useState({});     // option index → "when right" open

  useEffect(() => { setOriginalId(null); setClue(null); setWhen({}); setSeen({}); }, [q.id]);
  // When the answer is revealed, open the chosen option's detail (and the right one).
  useEffect(() => {
    if (locked && learn) {
      const o = { [q.answer]: true };
      if (chosen != null) o[chosen] = true;
      setOpen(o);
    } else setOpen({});
  }, [locked, learn, q.id, q.answer, chosen]);

  const [focus, setFocus] = useState(null); // explanation legend: a category to spotlight
  const artRef = useRef(null);
  const [pos, setPos] = useState(null);
  const floating = prefs?.notes === 'inline';

  const showClues = locked && learn;
  const notePart = floating ? null : clue?.part;
  const pickClue = (c) => {
    setClue(c);
    if (c) { sfx.pop(); setSeen(s => ({ ...s, [c.key]: true })); }
  };
  const closeClue = useCallback(() => setClue(null), []);
  const swapPlace = update ? () => { update({ notes: floating ? 'below' : 'inline' }); sfx.select(); } : null;

  // Floating note: position it, keep it there on resize, close on Escape or a
  // click elsewhere (a click on another clue simply moves it).
  useLayoutEffect(() => {
    if (!floating || !clue) { setPos(null); return undefined; }
    const fn = () => setPos(placeNote(clue, artRef.current));
    fn();
    window.addEventListener('resize', fn);
    return () => window.removeEventListener('resize', fn);
  }, [floating, clue]);
  useEffect(() => {
    if (!floating || !clue) return undefined;
    const onDown = (e) => { if (!e.target.closest?.('.nb-note--pop, .nb-clue, .nb-clue-btn')) setClue(null); };
    const onKey = (e) => { if (e.key === 'Escape') setClue(null); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey); };
  }, [floating, clue]);
  useEffect(() => { setFocus(null); }, [q.id]);

  // Categories used in this explanation, in legend order.
  const cats = useMemo(() => {
    const used = new Set();
    q.explain.forEach(l => { for (const m of l.matchAll(/\*\*\*(.+?)\*\*\*|\*\*(.+?)\*\*/g)) { const c = markCat(q.id, m[1] ?? m[2]); if (c) used.add(c); } });
    return MARK_CATS.filter(c => used.has(c.id));
  }, [q]);
  const colored = prefs?.colors !== false;
  const stemProps = { showClues, active: clue?.key, onClue: pickClue, seen, markKey: `${q.scan ? (q.scan.step === 2 ? 's2-' : 's1-') + (q.scan.form ?? 1) + '-' : ''}${q.id}${readingOriginal ? ':orig' : ''}` };
  const clueCount = useMemo(() => ((stem + (q.stem2 || '')).match(/\{\{/g) || []).length
    + (q.labClue ? 1 : 0) + (q.imageClue ? 1 : 0), [q, stem]);
  const seenCount = Object.keys(seen).length;
  const right = chosen === q.answer;
  const twoCol = split && learn;

  const question = (
    <article className="nb-q" key={q.id} ref={artRef}>
      {floating && clue && pos && <ClueNote clue={clue} onClose={closeClue} onPlace={swapPlace} pos={pos} floating />}
      <div className="nb-q-meta">
        <span className="nb-q-num">Question <b>{q.sourceNumber ?? number}</b> <span>{q.sourceNumber ? '· ' + number + ' of ' + total + ' scored' : 'of ' + total}</span></span>
        {showClues && <span className="nb-topic">{q.form ? `${q.form} · ` : ''}{q.topic}</span>}
      </div>

      {q.original && (
        <button type="button" className="nb-stem-toggle"
          onClick={() => {
            setOriginalId(readingOriginal ? null : q.id);
            setClue(null);
            setSeen({});
          }}>
          {readingOriginal ? 'Back to concise question' : 'Read original CMS Form question'}
        </button>
      )}
      {q.scan?.step === 2 ? (
        <details key={q.id + '-text'}>
          <summary className="nb-stem-toggle">Question transcript · Check against the scan</summary>
          <Stem text={stem} part="stem" {...stemProps} />
        </details>
      ) : <Stem text={stem} part="stem" {...stemProps} />}
      {q.scan && <OriginalScan key={q.id} q={q} />}
      {notePart === 'stem' && <ClueNote clue={clue} onClose={closeClue} onPlace={swapPlace} />}

      {q.labs && (
        <div className="nb-labs-wrap">
          <Labs rows={q.labs} />
          {showClues && q.labClue && (
            <button type="button" className={`nb-clue-btn${clue?.key === 'labs' ? ' is-on' : ''}${seen.labs ? ' is-seen' : ''}`}
              onClick={(e) => pickClue(clue?.key === 'labs' ? null : { key: 'labs', part: 'labs', text: 'The laboratory values', note: q.labClue, el: e.currentTarget, x: e.clientX, y: e.clientY })}>
              🔎 What do these labs tell you?
            </button>
          )}
        </div>
      )}
      {notePart === 'labs' && <ClueNote clue={clue} onClose={closeClue} onPlace={swapPlace} />}

      {q.stem2 && <Stem text={q.stem2} part="stem2" {...stemProps} />}
      {notePart === 'stem2' && <ClueNote clue={clue} onClose={closeClue} onPlace={swapPlace} />}

      {q.image && (
        <figure className="nb-fig">
          <img src={q.image.src} alt={q.image.alt} loading="lazy" />
          {showClues && q.imageClue && (
            <button type="button" className={`nb-clue-btn${clue?.key === 'image' ? ' is-on' : ''}${seen.image ? ' is-seen' : ''}`}
              onClick={(e) => pickClue(clue?.key === 'image' ? null : { key: 'image', part: 'image', text: 'The photograph', note: q.imageClue, el: e.currentTarget, x: e.clientX, y: e.clientY })}>
              🔎 What does the image show?
            </button>
          )}
        </figure>
      )}
      {notePart === 'image' && <ClueNote clue={clue} onClose={closeClue} onPlace={swapPlace} />}

      {q.ask && <p className="nb-ask">{q.ask}</p>}
      {q.sourceScans && <OriginalScan key={q.id + '-question'} q={q} scan={q.sourceScans.question} />}

      {showClues && clueCount > 0 && (
        <div className="nb-clue-meter">
          <span>🔎 Clues explored</span>
          <span className="nb-clue-bar"><i style={{ width: `${clueCount ? (seenCount / clueCount) * 100 : 0}%` }} /></span>
          <b>{seenCount}/{clueCount}</b>
        </div>
      )}

      {!locked && onStrike && (
        <p className="nb-strike-hint"><span aria-hidden="true">✎</span> Right-click (or long-press) an option to cross it out.</p>
      )}
      <ol className={`nb-opts${locked && learn ? ' is-locked' : ''}`}>
        {q.options.map((o, i) => {
          const isRight = i === q.answer;
          const isChosen = i === chosen;
          let state = '';
          if (locked && learn) state = isRight ? ' is-right' : isChosen ? ' is-wrong' : ' is-dim';
          else if (isChosen) state = ' is-chosen';
          const detail = !q.scan && locked && learn && open[i];
          const fresh = justAnswered && (isRight || isChosen) ? ' is-fresh' : '';
          const isStruck = !locked && !!struck?.[i];
          return (
            <li key={i} className={`nb-opt${state}${fresh}${detail ? ' is-open' : ''}${isStruck ? ' is-struck' : ''}`} style={{ '--i': i }}
              onContextMenu={(e) => { if (!locked && onStrike) { e.preventDefault(); onStrike(i); } }}>
              <button
                type="button"
                className="nb-opt-btn"
                disabled={!!q.scan && locked}
                onClick={() => {
                  if (!locked) { onChoose(i); sfx.select(); } else if (learn) { setOpen(p => ({ ...p, [i]: !p[i] })); sfx.pop(); }
                }}
                aria-pressed={isChosen}
                aria-expanded={!q.scan && locked && learn ? !!open[i] : undefined}
              >
                <span className="nb-opt-letter">{LETTERS[i]}</span>
                <span className="nb-opt-text">{q.scan ? o.t : <Inline text={o.t} />}</span>
                {locked && learn && (
                  <span className="nb-opt-mark" aria-hidden="true">{isRight ? '✓' : isChosen ? '✗' : q.scan ? null : <span className="nb-chev">›</span>}</span>
                )}
                {locked && learn && isChosen && <span className="nb-sr">(your answer)</span>}
                {isStruck && <span className="nb-sr">(crossed out)</span>}
              </button>
              {detail && (
                <div className={`nb-opt-detail${isRight ? ' is-right' : ''}`}>
                  <div className="nb-opt-detail-h">{isRight ? 'Why this is the answer' : 'Why this is wrong here'}</div>
                  <Lines className="nb-lines" text={o.why} />
                  {!isRight && o.when && (
                    <>
                      <button type="button" className={`nb-when-btn${when[i] ? ' is-on' : ''}`}
                        onClick={() => { setWhen(p => ({ ...p, [i]: !p[i] })); sfx.pop(); }} aria-expanded={!!when[i]}>
                        <span aria-hidden="true">💡</span> {when[i] ? 'Hide' : 'When would this be the right answer?'}
                      </button>
                      {when[i] && (
                        <div className="nb-when">
                          <div className="nb-when-h">It would be right if…</div>
                          <Lines className="nb-lines" text={o.when} />
                        </div>
                      )}
                    </>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ol>
      {locked && learn && !twoCol && !q.scan && (
        <p className="nb-tip">Tap any option to see why it is right or wrong, and when a wrong one would be right.</p>
      )}
    </article>
  );

  const explanation = locked && learn ? (
    <section className="nb-explain" key={`x${q.id}`}>
      <div className={`nb-verdict${right ? ' is-right' : ' is-wrong'}`}>
        {justAnswered && right && <Burst />}
        <span className="nb-verdict-icon" aria-hidden="true">{chosen == null ? '•' : right ? '✓' : '✗'}</span>
        <div>
          <div className="nb-verdict-t">{chosen == null ? 'Not answered' : right ? 'Correct' : 'Not quite'}</div>
          <div className="nb-verdict-s">
            {chosen != null && !right && <>You chose {LETTERS[chosen]}. </>}
            The answer is <b>{LETTERS[q.answer]}. {q.options[q.answer].t}</b>
          </div>
        </div>
      </div>
      {q.sourceScans && <OriginalScan key={q.id + '-answer'} q={q} scan={q.sourceScans.answer} />}
      {recall && <CmsRecall recall={recall} id={q.id} />}
      {q.concept && (
        <div className="nb-concept">
          <span className="nb-concept-h"><span aria-hidden="true">🎯</span> The concept</span>
          <p><Inline text={q.concept} /></p>
        </div>
      )}
      {!!q.explain.length && <h3 className="nb-sec-h"><span aria-hidden="true">📘</span> {q.scan && q.scan.step !== 2 ? 'Answer slide notes' : 'Explanation'}</h3>}
      {q.scan?.explanation && <OriginalScan key={q.id + '-explanation'} q={q} scan={q.scan.explanation} />}
      {q.scan?.answerImage && (
        <a className="nb-stem-toggle" href={q.scan.answerImage} target="_blank" rel="noopener noreferrer">View original answer slide</a>
      )}
      {colored && cats.length > 0 && (
        <div className="nb-legend" role="group" aria-label="Highlight colours: tap one to spotlight it">
          {cats.map(c => (
            <button key={c.id} type="button" className={`nb-leg nb-leg--${c.id}${focus === c.id ? ' is-on' : ''}`}
              aria-pressed={focus === c.id} title={c.desc}
              onClick={() => { setFocus(f => (f === c.id ? null : c.id)); sfx.select(); }}>
              <span className="nb-leg-dot" aria-hidden="true" />{c.label}
            </button>
          ))}
        </div>
      )}
      <div className={`nb-lines nb-explain-lines${colored ? ' is-colored' : ''}`} data-focus={colored && focus ? focus : undefined}>
        {q.explain.map((s, i) => <p key={i} style={{ '--i': i }}><Inline text={s} qid={colored ? q.id : undefined} /></p>)}
      </div>
      {q.takeaway && (
        <div className="nb-takeaway" style={{ '--i': q.explain.length }}>
          <span className="nb-takeaway-h"><span aria-hidden="true">⭐</span> Take-home</span>
          <p><Inline text={q.takeaway} /></p>
        </div>
      )}
      {q.original && (
        <details className="nb-original" key={q.id}>
          <summary>Read original CMS Form explanation</summary>
          {q.original.explain.map((line, i) => <p key={i}><Inline text={line} /></p>)}
          {q.original.options.map((option, i) => (
            <div className="nb-original-option" key={i}>
              <strong>{LETTERS[i]}. {option.t}{i === q.original.answer && ' · Correct'}</strong>
              <Lines text={option.why} />
            </div>
          ))}
          {q.original.takeaway && (
            <p><strong>Take-home</strong> · <Inline text={q.original.takeaway} /></p>
          )}
        </details>
      )}
      {twoCol && !q.scan && <p className="nb-tip">Tap any option on the left to see why it is right or wrong, and the highlighted words to see why they matter.</p>}
    </section>
  ) : null;

  if (twoCol) {
    return (
      <div className="nb-split">
        <div className="nb-split-l">{question}</div>
        <aside className="nb-split-r" aria-label="Explanation">
          {explanation || (
            <div className="nb-await">
              <div className="nb-await-orb" aria-hidden="true" />
              <h3>{q.scan ? 'Answer key' : 'Explanation'}</h3>
              <p>Choose an answer and press <b>Submit</b> to see {q.scan ? 'the answer key' : 'the explanation'} here.</p>
              <ul className="nb-keys">
                <li><kbd>A</kbd>–<kbd>{LETTERS[q.options.length - 1]}</kbd> choose an option</li>
                <li><kbd>Enter</kbd> submit, then next</li>
                <li><kbd>←</kbd> <kbd>→</kbd> move between questions</li>
              </ul>
            </div>
          )}
        </aside>
      </div>
    );
  }
  return (
    <div className="nb-stack">
      {question}
      {explanation}
    </div>
  );
}

// ── Top bar pieces ──────────────────────────────────────────────────────────
function Progress({ value, tone }) {
  return <div className={`nb-progress${tone ? ` nb-progress--${tone}` : ''}`} aria-hidden="true"><i style={{ width: `${Math.max(0, Math.min(100, value))}%` }} /></div>;
}

// ── A block in progress ─────────────────────────────────────────────────────
function Runner({ recall, form, block, mode, initial, onFinish, onQuit, prefs, update }) {
  const qs = block.questions;
  const learn = mode === 'learn';
  const wide = useWide();
  const runKey = `${RUN_KEY}:${form.id}:${block.id}:${mode}`;
  const [idx, setIdx] = useState(initial?.idx || 0);
  const [answers, setAnswers] = useState(initial?.answers || {});    // qid → option
  const [locked, setLocked] = useState(initial?.locked || {});       // learn: qid → true
  const [flags, setFlags] = useState(initial?.flags || {});          // qid → true
  const [struck, setStruck] = useState(initial?.struck || {});       // qid → { option: true }
  // The clock runs only while the block is on screen: leaving the form (or
  // hiding the tab) pauses it, and resuming picks up where it stopped.
  // `spent` is ms of on-screen time banked before this stretch; older saved
  // runs kept an absolute deadline instead, which kept ticking while away.
  const [startedAt] = useState(() => initial?.startedAt || Date.now());
  const spent = useRef(null);
  if (spent.current == null) {
    const totalMs = qs.length * SECONDS_PER_QUESTION * 1000;
    if (typeof initial?.spent === 'number') spent.current = initial.spent;
    else if (initial?.deadline) spent.current = Math.max(0, Math.min(totalMs - (initial.deadline - Date.now()), totalMs - 60000));
    else spent.current = 0;
  }
  const activeSince = useRef(typeof document !== 'undefined' && document.hidden ? null : Date.now());
  const elapsedMs = () => spent.current + (activeSince.current ? Date.now() - activeSince.current : 0);
  const [now, setNow] = useState(Date.now());
  const [navOpen, setNavOpen] = useState(false);
  const [confirmEnd, setConfirmEnd] = useState(false);
  const [justAnswered, setJustAnswered] = useState(null);           // qid just submitted (animations)
  const [dir, setDir] = useState(1);
  const warned = useRef({});
  const counted = useRef(null);
  if (!counted.current) counted.current = countedQuestions(initial, learn);
  // Daily Activity + Study Time + the live counter (one row per sitting,
  // sent when the run is left or finished). Only questions first answered
  // in this sitting count; a resumed block does not count them twice.
  const study = useStudySession({ mode: formStudyMode(form.id), active: true, subject: form.name });
  const sitting = useRef(new Set());
  const visibleStem = useRef(null);
  const countAnswer = useCallback((question, right) => {
    const { id, stem, labs, stem2, ask } = question;
    study.touch();
    if (counted.current.has(id)) return;
    counted.current.add(id);
    sitting.current.add(id);
    const shown = visibleStem.current;
    study.count(right, [shown?.id === id ? shown.stem : stem, labs, stem2, ask]);
  }, [study]);
  const topRef = useRef(null);

  const q = qs[idx];
  const total = qs.length * SECONDS_PER_QUESTION;
  const elapsed = elapsedMs() / 1000;   // re-read every tick (`now` re-renders)
  const left = learn ? null : total - elapsed;

  // Exam: a choice can still change, so the sitting's correct count follows the current answers.
  useEffect(() => {
    if (learn) return;
    study.setCorrect(qs.filter(x => sitting.current.has(x.id) && answers[x.id] === x.answer).length);
  }, [learn, qs, answers, study]);
  // Moving around and crossing out are activity too (a long vignette is not AFK).
  useEffect(() => { study.touch(); }, [idx, struck, study]);

  // Keep the run on this device.
  useEffect(() => {
    save(runKey, { idx, answers, locked, flags, struck, spent: Math.round(elapsedMs()), startedAt, counted: [...counted.current] });
  }, [runKey, idx, answers, locked, flags, struck, startedAt, Math.floor(now / 5000)]); // eslint-disable-line react-hooks/exhaustive-deps

  const finish = useCallback(() => {
    finished.current = true;
    save(runKey, null);
    sfx.complete();
    onFinish({ answers, flags, seconds: Math.round(elapsedMs() / 1000) });
  }, [runKey, onFinish, answers, flags]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  // Pause while the tab is hidden; bank the time and save on leaving the form.
  const finished = useRef(false);
  const latest = useRef(null);
  latest.current = { idx, answers, locked, flags, struck, startedAt, counted: [...counted.current] };
  useEffect(() => {
    const pause = () => { if (activeSince.current) { spent.current += Date.now() - activeSince.current; activeSince.current = null; } };
    const onVis = () => {
      if (document.hidden) { pause(); if (!finished.current) save(runKey, { ...latest.current, spent: Math.round(spent.current) }); }
      else if (!activeSince.current) activeSince.current = Date.now();
      setNow(Date.now());
    };
    document.addEventListener('visibilitychange', onVis);
    return () => {
      document.removeEventListener('visibilitychange', onVis);
      pause();
      if (!finished.current) save(runKey, { ...latest.current, spent: Math.round(spent.current) });
    };
  }, [runKey]);
  useEffect(() => { if (left != null && left <= 0) finish(); }, [left, finish]);
  // A calm chime at 5 minutes and at 1 minute left.
  useEffect(() => {
    if (left == null) return;
    for (const mark of [300, 60]) {
      if (left <= mark && left > mark - 2 && !warned.current[mark]) { warned.current[mark] = true; sfx.warn(); }
    }
  }, [left]);

  useEffect(() => { topRef.current?.scrollIntoView({ block: 'start' }); }, [idx]);

  const go = useCallback((n) => {
    const to = Math.max(0, Math.min(qs.length - 1, n));
    if (to === idx) return;
    setDir(to > idx ? 1 : -1);
    setIdx(to); setNavOpen(false); setJustAnswered(null);
    sfx.next();
  }, [qs.length, idx]);
  // Choosing a crossed-out option un-crosses it; crossing out the chosen
  // option clears the choice (as on the real exam's interface).
  const choose = (i) => {
    if (!learn) countAnswer(q, i === q.answer);
    setAnswers(a => ({ ...a, [q.id]: i }));
    setStruck(s => (s[q.id]?.[i] ? { ...s, [q.id]: { ...s[q.id], [i]: false } } : s));
  };
  const strike = (i) => {
    const on = !struck[q.id]?.[i];
    setStruck(s => ({ ...s, [q.id]: { ...s[q.id], [i]: on } }));
    if (on && answers[q.id] === i) setAnswers(a => { const n = { ...a }; delete n[q.id]; return n; });
    sfx.strike();
  };
  const submit = useCallback(() => {
    if (answers[q.id] == null || locked[q.id]) return;
    countAnswer(q, answers[q.id] === q.answer);
    setLocked(l => ({ ...l, [q.id]: true }));
    setJustAnswered(q.id);
    if (answers[q.id] === q.answer) sfx.correct(); else sfx.wrong();
  }, [answers, locked, q, countAnswer]);
  const toggleFlag = useCallback(() => { setFlags(f => ({ ...f, [q.id]: !f[q.id] })); sfx.flag(); }, [q.id]);
  const isLocked = learn && !!locked[q.id];

  // Learn: running score and streak (in question order, answered ones only).
  const stats = useMemo(() => {
    let right = 0; let done = 0; let streak = 0;
    for (const x of qs) {
      if (!locked[x.id]) continue;
      done++;
      if (answers[x.id] === x.answer) { right++; streak++; } else streak = 0;
    }
    return { right, done, streak };
  }, [qs, locked, answers]);
  useEffect(() => {
    if (justAnswered && stats.streak >= 3 && answers[justAnswered] === qs.find(x => x.id === justAnswered)?.answer) sfx.sparkle();
  }, [justAnswered]); // eslint-disable-line react-hooks/exhaustive-deps

  // Keyboard: letters choose, Enter submits / moves on, arrows move, Shift+M marks.
  useEffect(() => {
    function onKey(e) {
      if (e.target.closest?.('input, textarea, [role="dialog"]') || e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toUpperCase();
      const n = LETTERS.indexOf(k);
      if (k === 'M' && !learn && (e.shiftKey || n >= q.options.length)) { toggleFlag(); return; }
      if (k.length === 1 && n >= 0 && n < q.options.length && !isLocked) { choose(n); sfx.select(); return; }
      if (e.key === 'Enter') {
        // Enter on a focused control clicks it natively; only the option
        // buttons are taken over (so Enter after a click still submits).
        const ctl = e.target.closest?.('button, summary, [role="button"]');
        if (ctl && !ctl.classList.contains('nb-opt-btn')) return;
        if (ctl) e.preventDefault();
        if (learn && !isLocked) submit();
        else if (idx < qs.length - 1) go(idx + 1);
      } else if (e.key === 'ArrowRight' && (!learn || isLocked)) go(idx + 1);
      else if (e.key === 'ArrowLeft') go(idx - 1);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [q, isLocked, learn, idx, qs.length, go, submit, toggleFlag]); // eslint-disable-line react-hooks/exhaustive-deps

  const answeredCount = qs.filter(x => answers[x.id] != null).length;
  const unanswered = qs.length - answeredCount;
  const lowTime = left != null && left < 300;
  const split = learn && prefs.layout === 'split' && wide;

  return (
    <div className={`nb-run${split ? ' is-split' : ''}`} ref={topRef}>
      <header className="nb-bar">
        <div className="nb-bar-l">
          <button type="button" className="nb-icon-btn" onClick={onQuit} title="Save and exit" aria-label="Save and exit">←</button>
          <div className="nb-bar-title">
            <strong>{form.name} · {block.name}</strong>
            <span className={`nb-mode-chip nb-mode-chip--${mode}`}>{learn ? 'Learn' : 'Exam'}</span>
          </div>
        </div>
        <div className="nb-bar-c">
          <button type="button" className="nb-navtoggle" onClick={() => { setNavOpen(o => !o); sfx.pop(); }} aria-expanded={navOpen}>
            <b>{idx + 1}</b><span>/ {qs.length}</span><span className={`nb-caret${navOpen ? ' is-up' : ''}`} aria-hidden="true">▾</span>
          </button>
        </div>
        <div className="nb-bar-r">
          {learn && stats.done > 0 && (
            <span className="nb-stat" title="Correct so far">
              <span className="nb-stat-acc">{Math.round((stats.right / stats.done) * 100)}%</span>
              {stats.streak >= 2 && <span className="nb-streak" key={stats.streak}>🔥 {stats.streak}</span>}
            </span>
          )}
          {left != null ? (
            <span className={`nb-clock${lowTime ? ' is-low' : ''}`} title="Block time remaining">
              <span className="nb-clock-ring" style={{ '--p': (left / total) * 100 }} aria-hidden="true" />
              {fmtTime(left)}
            </span>
          ) : (
            <span className="nb-clock is-up" title="Time spent">⏱ {fmtTime(elapsed)}</span>
          )}
          {!learn && (
            <button type="button" className={`nb-flag${flags[q.id] ? ' is-on' : ''}`} onClick={toggleFlag} aria-pressed={!!flags[q.id]} title="Mark for review (Shift+M)">
              <span aria-hidden="true">{flags[q.id] ? '🚩' : '⚑'}</span><span className="nb-flag-t">{flags[q.id] ? 'Marked' : 'Mark'}</span>
            </button>
          )}
          <button type="button" className="nb-end-btn" onClick={() => { setConfirmEnd(true); sfx.pop(); }} title="End the block now and review every question">
            <span aria-hidden="true">⏹</span><span className="nb-end-btn-t">End &amp; review</span><span className="nb-end-btn-s">End</span>
          </button>
          <MusicButton />
          <DisplayMenu prefs={prefs} update={update} compact />
        </div>
        <Progress value={left != null ? (left / total) * 100 : ((learn ? stats.done : answeredCount) / qs.length) * 100}
          tone={left != null ? (lowTime ? 'low' : 'time') : 'done'} />
      </header>

      <div className={`nb-grid-wrap${navOpen ? ' is-open' : ''}`}>
        <div className="nb-grid" role="navigation" aria-label="Questions">
          {qs.map((x, i) => {
            const a = answers[x.id];
            let cls = '';
            if (learn && locked[x.id]) cls = a === x.answer ? ' is-right' : ' is-wrong';
            else if (a != null) cls = ' is-done';
            return (
              <button key={x.id} type="button" className={`nb-cell${cls}${i === idx ? ' is-here' : ''}`} onClick={() => go(i)} tabIndex={navOpen ? 0 : -1}>
                {x.sourceNumber ?? i + 1}{flags[x.id] ? <i aria-label="marked">🚩</i> : null}
              </button>
            );
          })}
        </div>
      </div>

      <div className={`nb-stage nb-stage--${dir > 0 ? 'fwd' : 'back'}`} key={q.id}>
        <QuestionView recall={recall} q={q} visibleStem={visibleStem} number={idx + 1} total={qs.length} chosen={answers[q.id]}
          onChoose={choose} locked={isLocked} learn={learn} split={split} justAnswered={justAnswered === q.id}
          prefs={prefs} update={update} struck={struck[q.id]} onStrike={strike} />
      </div>

      <footer className="nb-foot">
        <button type="button" className="nb-btn nb-btn--ghost" onClick={() => go(idx - 1)} disabled={idx === 0}>← Previous</button>
        <span className="nb-foot-mid">{answeredCount}/{qs.length} answered</span>
        {learn && !isLocked ? (
          <button type="button" className="nb-btn nb-btn--go" onClick={submit} disabled={answers[q.id] == null}>Submit answer</button>
        ) : idx < qs.length - 1 ? (
          <button type="button" className="nb-btn nb-btn--go" onClick={() => go(idx + 1)}>Next →</button>
        ) : (
          <button type="button" className="nb-btn nb-btn--go" onClick={() => { setConfirmEnd(true); sfx.pop(); }}>{learn ? 'Finish block' : 'End block'}</button>
        )}
      </footer>
      <div className="nb-foot-2">
        <button type="button" className="nb-link" onClick={onQuit}>Save &amp; exit</button>
        <span className="nb-hint"><kbd>A</kbd>–<kbd>{LETTERS[q.options.length - 1]}</kbd> choose · <kbd>Enter</kbd> {learn ? 'submit / next' : 'next'}{!learn && <> · <kbd>Shift+M</kbd> mark</>}</span>
        <button type="button" className="nb-link" onClick={() => { setConfirmEnd(true); sfx.pop(); }}>End &amp; review</button>
      </div>

      {confirmEnd && (
        <div className="nb-modal" role="dialog" aria-modal="true" aria-labelledby="nb-end-h" onClick={(e) => { if (e.target === e.currentTarget) setConfirmEnd(false); }}>
          <div className="nb-modal-card">
            <div className="nb-modal-icon" aria-hidden="true">{learn ? '🏁' : '⏹'}</div>
            <h3 id="nb-end-h">{unanswered > 0 ? 'End early and review?' : learn ? 'Finish this block?' : 'End this block?'}</h3>
            <div className="nb-end-stats">
              <span><b>{answeredCount}</b> answered</span>
              <span className={unanswered ? 'is-warn' : ''}><b>{unanswered}</b> unanswered</span>
              {!learn && <span><b>{qs.filter(x => flags[x.id]).length}</b> marked</span>}
            </div>
            {unanswered > 0
              ? <p>Unanswered questions count as incorrect in your score. You can still review all {qs.length} questions with their answers, including the ones you did not reach.</p>
              : <p>You will see your score and can review every question with its answer.</p>}
            {!learn && <p className="nb-modal-note">Once the block is ended, you cannot change your answers.</p>}
            <div className="nb-modal-row">
              <button type="button" className="nb-btn nb-btn--ghost" onClick={() => setConfirmEnd(false)}>Keep going</button>
              <button type="button" className="nb-btn nb-btn--go" onClick={finish}>End &amp; review</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Score and review list ───────────────────────────────────────────────────
function useCountUp(target, ms = 1100) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { setV(target); return undefined; }
    let raf; const t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / ms);
      setV(Math.round(target * (1 - (1 - k) ** 3)));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
}

function Results({ recall, form, block, mode, result, onReview, onRetake, onBack, prefs, update }) {
  const qs = block.questions;
  const [filter, setFilter] = useState('all');
  const correct = qs.filter(q => result.answers[q.id] === q.answer).length;
  const pct = Math.round((correct / qs.length) * 100);
  const shown = useCountUp(pct);
  const answered = qs.filter(q => result.answers[q.id] != null).length;
  const skipped = qs.length - answered;
  useEffect(() => { const t = setTimeout(() => (pct >= 70 ? sfx.fanfare() : sfx.complete()), 350); return () => clearTimeout(t); }, [pct]);

  // Accuracy by topic (first part of the topic label).
  const topics = useMemo(() => {
    const m = new Map();
    qs.forEach(q => {
      const t = q.topic.split(' / ')[0];
      const r = m.get(t) || { t, n: 0, ok: 0 };
      r.n++; if (result.answers[q.id] === q.answer) r.ok++;
      m.set(t, r);
    });
    return [...m.values()].sort((a, b) => b.n - a.n || a.t.localeCompare(b.t));
  }, [qs, result]);

  const [ratingFilter, setRatingFilter] = useState('');
  const ratingOf = q => recall?.ratings[q.id] || 'unrated';
  const rows = qs.map((q, i) => ({ q, i, a: result.answers[q.id], ok: result.answers[q.id] === q.answer, flag: !!result.flags?.[q.id] }))
    .filter(r => !ratingFilter || ratingOf(r.q) === ratingFilter)
    .filter(r => filter === 'all' || (filter === 'wrong' && !r.ok && r.a != null) || (filter === 'skip' && r.a == null) || (filter === 'flag' && r.flag));
  const verdict = pct >= 80 ? 'Outstanding' : pct >= 65 ? 'Strong work' : pct >= 50 ? 'Building up' : 'Keep going';

  return (
    <div className="nb-page nb-page--results">
      <div className="nb-topline">
        <button type="button" className="nb-back" onClick={onBack}>← Blocks</button>
        <span className="nb-top-r"><MusicButton /><DisplayMenu prefs={prefs} update={update} /></span>
      </div>
      <div className="nb-score">
        <div className="nb-score-ring" style={{ '--p': shown }}>
          <span><b>{shown}%</b><small>{correct}/{qs.length}</small></span>
        </div>
        <div className="nb-score-body">
          <span className="nb-eyebrow">{form.name} · {block.name} · {mode === 'learn' ? 'Learn' : 'Exam'}</span>
          <h2>{verdict}</h2>
          <p><strong>{correct}</strong> of {qs.length} correct · time {fmtTime(result.seconds)}
            {mode === 'exam' && <> of {fmtTime(qs.length * SECONDS_PER_QUESTION)}</>}</p>
          {skipped > 0 && (
            <p className="nb-early">
              <span aria-hidden="true">⏹</span> Ended early: <strong>{skipped}</strong> unanswered, counted as incorrect.
              {answered > 0 && <> On the {answered} you answered: <strong>{Math.round((correct / answered) * 100)}%</strong>.</>}
            </p>
          )}
          <div className="nb-row">
            <button type="button" className="nb-btn nb-btn--go" onClick={() => onReview(0)}>Review all questions</button>
            <button type="button" className="nb-btn nb-btn--ghost" onClick={onRetake}>Retake</button>
          </div>
        </div>
      </div>

      <section className="nb-topics">
        <h3 className="nb-sec-h">By subject</h3>
        <div className="nb-topic-grid">
          {topics.map((r, i) => (
            <div key={r.t} className="nb-topic-row" style={{ '--i': i }}>
              <span className="nb-topic-name">{r.t}</span>
              <span className="nb-topic-bar"><i style={{ width: `${(r.ok / r.n) * 100}%` }} /></span>
              <span className="nb-topic-n">{r.ok}/{r.n}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="nb-filter" role="group" aria-label="Filter">
        {[['all', 'All'], ['wrong', 'Incorrect'], ...(skipped ? [['skip', `Unanswered (${skipped})`]] : []), ['flag', 'Marked']].map(([id, label]) => (
          <button key={id} type="button" className={filter === id ? 'is-on' : ''} onClick={() => { setFilter(id); sfx.select(); }}>{label}</button>
        ))}
      </div>

      {recall?.signedIn && (
        <label className="nb-rating-filter">Recall
          <select value={ratingFilter} onChange={e => setRatingFilter(e.target.value)}>
            <option value="">All ratings</option>
            {FA_RATING_FILTERS.map(item => (
              <option key={item.key} value={item.key}>{item.label} ({qs.filter(q => ratingOf(q) === item.key).length})</option>
            ))}
          </select>
        </label>
      )}
      <ul className="nb-review-list">
        {rows.map(({ q, i, a, ok, flag }, n) => (
          <li key={q.id} style={{ '--i': n }}>
            <button type="button" onClick={() => onReview(i)} className={ok ? 'is-right' : a == null ? 'is-wrong is-skip' : 'is-wrong'}>
              <span className="nb-rl-n">{q.sourceNumber ?? i + 1}</span>
              <span className="nb-rl-mark" aria-label={ok ? 'correct' : a == null ? 'unanswered' : 'incorrect'}>{ok ? '✓' : a == null ? '–' : '✗'}</span>
              <span className="nb-rl-topic">{q.topic}{flag ? ' 🚩' : ''}
                {recall?.ratings[q.id] && <small> · {FA_RATING_FILTERS.find(item => item.key === ratingOf(q))?.label}</small>}</span>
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

function Review({ recall, form, block, result, start, onBack, prefs, update }) {
  const qs = block.questions;
  const wide = useWide();
  const [idx, setIdx] = useState(start);
  const [navOpen, setNavOpen] = useState(true);
  const topRef = useRef(null);
  useEffect(() => { topRef.current?.scrollIntoView({ block: 'start' }); }, [idx]);
  const go = (n) => { const to = Math.max(0, Math.min(qs.length - 1, n)); if (to !== idx) { setIdx(to); sfx.next(); } };
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest?.('[role="dialog"]')) return;
      if (e.key === 'ArrowRight') go(idx + 1); else if (e.key === 'ArrowLeft') go(idx - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });
  const q = qs[idx];
  const correct = qs.filter(x => result.answers[x.id] === x.answer).length;
  const split = prefs.layout === 'split' && wide;
  return (
    <div className={`nb-run${split ? ' is-split' : ''}`} ref={topRef}>
      <header className="nb-bar">
        <div className="nb-bar-l">
          <button type="button" className="nb-icon-btn" onClick={onBack} title="Back to score" aria-label="Back to score">←</button>
          <div className="nb-bar-title"><strong>{form.name} · {block.name}</strong><span className="nb-mode-chip nb-mode-chip--review">Review</span></div>
        </div>
        <div className="nb-bar-c">
          <button type="button" className="nb-navtoggle" onClick={() => setNavOpen(o => !o)} aria-expanded={navOpen}>
            <b>{idx + 1}</b><span>/ {qs.length}</span><span className={`nb-caret${navOpen ? ' is-up' : ''}`} aria-hidden="true">▾</span>
          </button>
        </div>
        <div className="nb-bar-r">
          <span className="nb-stat"><span className="nb-stat-acc">{correct}/{qs.length}</span></span>
          <MusicButton />
          <DisplayMenu prefs={prefs} update={update} compact />
        </div>
        <Progress value={((idx + 1) / qs.length) * 100} tone="done" />
      </header>
      <div className={`nb-grid-wrap${navOpen ? ' is-open' : ''}`}>
        <div className="nb-grid">
          {qs.map((x, i) => (
            <button key={x.id} type="button" onClick={() => go(i)} tabIndex={navOpen ? 0 : -1}
              className={`nb-cell${result.answers[x.id] === x.answer ? ' is-right' : ' is-wrong'}${i === idx ? ' is-here' : ''}`}>
              {x.sourceNumber ?? i + 1}{result.flags?.[x.id] ? <i aria-label="marked">🚩</i> : null}
            </button>
          ))}
        </div>
      </div>
      <div className="nb-stage nb-stage--fwd" key={q.id}>
        <QuestionView recall={recall} q={q} number={idx + 1} total={qs.length} chosen={result.answers[q.id]} onChoose={() => {}} locked learn split={split}
          prefs={prefs} update={update} />
      </div>
      <footer className="nb-foot">
        <button type="button" className="nb-btn nb-btn--ghost" onClick={() => go(idx - 1)} disabled={idx === 0}>← Previous</button>
        <span className="nb-foot-mid">Review</span>
        {idx < qs.length - 1
          ? <button type="button" className="nb-btn nb-btn--go" onClick={() => go(idx + 1)}>Next →</button>
          : <button type="button" className="nb-btn nb-btn--go" onClick={onBack}>Done</button>}
      </footer>
    </div>
  );
}

// ── CMS Mix: questions drawn from several CMS forms ─────────────────────────
const MIX_ID = 'cms-mix';
const MIX_KEY = 'mv_nbme_mix';
const MIX_COUNTS = [10, 20, 40, 50, 100];

function shuffled(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

function MixBuilder({ folders, onBuild, onBack, prefs, update }) {
  const [cfg, setCfg] = useState(() => {
    const c = load(MIX_KEY, null) || {};
    const known = new Set(CMS_FORMS.map(f => f.id));
    return { forms: (c.forms || []).filter(id => known.has(id)), count: c.count || 40, ratings: c.ratings || [], order: c.order || 'random' };
  });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const mine = useMyFaRatings('cms_forms', true);
  useEffect(() => { save(MIX_KEY, cfg); }, [cfg]);

  const picked = new Set(cfg.forms);
  const chosen = CMS_FORMS.filter(f => picked.has(f.id));
  const pool = chosen.reduce((n, f) => n + (f.count || 0), 0);
  const filtering = cfg.ratings.length > 0;
  const count = Math.max(1, Math.min(cfg.count || 1, pool || 1));
  const set = (patch) => setCfg(c => ({ ...c, ...patch }));
  const toggleForms = (ids, on) => {
    const next = new Set(cfg.forms);
    ids.forEach(id => (on ? next.add(id) : next.delete(id)));
    set({ forms: CMS_FORMS.map(f => f.id).filter(id => next.has(id)) });
    sfx.select();
  };
  const toggleRating = (key) => {
    set({ ratings: cfg.ratings.includes(key) ? cfg.ratings.filter(k => k !== key) : [...cfg.ratings, key] });
    sfx.select();
  };
  const ratedCount = (key) => (key === 'unrated' ? null : Object.values(mine.ratings).filter(r => r === key).length);

  async function build() {
    if (!chosen.length || busy) return;
    setBusy(true); setError('');
    try {
      const loaded = await Promise.all(chosen.map(f => f.load().then(blocks => ({ f, blocks }))));
      let qs = loaded.flatMap(({ f, blocks }) => blocks.flatMap((b, bi) => (b.questions || []).map((q, qi) => ({ ...q, form: f.name, sourceFormId: f.id, sourceRef: `b${bi + 1}-q${qi + 1}` }))));
      if (filtering) qs = qs.filter(q => cfg.ratings.includes(mine.ratings[q.id] || 'unrated'));
      if (!qs.length) { setError('No questions match. Pick more forms or other ratings.'); setBusy(false); return; }
      const pickedQs = shuffled(qs.map((q, i) => ({ q, i }))).slice(0, count);
      if (cfg.order === 'form') pickedQs.sort((a, b) => a.i - b.i);
      const take = pickedQs.map(x => x.q);
      onBuild(take, chosen);
    } catch {
      setError('Could not load the forms. Try again or reload this page.');
      setBusy(false);
    }
  }

  return (
    <>
      <div className="nb-topline">
        <button type="button" className="nb-back" onClick={onBack}>← All forms</button>
        <span className="nb-top-r"><MusicButton /><DisplayMenu prefs={prefs} update={update} /></span>
      </div>
      <header className="nb-hero">
        <span className="nb-hero-badge" aria-hidden="true">🎲</span>
        <span className="nb-eyebrow">CMS Forms · Custom block</span>
        <h1>Mix <span className="nb-grad">CMS Forms</span></h1>
        <StudyExport modes="cms_forms" />
        <p>Pick any CMS forms, choose how many questions you want, and take them as one block in Learn or Exam mode. Recall ratings are shared with the forms themselves.</p>
      </header>

      <section className="nb-mix-sec" aria-labelledby="nb-mix-forms">
        <div className="nb-mix-h">
          <h2 id="nb-mix-forms">1. Forms <small>{chosen.length} picked · {pool} questions</small></h2>
          <span className="nb-mix-all">
            <button type="button" className="nb-link" onClick={() => toggleForms(CMS_FORMS.map(f => f.id), true)}>Select all</button>
            <button type="button" className="nb-link" onClick={() => toggleForms(CMS_FORMS.map(f => f.id), false)} disabled={!chosen.length}>Clear</button>
          </span>
        </div>
        <div className="nb-mix-folders">
          {folders.map(({ id, title, list, icon }) => {
            const ids = list.map(f => f.id);
            const all = ids.every(x => picked.has(x));
            return (
              <fieldset key={id} className="nb-mix-folder">
                <legend>
                  <label className="nb-mix-check">
                    <input type="checkbox" checked={all} ref={el => { if (el) el.indeterminate = !all && ids.some(x => picked.has(x)); }}
                      onChange={() => toggleForms(ids, !all)} />
                    <span aria-hidden="true">{icon}</span> {title}
                  </label>
                </legend>
                {list.map(f => (
                  <label key={f.id} className={`nb-mix-form${picked.has(f.id) ? ' is-on' : ''}`}>
                    <input type="checkbox" checked={picked.has(f.id)} onChange={() => toggleForms([f.id], !picked.has(f.id))} />
                    <span>{f.name.replace(/^.* CMS /, '')}</span>
                    <small>{f.count}</small>
                  </label>
                ))}
              </fieldset>
            );
          })}
        </div>
      </section>

      <section className="nb-mix-sec" aria-labelledby="nb-mix-count">
        <div className="nb-mix-h"><h2 id="nb-mix-count">2. Number of questions</h2></div>
        <div className="nb-mix-count">
          {MIX_COUNTS.map(n => (
            <button key={n} type="button" className={`nb-chip${cfg.count === n ? ' is-on' : ''}`} aria-pressed={cfg.count === n}
              disabled={!!pool && n > pool} onClick={() => { set({ count: n }); sfx.select(); }}>{n}</button>
          ))}
          <button type="button" className={`nb-chip${pool && cfg.count >= pool ? ' is-on' : ''}`} disabled={!pool}
            onClick={() => { set({ count: pool }); sfx.select(); }}>All{pool ? ` (${pool})` : ''}</button>
          <label className="nb-mix-num">Custom
            <input type="number" min="1" max={pool || undefined} value={cfg.count}
              onChange={e => set({ count: Math.max(1, Math.floor(Number(e.target.value) || 1)) })} />
          </label>
        </div>
        <p className="nb-mix-note">Exam time: {fmtTime(count * SECONDS_PER_QUESTION)} (90 seconds a question).</p>
      </section>

      <section className="nb-mix-sec" aria-labelledby="nb-mix-rate">
        <div className="nb-mix-h"><h2 id="nb-mix-rate">3. Only questions I rated <small>optional</small></h2></div>
        {mine.signedIn ? (
          <div className="nb-mix-count">
            {FA_RATING_FILTERS.map(item => {
              const n = ratedCount(item.key);
              return (
                <button key={item.key} type="button" className={`nb-chip${cfg.ratings.includes(item.key) ? ' is-on' : ''}`}
                  aria-pressed={cfg.ratings.includes(item.key)} onClick={() => toggleRating(item.key)}>
                  <span aria-hidden="true">{item.icon}</span> {item.label}{n != null ? ` (${n})` : ''}
                </button>
              );
            })}
          </div>
        ) : <p className="nb-mix-note">Sign in to draw questions by your recall ratings.</p>}
        <p className="nb-mix-note">{filtering ? 'Only questions with one of these ratings are drawn. If fewer match, you get all that match.' : 'No rating filter: any question from the picked forms can be drawn.'}</p>
      </section>

      <section className="nb-mix-sec" aria-labelledby="nb-mix-order">
        <div className="nb-mix-h"><h2 id="nb-mix-order">4. Order</h2></div>
        <div className="nb-mix-count">
          {[['random', 'Shuffled'], ['form', 'Form order']].map(([id, label]) => (
            <button key={id} type="button" className={`nb-chip${cfg.order === id ? ' is-on' : ''}`} aria-pressed={cfg.order === id}
              onClick={() => { set({ order: id }); sfx.select(); }}>{label}</button>
          ))}
        </div>
      </section>

      {error && <p role="alert" className="nb-mix-error">{error}</p>}
      <div className="nb-row nb-mix-go">
        <button type="button" className="nb-btn nb-btn--go" disabled={!chosen.length || busy} onClick={build}>
          {busy ? 'Loading…' : chosen.length ? `Build ${count}-question block` : 'Pick at least one form'} <span aria-hidden="true">→</span>
        </button>
      </div>
    </>
  );
}

// ── Hub ─────────────────────────────────────────────────────────────────────
const CMS_FOLDERS = [
  { id: 'neuro', title: 'Neurology CMS', list: NEUROLOGY_CMS_FORMS, icon: '🧠', description: 'Learn or timed exam' },
  { id: 'neuro-x', title: 'Neurology CMS-Style (Original)', list: NEUROLOGY_ORIGINAL_FORMS, icon: '🧠', description: 'New questions · Learn or timed exam' },
  { id: 'im', title: 'Internal Medicine CMS', list: INTERNAL_MEDICINE_CMS_FORMS, icon: '🩺', description: 'Learn or timed exam' },
  { id: 'psych', title: 'Psychiatry CMS', list: PSYCHIATRY_CMS_FORMS, icon: '🧩', description: 'Learn or timed exam' },
  { id: 'obgyn', title: 'ObGyn CMS', list: OBGYN_CMS_FORMS, icon: '🤰', description: 'Learn or timed exam' },
  { id: 'fm', title: 'Family Medicine CMS', list: FAMILY_MEDICINE_CMS_FORMS, icon: '🏡', description: 'Learn or timed exam' },
  { id: 'surg', title: 'Surgery CMS', list: SURGERY_CMS_FORMS, icon: '🔪', description: 'Learn or timed exam' },
];

function PracticeReference({ reference: { key, editedKey, note, entries } }) {
  if (entries) return (
    <details className="nb-q">
      <summary style={{ cursor: 'pointer' }}>Show supplied answer key{entries.length > 1 ? 's' : ''}</summary>
      {entries.map((entry, i) => (
        <p key={i}>{entries.length === 1 ? 'Supplied key' : i === 0 ? 'Summary key' : 'Detailed key'} · <b>{entry}</b></p>
      ))}
      {entries.length === 2 && entries[0] !== entries[1] && <p>The two entries differ.</p>}
      <p>For review only. The entries are unverified and may be outdated.</p>
    </details>
  );
  return (
    <details className="nb-q">
      <summary style={{ cursor: 'pointer' }}>Show supplied answer and any notes</summary>
      {!editedKey ? <p>Unverified key · <b>{key}</b>. The source marks this key as uncertain.</p>
        : key === editedKey ? <p>Both supplied keys list <b>{key}</b>.</p>
        : <p><strong>Conflicting answers</strong> · Original key {key} · Edited key {editedKey}</p>}
      {note && <><h3 className="nb-sec-h">Historical note from the edited key</h3><p>{note}</p></>}
      <p>For review only. These answers are unverified and may be outdated.</p>
    </details>
  );
}

function UnscoredForm({ form, onBack, onQuest }) {
  const key = 'nb-practice:' + form.id;
  const [progress, setProgress] = useState(() => load(key, {}));
  const [block, setBlock] = useState(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const top = useRef(null);
  const { index = 0, answers = {} } = progress[block?.id] || {};
  const q = block?.practice[index];
  const scanChoices = q?.reference && q?.scan;
  const letter = i => String.fromCharCode(65 + i);
  const totalAnswered = form.blocks.reduce((sum, b) => sum + Object.keys(progress[b.id]?.answers || {}).length, 0);

  useEffect(() => {
    top.current?.scrollIntoView({ block: 'start' });
    setConfirmReset(false);
  }, [block, index]);

  function remember(nextIndex, nextAnswers = answers) {
    const next = { ...progress, [block.id]: { index: nextIndex, answers: nextAnswers } };
    setProgress(next);
    save(key, next);
  }

  return (
    <div ref={top}>
      <div className="nb-topline">
        <button type="button" className="nb-back" onClick={block ? () => setBlock(null) : onBack}>
          ← {block ? form.name : 'All forms'}
        </button>
        <span className="nb-eyebrow">Unscored practice</span>
      </div>
      {!block ? <>
        <header className="nb-hero">
          <h1><span className="nb-grad">{form.name}</span></h1>
          <p>{form.blurb}</p>
          <p>{totalAnswered} of {form.count} answered on this browser · {form.count - totalAnswered} remaining</p>
        </header>
        <div className="nb-cards nb-cards--blocks">
          {form.blocks.map((b, i) => {
            const done = Object.keys(progress[b.id]?.answers || {}).length;
            return (
              <button key={b.id} type="button" className="nb-card is-open" style={{ '--i': i }} onClick={() => setBlock(b)}>
                <span className="nb-card-num">{i + 1}</span>
                <span className="nb-card-name">{b.name}</span>
                <span className="nb-card-sub">{done} of {b.practice.length} answered</span>
                <span className="nb-card-cta">{done === b.practice.length ? 'Review' : progress[b.id] ? 'Resume' : 'Start'} →</span>
              </button>
            );
          })}
        </div>
      </> : <>
        <div className="nb-topline">
          <label>{form.name} · {block.name} · Question{' '}
            <select value={index} onChange={e => remember(Number(e.target.value))}>
              {block.practice.map((item, i) => <option key={item.id} value={i}>
                {item.sourceNumber ?? i + 1} {answers[item.id] == null ? '—' : letter(answers[item.id])}
              </option>)}
            </select> of {block.practice.length}
          </label>
          <span aria-live="polite">{block.practice.length - Object.keys(answers).length} unanswered</span>
        </div>
        <section className="nb-q" aria-label={q.topic}>
          {q.sourceNote && <p className="nb-tip">{q.sourceNote}</p>}
          <p className="nb-stem" style={{ whiteSpace: 'pre-line' }}>{q.stem}</p>
          {q.scan && <OriginalScan key={q.id} q={q} />}
          <ol className="nb-opts" style={scanChoices ? { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(64px, 1fr))' } : undefined}>
            {q.options.map((option, i) => {
              const selected = answers[q.id] === i;
              return (
                <li key={i} className={'nb-opt' + (selected ? ' is-chosen' : '')} style={{ '--i': i }}>
                  <button type="button" className="nb-opt-btn" aria-label={scanChoices ? option.t : undefined} aria-pressed={selected} onClick={() => {
                    const next = { ...answers };
                    if (selected) delete next[q.id];
                    else next[q.id] = i;
                    remember(index, next);
                  }}>
                    <span className="nb-opt-letter">{letter(i)}</span>
                    {!scanChoices && <span className="nb-opt-text">{option.t}</span>}
                  </button>
                </li>
              );
            })}
          </ol>
          <button className="nb-btn nb-btn--ghost" onClick={() => onQuest(block)}>Concept Quest · unscored block</button>
          {q.reference && <PracticeReference key={q.id} reference={q.reference} />}
        </section>
        <div className="nb-topline">
          <button type="button" className="nb-btn nb-btn--ghost" disabled={!index} onClick={() => remember(index - 1)}>← Previous</button>
          {index + 1 < block.practice.length
            ? <button type="button" className="nb-btn nb-btn--go" onClick={() => remember(index + 1)}>Next →</button>
            : <button type="button" className="nb-btn nb-btn--go" onClick={() => setBlock(null)}>Back to blocks</button>}
        </div>
        {confirmReset ? <>
          <p>Clear all selections for {block.name} on this browser?</p>
          <button type="button" className="nb-btn nb-btn--ghost" onClick={() => setConfirmReset(false)}>Cancel</button>
          <button type="button" className="nb-btn nb-btn--danger" onClick={() => { remember(0, {}); setConfirmReset(false); }}>Clear selections</button>
        </> : <button type="button" className="nb-back" onClick={() => setConfirmReset(true)}>Reset block</button>}
      </>}
    </div>
  );
}

export default function Nbme({ onExit }) {
  const step1 = new URLSearchParams(window.location.search).get('step') === '1';
  const exit = onExit || (() => { window.location.href = '/?story=1'; });
  const { prefs, update, theme } = usePrefs();
  const music = useMusic();
  const [form, setForm] = useState(null);
  const forms = useStudyLoader();
  const [blockId, setBlockId] = useState(null);
  const [mode, setMode] = useState(null);
  const [view, setView] = useState(() => (!step1 && new URLSearchParams(window.location.search).get('images') ? 'images' : 'forms')); // forms | blocks | mode | run | results | review | analyze | images | concepts
  const [result, setResult] = useState(null);
  const [reviewStart, setReviewStart] = useState(0);
  const [runSeed, setRunSeed] = useState(0);
  const [scores, setScores] = useState(() => load(SCORE_KEY, {}));
  const [confirmReset, setConfirmReset] = useState(false);
  const [resetDone, setResetDone] = useState(null);       // form name, for the "reset" toast
  const [expandedForm, setExpandedForm] = useState(null);
  const [cmsFolder, setCmsFolder] = useState(() => sessionStorage.getItem('nb_cms_folder') || null);
  useEffect(() => { if (cmsFolder) sessionStorage.setItem('nb_cms_folder', cmsFolder); else sessionStorage.removeItem('nb_cms_folder'); }, [cmsFolder]);
  const [reviewFrom, setReviewFrom] = useState('results'); // where Review's back button goes

  const block = form?.blocks?.find(b => b.id === blockId);
  const isMix = form?.id === MIX_ID;
  const home = isMix ? 'mix' : 'blocks';   // where "back" from a block goes
  const runKey = form && block && mode ? `${RUN_KEY}:${form.id}:${block.id}:${mode}` : null;
  const saved = runKey ? load(runKey, null) : null;

  // The app scrolls #root, not the window.
  useEffect(() => { document.getElementById('root')?.scrollTo?.(0, 0); window.scrollTo(0, 0); }, [view]);

  const nav = (v) => { setView(v); sfx.next(); };

  function openForm(f) {
    forms.open(f, blocks => {
      setForm({ ...f, blocks });
      nav('blocks');
    });
  }

  function begin(m, fresh) {
    if (fresh) save(`${RUN_KEY}:${form.id}:${block.id}:${m}`, null);
    setMode(m); setRunSeed(s => s + 1); nav('run');
  }
  function onFinish(r, m = mode) {
    const key = `${form.id}:${block.id}:${m}`;
    const correct = block.questions.filter(q => r.answers[q.id] === q.answer).length;
    const next = { ...scores, [key]: { correct, total: block.questions.length, at: Date.now() } };
    setScores(next); save(SCORE_KEY, next);
    setResult(r); setView('results');
  }
  /** Everything this device remembers about a form: scores, half-done blocks, analysis entries. */
  function formProgress(f) {
    const runPrefix = `${RUN_KEY}:${f.id}:`;
    const runs = [];
    try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k?.startsWith(runPrefix)) runs.push(k); } } catch { /* none */ }
    const scoreKeys = Object.keys(scores).filter(k => k.startsWith(`${f.id}:`));
    const analysis = Object.keys(load(`${ANALYSIS_KEY}:${f.id}`, {}) || {}).length;
    return { runs, scoreKeys, analysis, any: runs.length + scoreKeys.length + analysis > 0 };
  }
  /** Reset a form so it is as if it was never taken. */
  function resetForm(f) {
    const p = formProgress(f);
    p.runs.forEach(k => save(k, null));
    save(`${ANALYSIS_KEY}:${f.id}`, null);
    const next = Object.fromEntries(Object.entries(scores).filter(([k]) => !k.startsWith(`${f.id}:`)));
    setScores(next); save(SCORE_KEY, next);
    setConfirmReset(false); setResetDone(f.name); sfx.complete();
    setTimeout(() => setResetDone(null), 3200);
  }

  /** End a saved, half-done block without resuming it, and go to its results. */
  function endSaved(m) {
    const k = `${RUN_KEY}:${form.id}:${block.id}:${m}`;
    const s = load(k, null);
    if (!s) return;
    save(k, null); sfx.complete();
    setMode(m);
    onFinish({ answers: s.answers || {}, flags: s.flags || {}, seconds: Math.round(typeof s.spent === 'number' ? s.spent / 1000 : (Date.now() - (s.startedAt || Date.now())) / 1000) }, m);
  }

  const shell = (child) => (
    <MusicCtx.Provider value={music}>
      <div className={`nb nb--t-${theme} nb--fs-${prefs.size}`}>
        <div className="nb-ambient" aria-hidden="true"><span /><span /><span /></div>
        {child}
      </div>
    </MusicCtx.Provider>
  );
  /** Open a mixed block built from several CMS forms. Any saved run of an older mix is dropped. */
  function startMix(questions, picked) {
    ['learn', 'exam', 'quest'].forEach(m => save(`${RUN_KEY}:${MIX_ID}:mix:${m}`, null));
    const names = picked.length > 3 ? `${picked.length} CMS forms` : picked.map(f => f.name).join(', ');
    setForm({
      id: MIX_ID, name: 'CMS Mix', blurb: `${questions.length} questions from ${names}.`,
      blocks: [{ id: 'mix', name: `${questions.length} mixed questions`, questions }],
    });
    setBlockId('mix'); setMode(null); nav('mode');
  }

  // Recall ratings: CMS forms share 'cms_forms' (concise versions and mixes
  // reuse the full form's ids); NBME forms use 'nbme_forms', keyed
  // <form id>-<question id> because question ids repeat across forms.
  const isCms = !!form?.id.startsWith('cms-');
  const ratingId = useCallback(id => (isCms ? String(id) : `${form?.id}-${id}`), [isCms, form?.id]);
  const rawRatings = useFaRatings(isCms ? 'cms_forms' : 'nbme_forms', form && block ? block.questions.map(q => ratingId(q.id)) : []);
  const recall = useMemo(() => {
    if (!form) return null;
    if (isCms) return rawRatings;
    const ratings = {};
    block?.questions.forEach(q => { const r = rawRatings.ratings[ratingId(q.id)]; if (r) ratings[q.id] = r; });
    return { ...rawRatings, ratings, rate: (id, r) => rawRatings.rate(ratingId(id), r) };
  }, [form, isCms, block, rawRatings, ratingId]);
  const shared = { prefs, update };

  if (view === 'run' && block && mode === 'quest') {
    return shell(
      <Suspense fallback={<div className="nb-page" role="status">Loading Concept Quest…</div>}>
        <ConceptQuest key={runSeed} form={form} block={block} storageKey={runKey} prefs={prefs}
          onExit={() => nav(form.unscored ? 'blocks' : 'mode')} Question={QuestionView} Inline={Inline}
          controls={<><MusicButton /><DisplayMenu {...shared} /></>} />
      </Suspense>,
    );
  }
  if (view === 'run' && block) {
    return shell(
      <Runner recall={recall} key={runSeed} form={form} block={block} mode={mode} {...shared}
        initial={saved} onFinish={onFinish} onQuit={() => nav('mode')} />,
    );
  }
  if (view === 'results' && result) {
    return shell(
      <Results recall={recall} form={form} block={block} mode={mode} result={result} {...shared}
        onReview={(i) => { setReviewStart(i); setReviewFrom('results'); nav('review'); }}
        onRetake={() => begin(mode, true)} onBack={() => nav(home)} />,
    );
  }
  if (view === 'review' && result && block) {
    return shell(<Review recall={recall} key={`${block.id}:${reviewStart}`} form={form} block={block} result={result} start={reviewStart} {...shared} onBack={() => nav(reviewFrom)} />);
  }
  if (view === 'mix') {
    return shell(
      <div className="nb-page nb-page--mix">
        <MixBuilder folders={CMS_FOLDERS} {...shared}
          onBack={() => nav('forms')} onBuild={startMix} />
      </div>,
    );
  }
  if (view === 'concepts') {
    return shell(
      <Suspense fallback={<div className="nb-page" role="status">Loading concepts…</div>}>
        <NbmeConcepts step1={step1} forms={step1 ? STEP1_NBME_FORMS : [...NBME_FORMS, ...CMS_FORMS]} onBack={() => nav('forms')}
          topRight={<><MusicButton /><DisplayMenu {...shared} /></>} />
      </Suspense>,
    );
  }
  if (view === 'images') {
    return shell(
      <Suspense fallback={<div className="nb-page"><p className="nbi-note">Loading images…</p></div>}>
        <NbmeImages {...shared} onBack={() => nav('forms')} />
      </Suspense>,
    );
  }
  if (view === 'analyze' && form) {
    return shell(
      <NbmeAnalysis form={form} topRight={<><MusicButton /><DisplayMenu {...shared} /></>} onBack={() => nav('blocks')}
        onReview={(bid, i, entries) => {
          const b = form.blocks.find(x => x.id === bid);
          setBlockId(bid); setResult({ answers: analysisAnswers(b, entries), flags: {} });
          setReviewStart(i); setReviewFrom('analyze'); nav('review');
        }} />,
    );
  }

  return shell(
    <div className="nb-page" key={view}>
      {view === 'forms' && (
        <>
          <div className="nb-topline">
            <button type="button" className="nb-back" onClick={exit}>← Training Grounds</button>
            <span className="nb-top-r"><MusicButton /><DisplayMenu {...shared} /></span>
          </div>
          <header className="nb-hero">
            <span className="nb-hero-badge" aria-hidden="true">📋</span>
            <span className="nb-eyebrow">{step1 ? 'Step 1' : 'Step 2 CK'} · Self-assessment</span>
            <h1>{step1 ? 'NBMEs' : 'NBME/CMS'} <span className="nb-grad">Practice Forms</span></h1>
            <NbmeQuestionExport forms={(step1 ? STEP1_NBME_FORMS : NBME_FORMS).filter(f => !f.unscored)} step={step1 ? 1 : 2} modes={step1 ? 'nbme_forms' : 'nbme_forms,cms_forms'} />
            {step1 ? <p>Study the original questions with instant answer checks, or take a timed block at 90 seconds per question and review your results.</p> : <p>Choose a scored form for timed practice and analysis, or use unscored practice to review questions and supplied keys.</p>}
          </header>
          <button type="button" className="nb-analyze-cta" onClick={() => { forms.cancel(); nav('concepts'); }}>
            <span className="nb-analyze-icon" aria-hidden="true">📊</span>
            <span className="nb-analyze-t">
              <b>Analysis of {step1 ? 'NBMEs & Free 120' : 'NBMEs & CMS forms'}</b>
              <small>Explore repeated concepts, systems, subjects and microbiology{step1 ? ', or compare question banks.' : ' with short practice questions.'}</small>
            </span>
            <span className="nb-analyze-go" aria-hidden="true">→</span>
          </button>
          {!step1 && <button type="button" className="nb-analyze-cta nb-hyimg-cta" onClick={() => { forms.cancel(); nav('images'); }}>
            <span className="nb-analyze-icon" aria-hidden="true">🖼️</span>
            <span className="nb-analyze-t">
              <b>HY NBME Images</b>
              <small>Every high-yield picture from the NBME forms, the CMS forms and the Free 120, each with a question stem. Reveal the answer and rate it, from knowledge gap to long-term memory.</small>
            </span>
            <span className="nb-analyze-go" aria-hidden="true">→</span>
          </button>}
          {forms.error && <p role="alert">{forms.error}</p>}
          <div className={step1 ? undefined : 'nb-home-split'}>
            <section className="nb-col nb-col--nbme" aria-labelledby="nb-h-nbme">
              <h2 id="nb-h-nbme">NBME Forms</h2>
              <div className="nb-cards">
                {(step1 ? STEP1_NBME_FORMS : NBME_FORMS).map((f, i) => (
                  f.load ? (
                    <button key={f.id} type="button" className="nb-card is-open" style={{ '--i': i }} disabled={!!forms.pending}
                      onClick={() => openForm(f)}>
                      <span className="nb-card-chip">{f.unscored ? 'Unscored' : 'Open'}</span>
                      <span className="nb-card-num">{f.badge ?? f.name.replace('NBME ', '')}</span>
                      <span className="nb-card-name">{f.name}</span>
                      <span className="nb-card-sub">{step1 || f.unscored ? (f.blockCount ?? 4) + ' blocks · ' + f.count + ' questions' : Math.ceil(f.count / BLOCK_SIZE) + ' blocks ready'}</span>
                      <span className="nb-card-cta" aria-live="polite">{forms.pending === f.id ? 'Loading…' : 'Open form'} <span aria-hidden="true">→</span></span>
                    </button>
                  ) : (
                    <div key={f.id} className="nb-card is-locked" style={{ '--i': i }} aria-disabled="true">
                      <span className="nb-card-num">{f.badge ?? f.name.replace('NBME ', '')}</span>
                      <span className="nb-card-name">{f.name}</span>
                      <span className="nb-card-sub">🔒 Coming soon</span>
                    </div>
                  )
                ))}
              </div>
            </section>
            {!step1 && <section className="nb-col nb-col--cms" aria-labelledby="nb-h-cms">
              <h2 id="nb-h-cms">CMS Forms</h2>
              <button type="button" className="nb-analyze-cta nb-mix-cta" onClick={() => { forms.cancel(); nav('mix'); }}>
                <span className="nb-analyze-icon" aria-hidden="true">🎲</span>
                <span className="nb-analyze-t">
                  <b>Mix CMS Forms</b>
                  <small>Pick any forms across specialties, choose how many questions, and take them as one block.</small>
                </span>
                <span className="nb-analyze-go" aria-hidden="true">→</span>
              </button>
              {CMS_FOLDERS.map(({ id, title, list, icon, description }) => {
                const open = cmsFolder === id;
                return (
                  <div key={id} className={`nb-folder${open ? ' is-open' : ''}`}>
                    <button type="button" className="nb-folder-head" aria-expanded={open}
                      onClick={() => { forms.cancel(); setExpandedForm(null); setCmsFolder(open ? null : id); sfx.pop(); }}>
                      <span className="nb-folder-icon" aria-hidden="true">{open ? '📂' : '📁'}</span>
                      <span className="nb-analyze-t">
                        <b><span aria-hidden="true">{icon}</span> {title}</b>
                        <small>{list.length} form{list.length === 1 ? '' : 's'} · {description}</small>
                      </span>
                      <span className="nb-folder-caret" aria-hidden="true">›</span>
                    </button>
                    {open && (
                      <div className="nb-folder-body">
                        {list.map(f => {
                          const concise = CMS_CONCISE_FORMS.find(c => c.id === `${f.id}-concise`);
                          const expanded = concise && expandedForm === f.id;
                          return (
                            <div key={f.id}>
                              <button type="button" className="nb-analyze-cta" disabled={!!forms.pending}
                                aria-expanded={expanded}
                                onClick={() => concise ? setExpandedForm(expanded ? null : f.id) : openForm(f)}>
                                <span className="nb-analyze-icon" aria-hidden="true">{icon}</span>
                                <span className="nb-analyze-t">
                                  <b>{f.name}</b>
                                  <small>{f.count} questions{concise && ' · Normal or Concise'}</small>
                                </span>
                                <span className="nb-analyze-go" aria-hidden="true">{expanded ? '−' : concise ? '+' : '→'}</span>
                              </button>
                              {expanded && (
                                <div className="nb-formats" role="group" aria-label={`${f.name} format`}>
                                  {[f, concise].map(version => (
                                    <button key={version.id} type="button" className="nb-analyze-cta"
                                      disabled={!!forms.pending} onClick={() => openForm(version)}>
                                      <span className="nb-analyze-t">
                                        <b>{version === f ? 'Normal' : 'Concise'}</b>
                                        <small aria-live="polite">{forms.pending === version.id ? 'Loading…'
                                          : version === f ? 'Full questions and explanations' : 'Short cases and key points'}</small>
                                      </span>
                                    </button>
                                  ))}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </section>}
          </div>
        </>
      )}

      {view === 'blocks' && form?.unscored && <UnscoredForm key={form.id} form={form} onQuest={b => { setBlockId(b.id); begin('quest', false); }} onBack={() => nav('forms')} />}
      {view === 'blocks' && form && !form.unscored && (
        <>
          <div className="nb-topline">
            <button type="button" className="nb-back" onClick={() => nav('forms')}>← All forms</button>
            <span className="nb-top-r"><MusicButton /><DisplayMenu {...shared} /></span>
          </div>
          <header className="nb-hero">
            <span className="nb-eyebrow">{step1 ? 'Step 1' : 'Step 2 CK'} · Self-assessment</span>
            <h1><span className="nb-grad">{form.name}</span></h1>
            <p>{form.blurb}</p>
          </header>
          {isCms ? <StudyExport modes="cms_forms" step={2} /> :
            <NbmeQuestionExport form={form} step={step1 ? 1 : 2} modes="nbme_forms" />}
          <button type="button" className="nb-analyze-cta" onClick={() => nav('analyze')}>
            <span className="nb-analyze-icon" aria-hidden="true">🔬</span>
            <span className="nb-analyze-t">
              <b>Already took {form.name}? Analyze my results</b>
              <small>Enter your answers, tag each miss (knowledge gap, careless, pattern recognition) and each right answer as high or low confidence, and get your weak spots.</small>
            </span>
            <span className="nb-analyze-go" aria-hidden="true">→</span>
          </button>
          {form.id === 'nbme-s1-30' && <Nbme30Reference scores={form.blocks.map(b => scores[form.id + ':' + b.id + ':exam'])} />}
          {form.blocks.flatMap(b => b.reviewOnly || []).map(q => <SourceReview key={q.id} q={q} />)}
          <div className="nb-cards nb-cards--blocks">
            {form.blocks.map((b, i) => {
              if (!b.questions) {
                return (
                  <div key={b.id} className="nb-card is-locked" style={{ '--i': i }} aria-disabled="true">
                    <span className="nb-card-num">{i + 1}</span>
                    <span className="nb-card-name">{b.name}</span>
                    <span className="nb-card-sub">🔒 Coming soon</span>
                  </div>
                );
              }
              const sL = scores[`${form.id}:${b.id}:learn`];
              const sE = scores[`${form.id}:${b.id}:exam`];
              return (
                <button key={b.id} type="button" className="nb-card is-open" style={{ '--i': i }} onClick={() => { setBlockId(b.id); nav('mode'); }}>
                  <span className="nb-card-num">{i + 1}</span>
                  <span className="nb-card-name">{b.name}</span>
                  <span className="nb-card-sub">{b.questions.length} questions · {fmtTime(b.questions.length * SECONDS_PER_QUESTION)} exam time</span>
                  {(sL || sE) && (
                    <span className="nb-card-scores">
                      {sL && <span className="nb-pill nb-pill--learn">Learn {Math.round((sL.correct / sL.total) * 100)}%</span>}
                      {sE && <span className="nb-pill nb-pill--exam">Exam {Math.round((sE.correct / sE.total) * 100)}%</span>}
                    </span>
                  )}
                  <span className="nb-card-cta">Choose mode <span aria-hidden="true">→</span></span>
                </button>
              );
            })}
          </div>
          {(() => {
            const p = formProgress(form);
            return (
              <div className="nb-reset">
                <button type="button" className="nb-reset-btn" onClick={() => { setConfirmReset(true); sfx.pop(); }} disabled={!p.any}
                  title={p.any ? `Clear all your progress on ${form.name}` : `Nothing to reset on ${form.name} yet`}>
                  <span aria-hidden="true">↺</span> Reset {form.name}
                </button>
                <span className="nb-reset-note">{p.any ? 'Clears scores, half-done blocks and your analysis, as if you never took it.' : 'No progress saved on this form yet.'}</span>
              </div>
            );
          })()}
          {resetDone && <div className="nb-toast" role="status">↺ {resetDone} reset. It is as if you never took it.</div>}
          {confirmReset && (() => {
            const p = formProgress(form);
            const done = p.scoreKeys.length;
            return (
              <div className="nb-modal" role="dialog" aria-modal="true" aria-labelledby="nb-reset-h" onClick={(e) => { if (e.target === e.currentTarget) setConfirmReset(false); }}>
                <div className="nb-modal-card">
                  <div className="nb-modal-icon" aria-hidden="true">↺</div>
                  <h3 id="nb-reset-h">Reset {form.name}?</h3>
                  <p>This clears everything this device remembers about {form.name}:</p>
                  <div className="nb-end-stats">
                    <span><b>{done}</b> block score{done === 1 ? '' : 's'}</span>
                    <span><b>{p.runs.length}</b> half-done block{p.runs.length === 1 ? '' : 's'}</span>
                    <span><b>{p.analysis}</b> analysis entr{p.analysis === 1 ? 'y' : 'ies'}</span>
                  </div>
                  <p className="nb-modal-note">It cannot be undone. Your display settings and other forms are kept.</p>
                  <div className="nb-modal-row">
                    <button type="button" className="nb-btn nb-btn--ghost" onClick={() => setConfirmReset(false)} autoFocus>Cancel</button>
                    <button type="button" className="nb-btn nb-btn--danger" onClick={() => resetForm(form)}>Reset {form.name}</button>
                  </div>
                </div>
              </div>
            );
          })()}
        </>
      )}

      {view === 'mode' && form && block && (
        <>
          <div className="nb-topline">
            <button type="button" className="nb-back" onClick={() => nav(home)}>← {isMix ? 'Mix builder' : form.name}</button>
            <span className="nb-top-r"><MusicButton /><DisplayMenu {...shared} /></span>
          </div>
          <header className="nb-hero">
            <span className="nb-eyebrow">{form.name} · {block.name} · {block.questions.length} questions</span>
            <h1>How do you want to <span className="nb-grad">take it?</span></h1>
          </header>
          {isCms ? <StudyExport modes="cms_forms" step={2} /> :
            <NbmeQuestionExport form={form} block={block} step={step1 ? 1 : 2} modes="nbme_forms" />}
          <div className="nb-modes">
            <div className="nb-mode nb-mode--exam">
              <span className="nb-mode-icon" aria-hidden="true">🧠</span>
              <h2>Concept Quest</h2>
              <p className="nb-mode-sub">Explain your choice, then test the idea again.</p>
              <ul>
                <li>Commit to a choice and your confidence level.</li>
                <li>Compare alternatives, check your reasoning and try a related case when available.</li>
                <li>Earn 2 points for a correct answer and 1 for recall. Replay weak cases.</li>
              </ul>
              <div className="nb-row">
                {load(`${RUN_KEY}:${form.id}:${block.id}:quest`, null) ?
                  <><button className="nb-btn nb-btn--go" onClick={() => begin('quest', false)}>Resume quest</button>
                    <button className="nb-btn nb-btn--ghost" onClick={() => begin('quest', true)}>Start over</button></>
                  : <button className="nb-btn nb-btn--go" onClick={() => begin('quest', true)}>Start quest →</button>}
              </div>
            </div>
            {['learn', 'exam'].map((m, i) => {
              const s = load(`${RUN_KEY}:${form.id}:${block.id}:${m}`, null);
              const isLearn = m === 'learn';
              return (
                <div key={m} className={`nb-mode nb-mode--${m}`} style={{ '--i': i }}>
                  <span className="nb-mode-icon" aria-hidden="true">{isLearn ? '📖' : '⏱️'}</span>
                  <h2>{isLearn ? 'Learn mode' : 'Exam mode'}</h2>
                  <p className="nb-mode-sub">{isLearn ? 'Understand every question, one at a time.' : step1 ? 'Timed Step 1 practice.' : 'Real Step 2 CK conditions.'}</p>
                  {isLearn && step1 ? (
                    <ul>
                      <li>Check your answer immediately and rate your recall.</li>
                      <li>Open the original scan for figures, tables or transcription checks. No time limit.</li>
                      <li>Export rated questions to ChatGPT for tutoring.</li>
                    </ul>
                  ) : isLearn ? (
                    <ul>
                      <li><span aria-hidden="true">✓</span>Answer and explanation right after each question.</li>
                      <li><span aria-hidden="true">✓</span>Tap any option to see why it fits or falls short.</li>
                      <li><span aria-hidden="true">✓</span>Tap highlighted clues in the vignette to see why they matter.</li>
                      <li><span aria-hidden="true">✓</span>Stacked or side-by-side layout. No time limit.</li>
                    </ul>
                  ) : (
                    <ul>
                      <li><span aria-hidden="true">✓</span>90 seconds per question: <strong>{fmtTime(block.questions.length * SECONDS_PER_QUESTION)}</strong> for this block.</li>
                      <li><span aria-hidden="true">✓</span>Move freely and mark questions for review.</li>
                      <li><span aria-hidden="true">✓</span>No answers until you end the block.</li>
                      <li><span aria-hidden="true">✓</span>Ends automatically when time runs out.</li>
                    </ul>
                  )}
                  <div className="nb-row">
                    {s ? (
                      <>
                        <button type="button" className="nb-btn nb-btn--go" onClick={() => begin(m, false)}>
                          Resume <small className="nb-btn-sub">{Object.keys(s.answers || {}).length}/{block.questions.length} answered</small>
                        </button>
                        <button type="button" className="nb-btn nb-btn--ghost" onClick={() => endSaved(m)}>End &amp; review</button>
                        <button type="button" className="nb-btn nb-btn--ghost" onClick={() => begin(m, true)}>Start over</button>
                      </>
                    ) : (
                      <button type="button" className="nb-btn nb-btn--go" onClick={() => begin(m, true)}>Start {isLearn ? 'learning' : 'exam'} <span aria-hidden="true">→</span></button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>,
  );
}
