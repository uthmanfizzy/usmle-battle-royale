import { useEffect, useMemo, useRef, useState } from 'react';
import socket from '../socket';
import { SERVER_URL } from '../serverUrl';
import { sprintSfx } from '../sprintSfx';
import './SystemSprint.css';

/**
 * System Sprint — rapid-fire high-yield questions on one system.
 *
 * The server (server/systemsprint/game.js) owns the clock and the scoring:
 * 20 s to answer, 10 s on the explanation, and either phase ends early when
 * every human has voted to skip. Most correct answers wins.
 *
 * Listens to ss_* socket events and asks for the current state on mount
 * (ss_sync), because the first question can arrive before this lazy
 * component mounts.
 */

export const EXAMS = [
  { id: 'step1', label: 'Step 1', hint: 'Mechanisms, pathophysiology, pharmacology' },
  { id: 'step2', label: 'Step 2 CK', hint: 'Next step, best initial treatment, management' },
  { id: 'both', label: 'Both exams', hint: 'Only what both exams ask' },
  { id: 'all', label: 'Everything', hint: 'The whole system, mixed' },
];
const EXAM_TAG = { S1: 'Step 1', S2: 'Step 2 CK', B: 'Both exams' };
const LETTERS = ['A', 'B', 'C', 'D'];

export function useSprintCatalog() {
  const [catalog, setCatalog] = useState(null);
  useEffect(() => {
    let cancelled = false;
    fetch(`${SERVER_URL}/api/system-sprint/catalog`)
      .then(r => (r.ok ? r.json() : null))
      .then(d => { if (!cancelled && d) setCatalog(d); })
      .catch(() => {
        if (!cancelled) setCatalog({ systems: [{ id: 'psychiatry', name: 'Psychiatry', icon: '🧠', counts: {} }], counts: [10, 20, 30, 50], seconds: 20, explainSeconds: 10 });
      });
    return () => { cancelled = true; };
  }, []);
  return catalog;
}

/** The lobby's settings: system, exam focus, length. Host edits; others read. */
export function SystemSprintLobby({ isHost, options, onChange }) {
  const catalog = useSprintCatalog();
  const o = { system: 'psychiatry', exam: 'all', count: 20, ...(options || {}) };
  const set = (patch) => onChange?.({ ...o, ...patch });
  const systems = catalog?.systems || [{ id: 'psychiatry', name: 'Psychiatry', icon: '🧠', counts: {} }];
  const sys = systems.find(s => s.id === o.system) || systems[0];
  const counts = catalog?.counts || [10, 20, 30, 50];
  const exam = EXAMS.find(e => e.id === o.exam) || EXAMS[3];
  const pool = sys?.counts?.[o.exam];
  return (
    <div className="lobby-duel-section ssp-lobby">
      <p className="lobby-duel-title">{isHost ? 'System Sprint settings' : 'The host has set'}</p>
      <div className="lobby-duel-row">
        <span className="lobby-duel-label">System</span>
        {isHost ? (
          <div className="lobby-duel-choice">
            {systems.map(s => (
              <button key={s.id} type="button" className={`lobby-duel-chip${o.system === s.id ? ' is-on' : ''}`} aria-pressed={o.system === s.id} onClick={() => set({ system: s.id })}>{s.icon} {s.name}</button>
            ))}
          </div>
        ) : <span className="lobby-duel-value">{sys ? `${sys.icon} ${sys.name}` : 'Psychiatry'}</span>}
      </div>
      <div className="lobby-duel-row">
        <span className="lobby-duel-label">Exam</span>
        {isHost ? (
          <div className="lobby-duel-choice">
            {EXAMS.map(e => (
              <button key={e.id} type="button" className={`lobby-duel-chip${o.exam === e.id ? ' is-on' : ''}`} aria-pressed={o.exam === e.id} onClick={() => set({ exam: e.id })}>
                {e.label}{sys?.counts?.[e.id] != null ? ` · ${sys.counts[e.id]}` : ''}
              </button>
            ))}
          </div>
        ) : <span className="lobby-duel-value">{exam.label}</span>}
      </div>
      <div className="lobby-duel-row">
        <span className="lobby-duel-label">Questions</span>
        {isHost ? (
          <div className="lobby-duel-choice">
            {counts.map(n => (
              <button key={n} type="button" className={`lobby-duel-chip${o.count === n ? ' is-on' : ''}`} aria-pressed={o.count === n} onClick={() => set({ count: n })}>{n}</button>
            ))}
          </div>
        ) : <span className="lobby-duel-value">{o.count}</span>}
      </div>
      <p className="lobby-duel-note">
        {exam.hint}{pool != null ? ` — ${pool} questions in this pool${pool < o.count ? `, so the match will be ${pool} long` : ''}` : ''}.
        {' '}{catalog?.seconds || 20} s to answer, {catalog?.explainSeconds || 10} s on the explanation; everyone can vote to skip. Most correct answers wins.
      </p>
    </div>
  );
}

const secsLeft = (endsAt, now) => Math.max(0, Math.ceil((endsAt - now) / 1000));

export default function SystemSprintGame({ players = [], username, isHost, gameResult, muted, onToggleMute, onLeave, onPlayAgain }) {
  const [question, setQuestion] = useState(null);   // ss_question payload + endsAt
  const [reveal, setReveal] = useState(null);       // ss_reveal payload + endsAt
  const [mine, setMine] = useState(null);           // { index, correct }
  const [progress, setProgress] = useState({ answered: [], votes: 0, voters: 1 });
  const [voted, setVoted] = useState(false);
  const [now, setNow] = useState(Date.now());
  const [confirmLeave, setConfirmLeave] = useState(false);
  const lastTick = useRef(null);
  const myId = socket.id;

  useEffect(() => {
    const onQ = (q) => {
      setQuestion({ ...q, endsAt: Date.now() + (q.msLeft ?? 20000) });
      setReveal(null);
      setMine(null);
      setVoted(false);
      sprintSfx.question();
    };
    const onMine = (m) => setMine(m);
    const onR = (r) => {
      setReveal({ ...r, endsAt: Date.now() + (r.msLeft ?? 10000) });
      setVoted(false);
    };
    const onP = (p) => setProgress(p);
    socket.on('ss_question', onQ);
    socket.on('ss_mine', onMine);
    socket.on('ss_reveal', onR);
    socket.on('ss_progress', onP);
    socket.emit('ss_sync');
    return () => {
      socket.off('ss_question', onQ);
      socket.off('ss_mine', onMine);
      socket.off('ss_reveal', onR);
      socket.off('ss_progress', onP);
    };
  }, []);

  // A light clock: 4 renders a second is plenty for a seconds display.
  useEffect(() => {
    if (gameResult) return undefined;
    const t = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(t);
  }, [gameResult]);

  useEffect(() => { if (gameResult) sprintSfx.finish(); }, [gameResult]);

  const phase = gameResult ? 'done' : reveal ? 'explain' : question ? 'question' : 'intro';
  const total = question?.seconds || 20;
  const left = phase === 'question' ? secsLeft(question.endsAt, now) : phase === 'explain' ? secsLeft(reveal.endsAt, now) : 0;

  // Stopwatch ticks in the last five seconds of a question, once per second.
  useEffect(() => {
    if (phase !== 'question' || mine) return;
    if (left > 0 && left <= 5 && lastTick.current !== `${question.index}-${left}`) {
      lastTick.current = `${question.index}-${left}`;
      sprintSfx.tick();
    }
  }, [phase, left, mine, question]);

  function answer(i) {
    if (phase !== 'question' || mine || left <= 0) return;
    setMine({ index: i, correct: null });
    sprintSfx.lock();
    socket.emit('ss_answer', { index: i }, (res) => {
      if (res?.ok) {
        setMine({ index: i, correct: res.correct });
        (res.correct ? sprintSfx.right : sprintSfx.wrong)();
      } else if (res?.reason !== 'answered') {
        setMine(null);
      }
    });
  }

  function skip() {
    if (voted) return;
    setVoted(true);
    sprintSfx.vote();
    socket.emit('ss_skip', {}, (res) => { if (!res?.ok) setVoted(false); });
  }

  // Keyboard: 1-4 / A-D to answer, S or Enter to vote skip.
  useEffect(() => {
    const onKey = (e) => {
      if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
      const k = e.key.toLowerCase();
      const idx = ['1', '2', '3', '4'].indexOf(k) >= 0 ? ['1', '2', '3', '4'].indexOf(k) : ['a', 'b', 'c', 'd'].indexOf(k);
      if (phase === 'question' && idx >= 0 && question?.options?.[idx] != null) answer(idx);
      else if ((k === 's' || k === 'enter') && (phase === 'question' || phase === 'explain')) skip();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const roster = useMemo(() => {
    const st = reveal?.standings;
    if (st) return st.map(s => ({ id: s.id, username: s.username, isBot: s.isBot, correct: s.correct }));
    return players.map(p => ({ id: p.id, username: p.username, isBot: p.isBot, correct: p.score || 0 }))
      .sort((a, b) => b.correct - a.correct);
  }, [reveal, players]);

  const sys = question?.system || gameResult?.system || { name: 'Psychiatry', icon: '🧠' };
  const meStanding = reveal?.standings?.find(s => s.id === myId);

  return (
    <div className="ssp-root" data-phase={phase}>
      <div className="ssp-track" aria-hidden="true" />
      <header className="ssp-top">
        <div className="ssp-brand">
          <span className="ssp-brand-icon" aria-hidden="true">{sys.icon}</span>
          <span className="ssp-brand-text">
            <strong>System Sprint</strong>
            <small>{sys.name}{question?.examFocus ? ` · ${(EXAMS.find(e => e.id === question.examFocus) || {}).label}` : ''}</small>
          </span>
        </div>
        {question && phase !== 'done' && (
          <div className="ssp-count" aria-label={`Question ${question.index} of ${question.total}`}>
            <b>{question.index}</b><span>/{question.total}</span>
          </div>
        )}
        <div className="ssp-top-actions">
          {meStanding && <span className="ssp-mescore" title="Your correct answers">✓ {meStanding.correct}</span>}
          <button type="button" className="ssp-icon-btn" onClick={onToggleMute} aria-label={muted ? 'Sound on' : 'Sound off'}>{muted ? '🔇' : '🔊'}</button>
          {phase !== 'done' && (
            confirmLeave ? (
              <span className="ssp-confirm">
                Leave the sprint?
                <button type="button" className="ssp-text-btn ssp-text-btn--danger" onClick={onLeave}>Leave</button>
                <button type="button" className="ssp-text-btn" onClick={() => setConfirmLeave(false)}>Stay</button>
              </span>
            ) : <button type="button" className="ssp-icon-btn" onClick={() => setConfirmLeave(true)} aria-label="Leave">✕</button>
          )}
        </div>
      </header>

      {phase === 'intro' && (
        <main className="ssp-intro">
          <div className="ssp-intro-icon" aria-hidden="true">{sys.icon}</div>
          <h1>On your marks</h1>
          <p>20 seconds a question · 10 seconds on the answer · vote to skip when you are ready</p>
          <div className="ssp-intro-dots" aria-hidden="true"><i /><i /><i /></div>
        </main>
      )}

      {(phase === 'question' || phase === 'explain') && question && (
        <main className="ssp-stage">
          <section className="ssp-main">
            <div className={`ssp-timer${phase === 'explain' ? ' is-explain' : ''}${phase === 'question' && left <= 5 ? ' is-low' : ''}`}>
              <div className="ssp-timer-bar">
                <span
                  key={`${phase}-${question.index}`}
                  className="ssp-timer-fill"
                  style={{ animationDuration: `${phase === 'explain' ? (reveal.msLeft || 10000) : (question.msLeft || total * 1000)}ms` }}
                />
              </div>
              <span className="ssp-timer-num">{left}s</span>
              <span className="ssp-timer-label">{phase === 'explain' ? 'explanation' : 'to answer'}</span>
            </div>

            <article className="ssp-card">
              <div className="ssp-chips">
                <span className="ssp-chip">{question.topic}</span>
                <span className={`ssp-chip ssp-chip--exam ssp-chip--${question.exam}`}>{EXAM_TAG[question.exam] || question.exam}</span>
              </div>
              <h2 className="ssp-q">{question.question}</h2>
              <div className="ssp-options" role="group" aria-label="Answers">
                {question.options.map((opt, i) => {
                  const isMine = mine?.index === i;
                  const isRight = phase === 'explain' && reveal.correctIndex === i;
                  const isWrongPick = phase === 'explain' && isMine && reveal.correctIndex !== i;
                  const pickers = phase === 'explain' ? reveal.results.filter(r => r.index === i) : [];
                  const cls = ['ssp-opt'];
                  if (isMine) cls.push('is-mine');
                  if (isRight) cls.push('is-right');
                  if (isWrongPick) cls.push('is-wrong');
                  if (phase === 'explain' && !isRight && !isMine) cls.push('is-dim');
                  return (
                    <button
                      key={i}
                      type="button"
                      className={cls.join(' ')}
                      onClick={() => answer(i)}
                      disabled={phase !== 'question' || Boolean(mine) || left <= 0}
                      aria-pressed={isMine}
                    >
                      <span className="ssp-opt-letter">{LETTERS[i]}</span>
                      <span className="ssp-opt-text">{opt}</span>
                      {pickers.length > 0 && (
                        <span className="ssp-opt-pickers" title={pickers.map(p => p.username).join(', ')}>
                          {pickers.slice(0, 4).map(p => <i key={p.id}>{(p.username || '?').replace(/\s*🤖$/, '').slice(0, 1).toUpperCase()}</i>)}
                          {pickers.length > 4 && <i>+{pickers.length - 4}</i>}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {phase === 'question' && mine && (
                <p className={`ssp-locked${mine.correct === true ? ' is-right' : mine.correct === false ? ' is-wrong' : ''}`} role="status">
                  {mine.correct == null ? 'Locked in…' : mine.correct ? '✓ Correct — locked in' : '✗ Not this one — answer shows when the clock runs out'}
                </p>
              )}
              {phase === 'question' && !mine && left <= 0 && <p className="ssp-locked is-wrong" role="status">Time</p>}

              {phase === 'explain' && (
                <div className="ssp-explain">
                  <p className="ssp-explain-head">
                    {mine ? (reveal.correctIndex === mine.index ? <b className="ok">✓ You got it</b> : <b className="bad">✗ Missed</b>) : <b className="bad">⏱ No answer</b>}
                    <span>Answer: <strong>{reveal.options[reveal.correctIndex]}</strong></span>
                  </p>
                  <p className="ssp-explain-text">{reveal.explanation}</p>
                </div>
              )}
            </article>

            <div className="ssp-skip-row">
              <button type="button" className={`ssp-skip${voted ? ' is-voted' : ''}`} onClick={skip} disabled={voted}>
                {voted ? '✓ Voted to skip' : phase === 'explain' ? (reveal.isLast ? 'Finish ⏭' : 'Next question ⏭') : mine ? 'Skip the wait ⏭' : 'Skip question ⏭'}
              </button>
              <span className="ssp-skip-count">
                {progress.voters > 1 ? `${progress.votes}/${progress.voters} voted to skip` : phase === 'explain' ? 'Moves on by itself when the bar runs out' : 'Skip moves straight to the answer'}
              </span>
            </div>
          </section>

          <aside className="ssp-side" aria-label="Players">
            <p className="ssp-side-title">Standings</p>
            <ol className="ssp-roster">
              {roster.map((p, i) => {
                const answered = progress.answered?.includes(p.id);
                const res = phase === 'explain' ? reveal.results.find(r => r.id === p.id) : null;
                return (
                  <li key={p.id} className={`ssp-row${p.id === myId ? ' is-me' : ''}`}>
                    <span className="ssp-row-place">{i + 1}</span>
                    <span className="ssp-row-name">{p.username}</span>
                    <span className="ssp-row-state">
                      {phase === 'question' ? (answered ? <i className="dot on" title="Answered" /> : <i className="dot" title="Thinking" />)
                        : res ? (res.correct ? <i className="mark ok">✓{res.seconds != null ? ` ${res.seconds}s` : ''}</i> : <i className="mark bad">{res.answered ? '✗' : '–'}</i>) : null}
                    </span>
                    <span className="ssp-row-score">{p.correct}</span>
                  </li>
                );
              })}
            </ol>
            <p className="ssp-side-hint">Keys: 1–4 answer · S skip</p>
          </aside>
        </main>
      )}

      {phase === 'done' && gameResult && (
        <SprintResults result={gameResult} myId={myId} username={username} isHost={isHost} onLeave={onLeave} onPlayAgain={onPlayAgain} />
      )}
    </div>
  );
}

function SprintResults({ result, myId, username, isHost, onLeave, onPlayAgain }) {
  const rows = result.players || [];
  const me = rows.find(r => r.id === myId) || rows.find(r => r.username === username);
  const top = rows.slice(0, 3);
  const exam = EXAMS.find(e => e.id === result.exam);
  return (
    <main className="ssp-results">
      <div className="ssp-results-head">
        <p className="ssp-kicker">{result.system?.icon} {result.system?.name} sprint{exam ? ` · ${exam.label}` : ''}{result.reason === 'forfeit' ? ' · ended early' : ''}</p>
        <h1>{rows.length > 1 ? `${result.winner} wins` : 'Sprint complete'}</h1>
        {me && <p className="ssp-results-me">You got <b>{me.correct}</b> of {result.total} right{me.bestStreak > 1 ? ` · best streak ${me.bestStreak}` : ''}</p>}
      </div>

      {rows.length > 1 && (
        <div className="ssp-podium">
          {[1, 0, 2].map(i => top[i] && (
            <div key={top[i].id} className={`ssp-step ssp-step--${i + 1}`}>
              <span className="ssp-step-name">{top[i].username}</span>
              <span className="ssp-step-score">{top[i].correct}</span>
              <span className="ssp-step-block">{i + 1}</span>
            </div>
          ))}
        </div>
      )}

      <table className="ssp-table">
        <thead><tr><th>#</th><th>Player</th><th>Correct</th><th>Accuracy</th><th>Time on correct</th></tr></thead>
        <tbody>
          {rows.map(r => (
            <tr key={r.id} className={r.id === me?.id ? 'is-me' : ''}>
              <td>{r.place}</td>
              <td>{r.username}</td>
              <td><b>{r.correct}</b>/{result.total}</td>
              <td>{result.total ? Math.round((r.correct / result.total) * 100) : 0}%</td>
              <td>{r.seconds}s</td>
            </tr>
          ))}
        </tbody>
      </table>

      {me?.review && (
        <div className="ssp-review">
          <div className="ssp-review-cols">
            <div>
              <p className="ssp-review-title ok">Strong topics</p>
              {me.review.strong.length ? me.review.strong.map(t => <span key={t.topic} className="ssp-tag ok">{t.topic} {t.correct}/{t.played}</span>) : <span className="ssp-muted">None perfect this time</span>}
            </div>
            <div>
              <p className="ssp-review-title bad">To revise</p>
              {me.review.weak.length ? me.review.weak.map(t => <span key={t.topic} className="ssp-tag bad">{t.topic} {t.correct}/{t.played}</span>) : <span className="ssp-muted">Nothing missed</span>}
            </div>
          </div>
          {me.review.missed.length > 0 && (
            <details className="ssp-missed">
              <summary>Questions you missed ({me.review.missed.length})</summary>
              <ul>
                {me.review.missed.map((m, i) => (
                  <li key={i}><span>{m.question}</span><b>{m.answer}</b></li>
                ))}
              </ul>
            </details>
          )}
        </div>
      )}

      <div className="ssp-results-actions">
        {isHost && <button type="button" className="ssp-btn ssp-btn--go" onClick={onPlayAgain}>Run it again</button>}
        {!isHost && <span className="ssp-muted">The host can start another sprint.</span>}
        <button type="button" className="ssp-btn" onClick={onLeave}>Leave</button>
      </div>
    </main>
  );
}
