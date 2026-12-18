import StudyExport from './StudyExport';
import QuestionNotes from './QuestionNotes';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CHAPTERS, PRINCIPLES, SCENARIOS } from '../ethics/ethicsData';
import { sfx } from '../minigameSfx';
import { useStudySession } from '../studySession';
import { useStudyActivity } from '../studyPresence';
import SfxToggle from './SfxToggle';
import { useFaRatings, useMyFaRatings } from './FARatings';
import { RateBar, RateChip, StudyByRating, WEAK, weakRank } from './EthicsRate';
import EthicsQbank from './EthicsQbank';
import { AMBOSS_QBANK } from '../ethicsQbank';
import './AmbossEthics.css';

/**
 * Amboss Quest → HY Ethics.
 *
 *   RIGHT/WRONG   a 60-second swipe round: a situation and a response — is it
 *                 the ethical move? Built from the same scenarios (the right
 *                 option or one of the wrong ones), so it drills the rules.
 *   QBANK         exam-style vignettes (A–E), built to teach: a nudge before
 *                 you answer, and after it every option explains why it is
 *                 right or wrong, plus how to work it out and one line to keep.
 *
 * Built for learning: every option explains itself once you answer, the rule
 * card names the principle and what it means, and each patient can be rated
 * with the six recall ratings (fa_question_ratings, mode 'amboss_ethics',
 * question_id = scenario id). The hub studies by rating;
 * Right/Wrong pauses on a miss until the reason is read.
 *
 * The scenarios are original (ethics/ethicsData.js).
 */

const MODE = 'amboss_ethics';

const LETTERS = 'ABCD';
const SWIPE_TIME = 60;
const shuffle = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const starsFor = (pct) => (pct >= 0.9 ? 3 : pct >= 0.7 ? 2 : pct >= 0.4 ? 1 : 0);

function Stars({ n, big }) {
  return (
    <span className={`ae-stars${big ? ' is-big' : ''}`} aria-label={`${n} of 3 stars`}>
      {[0, 1, 2].map(i => <span key={i} className={i < n ? 'on' : ''} style={{ animationDelay: `${i * 160}ms` }}>★</span>)}
    </span>
  );
}

function Badge({ tag }) {
  const p = PRINCIPLES[tag] || PRINCIPLES.professionalism;
  return <span className="ae-badge" style={{ '--pc': p.hue }}>{p.icon} {p.label}</span>;
}

/** Types the speech out a few characters at a time. */
function useTypewriter(text, speed = 18) {
  const [n, setN] = useState(0);
  useEffect(() => {
    setN(0);
    if (!text) return undefined;
    const id = setInterval(() => setN(x => { if (x >= text.length) { clearInterval(id); return x; } return x + 2; }), speed);
    return () => clearInterval(id);
  }, [text, speed]);
  return [text.slice(0, n), n >= text.length];
}

// ── Hub ─────────────────────────────────────────────────────────────────────
function Hub({ onMode, ratings, signedIn, problem, onStudy }) {
  const [picked, setPicked] = useState(['knowledge_gap', 'careless_miss', 'lucky_guess']);
  const ids = useMemo(() => SCENARIOS.map(sc => sc.id), []);
  return (
    <div className="ae-hub">
      <section className="ae-hero">
        <div className="ae-scales" aria-hidden="true">
          <span className="ae-scales-beam"><i className="l" /><i className="r" /></span>
          <span className="ae-scales-post" />
        </div>
        <div>
          <p className="ae-kicker">Amboss Quest</p>
          <h1 className="ae-title">HY Ethics</h1>
          <StudyExport modes="amboss_ethics" />
          <p className="ae-sub">Practise quick ethical decisions, work through exam questions or review dilemmas by rating.</p>
          <div className="ae-hero-stats">
            <span><b>{SCENARIOS.length}</b> dilemmas</span>
          </div>
        </div>
      </section>

      <div className="ae-modes ae-modes--amboss">
        <button type="button" className="ae-mode ae-mode--swipe" onClick={() => onMode('swipe')}>
          <span className="ae-mode-ic">⚡</span>
          <span className="ae-mode-name">Right or Wrong?</span>
          <span className="ae-mode-sub">60 seconds. Is that the ethical move? Swipe or tap — fast.</span>
        </button>
        <button type="button" className="ae-mode ae-mode--qbank" onClick={() => onMode('qbank')}>
          <span className="ae-mode-ic">📝</span>
          <span className="ae-mode-name">Ethics Qbank</span>
          <span className="ae-mode-sub">{AMBOSS_QBANK.length} exam-style questions. Every option explains why it’s right or wrong.</span>
        </button>
      </div>
      <StudyByRating ids={ids} ratings={ratings} picked={picked} onPick={setPicked} signedIn={signedIn} problem={problem} noun="patients"
        onStart={(pool) => onStudy(shuffle(SCENARIOS.filter(sc => pool.includes(sc.id))), 'Study by rating')}
        onWeakest={() => onStudy(SCENARIOS.slice().sort((a, b) => weakRank(ratings[a.id]) - weakRank(ratings[b.id]) || Math.random() - 0.5).slice(0, 12), 'Weakest first')} />
    </div>
  );
}

// ── Encounter ───────────────────────────────────────────────────────────────
function Encounter({ sc, idx, total, onDone, trust, rating, onRate, signedIn, problem }) {
  const opts = useMemo(() => shuffle(sc.opts.map((o, i) => ({ ...o, ok: i === 0 }))), [sc]);
  const [pick, setPick] = useState(null);
  const [said, typed] = useTypewriter(sc.says);
  const ok = pick !== null && opts[pick].ok;

  const choose = useCallback((i) => {
    if (pick !== null) return;
    setPick(i);
    if (opts[i].ok) sfx.correct(); else sfx.wrong();
  }, [pick, opts]);

  useEffect(() => {
    function key(e) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (pick === null) { const i = LETTERS.indexOf(e.key.toUpperCase()); if (i >= 0 && i < opts.length) choose(i); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onDone(ok); }
    }
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [pick, opts, choose, onDone, ok]);

  useEffect(() => {
    if (pick === null || window.innerWidth >= 900) return undefined;
    const t = setTimeout(() => document.querySelector('.ae-rule')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 400);
    return () => clearTimeout(t);
  }, [pick]);

  return (
    <div className="ae-enc" key={sc.id}>
      <div className="ae-enc-top">
        <span className="ae-step">Patient {idx + 1} / {total}</span>
        <div className="ae-dots">{Array.from({ length: total }, (_, i) => <i key={i} className={i < idx ? 'past' : i === idx ? 'now' : ''} />)}</div>
        <span className="ae-trust" key={trust + (ok ? 10 : 0)}>💚 {trust + (ok ? 10 : 0)}</span>
      </div>

      <div className="ae-scene">
        <div className={`ae-char${pick !== null ? (ok ? ' is-happy' : ' is-sad') : ''}`}>
          <span className="ae-char-face">{sc.who}</span>
          {pick !== null && <span className="ae-react">{ok ? '😊' : '😟'}</span>}
          {pick !== null && ok && <span className="ae-hearts" aria-hidden="true">{[0, 1, 2, 3, 4].map(i => <i key={i} style={{ '--d': `${i * 90}ms`, '--x': `${(i - 2) * 18}px` }}>💚</i>)}</span>}
          <span className="ae-char-name">{sc.name}</span>
        </div>
        <div className="ae-bubble">
          <p className="ae-says">“{said}{!typed && <span className="ae-caret">▍</span>}”</p>
          {sc.ctx && <p className="ae-ctx">{sc.ctx}</p>}
        </div>
      </div>

      <div className="ae-grid">
        <div className="ae-opts">
          <p className="ae-ask">What do you do?</p>
          {opts.map((o, i) => {
            const st = pick === null ? '' : o.ok ? ' is-right' : i === pick ? ' is-wrong' : ' is-dim';
            return (
              <button key={i} type="button" className={`ae-opt${st}`} disabled={pick !== null} onClick={() => choose(i)}
                style={{ animationDelay: `${300 + i * 70}ms` }}>
                <span className="ae-opt-l">{LETTERS[i]}</span>
                <span className="ae-opt-t">{o.t}
                  {pick !== null && !o.ok && <em className="ae-opt-why">✗ {o.why}</em>}
                </span>
              </button>
            );
          })}
        </div>
        {pick !== null && (
          <aside className={`ae-rule ${ok ? 'ok' : 'bad'}`}>
            <div className="ae-rule-head">
              <span className="ae-verdict">{ok ? '✓ Good call' : '✗ Not the best move'}</span>
              <Badge tag={sc.tag} />
            </div>
            <p className="ae-rule-label">The best move</p>
            <p className="ae-rule-best">{sc.best}</p>
            <p className="ae-rule-label">The rule</p>
            <p className="ae-rule-text">{sc.rule}</p>
            {sc.hy?.length > 0 && <ul className="ae-rule-hy">{sc.hy.map((h, i) => <li key={i}>{h}</li>)}</ul>}
            {PRINCIPLES[sc.tag]?.def && (
              <div className="ae-principle">
                <p className="ae-rule-label">The principle · {PRINCIPLES[sc.tag].label}</p>
                <p>{PRINCIPLES[sc.tag].def}</p>
              </div>
            )}
            {!ok && <p className="ae-rule-yours"><b>Your pick:</b> {opts[pick].t} <span>✗ {opts[pick].why}</span></p>}
            <QuestionNotes bank={MODE} id={sc.id} />
            <RateBar id={sc.id} current={rating} onRate={onRate} signedIn={signedIn} problem={problem} />
            <button type="button" className="ae-go" onClick={() => onDone(ok)}>{idx + 1 >= total ? 'Finish review →' : 'Next patient →'}</button>
          </aside>
        )}
      </div>
    </div>
  );
}

function RoomDone({ title, results, onBack, onAgain, ratings, onReview }) {
  const fix = results.filter(r => !r.ok || WEAK.includes(ratings[r.sc.id])).map(r => r.sc);
  const right = results.filter(r => r.ok).length;
  const pct = results.length ? right / results.length : 0;
  const n = starsFor(pct);
  return (
    <div className="ae-done">
      <div className="ae-done-card">
        <div className="ae-done-ic">{n >= 3 ? '🏆' : n >= 2 ? '🎉' : n >= 1 ? '👍' : '📚'}</div>
        <p className="ae-kicker">{title}</p>
        <h2>{right} / {results.length} handled well</h2>
        <Stars n={n} big />
        <div className="ae-done-actions">
          <button type="button" className="ae-go" onClick={onAgain}>Repeat review</button>
          {fix.length > 0 && <button type="button" className="ae-ghost" onClick={() => onReview(fix)}>Review {fix.length} to fix</button>}
          <button type="button" className="ae-ghost" onClick={onBack}>Back to HY Ethics</button>
        </div>
      </div>
      <div className="ae-learned">
        <h3>Rules from this review</h3>
        <p className="ae-muted">“To fix” = handled badly, or rated as not solid yet.</p>
        {results.map(({ sc, ok }) => (
          <div key={sc.id} className={`ae-learned-row ${ok ? 'ok' : 'bad'}`}>
            <span>{ok ? '✓' : '✗'}</span>
            <span className="ae-learned-who">{sc.who}</span>
            <span>{sc.rule} {ratings[sc.id] && <RateChip rating={ratings[sc.id]} />}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Right or Wrong? ─────────────────────────────────────────────────────────
function makeCard() {
  const sc = SCENARIOS[Math.floor(Math.random() * SCENARIOS.length)];
  const good = Math.random() < 0.5;
  const wrongs = sc.opts.slice(1);
  const o = good ? sc.opts[0] : wrongs[Math.floor(Math.random() * wrongs.length)];
  return { key: `${sc.id}-${Math.random()}`, sc, text: o.t, good, why: good ? sc.rule : o.why };
}

function Swipe({ onExit }) {
  const [phase, setPhase] = useState('ready');
  const [card, setCard] = useState(makeCard);
  const [time, setTime] = useState(SWIPE_TIME);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(() => { try { return Number(localStorage.getItem('mv_ethics_swipe_best')) || 0; } catch { return 0; } });
  const [log, setLog] = useState([]);
  const [fly, setFly] = useState(null);
  const [drag, setDrag] = useState(0);
  const [hold, setHold] = useState(null);   // a missed card, shown until "Got it" (clock paused)
  const start0 = useRef(null);

  useEffect(() => {
    if (phase !== 'play' || hold) return undefined;
    if (time <= 0) {
      setPhase('over'); sfx.complete();
      setBest(b => { const nb = Math.max(b, score); try { localStorage.setItem('mv_ethics_swipe_best', String(nb)); } catch { /* */ } return nb; });
      return undefined;
    }
    const t = setTimeout(() => setTime(x => x - 1), 1000);
    return () => clearTimeout(t);
  }, [phase, time, score, hold]);

  const answer = useCallback((saysGood) => {
    if (phase !== 'play' || fly || hold) return;
    const right = saysGood === card.good;
    setLog(l => [{ ...card, right }, ...l].slice(0, 40));
    if (right) { const s = streak + 1; setStreak(s); setScore(x => x + 10 * (s >= 5 ? 3 : s >= 3 ? 2 : 1)); sfx.correct(); }
    else { setStreak(0); sfx.wrong(); }
    setFly({ dir: saysGood ? 'r' : 'l', right });
    setTimeout(() => {
      if (!right) setHold(card);
      setCard(makeCard()); setFly(null); setDrag(0);
    }, 380);
  }, [phase, fly, hold, card, streak]);

  useEffect(() => {
    function key(e) {
      if (phase !== 'play') return;
      if (hold) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setHold(null); } return; }
      if (e.key === 'ArrowRight') answer(true);
      if (e.key === 'ArrowLeft') answer(false);
    }
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [phase, answer, hold]);

  const begin = () => { setHold(null); setPhase('play'); setTime(SWIPE_TIME); setScore(0); setStreak(0); setLog([]); setCard(makeCard()); sfx.sparkle?.(); };

  const onDown = (e) => { if (phase === 'play') start0.current = e.clientX; };
  const onMove = (e) => { if (start0.current !== null) setDrag(e.clientX - start0.current); };
  const onUp = () => {
    if (start0.current === null) return;
    start0.current = null;
    if (drag > 90) answer(true); else if (drag < -90) answer(false); else setDrag(0);
  };

  if (phase === 'ready') {
    return (
      <div className="ae-swipe-intro">
        <div className="ae-big-ic">⚡</div>
        <h2>Right or Wrong?</h2>
        <p>A situation and a response appear. Is it the <b>ethical move</b>? Swipe right (or →) for yes, left (or ←) for no. Three in a row doubles your points, five triples them.</p>
        <p className="ae-muted">Miss one and the clock stops while you read why.</p>
        <button type="button" className="ae-go" onClick={begin}>Start the clock</button>
        {best > 0 && <p className="ae-muted">Best: {best}</p>}
      </div>
    );
  }

  if (phase === 'over') {
    const right = log.filter(l => l.right).length;
    return (
      <div className="ae-done">
        <div className="ae-done-card">
          <div className="ae-done-ic">⏱️</div>
          <p className="ae-kicker">Time!</p>
          <h2>{score} points</h2>
          <p className="ae-muted">{right}/{log.length} correct · best {best}</p>
          <div className="ae-done-actions">
            <button type="button" className="ae-go" onClick={begin}>Go again</button>
            <button type="button" className="ae-ghost" onClick={onExit}>Back</button>
          </div>
        </div>
        <div className="ae-learned">
          <h3>Your calls</h3>
          {log.map(l => (
            <div key={l.key} className={`ae-learned-row ${l.right ? 'ok' : 'bad'}`}>
              <span>{l.right ? '✓' : '✗'}</span>
              <span className="ae-learned-who">{l.sc.who}</span>
              <span><b>{l.good ? 'Ethical' : 'Not ethical'}:</b> {l.text} <em className="ae-muted">— {l.why}</em></span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const tilt = fly ? 0 : drag / 14;
  if (hold) {
    return (
      <div className="ae-swipe">
        <div className="ae-hold">
          <p className="ae-hold-kicker">✗ Missed · clock paused</p>
          <div className="ae-card-who"><span>{hold.sc.who}</span>{hold.sc.name}</div>
          <p className="ae-card-says">“{hold.sc.says}”</p>
          <p className="ae-card-label">The response was:</p>
          <p className="ae-card-resp">{hold.text}</p>
          <p className={`ae-hold-verdict ${hold.good ? 'ok' : 'bad'}`}>{hold.good ? '✓ That was the ethical move.' : '✗ That was not ethical.'}</p>
          <p className="ae-hold-why">{hold.why}</p>
          {!hold.good && <p className="ae-hold-best"><b>Best move:</b> {hold.sc.best}</p>}
          <p className="ae-hold-rule"><b>Rule:</b> {hold.sc.rule}</p>
          <button type="button" className="ae-go" onClick={() => setHold(null)}>Got it, resume →</button>
        </div>
      </div>
    );
  }
  return (
    <div className="ae-swipe">
      <div className="ae-swipe-hud">
        <div className={`ae-timer${time <= 10 ? ' is-low' : ''}`}><div style={{ width: `${(time / SWIPE_TIME) * 100}%` }} /><span>{time}s</span></div>
        <span className={`ae-streak${streak >= 3 ? ' hot' : ''}`}>🔥 {streak}{streak >= 3 && <i>×{streak >= 5 ? 3 : 2}</i>}</span>
        <span className="ae-score" key={score}>{score}</span>
      </div>
      <div className="ae-deck">
        <div className="ae-card-under" />
        <div className={`ae-card${fly ? ` fly-${fly.dir}` : ''}`}
          style={fly ? undefined : { transform: `translateX(${drag}px) rotate(${tilt}deg)` }}
          onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerLeave={onUp} key={card.key}>
          <span className={`ae-stamp yes${drag > 40 ? ' on' : ''}`}>ETHICAL</span>
          <span className={`ae-stamp no${drag < -40 ? ' on' : ''}`}>NOPE</span>
          <div className="ae-card-who"><span>{card.sc.who}</span>{card.sc.name}</div>
          <p className="ae-card-says">“{card.sc.says}”</p>
          <p className="ae-card-label">You respond:</p>
          <p className="ae-card-resp">{card.text}</p>
        </div>
        {fly && <div className={`ae-flash ${fly.right ? 'ok' : 'bad'}`}>{fly.right ? '✓' : '✗'}</div>}
      </div>
      <div className="ae-swipe-btns">
        <button type="button" className="ae-no" onClick={() => answer(false)}>✗ Not ethical</button>
        <button type="button" className="ae-yes" onClick={() => answer(true)}>✓ Ethical</button>
      </div>
      {log[0] && (
        <p className={`ae-last ${log[0].right ? 'ok' : 'bad'}`} key={log[0].key}>
          {log[0].right ? '✓' : '✗'} {log[0].good ? 'That was ethical' : 'That was not ethical'} — {log[0].why}
        </p>
      )}
    </div>
  );
}

// ── Page ────────────────────────────────────────────────────────────────────
export default function AmbossEthics() {
  const [view, setView] = useState('hub'); // hub | room | done | swipe | qbank
  const [room, setRoom] = useState(null); // { title, list }
  const [idx, setIdx] = useState(0);
  const [results, setResults] = useState([]);
  const [qPlaying, setQPlaying] = useState(false);
  const study = useStudySession({ mode: 'amboss_hy_ethics', active: view === 'room' || view === 'swipe' || (view === 'qbank' && qPlaying), subject: 'ethics' });
  const mine = useMyFaRatings(MODE, view === 'hub');
  const runIds = useMemo(() => (room ? room.list.map(sc => sc.id) : []), [room]);
  const run = useFaRatings(MODE, runIds);
  const ratings = useMemo(() => ({ ...mine.ratings, ...run.ratings }), [mine.ratings, run.ratings]);
  useStudyActivity(view === 'room' || view === 'swipe' || (view === 'qbank' && qPlaying) ? 'Amboss HY Ethics' : null, null, 'amboss_hy_ethics');

  const trust = results.filter(r => r.ok).length * 10;

  const openList = (list, title) => {
    setRoom({ title, list });
    setIdx(0); setResults([]); setView('room'); sfx.select(); study.touch();
    window.scrollTo(0, 0);
  };
  const done = useCallback((ok) => {
    study.count(ok); study.touch();
    const sc = room.list[idx];
    const next = [...results, { sc, ok }];
    setResults(next);
    if (idx + 1 >= room.list.length) {
      study.flush();
      sfx.complete();
      setView('done');
    } else {
      sfx.next();
      setIdx(i => i + 1);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [room, idx, results, study]);

  const back = () => {
    if (view === 'hub') window.location.href = '/amboss-quest';
    else setView('hub');
    if (view === 'swipe' || view === 'qbank') study.flush();
    setQPlaying(false);
  };

  return (
    <div className="ae">
      <div className="ae-bg" aria-hidden="true">
        <span className="ae-orb ae-orb--1" /><span className="ae-orb ae-orb--2" /><span className="ae-orb ae-orb--3" />
        <div className="ae-floor" />
      </div>
      <header className="ae-top">
        <button type="button" className="ae-back" onClick={back}>← {view === 'hub' ? 'Amboss Quest' : 'HY Ethics'}</button>
        <span className="ae-brand">⚖️ <b>HY Ethics</b></span>
        <SfxToggle />
      </header>
      <main className="ae-main" key={view}>
        {view === 'hub' && <Hub onMode={(m) => { sfx.select(); setView(m); }} ratings={ratings} signedIn={run.signedIn} problem={mine.problem} onStudy={openList} />}
        {view === 'room' && room && <Encounter key={room.list[idx].id + idx} sc={room.list[idx]} idx={idx} total={room.list.length} onDone={done} trust={trust}
          rating={ratings[room.list[idx].id]} onRate={run.rate} signedIn={run.signedIn} problem={run.problem} />}
        {view === 'done' && room && <RoomDone title={room.title} results={results} onBack={() => setView('hub')}
          onAgain={() => openList(shuffle(room.list), room.title)}
          ratings={ratings} onReview={(list) => openList(shuffle(list), 'Review: to fix')} />}
        {view === 'swipe' && <Swipe onExit={() => setView('hub')} />}
        {view === 'qbank' && <EthicsQbank bank={AMBOSS_QBANK} topics={CHAPTERS} ratingMode={MODE} storeKey="mv_amboss_ethics_qbank" title="Amboss HY Ethics"
          onAnswer={(ok) => { study.count(ok); study.touch(); }} onPlaying={setQPlaying} />}
      </main>
    </div>
  );
}
