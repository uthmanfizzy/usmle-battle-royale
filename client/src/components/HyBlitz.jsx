import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import socket from '../socket';
import { authFetch, getCachedUser, getGuestName, getToken, setGuestName } from '../auth';
import { hybSfx } from '../hyBlitzSfx';
import SfxToggle from './SfxToggle';
import './HyBlitz.css';
import './HyBlitzFx.css';
import './HyBlitzHome.css';

/**
 * HY Blitz — two-player rapid fire. The host picks a step, source and deck (DeckPicker), opens a
 * lobby and shares the code; a friend joins. The host reads each question out
 * loud, sees the answer, and rates the friend: Got it, Close or Missed. The
 * friend's screen shows the question only if the host allows it; otherwise a
 * "say it out loud" screen. Answers reach the friend only once rated.
 *
 * Step comes from ?step=1|2 (the default in the host picker); ?join=CODE opens straight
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
 * Close or Missed the others may buzz to steal; "Next card" moves on, and
 * "Buzz again" reopens the card for everyone (it drops an unrated buzz).
 *
 * Extra hints: the host (asker or arbiter) can reveal up to two hints per card
 * (💡 or H): the answer's shape, then "one of these four" on Medworld decks.
 * A revealed hint shows on everyone's screen so the host can read it out.
 *
 * Flags: anyone can 🚩 a card (now, the last one, or on the results) with a
 * reason; the reports land in Admin → HY Blitz flags (hy_blitz_flags).
 *
 * Sounds (hyBlitzSfx.js) and the stamps / confetti / +points come from
 * <FxLayer>, which watches the state the server sends.
 */

const typing = (el) => el && (el.tagName === 'TEXTAREA' || (el.tagName === 'INPUT' && el.type !== 'checkbox') || el.isContentEditable);

// The host's "Skip cards done today" choice, remembered in this browser.
const SKIP_KEY = 'mv_hyb_skip_today';
const readSkip = () => { try { return localStorage.getItem(SKIP_KEY) === '1'; } catch { return false; } };
const writeSkip = (on) => { try { localStorage.setItem(SKIP_KEY, on ? '1' : '0'); } catch { /* private mode */ } };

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
  const [setup, setSetup] = useState(false); // the "Host a lobby" picker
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

  const rememberName = () => { if (!getCachedUser()?.username) setGuestName(name); };

  const openSetup = () => {
    if (!name.trim()) return setError('Enter your name first.');
    setError(''); setSetup(true);
  };
  const host = async (pick) => {
    rememberName();
    setStep(pick.step); setSourceId(pick.source); setDeckId(pick.deck);
    const r = await emitAck('hyb:create', { ...pick, name, skipToday: readSkip() });
    if (!r.ok) return r.error || 'Could not open a lobby.';
    setSetup(false);
    return '';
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
    let screen;
    if (state.phase === 'lobby') screen = <Lobby s={state} onLeave={leave} catalog={catalog} progress={progress} />;
    else if (state.phase === 'play') {
      if (state.mode === 'buzzer') screen = state.role === 'host' ? <ArbiterPlay s={state} /> : <BuzzPlay s={state} />;
      else screen = state.role === 'host' ? <HostPlay s={state} /> : <GuestPlay s={state} />;
    } else screen = state.mode === 'buzzer' ? <BuzzResults s={state} onLeave={leave} /> : <Results s={state} onLeave={leave} />;
    return (
      <>
        <Backdrop />
        {screen}
        <FxLayer s={state} />
        <SfxToggle className="hb-sfx" />
      </>
    );
  }

  return (
    <div className="hb hb-home">
      <SfxToggle className="hb-sfx" />
      <Backdrop />
      <button className="hb-back" onClick={() => { window.location.href = '/?play=online'; }}>← Online</button>
      <header className="hb-hero">
        <div className="hb-bolt" aria-hidden="true"><span>⚡</span></div>
        <h1 className="hb-title hb-title--fx" aria-label="HY Blitz">
          {'HY BLITZ'.split('').map((ch, i) => (
            <span key={i} aria-hidden="true" style={{ '--i': i }} className={ch === ' ' ? 'is-gap' : ''}>{ch === ' ' ? '\u00a0' : ch}</span>
          ))}
        </h1>
        <p className="hb-tag">High-yield rapid fire with your friends. One asks, one answers out loud. Three or more? It is a buzzer race.</p>
        <ol className="hb-how" aria-label="How it plays">
          <li style={{ '--i': 0 }}><span className="hb-how-icon" aria-hidden="true">🎤</span>Ask</li>
          <li style={{ '--i': 1 }}><span className="hb-how-icon" aria-hidden="true">🗣️</span>Answer out loud</li>
          <li style={{ '--i': 2 }}><span className="hb-how-icon" aria-hidden="true">🏆</span>Rate &amp; score</li>
        </ol>
      </header>

      {closed && <p className="hb-note" role="status">{closed}</p>}
      {!connected && <p className="hb-note">Connecting…</p>}

      <section className="hb-play-panel">
        <label className="hb-name">
          <Avatar name={name || '?'} />
          <span className="hb-name-txt">
            <span className="hb-name-label">Your player name</span>
            <input value={name} maxLength={20} onChange={(e) => setName(e.target.value)} placeholder="Name" />
          </span>
        </label>
        <div className="hb-doors">
          <button type="button" className="hb-door hb-door--host" disabled={!connected || !catalog} onClick={openSetup}>
            <span className="hb-door-icon" aria-hidden="true">🎤</span>
            <span className="hb-door-title">Host a lobby</span>
            <span className="hb-door-sub">Pick the exam, source and subject. You ask and rate; with 2+ friends you are the arbiter.</span>
            <span className="hb-door-cta">Choose a deck →</span>
          </button>
          <div className="hb-door hb-door--join">
            <span className="hb-door-icon" aria-hidden="true">🔔</span>
            <span className="hb-door-title">Join a lobby</span>
            <span className="hb-door-sub">Got a code from a friend? Answer out loud, or race to buzz.</span>
            <div className="hb-join">
              <input value={joinCode} maxLength={5} onChange={(e) => setJoinCode(e.target.value.toUpperCase())} onKeyDown={(e) => { if (e.key === 'Enter') join(); }} placeholder="CODE" aria-label="Lobby code" />
              <button className="hb-btn hb-btn--pink" disabled={!connected} onClick={join}>Join</button>
            </div>
          </div>
        </div>
        {error && <p className="hb-error" role="alert">{error}</p>}
      </section>

      {setup && (
        <DeckPicker catalog={catalog} progress={progress} title="Host a lobby" action="Open lobby ⚡"
          start={{ step, source: sourceId, deck: deckId }} onPick={host} onClose={() => setSetup(false)} />
      )}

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

/**
 * Choose what to play: exam step, then source, then subject / system. Used
 * when hosting a lobby and, by the host, to switch deck inside the lobby.
 * onPick resolves to an error message ('' when done).
 */
function DeckPicker({ catalog, progress, title, action, start = {}, onPick, onClose }) {
  const firstLive = (src) => src?.decks.find(d => !d.soon)?.id || null;
  const liveSources = (st) => (catalog?.[st] || []).filter(x => x.decks.some(d => !d.soon));
  const [step, setStep] = useState(start.step || 'step1');
  const [sourceId, setSourceId] = useState(() => start.source || liveSources(start.step || 'step1')[0]?.id || null);
  const [deckId, setDeckId] = useState(() => start.deck || firstLive(liveSources(start.step || 'step1').find(x => x.id === (start.source || liveSources(start.step || 'step1')[0]?.id))));
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  const sources = catalog?.[step] || [];
  const source = sources.find(x => x.id === sourceId) || null;
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  const pickStep = (st) => {
    setStep(st);
    const src = liveSources(st)[0] || null;
    setSourceId(src?.id || null); setDeckId(firstLive(src));
  };
  const go = async () => {
    setBusy(true); setErr('');
    const e = await onPick({ step, source: sourceId, deck: deckId });
    setBusy(false);
    if (e) setErr(e);
  };
  // A portal on <body>: the page's own layout rules (every .hb child is
  // position: relative) would otherwise pin the sheet into the page flow.
  return createPortal(
    <div className="hb-pick-wrap" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <div className="hb-pick" onClick={(e) => e.stopPropagation()}>
        <div className="hb-pick-head">
          <h2 className="hb-h2">{title}</h2>
          <button type="button" className="hb-link" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <h3 className="hb-h3">1 · Exam</h3>
        <div className="hb-steps" role="group" aria-label="Exam">
          <button className={step === 'step1' ? 'is-on' : ''} aria-pressed={step === 'step1'} onClick={() => pickStep('step1')}>📘 Step 1</button>
          <button className={step === 'step2' ? 'is-on' : ''} aria-pressed={step === 'step2'} onClick={() => pickStep('step2')}>🩺 Step 2 CK</button>
        </div>
        <h3 className="hb-h3">2 · Question source</h3>
        <div className="hb-grid">
          {sources.map((x, n) => {
            const live = x.decks.some(d => !d.soon);
            return (
              <button key={x.id} style={{ '--i': n }} className={`hb-tile${sourceId === x.id ? ' is-on' : ''}`} disabled={!live}
                onClick={() => { setSourceId(x.id); setDeckId(firstLive(x)); }}>
                <span className="hb-tile-icon" aria-hidden="true">{x.icon}</span>
                <span className="hb-tile-name">{x.name}</span>
                {!live && <span className="hb-chip">SOON</span>}
              </button>
            );
          })}
        </div>
        {source && (
          <>
            <h3 className="hb-h3">3 · Subject / system</h3>
            <div className="hb-grid">
              {source.decks.map((d, n) => {
                const pr = progress?.[d.id];
                return (
                  <button key={`${source.id}-${d.id}`} style={{ '--i': n }} className={`hb-tile hb-tile--deck${deckId === d.id ? ' is-on' : ''}`} disabled={d.soon} onClick={() => setDeckId(d.id)}>
                    <span className="hb-tile-icon" aria-hidden="true">{d.icon}</span>
                    <span className="hb-tile-name">{d.name}</span>
                    {d.soon ? <span className="hb-chip">SOON</span> : <span className="hb-count">{d.count} cards</span>}
                    {!d.soon && pr?.seen > 0 && <span className="hb-tile-prog">{pr.right} mastered · {pr.close + pr.miss} to review</span>}
                  </button>
                );
              })}
            </div>
          </>
        )}
        {err && <p className="hb-error" role="alert">{err}</p>}
        <button className="hb-btn hb-btn--primary hb-btn--big" disabled={!deckId || busy} onClick={go}>{busy ? 'One moment…' : action}</button>
      </div>
    </div>,
    document.body,
  );
}

function Lobby({ s, onLeave, catalog, progress }) {
  const isHost = s.role === 'host';
  const [picking, setPicking] = useState(false);
  const changeDeck = async (pick) => {
    const r = await emitAck('hyb:deck', pick);
    if (!r.ok) return r.error || 'Could not switch deck.';
    setPicking(false);
    return '';
  };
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
      <div className="hb-lobby-deck">
        <span className="hb-eyebrow">{s.step === 'step2' ? '🩺 Step 2 CK' : '📘 Step 1'} · {s.sourceName} · {s.deck.icon} {s.deck.name} · {s.deck.count} cards</span>
        {isHost && catalog && <button className="hb-btn hb-btn--ghost hb-btn--sm" onClick={() => setPicking(true)}>Change</button>}
      </div>
      <h1 className="hb-title hb-title--sm">Lobby</h1>
      {picking && (
        <DeckPicker catalog={catalog} progress={progress} title="Change what you play" action="Use this deck"
          start={{ step: s.step, source: s.source, deck: s.deck.id }} onPick={changeDeck} onClose={() => setPicking(false)} />
      )}

      <div className="hb-code-card">
        <span className="hb-code-label">Lobby code</span>
        <span className="hb-code">{s.code}</span>
        {isHost && <button className="hb-btn hb-btn--ghost" onClick={copy}>Copy invite link</button>}
        {msg && <span className="hb-hint">{msg}</span>}
      </div>

      <div className="hb-players">
        <div className="hb-player hb-player--host">
          <Avatar name={s.hostName} host />
          <div className="hb-player-txt"><span className="hb-role">{many ? '⚖️ Arbiter' : '🎤 Asker'}</span><span className="hb-pname">{s.hostName}</span></div>
        </div>
        {s.players.map((p, k) => (
          <div key={p.pid} className={`hb-player${p.pid === s.me ? ' is-me' : ''}`} style={{ '--d': `${k * 60}ms` }}>
            <Avatar name={p.name} />
            <div className="hb-player-txt">
              <span className="hb-role">{many ? '🔔 Buzzer' : '🙋 Answerer'}{p.pid === s.me ? ' · you' : ''}</span>
              <span className="hb-pname">{p.name}{!p.signedIn && <small className="hb-pnote"> not signed in</small>}</span>
            </div>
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
              <button key={n} className={s.settings.count === n ? 'is-on' : ''} disabled={!isHost} onClick={() => set({ count: n })}>{n || `All ${Math.max(0, (s.settings.pool === 'review' ? s.answerer?.review || 0 : s.deck.count) - (s.settings.skipToday && s.settings.pool !== 'review' ? s.doneToday || 0 : 0))}`}</button>
            ))}
          </div>
        </div>
        <div className="hb-setting">
          <span>
            Skip cards done today
            {s.doneToday > 0 && <small className="hb-setting-note"> {s.doneToday} done today{many ? ' by these players or this lobby' : ''}</small>}
          </span>
          <div className="hb-seg">
            <button className={s.settings.skipToday ? 'is-on' : ''} disabled={!isHost} onClick={() => { writeSkip(true); set({ skipToday: true }); }}>Skip</button>
            <button className={!s.settings.skipToday ? 'is-on' : ''} disabled={!isHost} onClick={() => { writeSkip(false); set({ skipToday: false }); }}>Include</button>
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

/**
 * The game's progress: which card this is, a track with one mark per card
 * (green Got it, amber Close, red Missed, grey not answered, the current card
 * outlined), and the counts spelled out under it.
 */
function Progress({ s }) {
  const marks = s.marks || [];
  const n = (g) => marks.filter(m => m === g).length;
  const left = Math.max(0, s.total - marks.length);
  const many = s.total > 40; // too many cards for one mark each: a stacked bar instead
  const pc = (k) => `${(k / Math.max(1, s.total)) * 100}%`;
  return (
    <div className="hb-progress">
      <div className="hb-progress-head">
        <span className="hb-progress-n">Card <b>{Math.min(s.index + 1, s.total)}</b> of {s.total}</span>
        <span className="hb-score">{s.score} pts</span>
      </div>
      {many ? (
        <div className="hb-track hb-track--bar" aria-hidden="true">
          <i className="m-right" style={{ width: pc(n('right')) }} />
          <i className="m-close" style={{ width: pc(n('close')) }} />
          <i className="m-miss" style={{ width: pc(n('miss')) }} />
          <i className="m-skip" style={{ width: pc(n(null)) }} />
        </div>
      ) : (
        <ol className="hb-track" aria-hidden="true">
          {Array.from({ length: s.total }, (_, k) => (
            <li key={k} className={k < marks.length ? `m-${marks[k] || 'skip'}` : k === s.index ? 'is-now' : ''} />
          ))}
        </ol>
      )}
      <div className="hb-progress-legend">
        <span className="r">✓ {n('right')} got it</span>
        <span className="c">~ {n('close')} close</span>
        <span className="m">✗ {n('miss')} missed</span>
        {n(null) > 0 && <span className="s">– {n(null)} not answered</span>}
        <span className="l">{left} to go</span>
      </div>
    </div>
  );
}

function Timer({ s }) {
  const left = useCountdown(s.askedAt, s.settings.timer);
  const whole = left == null ? null : Math.ceil(left);
  const last = useRef({ at: 0, whole: null });
  // Ticks for the last three seconds, then a "time" buzz: once per countdown.
  // Not while someone has buzzed in (the clock no longer matters then).
  useEffect(() => {
    if (whole == null) return;
    const l = last.current;
    if (l.at !== s.askedAt) { last.current = { at: s.askedAt, whole }; return; }
    if (whole === l.whole) return;
    l.whole = whole;
    if (s.buzz) return;
    if (whole > 0 && whole <= 3) hybSfx.tick(whole);
    else if (whole === 0) hybSfx.timeUp();
  }, [whole, s.askedAt, s.buzz]);
  if (left == null) return null;
  const frac = left / s.settings.timer;
  return (
    <div className={`hb-timer${left === 0 ? ' is-out' : whole <= 3 ? ' is-low' : ''}`} aria-label={`${whole} seconds left`}>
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
      if (e.repeat || typing(e.target)) return;
      const g = Object.keys(GRADE).find(k => GRADE[k].key === e.key);
      if (g) socket.emit('hyb:rate', { grade: g, index: idx.current });
      else if (e.key === 'h' || e.key === 'H') socket.emit('hyb:hint', { index: idx.current });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="hb hb-play">
      <div className="hb-top">
        <Progress s={s} />
        <Timer s={s} />
        <FlagButton s={s} cardId={s.current.id} />
      </div>
      <p className="hb-eyebrow">{s.current.kind ? `${s.current.kind} · ` : ''}{s.current.topic} · asking {s.guestName}</p>
      <QuestionCard s={s} />
      <Figures images={s.current.images} k={s.index} />
      <div className="hb-answer">
        <span className="hb-answer-label">Answer</span>
        <p>{s.current.a}</p>
        {s.current.why && <p className="hb-why">{s.current.why}</p>}
      </div>
      <HintBox s={s} host />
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
        <FlagButton s={s} cardId={s.current.id} />
      </div>
      {s.current.q ? (
        <>
          <p className="hb-eyebrow">{s.current.kind ? `${s.current.kind} · ` : ''}{s.current.topic}</p>
          <QuestionCard s={s} big />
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
      <HintBox s={s} />
      {s.last && <LastCard s={s} label={s.last.grade ? `${GRADE[s.last.grade].icon} ${GRADE[s.last.grade].label}` : 'Skipped'} />}
    </div>
  );
}

/** The card just played (for answerers), with a flag for it. */
function LastCard({ s, label }) {
  return (
    <div className={`hb-last hb-last--${s.last.grade || 'skip'}`} key={`last-${s.rated}`}>
      <div className="hb-last-head">
        <span className="hb-last-grade">{label}</span>
        <FlagButton s={s} cardId={s.last.id} small />
      </div>
      <span className="hb-last-q">{s.last.q}</span>
      <span className="hb-last-a">{s.last.a}</span>
    </div>
  );
}

/** The question, dealt like a card (flips in on every new card). */
function QuestionCard({ s, big = false }) {
  return (
    <div className="hb-qcard" key={s.index}>
      <span className="hb-qcard-n" aria-hidden="true">#{s.index + 1}</span>
      <h1 className={`hb-q${big ? ' hb-q--big' : ''}`}>{s.current.q}</h1>
      {s.current.ask && <p className="hb-ask"><span aria-hidden="true">❓</span> {s.current.ask}</p>}
    </div>
  );
}

/**
 * Extra hints. The host gets the button (and H) and sees the hint first; the
 * answerers see each hint once revealed.
 */
function HintBox({ s, host = false }) {
  const hints = s.hints || [];
  const shown = host ? hints.slice(0, s.hintShown || 0) : hints;
  if (host && !s.hintMax) return null;
  if (!host && !shown.length) return null;
  const more = (s.hintShown || 0) < (s.hintMax || 0);
  return (
    <div className={`hb-hints${host ? ' hb-hints--host' : ''}`}>
      {host && (
        <div className="hb-hints-bar">
          <button type="button" className="hb-hint-btn" disabled={!more} onClick={() => socket.emit('hyb:hint', { index: s.index })}>
            <span aria-hidden="true">💡</span>
            {!s.hintShown ? 'Extra hint' : more ? 'Another hint' : 'All hints shown'}
            <span className="hb-hint-pips" aria-label={`${s.hintShown} of ${s.hintMax} hints shown`}>
              {Array.from({ length: s.hintMax }, (_, i) => <i key={i} className={i < s.hintShown ? 'is-on' : ''} />)}
            </span>
            <kbd>H</kbd>
          </button>
          <span className="hb-hint">{s.hintShown ? 'Read it out: it is on the players’ screens too.' : 'Stuck? Give them a nudge.'}</span>
        </div>
      )}
      {shown.map((h, i) => (
        <div key={`${s.index}-${i}`} className={`hb-hintcard hb-hintcard--${h.kind}`}>
          <span className="hb-hintcard-label">💡 Hint {i + 1} · {h.label}</span>
          {h.kind === 'shape'
            ? <span className="hb-hintcard-shape">{h.text}</span>
            : <ul className="hb-hintcard-opts">{h.options.map(o => <li key={o}>{o}</li>)}</ul>}
        </div>
      ))}
    </div>
  );
}

const FLAG_REASONS = [
  ['wrong_answer', 'Answer is wrong'],
  ['more_answers', 'Another answer should count'],
  ['unclear', 'Question is unclear'],
  ['typo', 'Typo or formatting'],
  ['other', 'Something else'],
];

/** 🚩 Report a problem with a card. Saved for the admins to check afterwards. */
function FlagButton({ s, cardId, small = false }) {
  const [open, setOpen] = useState(false);
  if (!cardId) return null;
  const done = (s.flagged || []).includes(cardId);
  return (
    <>
      <button type="button" className={`hb-flag${small ? ' hb-flag--sm' : ''}${done ? ' is-done' : ''}`} onClick={() => setOpen(true)}
        title={done ? 'You flagged this card (tap to change)' : 'Report a problem with this card'} aria-label={done ? 'Flagged: change the report' : 'Flag this card'}>
        <span aria-hidden="true">🚩</span>{!small && <span className="hb-flag-t">{done ? 'Flagged' : 'Flag'}</span>}
      </button>
      {open && <FlagSheet cardId={cardId} onClose={() => setOpen(false)} />}
    </>
  );
}

function FlagSheet({ cardId, onClose }) {
  const [reason, setReason] = useState('wrong_answer');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); onClose(); } };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [onClose]);
  const send = async () => {
    setBusy(true);
    const r = await emitAck('hyb:flag', { cardId, reason, note });
    setBusy(false);
    if (!r.ok) return setErr(r.error || 'Could not send the flag.');
    hybSfx.flag();
    onClose();
  };
  return (
    <div className="hb-sheet-wrap" onClick={onClose} onKeyDown={(e) => e.stopPropagation()}>
      <div className="hb-sheet" role="dialog" aria-label="Flag this card" onClick={(e) => e.stopPropagation()}>
        <h2 className="hb-sheet-title">🚩 What is wrong with this card?</h2>
        <p className="hb-hint">Card {cardId}. The team checks every flag after the game.</p>
        <div className="hb-reasons" role="radiogroup">
          {FLAG_REASONS.map(([id, label]) => (
            <button key={id} type="button" role="radio" aria-checked={reason === id} className={reason === id ? 'is-on' : ''} onClick={() => setReason(id)}>{label}</button>
          ))}
        </div>
        <textarea value={note} maxLength={400} rows={3} onChange={(e) => setNote(e.target.value)}
          placeholder={reason === 'more_answers' ? 'Which answer should also count?' : 'Anything that helps us fix it (optional)'} />
        {err && <p className="hb-error">{err}</p>}
        <div className="hb-sheet-go">
          <button type="button" className="hb-btn" onClick={onClose}>Cancel</button>
          <button type="button" className="hb-btn hb-btn--primary" disabled={busy} onClick={send}>{busy ? 'Sending…' : 'Send flag'}</button>
        </div>
      </div>
    </div>
  );
}

function Results({ s, onLeave }) {
  const isHost = s.role === 'host';
  const total = s.results.length;
  const pct = total ? Math.round((s.score / total) * 100) : 0;
  const counts = s.results.reduce((c, r) => ({ ...c, [r.grade]: (c[r.grade] || 0) + 1 }), {});
  const shown = useCountUp(pct);
  const rank = pct >= 90 ? ['🏆', 'Legendary'] : pct >= 75 ? ['🥇', 'On fire'] : pct >= 50 ? ['⭐', 'Solid run'] : ['💪', 'Keep going'];
  const redo = useRedo(s);
  return (
    <div className="hb hb-results">
      <p className="hb-eyebrow">{s.deck.icon} {s.deck.name} · {s.guestName || 'Your friend'} answered</p>
      <div className="hb-ring" style={{ '--p': shown }} aria-hidden="true">
        <span className="hb-ring-emoji">{rank[0]}</span>
      </div>
      <h1 className="hb-title hb-title--sm">{shown}%</h1>
      <p className="hb-rank">{rank[1]}</p>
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
      {redo.bar}
      <ol className="hb-list">
        {s.results.map((r, k) => (
          <li key={k} className={`hb-li hb-li--${r.grade || 'skip'}`} style={{ '--d': `${Math.min(k, 20) * 40}ms` }}>
            {redo.box(r)}
            <span className="hb-li-grade" aria-label={r.grade ? GRADE[r.grade].label : 'Not rated'}>{r.grade ? GRADE[r.grade].icon : '–'}</span>
            <div className="hb-li-body">
              <p className="hb-li-q">{r.q}</p><p className="hb-li-a">{r.a}</p>
              {r.hinted && <p className="hb-li-who">💡 hinted</p>}
            </div>
            <FlagButton s={s} cardId={r.id} small />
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

/**
 * Results, host only: choose cards from this game to play again with the same
 * players. Close cards are picked to start with; quick buttons pick Close, or
 * Close + Missed, and each card in the list has its own tick box.
 */
function useRedo(s) {
  const isHost = s.role === 'host';
  const ids = (g) => s.results.filter(r => g.includes(r.grade)).map(r => r.id);
  const [pick, setPick] = useState(() => new Set(ids(['close'])));
  const [msg, setMsg] = useState('');
  const toggle = (id) => setPick(prev => { const n = new Set(prev); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  const go = async () => {
    const r = await emitAck('hyb:redo', { ids: [...pick] });
    if (!r.ok) setMsg(r.error || 'Could not start.');
  };
  const bar = !isHost ? null : (
    <section className="hb-redo">
      <h2 className="hb-h2">Redo cards with {s.players.length > 1 ? 'your friends' : s.guestName || 'your partner'}</h2>
      <p className="hb-hint">Tick the cards to play again, or pick a group:</p>
      <div className="hb-seg hb-redo-quick">
        <button className={pick.size && ids(['close']).every(i => pick.has(i)) && pick.size === ids(['close']).length ? 'is-on' : ''} disabled={!ids(['close']).length} onClick={() => setPick(new Set(ids(['close'])))}>~ Close ({ids(['close']).length})</button>
        <button disabled={!ids(['close', 'miss']).length} onClick={() => setPick(new Set(ids(['close', 'miss'])))}>~ Close + ✗ Missed ({ids(['close', 'miss']).length})</button>
        <button disabled={!pick.size} onClick={() => setPick(new Set())}>Clear</button>
      </div>
      <button className="hb-btn hb-btn--primary" disabled={!pick.size || !s.players.length} onClick={go}>
        {pick.size ? `Redo ${pick.size} card${pick.size === 1 ? '' : 's'} ↻` : 'Tick cards to redo'}
      </button>
      {msg && <p className="hb-error" role="alert">{msg}</p>}
    </section>
  );
  const box = (r) => (!isHost ? null : (
    <label className="hb-li-pick" title="Redo this card">
      <input type="checkbox" checked={pick.has(r.id)} onChange={() => toggle(r.id)} aria-label={`Redo: ${r.q}`} />
    </label>
  ));
  return { bar, box };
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
          <span className="hb-board-rank">{k === 0 && p.score > 0 ? '👑' : k + 1}</span>
          <span className="hb-board-name">{p.name}{p.pid === s.me ? ' (you)' : ''}</span>
          <span className="hb-board-score" key={p.score}>{p.score}</span>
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
      if (e.repeat || typing(e.target)) return;
      const cur = live.current;
      const g = Object.keys(GRADE).find(k => GRADE[k].key === e.key);
      if (g && cur.buzz) socket.emit('hyb:rate', { grade: g, index: cur.index, pid: cur.buzz.pid });
      else if (e.key === 'n' || e.key === 'N') socket.emit('hyb:next', { index: cur.index });
      else if ((e.key === 'b' || e.key === 'B') && (cur.buzz || cur.out.length)) socket.emit('hyb:rebuzz', { index: cur.index });
      else if (e.key === 'h' || e.key === 'H') socket.emit('hyb:hint', { index: cur.index });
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
          <span className="hb-score">⚖️ Arbiter</span>
        </div>
        <Timer s={s} />
        <FlagButton s={s} cardId={s.current.id} />
      </div>
      <Board s={s} compact />
      <p className="hb-eyebrow">{s.current.kind ? `${s.current.kind} · ` : ''}{s.current.topic}</p>
      <QuestionCard s={s} />
      <Figures images={s.current.images} k={s.index} />
      <div className="hb-answer">
        <span className="hb-answer-label">Answer</span>
        <p>{s.current.a}</p>
        {s.current.why && <p className="hb-why">{s.current.why}</p>}
      </div>
      <HintBox s={s} host />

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
        <button className="hb-link" disabled={!s.buzz && !s.out.length} title="Drop the current buzz and let everyone buzz again" onClick={() => socket.emit('hyb:rebuzz', { index: s.index })}>Buzz again <kbd>B</kbd></button>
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
      if (e.repeat || typing(e.target) || e.target.closest?.('.hb-sheet')) return;
      if (e.code === 'Space' || e.key === 'Enter') { e.preventDefault(); buzz(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  const [flash, setFlash] = useState(false);
  const seenReopen = useRef(s.reopened);
  useEffect(() => {
    if (s.reopened === seenReopen.current) return undefined;
    seenReopen.current = s.reopened;
    setFlash(true);
    const t = setTimeout(() => setFlash(false), 1800);
    return () => clearTimeout(t);
  }, [s.reopened]);
  const status = flash && can ? 'Buzzers open again! Buzz if you know it.'
    : mine ? 'You buzzed first! Answer out loud.'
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
        <FlagButton s={s} cardId={s.current.id} />
      </div>
      <Board s={s} compact />
      {s.current.q ? (
        <>
          <p className="hb-eyebrow">{s.current.kind ? `${s.current.kind} · ` : ''}{s.current.topic}</p>
          <QuestionCard s={s} />
          <Figures images={s.current.images} k={s.index} />
        </>
      ) : <p className="hb-say" key={s.index}>Listen to {s.hostName}…</p>}

      <button
        type="button"
        className={`hb-buzzer${can ? ' is-live' : ''}${mine ? ' is-mine' : ''}${s.buzz && !mine ? ' is-taken' : ''}${out ? ' is-out' : ''}`}
        onClick={buzz}
        disabled={!can}
        aria-label="Buzz in"
      >
        <span className="hb-buzzer-cap">{mine ? '🔔' : out ? '✗' : s.buzz ? '🔒' : 'BUZZ'}</span>
      </button>
      <p className="hb-say" role="status">{status}</p>
      {can && <p className="hb-say hb-say--sub">Tap the button or press Space</p>}
      {/* Under the buzzer, so on a phone a hint never pushes BUZZ off screen. */}
      <HintBox s={s} />

      {s.last && <LastCard s={s} label={s.last.attempts.length ? s.last.attempts.map(a => `${GRADE[a.grade].icon} ${a.name}`).join(' · ') : 'Skipped'} />}
    </div>
  );
}

/** Buzzer mode results: the podium, then every card and who answered it. */
function BuzzResults({ s, onLeave }) {
  const isHost = s.role === 'host';
  const top = s.board[0];
  const tie = s.board.length > 1 && s.board[1].score === top?.score;
  const me = s.board.find(p => p.pid === s.me);
  const redo = useRedo(s);
  return (
    <div className="hb hb-results">
      <p className="hb-eyebrow">{s.deck.icon} {s.deck.name} · buzzer race · {s.results.length} cards</p>
      <h1 className="hb-title hb-title--sm">{!top ? 'No answers' : tie ? 'A tie!' : `${top.name} wins`}</h1>
      {me && <p className="hb-tag">You scored {pointsLabel(me.score)}: {me.right} ✓ · {me.close} ~ · {me.miss} ✗</p>}
      <Podium board={s.board} me={s.me} />
      <Board s={s} />
      {!isHost && me && (
        <p className="hb-saved-note">{s.players.find(p => p.pid === s.me)?.signedIn
          ? '✓ The arbiter’s ratings of your answers are saved to your HY Blitz progress.'
          : 'Sign in next time to keep these ratings as your progress.'}</p>
      )}
      {redo.bar}
      <ol className="hb-list">
        {s.results.map((r, k) => (
          <li key={k} className={`hb-li hb-li--${r.attempts.length ? r.attempts[r.attempts.length - 1].grade : 'skip'}`} style={{ '--d': `${Math.min(k, 20) * 40}ms` }}>
            {redo.box(r)}
            <span className="hb-li-grade">{r.attempts.some(a => a.grade === 'right') ? '✓' : r.attempts.length ? '✗' : '–'}</span>
            <div className="hb-li-body">
              <p className="hb-li-q">{r.q}</p>
              <p className="hb-li-a">{r.a}</p>
              <p className="hb-li-who">{r.attempts.length ? r.attempts.map(a => `${GRADE[a.grade].icon} ${a.name}`).join(' · ') : 'Nobody buzzed'}{r.hinted ? ' · 💡 hinted' : ''}</p>
            </div>
            <FlagButton s={s} cardId={r.id} small />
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

/** Buzzer results: the top three on a podium (2nd · 1st · 3rd). */
function Podium({ board, me }) {
  const top = board.slice(0, 3);
  if (top.length < 2) return null;
  const order = [top[1], top[0], top[2]].filter(Boolean);
  const medal = (p) => ['🥇', '🥈', '🥉'][top.indexOf(p)];
  return (
    <div className="hb-podium" aria-hidden="true">
      {order.map(p => {
        const place = top.indexOf(p) + 1;
        return (
          <div key={p.pid} className={`hb-pod hb-pod--${place}${p.pid === me ? ' is-me' : ''}`}>
            <Avatar name={p.name} />
            <span className="hb-pod-name">{p.name}</span>
            <span className="hb-pod-score">{pointsLabel(p.score)}</span>
            <div className="hb-pod-block"><span>{medal(p)}</span></div>
          </div>
        );
      })}
    </div>
  );
}

/** A coloured initial, the same colour for the same name everywhere. */
function Avatar({ name = '?', host = false }) {
  let h = 0;
  for (const ch of String(name)) h = (h * 31 + ch.charCodeAt(0)) % 360;
  return (
    <span className={`hb-avatar${host ? ' hb-avatar--host' : ''}`} style={{ '--h': h }} aria-hidden="true">
      {host ? '⚖️' : String(name).trim().charAt(0).toUpperCase() || '?'}
    </span>
  );
}

/** Counts up from 0 to n (for the results' big number). */
function useCountUp(n, ms = 900) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) { setV(n); return undefined; }
    let raf = 0;
    const t0 = performance.now();
    const step = (t) => {
      const f = Math.min(1, (t - t0) / ms);
      setV(Math.round(n * (1 - (1 - f) ** 3)));
      if (f < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [n, ms]);
  return v;
}

/** The animated night-sky behind every screen: drifting glows and a neon floor. Decoration only. */
// Drifting high-yield icons behind every screen: [emoji, left, seconds, delay, size].
const FLOATERS = [
  ['🫀', '6%', '19s', '-2s', 1.1], ['🧠', '18%', '24s', '-11s', 0.9], ['💊', '31%', '21s', '-6s', 0.8],
  ['🦠', '47%', '26s', '-15s', 1], ['🧬', '62%', '22s', '-4s', 0.9], ['🫁', '76%', '25s', '-13s', 1.1],
  ['🦋', '88%', '20s', '-8s', 0.8], ['⚡', '95%', '23s', '-18s', 0.9],
];

function Backdrop() {
  return (
    <div className="hb-bg" aria-hidden="true">
      <span className="hb-bg-glow hb-bg-glow--a" />
      <span className="hb-bg-glow hb-bg-glow--b" />
      <span className="hb-bg-stars" />
      <span className="hb-bg-floor" />
      {FLOATERS.map((f, i) => (
        <span key={i} className="hb-bg-float" style={{ '--x': f[1], '--dur': f[2], '--del': f[3], '--s': f[4] }}>{f[0]}</span>
      ))}
    </div>
  );
}

const GRADE_FX = {
  right: { icon: '✓', label: 'GOT IT!' },
  close: { icon: '~', label: 'SO CLOSE' },
  miss: { icon: '✗', label: 'MISSED' },
};
const POINTS = { right: 1, close: 0.5, miss: 0 };

/**
 * Sounds and overlays, driven by the difference between the previous state
 * and this one: a join, the start, a new card, a buzz, a rating (stamp,
 * +points, streak, confetti), a hint, the end.
 */
function FxLayer({ s }) {
  const prev = useRef(null);
  const streak = useRef(0);
  const [fx, setFx] = useState(null);
  const timers = useRef([]);
  const later = (fn, ms) => { timers.current.push(setTimeout(fn, ms)); };
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  useEffect(() => {
    const p = prev.current;
    prev.current = s;
    if (!p || p.code !== s.code) return;
    const show = (x) => { const id = Date.now() + Math.random(); setFx({ ...x, id }); later(() => setFx(f => (f?.id === id ? null : f)), x.ms || 1300); };

    if (s.phase === 'lobby') {
      if (s.players.length > p.players.length) hybSfx.join();
      return;
    }
    if (s.phase === 'play' && p.phase !== 'play') { streak.current = 0; hybSfx.start(); show({ kind: 'go', ms: 1100 }); return; }
    if (s.phase === 'done' && p.phase === 'play') {
      let won = true;
      if (s.role === 'guest') {
        if (s.mode === 'buzzer') won = s.board[0]?.pid === s.me && s.board[0]?.score > 0;
        else won = s.results.length > 0 && s.score / s.results.length >= 0.6;
      }
      later(() => hybSfx.finish(won), 250);
      if (won) show({ kind: 'win', ms: 2600 });
      return;
    }
    if (s.phase !== 'play' || p.phase !== 'play') return;

    // A new rating: whose tally went up, and with which grade.
    const tally = (b) => b.right + b.close + b.miss;
    const rated = s.board.find(b => { const o = p.board.find(x => x.pid === b.pid); return tally(b) > (o ? tally(o) : 0); });
    if (rated) {
      const o = p.board.find(x => x.pid === rated.pid) || { right: 0, close: 0 };
      const grade = rated.right > o.right ? 'right' : rated.close > o.close ? 'close' : 'miss';
      const mine = s.role === 'guest' && rated.pid === s.me;
      if (mine) streak.current = grade === 'right' ? streak.current + 1 : 0;
      hybSfx[grade](mine ? streak.current : 1);
      show({ kind: 'grade', grade, who: mine ? null : rated.name, plus: mine ? POINTS[grade] : 0, streak: mine ? streak.current : 0, confetti: grade === 'right' && (mine || s.role === 'host') });
    }
    if (s.index !== p.index) {
      if (!rated) hybSfx.skip();
      later(() => hybSfx.card(), rated ? 450 : 120);
    }
    if (s.mode === 'buzzer' && s.buzz && !p.buzz) {
      if (s.role === 'host') hybSfx.buzzIn();
      else if (s.buzz.pid === s.me) { hybSfx.buzzMine(); show({ kind: 'buzz', ms: 900 }); } else hybSfx.lockout();
    }
    if (s.index === p.index && (s.hintShown || 0) > (p.hintShown || 0)) hybSfx.hint();
  }, [s]);

  if (!fx) return null;
  return (
    <div className="hb-fx" key={fx.id} aria-hidden="true">
      {fx.kind === 'go' && <div className="hb-stamp hb-stamp--go"><span className="hb-stamp-label">GO!</span></div>}
      {fx.kind === 'buzz' && <div className="hb-stamp hb-stamp--buzz"><span className="hb-stamp-icon">🔔</span><span className="hb-stamp-label">YOU’RE IN!</span></div>}
      {fx.kind === 'grade' && (
        <div className={`hb-stamp hb-stamp--${fx.grade}`}>
          <span className="hb-stamp-icon">{GRADE_FX[fx.grade].icon}</span>
          <span className="hb-stamp-label">{fx.who ? `${fx.who} · ${GRADE_FX[fx.grade].label}` : GRADE_FX[fx.grade].label}</span>
          {fx.plus > 0 && <span className="hb-stamp-plus">+{fx.plus}</span>}
          {fx.streak >= 2 && <span className="hb-stamp-streak">🔥 {fx.streak} in a row</span>}
        </div>
      )}
      {fx.kind === 'win' && <div className="hb-stamp hb-stamp--win"><span className="hb-stamp-icon">🏆</span><span className="hb-stamp-label">VICTORY</span></div>}
      {(fx.confetti || fx.kind === 'win') && <Confetti n={fx.kind === 'win' ? 70 : 34} />}
    </div>
  );
}

const CONFETTI_COLORS = ['#22d3ee', '#818cf8', '#fcd34d', '#34d399', '#f472b6', '#fb923c'];
function Confetti({ n }) {
  const bits = useMemo(() => Array.from({ length: n }, (_, i) => ({
    x: (Math.random() * 2 - 1) * 46, y: -(30 + Math.random() * 45), r: Math.random() * 720 - 360,
    d: Math.random() * 120, c: CONFETTI_COLORS[i % CONFETTI_COLORS.length], w: 6 + Math.random() * 6,
  })), [n]);
  return (
    <div className="hb-confetti">
      {bits.map((b, i) => (
        <i key={i} style={{ '--x': `${b.x}vw`, '--y': `${b.y}vh`, '--r': `${b.r}deg`, '--c': b.c, '--w': `${b.w}px`, animationDelay: `${b.d}ms` }} />
      ))}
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
      <span className="hb-standing-line"><b className="r">✓ {a.right} mastered</b> · <b className="m">{a.review} to review</b> (close or missed) · {Math.max(0, a.total - a.seen)} not seen yet</span>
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
  live.sort((x, y) => (y.seen > 0) - (x.seen > 0)); // started decks first
  return (
    <section className="hb-panel">
      <h2 className="hb-h2">Your progress</h2>
      <p className="hb-hint">Each card counts the latest rating a friend gave your answer.</p>
      <div className="hb-legend" aria-label="Key">
        <span><i className="k-right" /> Mastered (got it)</span>
        <span><i className="k-close" /> Close</span>
        <span><i className="k-miss" /> Missed</span>
        <span><i className="k-new" /> Not seen yet</span>
      </div>
      <ul className="hb-prog">
        {live.map(d => {
          const pct = Math.round((d.right / Math.max(1, d.total)) * 100);
          const unseen = Math.max(0, d.total - d.seen);
          return (
            <li key={d.id} className={d.seen ? '' : 'is-new'}>
              <div className="hb-prog-head">
                <span className="hb-prog-name">{d.icon} {d.name} <small>{d.source}</small></span>
                <span className="hb-prog-pct">{d.seen ? <><b>{d.right}</b> of {d.total} mastered · {pct}%</> : 'Not started'}</span>
              </div>
              <Bar right={d.right} close={d.close} miss={d.miss} total={d.total} />
              {d.seen > 0 && (
                <div className="hb-prog-line">
                  <b className="r">✓ {d.right} mastered</b> · <b className="c">~ {d.close} close</b> · <b className="m">✗ {d.miss} missed</b> · {unseen} not seen yet
                  {d.close + d.miss > 0 && <span className="hb-prog-tip"> → {d.close + d.miss} in your review pile (“Got wrong” in the lobby)</span>}
                  {d.ratedBy?.length > 0 && <span className="hb-prog-by"> · rated by {d.ratedBy.join(', ')}</span>}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
