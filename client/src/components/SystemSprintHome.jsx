import { useEffect, useMemo, useState } from 'react';
import { SERVER_URL } from '../serverUrl';
import { sprintSfx } from '../sprintSfx';
import { EXAMS, HY_EXAMS, examLabel, SprintBackdrop, useSprintCatalog, SkipSeenPicker, skipOptions, sendSeen, PsyMusicVolume, sprintSystems } from './SystemSprint';
import { loadSprintStats } from './sprintStats';
import './SystemSprint.css';
import './SystemSprintHome.css';

/**
 * Psychosis (mode id system_sprint): the front door, opened from its card on the Online page.
 * Quick join (a random open sprint room, or a fresh one), create a lobby, or
 * join one by code — plus the player's own sprint stats from this browser,
 * the rooms open right now and the top sprinters.
 *
 * The system / exam / length picked here are applied once the player turns
 * out to be the host (PlayPage keeps them pending); someone who quick-joins
 * another room plays by that room's settings.
 */

const EXAM_ICON = { step1: '🧬', step2: '🩺', both: '🎯', all: '🌀' };
const HY_ICON = { step1: '🧬', step2: '🩺', all: '🔀' };

function useHomeLive() {
  const [live, setLive] = useState(null);
  useEffect(() => {
    let cancelled = false;
    const load = () => fetch(`${SERVER_URL}/api/system-sprint/home`)
      .then(r => (r.ok ? r.json() : null))
      .then(d => { if (!cancelled && d) setLive(d); })
      .catch(() => {});
    load();
    const t = setInterval(load, 8000);
    return () => { cancelled = true; clearInterval(t); };
  }, []);
  return live;
}

function useTopSprinters() {
  const [top, setTop] = useState(null);
  useEffect(() => {
    let cancelled = false;
    fetch(`${SERVER_URL}/api/leaderboard/mode/system_sprint`)
      .then(r => (r.ok ? r.json() : null))
      .then(d => { if (!cancelled) setTop(d?.players?.slice(0, 5) || []); })
      .catch(() => { if (!cancelled) setTop([]); });
    return () => { cancelled = true; };
  }, []);
  return top;
}

function timeAgo(at) {
  const m = Math.round((Date.now() - at) / 60000);
  if (m < 1) return 'just now';
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} h ago`;
  return `${Math.round(h / 24)} d ago`;
}

export default function SystemSprintHome({ username, error, busy, onBack, onCreate, onJoin, onQuickPlay }) {
  const catalog = useSprintCatalog();
  const live = useHomeLive();
  const top = useTopSprinters();
  const stats = useMemo(() => loadSprintStats(username), [username]);
  const [system, setSystem] = useState('psychiatry');
  const [images, setImages] = useState(false);   // Image only mode
  const [hy, setHy] = useState(false);           // HY mode: Past USMLE papers, no systems
  const [hyEach, setHyEach] = useState(false);   // HY: each player picks their own exam
  const [exam, setExam] = useState('all');
  const [count, setCount] = useState(20);
  const [code, setCode] = useState('');
  const [cyber, setCyber] = useState(false);
  const [skip, setSkip] = useState(() => skipOptions('off'));
  const hyExam = ['step1', 'step2'].includes(exam) ? exam : 'all';
  const opts = hy
    ? { system: 'hy', exam: hyEach ? 'each' : hyExam, myExam: hyExam, count, images: false, hy: true, cyber, ...skip }
    : { system, exam: images ? 'all' : exam, count, images, hy: false, cyber, ...skip };
  // The server needs this browser's done-questions for the skip setting.
  useEffect(() => { sendSeen(username); }, [username]);

  const systems = sprintSystems(catalog, images);
  const sys = hy ? catalog?.hy : systems.find(s => s.id === system) || systems[0];
  const counts = catalog?.counts || [10, 20, 30, 50];
  const pool = sys?.counts?.[hy ? hyExam : images ? 'all' : exam];
  const imageSystems = catalog?.imageSystems || [];
  const hyCounts = catalog?.hy?.counts || null;
  // Switching mode swaps the track list, so start on that mode's first track.
  const mode = hy ? 'hy' : images ? 'images' : 'questions';
  const pickMode = (m) => {
    setHy(m === 'hy');
    setImages(m === 'images');
    if (m === 'hy') return;
    setSystem(m === 'images' ? (imageSystems[0]?.id || system) : 'psychiatry');
  };
  const tap = (fn) => () => { sprintSfx.tap(); fn(); };

  const accuracy = stats.seen ? Math.round((stats.correct / stats.seen) * 100) : 0;
  const topics = Object.entries(stats.topics || {}).map(([t, v]) => ({ topic: t, ...v, pct: v.n ? v.r / v.n : 0 }));
  const strong = topics.filter(t => t.n >= 2).sort((a, b) => b.pct - a.pct || b.n - a.n).slice(0, 3);
  const weak = topics.filter(t => t.n >= 2 && t.pct < 1).sort((a, b) => a.pct - b.pct || b.n - a.n).slice(0, 3);
  const spark = [...(stats.recent || [])].reverse();

  return (
    <div className="ssh">
      <SprintBackdrop speed="normal" />
      <div className="ssh-body">
        <div className="ssh-top">
          <button type="button" className="ssh-link" onClick={tap(onBack)}>← All modes</button>
          <span className="ssh-live">
            <i className="ssh-live-dot" aria-hidden="true" />
            {live ? `${live.online} online · ${live.rooms.length} open ${live.rooms.length === 1 ? 'room' : 'rooms'}${live.racing ? ` · ${live.racing} racing now` : ''}` : 'Checking the track…'}
          </span>
          <PsyMusicVolume />
        </div>

        <header className="ssh-hero">
          <div className="ssh-badge" aria-hidden="true">
            <span className="ssh-badge-ring" />
            <span className="ssh-badge-icon">🌀</span>
          </div>
          <p className="ssh-kicker">Online · rapid fire</p>
          <h1 className="ssh-title"><span>PSY</span><span className="ssh-title-2">CHOSIS</span></h1>
          <p className="ssh-tag">Pick your exam and race the clock. Most points wins.</p>
          <div className="ssh-rules">
            <span>⏱ 20 s to answer</span><span>📖 10 s explanation</span><span>🚫 no skipping</span><span>💡 see why each option is wrong</span>
          </div>
        </header>

        <section className="ssh-grid">
          <div className="ssh-panel ssh-setup">
            <h2 className="ssh-h"><b>1</b> Pick your track</h2>
            <div className="ssh-modes" role="group" aria-label="Question type">
              {[['questions', '📝', 'Questions', 'Rapid-fire text questions'], ['images', '🖼', 'Image only', 'Every question is a First Aid figure'], ['hy', '🔥', 'HY', 'Past USMLE recall papers']].map(([v, icon, label, hint]) => (
                <button key={v} type="button" className={`ssh-mode${mode === v ? ' is-on' : ''}`} aria-pressed={mode === v}
                  disabled={(v === 'images' && !imageSystems.length) || (v === 'hy' && !hyCounts?.all)} onClick={tap(() => pickMode(v))}>
                  <b><span aria-hidden="true">{icon}</span> {label}</b><small>{hint}</small>
                </button>
              ))}
            </div>
            {hy ? (
              <>
                <h2 className="ssh-h"><b>2</b> Which exam</h2>
                <div className="ssh-exams ssh-exams--hy">
                  {HY_EXAMS.map(e => (
                    <button key={e.id} type="button" className={`ssh-exam${hyExam === e.id ? ' is-on' : ''}`} aria-pressed={hyExam === e.id} onClick={tap(() => setExam(e.id))}>
                      <span className="ssh-exam-top"><span aria-hidden="true">{HY_ICON[e.id]}</span> {e.label}</span>
                      <small>{e.hint}</small>
                      <em>{hyCounts?.[e.id] != null ? `${hyCounts[e.id]} q` : '…'}</em>
                    </button>
                  ))}
                </div>
                <label className="ssh-each">
                  <input type="checkbox" checked={hyEach} onChange={(e) => { sprintSfx.tap(); setHyEach(e.target.checked); }} />
                  <span><b>👥 Each player picks their own</b><small>{hyEach ? `You play ${examLabel(hyExam, true)}; everyone else picks Step 1, Step 2 CK or Mix in the lobby and gets their own questions, on the same clock.` : 'Everyone gets the same questions.'}</small></span>
                </label>
              </>
            ) : <div className="ssh-systems">
              {systems.map(s => images ? (
                <button key={s.id} type="button" className={`ssh-sys${system === s.id ? ' is-on' : ''}`} aria-pressed={system === s.id} onClick={tap(() => setSystem(s.id))}>
                  <span className="ssh-sys-icon">{s.icon}</span>
                  <span className="ssh-sys-text"><b>{s.name}</b><small>{s.count ? `${s.count} image questions · FA figures` : 'Pictures not imported yet'}</small></span>
                  {system === s.id && <span className="ssh-check">✓</span>}
                </button>
              ) : (
                <button key={s.id} type="button" className={`ssh-sys${system === s.id ? ' is-on' : ''}`} aria-pressed={system === s.id} onClick={tap(() => setSystem(s.id))}>
                  <span className="ssh-sys-icon">{s.icon}</span>
                  <span className="ssh-sys-text"><b>{s.name}</b><small>{s.counts?.all ?? '…'} questions · {!Object.keys(s.counts || {}).length ? 'loading' : (s.counts.step2 || 0) > (s.counts.both || 0) ? 'FA Step 1 + Step 2 CK' : 'FA Step 1'}</small></span>
                  {system === s.id && <span className="ssh-check">✓</span>}
                </button>
              ))}
              <div className="ssh-sys ssh-sys--soon" aria-disabled="true">
                <span className="ssh-sys-icon">🫀</span>
                <span className="ssh-sys-text"><b>More systems</b><small>Coming soon</small></span>
              </div>
            </div>}

            {!images && !hy && <h2 className="ssh-h"><b>2</b> Exam focus</h2>}
            {!images && !hy && <div className="ssh-exams">
              {EXAMS.map(e => (
                <button key={e.id} type="button" className={`ssh-exam${exam === e.id ? ' is-on' : ''}`} aria-pressed={exam === e.id} onClick={tap(() => setExam(e.id))}>
                  <span className="ssh-exam-top"><span aria-hidden="true">{EXAM_ICON[e.id]}</span> {e.label}</span>
                  <small>{e.hint}</small>
                  <em>{sys?.counts?.[e.id] != null ? `${sys.counts[e.id]} q` : '…'}</em>
                </button>
              ))}
            </div>}

            <h2 className="ssh-h"><b>{images ? 2 : 3}</b> Distance</h2>
            <div className="ssh-counts">
              {counts.map(n => (
                <button key={n} type="button" className={`ssh-count${count === n ? ' is-on' : ''}`} aria-pressed={count === n} onClick={tap(() => setCount(n))}>
                  <b>{n}</b><small>{n <= 10 ? 'dash' : n <= 20 ? 'sprint' : n <= 30 ? 'relay' : 'marathon'}</small>
                </button>
              ))}
            </div>
            {pool != null && pool < count && <p className="ssh-note">Only {pool} questions in this pool, so the match will be {pool} long.</p>}

            <h2 className="ssh-h"><b>{images ? 3 : 4}</b> Skip done</h2>
            <SkipSeenPicker value={skip} onChange={setSkip} username={username} variant="home" />
            <h2 className="ssh-h"><b>{images ? 4 : 5}</b> Cyberpsychosis</h2>
            <div className="ssh-skip-chips" role="group" aria-label="Cyberpsychosis">
              {[false,true].map(v => <button type="button" key={String(v)} aria-pressed={cyber === v}
                className={'ssh-skip-chip' + (cyber === v ? ' is-on' : '')}
                onClick={tap(() => setCyber(v))}>{v ? '☠ On' : 'Off'}</button>)}
            </div>
            <p className="ssh-note">Finish with two choices, 10 seconds and double points.{hy && ' Short questions match each player’s exam.'}</p>
          </div>

          <div className="ssh-side">
            <div className="ssh-panel ssh-go">
              <button type="button" className="ssh-quick" disabled={busy} onClick={() => { sprintSfx.launch(); onQuickPlay(opts); }}>
                <span className="ssh-quick-shine" aria-hidden="true" />
                <span className="ssh-quick-text"><b>⚡ Quick join</b><small>{live?.rooms?.length ? `Jump into an open room (${live.rooms.length} waiting)` : 'No room open? We start one with your settings'}</small></span>
              </button>
              <button type="button" className="ssh-create" disabled={busy} onClick={() => { sprintSfx.launch(); onCreate(opts); }}>
                <b>🏁 Create a lobby</b><small>Invite friends, add bots or play solo</small>
              </button>
              <form className="ssh-join" onSubmit={(e) => { e.preventDefault(); if (code.trim()) { sprintSfx.launch(); onJoin(code.trim()); } }}>
                <input
                  value={code}
                  onChange={(e) => setCode(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8))}
                  placeholder="Room code"
                  aria-label="Room code"
                  autoComplete="off"
                  spellCheck={false}
                />
                <button type="submit" disabled={busy || !code.trim()}>Join</button>
              </form>
              {busy && <p className="ssh-busy"><span className="ssh-spin" aria-hidden="true" /> Jacking you in…</p>}
              {error && <p className="ssh-err" role="alert">{error}</p>}
            </div>

            {live?.rooms?.length > 0 && (
              <div className="ssh-panel ssh-rooms">
                <h3 className="ssh-h3">Open rooms</h3>
                <ul>
                  {live.rooms.map((r, i) => (
                    <li key={i} style={{ '--i': i }}>
                      <span className="ssh-room-host">{r.host || 'Room'}</span>
                      <span className="ssh-room-meta">{r.hy ? '🔥 HY · ' : ''}{examLabel(r.exam, r.hy)} · {r.count} q</span>
                      <span className="ssh-room-n">👥 {r.players}</span>
                    </li>
                  ))}
                </ul>
                <p className="ssh-mini">Quick join drops you into one of these.</p>
              </div>
            )}
          </div>
        </section>

        <section className="ssh-panel ssh-stats">
          <div className="ssh-stats-head">
            <h2 className="ssh-h ssh-h--plain">Your Psychosis stats</h2>
            <span className="ssh-mini">{username || 'Guest'} · saved on this device</span>
          </div>
          {stats.matches ? (
            <>
              <div className="ssh-tiles">
                <div className="ssh-tile" style={{ '--i': 0 }}><b>{stats.matches}</b><span>Matches</span></div>
                <div className="ssh-tile" style={{ '--i': 1 }}><b>{stats.wins}</b><span>Wins{stats.multiplayer ? ` of ${stats.multiplayer}` : ''}</span></div>
                <div className="ssh-tile" style={{ '--i': 2 }}><b>{accuracy}%</b><span>Accuracy</span></div>
                <div className="ssh-tile" style={{ '--i': 3 }}><b>🔥{stats.bestStreak}</b><span>Best streak</span></div>
                <div className="ssh-tile" style={{ '--i': 4 }}><b>{stats.correct}</b><span>Correct answers</span></div>
                <div className="ssh-tile" style={{ '--i': 5 }}><b>{stats.best ? `${stats.best.pct}%` : '–'}</b><span>Best run{stats.best ? ` (${stats.best.correct}/${stats.best.total})` : ''}</span></div>
              </div>
              <div className="ssh-stats-cols">
                <div>
                  <h3 className="ssh-h3">Recent matches</h3>
                  {spark.length > 1 && (
                    <div className="ssh-spark" aria-hidden="true">
                      {spark.map((r, i) => <i key={i} style={{ '--h': `${Math.max(6, Math.round((r.correct / r.total) * 100))}%`, '--i': i }} />)}
                    </div>
                  )}
                  <ul className="ssh-recent">
                    {(stats.recent || []).slice(0, 5).map((r, i) => (
                      <li key={i}>
                        <span className={`ssh-place${r.players > 1 && r.place === 1 ? ' is-win' : ''}`}>{r.players > 1 ? (r.place === 1 ? '🏆' : `#${r.place}`) : '⚡'}</span>
                        <span className="ssh-recent-main"><b>{r.correct}/{r.total}</b> {r.system} · {(EXAMS.find(e => e.id === r.exam) || {}).label}</span>
                        <span className="ssh-mini">{timeAgo(r.at)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="ssh-h3">Topics</h3>
                  {strong.length || weak.length ? (
                    <div className="ssh-topics">
                      {[...strong.map(t => ({ ...t, kind: 'ok' })), ...weak.filter(w => !strong.some(s => s.topic === w.topic)).map(t => ({ ...t, kind: 'bad' }))].map(t => (
                        <div key={t.topic} className={`ssh-topic ssh-topic--${t.kind}`}>
                          <span className="ssh-topic-name">{t.topic}</span>
                          <span className="ssh-topic-bar"><i style={{ transform: `scaleX(${t.pct})` }} /></span>
                          <span className="ssh-topic-n">{t.r}/{t.n}</span>
                        </div>
                      ))}
                    </div>
                  ) : <p className="ssh-mini">Play a couple of matches to see your strong and weak topics.</p>}
                </div>
              </div>
            </>
          ) : (
            <div className="ssh-empty">
              <span className="ssh-empty-icon" aria-hidden="true">🏁</span>
              <p><b>No matches yet.</b> Finish your first one and your wins, accuracy, best streak and topic splits show up here.</p>
            </div>
          )}
        </section>

        {top && top.length > 0 && (
          <section className="ssh-panel ssh-top5">
            <h2 className="ssh-h ssh-h--plain">Top players</h2>
            <ol>
              {top.map((p, i) => (
                <li key={p.id || p.username || i} style={{ '--i': i }}>
                  <span className="ssh-rank">{['🥇', '🥈', '🥉'][i] || i + 1}</span>
                  <span className="ssh-top-name">{p.username}</span>
                  <span className="ssh-top-val"><b>{p.mode_correct ?? 0}</b> correct · {p.mode_accuracy ?? 0}%</span>
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>
    </div>
  );
}
