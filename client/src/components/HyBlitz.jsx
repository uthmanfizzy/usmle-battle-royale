import { useEffect, useMemo, useRef, useState } from 'react';
import socket from '../socket';
import { authFetch, getCachedUser, getGuestName, getToken, setGuestName } from '../auth';
import './HyBlitz.css';

/**
 * HY Blitz — two-player rapid fire. The host picks a source and deck, opens a
 * lobby and shares the code; a friend joins. The host reads each question out
 * loud, sees the answer, and rates the friend: Got it, Close or Missed. The
 * friend's screen shows the question only if the host allows it; otherwise a
 * "say it out loud" screen. Answers reach the friend only once rated.
 *
 * Step comes from ?step=1|2 (Story Mode's exam bar); ?join=CODE opens straight
 * into the join box with the code filled in.
 *
 * Finished games are saved on the server (hy_blitz_games); a signed-in player
 * sees their recent games on the home screen.
 *
 * Progress is the answerer's: every rating the asker gives is saved to the
 * answerer's account. The home screen shows it per deck, and in the lobby the
 * asker can draw from every card or only the answerer's review pile (latest
 * grade Close or Missed).
 *
 * Buzzer mode: with two or more friends in the lobby the host is the arbiter.
 * The friends race to buzz (button or Space); the server takes the first buzz
 * and the arbiter rates that player, which saves to THEIR progress. After
 * Close or Missed the others may buzz to steal; "Next card" moves on.
 */

const GRADE = {
  right: { label: 'Got it', icon: '✓', key: '1' },
  close: { label: 'Close', icon: '~', key: '2' },
  miss: { label: 'Missed', icon: '✗', key: '3' },
};

function emitAck(event, payload) {
  return new Promise((resolve) => {
    const t = setTimeout(() => resolve({ ok: false, error: 'The server did not answer. Try again.' }), 8000);
    socket.emit(event, payload, (res) => { clearTimeout(t); resolve(res || { ok: false }); });
  });
}

function useCountdown(askedAt, seconds) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    if (!seconds || !askedAt) return undefined;
    const id = setInterval(() => setNow(Date.now()), 200);
    return () => clearInterval(id);
  }, [askedAt, seconds]);
  if (!seconds || !askedAt) return null;
  return Math.max(0, seconds - (now - askedAt) / 1000);
}

export default function HyBlitz() {
  const params = useMemo(() => new URLSearchParams(window.location.search), []);
  const [step, setStep] = useState(params.get('step') === '2' ? 'step2' : 'step1');
  const [catalog, setCatalog] = useState(null);
  const [sourceId, setSourceId] = useState(null);
  const [deckId, setDeckId] = useState(null);
  const [name, setName] = useState(() => getCachedUser()?.username || getGuestName() || '');
  const [joinCode, setJoinCode] = useState((params.get('join') || '').toUpperCase());
  const [state, setState] = useState(null);
  const [error, setError] = useState('');
  const [closed, setClosed] = useState('');
  const [connected, setConnected] = useState(socket.connected);
  const [history, setHistory] = useState([]);
  const [progress, setProgress] = useState(null);
  const signedIn = !!getToken();

  // Recent games and progress, refreshed whenever the player is back on the home screen.
  useEffect(() => {
    if (state || !signedIn) return;
    authFetch('/api/hy-blitz/history').then(r => (r.ok ? r.json() : { games: [] }))
      .then(d => setHistory(d.games || [])).catch(() => {});
    authFetch('/api/hy-blitz/progress').then(r => (r.ok ? r.json() : null))
      .then(d => setProgress(d?.decks || null)).catch(() => {});
  }, [state, signedIn]);

  useEffect(() => {
    const onConnect = () => {
      setConnected(true);
      emitAck('hyb:catalog').then(r => { if (r.ok) setCatalog(r.catalog); });
    };
    const onDisconnect = () => setConnected(false);
    const onState = (s) => { setState(s); setError(''); };
    const onClosed = ({ reason }) => { setState(null); setClosed(reason || 'The lobby was closed.'); };
    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    socket.on('hyb:state', onState);
    socket.on('hyb:closed', onClosed);
    if (socket.connected) onConnect(); else socket.connect();
    return () => {
      socket.emit('hyb:leave');
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.off('hyb:state', onState);
      socket.off('hyb:closed', onClosed);
    };
  }, []);

  // A dropped connection loses the room on the server; say so plainly.
  useEffect(() => {
    if (!connected && state) { setState(null); setClosed('Connection lost. Open a new lobby to keep playing.'); }
  }, [connected, state]);

  const sources = catalog?.[step] || [];
  const source = sources.find(s => s.id === sourceId) || null;

  const pickStep = (s) => { setStep(s); setSourceId(null); setDeckId(null); };
  const rememberName = () => { if (!getCachedUser()?.username) setGuestName(name); };

  const host = async () => {
    if (!name.trim()) return setError('Enter your name first.');
    rememberName();
    const r = await emitAck('hyb:create', { step, source: sourceId, deck: deckId, name });
    if (!r.ok) setError(r.error || 'Could not open a lobby.');
  };

  const join = async () => {
    if (!name.trim()) return setError('Enter your name first.');
    if (!joinCode.trim()) return setError('Enter the lobby code.');
    rememberName();
    const r = await emitAck('hyb:join', { code: joinCode, name });
    if (!r.ok) setError(r.error || 'Could not join.');
  };

  const leave = () => { socket.emit('hyb:leave'); setState(null); };

  if (state) {
    if (state.phase === 'lobby') return <Lobby s={state} onLeave={leave} />;
    if (state.phase === 'play') {
      if (state.mode === 'buzzer') return state.role === 'host' ? <ArbiterPlay s={state} /> : <BuzzPlay s={state} />;
      return state.role === 'host' ? <HostPlay s={state} /> : <GuestPlay s={state} />;
    }
    if (state.mode === 'buzzer') return <BuzzResults s={state} onLeave={leave} />;
    return <Results s={state} onLeave={leave} />;
  }

  return (
    <div className="hb hb-home">
      <button className="hb-back" onClick={() => { window.location.href = '/?story=1'; }}>← Story Mode</button>
      <header className="hb-hero">
        <div className="hb-bolt" aria-hidden="true">⚡</div>
        <h1 className="hb-title">HY BLITZ</h1>
        <p className="hb-tag">One asks. One answers out loud. Rapid fire. With three or more, it is a buzzer race.</p>
        <div className="hb-steps" role="group" aria-label="Exam">
          <button className={step === 'step1' ? 'is-on' : ''} aria-pressed={step === 'step1'} onClick={() => pickStep('step1')}>📘 Step 1</button>
          <button className={step === 'step2' ? 'is-on' : ''} aria-pressed={step === 'step2'} onClick={() => pickStep('step2')}>🩺 Step 2 CK</button>
        </div>
      </header>

      {closed && <p className="hb-note" role="status">{closed}</p>}
      {!connected && <p className="hb-note">Connecting…</p>}

      <section className="hb-panel">
        <h2 className="hb-h2">1 · Where should the questions come from?</h2>
        <div className="hb-grid">
          {sources.map(s => {
            const live = s.decks.some(d => !d.soon);
            return (
              <button key={s.id} className={`hb-tile${sourceId === s.id ? ' is-on' : ''}`} disabled={!live}
                onClick={() => { setSourceId(s.id); setDeckId(s.decks.find(d => !d.soon)?.id || null); }}>
                <span className="hb-tile-icon" aria-hidden="true">{s.icon}</span>
                <span className="hb-tile-name">{s.name}</span>
                {!live && <span className="hb-chip">SOON</span>}
              </button>
            );
          })}
        </div>

        {source && (
          <>
            <h2 className="hb-h2">2 · Pick a deck</h2>
            <div className="hb-grid">
              {source.decks.map(d => (
                <button key={d.id} className={`hb-tile hb-tile--deck${deckId === d.id ? ' is-on' : ''}`} disabled={d.soon} onClick={() => setDeckId(d.id)}>
                  <span className="hb-tile-icon" aria-hidden="true">{d.icon}</span>
                  <span className="hb-tile-name">{d.name}</span>
                  {d.soon ? <span className="hb-chip">SOON</span> : <span className="hb-count">{d.count} cards</span>}
                  {!d.soon && progress?.[d.id]?.seen > 0 && (
                    <span className="hb-tile-prog">{progress[d.id].seen} seen · {progress[d.id].close + progress[d.id].miss} to review</span>
                  )}
                </button>
              ))}
            </div>
          </>
        )}
      </section>

      <section className="hb-panel hb-panel--go">
        <label className="hb-field">
          <span>Your name</span>
          <input value={name} maxLength={20} onChange={(e) => setName(e.target.value)} placeholder="Name" />
        </label>
        <div className="hb-go">
          <div className="hb-go-col">
            <button className="hb-btn hb-btn--primary" disabled={!deckId || !connected} onClick={host}>Host a lobby</button>
            <p className="hb-hint">You ask the questions and rate the answers. With 2+ friends you are the arbiter and they buzz in.</p>
          </div>
          <div className="hb-or">or</div>
          <div className="hb-go-col">
            <div className="hb-join">
              <input value={joinCode} maxLength={5} onChange={(e) => setJoinCode(e.target.value.toUpperCase())} placeholder="CODE" aria-label="Lobby code" />
              <button className="hb-btn" disabled={!connected} onClick={join}>Join</button>
            </div>
            <p className="hb-hint">You answer out loud (or race to buzz).</p>
          </div>
        </div>
        {error && <p className="hb-error" role="alert">{error}</p>}
      </section>

      <ProgressPanel progress={progress} signedIn={signedIn} sources={catalog} />

      {history.length > 0 && (
        <section className="hb-panel">
          <h2 className="hb-h2">Your recent games</h2>
          <ul className="hb-history">
            {history.map(g => (
              <li key={g.id}>
                <span className="hb-hist-deck">{g.deckName}</span>
                <span className="hb-hist-who">{g.role === 'host' ? `You asked ${g.guest_name || 'a friend'}` : `${g.host_name} asked you`}</span>
                <span className="hb-hist-score">{Math.round((Number(g.score) / Math.max(1, g.answered)) * 100)}% <small>{g.got_it}✓ {g.close}~ {g.missed}✗</small></span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function Lobby({ s, onLeave }) {
  const isHost = s.role === 'host';
  const many = s.players.length > 1;
  const set = (patch) => socket.emit('hyb:settings', patch);
  const [msg, setMsg] = useState('');
  const link = `${window.location.origin}/hy-blitz?step=${s.step === 'step2' ? 2 : 1}&join=${s.code}`;
  const copy = async () => {
    try { await navigator.clipboard.writeText(link); setMsg('Link copied'); } catch { setMsg(link); }
  };
  const start = async () => {
    const r = await emitAck('hyb:start');
    if (!r.ok) setMsg(r.error || 'Could not start.');
  };

  return (
    <div className="hb hb-lobby">
      <button className="hb-back" onClick={onLeave}>← Leave lobby</button>
      <p className="hb-eyebrow">{s.sourceName} · {s.deck.icon} {s.deck.name}</p>
      <h1 className="hb-title hb-title--sm">Lobby</h1>

      <div className="hb-code-card">
        <span className="hb-code-label">Lobby code</span>
        <span className="hb-code">{s.code}</span>
        {isHost && <button className="hb-btn hb-btn--ghost" onClick={copy}>Copy invite link</button>}
        {msg && <span className="hb-hint">{msg}</span>}
      </div>

      <div className="hb-players">
        <div className="hb-player"><span className="hb-role">{many ? 'Arbiter' : 'Asker'}</span><span className="hb-pname">{s.hostName}</span></div>
        {s.players.map(p => (
          <div key={p.pid} className={`hb-player${p.pid === s.me ? ' is-me' : ''}`}>
            <span className="hb-role">{many ? 'Buzzer' : 'Answerer'}{p.pid === s.me ? ' · you' : ''}</span>
            <span className="hb-pname">{p.name}{!p.signedIn && <small className="hb-pnote"> not signed in</small>}</span>
          </div>
        ))}
        {s.players.length < s.maxPlayers && (
          <div className="hb-player is-waiting">
            <span className="hb-role">{s.players.length ? 'Another friend?' : 'Answerer'}</span>
            <span className="hb-pname">{s.players.length ? 'Share the code to add a buzzer' : 'Waiting for a friend…'}</span>
          </div>
        )}
      </div>

      {many
        ? <p className="hb-mode-note">🔔 <b>Buzzer mode.</b> {isHost ? 'You are the arbiter: read each card, then rate whoever buzzes first. Your ratings save to their progress.' : `Race to buzz in. ${s.hostName} judges and your ratings save to your progress.`}</p>
        : <AnswererCard s={s} />}

      <div className="hb-panel">
        <div className="hb-setting">
          <span>Cards to ask</span>
          <div className="hb-seg">
            <button className={s.settings.pool === 'all' ? 'is-on' : ''} disabled={!isHost} onClick={() => set({ pool: 'all' })}>All cards</button>
            <button className={s.settings.pool === 'review' ? 'is-on' : ''}
              disabled={!isHost || many || !s.answerer?.review}
              title={many ? 'The review pile is for one answerer; buzzer games use all cards.' : !s.answerer?.signedIn ? 'The answerer must be signed in to have a review pile.' : undefined}
              onClick={() => set({ pool: 'review' })}>
              Got wrong{s.answerer?.review ? ` (${s.answerer.review})` : ''}
            </button>
          </div>
        </div>
        <div className="hb-setting">
          <span>{many ? 'Players see the question' : 'Friend sees the question'}</span>
          <div className="hb-seg">
            <button className={s.settings.showQuestion ? 'is-on' : ''} disabled={!isHost} onClick={() => set({ showQuestion: true })}>Show it</button>
            <button className={!s.settings.showQuestion ? 'is-on' : ''} disabled={!isHost} onClick={() => set({ showQuestion: false })}>Voice only</button>
          </div>
        </div>
        <div className="hb-setting">
          <span>Questions</span>
          <div className="hb-seg">
            {[10, 20, 30, 0].map(n => (
              <button key={n} className={s.settings.count === n ? 'is-on' : ''} disabled={!isHost} onClick={() => set({ count: n })}>{n || `All ${s.settings.pool === 'review' ? s.answerer?.review || 0 : s.deck.count}`}</button>
            ))}
          </div>
        </div>
        <div className="hb-setting">
          <span>Countdown</span>
          <div className="hb-seg">
            {[0, 5, 10, 20].map(n => (
              <button key={n} className={s.settings.timer === n ? 'is-on' : ''} disabled={!isHost} onClick={() => set({ timer: n })}>{n ? `${n}s` : 'Off'}</button>
            ))}
          </div>
        </div>
      </div>

      {isHost
        ? <button className="hb-btn hb-btn--primary hb-btn--big" disabled={!s.guestHere} onClick={start}>{!s.guestHere ? 'Waiting for a friend to join' : many ? `Start the buzzer race 🔔 (${s.players.length} players)` : 'Start the blitz ⚡'}</button>
        : <p className="hb-wait">Waiting for {s.hostName} to start…</p>}
    </div>
  );
}

function Progress({ s }) {
  return (
    <div className="hb-progress">
      <span>Q {Math.min(s.index + 1, s.total)} / {s.total}</span>
      <div className="hb-bar"><div style={{ width: `${(s.rated / Math.max(1, s.total)) * 100}%` }} /></div>
      <span className="hb-score">{s.score} pts</span>
    </div>
  );
}

function Timer({ s }) {
  const left = useCountdown(s.askedAt, s.settings.timer);
  if (left == null) return null;
  const frac = left / s.settings.timer;
  return (
    <div className={`hb-timer${left === 0 ? ' is-out' : ''}`} aria-label={`${Math.ceil(left)} seconds left`}>
      <svg viewBox="0 0 44 44" aria-hidden="true">
        <circle cx="22" cy="22" r="19" className="hb-timer-track" />
        <circle cx="22" cy="22" r="19" className="hb-timer-arc" style={{ strokeDashoffset: `${119.4 * (1 - frac)}` }} />
      </svg>
      <span>{left === 0 ? '!' : Math.ceil(left)}</span>
    </div>
  );
}

function HostPlay({ s }) {
  const rate = (grade) => socket.emit('hyb:rate', { grade, index: s.index });
  const idx = useRef(s.index);
  idx.current = s.index;
  useEffect(() => {
    const onKey = (e) => {
      // Text fields only: the "friend sees the question" checkbox keeps focus
      // after a click, and the rating keys must still work from there.
      if (e.repeat || (e.target.tagName === 'INPUT' && e.target.type !== 'checkbox')) return;
      const g = Object.keys(GRADE).find(k => GRADE[k].key === e.key);
      if (g) socket.emit('hyb:rate', { grade: g, index: idx.current });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="hb hb-play">
      <div className="hb-top">
        <Progress s={s} />
        <Timer s={s} />
      </div>
      <p className="hb-eyebrow">{s.current.kind ? `${s.current.kind} · ` : ''}{s.current.topic} · asking {s.guestName}</p>
      <h1 className="hb-q" key={s.index}>{s.current.q}</h1>
      <Figures images={s.current.images} k={s.index} />
      <div className="hb-answer">
        <span className="hb-answer-label">Answer</span>
        <p>{s.current.a}</p>
        {s.current.why && <p className="hb-why">{s.current.why}</p>}
      </div>
      <div className="hb-rate">
        {Object.entries(GRADE).map(([g, d]) => (
          <button key={g} className={`hb-rate-btn hb-rate-btn--${g}`} onClick={() => rate(g)}>
            <span className="hb-rate-icon" aria-hidden="true">{d.icon}</span>{d.label}<kbd>{d.key}</kbd>
          </button>
        ))}
      </div>
      <div className="hb-host-tools">
        <label className="hb-toggle">
          <input type="checkbox" checked={s.settings.showQuestion} onChange={(e) => socket.emit('hyb:settings', { showQuestion: e.target.checked })} />
          Friend sees the question
        </label>
        <button className="hb-link" onClick={() => socket.emit('hyb:end')}>End now</button>
      </div>
    </div>
  );
}

function GuestPlay({ s }) {
  return (
    <div className="hb hb-play hb-play--guest">
      <div className="hb-top">
        <Progress s={s} />
        <Timer s={s} />
      </div>
      {s.current.q ? (
        <>
          <p className="hb-eyebrow">{s.current.kind ? `${s.current.kind} · ` : ''}{s.current.topic}</p>
          <h1 className="hb-q hb-q--big" key={s.index}>{s.current.q}</h1>
          <Figures images={s.current.images} k={s.index} />
          <p className="hb-say">Say your answer out loud</p>
        </>
      ) : (
        <div className="hb-orb-wrap" key={s.index}>
          <div className="hb-orb" aria-hidden="true"><span>{s.index + 1}</span></div>
          <p className="hb-say">Listen to {s.hostName}…</p>
          <p className="hb-say hb-say--sub">then answer out loud</p>
        </div>
      )}
      {s.last && (
        <div className={`hb-last hb-last--${s.last.grade}`} key={`last-${s.rated}`}>
          <span className="hb-last-grade">{GRADE[s.last.grade].icon} {GRADE[s.last.grade].label}</span>
          <span className="hb-last-q">{s.last.q}</span>
          <span className="hb-last-a">{s.last.a}</span>
        </div>
      )}
    </div>
  );
}

function Results({ s, onLeave }) {
  const isHost = s.role === 'host';
  const total = s.results.length;
  const pct = total ? Math.round((s.score / total) * 100) : 0;
  const counts = s.results.reduce((c, r) => ({ ...c, [r.grade]: (c[r.grade] || 0) + 1 }), {});
  return (
    <div className="hb hb-results">
      <p className="hb-eyebrow">{s.deck.icon} {s.deck.name} · {s.guestName || 'Your friend'} answered</p>
      <h1 className="hb-title hb-title--sm">{pct}%</h1>
      <p className="hb-tag">{s.score} of {total} points</p>
      <div className="hb-tally">
        {Object.entries(GRADE).map(([g, d]) => (
          <span key={g} className={`hb-tally-item hb-tally-item--${g}`}>{d.icon} {counts[g] || 0} {d.label}</span>
        ))}
      </div>
      {!isHost && (
        <p className="hb-saved-note">{s.answerer?.signedIn
          ? '✓ These ratings are saved to your HY Blitz progress.'
          : 'Sign in next time to keep these ratings as your progress.'}</p>
      )}
      <ol className="hb-list">
        {s.results.map((r, k) => (
          <li key={k} className={`hb-li hb-li--${r.grade}`}>
            <span className="hb-li-grade" aria-label={GRADE[r.grade].label}>{GRADE[r.grade].icon}</span>
            <div><p className="hb-li-q">{r.q}</p><p className="hb-li-a">{r.a}</p></div>
          </li>
        ))}
      </ol>
      <div className="hb-go">
        {isHost && <button className="hb-btn hb-btn--primary" onClick={() => socket.emit('hyb:again')}>Play again</button>}
        <button className="hb-btn" onClick={onLeave}>Leave</button>
      </div>
    </div>
  );
}

/** A card's figures (Medworld question images). Tap one to see it full screen. */
function Figures({ images, k }) {
  const [big, setBig] = useState(null);
  useEffect(() => { setBig(null); }, [k]);
  useEffect(() => {
    if (big == null) return undefined;
    // Capture phase, so Escape / keys close the picture before the rating shortcuts see them.
    const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); setBig(null); } };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [big]);
  const list = (images || []).filter(u => typeof u === 'string' && u);
  if (!list.length) return null;
  return (
    <>
      <div className={`hb-figs${list.length > 1 ? ' hb-figs--many' : ''}`} key={k}>
        {list.map((u, i) => (
          <button key={u} type="button" className="hb-fig" onClick={() => setBig(u)} aria-label={`Open figure ${i + 1} full screen`}>
            <img src={u} alt={`Figure ${i + 1}`} loading="eager" />
            {list.length > 1 && <span className="hb-fig-n">{i + 1}</span>}
          </button>
        ))}
      </div>
      {big && (
        <div className="hb-fig-big" role="dialog" aria-label="Figure" onClick={() => setBig(null)}>
          <img src={big} alt="Figure, full screen" />
          <button type="button" className="hb-fig-close" onClick={() => setBig(null)} aria-label="Close">✕</button>
        </div>
      )}
    </>
  );
}

/** Buzzer mode scores, highest first. */
function Board({ s, compact = false }) {
  return (
    <ol className={`hb-board${compact ? ' hb-board--compact' : ''}`} aria-label="Scores">
      {s.board.map((p, k) => (
        <li key={p.pid} className={`${p.pid === s.me ? 'is-me' : ''}${s.buzz?.pid === p.pid ? ' is-buzzed' : ''}${s.out?.includes(p.pid) ? ' is-out' : ''}${p.here ? '' : ' is-gone'}`}>
          <span className="hb-board-rank">{k + 1}</span>
          <span className="hb-board-name">{p.name}{p.pid === s.me ? ' (you)' : ''}</span>
          <span className="hb-board-score">{p.score}</span>
        </li>
      ))}
    </ol>
  );
}

const pointsLabel = (n) => `${n} ${n === 1 ? 'pt' : 'pts'}`;

/** Buzzer mode, the arbiter: the card and its answer, who buzzed, and the ratings for that player. */
function ArbiterPlay({ s }) {
  const live = useRef(s);
  live.current = s;
  useEffect(() => {
    const onKey = (e) => {
      if (e.repeat || (e.target.tagName === 'INPUT' && e.target.type !== 'checkbox')) return;
      const cur = live.current;
      const g = Object.keys(GRADE).find(k => GRADE[k].key === e.key);
      if (g && cur.buzz) socket.emit('hyb:rate', { grade: g, index: cur.index, pid: cur.buzz.pid });
      else if (e.key === 'n' || e.key === 'N') socket.emit('hyb:next', { index: cur.index });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  const waiting = s.players.filter(p => !s.out.includes(p.pid));

  return (
    <div className="hb hb-play">
      <div className="hb-top">
        <div className="hb-progress">
          <span>Q {Math.min(s.index + 1, s.total)} / {s.total}</span>
          <div className="hb-bar"><div style={{ width: `${(s.rated / Math.max(1, s.total)) * 100}%` }} /></div>
          <span className="hb-score">Arbiter</span>
        </div>
        <Timer s={s} />
      </div>
      <Board s={s} compact />
      <p className="hb-eyebrow">{s.current.kind ? `${s.current.kind} · ` : ''}{s.current.topic}</p>
      <h1 className="hb-q" key={s.index}>{s.current.q}</h1>
      <Figures images={s.current.images} k={s.index} />
      <div className="hb-answer">
        <span className="hb-answer-label">Answer</span>
        <p>{s.current.a}</p>
        {s.current.why && <p className="hb-why">{s.current.why}</p>}
      </div>

      {s.attempts.length > 0 && (
        <p className="hb-tries">{s.attempts.map((a, k) => <span key={k} className={`hb-try hb-try--${a.grade}`}>{GRADE[a.grade].icon} {a.name}</span>)}</p>
      )}

      {s.buzz ? (
        <div className="hb-buzzed" key={`b-${s.index}-${s.buzz.pid}-${s.attempts.length}`}>
          <span className="hb-buzzed-who">🔔 {s.buzz.name} buzzed in</span>
          <span className="hb-hint">Rate {s.buzz.name}'s answer. It saves to their progress.</span>
          <div className="hb-rate">
            {Object.entries(GRADE).map(([g, d]) => (
              <button key={g} className={`hb-rate-btn hb-rate-btn--${g}`} onClick={() => socket.emit('hyb:rate', { grade: g, index: s.index, pid: s.buzz.pid })}>
                <span className="hb-rate-icon" aria-hidden="true">{d.icon}</span>{d.label}<kbd>{d.key}</kbd>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="hb-buzz-wait">
          <span className="hb-buzz-dot" aria-hidden="true" />
          {s.attempts.length ? `Steal! Waiting for ${waiting.map(p => p.name).join(' or ')} to buzz…` : 'Read the card out loud. Waiting for a buzz…'}
        </div>
      )}

      <div className="hb-host-tools">
        <label className="hb-toggle">
          <input type="checkbox" checked={s.settings.showQuestion} onChange={(e) => socket.emit('hyb:settings', { showQuestion: e.target.checked })} />
          Players see the question
        </label>
        <button className="hb-link" onClick={() => socket.emit('hyb:next', { index: s.index })}>Next card <kbd>N</kbd></button>
        <button className="hb-link" onClick={() => socket.emit('hyb:end')}>End now</button>
      </div>
    </div>
  );
}

/** Buzzer mode, a player: the buzzer, then whether they got the card. */
function BuzzPlay({ s }) {
  const mine = s.buzz?.pid === s.me;
  const out = s.out.includes(s.me);
  const can = !s.buzz && !out;
  const live = useRef({ can, index: s.index });
  live.current = { can, index: s.index };
  const buzz = () => { if (live.current.can) { socket.emit('hyb:buzz', { index: live.current.index }); try { navigator.vibrate?.(60); } catch { /* no vibration */ } } };
  useEffect(() => {
    const onKey = (e) => {
      if (e.repeat || e.target.tagName === 'INPUT') return;
      if (e.code === 'Space' || e.key === 'Enter') { e.preventDefault(); buzz(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  const status = mine ? 'You buzzed first! Answer out loud.'
    : s.buzz ? `${s.buzz.name} buzzed first…`
      : out ? 'You are out for this card.'
        : s.attempts.length ? 'Steal! Buzz if you know it.' : 'Buzz when you know it';
  const myScore = s.board.find(p => p.pid === s.me)?.score ?? 0;

  return (
    <div className="hb hb-play hb-play--guest">
      <div className="hb-top">
        <div className="hb-progress">
          <span>Q {Math.min(s.index + 1, s.total)} / {s.total}</span>
          <div className="hb-bar"><div style={{ width: `${(s.rated / Math.max(1, s.total)) * 100}%` }} /></div>
          <span className="hb-score">{pointsLabel(myScore)}</span>
        </div>
        <Timer s={s} />
      </div>
      <Board s={s} compact />
      {s.current.q ? (
        <>
          <p className="hb-eyebrow">{s.current.kind ? `${s.current.kind} · ` : ''}{s.current.topic}</p>
          <h1 className="hb-q" key={s.index}>{s.current.q}</h1>
          <Figures images={s.current.images} k={s.index} />
        </>
      ) : <p className="hb-say" key={s.index}>Listen to {s.hostName}…</p>}

      <button
        type="button"
        className={`hb-buzzer${mine ? ' is-mine' : ''}${s.buzz && !mine ? ' is-taken' : ''}${out ? ' is-out' : ''}`}
        onClick={buzz}
        disabled={!can}
        aria-label="Buzz in"
      >
        <span className="hb-buzzer-cap">{mine ? '🔔' : out ? '✗' : s.buzz ? '🔒' : 'BUZZ'}</span>
      </button>
      <p className="hb-say" role="status">{status}</p>
      {can && <p className="hb-say hb-say--sub">Tap the button or press Space</p>}

      {s.last && (
        <div className={`hb-last hb-last--${s.last.grade || 'skip'}`} key={`last-${s.rated}`}>
          <span className="hb-last-grade">{s.last.attempts.length ? s.last.attempts.map(a => `${GRADE[a.grade].icon} ${a.name}`).join(' · ') : 'Skipped'}</span>
          <span className="hb-last-q">{s.last.q}</span>
          <span className="hb-last-a">{s.last.a}</span>
        </div>
      )}
    </div>
  );
}

/** Buzzer mode results: the podium, then every card and who answered it. */
function BuzzResults({ s, onLeave }) {
  const isHost = s.role === 'host';
  const top = s.board[0];
  const tie = s.board.length > 1 && s.board[1].score === top?.score;
  const me = s.board.find(p => p.pid === s.me);
  return (
    <div className="hb hb-results">
      <p className="hb-eyebrow">{s.deck.icon} {s.deck.name} · buzzer race · {s.results.length} cards</p>
      <h1 className="hb-title hb-title--sm">{!top ? 'No answers' : tie ? 'A tie!' : `${top.name} wins`}</h1>
      {me && <p className="hb-tag">You scored {pointsLabel(me.score)}: {me.right} ✓ · {me.close} ~ · {me.miss} ✗</p>}
      <Board s={s} />
      {!isHost && me && (
        <p className="hb-saved-note">{s.players.find(p => p.pid === s.me)?.signedIn
          ? '✓ The arbiter’s ratings of your answers are saved to your HY Blitz progress.'
          : 'Sign in next time to keep these ratings as your progress.'}</p>
      )}
      <ol className="hb-list">
        {s.results.map((r, k) => (
          <li key={k} className={`hb-li hb-li--${r.attempts.length ? r.attempts[r.attempts.length - 1].grade : 'skip'}`}>
            <span className="hb-li-grade">{r.attempts.some(a => a.grade === 'right') ? '✓' : r.attempts.length ? '✗' : '–'}</span>
            <div>
              <p className="hb-li-q">{r.q}</p>
              <p className="hb-li-a">{r.a}</p>
              <p className="hb-li-who">{r.attempts.length ? r.attempts.map(a => `${GRADE[a.grade].icon} ${a.name}`).join(' · ') : 'Nobody buzzed'}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="hb-go">
        {isHost && <button className="hb-btn hb-btn--primary" onClick={() => socket.emit('hyb:again')}>Play again</button>}
        <button className="hb-btn" onClick={onLeave}>Leave</button>
      </div>
    </div>
  );
}

/** In the lobby: where the answerer stands in this deck (their saved progress). */
function AnswererCard({ s }) {
  const a = s.answerer || {};
  if (!s.guestHere) return null;
  const isGuest = s.role === 'guest';
  const who = isGuest ? 'Your progress' : `${s.guestName}'s progress`;
  if (!a.signedIn) {
    return (
      <div className="hb-standing hb-standing--off">
        <span className="hb-role">{who}</span>
        <span>{isGuest ? 'You are not signed in, so these ratings will not be saved.' : `${s.guestName} is not signed in: ratings will not be saved and there is no review pile.`}</span>
      </div>
    );
  }
  if (a.loading) return <div className="hb-standing"><span className="hb-role">{who}</span><span>Loading…</span></div>;
  return (
    <div className="hb-standing">
      <span className="hb-role">{who} · {s.deck.name}</span>
      <Bar right={a.right} review={a.review} total={a.total} />
      <span className="hb-standing-line">{a.seen} of {a.total} seen · {a.right} ✓ · {a.review} to review</span>
    </div>
  );
}

function Bar({ right = 0, close = null, miss = null, review = 0, total = 1 }) {
  const pc = (n) => `${(n / Math.max(1, total)) * 100}%`;
  return (
    <div className="hb-pbar" aria-hidden="true">
      <div className="hb-pbar-right" style={{ width: pc(right) }} />
      {close == null
        ? <div className="hb-pbar-miss" style={{ width: pc(review) }} />
        : <><div className="hb-pbar-close" style={{ width: pc(close) }} /><div className="hb-pbar-miss" style={{ width: pc(miss) }} /></>}
    </div>
  );
}

/** Home screen: the player's progress as an answerer, per deck. */
function ProgressPanel({ progress, signedIn, sources }) {
  if (!signedIn) {
    return (
      <section className="hb-panel">
        <h2 className="hb-h2">Your progress</h2>
        <p className="hb-hint">Sign in to keep the ratings your friends give you, deck by deck, and to replay only the cards you got wrong.</p>
      </section>
    );
  }
  if (!progress) return null;
  // Live decks, in catalog order (Step 1 then Step 2 CK).
  const live = [];
  for (const step of ['step1', 'step2']) {
    for (const src of sources?.[step] || []) {
      for (const d of src.decks) if (!d.soon && progress[d.id]) live.push({ ...progress[d.id], id: d.id, source: src.name });
    }
  }
  if (!live.length) return null;
  return (
    <section className="hb-panel">
      <h2 className="hb-h2">Your progress <span className="hb-h2-sub">rated by your friends when you answer</span></h2>
      <ul className="hb-prog">
        {live.map(d => (
          <li key={d.id}>
            <div className="hb-prog-head">
              <span className="hb-prog-name">{d.icon} {d.name} <small>{d.source}</small></span>
              <span className="hb-prog-pct">{d.seen ? Math.round((d.right / d.total) * 100) : 0}% mastered</span>
            </div>
            <Bar right={d.right} close={d.close} miss={d.miss} total={d.total} />
            <div className="hb-prog-line">
              {d.seen} / {d.total} seen · <b className="r">{d.right} ✓</b> · <b className="c">{d.close} ~</b> · <b className="m">{d.miss} ✗</b>
              {d.ratedBy?.length > 0 && <> · rated by {d.ratedBy.join(', ')}</>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
