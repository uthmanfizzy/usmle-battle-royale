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

  // Recent saved games, refreshed whenever the player is back on the home screen.
  useEffect(() => {
    if (state || !getToken()) return;
    authFetch('/api/hy-blitz/history').then(r => (r.ok ? r.json() : { games: [] }))
      .then(d => setHistory(d.games || [])).catch(() => {});
  }, [state]);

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
    if (state.phase === 'play') return state.role === 'host' ? <HostPlay s={state} /> : <GuestPlay s={state} />;
    return <Results s={state} onLeave={leave} />;
  }

  return (
    <div className="hb hb-home">
      <button className="hb-back" onClick={() => { window.location.href = '/?story=1'; }}>← Story Mode</button>
      <header className="hb-hero">
        <div className="hb-bolt" aria-hidden="true">⚡</div>
        <h1 className="hb-title">HY BLITZ</h1>
        <p className="hb-tag">One asks. One answers out loud. Rapid fire.</p>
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
            <p className="hb-hint">You ask the questions and rate the answers.</p>
          </div>
          <div className="hb-or">or</div>
          <div className="hb-go-col">
            <div className="hb-join">
              <input value={joinCode} maxLength={5} onChange={(e) => setJoinCode(e.target.value.toUpperCase())} placeholder="CODE" aria-label="Lobby code" />
              <button className="hb-btn" disabled={!connected} onClick={join}>Join</button>
            </div>
            <p className="hb-hint">You answer out loud.</p>
          </div>
        </div>
        {error && <p className="hb-error" role="alert">{error}</p>}
      </section>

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
        <div className="hb-player"><span className="hb-role">Asker</span><span className="hb-pname">{s.hostName}</span></div>
        <div className={`hb-player${s.guestHere ? '' : ' is-waiting'}`}>
          <span className="hb-role">Answerer</span>
          <span className="hb-pname">{s.guestHere ? s.guestName : 'Waiting for a friend…'}</span>
        </div>
      </div>

      <div className="hb-panel">
        <div className="hb-setting">
          <span>Friend sees the question</span>
          <div className="hb-seg">
            <button className={s.settings.showQuestion ? 'is-on' : ''} disabled={!isHost} onClick={() => set({ showQuestion: true })}>Show it</button>
            <button className={!s.settings.showQuestion ? 'is-on' : ''} disabled={!isHost} onClick={() => set({ showQuestion: false })}>Voice only</button>
          </div>
        </div>
        <div className="hb-setting">
          <span>Questions</span>
          <div className="hb-seg">
            {[10, 20, 30, 0].map(n => (
              <button key={n} className={s.settings.count === n ? 'is-on' : ''} disabled={!isHost} onClick={() => set({ count: n })}>{n || `All ${s.deck.count}`}</button>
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
        ? <button className="hb-btn hb-btn--primary hb-btn--big" disabled={!s.guestHere} onClick={start}>{s.guestHere ? 'Start the blitz ⚡' : 'Waiting for a friend to join'}</button>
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
