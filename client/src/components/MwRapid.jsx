import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { RAPID_SYSTEMS, rapidItems } from '../hyd/rapid';
import { useStudySession } from '../studySession';
import { useStudyActivity } from '../studyPresence';
import { play } from './mwRapidSfx';
import './MwRapid.css';
import './MwRapidBloom.css';

/**
 * Medworld Rapid: the MW Concise cases cut to one concept each — a one-line
 * stem, four short choices, then the takeaway. Built for volume: a run of 20
 * takes a few minutes. Per-item stats stay in this browser; each run reports
 * its questions and active time to Daily Activity (mode "mw_rapid").
 *
 * A system flagged `v2` (Reproductive first) gets the "Bloom" look: an
 * animated backdrop, a ring clock, synthesised sound effects, and after every
 * answer the case's high-yield points with time to read them (no auto-next).
 */
const STATS = 'mv_mwr_stats_v1';
const PREFS = 'mv_mwr_prefs_v1';
const load = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch { return fallback; } };
const save = (key, v) => { try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* private mode */ } };

const COUNTS = [10, 20, 40, 0];          // 0 = every item in the selection
const CLOCKS = [8, 15, 0];               // seconds per question; 0 = untimed
const ORDERS = [['mix', 'Shuffled'], ['weak', 'Weakest first'], ['new', 'Unseen first']];
const AUTO_NEXT_MS = 1800;               // after a right answer

/** How long the read-back deserves: about 4 words a second, 4–16 s. */
const readMs = (texts) => {
  const words = texts.filter(Boolean).join(' ').split(/\s+/).length;
  return Math.max(4000, Math.min(16000, 1200 + words * 250));
};

/** 'Prompt: answer.' → ['Prompt', 'answer.']; a point without a colon is all answer. */
const splitHy = (h) => {
  const i = h.indexOf(': ');
  const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
  return i > 0 && i < 70 ? [h.slice(0, i), cap(h.slice(i + 2))] : ['', h];
};

/** The high-yield points to show: the case's, minus a copy of the takeaway. */
const hyFor = (it) => (it.hy || []).filter(h => h.trim() !== String(it.k || '').trim()).slice(0, 4);

/** Fixed pseudo-random sprinkles so renders stay stable. */
const SPARKS = Array.from({ length: 16 }, (_, i) => {
  const ang = (i / 16) * Math.PI * 2 + (i % 3) * 0.2;
  const r = 60 + ((i * 37) % 50);
  return { x: Math.round(Math.cos(ang) * r), y: Math.round(Math.sin(ang) * r * 0.6), d: (i % 4) * 30, s: 4 + (i % 3) * 2 };
});
const CONFETTI = Array.from({ length: 44 }, (_, i) => ({
  x: (i * 53) % 100, d: ((i * 7) % 20) / 10, t: 2.6 + ((i * 13) % 16) / 10, r: (i * 47) % 360, h: [330, 280, 40, 160, 200][i % 5],
}));

/** Counts up to `to` over `ms` once shown. */
function useCountUp(to, ms = 1100, on = true) {
  const [v, setV] = useState(on ? 0 : to);
  useEffect(() => {
    if (!on) { setV(to); return undefined; }
    let raf; const t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / ms);
      setV(Math.round(to * (1 - (1 - k) ** 3)));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to, ms, on]);
  return v;
}

/** The Bloom backdrop: drifting light and a few falling petals. */
function Sky() {
  return (
    <div className="mwb-sky" aria-hidden="true">
      <i className="mwb-blob mwb-blob--a" /><i className="mwb-blob mwb-blob--b" /><i className="mwb-blob mwb-blob--c" />
      {Array.from({ length: 9 }, (_, i) => <i key={i} className="mwb-petal" style={{ '--x': `${(i * 11 + 4) % 100}%`, '--d': `${i * 1.7}s`, '--t': `${14 + (i % 4) * 3}s`, '--s': `${0.6 + (i % 3) * 0.25}` }} />)}
    </div>
  );
}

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
  const [prefs, setPrefs] = useState(() => ({ system: 'immuno', chapters: [], count: 20, clock: 15, order: 'mix', skipToday: false, sound: true, ...load(PREFS, {}) }));
  const [stats, setStats] = useState(() => load(STATS, {}));
  const [run, setRun] = useState([]);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);             // chosen text, or '' on time-out
  const [log, setLog] = useState([]);                     // { id, right, ms, picked }
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(0);
  const [left, setLeft] = useState(0);
  const [open, setOpen] = useState(null);                 // expanded explanation on the end screen
  const shownAt = useRef(Date.now());
  const startedAt = useRef(Date.now());

  const system = RAPID_SYSTEMS.find(s => s.id === prefs.system) || RAPID_SYSTEMS[0];
  const items = useMemo(() => rapidItems(system.id), [system.id]);
  const chapterName = useMemo(() => Object.fromEntries(system.chapters.map(c => [c.id, c])), [system]);
  const v2 = !!system.v2;
  const sound = v2 && prefs.sound !== false;
  const sfx = useCallback((name, arg) => play(sound, name, arg), [sound]);
  const [pop, setPop] = useState(0);                      // bumps to replay the streak pop

  const study = useStudySession({ mode: 'mw_rapid', active: phase === 'run', subject: system.name });
  useStudyActivity(phase === 'run' ? 'Medworld Rapid' : null, system.name, 'mw_rapid');

  const setPref = (k, v) => setPrefs(p => { const n = { ...p, [k]: v }; save(PREFS, n); return n; });
  const toggleChapter = (id) => setPref('chapters', prefs.chapters.includes(id) ? prefs.chapters.filter(c => c !== id) : [...prefs.chapters, id]);

  const start = (list) => {
    const r = list || buildRun(items, prefs, stats);
    if (!r.length) return;
    setRun(r); setIdx(0); setPicked(null); setLog([]); setStreak(0); setBest(0); setOpen(null);
    shownAt.current = Date.now(); startedAt.current = Date.now();
    setLeft(prefs.clock);
    setPhase('run');
    study.touch();
  };

  const cur = run[idx];
  const answered = picked !== null;

  const answer = useCallback((choice) => {
    if (!cur || picked !== null) return;
    const right = choice === cur.a;
    setPicked(choice);
    sfx(right ? 'right' : choice ? 'wrong' : 'timeout');
    if (right && v2) {
      const n = streak + 1;
      if (n >= 3 && (n === 3 || n % 5 === 0)) { sfx('streak', n); setPop(p => p + 1); }
    }
    setLog(l => [...l, { id: cur.id, right, ms: Date.now() - shownAt.current, picked: choice }]);
    setStreak(s => { const n = right ? s + 1 : 0; setBest(b => Math.max(b, n)); return n; });
    setStats(s => {
      const was = s[cur.id] || { a: 0, c: 0 };
      const n = { ...s, [cur.id]: { a: was.a + 1, c: was.c + (right ? 1 : 0), l: right ? 1 : 0, d: today() } };
      save(STATS, n);
      return n;
    });
    study.count(right);
  }, [cur, picked, study, sfx, v2, streak]);

  const next = useCallback(() => {
    if (idx + 1 >= run.length) { setPhase('end'); study.flush(); return; }
    sfx('next');
    setIdx(i => i + 1);
    setPicked(null);
    setLeft(prefs.clock);
    shownAt.current = Date.now();
    study.touch();
  }, [idx, run.length, prefs.clock, study, sfx]);

  // The question clock.
  useEffect(() => {
    if (phase !== 'run' || answered || !prefs.clock) return undefined;
    if (left <= 0) { answer(''); return undefined; }
    if (v2 && left <= 3 && Number.isInteger(left)) sfx('tick');
    const t = setTimeout(() => setLeft(l => Math.round((l - 0.1) * 10) / 10), 100);
    return () => clearTimeout(t);
  }, [phase, answered, left, prefs.clock, answer, v2, sfx]);

  // A right answer moves on by itself; a wrong one waits to be read. Bloom
  // never moves on by itself: the high-yield points are there to be read.
  const lastRight = answered && picked === cur?.a;
  useEffect(() => {
    if (phase !== 'run' || !lastRight || v2) return undefined;
    const t = setTimeout(next, AUTO_NEXT_MS);
    return () => clearTimeout(t);
  }, [phase, lastRight, next, v2]);

  // Keys: 1–4 / A–D answer, Enter or Space moves on.
  useEffect(() => {
    if (phase !== 'run') return undefined;
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const k = e.key.toLowerCase();
      const n = '1234'.indexOf(k) >= 0 ? '1234'.indexOf(k) : 'abcd'.indexOf(k);
      if (!answered && n >= 0 && cur?.choices[n] !== undefined) { e.preventDefault(); answer(cur.choices[n]); }
      else if (answered && (k === 'enter' || k === ' ')) { e.preventDefault(); next(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, answered, cur, answer, next]);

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
      <div className={`mwr-screen${v2 ? ' mwr-bloom mwb-setup' : ''}`}>
        {v2 && <Sky />}
        <div className="mwr-topline">
          <button className="mwr-back" onClick={onExit}>← Medworld</button>
          {v2 && <SoundToggle on={sound} onChange={(on) => { setPref('sound', on); if (on) play(true, 'right'); }} />}
        </div>
        <header className="mwr-head">
          {v2 && <span className="mwb-eyebrow">{system.icon} {system.name} · Bloom edition</span>}
          <h1 className="mwr-title"><span aria-hidden="true">⚡</span> Medworld Rapid</h1>
          <p className="mwr-tag">{v2 ? 'One concept per question, then the high-yield points to lock it in. Take your time reading.' : 'One concept per question. Read, answer, take the point, move on.'}</p>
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
        <p className="mwr-hint">{v2 ? 'Keys: 1–4 to answer · Enter when you have read the points.' : 'Keys: 1–4 to answer · Enter for next. A right answer moves on by itself.'}</p>
      </div>
    );
  }

  /* ───────────────────────── end ───────────────────────── */
  if (phase === 'end' && v2) {
    return (
      <BloomEnd
        run={run} log={log} best={best} startedAt={startedAt.current} system={system} sound={sound}
        onRedo={(missed) => start(shuffle(missed.map(({ picked: _p, ...m }) => ({ ...m, choices: shuffle(m.choices) }))))}
        onNew={() => start()} onSettings={() => setPhase('setup')}
      />
    );
  }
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
  if (v2) return (
    <BloomRun
      cur={cur} idx={idx} total={run.length} answered={answered} picked={picked} isRight={isRight} why={why} ch={ch}
      right={right} streak={streak} pop={pop} clock={prefs.clock} left={left} sound={sound}
      onSound={(on) => setPref('sound', on)} onAnswer={(c) => { if (!answered) answer(c); }} onNext={next}
      onQuit={() => { setPhase('end'); study.flush(); }}
    />
  );
  return (
    <div className="mwr-screen mwr-run">
      <div className="mwr-bar">
        <button className="mwr-quit" onClick={() => { setPhase('end'); study.flush(); }} aria-label="End run">✕</button>
        <div className="mwr-prog" aria-label={`Question ${idx + 1} of ${run.length}`}>
          <div className="mwr-prog-fill" style={{ width: `${(100 * (idx + (answered ? 1 : 0))) / run.length}%` }} />
        </div>
        <span className="mwr-count">{idx + 1}/{run.length}</span>
        <span className="mwr-pts" title="Correct">✓ {right}</span>
        <span className={`mwr-streak ${streak >= 3 ? 'is-hot' : ''}`} title="Streak">🔥 {streak}</span>
      </div>

      {prefs.clock > 0 && (
        <div className="mwr-clock" aria-hidden="true">
          <div className={`mwr-clock-fill ${left <= 3 ? 'is-low' : ''}`} style={{ width: `${(100 * Math.max(0, left)) / prefs.clock}%` }} />
        </div>
      )}

      <div className="mwr-q" key={cur.id}>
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

/* ───────────────────────── Bloom pieces ───────────────────────── */

function SoundToggle({ on, onChange }) {
  return (
    <button type="button" className={`mwb-sound ${on ? 'is-on' : ''}`} onClick={() => onChange(!on)} aria-pressed={on} title={on ? 'Sound on' : 'Sound off'}>
      <span aria-hidden="true">{on ? '🔊' : '🔈'}</span>
      <span className="mwb-sound-l">{on ? 'Sound' : 'Muted'}</span>
      {on && <span className="mwb-eq" aria-hidden="true"><i /><i /><i /></span>}
    </button>
  );
}

/** Bold the answer half of a 'Prompt: answer.' point. */
function HyPoint({ text, i }) {
  const [p, a] = splitHy(text);
  return (
    <li className="mwb-hy-pt" style={{ '--i': i }}>
      <span className="mwb-hy-n" aria-hidden="true">{i + 1}</span>
      <span className="mwb-hy-t">{p && <span className="mwb-hy-p">{p}</span>}<span className="mwb-hy-a">{a}</span></span>
    </li>
  );
}

function BloomRun({ cur, idx, total, answered, picked, isRight, why, ch, right, streak, pop, clock, left, sound, onSound, onAnswer, onNext, onQuit }) {
  const hy = hyFor(cur);
  const read = answered ? readMs([why, cur.k, ...hy]) : 0;
  const frac = clock ? Math.max(0, left) / clock : 1;
  const R = 21; const C = 2 * Math.PI * R;
  const nextRef = useRef(null);
  useEffect(() => {
    // Bring the read-back into view on small screens, without stealing the keys.
    if (answered) setTimeout(() => nextRef.current?.closest('.mwb-fb')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 380);
  }, [answered]);
  return (
    <div className={`mwr-screen mwr-bloom mwb-run ${answered ? (isRight ? 'is-right' : 'is-wrong') : ''}`} style={ch ? { '--tint': ch.tint } : undefined}>
      <Sky />
      <div className="mwb-bar">
        <button className="mwb-quit" onClick={onQuit} aria-label="End run">✕</button>
        <div className="mwb-prog" aria-label={`Question ${idx + 1} of ${total}`}>
          <div className="mwb-prog-fill" style={{ width: `${(100 * (idx + (answered ? 1 : 0))) / total}%` }} />
        </div>
        <span className="mwb-pill mwb-pill--ok" title="Correct">✓ {right}</span>
        <span key={pop} className={`mwb-pill mwb-streak ${streak >= 3 ? 'is-hot' : ''} ${pop ? 'is-pop' : ''}`} title="Streak">🔥 {streak}</span>
        <SoundToggle on={sound} onChange={onSound} />
      </div>

      <article className="mwb-card" key={cur.id}>
        <div className="mwb-card-top">
          <div className={`mwb-ring ${clock && left <= 3 && !answered ? 'is-low' : ''}`} aria-hidden="true">
            <svg viewBox="0 0 50 50">
              <circle className="mwb-ring-bg" cx="25" cy="25" r={R} />
              {clock > 0 && <circle className="mwb-ring-fg" cx="25" cy="25" r={R} strokeDasharray={C} strokeDashoffset={C * (1 - frac)} />}
            </svg>
            <b>{idx + 1}</b>
          </div>
          <div className="mwb-meta">
            {ch && <span className="mwb-ch">{ch.icon} {ch.name}</span>}
            <span className="mwb-of">Question {idx + 1} of {total}{clock && !answered ? ` · ${Math.ceil(Math.max(0, left))} s` : ''}</span>
          </div>
        </div>
        <p className="mwb-stem">{cur.q}</p>
        <div className="mwb-choices">
          {cur.choices.map((c, i) => {
            let cls = '';
            if (answered) cls = c === cur.a ? 'is-right' : c === picked ? 'is-wrong' : 'is-dim';
            return (
              <button key={c} className={`mwb-choice ${cls}`} style={{ '--i': i }} onClick={() => onAnswer(c)} disabled={answered}>
                <span className="mwb-key">{'ABCD'[i]}</span>
                <span className="mwb-choice-t">{c}</span>
                {answered && c === cur.a && <span className="mwb-mark" aria-hidden="true">✓</span>}
                {answered && c === picked && c !== cur.a && <span className="mwb-mark" aria-hidden="true">✕</span>}
                {answered && isRight && c === cur.a && (
                  <span className="mwb-burst" aria-hidden="true">
                    {SPARKS.map((p, k) => <i key={k} style={{ '--x': `${p.x}px`, '--y': `${p.y}px`, '--d': `${p.d}ms`, '--s': `${p.s}px` }} />)}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </article>

      {answered && (
        <section className={`mwb-fb ${isRight ? 'is-right' : 'is-wrong'}`} style={{ '--read': `${read}ms` }} aria-live="polite">
          <header className="mwb-fb-head">
            <span className="mwb-badge" aria-hidden="true">{isRight ? '✓' : picked ? '✕' : '⏱'}</span>
            <div>
              <p className="mwb-fb-title">{isRight ? ['Nailed it', 'Exactly right', 'Spot on', 'Correct'][idx % 4] : picked ? 'Not quite' : 'Out of time'}</p>
              {!isRight && <p className="mwb-fb-ans">Answer: <b>{cur.a}</b></p>}
            </div>
          </header>
          {why && <p className="mwb-why"><span>Why not “{picked}”</span>{why}</p>}
          {cur.k && (
            <div className="mwb-key-pt">
              <span className="mwb-key-lbl">💡 The one thing</span>
              <p>{cur.k}</p>
            </div>
          )}
          {hy.length > 0 && (
            <div className="mwb-hy">
              <span className="mwb-hy-lbl">✦ High-yield</span>
              <ol>{hy.map((h, i) => <HyPoint key={h} text={h} i={i} />)}</ol>
            </div>
          )}
          <footer className="mwb-fb-foot">
            <div className="mwb-read" title="Reading time"><i /></div>
            <button ref={nextRef} className="mwb-next" onClick={onNext}>
              {idx + 1 >= total ? 'See results' : 'Next question'} <span aria-hidden="true">→</span>
            </button>
          </footer>
          <p className="mwb-fb-hint">Take your time · Enter when ready</p>
        </section>
      )}
    </div>
  );
}

function BloomEnd({ run, log, best, startedAt, system, sound, onRedo, onNew, onSettings }) {
  const [open, setOpen] = useState(null);
  const [secs] = useState(() => Math.round((Date.now() - startedAt) / 1000));
  const right = log.filter(l => l.right).length;
  const pct = log.length ? Math.round((100 * right) / log.length) : 0;
  const avg = log.length ? (log.reduce((n, l) => n + l.ms, 0) / log.length / 1000).toFixed(1) : '0';
  const byId = Object.fromEntries(run.map(r => [r.id, r]));
  const missed = log.filter(l => !l.right).map(l => ({ ...byId[l.id], picked: l.picked }));
  const shown = useCountUp(pct);
  useEffect(() => { const t = setTimeout(() => play(sound, 'finish', pct), 250); return () => clearTimeout(t); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const R = 54; const C = 2 * Math.PI * R;
  const verdict = pct >= 90 ? 'In full bloom' : pct >= 75 ? 'Blossoming' : pct >= 50 ? 'Budding nicely' : 'Seeds planted';
  return (
    <div className="mwr-screen mwr-bloom mwb-end">
      <Sky />
      {pct >= 80 && (
        <div className="mwb-confetti" aria-hidden="true">
          {CONFETTI.map((c, i) => <i key={i} style={{ '--x': `${c.x}%`, '--d': `${c.d}s`, '--t': `${c.t}s`, '--r': `${c.r}deg`, '--h': c.h }} />)}
        </div>
      )}
      <header className="mwr-head">
        <span className="mwb-eyebrow">{system.icon} {system.name} · run complete</span>
        <h1 className="mwr-title">{verdict}</h1>
      </header>
      <div className="mwb-result">
        <div className="mwb-big-ring">
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <defs>
              <linearGradient id="mwbg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#f9a8d4" /><stop offset="0.5" stopColor="#c4b5fd" /><stop offset="1" stopColor="#fcd34d" />
              </linearGradient>
            </defs>
            <circle cx="60" cy="60" r={R} className="mwb-ring-bg" />
            <circle cx="60" cy="60" r={R} className="mwb-big-fg" strokeDasharray={C} strokeDashoffset={C * (1 - shown / 100)} />
          </svg>
          <div><b>{shown}%</b><span>{right} of {log.length}</span></div>
        </div>
        <div className="mwb-tiles">
          {[[best, 'best streak', '🔥'], [`${avg} s`, 'per question', '⚡'], [`${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`, 'total time', '⏳'], [missed.length, 'to review', '🌱']].map(([v, l, ic], i) => (
            <div key={l} className="mwb-tile" style={{ '--i': i }}><span aria-hidden="true">{ic}</span><b>{v}</b><small>{l}</small></div>
          ))}
        </div>
      </div>

      {missed.length > 0 && (
        <section className="mwb-review">
          <h2 className="mwr-h2">Review what you missed <span className="mwr-h2-note">{missed.length}</span></h2>
          <ul>
            {missed.map((m, i) => (
              <li key={m.id} className={open === m.id ? 'is-open' : ''} style={{ '--i': i }}>
                <button onClick={() => setOpen(open === m.id ? null : m.id)} aria-expanded={open === m.id}>
                  <span className="mwb-rv-q">{m.q}</span>
                  <span className="mwb-rv-a">✓ {m.a}{m.picked ? <em> · you chose {m.picked}</em> : <em> · time ran out</em>}</span>
                  <span className="mwb-rv-k">💡 {m.k}</span>
                  <span className="mwb-rv-more" aria-hidden="true">{open === m.id ? '−' : '+'}</span>
                </button>
                {open === m.id && (
                  <div className="mwb-rv-body">
                    {hyFor(m).length > 0 && <ol className="mwb-hy-list">{hyFor(m).map((h, k) => <HyPoint key={h} text={h} i={k} />)}</ol>}
                    {m.x && <p className="mwb-rv-x">{m.x}</p>}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="mwr-end-btns">
        {missed.length > 0 && <button className="mwr-go" onClick={() => onRedo(missed)}>Redo {missed.length} missed</button>}
        <button className="mwr-go mwr-go--alt" onClick={onNew}>New run</button>
        <button className="mwr-go mwr-go--ghost" onClick={onSettings}>Settings</button>
      </div>
    </div>
  );
}
