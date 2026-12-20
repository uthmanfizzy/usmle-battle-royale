import StudyExport from './StudyExport';
import QuestionNotes from './QuestionNotes';
import { useEffect, useRef, useState } from 'react';
import { SERVER_URL } from '../serverUrl';
import { sfx } from '../minigameSfx';
import SfxToggle from './SfxToggle';
import { useStudySession } from '../studySession';
import { useFaRatings, useMyFaRatings, FARatingBar, FARatingTally, FA_RATING_FILTERS } from './FARatings';
import { useStudyActivity } from '../studyPresence';
import './FAImages.css';
import './FAHYQs.css';
import './FAAlgorithms.css';

/**
 * FA Clinical Algorithms — Step 2 CK vignettes that walk the flowcharts of
 * First Aid Clinical Algorithms, chapter by chapter (Neurology first).
 *
 * Nothing about the question (algorithm, topic, difficulty) shows until it is
 * answered, so the bar never gives the diagnosis away. After answering, the
 * explanation is laid out the way the algorithm thinks: key clues, the
 * reasoning pathway, the work-up, management, complications, high-yield
 * facts and one educational objective, with the book reference.
 *
 * Tutor mode is untimed; Timed mode gives 90 seconds a question (exam pace).
 * The bank is server code (server/faalgo) — run check.js after edits.
 */

const LETTERS = ['A', 'B', 'C', 'D', 'E'];
const TIMED_SECONDS = 90;
const COUNT_LABEL = { 0: 'All' };
const MODE = 'fa_algorithms';
const DIFF_NAMES = { E: 'Easy', M: 'Moderate', H: 'Hard' };
const TIMED_KEY = 'fa_algo_timed';

// The book's chapters, for the contents column (live ones come from the server).
const ALL_CHAPTERS = [
  ['cardio', 'Cardiology'], ['gi', 'Gastroenterology'], ['heme', 'Hematology-Oncology'], ['endo', 'Endocrinology'],
  ['id', 'Infectious Diseases'], ['renal', 'Nephrology'], ['pulm', 'Pulmonology'], ['rheum', 'Rheumatology'],
  ['derm', 'Dermatology'], ['trauma', 'Trauma Surgery'], ['periop', 'Pre- & Post-Op Care'], ['gisurg', 'GI Surgery'],
  ['endosurg', 'Endocrine Surgery'], ['uro', 'Urology'], ['ent', 'Otolaryngology (ENT)'], ['ortho', 'Orthopedics'],
  ['nsurg', 'Neurosurgery'], ['vasc', 'Vascular Surgery'], ['breast', 'Breast Surgery'], ['ophtho', 'Ophthalmology'],
  ['tx', 'Transplant'], ['anes', 'Anesthesia'], ['peds', 'Pediatrics'], ['obgyn', 'Obstetrics'], ['gyn', 'Gynecology'],
  ['neuro', 'Neurology'], ['psych', 'Psychiatry'], ['biostat', 'Biostatistics, Epidemiology & Ethics'],
].map(([id, name]) => ({ id, name }));

/** **bold** → <strong>. Anything else stays plain text. */
function Bold({ text }) {
  return String(text || '').split('**').map((p, i) => (i % 2 ? <strong key={i}>{p}</strong> : <span key={i}>{p}</span>));
}

/** A field that is either a sentence or a list of points. */
function TextOrList({ value }) {
  if (!value) return null;
  if (Array.isArray(value)) return <ul className="faa-list">{value.map((v, i) => <li key={i}><Bold text={v} /></li>)}</ul>;
  return <p className="faa-p"><Bold text={value} /></p>;
}

function Block({ title, children, className = '' }) {
  return (
    <section className={`faa-block ${className}`}>
      <h3 className="faa-block-head">{title}</h3>
      {children}
    </section>
  );
}

function RunningHeader({ chapter, page, right }) {
  return (
    <header className="fai-run">
      <span className="fai-run-tab"><b>{page}</b><i>ALGORITHMS</i></span>
      <span className="fai-run-band">
        <b>{(chapter || 'First Aid').toUpperCase()}</b>
        <span className="fai-run-sub">▸ CLINICAL ALGORITHMS</span>
        <span className="fai-run-right">{right}</span>
      </span>
    </header>
  );
}

function blockChapters(catalog, chapter, selected) {
  return (catalog?.chapters || []).filter(c => c.count && (chapter === 'mixed'
    ? !selected.length || selected.includes(c.id)
    : c.id === chapter));
}

function blockRatings(ratings, chapters) {
  const prefixes = new Set(chapters.map(c => c.prefix || c.id));
  return Object.keys(ratings || {}).filter(id => prefixes.has(id.split('-')[0]));
}

function Chips({ label, hint, items, on, toggle }) {
  return (
    <div className="fai-setup">
      <span className="fai-setup-label">{label} {hint && <small className="fahq-hint">{hint}</small>}</span>
      <div className="fai-counts" role="group" aria-label={label}>
        {items.map(s => (
          <button key={s.id} type="button" className={`fai-count fahq-sec${on.includes(s.id) ? ' is-on' : ''}`}
            aria-pressed={on.includes(s.id)} disabled={!s.count} onClick={() => toggle(s.id)} title={s.title || s.name}>
            {s.label} <small>{s.count}</small>
          </button>
        ))}
      </div>
    </div>
  );
}

function Opener({ catalog, error, chapter, single, setChapter, sections, setSections, diffs, setDiffs, count, setCount, timed, setTimed, onStart, onExit, mine, byRating, setByRating }) {
  const chapters = catalog?.chapters || [];
  const picked = chapters.find(c => c.id === chapter);
  const mixed = chapter === 'mixed';
  const sources = blockChapters(catalog, chapter, sections);
  const total = sources.reduce((sum, c) => sum + c.count, 0);
  const levels = Object.entries(DIFF_NAMES).map(([id, label]) => ({
    id, label, count: sources.reduce((sum, c) => sum + (c.diffs.find(d => d.id === id)?.count || 0), 0),
  }));
  const rated = blockRatings(mine.ratings, sources);
  const unratedN = Math.max(0, total - rated.length);
  const ratedHere = rated.filter(id => byRating.includes(mine.ratings[id])).length + (byRating.includes('unrated') ? unratedN : 0);
  const secPool = picked && sections.length
    ? picked.sections.filter(s => sections.includes(s.id)).reduce((n, s) => n + s.count, 0) : total;
  const diffPool = diffs.length ? levels.filter(d => diffs.includes(d.id)).reduce((n, d) => n + d.count, 0) : total;
  const estimate = Math.min(secPool, diffPool);
  const filtered = sections.length > 0 || diffs.length > 0 || byRating.length > 0;
  const pool = byRating.length ? Math.min(ratedHere, estimate) : estimate;
  const toggleIn = (set) => (id) => { sfx.select(); set(s => (s.includes(id) ? s.filter(x => x !== id) : [...s, id])); };
  const countFor = (key) => (key === 'unrated' ? unratedN : rated.filter(id => mine.ratings[id] === key).length);
  return (
    <div className="fai-opener">
      <div className="fai-opener-main">
        <button type="button" className="fai-back" onClick={onExit}>← First Aid Journey</button>
        <p className="fai-kicker">STEP 2 CK · FIRST AID CLINICAL ALGORITHMS</p>
        <div className="fai-kicker-rule" />
        <h1 className="fai-title">{mixed ? 'Mixed block' : picked?.name || 'FA Clinical Algorithms'}</h1>
        <StudyExport modes="fa_algorithms" />
        <blockquote className="fai-quote">
          “Every presentation is a fork in the road. Know which branch you are on.”
          <cite>—working the algorithm</cite>
        </blockquote>
        <p className="fai-lede">
          Original NBME-style vignettes built on the flowcharts of First Aid Clinical Algorithms — where the lesion
          is, which test first, what the result means, and the next best step. The algorithm and difficulty stay
          hidden until you answer; then the reasoning is laid out step by step, with the book page to go back to.
        </p>

        <div className="fai-setup">
          <span className="fai-setup-label">BLOCK TYPE</span>
          <div className="fai-counts" role="group" aria-label="Block type">
            {[[single, 'Single chapter'], ['mixed', 'Mixed block']].map(([id, label]) => (
              <button key={label} type="button" className={`fai-count${chapter === id ? ' is-on' : ''}`}
                aria-pressed={chapter === id} onClick={() => {
                  if (chapter !== id) { sfx.select(); setChapter(id); }
                }}>{label}</button>
            ))}
          </div>
        </div>
        {mixed && (
          <Chips label="CHAPTERS" hint="(none picked = all chapters)" on={sections} toggle={toggleIn(setSections)}
            items={chapters.filter(c => c.count).map(c => ({ ...c, label: c.name }))} />
        )}
        {picked && (
          <Chips label="ALGORITHMS" hint="(none picked = the whole chapter)" on={sections} toggle={toggleIn(setSections)}
            items={picked.sections.map(s => ({ ...s, label: s.title }))} />
        )}
        {total > 0 && (
          <Chips label="DIFFICULTY" hint="(none picked = every level)" on={diffs} toggle={toggleIn(setDiffs)}
            items={levels} />
        )}
        {total > 0 && (
          <div className="fai-setup">
            <span className="fai-setup-label">STUDY BY YOUR RATING <small className="fahq-hint">(none picked = every question)</small></span>
            {!mine.signedIn ? (
              <p className="fahq-hint fahq-rate-note">Sign in and rate questions under each explanation — then you can come back to just your Knowledge Gaps.</p>
            ) : mine.problem === 'missing_table' ? (
              <p className="fahq-hint fahq-rate-note">Ratings are not being saved yet (the database table is missing), so there is nothing to filter by.</p>
            ) : (
              <div className="fai-counts" role="group" aria-label="Study by your rating">
                {FA_RATING_FILTERS.map(r => {
                  const n = countFor(r.key);
                  const on = byRating.includes(r.key);
                  return (
                    <button key={r.key} type="button" className={`fai-count fahq-sec fahq-ratef${on ? ' is-on' : ''}`}
                      aria-pressed={on} disabled={!n && !on} onClick={() => toggleIn(setByRating)(r.key)}>
                      <span aria-hidden="true">{r.icon}</span> {r.label} <small>{n}</small>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
        <div className="fai-setup">
          <span className="fai-setup-label">QUESTIONS PER BLOCK</span>
          <div className="fai-counts" role="group" aria-label="Questions per block">
            {(catalog?.counts || [10, 20, 40, 0]).map(n => (
              <button key={n} type="button" className={`fai-count${count === n ? ' is-on' : ''}`}
                aria-pressed={count === n} onClick={() => { sfx.select(); setCount(n); }}>
                {COUNT_LABEL[n] || n}
              </button>
            ))}
          </div>
        </div>
        <div className="fai-setup">
          <span className="fai-setup-label">PACE</span>
          <div className="fai-counts" role="group" aria-label="Pace">
            <button type="button" className={`fai-count${!timed ? ' is-on' : ''}`} aria-pressed={!timed}
              onClick={() => { sfx.select(); setTimed(false); }}>Tutor · untimed</button>
            <button type="button" className={`fai-count${timed ? ' is-on' : ''}`} aria-pressed={timed}
              onClick={() => { sfx.select(); setTimed(true); }}>Timed · {TIMED_SECONDS} s</button>
          </div>
        </div>

        {error && <p className="fai-error">{error}</p>}
        <button type="button" className="fai-start" disabled={!pool} onClick={onStart}>
          {pool ? `Start the block — ${filtered ? 'up to ' : ''}${count && count < pool ? count : pool} questions`
            : !catalog ? 'Loading…' : byRating.length ? 'No questions with that rating here' : 'No questions here yet'}
          <span aria-hidden="true">▸</span>
        </button>
        <p className="fahq-hint faa-draft-note">Draft bank — written from the book's algorithms, not yet clinician-reviewed. Questions marked ⚠ note where guidance has moved on.</p>
        <SfxToggle className="fai-sfx" />
      </div>

      <nav className="fai-toc" aria-label="Chapters">
        {ALL_CHAPTERS.map((c, i) => {
          const live = chapters.find(x => x.id === c.id);
          return (
            <button key={c.id} type="button" disabled={!live}
              className={`fai-toc-row${chapter === c.id ? ' is-on' : ''}${live ? '' : ' is-soon'}`}
              style={{ '--i': i }}
              onClick={() => { sfx.select(); setChapter(c.id); }}>
              <span>▸ {c.name}</span>
              <b>{live ? live.count : 'soon'}</b>
            </button>
          );
        })}
      </nav>
    </div>
  );
}

function Explanation({ q }) {
  return (
    <div className="faa-expl">
      <p className="faa-p faa-lead"><Bold text={q.expl} /></p>
      {q.clues?.length > 0 && (
        <Block title="Key clinical clues">
          <table className="faa-table">
            <tbody>
              {q.clues.map(([finding, meaning], i) => (
                <tr key={i}><td><Bold text={finding} /></td><td><Bold text={meaning} /></td></tr>
              ))}
            </tbody>
          </table>
        </Block>
      )}
      {q.path?.length > 0 && (
        <Block title="Clinical reasoning pathway">
          <ol className="faa-path">
            {q.path.map((s, i) => (
              <li key={i} style={{ '--i': i }}><span><Bold text={s} /></span>{i < q.path.length - 1 && <i aria-hidden="true">↓</i>}</li>
            ))}
          </ol>
        </Block>
      )}
      {q.inv && <Block title="Investigations"><TextOrList value={q.inv} /></Block>}
      {q.mgmt && <Block title="Management"><TextOrList value={q.mgmt} /></Block>}
      {q.comp && <Block title="Complications"><TextOrList value={q.comp} /></Block>}
      {q.table?.head && (
        <Block title={q.table.title || 'Compare'}>
          <div className="faa-table-wrap">
            <table className="faa-table faa-table--grid">
              <thead><tr>{q.table.head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead>
              <tbody>{q.table.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}><Bold text={c} /></td>)}</tr>)}</tbody>
            </table>
          </div>
        </Block>
      )}
      {q.hyf?.length > 0 && (
        <Block title="High-yield facts" className="faa-block--hy">
          <ul className="faa-list">{q.hyf.map((h, i) => <li key={i}><Bold text={h} /></li>)}</ul>
        </Block>
      )}
      <div className="faa-objective"><b>Educational objective</b><Bold text={q.obj} /></div>
      {q.flag && <p className="faa-flag"><b>⚠ Check current guidance:</b> {q.flag}</p>}
      <p className="faa-ref">Reference: {q.ref}</p>
      <div className="faa-meta">
        <span><i>Algorithm</i>{q.sec} {q.section}</span>
        <span><i>Topic</i>{q.topic}</span>
        <span><i>Subtopic</i>{q.sub}</span>
        <span><i>Concept</i>{q.concept}</span>
        <span><i>Type</i>{q.type}</span>
        <span><i>Difficulty</i>{q.diffName}</span>
        <span><i>ID</i>{q.id}</span>
        <span><i>Review</i>{q.review === 'reviewed' ? 'Reviewed' : 'Draft — not clinician-reviewed'}</span>
      </div>
    </div>
  );
}

function QuestionPage({ q, idx, total, correct, onAnswer, onNext, picked, flip, rating, chapterName, timed }) {
  const answered = picked !== null;
  const noteRef = useRef(null);
  const [msLeft, setMsLeft] = useState(TIMED_SECONDS * 1000);
  const answerRef = useRef(onAnswer);
  answerRef.current = onAnswer;
  useEffect(() => {
    if (answered || !timed) return undefined;
    const from = performance.now();
    let done = false;
    const t = setInterval(() => {
      const left = Math.max(0, TIMED_SECONDS * 1000 - (performance.now() - from));
      setMsLeft(left);
      if (left <= 0 && !done) { done = true; clearInterval(t); answerRef.current(-1); }
    }, 200);
    return () => clearInterval(t);
  }, [answered, timed]);
  useEffect(() => {
    function key(e) {
      if (e.target && /^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
      if (!answered && /^[1-5]$/.test(e.key)) onAnswer(Number(e.key) - 1);
      else if (answered && e.key === 'Enter') { e.preventDefault(); onNext(); }
    }
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [answered, onAnswer, onNext]);
  useEffect(() => {
    if (answered) setTimeout(() => noteRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 250);
  }, [answered]);

  const right = answered && picked === q.correct;
  const frac = msLeft / (TIMED_SECONDS * 1000);
  return (
    <div className={`fai-page${flip ? ' is-turning' : ''}`}>
      {/* Before answering the bar names only the chapter — the algorithm would give the diagnosis away. */}
      <div className="fai-sectionbar">▸ {answered ? `${q.sec} ${q.section}`.toUpperCase() : `${chapterName.toUpperCase()} — QUESTION ${idx + 1}`}</div>
      <div className="fai-grid">
        <div className="fai-left">
          <h2 className="fai-heading">Question {idx + 1}</h2>
          <div className="fai-stats">
            <span><i>CORRECT</i><b>{correct}/{idx + (answered ? 1 : 0)}</b></span>
            <span><i>BLOCK</i><b>{idx + 1}/{total}</b></span>
            {answered && <span><i>BOOK</i><b>p. {q.page}</b></span>}
          </div>
          {timed && (
            <div className={`fai-ribbon${frac < 0.25 && !answered ? ' is-low' : ''}`} aria-label={`${Math.ceil(msLeft / 1000)} seconds left`}>
              <span style={{ height: `${Math.max(0, frac) * 100}%` }} />
              <b>{answered ? '—' : Math.ceil(msLeft / 1000)}</b>
            </div>
          )}
        </div>
        <div className="fai-main">
          <p className="fahq-stem">{q.stem}</p>
          <p className="faa-ask">{q.ask}</p>
          <div className="fai-table" role="group" aria-label="Options">
            <div className="fai-th"><span>OPTION</span><span>ANSWER</span></div>
            {q.options.map((o, i) => {
              let cls = '';
              if (answered) {
                if (i === q.correct) cls = ' is-right';
                else if (i === picked) cls = ' is-wrong';
                else cls = ' is-dim';
              }
              return (
                <button key={o} type="button" className={`fai-row${cls}`} style={{ '--i': i }}
                  disabled={answered} onClick={() => onAnswer(i)}>
                  <span className="fai-row-key">{LETTERS[i]}<small>{i + 1}</small></span>
                  <span className="fai-row-text"><span className="fai-ink">{o}</span></span>
                  {answered && i === q.correct && <span className="fai-mark fai-mark--tick" aria-label="correct">✓</span>}
                  {answered && i === picked && i !== q.correct && <span className="fai-mark fai-mark--cross" aria-label="your answer">✗</span>}
                </button>
              );
            })}
          </div>
          {answered && (
            <aside ref={noteRef} className={`fai-note faa-note${right ? ' is-right' : ' is-wrong'}`}>
              <span className="fai-note-head">{right ? 'Correct' : picked === -1 ? "Time's up" : 'Not quite'} — {LETTERS[q.correct]}. {q.options[q.correct]}</span>
              <Explanation q={q} />
              <QuestionNotes bank={MODE} id={q.id} question={{ ...q, stem: `${q.stem} ${q.ask}` }} source="FA Clinical Algorithms" />
              <FARatingBar questionId={q.id} current={rating.ratings[q.id]} onRate={rating.rate}
                onNext={onNext} problem={rating.problem} signedIn={rating.signedIn} mode={rating.mode} />
              <button type="button" className="fai-next" onClick={onNext}>
                {idx + 1 >= total ? 'Close the book' : 'Next question'} <span aria-hidden="true">▸</span>
              </button>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}

function NotesPage({ results, onAgain, onExit, tally }) {
  const right = results.filter(r => r.right).length;
  const pct = results.length ? Math.round((right / results.length) * 100) : 0;
  const group = (key) => {
    const out = {};
    results.forEach(r => {
      const s = (out[key(r.q)] ||= { right: 0, total: 0 });
      s.total += 1; if (r.right) s.right += 1;
    });
    return out;
  };
  const byDiff = group(q => DIFF_NAMES[q.diff] || q.diff);
  const bySection = group(q => q.section);
  const missed = results.filter(r => !r.right);
  const Bars = ({ data }) => (
    <div className="fahq-sections">
      {Object.entries(data).map(([s, v]) => (
        <span key={s}><i>{s}</i><b>{v.right}/{v.total}</b><em style={{ width: `${(v.right / v.total) * 100}%` }} /></span>
      ))}
    </div>
  );
  return (
    <div className="fai-page fai-notes">
      <div className="fai-sectionbar">▸ NOTES</div>
      <div className="fai-notes-grid">
        <div className="fai-notes-score">
          <span className="fai-kicker">YOUR BLOCK</span>
          <b className="fai-big">{pct}%</b>
          <span className="fai-notes-line">{right} of {results.length} correct</span>
          <span className="faa-bars-head">By difficulty</span>
          <Bars data={byDiff} />
          <span className="faa-bars-head">By algorithm</span>
          <Bars data={bySection} />
          {tally}
          <div className="fai-notes-actions">
            <button type="button" className="fai-start" onClick={onAgain}>Another block <span aria-hidden="true">▸</span></button>
            <button type="button" className="fai-back" onClick={onExit}>← First Aid Journey</button>
          </div>
        </div>
        <div className="fai-ruled">
          {missed.length ? (
            <>
              <span className="fai-ruled-head">Walk these algorithms again</span>
              {missed.map((r, i) => (
                <div key={r.q.id} className="fai-ruled-row fahq-ruled-row" style={{ '--i': i }}>
                  <span className="fahq-page">p. {r.q.page}</span>
                  <span>
                    <b>{r.q.options[r.q.correct]}</b>
                    <small>{r.q.section} — {r.q.obj}</small>
                  </span>
                </div>
              ))}
            </>
          ) : (
            <span className="fai-ruled-head">Every question right. Not a single branch missed.</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function FAAlgorithms({ onExit }) {
  const exit = onExit || (() => { window.location.href = '/?story=fa'; });
  const [catalog, setCatalog] = useState(null);
  const [error, setError] = useState('');
  const [single, setSingle] = useState('neuro');
  const [mixed, setMixed] = useState(false);
  const chapter = mixed ? 'mixed' : single;
  function setChapter(id) {
    setMixed(id === 'mixed');
    if (id !== 'mixed') setSingle(id);
    setSections([]);
    setError('');
  }
  const [sections, setSections] = useState([]);
  const [diffs, setDiffs] = useState([]);
  const [count, setCount] = useState(20);
  const [timed, setTimedState] = useState(() => { try { return localStorage.getItem(TIMED_KEY) === '1'; } catch { return false; } });
  const setTimed = (v) => { setTimedState(v); try { localStorage.setItem(TIMED_KEY, v ? '1' : '0'); } catch { /* private mode */ } };
  const [phase, setPhase] = useState('opener');
  const [qs, setQs] = useState([]);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [results, setResults] = useState([]);
  const [flip, setFlip] = useState(false);
  const [byRating, setByRating] = useState([]);
  const mine = useMyFaRatings(MODE, phase === 'opener');
  const study = useStudySession({ mode: MODE, active: phase === 'run', subject: chapter });
  useStudyActivity(phase === 'run' ? 'FA Clinical Algorithms' : null, null, MODE);
  useEffect(() => { if (phase === 'notes') study.flush(); }, [phase]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    fetch(`${SERVER_URL}/api/fa-algo/catalog`)
      .then(r => r.json())
      .then(d => setCatalog(d))
      .catch(() => setError('Could not reach the library. Check your connection and try again.'));
  }, []);

  const liveChapter = (catalog?.chapters || []).find(c => c.id === chapter);

  async function start() {
    setError('');
    try {
      const unrated = byRating.includes('unrated');
      const rated = blockRatings(mine.ratings, blockChapters(catalog, chapter, sections));
      const ids = rated.filter(id => byRating.includes(mine.ratings[id]));
      if (byRating.length && !unrated && !ids.length) throw new Error('No questions in this selection have that rating yet.');
      const r = await fetch(`${SERVER_URL}/api/fa-algo/run`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chapter, count, ...(mixed ? { chapters: sections } : { sections }),
          diffs, ids, unrated, rated: unrated ? rated : [],
        }),
      });
      const d = await r.json();
      if (!d.questions?.length) throw new Error(byRating.length || sections.length || diffs.length ? 'No questions match those filters.' : 'No questions came back.');
      study.flush();
      study.touch();
      setQs(d.questions); setIdx(0); setPicked(null); setResults([]);
      setPhase('run');
      window.scrollTo(0, 0);
    } catch (err) { setError(err.message); }
  }

  const q = qs[idx];
  const rating = useFaRatings(MODE, phase === 'opener' ? null : qs.map(x => x.id));
  const correct = results.filter(r => r.right).length;

  function answer(i) {
    if (!q || picked !== null) return;
    setPicked(i);
    const right = i === q.correct;
    if (right) sfx.correct(); else sfx.wrong();
    setResults(rs => [...rs, { q, right }]);
    study.count(right, [q.stem, q.ask]);
  }

  function next() {
    study.touch();
    if (idx + 1 >= qs.length) { sfx.fanfare(); setPhase('notes'); window.scrollTo(0, 0); return; }
    sfx.next();
    setFlip(true);
    setTimeout(() => {
      setIdx(i => i + 1); setPicked(null); setFlip(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 420);
  }

  const chapterName = mixed ? 'Mixed block' : liveChapter?.name || 'Neurology';
  const [firstPage, lastPage] = liveChapter?.pages || ['—', '—'];
  return (
    <div className="fai fahq faa">
      <RunningHeader chapter={chapterName} page={phase === 'run' && q ? (picked !== null ? q.page : '—') : phase === 'notes' ? lastPage : firstPage}
        right={phase === 'run' ? <button type="button" className="fai-run-quit" onClick={() => setPhase('notes')}>Close book</button> : null} />
      <main className="fai-sheet">
        {phase === 'opener' && (
          <Opener catalog={catalog} error={error} chapter={chapter} single={single} setChapter={setChapter}
            sections={sections} setSections={setSections} diffs={diffs} setDiffs={setDiffs}
            count={count} setCount={setCount} timed={timed} setTimed={setTimed}
            onStart={start} onExit={exit} mine={mine} byRating={byRating} setByRating={setByRating} />
        )}
        {phase === 'run' && q && (
          <QuestionPage key={q.id} q={q} idx={idx} total={qs.length} correct={correct} chapterName={chapterName}
            picked={picked} flip={flip} onAnswer={answer} onNext={next} rating={rating} timed={timed} />
        )}
        {phase === 'notes' && <NotesPage results={results} tally={<FARatingTally ids={results.map(r => r.q.id)} ratings={rating.ratings} />} onAgain={() => setPhase('opener')} onExit={exit} />}
      </main>
    </div>
  );
}
