import TestedElsewhere from './TestedElsewhere';
import { followUps, lessonRuns } from '../hyd/rapid/lesson.mjs';
import { diseasePointRuns } from '../hyd/rapid/diseases/highlights.mjs';
import StudyExport from './StudyExport';
import QuestionNotes from './QuestionNotes';
import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useStudySession } from '../studySession';
import { useStudyActivity } from '../studyPresence';
import { useFaRatings, useMyFaRatings, FA_RATING_GROUPS, FA_RATINGS, FA_RATING_FILTERS } from './FARatings';
import { usePrefs, useMusic, MusicCtx, MusicButton, DisplayMenu } from './nbmeShell';
import { sfx } from '../minigameSfx';
import './Nbme.css';
import './MwRapid.css';

const load = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch { return fallback; } };
const save = (key, v) => { try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* private mode */ } };

const COUNTS = [10, 20, 40, 0];          // 0 = every item in the selection
const CLOCKS = [8, 15, 0];               // seconds per question; 0 = untimed
const ORDERS = [['mix', 'Shuffled'], ['weak', 'Weakest first'], ['new', 'Unseen first']];
const READ_S = 20;                       // seconds the explanation shows before it hides and only the ratings remain
const TAGS = Object.fromEntries(FA_RATINGS.map(t => [t.key, t]));
const WEAK = FA_RATING_GROUPS[0].items.map(t => t.key);   // "Didn't have it"
const REVIEW_TABS = [['fix', 'To fix'], ['missed', 'Missed'], ['unsure', 'Weak ratings'], ['skipped', 'Not reached'], ['all', 'All']];

const today = () => new Date().toLocaleDateString('en-CA');

const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/** Lower = needs more work. Unseen items sit in the middle. */
const strength = (s) => (!s ? 0.5 : (s.c + 1) / (s.a + 2) + (s.l ? 0.15 : -0.15));

/** An item's latest rating ('unrated' when none). `rated` maps id → rating. */
const ratingOf = (rated, id) => rated[id] || 'unrated';

/**
 * Items in the chosen topics and ratings, minus those answered today when
 * asked. No ratings picked means every rating (and unrated).
 */
function poolFor(items, { chapters, skipToday, ratings = [] }, stats, rated = {}) {
  const d = today();
  return items.filter(i => (!chapters.length || chapters.includes(i.chapter))
    && (!ratings.length || ratings.includes(ratingOf(rated, i.id)))
    && !(skipToday && stats[i.id]?.d === d));
}

function buildRun(items, prefs, stats, rated = {}) {
  const { count, order } = prefs;
  let pool = poolFor(items, prefs, stats, rated);
  pool = shuffle(pool);
  if (order === 'weak') pool.sort((x, y) => strength(stats[x.id]) - strength(stats[y.id]));
  if (order === 'new') pool.sort((x, y) => (stats[x.id] || rated[x.id] ? 1 : 0) - (stats[y.id] || rated[y.id] ? 1 : 0));
  const picked = count ? pool.slice(0, count) : pool;
  return picked.map(it => ({ ...it, choices: shuffle(it.choices) }));
}

// Keep authored lines separate. Split multi-sentence notes too, while
// preserving decimals, initials and common abbreviations in clinical text.
function sentenceLines(text) {
  return text.split(/(?<!\b[A-Z]\.)(?<!\b(?:Dr|Mr|Mrs|Ms|St|vs|e\.g|i\.e)\.)(?<=[.!?])\s+(?=[A-Z0-9“])/u);
}

function emphasize(text, item) {
  if (!item) return text;
  return lessonRuns(text, item).map((run, i) => run.highlight
    ? <mark className="mwr-key" key={i}>{run.text}</mark> : run.text);
}

function Sentences({ text, enabled, item }) {
  if (!enabled || !text) return text;
  return sentenceLines(text).map((line, i) => <span className="mwr-sentence" key={i}>{emphasize(line, item)}</span>);
}

function HighYieldPoints({ points, mode }) {
  return (
    <ul className="mwr-hy">
      {points.map((point, i) => (
        <li key={i}>{mode === 'hy_diseases_rapid'
          ? diseasePointRuns(point).map((run, j) => run.highlight ? <mark key={j}>{run.text}</mark> : run.text)
          : point}</li>
      ))}
    </ul>
  );
}

function StudyCard({ item, children, system, onBrowse }) {
  const cards = useMemo(() => system ? followUps(item, system) : [], [item, system]);
  const highlight = system && item;
  const lines = item.hy;
  const split = item.rationaleLines ?? Math.min(2, lines.length - 2);
  // Keep a Concise question and its answer together in one bullet.
  const recall = lines.slice(split);
  const bullets = item.alternativesTitle ? recall : recall.flatMap(sentenceLines);
  return (
    <section className="mwr-lesson" aria-label="Answer explanation">
      <header><h3>{item.alternativesTitle ? item.a : 'Why this answer fits'}</h3>{children}</header>
      {lines.slice(0, split).flatMap(sentenceLines).map((line, i) => <p key={i}>{emphasize(line, highlight)}</p>)}
      <div className="mwr-recall">
        <h3>{!item.alternativesTitle && lines.length - split === 1 ? 'High-yield point' : 'High-yield points'}</h3>
        <ul>{bullets.map((point, i) => <li key={i}>{emphasize(point, highlight)}</li>)}</ul>
      </div>
      {item.alternativesTitle && (
        <section className="hyw-alternatives">
          <h3>{item.alternativesTitle}</h3>
          <dl>
            {Object.entries(item.why).map(([choice, note]) => (
              <div key={choice}><dt>{choice}</dt><dd>{note}</dd></div>
            ))}
          </dl>
        </section>
      )}
      {cards.length > 0 && <TestedElsewhere key={item.id} cards={cards} onBrowse={onBrowse} />}
    </section>
  );
}

export default function RapidGame({ onExit, config }) {
  const { systems: SYSTEMS, itemsFor, mode: MODE, statsKey: STATS, prefsKey: PREFS } = config;
  const { prefs: look, update: setLook, theme } = usePrefs();
  const music = useMusic();
  const [phase, setPhase] = useState('setup');            // setup | run | end
  const [prefs, setPrefs] = useState(() => ({ system: config.defaultSystem, chapters: [], ratings: [], count: 20, clock: 15, order: 'mix', skipToday: false, ...load(PREFS, {}) }));
  const [stats, setStats] = useState(() => load(STATS, {}));
  const [run, setRun] = useState([]);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);             // chosen text, or '' on time-out
  const [log, setLog] = useState([]);                     // { id, right, ms, picked, tag }
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(0);
  const [left, setLeft] = useState(0);
  const [reading, setReading] = useState(false);
  const [readLeft, setReadLeft] = useState(READ_S);     // explanation lock, counts down once answered
  const [open, setOpen] = useState(null);                 // expanded explanation on the end screen
  const [paused, setPaused] = useState(false);            // run frozen: clock, auto-next and keys stop
  // The "why not" note under an option once answered: undefined = the default
  // (the wrong pick's note shows), null = closed, a choice = opened by a click,
  // which holds the explanation clock until it is closed.
  const [note, setNote] = useState(undefined);
  const [ending, setEnding] = useState(false);            // the pause card asks "end and review?"
  const [tab, setTab] = useState('fix');                  // review list on the end screen
  const pausedAt = useRef(0);
  const shownAt = useRef(Date.now());
  const startedAt = useRef(Date.now());

  // A system with `soon: true` is a locked tile (no items yet); a bank may have none open.
  const openSystems = SYSTEMS.filter(s => !s.soon);
  const system = openSystems.find(s => s.id === prefs.system) || openSystems[0] || SYSTEMS[0];
  const lessonSystem = MODE === 'mw_rapid' ? system : null;
  const items = useMemo(() => itemsFor(system.id), [itemsFor, system.id]);
  const chapterName = useMemo(() => Object.fromEntries(system.chapters.map(c => [c.id, c])), [system]);

  // Ratings are saved per question (and re-rating on the review list overwrites).
  const runIds = useMemo(() => run.map(r => r.id), [run]);
  const { rate: saveRating, problem: rateProblem } = useFaRatings(MODE, runIds);
  // Every rating given before, for "Study by rating": the account's (reloaded
  // each time the setup screen opens) over this browser's own copy (stats.r).
  const mine = useMyFaRatings(MODE, phase === 'setup');
  const rated = useMemo(() => {
    const local = Object.fromEntries(Object.entries(stats).filter(([, v]) => v.r).map(([id, v]) => [id, v.r]));
    return { ...local, ...mine.ratings };
  }, [stats, mine.ratings]);

  const study = useStudySession({ mode: MODE, active: phase === 'run' && !paused, subject: system.name });
  useStudyActivity(phase === 'run' && !paused ? config.activityLabel : null, system.name, MODE);

  const setPref = (k, v) => setPrefs(p => { const n = { ...p, [k]: v }; save(PREFS, n); return n; });
  const toggleChapter = (id) => setPref('chapters', prefs.chapters.includes(id) ? prefs.chapters.filter(c => c !== id) : [...prefs.chapters, id]);

  const start = (list) => {
    const r = list || buildRun(items, prefs, stats, rated);
    if (!r.length) return;
    setRun(r); setIdx(0); setPicked(null); setReading(false); setReadLeft(READ_S); setLog([]); setStreak(0); setBest(0); setOpen(null); setPaused(false); setEnding(false); setTab('fix'); setNote(undefined);
    shownAt.current = Date.now(); startedAt.current = Date.now();
    setLeft(prefs.clock);
    setPhase('run');
    study.touch();
  };

  const cur = run[idx];
  const answered = picked !== null;

  // Pause: the time spent paused is not counted against the question.
  const togglePause = useCallback(() => {
    setPaused(p => {
      if (p) { shownAt.current += Date.now() - pausedAt.current; study.touch(); }
      else pausedAt.current = Date.now();
      return !p;
    });
  }, [study]);

  const answer = useCallback((choice) => {
    if (!cur || picked !== null) return;
    const right = choice === cur.a;
    setPicked(choice);
    if (right) sfx.correct(); else sfx.wrong();
    setLog(l => [...l, { id: cur.id, right, ms: Date.now() - shownAt.current, picked: choice, tag: null }]);
    setStreak(s => { const n = right ? s + 1 : 0; setBest(b => Math.max(b, n)); return n; });
    setStats(s => {
      const was = s[cur.id] || { a: 0, c: 0 };
      const n = { ...s, [cur.id]: { a: was.a + 1, c: was.c + (right ? 1 : 0), l: right ? 1 : 0, d: today() } };
      save(STATS, n);
      return n;
    });
    study.count(right, cur.q);
  }, [cur, picked, study]);

  /** Rate an answer (now or on the review list). A "Didn't have it" rating marks the item weak. */
  const rate = useCallback((id, tag) => {
    setLog(l => l.map(e => (e.id === id ? { ...e, tag } : e)));
    saveRating(id, tag);
    const e = log.find(x => x.id === id);
    setStats(s => {
      if (!s[id]) return s;
      const n = { ...s, [id]: { ...s[id], r: tag, ...(e?.right ? { l: WEAK.includes(tag) ? 0 : 1 } : {}) } };
      save(STATS, n);
      return n;
    });
  }, [log, saveRating]);

  const end = useCallback(() => { setPaused(false); setEnding(false); setPhase('end'); study.flush(); }, [study]);

  const next = useCallback(() => {
    if (idx + 1 >= run.length) { end(); return; }
    setIdx(i => i + 1);
    setPicked(null);
    setNote(undefined);
    setReading(false); setReadLeft(READ_S);
    setLeft(prefs.clock);
    shownAt.current = Date.now();
    study.touch();
  }, [idx, run.length, prefs.clock, study, end]);

  // The question clock.
  useEffect(() => {
    if (phase !== 'run' || paused || answered || !prefs.clock) return undefined;
    if (left <= 0) { answer(''); return undefined; }
    const t = setTimeout(() => setLeft(l => Math.round((l - 0.1) * 10) / 10), 100);
    return () => clearTimeout(t);
  }, [phase, paused, answered, left, prefs.clock, answer]);

  // The explanation clock: after READ_S seconds the explanation hides and
  // only the ratings stay. A rating (any time) is the only way on. Frozen
  // while paused.
  const curLog = answered ? log[log.length - 1] : null;
  const canRate = answered;
  const expHidden = answered && readLeft <= 0;
  const noteHeld = typeof note === 'string';
  useEffect(() => {
    if (phase !== 'run' || paused || reading || noteHeld || !answered || readLeft <= 0) return undefined;
    const t = setTimeout(() => setReadLeft(l => Math.max(0, Math.round((l - 0.1) * 10) / 10)), 100);
    return () => clearTimeout(t);
  }, [phase, paused, reading, noteHeld, answered, readLeft]);

  const rateAndNext = useCallback((tag) => {
    if (!cur || !canRate) return;
    rate(cur.id, tag);
    sfx.select();
    next();
  }, [cur, canRate, rate, next]);

  // Keys: 1–4 / A–D answer, 1–6 rate (once unlocked) and move on, P or Escape pauses.
  useEffect(() => {
    if (phase !== 'run') return undefined;
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (k === 'p' || k === 'escape') { e.preventDefault(); setEnding(false); togglePause(); return; }
      if (paused) { if (k === 'enter' || k === ' ') { e.preventDefault(); setEnding(false); togglePause(); } return; }
      if (answered) {                        // rate the answer just given, then move on
        const t = FA_RATINGS['123456'.indexOf(k)];
        if (t && '123456'.includes(k) && canRate) { e.preventDefault(); rateAndNext(t.key); }
        return;
      }
      const n = '1234'.indexOf(k) >= 0 ? '1234'.indexOf(k) : 'abcd'.indexOf(k);
      if (n >= 0 && cur?.choices[n] !== undefined) { e.preventDefault(); answer(cur.choices[n]); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, paused, answered, cur, answer, togglePause, canRate, rateAndNext]);

  const shell = (child) => (
    <MusicCtx.Provider value={music}>
      <div className={`nb nb--t-${theme} nb--fs-${look.size} mwr ${config.rootClass || ''}`}>
        <div className="nb-ambient" aria-hidden="true"><span /><span /><span /></div>
        {child}
      </div>
    </MusicCtx.Provider>
  );
  const tools = <span className="nb-top-r"><MusicButton /><DisplayMenu prefs={look} update={setLook} simple /></span>;

  /* ───────────────────────── setup ───────────────────────── */
  if (phase === 'setup' && !openSystems.length) {
    return shell(
      <div className="mwr-screen">
        <div className="nb-topline">
          <button type="button" className="nb-back" onClick={onExit}>← {config.backLabel}</button>
          {tools}
        </div>
        <header className="nb-hero mwr-hero">
          <span className="nb-hero-badge" aria-hidden="true">{config.badge}</span>
          <span className="nb-eyebrow">{config.eyebrow}</span>
          <h1>{config.title} <span className="nb-grad">{config.titleAccent ?? 'Rapid'}</span></h1>
          <p>{config.tagline}</p>
        </header>
        <section className="mwr-card">
          <h2 className="mwr-h2">Systems</h2>
          <div className="mwr-systems">
            {SYSTEMS.map((s, i) => (
              <div key={s.id} className="mwr-sys is-soon" aria-disabled="true" style={{ '--i': i }}>
                <span className="mwr-sys-icon" aria-hidden="true">{s.icon}</span>
                <span className="mwr-sys-name">{s.name}</span>
                <span className="mwr-sys-sub">🔒 Coming soon</span>
              </div>
            ))}
          </div>
          <p className="mwr-hint mwr-hint--left">The first rapid set for this bank is being written. Until then, the full version has every question.</p>
        </section>
      </div>
    );
  }
  if (phase === 'setup') {
    const chapterItems = (id) => items.filter(i => i.chapter === id);
    const pct = (list) => {
      // Seen = answered in this browser OR rated on the account. Every answer
      // needs a rating to move on, so the account ratings also cover runs done
      // on another device or before this browser's history was cleared.
      // Accuracy can only come from this browser's own answer counts.
      const local = list.filter(i => stats[i.id]);
      const seenN = list.filter(i => stats[i.id] || mine.ratings[i.id]).length;
      const a = local.reduce((n, i) => n + stats[i.id].a, 0);
      const c = local.reduce((n, i) => n + stats[i.id].c, 0);
      return { seen: seenN, acc: a ? Math.round((100 * c) / a) : null };
    };
    const pool = poolFor(items, prefs, stats, rated);
    // Ratings counted within the picked topics, so the chips match what a run would hold.
    const inTopics = items.filter(i => !prefs.chapters.length || prefs.chapters.includes(i.chapter));
    const ratingN = (key) => inTopics.filter(i => ratingOf(rated, i.id) === key).length;
    const toggleRating = (key) => setPref('ratings', prefs.ratings.includes(key) ? prefs.ratings.filter(k => k !== key) : [...prefs.ratings, key]);
    const doneToday = items.filter(i => stats[i.id]?.d === today() && (!prefs.chapters.length || prefs.chapters.includes(i.chapter))).length;
    const runLen = prefs.count ? Math.min(prefs.count, pool.length) : pool.length;
    return shell(
      <div className="mwr-screen">
        <div className="nb-topline">
          <button type="button" className="nb-back" onClick={onExit}>← {config.backLabel}</button>
          {tools}
        </div>
        <header className="nb-hero mwr-hero">
          <span className="nb-hero-badge" aria-hidden="true">{config.badge}</span>
          <span className="nb-eyebrow">{config.eyebrow}</span>
          <h1>{config.title} <span className="nb-grad">{config.titleAccent ?? 'Rapid'}</span></h1>
          <p>{config.tagline}</p>
          <StudyExport modes={MODE} step={config.step} />
        </header>

        <section className="mwr-card">
          <h2 className="mwr-h2">System</h2>
          <div className="mwr-systems">
            {SYSTEMS.map((s, i) => {
              if (s.soon) {
                return (
                  <div key={s.id} className="mwr-sys is-soon" aria-disabled="true" style={{ '--i': i }}>
                    <span className="mwr-sys-icon" aria-hidden="true">{s.icon}</span>
                    <span className="mwr-sys-name">{s.name}</span>
                    <span className="mwr-sys-sub">🔒 Coming soon</span>
                  </div>
                );
              }
              const p = pct(itemsFor(s.id));   // this system's own questions
              const on = s.id === system.id;
              return (
                <button key={s.id} className={`mwr-sys ${on ? 'is-on' : ''}`} style={{ '--i': i }} aria-pressed={on}
                  onClick={() => { setPref('system', s.id); setPref('chapters', []); sfx.select(); }}>
                  <span className="mwr-sys-icon" aria-hidden="true">{s.icon}</span>
                  <span className="mwr-sys-name">{s.name}</span>
                  <span className="mwr-sys-sub">{s.items.length} questions · {p.seen ? `${p.seen} seen` : 'not started'}{p.acc !== null ? ` · ${p.acc}%` : ''}</span>
                  <span className="mwr-sys-bar" aria-hidden="true"><i style={{ width: `${(100 * p.seen) / Math.max(1, s.items.length)}%` }} /></span>
                </button>
              );
            })}
            {openSystems.length === SYSTEMS.length && <div className="mwr-sys is-soon" aria-disabled="true" style={{ '--i': SYSTEMS.length }}>
              <span className="mwr-sys-icon" aria-hidden="true">🔒</span>
              <span className="mwr-sys-name">More systems</span>
              <span className="mwr-sys-sub">Coming soon</span>
            </div>}
          </div>
        </section>

        <section className="mwr-card">
          <h2 className="mwr-h2">Topics <span className="mwr-h2-note">{prefs.chapters.length ? `${prefs.chapters.length} picked` : 'all'}</span></h2>
          <div className="mwr-chips">
            <button className={`mwr-chip ${!prefs.chapters.length ? 'is-on' : ''}`} onClick={() => setPref('chapters', [])}>All topics</button>
            {system.chapters.map(c => {
              const list = chapterItems(c.id);
              if (!list.length) return null;
              const p = pct(list);
              return (
                <button key={c.id} className={`mwr-chip ${prefs.chapters.includes(c.id) ? 'is-on' : ''}`} onClick={() => toggleChapter(c.id)}>
                  <span aria-hidden="true">{c.icon}</span> {c.name}
                  <span className="mwr-chip-n">{p.seen}/{list.length}{p.acc !== null ? ` · ${p.acc}%` : ''}</span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="mwr-card">
          <h2 className="mwr-h2">Study by rating <span className="mwr-h2-note">{prefs.ratings.length ? `${prefs.ratings.length} picked` : 'all'}</span></h2>
          <div className="mwr-chips">
            <button className={`mwr-chip ${!prefs.ratings.length ? 'is-on' : ''}`} onClick={() => setPref('ratings', [])}>All ratings</button>
            {FA_RATING_FILTERS.map(r => {
              const n = ratingN(r.key);
              return (
                <button key={r.key} className={`mwr-chip mwr-t--${r.key} ${prefs.ratings.includes(r.key) ? 'is-on' : ''}`} onClick={() => toggleRating(r.key)}
                  aria-pressed={prefs.ratings.includes(r.key)} disabled={!n && !prefs.ratings.includes(r.key)}>
                  <span aria-hidden="true">{r.icon}</span> {r.label}
                  <span className="mwr-chip-n">{n}</span>
                </button>
              );
            })}
          </div>
          {!mine.signedIn && <p className="mwr-hint mwr-hint--left">Not signed in: only ratings given in this browser are counted.</p>}
        </section>

        <section className="mwr-card mwr-opts">
          <div>
            <h2 className="mwr-h2">Questions</h2>
            <div className="mwr-seg">
              {COUNTS.map(n => <button key={n} className={prefs.count === n ? 'is-on' : ''} onClick={() => setPref('count', n)}>{n || 'All'}</button>)}
            </div>
          </div>
          <div>
            <h2 className="mwr-h2">Clock</h2>
            <div className="mwr-seg">
              {CLOCKS.map(n => <button key={n} className={prefs.clock === n ? 'is-on' : ''} onClick={() => setPref('clock', n)}>{n ? `${n} s` : 'Off'}</button>)}
            </div>
          </div>
          <div>
            <h2 className="mwr-h2">Order</h2>
            <div className="mwr-seg">
              {ORDERS.map(([k, l]) => <button key={k} className={prefs.order === k ? 'is-on' : ''} onClick={() => setPref('order', k)}>{l}</button>)}
            </div>
          </div>
        </section>

        <label className="mwr-skip">
          <input type="checkbox" checked={!!prefs.skipToday} onChange={e => setPref('skipToday', e.target.checked)} />
          <span>Skip questions done today <em>({doneToday} done today{prefs.chapters.length ? ' in these topics' : ''})</em></span>
        </label>

        <button className="mwr-go" onClick={() => start()} disabled={!pool.length}>
          {pool.length ? `Start ${runLen} question${runLen === 1 ? '' : 's'}` : prefs.ratings.length ? 'No questions with these ratings here' : 'All done for today in these topics'}
        </button>
        <p className="mwr-hint">Keys: 1–4 to answer · 1–6 to rate · P to pause. Rate any time to move on; after {READ_S} seconds the explanation hides and only the ratings stay. Tap a wrong option to see why (that pauses the timer).</p>
      </div>
    );
  }

  /* ───────────────────────── end ───────────────────────── */
  if (phase === 'end') {
    const right = log.filter(l => l.right).length;
    const secs = Math.round((Date.now() - startedAt.current) / 1000);
    const avg = log.length ? (log.reduce((n, l) => n + l.ms, 0) / log.length / 1000).toFixed(1) : '0';
    const early = log.length < run.length;
    const byLog = Object.fromEntries(log.map(l => [l.id, l]));
    // Every question in the run, answered or not, in the order it came.
    const rows = run.map((r, i) => ({ ...r, n: i + 1, e: byLog[r.id] || null }));
    const kind = (r) => (!r.e ? 'skipped' : !r.e.right ? 'missed' : WEAK.includes(r.e.tag) ? 'unsure' : 'solid');
    const count = { missed: 0, unsure: 0, skipped: 0, solid: 0 };
    rows.forEach(r => { count[kind(r)]++; });
    const inTab = (r) => tab === 'all' || kind(r) === tab || (tab === 'fix' && kind(r) !== 'solid');
    const shown = rows.filter(inTab);
    const toFix = rows.filter(r => kind(r) !== 'solid');
    // Rating breakdown (answered questions only).
    const bar = [
      ...FA_RATINGS.map(t => [t.key, log.filter(l => l.tag === t.key).length]),
      ['untagged', log.filter(l => !l.tag).length],
    ];
    const label = { untagged: 'Not rated' };
    const tabN = { fix: toFix.length, missed: count.missed, unsure: count.unsure, skipped: count.skipped, all: rows.length };
    return shell(
      <div className="mwr-screen">
        <div className="nb-topline">
          <button type="button" className="nb-back" onClick={() => setPhase('setup')}>← {config.activityLabel}</button>
          {tools}
        </div>
        <header className="nb-hero mwr-hero mwr-hero--end">
          <span className="nb-eyebrow">{system.icon} {system.name}{early ? ` · answered ${log.length} of ${run.length}` : ''}</span>
          <h1>{early ? <>Run <span className="nb-grad">ended early</span></> : <>Run <span className="nb-grad">complete</span></>}</h1>
        </header>
        <div className="mwr-score">
          <div><b>{right}/{log.length}</b><span>correct</span></div>
          <div><b>{log.length ? Math.round((100 * right) / log.length) : 0}%</b><span>score</span></div>
          <div><b>{log.length ? Math.round((100 * count.solid) / log.length) : 0}%</b><span>solid (right, had it)</span></div>
          <div><b>{best}</b><span>best streak</span></div>
          <div><b>{avg} s</b><span>per question</span></div>
          <div><b>{Math.floor(secs / 60)}:{String(secs % 60).padStart(2, '0')}</b><span>total</span></div>
        </div>

        {log.length > 0 && (
          <section className="mwr-card">
            <h2 className="mwr-h2">Your ratings</h2>
            <div className="mwr-rbar" role="img" aria-label={bar.filter(([, n]) => n).map(([k, n]) => `${label[k] || TAGS[k].label}: ${n}`).join(', ')}>
              {bar.map(([k, n]) => n > 0 && <span key={k} className={`mwr-rbar-seg mwr-t--${k}`} style={{ flexGrow: n }} />)}
            </div>
            <ul className="mwr-rlegend">
              {bar.map(([k, n]) => (
                <li key={k} className={n ? '' : 'is-zero'}>
                  <span className={`mwr-dot mwr-t--${k}`} aria-hidden="true" />
                  {label[k] || TAGS[k].label} <b>{n}</b>
                </li>
              ))}
            </ul>
            {bar[bar.length - 1][1] > 0 && <p className="mwr-hint mwr-hint--left">Rate the rest below: it decides what comes back first in "Weakest first".</p>}
            {rateProblem === 'missing_mode' && <p className="mwr-hint mwr-hint--left">Ratings are not saving to your account yet: run {config.migration} in Supabase.</p>}
          </section>
        )}

        <section className="mwr-card">
          <h2 className="mwr-h2">Review</h2>
          <div className="mwr-tabs" role="tablist">
            {REVIEW_TABS.map(([k, l]) => (tabN[k] > 0 || k === 'all') && (
              <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'is-on' : ''} onClick={() => { setTab(k); setOpen(null); }}>
                {l} <span className="mwr-tab-n">{tabN[k]}</span>
              </button>
            ))}
          </div>
          {shown.length === 0 ? <p className="mwr-hint mwr-hint--left">Nothing here: every answer was right and sure. 🎯</p> : (
            <ul className="mwr-missed">
              {shown.map(m => {
                const k = kind(m);
                const opts = m.e ? FA_RATINGS : [];
                return (
                  <li key={m.id} className={`mwr-rv mwr-rv--${k}`}>
                    <button className="mwr-missed-q" onClick={() => setOpen(open === m.id ? null : m.id)} aria-expanded={open === m.id}>
                      <span className="mwr-rv-n">{m.n} · {k === 'skipped' ? 'not reached' : k === 'missed' ? '✗ missed' : k === 'unsure' ? '✓ right, weak rating' : '✓ right'}{m.e?.tag ? ` · ${TAGS[m.e.tag].label}` : ''}</span>
                      <span className="mwr-missed-stem">{m.q}</span>
                      <span className="mwr-missed-a">✓ {m.a}{k === 'missed' && (m.e.picked ? <em> · you: {m.e.picked}</em> : <em> · time ran out</em>)}</span>
                      {config.studyCards ? (
                        <span className="mwr-missed-k">{open === m.id ? 'Hide explanation' : sentenceLines(m.hy[0])[0]}</span>
                      ) : <span className="mwr-missed-k">💡 {m.k}</span>}
                    </button>
                    {open === m.id && (
                      <div className="mwr-missed-x">
                        {k === 'missed' && !m.alternativesTitle && m.e.picked && m.why?.[m.e.picked] && <p><b>Why not {m.e.picked}:</b> <Sentences item={lessonSystem && m} text={m.why[m.e.picked]} enabled={config.studyCards} /></p>}
                        {k === 'missed' && m.e.picked && m.when?.[m.e.picked] && <p className="mwr-fb-when"><b>It would be right if…</b> <Sentences item={lessonSystem && m} text={m.when[m.e.picked]} enabled={config.studyCards} /></p>}
                        {config.studyCards ? <StudyCard item={m} system={lessonSystem} /> : m.hy?.length ? <HighYieldPoints points={m.hy} mode={MODE} /> : m.x && <p>{m.x}</p>}
                      </div>
                    )}
                    {opts.length > 0 && (
                      <div className="mwr-rate mwr-rate--sm" role="group" aria-label="Rate this answer">
                        {opts.map(t => (
                          <button key={t.key} className={`mwr-rate-b mwr-t--${t.key} ${m.e.tag === t.key ? 'is-on' : ''}`} aria-pressed={m.e.tag === t.key}
                            onClick={() => rate(m.id, t.key)} title={t.label}>
                            <span aria-hidden="true">{t.icon}</span> {t.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <div className="mwr-end-btns">
          {toFix.length > 0 && (
            <button className="mwr-go" onClick={() => start(shuffle(toFix.map(({ n: _n, e: _e, ...m }) => ({ ...m, choices: shuffle(m.choices) }))))}>
              Redo {toFix.length} to fix
            </button>
          )}
          <button className="mwr-go mwr-go--alt" onClick={() => start()}>New run</button>
          <button className="mwr-go mwr-go--ghost" onClick={() => setPhase('setup')}>Settings</button>
        </div>
      </div>
    );
  }

  /* ───────────────────────── run ───────────────────────── */
  if (!cur) return null;
  const right = log.filter(l => l.right).length;
  const isRight = answered && picked === cur.a;
  const hasNote = (c) => c !== cur.a && !!(cur.why?.[c] || cur.when?.[c]);
  const noteOn = note === undefined ? (answered && !isRight && picked && !expHidden && hasNote(picked) ? picked : null) : note;
  const ch = chapterName[cur.chapter];
  return shell(
    <div className="mwr-screen mwr-run">
      <div className="mwr-bar">
        <button className="mwr-quit" onClick={() => { if (!paused) togglePause(); setEnding(true); }} aria-label="End run and review" title="End run and review">✕</button>
        <div className="mwr-prog" aria-label={`Question ${idx + 1} of ${run.length}`}>
          <div className="mwr-prog-fill" style={{ width: `${(100 * (idx + (answered ? 1 : 0))) / run.length}%` }} />
        </div>
        <span className="mwr-count">{idx + 1}/{run.length}</span>
        <span className="mwr-pts" title="Correct">✓ {right}</span>
        <span className={`mwr-streak ${streak >= 3 ? 'is-hot' : ''}`} title="Streak">🔥 {streak}</span>
        <button className={`mwr-pause ${paused ? 'is-on' : ''}`} onClick={togglePause}
          aria-pressed={paused} aria-label={paused ? 'Resume' : 'Pause'} title={paused ? 'Resume (P)' : 'Pause (P)'}>
          {paused ? '▶' : '❚❚'}
        </button>
        <span className="mwr-bar-tools">{tools}</span>
      </div>

      {prefs.clock > 0 && (
        <div className="mwr-clock" aria-hidden="true">
          <div className={`mwr-clock-fill ${left <= 3 ? 'is-low' : ''}`} style={{ width: `${(100 * Math.max(0, left)) / prefs.clock}%` }} />
        </div>
      )}

      {paused && (
        <div className="mwr-paused" role="dialog" aria-modal="true" aria-labelledby="mwr-paused-h">
          <div className="mwr-paused-card">
            <span className="mwr-paused-icon" aria-hidden="true">{ending ? '🏁' : '❚❚'}</span>
            <h2 id="mwr-paused-h">{ending ? 'End this run?' : 'Paused'}</h2>
            <p>Answered {log.length} of {run.length} · ✓ {right} · 🔥 {streak}</p>
            <p className="mwr-hint">{ending
              ? `You can review all ${run.length} questions, with answers, including the ${run.length - log.length} you have not reached.`
              : 'The clock is stopped and the question is hidden.'}</p>
            <button className="mwr-go" onClick={() => { setEnding(false); togglePause(); }} autoFocus>{ending ? 'Keep going ▶' : 'Resume ▶'}</button>
            <button className={`mwr-go ${ending ? 'mwr-go--alt' : 'mwr-go--ghost'}`} onClick={end}>End and review</button>
          </div>
        </div>
      )}

      <div className={`mwr-q ${paused ? 'is-paused' : ''}`} key={cur.id} aria-hidden={paused || undefined}>
        {ch && <span className="mwr-q-ch" style={{ '--tint': ch.tint }}>{ch.icon} {ch.name}</span>}
        <p className="mwr-stem">{cur.q}</p>
        <div className="mwr-choices">
          {cur.choices.map((c, i) => {
            let cls = '';
            if (answered) cls = c === cur.a ? 'is-right' : c === picked ? 'is-wrong' : 'is-dim';
            const canNote = answered && hasNote(c);
            return (
              <Fragment key={c}>
                <button className={`mwr-choice ${cls} ${canNote ? 'has-note' : ''} ${noteOn === c ? 'is-open' : ''}`}
                  onClick={() => { if (!answered) answer(c); else if (canNote) setNote(noteOn === c ? null : c); }}
                  disabled={answered && !canNote} aria-expanded={canNote ? noteOn === c : undefined}
                  title={canNote ? (noteOn === c ? 'Hide why' : 'Why not this one? (pauses the timer)') : undefined}>
                  <span className="mwr-key">{'ABCD'[i]}</span>
                  <span>{c}</span>
                  {canNote && <span className="mwr-why-q" aria-hidden="true">?</span>}
                </button>
                {noteOn === c && (
                  <div className="mwr-note" role="note">
                    <div className="mwr-note-h">
                      <span>⊘ Why not {c}</span>
                      <button className="mwr-note-x" onClick={() => setNote(null)} aria-label="Close">✕</button>
                    </div>
                    {cur.why?.[c] && <p><Sentences item={lessonSystem && cur} text={cur.why[c]} enabled={config.studyCards} /></p>}
                    {cur.when?.[c] && <p className="mwr-fb-when"><b>It would be right if…</b> <Sentences item={lessonSystem && cur} text={cur.when[c]} enabled={config.studyCards} /></p>}
                    {noteHeld && !expHidden && <p className="mwr-note-p">❚❚ Timer paused while this is open</p>}
                  </div>
                )}
              </Fragment>
            );
          })}
        </div>

        {answered && (
          <div className={`mwr-fb ${isRight ? 'is-right' : 'is-wrong'}`}>
            <p className="mwr-fb-head">{isRight ? (config.studyCards ? `✓ Correct · ${cur.a}` : '✓ Correct') : picked ? `✗ It's ${cur.a}` : `⏱ Time — it's ${cur.a}`}</p>
            {!expHidden && (config.studyCards ? (
              <StudyCard item={cur} system={lessonSystem} onBrowse={() => setReading(true)}>
                <button type="button" onClick={() => setReading(value => !value)}>
                  {reading ? 'Resume timer' : 'Pause timer'}
                </button>
              </StudyCard>
            ) : (
              <>
                <p className="mwr-fb-k">💡 {cur.k}</p>
                {cur.hy?.length > 0 ? (
                  <div className="mwr-fb-x">
                    <span className="mwr-fb-x-h">High-yield points</span>
                    <HighYieldPoints points={cur.hy} mode={MODE} />
                  </div>
                ) : cur.x && <p className="mwr-fb-why">{cur.x}</p>}
              </>
            ))}
            <QuestionNotes bank={MODE} id={cur.id} question={cur} />
            <div className={`mwr-rate mwr-rate--six ${expHidden ? 'is-due' : ''}`} role="group" aria-label="How well did you know this?">
              <span className="mwr-rate-h">
                {expHidden ? 'Time is up: how well did you know it? Pick one to move on' : reading ? `Timer paused · ${Math.ceil(readLeft)} s left` : (noteHeld ? `Timer paused · close the note to resume (${Math.ceil(readLeft)} s left)` : `Rate any time · explanation hides in ${Math.ceil(readLeft)} s`)}
              </span>
              {!expHidden && (
                <span className="mwr-read" aria-hidden="true"><i style={{ width: `${(100 * (READ_S - readLeft)) / READ_S}%` }} /></span>
              )}
              {FA_RATING_GROUPS.map((g, gi) => (
                <div key={g.label} className="mwr-rate-g">
                  <span className="mwr-rate-gl">{g.label}</span>
                  <div className="mwr-rate-row">
                    {g.items.map((t, i) => {
                      const n = gi * 3 + i + 1;
                      return (
                        <button key={t.key} className={`mwr-rate-b mwr-t--${t.key} ${curLog?.tag === t.key ? 'is-on' : ''}`}
                          onClick={() => rateAndNext(t.key)} title={`${t.label} (key ${n})`}>
                          <span aria-hidden="true">{t.icon}</span> {t.label}<kbd>{n}</kbd>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
              {rateProblem === 'missing_mode' && <span className="mwr-rate-warn">Ratings are not saving to your account yet: run {config.migration} in Supabase.</span>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
