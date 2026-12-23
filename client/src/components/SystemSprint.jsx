import StudyExport from './StudyExport';
import { RATINGS, sprintRatings, rateSprint } from '../gaps/sprintRatings';
import QuestionNotes from './QuestionNotes';
import { sendSeen } from './sendSprintSeen';
export { sendSeen };
import { useEffect, useMemo, useRef, useState } from 'react';
import socket from '../socket';
import { SERVER_URL } from '../serverUrl';
import { sprintSfx } from '../sprintSfx';
import { recordSprint, markSeen, seenSince, startOfDay, todayStr } from './sprintStats';
import { getPsychosisVolume, setPsychosisVolume, setPsychosisCyber } from '../audio';
import CyberBreach from './CyberBreach';
import { arrowTable } from './arrowTable';
import './SystemSprint.css';

/**
 * Psychosis (mode id system_sprint; it was called System Sprint) — rapid-fire
 * high-yield questions on one system.
 *
 * The server (server/systemsprint/game.js) owns the clock and the scoring:
 * 20 s to answer, 10 s on the explanation, and either phase ends early when
 * every human has voted to skip. Most points wins.
 *
 * Listens to ss_* socket events and asks for the current state on mount
 * (ss_sync), because the first question can arrive before this lazy
 * component mounts. During the explanation every option can be tapped to see
 * why it is wrong (the server sends one note per wrong option).
 */

export const EXAMS = [
  { id: 'step1', label: 'Step 1', hint: 'Mechanisms, pathophysiology, pharmacology' },
  { id: 'step2', label: 'Step 2 CK', hint: 'Next step, best initial treatment, management' },
  { id: 'both', label: 'Both exams', hint: 'Only what both exams ask' },
  { id: 'all', label: 'Everything', hint: 'The whole system, mixed' },
];
// HY mode (Past USMLE papers): no systems, just which exam, or a mix of both.
export const HY_EXAMS = [
  { id: 'step1', label: 'Step 1', hint: 'Past Step 1 recall papers' },
  { id: 'step2', label: 'Step 2 CK', hint: 'Past Step 2 CK recall papers' },
  { id: 'all', label: 'Mix', hint: 'Step 1 and Step 2 CK papers, mixed' },
];
// The host's HY choice can also leave it to each player: everyone picks
// Step 1, Step 2 CK or Mix for themselves and gets their own questions.
const HY_FOCUS = [...HY_EXAMS, { id: 'each', label: 'Each player picks', hint: 'Everyone picks Step 1, Step 2 CK or Mix for themselves and gets their own questions, on the same clock' }];
/** The label of an exam focus; HY mode calls 'all' a mix. */
export const examLabel = (id, hy) => ((hy ? HY_FOCUS : EXAMS).find(e => e.id === id) || {}).label;
const EXAM_TAG = { S1: 'Step 1', S2: 'Step 2 CK', B: 'Both exams' };
const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
const FALLBACK_CATALOG = { systems: [{ id: 'psychiatry', name: 'Psychiatry', icon: '🧠', counts: {} }], imageSystems: [], counts: [10, 20, 30, 50], seconds: 20, explainSeconds: 10 };

/** The systems for a mode: image mode has its own (figure questions only). */
export const sprintSystems = (catalog, images) => (images ? catalog?.imageSystems || [] : catalog?.systems || FALLBACK_CATALOG.systems);

export function useSprintCatalog() {
  const [catalog, setCatalog] = useState(null);
  useEffect(() => {
    let cancelled = false;
    fetch(`${SERVER_URL}/api/system-sprint/catalog`)
      .then(r => (r.ok ? r.json() : null))
      .then(d => { if (!cancelled) setCatalog(d || FALLBACK_CATALOG); })
      .catch(() => { if (!cancelled) setCatalog(FALLBACK_CATALOG); });
    return () => { cancelled = true; };
  }, []);
  return catalog;
}

export const MODE_NAME = 'Psychosis';

/** The options for "skip questions done": off, today, the last 3 days, or since a date. */
export function skipOptions(mode, date) {
  if (mode === 'today') return { skipSeen: 'today', skipFrom: startOfDay(), sinceDate: null };
  if (mode === 'days3') {
    // Today and the two days before it, from local midnight.
    const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - 2);
    return { skipSeen: 'days3', skipFrom: d.getTime(), sinceDate: null };
  }
  if (mode === 'since') {
    const d = date && /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : todayStr();
    return { skipSeen: 'since', skipFrom: startOfDay(d), sinceDate: d };
  }
  return { skipSeen: 'off', skipFrom: null, sinceDate: null };
}

const SKIP_LABELS = [['off', 'Off'], ['today', 'Done today'], ['days3', 'Last 3 days'], ['since', 'Since a date']];
const skipLabel = (o) => (o.skipSeen === 'today' ? 'Questions done today' : o.skipSeen === 'days3' ? 'Questions done in the last 3 days' : o.skipSeen === 'since' ? `Questions done since ${o.sinceDate || 'a date'}` : 'Off');

/**
 * Off / Done today / Last 3 days / Since a date, with a date box for the last one.
 * `variant` picks the look: 'lobby' (the shared lobby chips) or 'home'.
 */
export function SkipSeenPicker({ value, onChange, username, players = [], variant = 'lobby', disabled = false }) {
  const mode = value?.skipSeen || 'off';
  const date = value?.sinceDate || todayStr();
  const mine = mode !== 'off' && value?.skipFrom ? seenSince(username, value.skipFrom) : null;
  const people = variant === 'home' ? [{ id:'host', username:'Just me' }] : players.filter(p => !p.isBot);
  const chosen = value?.skipPlayers?.filter(id => people.some(p => p.id === id));
  const select = skipPlayers => {
    sprintSfx.tap();
    onChange({ skipSeen:mode, skipFrom:value.skipFrom, sinceDate:value.sinceDate, skipPlayers });
  };
  const chip = variant === 'home' ? 'ssh-skip-chip' : 'lobby-duel-chip';
  return (
    <div className={`ssp-skip-pick ssp-skip-pick--${variant}`}>
      <div className={variant === 'home' ? 'ssh-skip-chips' : 'lobby-duel-choice'}>
        {SKIP_LABELS.map(([id, label]) => (
          <button
            key={id}
            type="button"
            disabled={disabled}
            className={`${chip}${mode === id ? ' is-on' : ''}`}
            aria-pressed={mode === id}
            onClick={() => { sprintSfx.tap(); onChange({ ...skipOptions(id, date), skipPlayers:id === 'off' ? null : chosen }); }}
          >{label}</button>
        ))}
        {mode === 'since' && (
          <input
            type="date"
            className="ssp-skip-date"
            value={date}
            max={todayStr()}
            disabled={disabled}
            aria-label="Skip questions done since this date"
            onChange={(e) => e.target.value && onChange({ ...skipOptions('since', e.target.value), skipPlayers:chosen })}
          />
        )}
      </div>
      {mode !== 'off' && <>
        <strong className="ssp-skip-note">Whose completed questions should we skip?</strong>
        <div className={variant === 'home' ? 'ssh-skip-chips' : 'lobby-duel-choice'} role="group" aria-label="Skip history for">
          <button type="button" disabled={disabled} className={chip + (!chosen ? ' is-on' : '')}
            aria-pressed={!chosen} onClick={() => select(null)}>Everyone</button>
          {people.map(p => {
            const active = !!chosen?.includes(p.id);
            return <button key={p.id} type="button" disabled={disabled}
              className={chip + (active ? ' is-on' : '')} aria-pressed={active}
              onClick={() => select(active ? (chosen.length === 1 ? null : chosen.filter(id => id !== p.id))
                : [...(chosen || []),p.id])}>
              {active && '✓ '}{p.username}{p.id === socket.id && ' (you)'}
            </button>;
          })}
        </div>
        <small className="ssp-skip-note">
          {!chosen ? 'Skip a question if anyone in the room has seen it.'
            : !chosen.length ? 'Your selection left. Pick a name or Everyone.'
            : variant === 'home' ? 'Only your history counts. You can pick more players in the lobby.'
            : 'Only the selected players’ histories count. Tap more names to include them.'}
          {mine != null && (!chosen || chosen.includes(variant === 'home' ? 'host' : socket.id)) &&
            ' You’ve seen ' + mine + ' in this period on this device.'}
        </small>
      </>}
    </div>
  );
}

/**
 * Psychosis music volume: 🎵 and a slider, 0–200% (100% is the default level).
 * Saved in this browser; moves the music live. `compact` is the in-match size.
 */
export function PsyMusicVolume({ compact = false }) {
  const [v, setV] = useState(() => Math.round(getPsychosisVolume() * 100));
  const change = (n) => { setV(n); setPsychosisVolume(n / 100); };
  return (
    <label className={`ssp-musicvol${compact ? ' ssp-musicvol--compact' : ''}`} title={`Music volume ${v}%`}>
      <button type="button" className="ssp-musicvol-icon" aria-label={v ? 'Music off' : 'Music on'}
        onClick={(e) => { e.preventDefault(); change(v ? 0 : 100); }}>{v ? '🎵' : '🔈'}</button>
      <input type="range" min="0" max="200" step="5" value={v} aria-label="Music volume"
        onChange={(e) => change(Number(e.target.value))} />
      {!compact && <span className="ssp-musicvol-val">{v}%</span>}
    </label>
  );
}

/** The lobby's settings: system, exam focus, length, skip. Host edits; others read. */
// How many questions the match will have (the pool may be smaller than the length).
function pool0(catalog, o) {
  const sys = o.hy ? catalog?.hy : sprintSystems(catalog, o.images).find(s => s.id === o.system);
  const n = sys?.counts?.[o.exam];
  return n != null ? n : o.count;
}

function RatingFocus({ isHost, players, username }) {
  const [state, setState] = useState({ ids: [], pick: null });
  const [error, setError] = useState(false);
  const rows = useMemo(() => sprintRatings(username), [username]);
  useEffect(() => {
    const sync = () => socket.emit('ss_focus', { action: 'sync' });
    socket.on('ss_focus_state', setState);
    socket.on('connect', sync);
    if (socket.connected) sync();
    return () => {
      socket.off('ss_focus_state', setState);
      socket.off('connect', sync);
    };
  }, []);
  const sharing = state.ids.includes(socket.id);
  const available = players.filter(p => !p.isBot && state.ids.includes(p.id));
  const chosen = available.find(p => p.id === state.pick?.id);
  const send = data => {
    setError(false);
    if (!socket.connected) return setError(true);
    socket.timeout(4000).emit('ss_focus', data, err => setError(Boolean(err)));
  };
  return <>
    <div className="lobby-duel-row">
      <span className="lobby-duel-label">My ratings</span>
      <button type="button" className={'lobby-duel-chip' + (sharing ? ' is-on' : '')}
        disabled={!sharing && !rows.length} aria-pressed={sharing}
        onClick={() => send({action:'share', rows: sharing ? null : rows.map(r => [r.id,r.rating])})}>
        {sharing ? '✓ Sharing · Stop' : rows.length ? 'Share for this match' : 'No ratings yet'}
      </button>
    </div>
    <p className="lobby-duel-note">Rate questions after each answer. Ratings stay in this browser unless you share. Sharing lets the host prioritise your rated questions for one match. Everyone sees the selected player and category.</p>
    {isHost && available.length > 0 && <>
      <div className="lobby-duel-row">
        <span className="lobby-duel-label">Prioritise</span>
        <div className="lobby-duel-choice">
          <button type="button" className={'lobby-duel-chip' + (!chosen ? ' is-on' : '')}
            onClick={() => send({action:'pick',id:null})}>Standard mix</button>
          {available.map(p => <button type="button" key={p.id}
            className={'lobby-duel-chip' + (chosen === p ? ' is-on' : '')}
            onClick={() => send({action:'pick',id:p.id,rating:state.pick?.rating || 'knowledge_gap'})}>
            {p.username}</button>)}
        </div>
      </div>
      {chosen && <div className="lobby-duel-choice" role="group" aria-label="Rating to prioritise">
        {RATINGS.map(r => <button key={r.key} type="button"
          className={'lobby-duel-chip' + (state.pick.rating === r.key ? ' is-on' : '')}
          aria-pressed={state.pick.rating === r.key}
          onClick={() => send({action:'pick',id:chosen.id,rating:r.key})}>{r.icon} {r.label}</button>)}
      </div>}
    </>}
    {chosen && <p className="lobby-duel-note" role="status">
      {chosen.username} · {RATINGS.find(r => r.key === state.pick.rating)?.label} first.
      Skip done still applies. Remaining slots use the usual mix.
    </p>}
    {error && <p role="alert">Couldn’t confirm the change. Please try again.</p>}
  </>;
}

function SprintRating({ item, username }) {
  const [rating, setRating] = useState(() => sprintRatings(username).find(r => r.id === item.id)?.rating);
  const [failed, setFailed] = useState(false);
  function save(key) {
    try {
      rateSprint(username, item, key);
      setRating(key);
      setFailed(false);
    } catch { setFailed(true); }
  }
  return <div onKeyDown={e => e.stopPropagation()}>
    <small role="status">{failed ? 'Couldn’t save in this browser' : rating ? '✓ Saved on this device' : 'Rate your recall · optional'}</small>
    <div className="ssp-seg" style={{ display:'flex', flexWrap:'wrap', margin:'6px 0' }}
      role="group" aria-label="Rate your recall">
      {RATINGS.map(r => <button type="button" key={r.key} aria-pressed={rating === r.key}
        className={rating === r.key ? 'is-on' : ''} onClick={() => save(r.key)}>
        {r.icon} {r.label}
      </button>)}
    </div>
  </div>;
}

export function SystemSprintLobby({ isHost, options, onChange, username, players = [] }) {
  const catalog = useSprintCatalog();
  const o = { system: 'psychiatry', exam: 'all', count: 20, skipSeen: 'off', skipFrom: null, sinceDate: null, cyber: false, images: false, hy: false, ...(options || {}) };
  const cyberN = o.cyber ? Math.max(1, Math.round(Math.min(o.count, pool0(catalog, o)) / 3)) : 0;
  const set = (patch) => onChange?.({ ...o, ...patch });
  const imageSystems = catalog?.imageSystems || [];
  const hyOn = Boolean(catalog?.hy?.counts?.all);
  const systems = sprintSystems(catalog, o.images);
  const sys = o.hy ? catalog?.hy : systems.find(s => s.id === o.system) || systems[0];
  // Switching mode swaps the system list, so pick that mode's first system.
  // HY has no systems: only Step 1 / Step 2 CK / Mix.
  const setMode = (mode) => set(mode === 'hy'
    ? { hy: true, images: false, system: 'hy', exam: ['step1', 'step2'].includes(o.exam) ? o.exam : 'all' }
    : { hy: false, images: mode === 'images', system: mode === 'images' ? (imageSystems[0]?.id || o.system) : 'psychiatry', exam: mode === 'images' ? 'all' : o.exam });
  const mode = o.hy ? 'hy' : o.images ? 'images' : 'questions';
  const MODES = [['questions', '📝 Questions'], ['images', '🖼 Image only'], ['hy', '🔥 HY']];
  const counts = catalog?.counts || [10, 20, 30, 50];
  const examList = o.hy ? HY_FOCUS : EXAMS;
  // HY "each picks": this player's own track, kept by the server (picks).
  const myTrack = o.picks?.[socket.id] || 'all';
  const pickTrack = (exam) => { sprintSfx.tap(); socket.emit('ss_pick_exam', { exam }); };
  const exam = examList.find(e => e.id === o.exam) || examList[examList.length - 1];
  const pool = sys?.counts?.[o.exam];
  return (
    <div className="lobby-duel-section ssp-lobby">
      <p className="lobby-duel-title">{isHost ? `${MODE_NAME} settings` : 'The host has set'}</p>
      <div className="lobby-duel-row">
        <span className="lobby-duel-label">Mode</span>
        {isHost ? (
          <div className="lobby-duel-choice">
            {MODES.map(([v, label]) => (
              <button key={v} type="button" className={`lobby-duel-chip${mode === v ? ' is-on' : ''}`} aria-pressed={mode === v}
                disabled={(v === 'images' && !imageSystems.length) || (v === 'hy' && !hyOn)} onClick={() => setMode(v)}>{label}</button>
            ))}
          </div>
        ) : <span className="lobby-duel-value">{MODES.find(m => m[0] === mode)[1]}</span>}
      </div>
      {!o.hy && <div className="lobby-duel-row">
        <span className="lobby-duel-label">System</span>
        {isHost ? (
          <div className="lobby-duel-choice">
            {systems.map(s => (
              <button key={s.id} type="button" className={`lobby-duel-chip${o.system === s.id ? ' is-on' : ''}`} aria-pressed={o.system === s.id} onClick={() => set({ system: s.id })}>{s.icon} {s.name}{o.images ? ` · ${s.count}` : ''}</button>
            ))}
          </div>
        ) : <span className="lobby-duel-value">{sys ? `${sys.icon} ${sys.name}` : 'Psychiatry'}</span>}
      </div>}
      {!o.images && <div className="lobby-duel-row">
        <span className="lobby-duel-label">Exam</span>
        {isHost ? (
          <div className="lobby-duel-choice">
            {examList.map(e => (
              <button key={e.id} type="button" className={`lobby-duel-chip${o.exam === e.id ? ' is-on' : ''}`} aria-pressed={o.exam === e.id} onClick={() => set({ exam: e.id })}>
                {e.label}{sys?.counts?.[e.id] != null ? ` · ${sys.counts[e.id]}` : ''}
              </button>
            ))}
          </div>
        ) : <span className="lobby-duel-value">{exam.label}</span>}
      </div>}
      {o.hy && o.exam === 'each' && <div className="lobby-duel-row">
        <span className="lobby-duel-label">Your exam</span>
        <div className="lobby-duel-choice">
          {HY_EXAMS.map(e => (
            <button key={e.id} type="button" className={`lobby-duel-chip${myTrack === e.id ? ' is-on' : ''}`} aria-pressed={myTrack === e.id} onClick={() => pickTrack(e.id)}>
              {e.label}{catalog?.hy?.counts?.[e.id] != null ? ` · ${catalog.hy.counts[e.id]}` : ''}
            </button>
          ))}
        </div>
      </div>}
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
      <div className="lobby-duel-row">
        <span className="lobby-duel-label">Skip done</span>
        {isHost ? (
          <SkipSeenPicker players={players} value={o} username={username} onChange={(p) => set(p)} />
        ) : (
          <span className="lobby-duel-value">
            {skipLabel(o)}{o.skipSeen !== 'off' && ' · ' + (o.skipPlayers
              ? players.filter(p => o.skipPlayers.includes(p.id)).map(p => p.username).join(', ') || 'Waiting for selection'
              : 'Everyone')}
          </span>
        )}
      </div>
      <div className="lobby-duel-row">
        <span className="lobby-duel-label">Cyberpsychosis</span>
        {isHost ? (
          <div className="lobby-duel-choice">
            {[[false, 'Off'], [true, '☠ On']].map(([v, label]) => (
              <button key={label} type="button" className={`lobby-duel-chip${o.cyber === v ? ' is-on' : ''}${v ? ' ssp-cyber-chip' : ''}`} aria-pressed={o.cyber === v} onClick={() => set({ cyber: v })}>{label}</button>
            ))}
          </div>
        ) : <span className="lobby-duel-value">{o.cyber ? '☠ On' : 'Off'}</span>}
      </div>
      <StudyExport modes="system_sprint" items={sprintRatings(username)} />
      <RatingFocus isHost={isHost} players={players} username={username} />
      <div className="lobby-duel-row">
        <span className="lobby-duel-label">Music</span>
        <PsyMusicVolume />
      </div>
      <p className="lobby-duel-note">
        {o.hy ? `HY: questions from the Past USMLE recall papers (HY Fun). ${exam.hint}` : o.images ? `Image only: every question shows a First Aid figure to read${sys && !sys.count ? '. No pictures have been imported for this system yet, so it cannot start' : ''}` : exam.hint}{pool != null ? ` — ${pool} questions in this pool${pool < o.count ? `, so the match will be ${pool} long` : ''}` : ''}.
        {' '}{catalog?.seconds || 20} s to answer (the answer shows as soon as everyone has answered), {catalog?.explainSeconds || 10} s on the explanation. Most points wins.
        {o.skipSeen !== 'off' ? ' Skipping seen questions can shorten the match.' : ''}
        {o.hy && o.exam === 'step1' && ' Unique Step 1 recalls, excluding biostatistics.'}
        {o.hy && o.cyber && catalog?.hy?.cyberCounts?.[o.exam] > 0 &&
          ` ${catalog.hy.cyberCounts[o.exam].toLocaleString()} Cyberpsychosis questions available.`}
        {o.cyber ? ` Cyberpsychosis ends the game with up to ${cyberN} question${cyberN === 1 ? '' : 's'}, two choices, ${catalog?.cyberSeconds || 10} s each, worth double points.` : ''}
      </p>
    </div>
  );
}

/**
 * The moving night track behind the home page and the game: lane lines that
 * scroll toward you, a few glowing orbs and speed streaks. Transform and
 * opacity only, no blur over it, so it stays cheap on phones.
 */
export function SprintBackdrop({ speed = 'normal' }) {
  return (
    <div className={`ssp-bg ssp-bg--${speed}`} aria-hidden="true">
      <div className="ssp-bg-glow" />
      <div className="ssp-bg-floor"><div className="ssp-bg-lanes" /></div>
      <div className="ssp-bg-orbs">{[0, 1, 2, 3, 4].map(i => <i key={i} />)}</div>
      <div className="ssp-bg-streaks">{[0, 1, 2, 3, 4, 5].map(i => <i key={i} />)}</div>
    </div>
  );
}

/** One-shot particle burst; re-key it to fire again. */
function Burst({ kind = 'ok', count = 18 }) {
  const bits = useMemo(() => Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2 + Math.random() * 0.4;
    const d = 70 + Math.random() * 90;
    return { x: Math.cos(a) * d, y: Math.sin(a) * d - 20, r: Math.random() * 360, s: 0.6 + Math.random() * 0.7, h: i % 4 };
  }), [count]);
  return (
    <span className={`ssp-burst ssp-burst--${kind}`} aria-hidden="true">
      {bits.map((b, i) => (
        <i key={i} className={`h${b.h}`} style={{ '--x': `${b.x}px`, '--y': `${b.y}px`, '--r': `${b.r}deg`, '--s': b.s }} />
      ))}
    </span>
  );
}

/** Confetti falling over the results when you win or score well. */
function Confetti({ count = 46 }) {
  const bits = useMemo(() => Array.from({ length: count }, (_, i) => ({
    left: Math.random() * 100, delay: Math.random() * 1.4, dur: 2.4 + Math.random() * 1.8,
    drift: (Math.random() - 0.5) * 160, rot: Math.random() * 720 - 360, h: i % 5,
  })), [count]);
  return (
    <div className="ssp-confetti" aria-hidden="true">
      {bits.map((b, i) => (
        <i key={i} className={`h${b.h}`} style={{ left: `${b.left}%`, animationDelay: `${b.delay}s`, animationDuration: `${b.dur}s`, '--dx': `${b.drift}px`, '--rot': `${b.rot}deg` }} />
      ))}
    </div>
  );
}

/** Counts a number up from 0 (for the results). */
function CountUp({ to, ms = 900 }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let raf = 0;
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / ms);
      setV(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to, ms]);
  return <>{v}</>;
}

/**
 * The loading screen before the first question: 3 · 2 · 1 · FIGHT through a
 * tunnel of spinning neon rings, with shards flying out, a screen shake on
 * FIGHT and a white flash as it hands over. Built from the "3·2·1 FIGHT
 * countdown" design (cf-* classes in SystemSprint.css). Runs 4.85 s; the
 * server holds the first question for 5 s (INTRO_MS).
 */
const SHARDS = [[12, -0.2], [41, -1.4], [77, -0.7], [103, -2.1], [139, -1.1], [166, -0.4], [198, -1.8], [224, -0.9], [251, -2.3], [287, -1.6], [315, -0.1], [342, -1.3]];
export function FightCountdown() {
  const [step, setStep] = useState(0);
  const [shake, setShake] = useState(false);
  const [flash, setFlash] = useState(false);
  useEffect(() => {
    sprintSfx.count(3);
    const ts = [
      setTimeout(() => { setStep(1); sprintSfx.count(2); }, 1000),
      setTimeout(() => { setStep(2); sprintSfx.count(1); }, 2000),
      setTimeout(() => { setStep(3); setShake(true); sprintSfx.fight(); }, 3000),
      setTimeout(() => setShake(false), 3480),
      setTimeout(() => { setStep(-1); setFlash(true); sprintSfx.flash(); }, 4250),
      setTimeout(() => setFlash(false), 4850),
    ];
    return () => ts.forEach(clearTimeout);
  }, []);
  return (
    <div className={`cf${shake ? ' shake' : ''}`}>
      <div className="cf-tunnel" aria-hidden="true">
        <div className="cf-core" />
        {[1, 2, 3, 4, 5, 6, 7, 8].map(n => <div key={n} className={`cf-ring r${n}`}><div className="cf-seg" /></div>)}
        <div className="cf-flare" />
        <div className="cf-shards">
          {SHARDS.map(([deg, delay], i) => (
            <div key={i} className="cf-shard" style={{ transform: `rotate(${deg}deg)` }}><i style={{ animationDelay: `${delay}s` }} /></div>
          ))}
        </div>
        <div className="cf-vignette" />
      </div>
      <div className="cf-count" aria-live="assertive">
        {step === 0 && <div key="3" className="cf-num">3</div>}
        {step === 1 && <div key="2" className="cf-num">2</div>}
        {step === 2 && <div key="1" className="cf-num">1</div>}
        {step === 3 && <div key="f" className="cf-num is-fight" data-text="FIGHT">FIGHT</div>}
      </div>
      {flash && <div className="cf-flash" aria-hidden="true" />}
    </div>
  );
}

const secsLeft = (endsAt, now) => Math.max(0, Math.ceil((endsAt - now) / 1000));
const STREAK_WORDS = { 3: 'On fire', 4: 'Unstoppable', 5: 'Blazing', 6: 'Untouchable', 7: 'Legendary' };

export default function SystemSprintGame({ players = [], username, isHost, gameResult, muted, onToggleMute, onLeave, onPlayAgain }) {
  const [question, setQuestion] = useState(null);   // ss_question payload + endsAt
  const [reveal, setReveal] = useState(null);       // ss_reveal payload + endsAt
  const [mine, setMine] = useState(null);           // { index, correct }
  const [progress, setProgress] = useState({ answered: [], votes: 0, voters: 1 });
  const [voted, setVoted] = useState(false);
  const [now, setNow] = useState(Date.now());
  const [confirmLeave, setConfirmLeave] = useState(false);
  const [fx, setFx] = useState(null);               // { kind: 'ok' | 'bad', key }
  const [streak, setStreak] = useState(0);
  const [popup, setPopup] = useState(null);         // { text, key }
  const [peek, setPeek] = useState(null);           // option index shown in the "why" panel
  const [zoom, setZoom] = useState(null);           // image mode: the figure shown full screen
  const [cyberIntro, setCyberIntro] = useState(null); // ss_cyber payload: the breach is playing
  const lastTick = useRef(null);
  const timeUpFor = useRef(null);
  const myId = socket.id;
  const activeRound = useRef(null);

  useEffect(() => {
    const onQ = (q) => {
      activeRound.current = q.index;
      setNow(Date.now());
      if (q.streak != null) setStreak(q.streak);
      setQuestion({ ...q, endsAt: Date.now() + (q.msLeft ?? 20000) });
      setReveal(null);
      setMine(null);
      setVoted(false);
      setPeek(null);
      setZoom(null);
      // Counts as done for "skip questions done today / since a date".
      if (q.id) markSeen(username, q.id);
      sprintSfx.question();
    };
    const onMine = (m) => setMine(m);
    const onR = (r) => {
      activeRound.current = null;
      // Recover even if the preceding question packet was missed.
      setQuestion(q => q?.index === r.index ? q : { ...r, system: q?.system });
      setCyberIntro(null);
      setReveal({ ...r, endsAt: Date.now() + (r.msLeft ?? 10000) });
      setVoted(Boolean(r.voted));
      const me = r.results?.find(x => x.id === socket.id);
      // Show why your own wrong pick was wrong straight away.
      setPeek(me && me.answered && !me.correct ? me.index : null);
      if (!me?.correct) setStreak(0);
      const st = r.standings?.find(x => x.id === socket.id);
      if (st) setStreak(st.streak || 0);
      sprintSfx.reveal();
    };
    const onP = (p) => setProgress(p);
    const onCyber = (c) => setCyberIntro({ ...c, key: Date.now() });
    socket.on('ss_question', onQ);
    socket.on('ss_cyber', onCyber);
    socket.on('ss_mine', onMine);
    socket.on('ss_reveal', onR);
    socket.on('ss_progress', onP);
    socket.emit('ss_sync');
    return () => {
      socket.off('ss_question', onQ);
      socket.off('ss_mine', onMine);
      socket.off('ss_reveal', onR);
      socket.off('ss_progress', onP);
      socket.off('ss_cyber', onCyber);
    };
  }, []);

  // Cyberpsychosis music: harder once the round is on (a reconnect lands
  // here too), back to the normal track when the match ends or you leave.
  useEffect(() => {
    if (question?.cyber && !gameResult) setPsychosisCyber('on');
  }, [question?.cyber, gameResult]);
  useEffect(() => { if (gameResult) setPsychosisCyber('off'); }, [gameResult]);
  useEffect(() => () => setPsychosisCyber('off'), []);

  // A light clock: 4 renders a second is plenty for a seconds display.
  useEffect(() => {
    if (gameResult) return undefined;
    const t = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(t);
  }, [gameResult]);

  const phase = gameResult ? 'done' : (cyberIntro && !question?.cyber) ? 'cyber' : reveal ? 'explain' : question ? 'question' : 'intro';
  const total = question?.seconds || 20;
  const isCyber = Boolean(question?.cyber) && phase !== 'done';
  const left = phase === 'question' ? secsLeft(question.endsAt, now) : phase === 'explain' ? secsLeft(reveal.endsAt, now) : 0;

  // Recover a missed phase change without waiting for a socket reconnect.
  useEffect(() => {
    if (phase === 'done') return;
    const end = phase === 'question' ? question.endsAt : phase === 'explain' ? reveal.endsAt : Date.now() + 12000;
    const timer = setTimeout(() => {
      if (socket.connected) socket.emit('ss_sync');
    }, Math.max(0, end - Date.now()) + 1800);
    return () => clearTimeout(timer);
  }, [phase, question, reveal]);

  // Last five seconds: a tick and a heartbeat, once per second.
  useEffect(() => {
    if (phase !== 'question' || mine) return;
    if (left > 0 && left <= 5 && lastTick.current !== `${question.index}-${left}`) {
      lastTick.current = `${question.index}-${left}`;
      sprintSfx.tick();
      sprintSfx.heartbeat();
    }
    if (left === 0 && timeUpFor.current !== question.index) {
      timeUpFor.current = question.index;
      sprintSfx.timeUp();
    }
  }, [phase, left, mine, question]);

  function answer(i) {
    if (!socket.connected || phase !== 'question' || mine || left <= 0) return;
    setMine({ index: i, correct: null });
    sprintSfx.lock();
    socket.timeout(3500).emit('ss_answer', { index: i, round: question.index }, (err, res) => {
      if (activeRound.current !== question.index) return;
      if (err) {
        if (socket.connected) socket.emit('ss_sync');
        return;
      }
      if (res?.ok) {
        setMine({ index: i, correct: res.correct });
        if (res.correct) {
          sprintSfx.right();
          setFx({ kind: 'ok', key: Date.now() });
          setStreak(s => {
            const n = s + 1;
            if (n >= 3) {
              sprintSfx.streak(n);
              setPopup({ text: `🔥 ${n} in a row · ${STREAK_WORDS[Math.min(n, 7)]}!`, key: Date.now() });
            } else {
              setPopup({ text: `+${res.points || 1}${res.points > 1 ? ' · double' : ''}`, key: Date.now() });
            }
            return n;
          });
        } else {
          sprintSfx.wrong();
          setFx({ kind: 'bad', key: Date.now() });
          setStreak(0);
        }
      } else if (res?.reason !== 'answered') {
        setMine(null);
      }
    });
  }

  function showWhy(i) {
    if (phase !== 'explain') return;
    setPeek(i === reveal.correctIndex ? null : i);
    sprintSfx.peek();
  }

  function skip() {
    if (voted || !socket.connected) return;
    setVoted(true);
    sprintSfx.vote();
    socket.emit('ss_skip', { round: reveal.index }, (res) => { if (!res?.ok) setVoted(false); });
  }

  // Keyboard: 1-4 / A-D to answer (or to see why, on the explanation), S or Enter to move on from the explanation.
  useEffect(() => {
    const onKey = (e) => {
      if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
      const k = e.key.toLowerCase();
      const idx = ['1', '2', '3', '4'].indexOf(k) >= 0 ? ['1', '2', '3', '4'].indexOf(k) : ['a', 'b', 'c', 'd'].indexOf(k);
      if (phase === 'question' && idx >= 0 && question?.options?.[idx] != null) answer(idx);
      else if (phase === 'explain' && idx >= 0 && reveal?.options?.[idx] != null) showWhy(idx);
      else if ((k === 's' || k === 'enter') && phase === 'explain') skip();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  // Finished: a sound, and the match goes into this browser's sprint stats.
  const recorded = useRef(false);
  useEffect(() => {
    if (!gameResult || recorded.current) return;
    recorded.current = true;
    const rows = gameResult.players || [];
    const me = rows.find(r => r.id === myId) || rows.find(r => r.username === username);
    if (me && rows.length > 1 && me.place === 1) sprintSfx.fanfare(); else sprintSfx.finish();
    recordSprint(username, gameResult, me?.id || myId);
    // The room may run it again: give the server this match's questions too.
    sendSeen(username);
  }, [gameResult]); // eslint-disable-line react-hooks/exhaustive-deps

  const roster = useMemo(() => {
    const st = reveal?.standings;
    if (st) return st.map(s => ({ id: s.id, username: s.username, isBot: s.isBot, correct: s.correct, points: s.points ?? s.correct, streak: s.streak }));
    return players.map(p => ({ id: p.id, username: p.username, isBot: p.isBot, points: p.score || 0 }))
      .sort((a, b) => b.points - a.points);
  }, [reveal, players]);

  const sys = question?.system || gameResult?.system || { name: 'Psychiatry', icon: '🧠' };
  const myScore = roster.find(r => r.id === myId)?.points ?? 0;
  const myResult = phase === 'explain' ? reveal.results.find(r => r.id === myId) : null;
  const myPick = phase === 'explain' ? (myResult?.answered ? myResult.index : mine?.index ?? null) : mine?.index ?? null;
  // HY (Past USMLE) questions have one explanation and no per-option notes.
  const hasWhy = Boolean(reveal?.why?.some(Boolean));
  // Options that are all "X ↑, Y ↓…" become a table: one column per thing.
  const shownOptions = phase === 'explain' ? reveal.options : question?.options;
  const table = useMemo(() => (shownOptions ? arrowTable(shownOptions) : null), [shownOptions]);
  const low = phase === 'question' && !mine && left <= 5;

  return (
    <div className={`ssp-root${low ? ' is-low' : ''}${isCyber ? ' is-cyber' : ''}`} data-phase={phase}>
      <SprintBackdrop speed={phase === 'question' ? (low ? 'fast' : 'normal') : 'slow'} />
      {fx && <div key={fx.key} className={`ssp-flash ssp-flash--${fx.kind}`} aria-hidden="true" />}

      <header className="ssp-top">
        <div className="ssp-brand">
          <span className="ssp-brand-icon" aria-hidden="true">{sys.icon}</span>
          <span className="ssp-brand-text">
            <strong>{MODE_NAME}</strong>
            <small>{sys.name}{question?.examFocus ? ` · ${examLabel(question.examFocus, sys.id === 'hy')}` : ''}</small>
          </span>
        </div>
        {question && phase !== 'done' && (
          <div className="ssp-count" aria-label={`Question ${question.index} of ${question.total}`}>
            <b key={question.index}>{question.index}</b><span>/{question.total}</span>
            <span className="ssp-count-track" aria-hidden="true"><i style={{ transform: `scaleX(${question.index / question.total})` }} /></span>
          </div>
        )}
        <div className="ssp-top-actions">
          {phase !== 'done' && phase !== 'intro' && (
            <span className="ssp-mescore" title="Your points (cyber answers count double)">
              <b key={myScore} className="ssp-pop">{myScore}</b> pts
              {streak >= 2 && <em key={`s${streak}`} className="ssp-streak-pill">🔥{streak}</em>}
            </span>
          )}
          <PsyMusicVolume compact />
          <button type="button" className="ssp-icon-btn" onClick={onToggleMute} aria-label={muted ? 'Sound on' : 'Sound off'}>{muted ? '🔇' : '🔊'}</button>
          {phase !== 'done' && (
            confirmLeave ? (
              <span className="ssp-confirm">
                Leave?
                <button type="button" className="ssp-text-btn ssp-text-btn--danger" onClick={onLeave}>Leave</button>
                <button type="button" className="ssp-text-btn" onClick={() => setConfirmLeave(false)}>Stay</button>
              </span>
            ) : <button type="button" className="ssp-icon-btn" onClick={() => setConfirmLeave(true)} aria-label="Leave">✕</button>
          )}
        </div>
      </header>

      {phase === 'intro' && <FightCountdown />}
      {zoom && phase !== 'done' && (
        <button type="button" className="ssp-zoom" onClick={() => setZoom(null)} aria-label="Close the enlarged figure">
          <img src={zoom} alt="Enlarged figure" draggable={false} />
          <span className="ssp-zoom-close">✕ Close</span>
        </button>
      )}
      {cyberIntro && phase !== 'done' && (
        <CyberBreach key={cyberIntro.key} msLeft={cyberIntro.msLeft} count={cyberIntro.count} onDone={() => setCyberIntro(null)} />
      )}

      {(phase === 'question' || phase === 'explain') && question && (
        <main className="ssp-stage">
          <section className="ssp-main">
            <div className={`ssp-timer${phase === 'explain' ? ' is-explain' : ''}${low ? ' is-low' : ''}`}>
              <div className="ssp-timer-bar">
                <span
                  key={`${phase}-${question.index}`}
                  className="ssp-timer-fill"
                  style={{ animationDuration: `${phase === 'explain' ? (reveal.msLeft || 10000) : (question.msLeft || total * 1000)}ms` }}
                />
                <span key={`r-${phase}-${question.index}`} className="ssp-timer-runner" style={{ animationDuration: `${phase === 'explain' ? (reveal.msLeft || 10000) : (question.msLeft || total * 1000)}ms` }}>⚡</span>
              </div>
              <span key={`n-${left}`} className="ssp-timer-num">{left}s</span>
              <span className="ssp-timer-label">{phase === 'explain' ? 'read the answer' : isCyber ? 'two choices' : 'to answer'}</span>
            </div>

            <article
              key={`card-${question.index}`}
              className={`ssp-card${fx && phase === 'question' && fx.kind === 'bad' && mine ? ' is-shake' : ''}${phase === 'explain' ? ' is-reveal' : ''}`}
            >
              {fx && phase === 'question' && mine && <Burst key={fx.key} kind={fx.kind} count={fx.kind === 'ok' ? 22 : 10} />}
              {popup && phase === 'question' && mine?.correct && <span key={popup.key} className="ssp-float">{popup.text}</span>}
              <div className="ssp-chips">
                {isCyber && <span className="ssp-chip ssp-chip--cyber">☠ Cyberpsychosis · 2× points</span>}
                <span className="ssp-chip">{question.topic}</span>
                {!question.image && <span className={`ssp-chip ssp-chip--exam ssp-chip--${question.exam}`}>{EXAM_TAG[question.exam] || question.exam}</span>}
              </div>
              {question.image && (
                <Figure
                  src={phase === 'explain' ? (reveal.revealImage || reveal.image || question.image) : question.image}
                  alt={question.imageAlt}
                  labelled={phase === 'explain' && Boolean(reveal.revealImage)}
                  onZoom={setZoom}
                />
              )}
              <h2 className="ssp-q">{question.question}</h2>
              <div className={`ssp-options${table ? ' is-table' : ''}`} role="group" aria-label="Answers" style={table ? { '--cols': table.columns.length } : { gridAutoRows: '1fr' }}>
                {table && (
                  <div className="ssp-arrow-head" aria-hidden="true">
                    <span className="ssp-arrow-gap" />
                    <span className="ssp-arrow-cells">{table.columns.map(c => <b key={c}>{c}</b>)}</span>
                  </div>
                )}
                {shownOptions.map((opt, i) => {
                  const isMine = myPick === i;
                  const isRight = phase === 'explain' && reveal.correctIndex === i;
                  const isWrongPick = phase === 'explain' && isMine && reveal.correctIndex !== i;
                  const isPeek = phase === 'explain' && peek === i;
                  const pickers = phase === 'explain' ? reveal.results.filter(r => r.index === i) : [];
                  const cls = ['ssp-opt'];
                  if (isMine) cls.push('is-mine');
                  if (isRight) cls.push('is-right');
                  if (isWrongPick) cls.push('is-wrong');
                  if (phase === 'explain' && !isRight && !isMine) cls.push('is-other');
                  if (isPeek) cls.push('is-peek');
                  if (phase === 'question' && mine && !isMine) cls.push('is-faded');
                  return (
                    <button
                      key={i}
                      type="button"
                      className={cls.join(' ')}
                      style={{ '--i': i }}
                      onClick={() => (phase === 'explain' ? showWhy(i) : answer(i))}
                      disabled={phase === 'question' ? (Boolean(mine) || left <= 0) : false}
                      aria-pressed={phase === 'explain' ? isPeek : isMine}
                      aria-label={phase === 'explain' && !isRight ? `${opt} — show why it is wrong` : undefined}
                    >
                      <span className="ssp-opt-letter">{isRight ? '✓' : isWrongPick ? '✗' : LETTERS[i]}</span>
                      {table
                        ? <span className="ssp-opt-text ssp-arrow-cells" title={opt}>{table.rows[i].map((v, c) => <i key={c} className={`ssp-arrow ssp-arrow--${v === '↑' ? 'up' : v === '↓' ? 'down' : 'same'}`} aria-label={`${table.columns[c]} ${v}`}>{v}</i>)}</span>
                        : <span className="ssp-opt-text">{opt}</span>}
                      {phase === 'explain' && !isRight && hasWhy && <span className="ssp-opt-why">{isPeek ? 'shown ↓' : 'why? ↓'}</span>}
                      {pickers.length > 0 && (
                        <span className="ssp-opt-pickers" title={pickers.map(p => p.username).join(', ')}>
                          {pickers.slice(0, 4).map(p => <i key={p.id} className={p.id === myId ? 'is-me' : ''}>{(p.username || '?').replace(/\s*🤖$/, '').slice(0, 1).toUpperCase()}</i>)}
                          {pickers.length > 4 && <i>+{pickers.length - 4}</i>}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {phase === 'question' && mine && (
                <p className={`ssp-locked${mine.correct === true ? ' is-right' : mine.correct === false ? ' is-wrong' : ''}`} role="status">
                  {mine.correct == null ? 'Locked in…' : mine.correct ? '✓ Correct! Locked in' : '✗ Not this one. The answer shows when the clock runs out'}
                </p>
              )}
              {phase === 'question' && !mine && left <= 0 && <p className="ssp-locked is-wrong" role="status">⏱ Time!</p>}

              {phase === 'explain' && (
                <div className="ssp-explain">
                  <p className="ssp-explain-head">
                    {myResult?.answered || mine
                      ? (reveal.correctIndex === myPick ? <b className="ok">✓ You got it</b> : <b className="bad">✗ Missed</b>)
                      : <b className="bad">⏱ No answer</b>}
                    <span>Answer: <strong>{reveal.options[reveal.correctIndex]}</strong></span>
                  </p>
                  {reveal.id && <SprintRating key={reveal.id} item={reveal} username={username} />}
                  <p className="ssp-explain-text" style={{ whiteSpace: 'pre-line' }}>{reveal.explanation}</p>
                  <RecallNotes notes={reveal.notes} />
                  <QuestionNotes bank="system_sprint" id={question?.id} readOnly />
                  {reveal.hyPoints?.length > 0 && (
                    <ul className="ssp-hy">{reveal.hyPoints.map((h, k) => <li key={k}><b>HY</b> {h}</li>)}</ul>
                  )}
                  {peek != null && reveal.why?.[peek] ? (
                    <div key={peek} className="ssp-why" role="status">
                      <p className="ssp-why-head"><span className="ssp-why-letter">{LETTERS[peek]}</span><span>Why not <b>{reveal.options[peek]}</b>?</span></p>
                      <p className="ssp-why-text">{reveal.why[peek]}</p>
                    </div>
                  ) : hasWhy ? (
                    <p className="ssp-why-hint">Tap any other option to see why it is wrong.</p>
                  ) : null}
                </div>
              )}
            </article>

            {phase === 'question' ? (
              <div className="ssp-skip-row">
                <span className="ssp-wait-note">
                  {mine
                    ? (progress.answered?.length >= roster.filter(r => !r.isBot).length ? 'Everyone has answered. Revealing…' : 'Locked in. The answer shows when everyone has answered or the clock runs out.')
                    : 'No skipping. Answer before the clock runs out.'}
                </span>
              </div>
            ) : (
            <div className="ssp-skip-row">
              <button type="button" className={`ssp-skip${voted ? ' is-voted' : ''}`} onClick={skip} disabled={voted}>
                {voted ? '✓ Ready' : reveal.isLast ? 'Finish 🏁' : 'Next question ⏭'}
              </button>
              <span className="ssp-skip-count">
                {progress.voters > 1 ? (
                  <>
                    <span className="ssp-vote-dots" aria-hidden="true">
                      {Array.from({ length: progress.voters }, (_, i) => <i key={i} className={i < progress.votes ? 'on' : ''} />)}
                    </span>
                    {progress.votes}/{progress.voters} ready
                  </>
                ) : 'Moves on by itself when the bar runs out'}
              </span>
            </div>
            )}
          </section>

          <aside className="ssp-side" aria-label="Players">
            <p className="ssp-side-title">Standings</p>
            <ol className="ssp-roster">
              {roster.map((p, i) => {
                const answered = progress.answered?.includes(p.id);
                const res = phase === 'explain' ? reveal.results.find(r => r.id === p.id) : null;
                return (
                  <li key={p.id} className={`ssp-row${p.id === myId ? ' is-me' : ''}${i === 0 && p.points > 0 ? ' is-lead' : ''}`} style={{ '--i': i }}>
                    <span className="ssp-row-place">{i === 0 && p.points > 0 ? '👑' : i + 1}</span>
                    <span className="ssp-row-name">{p.username}{p.streak >= 3 ? <em className="ssp-row-fire"> 🔥{p.streak}</em> : null}</span>
                    <span className="ssp-row-state">
                      {phase === 'question' ? (answered ? <i className="dot on" title="Answered" /> : <i className="dot" title="Thinking" />)
                        : res ? (res.correct ? <i className="mark ok">✓{res.seconds != null ? ` ${res.seconds}s` : ''}</i> : <i className="mark bad">{res.answered ? '✗' : '–'}</i>) : null}
                    </span>
                    <span key={`${p.id}-${p.points}`} className="ssp-row-score" title="Points (cyber answers count double)">{p.points}</span>
                  </li>
                );
              })}
            </ol>
            <p className="ssp-side-hint">Keys: {isCyber ? '1–2' : '1–4'} answer · S skip</p>
          </aside>
        </main>
      )}

      {phase === 'done' && gameResult && (
        <SprintResults result={gameResult} myId={myId} username={username} isHost={isHost} onLeave={onLeave} onPlayAgain={onPlayAgain} />
      )}
    </div>
  );
}

function RecallNotes({ notes }) {
  if (!notes?.length) return null;
  return (
    <details className="ssp-rv-why">
      <summary>Recall notes</summary>
      {notes.map((text, index) => <p key={index}>{text}</p>)}
    </details>
  );
}

/**
 * Image mode's figure. Tap to see it full screen. During the explanation a
 * figure whose labels were blurred shows its unblurred copy instead.
 */
function Figure({ src, alt, labelled, onZoom }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => { setFailed(false); }, [src]);
  return (
    <button type="button" className="ssp-fig" onClick={() => onZoom(src)} aria-label="Enlarge the figure">
      {failed
        ? <span className="ssp-fig-missing">The picture did not load.</span>
        : <img key={src} src={src} alt={alt || 'Figure for this question'} draggable={false} onError={() => setFailed(true)} />}
      <span className="ssp-fig-hint">{labelled ? 'Labels shown · tap to enlarge' : 'Tap to enlarge'}</span>
    </button>
  );
}

/** One question in the results review: tap any option to see why it is wrong. */
function ReviewItem({ h, myId, open, onToggle }) {
  const pick = h.picks ? h.picks[myId] : undefined;
  const right = pick != null && pick === h.correctIndex;
  const [peek, setPeek] = useState(pick != null && !right ? pick : null);
  const options = h.options || [];
  return (
    <li className={`ssp-rv${right ? ' is-right' : ' is-miss'}${open ? ' is-open' : ''}`}>
      <button type="button" className="ssp-rv-head" onClick={onToggle} aria-expanded={open}>
        <span className="ssp-rv-n">{h.index}</span>
        <span className="ssp-rv-q">{h.question}</span>
        <span className="ssp-rv-mark">{right ? '✓' : pick == null ? '–' : '✗'}</span>
      </button>
      {open && (
        <div className="ssp-rv-body">
          {(h.revealImage || h.image) && <img className="ssp-rv-fig" src={h.revealImage || h.image} alt={h.imageAlt || "The question's figure"} loading="lazy" />}
          <div className="ssp-rv-opts">
            {options.map((o, i) => {
              const isRight = i === h.correctIndex;
              const cls = ['ssp-rv-opt'];
              if (isRight) cls.push('is-right');
              if (i === pick && !isRight) cls.push('is-wrong');
              if (peek === i) cls.push('is-peek');
              return (
                <button key={i} type="button" className={cls.join(' ')} onClick={() => { setPeek(isRight ? null : i); sprintSfx.peek(); }}>
                  <span className="ssp-opt-letter">{isRight ? '✓' : i === pick ? '✗' : LETTERS[i]}</span>
                  <span>{o}</span>
                  {i === pick && <em>your pick</em>}
                </button>
              );
            })}
          </div>
          {peek != null && h.why?.[peek]
            ? <p className="ssp-rv-why"><b>Why not {options[peek]}?</b> {h.why[peek]}</p>
            : <p className="ssp-rv-why ok" style={{ whiteSpace: 'pre-line' }}><b>{options[h.correctIndex]}.</b> {h.explanation}</p>}
          <QuestionNotes bank="system_sprint" id={h.id} question={h} source="System Sprint" />
          <RecallNotes notes={h.notes} />
          {h.hyPoints?.length > 0 && <ul className="ssp-hy">{h.hyPoints.map((p, k) => <li key={k}><b>HY</b> {p}</li>)}</ul>}
        </div>
      )}
    </li>
  );
}

function SprintResults({ result, myId, username, isHost, onLeave, onPlayAgain }) {
  const rows = result.players || [];
  const me = rows.find(r => r.id === myId) || rows.find(r => r.username === username);
  const meId = me?.id || myId;
  const top = rows.slice(0, 3);
  const exam = (result.hy ? HY_EXAMS : EXAMS).find(e => e.id === result.exam);
  const pct = me && result.total ? Math.round((me.correct / result.total) * 100) : 0;
  const won = me && rows.length > 1 && me.place === 1;
  const party = won || pct >= 80;
  const [filter, setFilter] = useState('missed');
  const [open, setOpen] = useState(null);
  const history = result.history || [];
  const ratings = new Map(sprintRatings(username).map(row => [row.id, row]));
  const missedCount = history.filter(h => !(h.picks && h.picks[meId] === h.correctIndex)).length;
  const shown = history.filter(h => {
    const ok = h.picks && h.picks[meId] === h.correctIndex;
    return filter === 'all' ? true : filter === 'missed' ? !ok : ok;
  });
  const verdict = pct >= 90 ? 'Photo finish perfection' : pct >= 75 ? 'Blistering pace' : pct >= 50 ? 'Solid split' : 'Warm-up lap';

  return (
    <main className="ssp-results">
      {party && <Confetti />}
      <div className="ssp-results-head">
        <p className="ssp-kicker">{result.system?.icon} {result.system?.name} sprint{exam ? ` · ${exam.label}` : ''}{result.reason === 'forfeit' ? ' · ended early' : ''}</p>
        <h1>{rows.length > 1 ? (won ? '🏆 You win!' : `${result.winner} wins`) : '🏁 Run complete'}</h1>
        {me && (
          <div className="ssp-scorecard">
            <div className="ssp-ring" style={{ '--p': pct }}>
              <span><b><CountUp to={me.correct} /></b><small>/{result.total}</small></span>
            </div>
            <div className="ssp-scorecard-text">
              <strong>{verdict}</strong>
              <span>{me.points != null && me.points !== me.correct ? `${me.points} pts · ` : ''}{pct}% correct{me.bestStreak > 1 ? ` · best streak 🔥${me.bestStreak}` : ''}{rows.length > 1 ? ` · ${ordinal(me.place)} of ${rows.length}` : ''}</span>
              <small>Saved to your Psychosis stats</small>
            </div>
          </div>
        )}
      </div>

      {rows.length > 1 && (
        <div className="ssp-podium">
          {[1, 0, 2].map(i => top[i] && (
            <div key={top[i].id} className={`ssp-step ssp-step--${i + 1}${top[i].id === meId ? ' is-me' : ''}`}>
              {i === 0 && <span className="ssp-step-crown" aria-hidden="true">👑</span>}
              <span className="ssp-step-name">{top[i].username}</span>
              <span className="ssp-step-score">{top[i].points ?? top[i].correct} pts</span>
              <span className="ssp-step-block">{i + 1}</span>
            </div>
          ))}
        </div>
      )}

      {rows.length > 1 && (
        <table className="ssp-table">
          <thead><tr><th>#</th><th>Player</th><th>Points</th><th>Correct</th><th>Accuracy</th><th>Time on correct</th></tr></thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.id} className={r.id === meId ? 'is-me' : ''} style={{ '--i': i }}>
                <td>{r.place}</td>
                <td>{r.username}</td>
                <td><b>{r.points ?? r.correct}</b></td>
                <td>{r.correct}/{result.total}</td>
                <td>{result.total ? Math.round((r.correct / result.total) * 100) : 0}%</td>
                <td>{r.seconds}s</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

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
        </div>
      )}

      {history.length > 0 && (
        <section className="ssp-reviewall">
          <div className="ssp-reviewall-head">
            <h2>Review the run</h2>
            <div className="ssp-seg" role="group" aria-label="Which questions">
              {[['missed', `Missed ${missedCount}`], ['right', `Right ${history.length - missedCount}`], ['all', `All ${history.length}`]].map(([id, label]) => (
                <button key={id} type="button" className={filter === id ? 'is-on' : ''} aria-pressed={filter === id} onClick={() => { setFilter(id); setOpen(null); sprintSfx.tap(); }}>{label}</button>
              ))}
            </div>
          </div>
          <StudyExport modes="system_sprint" items={history.map(h => ratings.get(h.id) || {
            mode: 'system_sprint', id: h.id, q: h.question, a: h.options?.[h.correctIndex],
            system: h.system?.name, topic: h.topic, rating: 'unrated',
          })} />
          <p className="ssp-muted">Open a question and tap any option to see why it is wrong.</p>
          {shown.length ? (
            <ol className="ssp-rv-list">
              {shown.map(h => (
                <ReviewItem key={h.index} h={h} myId={meId} open={open === h.index} onToggle={() => { setOpen(o => (o === h.index ? null : h.index)); sprintSfx.tap(); }} />
              ))}
            </ol>
          ) : <p className="ssp-muted">{filter === 'missed' ? 'Nothing missed. Clean run!' : 'None here.'}</p>}
        </section>
      )}

      <div className="ssp-results-actions">
        {isHost && <button type="button" className="ssp-btn ssp-btn--go" onClick={onPlayAgain}>⚡ Run it again</button>}
        {!isHost && <span className="ssp-muted">The host can start another sprint.</span>}
        <button type="button" className="ssp-btn" onClick={onLeave}>Leave</button>
      </div>
    </main>
  );
}

function ordinal(n) {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}
