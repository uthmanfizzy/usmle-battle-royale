import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { RAPID_SYSTEMS, rapidItems } from '../hyd/rapid';
import { useStudySession } from '../studySession';
import { useStudyActivity } from '../studyPresence';
import './MwRapid.css';

/**
 * Medworld Rapid: the MW Concise cases cut to one concept each — a one-line
 * stem, four short choices, then the takeaway. Built for volume: a run of 20
 * takes a few minutes. Per-item stats stay in this browser; each run reports
 * its questions and active time to Daily Activity (mode "mw_rapid").
 */
const STATS = 'mv_mwr_stats_v1';
const PREFS = 'mv_mwr_prefs_v1';
const load = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch { return fallback; } };
const save = (key, v) => { try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* private mode */ } };

const COUNTS = [10, 20, 40, 0];          // 0 = every item in the selection
const CLOCKS = [8, 15, 0];               // seconds per question; 0 = untimed
const ORDERS = [['mix', 'Shuffled'], ['weak', 'Weakest first'], ['new', 'Unseen first']];
const AUTO_NEXT_MS = 1800;               // after a right answer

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

/** Items in the chosen topics, minus those answered today when asked. */
function poolFor(items, { chapters, skipToday }, stats) {
  const d = today();
  return items.filter(i => (!chapters.length || chapters.includes(i.chapter)) && !(skipToday && stats[i.id]?.d === d));
}

function buildRun(items, prefs, stats) {
  const { count, order } = prefs;
  let pool = poolFor(items, prefs, stats);
  pool = shuffle(pool);
  if (order === 'weak') pool.sort((x, y) => strength(stats[x.id]) - strength(stats[y.id]));
  if (order === 'new') pool.sort((x, y) => (stats[x.id] ? 1 : 0) - (stats[y.id] ? 1 : 0));
  const picked = count ? pool.slice(0, count) : pool;
  return picked.map(it => ({ ...it, choices: shuffle(it.choices) }));
}

export default function MwRapid({ onExit }) {
  const [phase, setPhase] = useState('setup');            // setup | run | end
  const [prefs, setPrefs] = useState(() => ({ system: 'immuno', chapters: [], count: 20, clock: 15, order: 'mix', skipToday: false, ...load(PREFS, {}) }));
  const [stats, setStats] = useState(() => load(STATS, {}));
  const [run, setRun] = useState([]);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);             // chosen text, or '' on time-out
  const [log, setLog] = useState([]);                     // { id, right, ms, picked }
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(0);
  const [left, setLeft] = useState(0);
  const [open, setOpen] = useState(null);                 // expanded explanation on the end screen
  const [paused, setPaused] = useState(false);            // run frozen: clock, auto-next and keys stop
  const pausedAt = useRef(0);
  const shownAt = useRef(Date.now());
  const startedAt = useRef(Date.now());

  const system = RAPID_SYSTEMS.find(s => s.id === prefs.system) || RAPID_SYSTEMS[0];
  const items = useMemo(() => rapidItems(system.id), [system.id]);
  const chapterName = useMemo(() => Object.fromEntries(system.chapters.map(c => [c.id, c])), [system]);

  const study = useStudySession({ mode: 'mw_rapid', active: phase === 'run' && !paused, subject: system.name });
  useStudyActivity(phase === 'run' && !paused ? 'Medworld Rapid' : null, system.name, 'mw_rapid');

  const setPref = (k, v) => setPrefs(p => { const n = { ...p, [k]: v }; save(PREFS, n); return n; });
  const toggleChapter = (id) => setPref('chapters', prefs.chapters.includes(id) ? prefs.chapters.filter(c => c !== id) : [...prefs.chapters, id]);

  const start = (list) => {
    const r = list || buildRun(items, prefs, stats);
    if (!r.length) return;
    setRun(r); setIdx(0); setPicked(null); setLog([]); setStreak(0); setBest(0); setOpen(null); setPaused(false);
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
    setLog(l => [...l, { id: cur.id, right, ms: Date.now() - shownAt.current, picked: choice }]);
    setStreak(s => { const n = right ? s + 1 : 0; setBest(b => Math.max(b, n)); return n; });
    setStats(s => {
      const was = s[cur.id] || { a: 0, c: 0 };
      const n = { ...s, [cur.id]: { a: was.a + 1, c: was.c + (right ? 1 : 0), l: right ? 1 : 0, d: today() } };
      save(STATS, n);
      return n;
    });
    study.count(right);
  }, [cur, picked, study]);

  const next = useCallback(() => {
    if (idx + 1 >= run.length) { setPaused(false); setPhase('end'); study.flush(); return; }
    setIdx(i => i + 1);
    setPicked(null);
    setLeft(prefs.clock);
    shownAt.current = Date.now();
    study.touch();
  }, [idx, run.length, prefs.clock, study]);

  // The question clock.
  useEffect(() => {
    if (phase !== 'run' || paused || answered || !prefs.clock) return undefined;
    if (left <= 0) { answer(''); return undefined; }
    const t = setTimeout(() => setLeft(l => Math.round((l - 0.1) * 10) / 10), 100);
    return () => clearTimeout(t);
  }, [phase, paused, answered, left, prefs.clock, answer]);

  // A right answer moves on by itself; a wrong one waits to be read.
  const lastRight = answered && picked === cur?.a;
  useEffect(() => {
    if (phase !== 'run' || paused || !lastRight) return undefined;
    const t = setTimeout(next, AUTO_NEXT_MS);
    return () => clearTimeout(t);
  }, [phase, paused, lastRight, next]);

  // Keys: 1–4 / A–D answer, Enter or Space moves on, P or Escape pauses.
  useEffect(() => {
    if (phase !== 'run') return undefined;
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      if (k === 'p' || k === 'escape') { e.preventDefault(); togglePause(); return; }
      if (paused) { if (k === 'enter' || k === ' ') { e.preventDefault(); togglePause(); } return; }
      const n = '1234'.indexOf(k) >= 0 ? '1234'.indexOf(k) : 'abcd'.indexOf(k);
      if (!answered && n >= 0 && cur?.choices[n] !== undefined) { e.preventDefault(); answer(cur.choices[n]); }
      else if (answered && (k === 'enter' || k === ' ')) { e.preventDefault(); next(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, paused, answered, cur, answer, next, togglePause]);

  /* ───────────────────────── setup ───────────────────────── */
  if (phase === 'setup') {
    const chapterItems = (id) => items.filter(i => i.chapter === id);
    const pct = (list) => {
      const seen = list.filter(i => stats[i.id]);
      const a = seen.reduce((n, i) => n + stats[i.id].a, 0);
      const c = seen.reduce((n, i) => n + stats[i.id].c, 0);
      return { seen: seen.length, acc: a ? Math.round((100 * c) / a) : null };
    };
    const pool = poolFor(items, prefs, stats);
    const doneToday = items.filter(i => stats[i.id]?.d === today() && (!prefs.chapters.length || prefs.chapters.includes(i.chapter))).length;
    const runLen = prefs.count ? Math.min(prefs.count, pool.length) : pool.length;
    const all = pct(items);
    return (
      <div className="mwr-screen">
        <button className="mwr-back" onClick={onExit}>← Medworld</button>
        <header className="mwr-head">
          <h1 className="mwr-title"><span aria-hidden="true">⚡</span> Medworld Rapid</h1>
          <p className="mwr-tag">One concept per question. Read, answer, take the point, move on.</p>
        </header>

        <section className="mwr-card">
          <h2 className="mwr-h2">System</h2>
          <div className="mwr-systems">
            {RAPID_SYSTEMS.map(s => (
              <button key={s.id} className={`mwr-sys ${s.id === system.id ? 'is-on' : ''}`} onClick={() => { setPref('system', s.id); setPref('chapters', []); }}>
                <span className="mwr-sys-icon" aria-hidden="true">{s.icon}</span>
                <span className="mwr-sys-name">{s.name}</span>
                <span className="mwr-sys-sub">{s.items.length} questions · {all.seen} seen{all.acc !== null ? ` · ${all.acc}%` : ''}</span>
              </button>
            ))}
            <div className="mwr-sys is-soon" aria-disabled="true">
              <span className="mwr-sys-icon" aria-hidden="true">🔒</span>
              <span className="mwr-sys-name">More systems</span>
              <span className="mwr-sys-sub">Coming soon</span>
            </div>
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
          {pool.length ? `Start ${runLen} question${runLen === 1 ? '' : 's'}` : 'All done for today in these topics'}
        </button>
        <p className="mwr-hint">Keys: 1–4 to answer · Enter for next. A right answer moves on by itself.</p>
      </div>
    );
  }

  /* ───────────────────────── end ───────────────────────── */
  if (phase === 'end') {
    const right = log.filter(l => l.right).length;
    const secs = Math.round((Date.now() - startedAt.current) / 1000);
    const avg = log.length ? (log.reduce((n, l) => n + l.ms, 0) / log.length / 1000).toFixed(1) : '0';
    const byId = Object.fromEntries(run.map(r => [r.id, r]));
    const missed = log.filter(l => !l.right).map(l => ({ ...byId[l.id], picked: l.picked }));
    return (
      <div className="mwr-screen">
        <header className="mwr-head">
          <h1 className="mwr-title">Run complete</h1>
          <p className="mwr-tag">{system.icon} {system.name}</p>
        </header>
        <div className="mwr-score">
          <div><b>{right}/{log.length}</b><span>correct</span></div>
          <div><b>{log.length ? Math.round((100 * right) / log.length) : 0}%</b><span>score</span></div>
          <div><b>{best}</b><span>best streak</span></div>
          <div><b>{avg} s</b><span>per question</span></div>
          <div><b>{Math.floor(secs / 60)}:{String(secs % 60).padStart(2, '0')}</b><span>total</span></div>
        </div>

        {missed.length > 0 && (
          <section className="mwr-card">
            <h2 className="mwr-h2">Review what you missed <span className="mwr-h2-note">{missed.length}</span></h2>
            <ul className="mwr-missed">
              {missed.map(m => (
                <li key={m.id}>
                  <button className="mwr-missed-q" onClick={() => setOpen(open === m.id ? null : m.id)} aria-expanded={open === m.id}>
                    <span className="mwr-missed-stem">{m.q}</span>
                    <span className="mwr-missed-a">✓ {m.a}{m.picked ? <em> · you: {m.picked}</em> : <em> · time ran out</em>}</span>
                    <span className="mwr-missed-k">💡 {m.k}</span>
                  </button>
                  {open === m.id && m.x && <p className="mwr-missed-x">{m.x}</p>}
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mwr-end-btns">
          {missed.length > 0 && (
            <button className="mwr-go" onClick={() => start(shuffle(missed.map(({ picked: _p, ...m }) => ({ ...m, choices: shuffle(m.choices) }))))}>
              Redo {missed.length} missed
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
  const why = answered && !isRight && picked ? cur.why[picked] : null;
  const ch = chapterName[cur.chapter];
  return (
    <div className="mwr-screen mwr-run">
      <div className="mwr-bar">
        <button className="mwr-quit" onClick={() => { setPaused(false); setPhase('end'); study.flush(); }} aria-label="End run">✕</button>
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
      </div>

      {prefs.clock > 0 && (
        <div className="mwr-clock" aria-hidden="true">
          <div className={`mwr-clock-fill ${left <= 3 ? 'is-low' : ''}`} style={{ width: `${(100 * Math.max(0, left)) / prefs.clock}%` }} />
        </div>
      )}

      {paused && (
        <div className="mwr-paused" role="dialog" aria-modal="true" aria-labelledby="mwr-paused-h">
          <div className="mwr-paused-card">
            <span className="mwr-paused-icon" aria-hidden="true">❚❚</span>
            <h2 id="mwr-paused-h">Paused</h2>
            <p>Question {idx + 1} of {run.length} · ✓ {right} · 🔥 {streak}</p>
            <p className="mwr-hint">The clock is stopped and the question is hidden.</p>
            <button className="mwr-go" onClick={togglePause} autoFocus>Resume ▶</button>
            <button className="mwr-go mwr-go--ghost" onClick={() => { setPaused(false); setPhase('end'); study.flush(); }}>End run</button>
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
            return (
              <button key={c} className={`mwr-choice ${cls}`} onClick={() => answer(c)} disabled={answered}>
                <span className="mwr-key">{'ABCD'[i]}</span>
                <span>{c}</span>
              </button>
            );
          })}
        </div>

        {answered && (
          <div className={`mwr-fb ${isRight ? 'is-right' : 'is-wrong'}`}>
            <p className="mwr-fb-head">{isRight ? '✓ Correct' : picked ? `✗ It's ${cur.a}` : `⏱ Time — it's ${cur.a}`}</p>
            {why && <p className="mwr-fb-why"><b>{picked}:</b> {why}</p>}
            <p className="mwr-fb-k">💡 {cur.k}</p>
            <button className="mwr-next" onClick={next}>{idx + 1 >= run.length ? 'Finish' : 'Next'} →</button>
          </div>
        )}
      </div>
    </div>
  );
}
