import QuestionNotes from './QuestionNotes';
import { useState, useEffect, useRef } from 'react';
import './BuzzFunGame.css';
import ExplanationText from './ExplanationText';
import Calculator from './Calculator';
import { buzzSfx } from '../buzzSfx';

/**
 * Buzz Fun — eight-second flash cards of high-yield buzzwords.
 *
 * Orange hive theme. The card is the whole screen: a type badge (what kind of
 * fact this is), the topic and subject, the clue in big type, four answer
 * tiles, and a ring that empties as the seconds go. Answering pops a "BUZZ!"
 * with the points won; a streak lights the flame and the combo meter.
 *
 * Server events and props are unchanged from the original screen — this is
 * the same multiplayer mode (server/index.js startBuzzFun), dressed properly.
 */

export const BUZZ_TYPES = {
  BUZZWORD:    { label: 'Buzzword',    icon: '🐝', hue: '255, 159, 28' },
  TRIAD:       { label: 'Triad',       icon: '🔺', hue: '255, 99, 72' },
  ASSOCIATION: { label: 'Association', icon: '🔗', hue: '255, 193, 7' },
  SIDE_EFFECT: { label: 'Side effect', icon: '💊', hue: '255, 120, 60' },
  DEFICIENCY:  { label: 'Deficiency',  icon: '🥕', hue: '240, 140, 40' },
  MECHANISM:   { label: 'Mechanism',   icon: '⚙️', hue: '255, 176, 80' },
};

const SUBJECT_LABEL = { biochemistry: 'Biochemistry', immunology: 'Immunology', endocrinology: 'Endocrinology', pulmonology: 'Pulmonology', nephrology: 'Nephrology', cardiology: 'Cardiology', reproductive: 'Reproductive' };
const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
const RING = 2 * Math.PI * 44;

export default function BuzzFunGame({
  question, round, timeLimit, myAnswer, hasAnswered,
  answeredCount, totalAlive, myScore, players,
  answerResult, roundResults, showingRoundResult,
  onAnswer, username, onTick,
  skipVotes = null, onSkip,
  pause = null, canPause = false, onPause,
  section = null,
  onForfeit,
}) {
  const paused = !!pause?.paused;
  // Forfeit asks first. Alone, it ends the run (and pauses while deciding);
  // with other people, it leaves the match and they play on.
  const [confirmForfeit, setConfirmForfeit] = useState(false);
  const solo = !(players || []).some(p => !p.isBot && p.username !== username);
  const askForfeit = onForfeit ? () => {
    if (canPause && !paused) onPause?.(true);
    setConfirmForfeit(true);
  } : null;
  const cancelForfeit = () => {
    setConfirmForfeit(false);
    if (canPause) onPause?.(false);
  };
  const doForfeit = () => { setConfirmForfeit(false); onForfeit?.(); };
  const forfeitDialog = confirmForfeit && (
    <ForfeitDialog solo={solo} onCancel={cancelForfeit} onConfirm={doForfeit} />
  );
  const limit = timeLimit || 8;
  const [timeLeft, setTimeLeft] = useState(limit);
  const [fraction, setFraction] = useState(1);
  const [showCalculator, setShowCalculator] = useState(false);
  const [flash, setFlash] = useState(null);           // 'correct' | 'wrong' | null
  const [revealCorrect, setRevealCorrect] = useState(false);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const timerRef = useRef(null);
  const lastTick = useRef(null);
  // Whether I have pressed Next on this card's explanation.
  const [voted, setVoted] = useState(false);
  useEffect(() => { setVoted(false); }, [question?.id, showingRoundResult]);

  // The card's clock is a deadline. A pause freezes it (the server stops its
  // own clock too); a resume sets a new deadline from the time the server
  // says was left, so the two can never drift apart.
  const deadline = useRef(0);
  const frozen = useRef(false);
  const answeredRef = useRef(false);
  answeredRef.current = hasAnswered;

  // A new card: reset the ring and the reveal, and announce it.
  useEffect(() => {
    if (!question) return undefined;
    setTimeLeft(limit);
    setFraction(1);
    setFlash(null);
    setRevealCorrect(false);
    clearInterval(timerRef.current);
    lastTick.current = null;
    frozen.current = false;
    deadline.current = Date.now() + limit * 1000;
    buzzSfx.card();
    const total = limit * 1000;
    timerRef.current = setInterval(() => {
      if (frozen.current) return;
      const remainingMs = Math.max(0, deadline.current - Date.now());
      const secs = Math.ceil(remainingMs / 1000);
      setFraction(remainingMs / total);
      setTimeLeft(secs);
      if (!answeredRef.current && secs <= 3 && secs > 0 && lastTick.current !== secs) {
        lastTick.current = secs;
        buzzSfx.tick(secs);
      }
      if (remainingMs === 0) clearInterval(timerRef.current);
    }, 80);
    return () => clearInterval(timerRef.current);
  }, [question?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // Pause and resume, from the server's word.
  const wasPaused = useRef(false);
  useEffect(() => {
    if (paused && !wasPaused.current) {
      frozen.current = true;
      buzzSfx.pause();
    } else if (!paused && wasPaused.current) {
      if (pause && pause.phase === 'question' && typeof pause.remainingMs === 'number') {
        deadline.current = Date.now() + pause.remainingMs;
      }
      frozen.current = false;
      buzzSfx.resume();
    }
    wasPaused.current = paused;
  }, [paused, pause]);

  // P or Escape pauses and resumes a solo game.
  useEffect(() => {
    if (!canPause || !onPause) return undefined;
    const onKey = (e) => {
      if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      if (confirmForfeit) return;   // the forfeit dialog owns the keys while open
      if (e.key === 'p' || e.key === 'P' || e.key === 'Escape') { e.preventDefault(); onPause(!paused); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [canPause, onPause, paused, confirmForfeit]);

  const answer = (letter) => {
    if (hasAnswered || paused) return;
    buzzSfx.lock();
    onAnswer(letter);
  };

  // The verdict on my answer.
  useEffect(() => {
    if (!answerResult) return;
    clearInterval(timerRef.current);
    const ok = !!answerResult.correct;
    setFlash(ok ? 'correct' : 'wrong');
    const s = typeof answerResult.streak === 'number' ? answerResult.streak : (ok ? streak + 1 : 0);
    if (ok) {
      buzzSfx.correct(s);
      if (s >= 2 && s <= 5) setTimeout(() => buzzSfx.combo(), 260);
    } else if (myAnswer) {
      buzzSfx.wrong();
    } else {
      buzzSfx.timeUp();
    }
    setStreak(s);
    setBestStreak(b => Math.max(b, s));
    if (!ok) setTimeout(() => setRevealCorrect(true), 350);
    else setRevealCorrect(true);
  }, [answerResult]); // eslint-disable-line react-hooks/exhaustive-deps

  // Keys 1–4 or A–D to answer.
  useEffect(() => {
    if (!question || hasAnswered || showingRoundResult || paused) return undefined;
    const onKey = (e) => {
      if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      const k = e.key.toUpperCase();
      let idx = -1;
      if (/^[1-6]$/.test(k)) idx = Number(k) - 1;
      else if (/^[A-F]$/.test(k)) idx = k.charCodeAt(0) - 65;
      if (idx >= 0 && idx < (question.options || []).length) { e.preventDefault(); answer(LETTERS[idx]); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [question, hasAnswered, showingRoundResult, paused, onAnswer]); // eslint-disable-line react-hooks/exhaustive-deps

  if (section) {
    return <SectionSplash section={section} />;
  }

  if (!question) {
    return (
      <div className="bf-screen">
        <Hive />
        <div className="bf-waiting">
          <div className="bf-bee-loader" aria-hidden="true">🐝</div>
          <p>The hive is waking up…</p>
        </div>
      </div>
    );
  }

  const type = BUZZ_TYPES[question.buzz_type] || BUZZ_TYPES.BUZZWORD;
  const totalRounds = question.totalRounds || 30;
  const sorted = (players ? [...players] : []).sort((a, b) => (b.score || 0) - (a.score || 0));
  const myRank = Math.max(1, sorted.findIndex(p => p.username === username) + 1);
  const combo = Math.min(5, streak);
  const optionText = (letter) => question.options?.[(letter || 'A').charCodeAt(0) - 65] || '';

  // ── Between cards: the answer, why, and the table ─────────────────────
  if (showingRoundResult && roundResults) {
    const table = [...(roundResults.players || [])].sort((a, b) => (b.score || 0) - (a.score || 0));
    const verdicts = new Map((roundResults.results || []).map(r => [r.id, r]));
    return (
      <div className="bf-screen">
        <Hive />
        <Hud round={round} totalRounds={totalRounds} score={myScore} streak={streak} rank={myRank} field={sorted.length}
          canPause={canPause} paused={paused} onPause={onPause} onForfeit={askForfeit} />
        {forfeitDialog || (paused && <PauseOverlay onResume={() => onPause?.(false)} />)}
        <div className={`bf-reveal${paused ? ' is-paused' : ''}`}>
          <div className="bf-reveal-card">
            <div className="bf-reveal-top">
              <TypeBadge type={type} />
              {question.topic && <span className="bf-chip">{question.topic}</span>}
            </div>
            <p className="bf-reveal-clue">{question.question}</p>
            {/* Every option, not just the answer: what you picked, what it
                was, and the two you did not, readable at full size. */}
            <div className="bf-reveal-opts">
              {question.options.map((opt, i) => {
                const letter = LETTERS[i];
                const right = letter === roundResults.correctAnswer;
                const mine = letter === myAnswer;
                return (
                  <div key={letter} className={`bf-reveal-opt${right ? ' is-right' : ''}${mine && !right ? ' is-wrong' : ''}`}>
                    <span className="bf-reveal-key">{letter}</span>
                    <span className="bf-reveal-opt-text">{opt}</span>
                    {right && <span className="bf-reveal-tag">✓ Answer</span>}
                    {mine && !right && <span className="bf-reveal-tag">Your pick</span>}
                  </div>
                );
              })}
            </div>
            {roundResults.explanation && (
              <div className="bf-reveal-why">
                <span className="bf-reveal-why-tag">💡 High-yield</span>
                <Explanation text={roundResults.explanation} />
              </div>
            )}
            <QuestionNotes id={question?.id} />

            {onSkip && (
              <NextVote
                votes={skipVotes?.votes ?? 0}
                need={skipVotes?.need ?? 1}
                voted={voted}
                onVote={() => { if (!voted) { setVoted(true); buzzSfx.skip(); onSkip(); } }}
              />
            )}
          </div>

          <div className="bf-table">
            <div className="bf-table-head">🏆 Hive leaderboard</div>
            {table.map((p, i) => {
              const v = verdicts.get(p.id);
              const mark = !v || !v.answered ? '·' : v.correct ? '✓' : '✗';
              return (
                <div key={p.id} className={`bf-row${p.username === username ? ' is-me' : ''}${i < 3 ? ` is-top is-top${i + 1}` : ''}`} style={{ '--i': i }}>
                  <span className="bf-row-rank">{i === 0 ? '👑' : i + 1}</span>
                  <span className="bf-row-name">{p.username}</span>
                  {p.streak >= 3 && <span className="bf-row-fire" title={`${p.streak} in a row`}>🔥{p.streak}</span>}
                  <span className={`bf-row-mark${v?.correct ? ' is-ok' : v?.answered ? ' is-bad' : ''}`}>{mark}</span>
                  <span className="bf-row-score">{p.score || 0}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // ── The card ──────────────────────────────────────────────────────────
  const urgent = timeLeft <= 3 && !hasAnswered;
  return (
    <div className={`bf-screen${urgent ? ' is-urgent' : ''}`}>
      <Hive />
      <Hud round={round} totalRounds={totalRounds} score={myScore} streak={streak} rank={myRank} field={sorted.length}
        canPause={canPause} paused={paused} onPause={onPause} onForfeit={askForfeit} />
      {forfeitDialog || (paused && <PauseOverlay onResume={() => onPause?.(false)} />)}

      <div className={`bf-stage${paused ? ' is-paused' : ''}`}>
        <div className={`bf-card${flash ? ` is-${flash}` : ''}`} style={{ '--type': type.hue }} key={question.id}>
          <div className="bf-card-top">
            <TypeBadge type={type} />
            <div className="bf-chips">
              {question.subject && <span className="bf-chip bf-chip--subject">{SUBJECT_LABEL[question.subject] || question.subject}</span>}
              {question.topic && <span className="bf-chip">{question.topic}</span>}
              {question.section && (
                <span className="bf-chip bf-chip--section">Section {question.section.index + 1}/{question.section.total}</span>
              )}
            </div>
            <div className={`bf-ring${urgent ? ' is-urgent' : ''}`} aria-label={`${timeLeft} seconds left`}>
              <svg viewBox="0 0 100 100">
                <circle className="bf-ring-bg" cx="50" cy="50" r="44" />
                <circle
                  className="bf-ring-fg"
                  cx="50" cy="50" r="44"
                  strokeDasharray={RING}
                  strokeDashoffset={RING * (1 - fraction)}
                />
              </svg>
              <span className="bf-ring-n">{hasAnswered && !answerResult ? '🐝' : timeLeft}</span>
            </div>
          </div>

          <p className="bf-clue">{question.question}</p>

          {question.image_url && (
            <img className="bf-img" src={question.image_url} alt="" onError={e => { e.currentTarget.style.display = 'none'; }} />
          )}

          <div className="bf-options">
            {question.options.map((opt, i) => {
              const letter = LETTERS[i];
              const mine = myAnswer === letter;
              const right = revealCorrect && letter === answerResult?.correctAnswer;
              const wrong = revealCorrect && mine && !answerResult?.correct;
              const cls = [
                'bf-opt',
                !hasAnswered && 'is-live',
                mine && 'is-mine',
                right && 'is-right',
                wrong && 'is-wrong',
                revealCorrect && !right && !wrong && 'is-dim',
              ].filter(Boolean).join(' ');
              return (
                <button key={letter} type="button" className={cls} onClick={() => answer(letter)} disabled={hasAnswered || paused} style={{ '--d': `${i * 0.06}s` }}>
                  <span className="bf-opt-key">{i + 1}</span>
                  <span className="bf-opt-text">{opt}</span>
                  {right && <span className="bf-opt-mark">✓</span>}
                  {wrong && <span className="bf-opt-mark">✗</span>}
                </button>
              );
            })}
          </div>

          {hasAnswered && !answerResult && (
            <div className="bf-locked">🔒 Locked in — {answeredCount}/{totalAlive} buzzed</div>
          )}

          {answerResult && (
            answerResult.correct ? (
              <div className="bf-burst" key={`b${question.id}`}>
                <span className="bf-burst-word">BUZZ!</span>
                <span className="bf-burst-pts">+{answerResult.pointsEarned || 100}</span>
                {streak >= 3 && <span className="bf-burst-streak">🔥 {streak} in a row</span>}
                <Sparks />
              </div>
            ) : (
              <div className="bf-miss" key={`m${question.id}`}>
                {myAnswer ? 'Stung!' : 'Too slow!'} <span>It was {answerResult.correctAnswer} — {optionText(answerResult.correctAnswer)}</span>
              </div>
            )
          )}
        </div>

        <aside className="bf-side">
          <div className="bf-combo" aria-label={`Combo ${combo} of 5`}>
            <span className="bf-combo-label">Combo</span>
            <div className="bf-combo-cells">
              {[1, 2, 3, 4, 5].map(n => <span key={n} className={n <= combo ? 'is-on' : ''} />)}
            </div>
            <span className="bf-combo-best">Best 🔥 {bestStreak}</span>
          </div>
          {sorted.length > 0 && (
            <div className="bf-mini">
              {sorted.slice(0, 5).map((p, i) => (
                <div key={p.id} className={`bf-mini-row${p.username === username ? ' is-me' : ''}`}>
                  <span className="bf-mini-rank">{i === 0 ? '👑' : i + 1}</span>
                  <span className="bf-mini-name">{p.username}</span>
                  <span className="bf-mini-score">{p.score || 0}</span>
                </div>
              ))}
            </div>
          )}
          <button type="button" className="bf-calc-btn" onClick={() => setShowCalculator(v => !v)} title="Calculator">
            🧮 {showCalculator ? 'Hide' : 'Calculator'}
          </button>
          {showCalculator && <Calculator onClose={() => setShowCalculator(false)} />}
        </aside>
      </div>
    </div>
  );
}

/** Covers the card: a paused card is not a free look at the question. */
/**
 * "Topic change": the next section is about to start. Shown for the few
 * seconds the server waits before its first card.
 */
function SectionSplash({ section }) {
  useEffect(() => { buzzSfx.section(); }, [section.index]);
  return (
    <div className="bf-screen">
      <Hive />
      <div className="bf-section" key={section.index}>
        <span className="bf-section-kicker">
          {section.index === 0 ? 'First up' : 'Topic change'} · Section {section.index + 1} of {section.total}
        </span>
        <h2 className="bf-section-topic">{section.topic}</h2>
        <span className="bf-section-meta">{section.subjectName} · {section.count} card{section.count === 1 ? '' : 's'}</span>
        <div className="bf-section-bar"><i /></div>
        {section.next && <span className="bf-section-next">Then: {section.next}</span>}
      </div>
    </div>
  );
}

function PauseOverlay({ onResume }) {
  return (
    <div className="bf-pause" role="dialog" aria-label="Paused">
      <div className="bf-pause-box">
        <div className="bf-pause-icon" aria-hidden="true">⏸</div>
        <h2>Paused</h2>
        <p>The clock has stopped and the card is hidden.</p>
        <button type="button" className="bf-next-btn" onClick={onResume} autoFocus>▶ Resume</button>
        <small>P or Esc to resume</small>
      </div>
    </div>
  );
}

function ForfeitDialog({ solo, onCancel, onConfirm }) {
  return (
    <div className="bf-pause" role="dialog" aria-label="Forfeit">
      <div className="bf-pause-box">
        <div className="bf-pause-icon" aria-hidden="true">🏳️</div>
        <h2>{solo ? 'End this run?' : 'Leave this match?'}</h2>
        <p>
          {solo
            ? 'The run stops here and you see your results so far.'
            : 'You leave the match and go back to Online. The others keep playing.'}
        </p>
        <div className="bf-forfeit-actions">
          <button type="button" className="bf-next-btn" onClick={onCancel} autoFocus>Keep playing</button>
          <button type="button" className="bf-forfeit-confirm" onClick={onConfirm}>🏳️ Forfeit</button>
        </div>
      </div>
    </div>
  );
}

// Above this many cards the honeycomb would overflow the header, so a plain
// progress bar stands in for it.
const HONEYCOMB_MAX = 40;

function Hud({ round, totalRounds, score, streak, rank, field, canPause, paused, onPause, onForfeit }) {
  return (
    <header className="bf-hud">
      <div className="bf-brand"><span aria-hidden="true">🐝</span> BUZZ <b>FUN</b></div>
      {totalRounds > HONEYCOMB_MAX ? (
        <div className="bf-progress" aria-label={`Card ${round} of ${totalRounds}`}>
          <span style={{ width: `${Math.min(100, (round / Math.max(1, totalRounds)) * 100)}%` }} />
        </div>
      ) : (
        <div className="bf-honeycomb" aria-label={`Card ${round} of ${totalRounds}`}>
          {Array.from({ length: totalRounds }, (_, i) => (
            <span key={i} className={i + 1 < round ? 'is-done' : i + 1 === round ? 'is-now' : ''} />
          ))}
        </div>
      )}
      <div className="bf-hud-stats">
        <span className="bf-pill">Card <b>{round}</b>/{totalRounds}</span>
        {field > 1 && <span className="bf-pill">#{rank}</span>}
        <span className={`bf-pill bf-pill--fire${streak >= 3 ? ' is-hot' : ''}`}>🔥 <b>{streak}</b></span>
        <span className="bf-pill bf-pill--score">🍯 <b>{score || 0}</b></span>
        {canPause && onPause && (
          <button type="button" className="bf-pill bf-pause-btn" onClick={() => onPause(!paused)} aria-pressed={paused} title="Pause (P)">
            {paused ? '▶ Resume' : '⏸ Pause'}
          </button>
        )}
        {onForfeit && (
          <button type="button" className="bf-pill bf-forfeit-btn" onClick={onForfeit} title="Forfeit">
            🏳️ Forfeit
          </button>
        )}
      </div>
    </header>
  );
}

/**
 * One sentence per line. The built-in cards are plain text, so they are split
 * on sentence ends (not after e.g./i.e./vs. or a single initial); anything
 * with markup goes through the shared renderer untouched.
 */
const NO_SPLIT_AFTER = /(?:\be\.g|\bi\.e|\bvs|\betc|\bcf|\bDr|\bSt|\b[A-Z])\.$/;
function sentences(text) {
  const parts = String(text).split(/(?<=[.!?])\s+(?=[A-Z0-9"“(])/);
  const out = [];
  for (const p of parts) {
    if (out.length && NO_SPLIT_AFTER.test(out[out.length - 1])) out[out.length - 1] += ' ' + p;
    else out.push(p);
  }
  return out.map(x => x.trim()).filter(Boolean);
}
function Explanation({ text }) {
  // Real markup (bold, tags, [colour] codes, tables) goes through the shared
  // renderer. A lone asterisk is not markup: HLA-B*57:01 is a gene name.
  if (/(\*\*|<[a-z/]|\[\/?[a-z]+[\]=]|^#|\|\s)/m.test(text)) return <ExplanationText text={text} />;
  // One high-yield point per line, and a line holding two sentences splits too.
  const lines = String(text).split('\n').flatMap(sentences);
  return (
    <ul className="bf-why-list">
      {lines.map((l, i) => <li key={i} style={{ '--i': i }}>{l}</li>)}
    </ul>
  );
}

/** Move on before the timer: solo it is instant, with others it is a vote. */
function NextVote({ votes, need, voted, onVote }) {
  const solo = need <= 1;
  return (
    <div className="bf-next">
      <button type="button" className={`bf-next-btn${voted ? ' is-voted' : ''}`} onClick={onVote} disabled={voted}>
        {solo ? 'Next card →' : voted ? '✓ Voted to skip' : 'Vote to skip →'}
      </button>
      {!solo && (
        <span className="bf-next-count">
          <span className="bf-next-pips">
            {Array.from({ length: need }, (_, i) => <i key={i} className={i < votes ? 'is-on' : ''} />)}
          </span>
          {votes}/{need} ready
        </span>
      )}
    </div>
  );
}

function TypeBadge({ type }) {
  return (
    <span className="bf-type" style={{ '--type': type.hue }}>
      <span aria-hidden="true">{type.icon}</span> {type.label}
    </span>
  );
}

// Floating honeycomb backdrop — decorative, static positions.
function Hive() {
  return (
    <div className="bf-hive" aria-hidden="true">
      {[...Array(14)].map((_, i) => <span key={i} style={{ '--i': i }} />)}
    </div>
  );
}

function Sparks() {
  return (
    <span className="bf-sparks" aria-hidden="true">
      {[...Array(12)].map((_, i) => <i key={i} style={{ '--a': `${i * 30}deg` }} />)}
    </span>
  );
}
