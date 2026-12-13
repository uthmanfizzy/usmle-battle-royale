import { isModeEnabled } from '../onlineModes';
import { useOnlineSettings } from '../useOnlineSettings';
import { useState, useEffect, useRef, Fragment } from 'react';
import { createPortal } from 'react-dom';
import { authFetch } from '../auth';
import './PlayPage.css';
import './PlayPageArena.css';
import { cachedImageMap, rememberImageMap } from '../utils/cachedImages';
import AnKingMode from './AnKingMode';
import MedJinxLobby from './MedJinxLobby';
import InviteFriendsModal from './InviteFriendsModal';
import MedJinxHome from './MedJinxHome';
import MedJinxScene from './MedJinxScene';
import ScanMasterLobby from './ScanMasterLobby';
import BuzzFunLobby from './BuzzFunLobby';
import ScanMasterHome from './ScanMasterHome';
import ClueLadderHome, { ClueLadderLobby } from './ClueLadderHome';
import SystemSprintHome from './SystemSprintHome';
import { SystemSprintLobby, sendSeen } from './SystemSprint';
import * as audio from '../audio';
import { GAME_MODES } from './play/modes';
import MatchSettings from './play/MatchSettings';
import LobbyCode from './play/LobbyCode';

export default function PlayPage({
  user, username, onModeSelect, onBack, error, onClearError,
  lobbyId, lobbyPlayers, isHost, lobbySubject, lobbyGameMode, openToQuickJoin,
  duelOptions, onDuelOptions,
  medjinxOptions, onMedjinxOptions,
  scanOptions, onScanOptions,
  clOptions, onClOptions,
  ssOptions, onSsOptions,
  onStartGame, onAddBot, onRemoveBot, onToggleQuickJoin, onLeaveLobby,
  initialMode
}) {
  // Default preserves the existing behavior exactly (Online passes no initialMode)
  const [selectedMode, setSelectedMode] = useState(initialMode || 'battle_royale');
  const [showInvite, setShowInvite] = useState(false);
  // Arrived through Choose Your Path's "dragged into the arena" transition:
  // land out of the same black it ended on. Read once, then cleared.
  // Cleared in an effect, not the initializer: StrictMode runs initializers
  // twice, and the second run would find the flag already gone.
  const [landing] = useState(() => {
    try { return sessionStorage.getItem('arenaWarp') === '1'; } catch { return false; }
  });
  useEffect(() => {
    try { sessionStorage.removeItem('arenaWarp'); } catch { /* private mode */ }
  }, []);
  // Party sizes are gone from the page, so every room is a solo entry. Kept as
  // a value rather than dropped so the lobby payload's shape is unchanged.
  const squadSize = 'solo';
  // Exam board + difficulty values: the visible picker UI is gone, but the
  // underlying defaults must still flow into lobby-creation calls exactly as
  // before (App currently destructures but doesn't consume them; kept so the
  // payload shape is unchanged and nothing silently breaks).
  const [selectedExam] = useState('usmle');
  const [selectedStep] = useState('step1');
  const [fillTeam] = useState(false);
  const { settings, failed, retry } = useOnlineSettings();
  const visibleModes = GAME_MODES.filter(m => settings && isModeEnabled(settings.game_modes_config, m.id));
  const canDeploy = visibleModes.some(m => m.id === selectedMode && !m.href);
  const [playBgImage, setPlayBgImage] = useState(() => cachedImageMap('play').play_page_background || '');
  const [lobbyCode, setLobbyCode] = useState('');
  // MedJinx has a front door of its own (MedJinxHome): clicking its card
  // opens that page instead of only selecting it. `jinxQuick` is a Quick
  // Play in flight — a room has been asked for and, once it exists, gets
  // two bots and starts without the host touching the lobby.
  const [jinxHome, setJinxHome] = useState(false);
  // The quick flags reset immediately. Leave the timer tied to the room.
  const autoStart = useRef(null);
  useEffect(() => () => clearTimeout(autoStart.current), [lobbyId, isHost, lobbyGameMode]);

  const [jinxQuick, setJinxQuick] = useState(false);
  const jinxGo = (action, extra = {}) => {
    if (onClearError) onClearError();
    setSelectedMode('medjinx');
    onModeSelect({ mode: 'medjinx', action, squadSize, fillTeam, exam: selectedExam, step: selectedStep, ...extra });
  };

  useEffect(() => {
    if (!jinxQuick) return undefined;
    if (error) { setJinxQuick(false); return undefined; }
    if (!lobbyId || !isHost || lobbyGameMode !== 'medjinx') return undefined;
    setJinxQuick(false);
    // Only fill the room if it is still just us: a Quick Play must never
    // start a room that somebody else has already walked into.
    if ((lobbyPlayers?.length || 1) > 1) return undefined;
    onAddBot('hard');
    onAddBot('easy');
    autoStart.current = setTimeout(onStartGame, 450);
    return undefined;
  }, [jinxQuick, error, lobbyId, isHost, lobbyGameMode]); // eslint-disable-line react-hooks/exhaustive-deps
  // Scan Master's front door, like MedJinx's. The systems and image count
  // chosen there are applied to the room once it exists (scanPending);
  // Quick Play then adds two bots and starts.
  const [scanHome, setScanHome] = useState(false);
  const [scanPending, setScanPending] = useState(null);
  const [scanQuick, setScanQuick] = useState(false);
  const scanGo = (action, opts, extra = {}) => {
    if (onClearError) onClearError();
    setSelectedMode('scan_master');
    if (action === 'create') setScanPending(opts || null);
    onModeSelect({ mode: 'scan_master', action, squadSize, fillTeam, exam: selectedExam, step: selectedStep, scanOptions: opts, ...extra });
  };
  useEffect(() => {
    if (error) { setScanQuick(false); setScanPending(null); return undefined; }
    if (!lobbyId || !isHost || lobbyGameMode !== 'scan_master') return undefined;
    if (scanPending) {
      onScanOptions?.(scanPending);
      setScanPending(null);
    }
    if (!scanQuick) return undefined;
    setScanQuick(false);
    if ((lobbyPlayers?.length || 1) > 1) return undefined;
    onAddBot('hard');
    onAddBot('easy');
    autoStart.current = setTimeout(onStartGame, 600);
    return undefined;
  }, [scanQuick, scanPending, error, lobbyId, isHost, lobbyGameMode]); // eslint-disable-line react-hooks/exhaustive-deps
  // Clue Ladder's front door. Create a room, join one by code, or Quick play:
  // join a random open Clue Ladder room ('find' → quick_join), or open a new
  // one if none is waiting. The ward and clock chosen on the front door are
  // applied once the player turns out to be the host of a room (clPending);
  // someone who joins another room plays by that room's settings. Playing
  // alone is just creating a room and pressing Start.
  const [clHome, setClHome] = useState(false);
  const [clPending, setClPending] = useState(null);
  const [clBusy, setClBusy] = useState(false);
  const clGo = (action, opts, extra = {}) => {
    if (onClearError) onClearError();
    setSelectedMode('clue_ladder');
    if (action === 'create' || action === 'find') setClPending(opts || null);
    setClBusy(true);
    onModeSelect({ mode: 'clue_ladder', action, squadSize, fillTeam, exam: selectedExam, step: selectedStep, ...extra });
  };
  useEffect(() => {
    if (error) { setClPending(null); setClBusy(false); return undefined; }
    if (!lobbyId || lobbyGameMode !== 'clue_ladder') return undefined;
    setClBusy(false);
    if (clPending && isHost) onClOptions?.(clPending);
    if (clPending) setClPending(null);
    return undefined;
  }, [clPending, error, lobbyId, isHost, lobbyGameMode]); // eslint-disable-line react-hooks/exhaustive-deps
  // System Sprint's front door works the same way: quick join is a random
  // open sprint room (or a new one), and the track / exam / length picked on
  // the page are applied once the player is the host (ssPending).
  const [ssHome, setSsHome] = useState(false);
  const [ssPending, setSsPending] = useState(null);
  const [ssBusy, setSsBusy] = useState(false);
  const ssGo = (action, opts, extra = {}) => {
    if (onClearError) onClearError();
    setSelectedMode('system_sprint');
    setSsPending(action === 'create' || action === 'find' ? opts || null : null);
    setSsBusy(true);
    onModeSelect({ mode: 'system_sprint', action, squadSize, fillTeam, exam: selectedExam, step: selectedStep, ...extra });
  };
  useEffect(() => {
    if (error) { setSsPending(null); setSsBusy(false); return undefined; }
    if (!lobbyId || lobbyGameMode !== 'system_sprint') return undefined;
    setSsBusy(false);
    // isHost can land a beat after the lobby itself, so keep the picks until
    // it does; someone who quick-joined another room just never uses them.
    if (ssPending && isHost) { onSsOptions?.(ssPending); setSsPending(null); }
    return undefined;
  }, [ssPending, error, lobbyId, isHost, lobbyGameMode]); // eslint-disable-line react-hooks/exhaustive-deps
  // Psychosis has its own darksynth track: on from its front door through
  // the lobby (App keeps it going into the match), back to the usual music
  // once the player leaves both.
  const inPsychosis = ssHome || (!!lobbyId && lobbyGameMode === 'system_sprint');
  useEffect(() => {
    if (inPsychosis) { audio.setPsychosisTheme(true); audio.startPsychosisMusic(); }
    else if (audio.isPsychosisTheme()) { audio.setPsychosisTheme(false); audio.stopPsychosisMusic(); audio.startBgMusic(); }
  }, [inPsychosis]);
  // The server leaves out questions this browser has seen, so it needs the
  // list as soon as the player is in a Psychosis room.
  useEffect(() => {
    if (lobbyId && lobbyGameMode === 'system_sprint') sendSeen(username);
  }, [lobbyId, lobbyGameMode, username]);
  const [joinError, setJoinError] = useState('');

  // The lobby overlay titles itself from the lobby's OWN mode, not whatever is
  // selected behind it: joining by code puts you in someone else's room.
  const lobbyModeData = GAME_MODES.find(m => m.id === (lobbyGameMode || selectedMode)) || null;

  // Keep Story Mode's separate AnKing entry intact.
  const firstLobby = visibleModes.find(m => !m.href)?.id;
  useEffect(() => {
    if (selectedMode !== 'anking' && !canDeploy && firstLobby) setSelectedMode(firstLobby);
  }, [selectedMode, canDeploy, firstLobby]);

  useEffect(() => {
    if (!settings) return;
    const background = settings.play_page_background || '';
    rememberImageMap('play', { play_page_background: background });
    setPlayBgImage(background);
  }, [settings]);

  function handleCreateLobby() {
    onModeSelect({
      mode: selectedMode,
      action: 'create',
      squadSize,
      fillTeam,
      exam: selectedExam,
      step: selectedStep,
    });
  }

  function handleFindMatch() {
    onModeSelect({
      mode: selectedMode,
      action: 'find',
      squadSize,
      fillTeam,
      exam: selectedExam,
      step: selectedStep,
    });
  }

  // Buzz Fun's playable systems, with how many cards each has.
  const [buzzSubjects, setBuzzSubjects] = useState(null);
  // Medworld Buzz Fun's systems (the cards made from Medworld questions).
  const [buzzMedworldSubjects, setBuzzMedworldSubjects] = useState(null);
  useEffect(() => {
    if (!lobbyId || lobbyGameMode !== 'buzz_fun' || buzzSubjects) return undefined;
    let cancelled = false;
    // If the server cannot say (an older server still deploying, a network
    // blip), fall back to the systems Buzz Fun ships with rather than
    // showing none — the first version cached an empty list here and the
    // lobby offered nothing but "Everything".
    const fallback = [
      { id: 'biochemistry', name: 'Biochemistry' },
      { id: 'immunology', name: 'Immunology' },
      { id: 'endocrinology', name: 'Endocrinology' },
    ];
    authFetch('/api/buzz-fun/subjects')
      .then(r => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then(d => {
        if (cancelled) return;
        const list = Array.isArray(d?.subjects) ? d.subjects : [];
        setBuzzSubjects(list.length ? list : fallback);
        setBuzzMedworldSubjects(Array.isArray(d?.banks?.medworld) ? d.banks.medworld : []);
      })
      .catch(() => { if (!cancelled) { setBuzzSubjects(fallback); setBuzzMedworldSubjects([]); } });
    return () => { cancelled = true; };
  }, [lobbyId, lobbyGameMode, buzzSubjects]);

  const isBuzz = lobbyGameMode === 'buzz_fun';
  const minPlayers = isBuzz || lobbyGameMode === 'clue_ladder' || lobbyGameMode === 'system_sprint' ? 1 : 2;
  const playerCount = lobbyPlayers?.length || 1;

  // ── PvP Arenas matchmaking overlay ──────────────────────────────────────
  // Purely a render branch over state PlayPage already receives: `lobbyId` and
  // `lobbyPlayers` are fed by the existing quick_join ack and lobby_update
  // socket events. Nothing new is emitted, and every name/avatar shown is a
  // real player from that list.
  const [mmSearching, setMmSearching] = useState(false);
  const mmPlayers = lobbyPlayers || [];
  const mmFound = mmSearching && mmPlayers.length >= 2;

  // A failed/timed-out quick join surfaces as the `error` prop; drop the
  // overlay so the message underneath is actually readable.
  useEffect(() => {
    if (error) setMmSearching(false);
  }, [error]);

  // A duel no longer starts itself when the second player arrives — the host
  // presses Start. So "found" is the end of the SEARCH, not the start of the
  // match: hold the found animation long enough to read, then hand over to
  // the lobby, where the settings and the Start button are. Without this the
  // overlay sat on "Entering the arena…" forever and the lobby underneath,
  // with the only button that can begin the duel, was unreachable.
  useEffect(() => {
    if (!mmFound) return undefined;
    const t = setTimeout(() => setMmSearching(false), 1400);
    return () => clearTimeout(t);
  }, [mmFound]);

  function handleQuickJoinClick() {
    if (selectedMode === 'pvp_duel') setMmSearching(true);
    handleFindMatch();
  }

  function handleCancelSearch() {
    setMmSearching(false);
    if (onLeaveLobby) onLeaveLobby();
  }

  function handleJoinLobby() {
    if (!lobbyCode.trim()) return;
    setJoinError('');
    if (onClearError) onClearError();
    onModeSelect({
      mode: selectedMode,
      action: 'join',
      lobbyCode: lobbyCode.trim(),
      exam: selectedExam,
      step: selectedStep,
    });
  }

  // App.css pins this wrapper to the viewport with `overflow: hidden`, which
  // clipped anything past the fold — the deploy row and the join-by-code
  // field, on a short window. Everything here scrolls now; the modifier
  // outranks that rule (see .play-page-wrapper--scroll in PlayPage.css).
  const wrapperClass = `play-page-wrapper play-page-wrapper--scroll${landing ? ' arena-landing' : ''}`;

  return (
    <div
      className={wrapperClass}
      style={{
        backgroundImage: playBgImage ? `url(${playBgImage})` : 'none',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* ── The arena: embers over a vignette, drawn in CSS so the page
             still weighs nothing. ─────────────────────────────────────── */}
      {landing && <div className="arena-land-fx" aria-hidden="true"><span /><span /></div>}
      <div className="arena-bg" aria-hidden="true">
        <span className="arena-glow" />
        <span className="arena-floor" />
        {Array.from({ length: 14 }).map((_, i) => (
          <span key={i} className={`arena-ember arena-ember--${i % 7}`} />
        ))}
      </div>

      {/* Leave sits in the top-left corner, where the wordmark used to be.
          The wordmark was decoration on a page you arrive at from inside the
          app — the one control you always want here is the way out. */}
      <div className="arena-top">
        <button type="button" className="arena-exit" onClick={onBack}>← Leave</button>
        <div className="arena-player">
          <div className="arena-player-avatar">
            {user?.avatar_url
              ? <img src={user.avatar_url} alt={username} referrerPolicy="no-referrer" />
              : <span>{username?.[0]?.toUpperCase() || '?'}</span>}
            {user?.level != null && <span className="arena-player-lvl">{user.level}</span>}
          </div>
          <div className="arena-player-text">
            <span className="arena-player-name">{username || 'Challenger'}</span>
            {user?.level != null ? (
              <span className="arena-player-xp">
                <i style={{ width: `${Math.min(100, ((user.xp || 0) % 500) / 5)}%` }} />
                <small>{(user.xp || 0) % 500} / 500 XP</small>
              </span>
            ) : (
              <span className="arena-player-guest">Playing as a guest</span>
            )}
          </div>
        </div>
      </div>

      <div className="pp-col arena-col">
        <header className="arena-head">
          <span className="arena-kicker">Online</span>
          <h1 className="arena-title">Enter the Arena</h1>
          <div className="arena-rule" aria-hidden="true"><span /><i>⚔</i><span /></div>
          <p className="arena-sub">Pick your battlefield, then call the field together.</p>
        </header>

        {selectedMode === 'anking' ? (
          <div className="pp-anking">
            <AnKingMode
              user={user}
              config={{ limit: 20 }}
              onBack={() => setSelectedMode('battle_royale')}
              onComplete={() => setSelectedMode('battle_royale')}
            />
          </div>
        ) : (
          <>
            {/* ── The card wall ─────────────────────────────────────────
                   Each card says the whole of what its mode is — no sheet to
                   open, nothing hidden behind a second click. Clicking one
                   simply chooses that battlefield. Every card is built from
                   the same frame and type scale; what makes each its own is
                   its colour, its emblem and the art behind it (data-mode in
                   PlayPageArena.css). ─────────────────────────────────── */}
            {failed ? <p className="arena-sub" role="alert">Couldn’t load games. <button type="button" onClick={retry}>Try again</button></p>
              : !settings ? <p className="arena-sub" role="status">Loading games…</p>
              : !visibleModes.length && <p className="arena-sub">No games are open right now.</p>}
            <div className="arena-grid">
              {visibleModes.map((mode, i) => {
                const active = selectedMode === mode.id;
                return (
                  <button
                    type="button"
                    key={mode.id}
                    data-mode={mode.id}
                    className={`arena-card${active ? ' is-active' : ''}`}
                    style={{ '--ac': mode.accent || '214, 161, 63', '--d': `${0.06 * i}s` }}
                    onClick={() => {
                      if (mode.href) {
                        // Clinical Dungeon shows this name to the other players in its online rooms
                        window.location.href = mode.id === 'clinical_dungeon' && username
                          ? `${mode.href}&name=${encodeURIComponent(username)}`
                          : mode.href;
                        return;
                      }
                      setSelectedMode(mode.id);
                      if (mode.id === 'medjinx') setJinxHome(true);
                      if (mode.id === 'scan_master') setScanHome(true);
                      if (mode.id === 'clue_ladder') setClHome(true);
                      if (mode.id === 'system_sprint') setSsHome(true);
                    }}
                    aria-pressed={active}
                    title={mode.longDescription}
                  >
                    <span className="arena-card-art" aria-hidden="true" />
                    <span className="arena-card-sheen" aria-hidden="true" />
                    <span className="arena-card-rail" aria-hidden="true" />
                    <span className="arena-card-mark" aria-hidden="true">{mode.icon}</span>
                    <span className="arena-card-head">
                      <span className="arena-card-medal" aria-hidden="true">{mode.icon}</span>
                      <span className="arena-card-titles">
                        <span className="arena-card-name">{mode.name}</span>
                        <span className="arena-card-meta">{mode.meta}</span>
                      </span>
                    </span>
                    <span className="arena-card-tag">{mode.tagline || mode.shortDesc}</span>
                    <span className="arena-card-desc">{mode.longDescription}</span>
                    {mode.facts && (
                      <span className="arena-card-facts">
                        {mode.facts.map(f => <span className="arena-card-fact" key={f}>{f}</span>)}
                      </span>
                    )}
                    <span className="arena-card-foot">
                      {mode.href
                          ? (mode.enterLabel || 'Enter ›')
                          : active
                          ? <><span aria-hidden="true">✓</span> Selected — deploy below</>
                          : mode.id === 'medjinx' ? 'Enter MedJinx ›'
                            : mode.id === 'scan_master' ? 'Enter Scan Master ›'
                              : mode.id === 'clue_ladder' ? 'Enter Clue Ladder ›' : 'Choose this battlefield'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* ── Deploy ──────────────────────────────────────────────── */}
            {canDeploy && <div className="arena-deploy">
              <button type="button" className="arena-go" onClick={handleCreateLobby}>
                <span className="arena-go-icon" aria-hidden="true">⚔️</span>
                <span className="arena-go-text">
                  <strong>CREATE LOBBY</strong>
                  <small>Open a room and invite the field</small>
                </span>
                <span className="arena-go-chev" aria-hidden="true">›</span>
              </button>
              <button type="button" className="arena-quick" onClick={handleQuickJoinClick}>
                <span aria-hidden="true">🔍</span> QUICK JOIN
                <small>Drop into the first open room</small>
              </button>
              <div className="arena-code">
                <label className="arena-code-label" htmlFor="arena-code-input">Join by code</label>
                <div className="arena-code-row">
                  <input
                    id="arena-code-input"
                    className="arena-code-input"
                    placeholder="ABC123"
                    value={lobbyCode}
                    onChange={e => {
                      setLobbyCode(e.target.value.toUpperCase());
                      setJoinError('');
                      if (onClearError) onClearError();
                    }}
                    maxLength={8}
                    onKeyDown={e => e.key === 'Enter' && lobbyCode.trim() && handleJoinLobby()}
                  />
                  <button
                    type="button"
                    className="arena-code-btn"
                    onClick={handleJoinLobby}
                    disabled={!lobbyCode.trim()}
                  >JOIN →</button>
                </div>
                {joinError && <p className="join-lobby-error">{joinError}</p>}
              </div>
            </div>}

            {error && <p className="pp-error">{error}</p>}
          </>
        )}
      </div>

      {/* ── The MedJinx front door: over the card wall, under the lobby
             overlay, which opens on top of it. ── */}
      {/* Portalled onto the body. As a child of this wrapper it was caught by
          `.play-page-wrapper > * { position: relative }`, which in the built
          site loads after the MedJinx stylesheet and so won: the page was
          rendered with no height, and clicking the card appeared to do
          nothing. Outside the wrapper no rule of this page can reach it. */}
      {jinxHome && createPortal(
        <MedJinxHome
          user={user}
          username={username}
          error={lobbyId ? '' : error}
          busy={jinxQuick}
          onBack={() => { setJinxHome(false); if (onClearError) onClearError(); }}
          onCreate={() => jinxGo('create')}
          onFind={() => jinxGo('find')}
          onJoin={(code) => jinxGo('join', { lobbyCode: code })}
          onQuickPlay={() => { setJinxQuick(true); jinxGo('create'); }}
        />,
        document.body,
      )}

      {/* ── The Scan Master front door, portalled for the same reason. ── */}
      {/* ── The Clue Ladder front door, portalled like the others. ── */}
      {clHome && createPortal(
        <ClueLadderHome
          username={username}
          error={lobbyId ? '' : error}
          busy={clBusy}
          onBack={() => { setClHome(false); if (onClearError) onClearError(); }}
          onCreate={(opts) => clGo('create', opts)}
          onJoin={(code) => clGo('join', null, { lobbyCode: code })}
          onQuickPlay={(opts) => clGo('find', opts)}
        />,
        document.body,
      )}

      {/* ── The System Sprint front door. ── */}
      {ssHome && createPortal(
        <SystemSprintHome
          username={username}
          error={lobbyId ? '' : error}
          busy={ssBusy}
          onBack={() => { setSsHome(false); setSsBusy(false); if (onClearError) onClearError(); }}
          onCreate={(opts) => ssGo('create', opts)}
          onJoin={(code) => ssGo('join', null, { lobbyCode: code })}
          onQuickPlay={(opts) => ssGo('find', opts)}
        />,
        document.body,
      )}

      {scanHome && createPortal(
        <ScanMasterHome
          username={username}
          error={lobbyId ? '' : error}
          busy={scanQuick}
          onBack={() => { setScanHome(false); if (onClearError) onClearError(); }}
          onSolo={(opts) => { setScanHome(false); scanGo('solo', opts); }}
          onCreate={(opts) => scanGo('create', opts)}
          onJoin={(code) => scanGo('join', null, { lobbyCode: code })}
          onQuickPlay={(opts) => { setScanQuick(true); scanGo('create', opts); }}
        />,
        document.body,
      )}

      {/* Quick join shows the search until the rival arrives, then the lobby. */}
      {mmSearching && (
        <div className="pp-mm">
          {mmFound ? (
            <>
              <h2 className="pp-mm-title">MATCH FOUND</h2>
              <div className="pp-mm-found">
                {mmPlayers.slice(0, 2).map((p, i) => (
                  <Fragment key={p.id ?? i}>
                    {i > 0 && <span className="pp-mm-vs">VS</span>}
                    <div className="pp-mm-player">
                      {/* lobbyPayload carries no avatar_url, so only the local
                          player has a picture to show; everyone else falls back
                          to their real initial rather than a stock face. */}
                      <div className="pp-mm-avatar">
                        {p.username === username && user?.avatar_url
                          ? <img src={user.avatar_url} alt={p.username} referrerPolicy="no-referrer" />
                          : <span>{p.username?.[0]?.toUpperCase() || '?'}</span>}
                      </div>
                      <span className="pp-mm-name">{p.username}</span>
                    </div>
                  </Fragment>
                ))}
              </div>
              <p className="pp-mm-sub">Rival found — taking you to the lobby…</p>
            </>
          ) : (
            <>
              <div className="pp-mm-ring" />
              <h2 className="pp-mm-title">SEARCHING FOR MATCH…</h2>
              <p className="pp-mm-sub">Waiting for a rival healer to answer the call.</p>
              <button type="button" className="pp-mm-cancel" onClick={handleCancelSearch}>
                Cancel search
              </button>
            </>
          )}
        </div>
      )}

      {/* ── LOBBY OVERLAY — shows when a lobby is active ───────────────────── */}
      {/* When the MedJinx home page is up it sits on the body, outside this
          wrapper, so the lobby has to join it there to appear on top. */}
      {lobbyId && !mmSearching && ((node) => ((jinxHome || scanHome || clHome || ssHome) ? createPortal(node, document.body) : node))(
        <div className={`lobby-overlay${lobbyGameMode === 'medjinx' ? ' lobby-overlay--mjx' : ''}${lobbyGameMode === 'clue_ladder' ? ' lobby-overlay--cl' : ''}${lobbyGameMode === 'system_sprint' ? ' lobby-overlay--ss' : ''}`}>
          {lobbyGameMode === 'system_sprint' && (
            <div className="ss-lobby-bg" aria-hidden="true">
              <span className="ss-lobby-ring" /><span className="ss-lobby-ring" /><span className="ss-lobby-ring" /><span className="ss-lobby-ring" />
              <div className="ss-lobby-flare" />
              <div className="ss-lobby-vignette" />
            </div>
          )}
          {/* MedJinx's lobby is a room in the same pixel night ward as the
              game, so the match looks the same from setup to podium. */}
          {lobbyGameMode === 'medjinx' && (
            <div className="mjx-lobby-bg" aria-hidden="true">
              <MedJinxScene />
              <div className="mjx-shade" />
            </div>
          )}
          {/* A duel lobby carries a whole settings sheet as well as the code,
              the players and the start button. On a wide screen it gets two
              columns instead of one tall scroll; the modifier is what the
              layout in PlayPageArena.css keys off. */}
          <div className={`lobby-panel lobby-panel--duel${lobbyGameMode === 'buzz_fun' ? ' lobby-panel--buzz' : ''}`}>

            {/* Header */}
            <div className="lobby-panel-header">
              <div className="lobby-panel-title">
                <span>{lobbyModeData?.icon || '⚔️'}</span>
                <h2>{lobbyModeData?.name || 'LOBBY'}</h2>
              </div>
              <button className="lobby-close-btn" onClick={onLeaveLobby}>✕ Leave</button>
            </div>

            {/* Lobby Code */}
            <div className="lobby-code-section">
              <p className="lobby-code-label">LOBBY CODE — SHARE WITH FRIENDS</p>
              <LobbyCode key={lobbyId} code={lobbyId} />
              {user?.id && (
                <button type="button" className="gi-invite-trigger" onClick={() => setShowInvite(true)}>
                  👥 Invite Friends
                </button>
              )}
              {showInvite && <InviteFriendsModal lobbyPlayers={lobbyPlayers || []} onClose={() => setShowInvite(false)} />}
            </div>

            {/* Players */}
            <div className="lobby-players-section">
              <p className="lobby-players-count">
                {lobbyPlayers?.length || 1} / {['medjinx', 'scan_master', 'clue_ladder', 'system_sprint'].includes(lobbyGameMode) ? 20 : '∞'} players joined
              </p>
              <div className="lobby-players-list">
                {(lobbyPlayers || [{ username: username, isHost: true }]).map((player, i) => (
                  <div className="lobby-player-row" key={i}>
                    <span className="lobby-player-num">#{i + 1}</span>
                    <span className="lobby-player-name">{player.username}</span>
                    {player.isHost && <span className="lobby-host-badge">HOST</span>}
                    {player.isBot && <span className="lobby-bot-badge">BOT</span>}
                  </div>
                ))}
              </div>
            </div>

            {lobbyGameMode === 'medjinx' ? (
              <MedJinxLobby isHost={isHost} options={medjinxOptions} onChange={onMedjinxOptions} />
            ) : lobbyGameMode === 'scan_master' ? (
              <ScanMasterLobby isHost={isHost} options={scanOptions} onChange={onScanOptions} />
            ) : lobbyGameMode === 'clue_ladder' ? (
              <ClueLadderLobby isHost={isHost} options={clOptions} onChange={onClOptions} />
            ) : lobbyGameMode === 'system_sprint' ? (
              <SystemSprintLobby players={lobbyPlayers || []} isHost={isHost} options={ssOptions} onChange={onSsOptions} username={username} />
            ) : isBuzz ? (
              <BuzzFunLobby isHost={isHost} options={duelOptions} onChange={onDuelOptions} subjects={buzzSubjects} medworldSubjects={buzzMedworldSubjects} />
            ) : (
              <MatchSettings key={lobbyId} lobbyGameMode={lobbyGameMode} lobbyModeData={lobbyModeData}
                isHost={isHost} duelOptions={duelOptions} onDuelOptions={onDuelOptions} />
            )}

            {/* Actions */}
            <div className="lobby-actions-section">
              {isHost && (
                <button className="lobby-add-bot-btn" onClick={() => onAddBot('hard')}>
                  🤖 Add Bot
                </button>
              )}

              {isHost ? (
                <button
                  className={`lobby-start-btn ${playerCount < minPlayers ? 'lobby-start-btn--waiting' : 'lobby-start-btn--ready'}`}
                  onClick={onStartGame}
                  disabled={playerCount < minPlayers}
                >
                  {playerCount < minPlayers
                    ? '⏳ Waiting for players...'
                    : lobbyGameMode === 'clue_ladder' ? (playerCount === 1 ? 'Start solo shift →' : 'Start the shift →') : lobbyGameMode === 'system_sprint' ? (playerCount === 1 ? '⚡ Play solo' : '⚡ Start Psychosis') : isBuzz && playerCount === 1 ? '▶ Play solo' : '⚔️ Start Game!'}
                </button>
              ) : (
                <div className="lobby-waiting-msg">
                  <span>⏳ Waiting for host to start...</span>
                </div>
              )}

              {playerCount < minPlayers && (
                <p className="lobby-min-players">Need at least 2 players (or add a bot)</p>
              )}
              {isBuzz && playerCount === 1 && (
                <p className="lobby-min-players">Play solo now, or wait for friends and bots to join for a race.</p>
              )}
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
