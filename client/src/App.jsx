import { useState, useEffect, useCallback, useRef, lazy, Suspense } from 'react';
import socket from './socket';
import * as audio from './audio';
import { buzzToday, buzzYesterday, buzzSeenIds, buzzSeenYesterdayIds, markBuzzSeen, noteBuzzResult, buzzWrongList } from './buzzSeen';
import { watchMatch } from './matchWatch';
import { getToken, clearToken, fetchMe, getCachedUser, redirectToGoogle, getGuestName, setGuestName, clearGuestName } from './auth';
import { SERVER_URL } from './serverUrl';
import UsernameEntry from './components/UsernameEntry';
import ExamSelect from './components/ExamSelect';
import DifficultySelect from './components/DifficultySelect';
import LobbySelect from './components/LobbySelect';
import JoinLobbyInput from './components/JoinLobbyInput';
import SubjectSelect from './components/SubjectSelect';
import RouteErrorBoundary from './components/RouteErrorBoundary';
import LevelUpOverlay from './components/LevelUpOverlay';
import WelcomeOverlay from './components/WelcomeOverlay';

// Lazy load heavy components for better initial load performance
const Lobby = lazy(() => import('./components/Lobby'));
const GameRoom = lazy(() => import('./components/GameRoom'));
const SpeedRaceGame = lazy(() => import('./components/SpeedRaceGame'));
const TriviaGame = lazy(() => import('./components/TriviaGame'));
const Leaderboard = lazy(() => import('./components/Leaderboard'));
const PvpDuelResults = lazy(() => import('./components/PvpDuelResults'));
const BuzzFunResults = lazy(() => import('./components/BuzzFunResults'));
const SoloGame = lazy(() => import('./components/SoloGame'));
const TowerMode = lazy(() => import('./components/TowerMode'));
const BuzzFunGame = lazy(() => import('./components/BuzzFunGame'));
const PvpDuelGame = lazy(() => import('./components/PvpDuelGame'));
const MedathonGame = lazy(() => import('./components/MedathonGame'));
const MedJinxGame = lazy(() => import('./components/MedJinxGame'));
const ScanMasterGame = lazy(() => import('./components/ScanMasterGame'));
const ClueLadderGame = lazy(() => import('./components/ClueLadderGame'));
const SystemSprintGame = lazy(() => import('./components/SystemSprint'));
const LandingPage = lazy(() => import('./components/LandingPage'));
const TrainingGrounds = lazy(() => import('./components/TrainingGrounds'));
const PlayPage = lazy(() => import('./components/PlayPage'));
// Styles for the Training Grounds 'under development' screen, which can be
// reached by link before the (lazy) Choose Your Path page has ever loaded.
import './components/ChooseYourPath.css';
// Eagerly imported, unlike the game screens: it has to be on screen on the
// same tick the match starts, and a chunk fetched at that moment would mean a
// blank hole where the opening should be.
import MedathonIntro from './components/MedathonIntro';
import { JOIN_EVENT, inviteFriend } from './gameInvites';
const ModeSplit = lazy(() => import('./components/ModeSplit'));
const StoryMenu = lazy(() => import('./components/ModeSplit').then(m => ({ default: m.StoryMenu })));
const JourneyMode = lazy(() => import('./components/JourneyMode'));

// phases: 'loading' | 'entry' | 'exam_select' | 'difficulty_select' | 'mode_split' | 'story_menu' | 'play_page' |
//         'how_to_play' | 'lobby_select' | 'subject_select' | 'lobby_difficulty' | 'join_input' | 'lobby' | 'game' |
//         'game_over' | 'solo_subject' | 'solo_difficulty' | 'solo_game' | 'tower' | 'training_grounds' | 'journey'

// Training Grounds is closed while it is under development (see its phase render).
const TRAINING_GROUNDS_LOCKED = true;

export default function App() {
  const [phase,    setPhase]    = useState('loading');
  const [user,     setUser]     = useState(null);   // logged-in Google user
  const [username, setUsername] = useState('');
  const [lobbyId,  setLobbyId]  = useState('');
  const [subject,  setSubject]  = useState('all');
  const [isHost,   setIsHost]   = useState(false);
  const [players,  setPlayers]  = useState([]);
  const [error,    setError]    = useState('');
  const [muted,      setMuted]      = useState(false);
  const [difficulty, setDifficulty] = useState('easy');
  const [gameMode,   setGameMode]   = useState('battle_royale');
  // The socket handlers are registered once, so their closure never sees a
  // later gameMode. This mirror is what they read instead.
  const gameModeRef = useRef('battle_royale');
  useEffect(() => { gameModeRef.current = gameMode; }, [gameMode]);
  // Buzz Fun seat key ({ lobbyId, key }), sent privately at game_start, so a
  // dropped connection can take the seat back (server: buzz_rejoin).
  const buzzRejoinRef = useRef(null);
  // Which Buzz Fun lobby we last sent our seen-today cards to (see buzzSeen.js).
  const buzzSeenSentRef = useRef(null);
  // ── Rematch, as an invitation ───────────────────────────────────────────
  // rematchOffer: a rival has asked US, and is waiting on the answer.
  // rematchAsking: WE asked, and are waiting on theirs.
  // rematchNote: what came of it, when the answer was no.
  const [rematchOffer,  setRematchOffer]  = useState(null);
  const [rematchAsking, setRematchAsking] = useState(false);
  const [rematchNote,   setRematchNote]   = useState('');
  // Level-up celebration. Driven by a real before/after comparison at the one
  // refresh point that reliably follows an XP award (the game_over fetchMe);
  // levelRef mirrors the current level so the socket handler's stale closure
  // can still read it.
  const [levelUpTo, setLevelUpTo] = useState(null);
  // Non-null = play the welcome overlay for this guest name, then continue.
  const [guestWelcome, setGuestWelcome] = useState(null);
  const levelRef = useRef(null);
  const [soloSubject, setSoloSubject] = useState('all');
  const [soloKey,  setSoloKey]  = useState(0);
  const [trainingTopic, setTrainingTopic] = useState(null);
  // When returning to Training Grounds via game-over "Back to Topics", auto-open the
  // subject whose topic was just practiced (so we land on its topic list, not the grid).
  const [tgInitialSubject, setTgInitialSubject] = useState(null);
  // Where Training Grounds' "Back to Game Modes" returns to. It is reachable
  // from two different screens — the Choose Your Path split and the Play Page —
  // so a fixed destination is wrong for one of them. Back used to always go to
  // play_page, which dumped anyone who entered from Choose Your Path onto the
  // online page they had never asked for. Defaults to mode_split, which is also
  // the right home for the ?training=1 deep link.
  const [tgReturnPhase, setTgReturnPhase] = useState('mode_split');
  const [journeyContext,  setJourneyContext]  = useState(null); // { subject, levelKey, questionsUrl, levelLabel, isBonus? }
  const [journeyReentry,  setJourneyReentry]  = useState(null); // { pct, subject, levelKey?, questionsUrl?, levelLabel?, isBonus? }
  // Route picked on the Story Menu card ('full' | 'rapid'), or null for "use
  // whichever they last studied". Read once, when the Journey mounts.
  const [journeyTrack,    setJourneyTrack]    = useState(null);
  const [storyInitialSub, setStoryInitialSub] = useState(null);
  const [playInitialMode, setPlayInitialMode] = useState(null); // Story→AnKing passes 'anking'; Online leaves null

  const [raceProgress, setRaceProgress] = useState([]);
  // Medathon: the run's shape (stages, length, clock) arrives once at the
  // start; the standings arrive after every answer anyone gives.
  const [medathonSetup, setMedathonSetup] = useState(null);
  const [medathonProgress, setMedathonProgress] = useState([]);
  // The shoji opening, played by every racer at the moment the match starts —
  // which is the moment the leader presses the button. Mirrored in a ref so
  // the socket handlers, which are registered once, can see it.
  const [medathonIntro, setMedathonIntro] = useState(false);
  const medathonIntroRef = useRef(false);
  const endMedathonIntro = useCallback(() => {
    if (!medathonIntroRef.current) return;
    medathonIntroRef.current = false;
    setMedathonIntro(false);
    // The opening is one plucked string and nothing else; the theme starts
    // when the race does.
    audio.startMedathonMusic();
  }, []);
  const [openToQuickJoin, setOpenToQuickJoin] = useState(true);
  // The duel's own settings: where its questions come from and how it is won.
  // Mirrors the server defaults so the lobby renders something sensible before
  // the first lobby_update lands.
  // Source is left UNSET on purpose. A duel reads that as its own pool and
  // every other mode as its own questions; naming 'pvp_duel' here made a
  // fresh Medathon lobby claim it was playing the duel bank.
  const [duelOptions, setDuelOptions] = useState({
    winBy: 'hp', rounds: 10,
    // [] is every system; several is a mix. Powers are the (display-only)
    // ability dock; explanations are whether one is sent between rounds.
    subjects: [], chapterId: null, journeyTrack: 'full', powers: true, explanations: true,
  });
  // How many players have said they are done reading this round's
  // explanation, straight from the server. Cleared when the round changes so
  // a stale "1 of 2" never sits under the next question.
  const [duelSkipVotes, setDuelSkipVotes] = useState(null);
  // Buzz Fun solo pause: { paused, phase, remainingMs, at } from the server.
  const [buzzPause, setBuzzPause] = useState(null);
  // A topic section is about to start (Buzz Fun): shown until its first card.
  const [buzzSection, setBuzzSection] = useState(null);
  // The MedJinx lobby settings (rounds, clock, systems), as the server last
  // reported them. Null until a MedJinx lobby says otherwise.
  const [medjinxOptions, setMedjinxOptions] = useState(null);
  // Scan Master: the lobby's systems + image count, and a solo run's choices.
  const [scanOptions, setScanOptions] = useState(null);
  const [scanSolo, setScanSolo] = useState(null);
  // Clue Ladder: the lobby's case count + clock.
  const [clOptions, setClOptions] = useState(null);
  // System Sprint: the lobby's system, exam focus and length.
  const [ssOptions, setSsOptions] = useState(null);
  // What the match actually ran with — the server reports the pool it used,
  // which differs from the one asked for when that bank was too thin.
  const [duelRun, setDuelRun] = useState({ source: null, totalRounds: null });
  // Every round of the duel, kept so the results screen can show what the
  // questions were. Recorded by PvpDuelGame as each round resolves — it has
  // the question and the answer together in one render, which a socket
  // handler registered once does not.
  const [duelHistory, setDuelHistory] = useState([]);
  const [streaks, setStreaks] = useState({});
  const [suddenDeath, setSuddenDeath] = useState(false);
  const [showSuddenDeathScreen, setShowSuddenDeathScreen] = useState(false);

  const [triviaState,     setTriviaState]     = useState(null);
  const [triviaResult,    setTriviaResult]    = useState(null);
  const [triviaDiceValue, setTriviaDiceValue] = useState(null);

  // Power-ups
  const [myPowerups,        setMyPowerups]        = useState([]);
  const [usedPowerupThisQ,  setUsedPowerupThisQ]  = useState(false);
  const [isFrozen,          setIsFrozen]          = useState(false);
  const [hiddenOptions,     setHiddenOptions]     = useState([]);
  const [extraTimeBonus,    setExtraTimeBonus]    = useState(0);
  const [showPowerupIntro,  setShowPowerupIntro]  = useState(false);

  // In-game
  const [question,           setQuestion]           = useState(null);
  const [round,              setRound]              = useState(0);
  const [timeLimit,          setTimeLimit]          = useState(20);
  const [myAnswer,           setMyAnswer]           = useState(null);
  const [hasAnswered,        setHasAnswered]        = useState(false);
  const [answeredCount,      setAnsweredCount]      = useState(0);
  const [totalAlive,         setTotalAlive]         = useState(0);
  const [myLives,            setMyLives]            = useState(3);
  const [myScore,            setMyScore]            = useState(0);
  const [isAlive,            setIsAlive]            = useState(true);
  const [answerResult,       setAnswerResult]       = useState(null);
  const [roundResults,       setRoundResults]       = useState(null);
  const [showingRoundResult, setShowingRoundResult] = useState(false);
  const [gameResult,         setGameResult]         = useState(null);

  const [toast, setToast] = useState('');
  // A friend's lobby to join once we are signed in and on the play page
  // (from an invite's Join, the Friends page, or /?join=CODE).
  const [pendingJoin, setPendingJoin] = useState(null);
  // A friend to invite to the first lobby we create (/?invite=<id>, from the
  // Friends page's Invite when we were not in a lobby yet).
  const pendingInviteRef = useRef(null);

  const showToast = useCallback((msg, ms = 3000) => {
    setToast(msg);
    setTimeout(() => setToast(''), ms);
  }, []);

  // ── Auth init (runs once on mount) ────────────────────────────────────────

  useEffect(() => {
    const params    = new URLSearchParams(window.location.search);
    const authError = params.get('auth_error');
    // ?play=online skips the Story/Online split and lands on the Online wall
    // (the back button of HY Blitz, which lives on that wall).
    // ?join=CODE joins a friend's lobby; ?invite=<id> invites a friend to the
    // first lobby created. Both land on the Online play page.
    const joinCode  = (params.get('join') || '').toUpperCase().trim();
    const inviteId  = params.get('invite');
    if (joinCode) setPendingJoin(joinCode);
    if (inviteId) pendingInviteRef.current = { id: inviteId, username: params.get('inviteName') || 'your friend' };
    const toOnline  = params.get('play') === 'online' || Boolean(joinCode) || Boolean(inviteId);
    const autoPlay  = params.get('play') === '1' || toOnline;
    const autoTraining = params.get('training') === '1';
    // ?story=uw lands on the Medworld chooser inside Story Mode (the
    // back pill of MW Original).
    // ?story=fa does the same for First Aid Journey (the back link of its modes).
    // 'mw' is Medworld; 'uw' (its old name) still works for old links.
    const toMedworld = params.get('story') === 'mw' || params.get('story') === 'uw';
    const autoStory = params.get('story') === '1' || toMedworld || params.get('story') === 'fa' || params.get('story') === 'medrx';
    if (toMedworld) setStoryInitialSub('uw');
    if (params.get('story') === 'fa') setStoryInitialSub('fa');
    // ?story=medrx: the MedRx chooser (Qbank / Rapid), the back link of both.
    if (params.get('story') === 'medrx') setStoryInitialSub('medrx');

    if (authError) {
      window.history.replaceState({}, '', '/');
      setError('Google sign-in failed. Please try again.');
      setPhase('entry');
      return;
    }

    const token = getToken();

    if (autoPlay) {
      // Arrived from /dashboard Play Now button → show the Story/Online split
      window.history.replaceState({}, '', '/');
      if (!token) { setPhase('entry'); return; }
      const cached = getCachedUser();
      if (cached) {
        setUser(cached);
        setUsername(cached.username);
        connectSocket();
        setPhase(toOnline ? 'play_page' : 'mode_split');
      } else {
        fetchMe().then(me => {
          if (me) { setUser(me); setUsername(me.username); connectSocket(); setPhase(toOnline ? 'play_page' : 'mode_split'); }
          else { setPhase('entry'); }
        });
      }
      return;
    }

    if (autoStory) {
      // Arrived from the /medworld "Back to Story Mode" pill → land on
      // the story menu itself. Same shape as the play/training bridges above;
      // Story Mode is a phase, not a route, so it needs one of these to be
      // linkable from a real page.
      window.history.replaceState({}, '', '/');
      if (!token) { setPhase('entry'); return; }
      const cached = getCachedUser();
      if (cached) {
        setUser(cached);
        setUsername(cached.username);
        connectSocket();
        setPhase('story_menu');
      } else {
        fetchMe().then(me => {
          if (me) { setUser(me); setUsername(me.username); connectSocket(); setPhase('story_menu'); }
          else { setPhase('entry'); }
        });
      }
      return;
    }

    if (autoTraining) {
      // Arrived from /dashboard Training Grounds button → go directly to training grounds
      window.history.replaceState({}, '', '/');
      if (!token) { setPhase('entry'); return; }
      const cached = getCachedUser();
      if (cached) {
        setUser(cached);
        setUsername(cached.username);
        connectSocket();
        setPhase('training_grounds');
      } else {
        fetchMe().then(me => {
          if (me) { setUser(me); setUsername(me.username); connectSocket(); setPhase('training_grounds'); }
          else { setPhase('entry'); }
        });
      }
      return;
    }

    if (token) {
      // Logged-in user landing on / → send to /dashboard. A real account
      // supersedes any guest name left over from before they signed in.
      clearGuestName();
      window.location.replace('/dashboard');
      return;
    }

    // A guest who refreshes is still that guest. Their name is the whole of
    // their identity here — there is no account and no token — so restoring
    // it restores them, straight to where a guest sign-in lands. No welcome
    // overlay: they are not arriving, they are coming back.
    const savedGuest = getGuestName();
    if (savedGuest) {
      setUsername(savedGuest);
      connectSocket();
      setPhase('mode_split');
      return;
    }

    setPhase('landing');

    // DEBUG: Fetch and log game settings
    fetch(`${SERVER_URL}/api/game-settings`)
      .then(r => r.json())
      .then(data => {
        console.log('========================================');
        console.log('GAME SETTINGS FROM SERVER:');
        console.log('========================================');
        console.log(data);
        console.log('========================================');
        console.log('Hard Mode Settings:');
        console.log('  hardModeEnabled:', data.hardModeEnabled);
        console.log('  hardModeTimer:', data.hardModeTimer);
        console.log('  hardModeExplanationTime:', data.hardModeExplanationTime);
        console.log('  hardModeHideExplanations:', data.hardModeHideExplanations);
        console.log('  hardModeLabel:', data.hardModeLabel);
        console.log('  hardModeDescription:', data.hardModeDescription);
        console.log('========================================');
        console.log('Easy Mode Settings:');
        console.log('  timerDefault:', data.timerDefault);
        console.log('  explanationTime:', data.explanationTime);
        console.log('========================================');
      })
      .catch(e => console.error('FAILED TO FETCH SETTINGS:', e));
  }, []);

  // ── Socket events (register once; connect later when entering game) ───────

  useEffect(() => {
    socket.on('lobby_update', ({ players: ps, hostId, subject: s, gameMode: gm, openToQuickJoin: otqj, duelOptions: dOpts, medjinxOptions: mOpts, scanOptions: sOpts, clOptions: cOpts, ssOptions: ssOpts }) => {
      setMedjinxOptions(mOpts || null);
      setClOptions(cOpts || null);
      setSsOptions(ssOpts || null);
      setScanOptions(sOpts || null);
      setPlayers(ps);
      setIsHost(socket.id === hostId);
      if (s) setSubject(s);
      if (gm) setGameMode(gm);
      if (typeof otqj === 'boolean') setOpenToQuickJoin(otqj);
      // Everyone in the lobby sees the duel's settings, not just the host who
      // set them — the other player should know what they are joining.
      if (dOpts) setDuelOptions(dOpts);
      // In a Buzz Fun lobby, tell the server which cards we have had today so
      // the next run can skip them. Once per lobby (keyed by its host).
      if (gm === 'buzz_fun' && buzzSeenSentRef.current !== hostId) {
        buzzSeenSentRef.current = hostId;
        socket.emit('buzz_seen_today', {
          day: buzzToday(), ids: buzzSeenIds(),
          prevDay: buzzYesterday(), prevIds: buzzSeenYesterdayIds(),
          wrong: buzzWrongList(),
        });
      }
    });
    socket.on('buzz_notice', ({ message } = {}) => { if (message) showToast(message, 6000); });

    socket.on('duel_skip_votes', (v) => setDuelSkipVotes(v || null));
    socket.on('buzz_pause', (d) => setBuzzPause(d ? { ...d, at: Date.now() } : null));
    socket.on('buzz_section', (d) => setBuzzSection(d || null));
    // Forfeited while others play on: the server has dropped us, go back to Online.
    socket.on('buzz_forfeited', () => { buzzRejoinRef.current = null; handleBackToOnline(); });
    socket.on('buzz_rejoin_key', (k) => { buzzRejoinRef.current = k || null; });
    // The server has no seat for us any more (the match ended while we were
    // away): leave, instead of sitting on a card that will never move.
    const onBuzzLost = () => {
      buzzRejoinRef.current = null;
      showToast('Connection lost — that Buzz Fun match has ended.');
      handleBackToOnline();
    };
    socket.on('buzz_lost', onBuzzLost);
    // A reconnect is a new socket. Mid-match, ask for our seat back; the
    // server re-sends whatever is on screen right now.
    socket.on('connect', () => {
      const k = buzzRejoinRef.current;
      if (!k || gameModeRef.current !== 'buzz_fun') return;
      socket.timeout(5000).emit('buzz_rejoin', k, (err, res) => {
        if (err) return;              // still flaky; the next connect tries again
        if (!res?.ok) onBuzzLost();
      });
    });

    // The rival wants another. Shown over the results card until answered.
    socket.on('duel_rematch_offer', ({ from } = {}) => {
      setRematchNote('');
      setRematchOffer({ from: from || 'Your rival' });
    });
    socket.on('duel_rematch_declined', () => {
      setRematchAsking(false);
      setRematchNote('They turned down the rematch.');
    });
    // game_reset has already put both of us in the duel lobby; this only
    // clears the prompt that asked for it.
    socket.on('duel_rematch_accepted', () => {
      setRematchOffer(null);
      setRematchAsking(false);
      setRematchNote('');
    });

    socket.on('game_start', ({ gameMode: gm, duelOptions: dOpts, duelSource, totalRounds }) => {
      if (dOpts) setDuelOptions(dOpts);
      // The next lobby (a rematch, a new room) gets our list again.
      buzzSeenSentRef.current = null;
      setDuelHistory([]);
      // What the pool actually was, which is not always what was asked for.
      setDuelRun({ source: duelSource ?? null, totalRounds: totalRounds ?? null });
      setDuelSkipVotes(null);
      setGameMode(gm || 'battle_royale');
      medathonIntroRef.current = gm === 'medathon';
      setMedathonIntro(gm === 'medathon');
      setPhase('game');
      setMyLives(3);
      setMyScore(0);
      setIsAlive(true);
      setQuestion(null);
      setAnswerResult(null);
      setRoundResults(null);
      setShowingRoundResult(false);
      setRaceProgress([]);
      setTriviaState(null);
      setTriviaResult(null);
      setTriviaDiceValue(null);
      setStreaks({});
      setSuddenDeath(false);
      setShowSuddenDeathScreen(false);
      setMyPowerups([]);
      setUsedPowerupThisQ(false);
      setIsFrozen(false);
      setHiddenOptions([]);
      setExtraTimeBonus(0);
      setShowPowerupIntro(false);
      // A Medathon has its own theme, and it waits for the opening to
      // finish (see endMedathonIntro). Anything else the lobby had going
      // stops here either way.
      audio.stopMedathonMusic();
      if (gm === 'medathon') { audio.stopBgMusic(); audio.stopGameMusic(); }
      // Buzz Fun has its own theme (audio.js startBuzzMusic).
      else if (gm === 'buzz_fun') audio.startBuzzMusic();
      // Psychosis (system_sprint) keeps its cyberpunk theme from the lobby.
      else if (gm === 'system_sprint') { audio.setPsychosisTheme(true); audio.startPsychosisMusic(); }
      else { audio.setPsychosisTheme(false); audio.startGameMusic(); }
    });

    socket.on('powerup_assigned', ({ powerups }) => {
      setMyPowerups(powerups || []);
      setShowPowerupIntro(true);
      setTimeout(() => setShowPowerupIntro(false), 3000);
    });

    socket.on('powerup_result', (data) => {
      setUsedPowerupThisQ(true);
      setMyPowerups(prev => {
        const copy = [...prev];
        const idx  = copy.indexOf(data.type);
        if (idx !== -1) copy.splice(idx, 1);
        return copy;
      });
      if (data.type === '50_50')     setHiddenOptions(data.hiddenOptions || []);
      if (data.type === 'extra_time') setExtraTimeBonus(prev => prev + (data.bonusSeconds || 0));
      if (data.type === 'skip') { setMyAnswer('__skip__'); setHasAnswered(true); }
      if (data.type === 'double_xp') showToast('⭐ Double XP on your next correct answer!');
      if (data.type === 'freeze')    showToast(`❄️ ${data.targetUsername} frozen for 5 seconds!`);
    });

    socket.on('frozen', ({ duration }) => {
      setIsFrozen(true);
      showToast('❄️ You have been frozen! You cannot answer for 5 seconds.');
      setTimeout(() => setIsFrozen(false), duration);
    });

    socket.on('unfrozen', () => setIsFrozen(false));

    socket.on('sudden_death', () => {
      setSuddenDeath(true);
      setShowSuddenDeathScreen(true);
      setShowingRoundResult(false);
      audio.playWrong(); // reuse for dramatic effect
      setTimeout(() => setShowSuddenDeathScreen(false), 3000);
    });

    socket.on('race_progress', ({ progress }) => {
      setRaceProgress(progress || []);
      if (progress) {
        const s = {};
        progress.forEach(p => { s[p.id] = p.streak || 0; });
        setStreaks(s);
      }
    });

    socket.on('medathon_setup', (data) => {
      // Stamped on arrival. The server says how long it is holding question
      // one for; when that is, by THIS machine's clock, is arrival plus the
      // hold — which needs no clock to agree with any other.
      setMedathonSetup({ ...data, receivedAt: Date.now() });
      setMedathonProgress([]);
    });

    socket.on('medathon_progress', ({ players: rows }) => {
      setMedathonProgress(rows || []);
    });

    socket.on('trivia_turn', (data) => {
      setTriviaState(data);
      setTriviaResult(null);
      setHasAnswered(false);
      setMyAnswer(null);
      setTriviaDiceValue(null);
    });

    socket.on('trivia_rolled', (data) => {
      setTriviaDiceValue(data.dice);
      setTriviaState(prev => prev ? {
        ...prev,
        positions:    data.positions,
        category:     data.category,
        isHQ:         data.isHQ,
        canEarnWedge: data.canEarnWedge,
      } : prev);
    });

    socket.on('trivia_question', (data) => {
      setTriviaState(prev => prev ? {
        ...prev,
        question:   data.question,
        category:   data.category,
        timeLimit:  data.timeLimit,
        wedgeState: data.wedgeState || prev.wedgeState,
      } : prev);
    });

    socket.on('trivia_answer_result', (data) => {
      setTriviaResult(data);
      if (data.streaks) setStreaks(data.streaks);
      if (data.onFire && data.playerId === socket.id) showToast('🔥 You\'re on fire!');
      if (data.wedgeState) {
        setTriviaState(prev => prev ? { ...prev, wedgeState: data.wedgeState } : prev);
      }
      if (data.correct) audio.playCorrect();
      else audio.playWrong();
    });

    socket.on('new_question', (data) => {
      // Whatever became of the animation — a throttled background tab, a slow
      // frame — a question arriving ends it. Nobody watches a cutscene while
      // their own clock is running.
      endMedathonIntro();
      // A new question is a new vote: a stale "1 of 2 ready" under it would
      // be reporting the last round.
      setDuelSkipVotes(null);
      setBuzzPause(null);
      setBuzzSection(null);
      if (gameModeRef.current === 'buzz_fun' && data?.id != null) markBuzzSeen(String(data.id));
      setQuestion(data);
      setRound(data.round);
      setTimeLimit(data.timeLimit);
      // A card re-sent after a reconnect says whether we had already answered.
      setMyAnswer(data.alreadyAnswered ? (data.myAnswer ?? null) : null);
      setHasAnswered(Boolean(data.alreadyAnswered));
      setAnsweredCount(0);
      setTotalAlive(data.alivePlayers);
      setAnswerResult(null);
      setRoundResults(null);
      setShowingRoundResult(false);
      setUsedPowerupThisQ(false);
      setHiddenOptions([]);
      setExtraTimeBonus(0);
    });

    socket.on('answer_count', ({ answered, total }) => {
      setAnsweredCount(answered);
      setTotalAlive(total);
    });

    socket.on('answer_result', (result) => {
      setAnswerResult(result);
      setMyLives(result.lives);
      setMyScore(result.score);
      setIsAlive(result.alive);
      if (typeof result.streak === 'number') {
        setStreaks(prev => ({ ...prev, [socket.id]: result.streak }));
      }
      if (result.onFire) showToast('🔥 You\'re on fire!');
      // Buzz Fun plays its own sounds (buzzSfx.js) from its screen; it also
      // keeps the list of missed cards for the "review wrong cards" run.
      if (gameModeRef.current === 'buzz_fun') {
        if (result.buzzCard) noteBuzzResult(result.buzzCard, !!result.correct);
        return;
      }
      if (result.correct) audio.playCorrect();
      else {
        audio.playWrong();
        if (!result.alive) audio.playEliminated();
      }
    });

    socket.on('round_results', (data) => {
      setRoundResults(data);
      setPlayers(data.players);
      setShowingRoundResult(true);
      if (data.players) {
        const s = {};
        data.players.forEach(p => { s[p.id] = p.streak || 0; });
        setStreaks(s);
      }
    });

    socket.on('game_over', (result) => {
      buzzRejoinRef.current = null;
      setGameResult(result);
      setPhase('game_over');
      audio.stopGameMusic();
      audio.stopMedathonMusic();
      if (result.winner) audio.playVictory();
      else audio.playEliminated();

      // Refresh user stats silently after XP is awarded
      if (getToken()) {
        setTimeout(() => {
          fetchMe().then(me => {
            if (!me) return;
            const before = levelRef.current;
            setUser(me);
            // Only celebrate a genuine increase — a null `before` means we
            // never had a level to compare against, so stay quiet.
            if (before != null && (me.level || 1) > before) {
              setLevelUpTo(me.level || 1);
            }
          });
        }, 2000); // wait a moment for server to finish writing XP
      }
    });

    socket.on('game_reset', () => {
      // A duel goes back to the ARENA lobby — the overlay on PlayPage with
      // the duel's own settings — not to the generic Battle Lobby screen,
      // which knows nothing about pools, chapters or systems and was simply
      // the wrong room to land a rematch in.
      // MedJinx goes there too: its settings live in that overlay as well.
      setPhase(['pvp_duel', 'medjinx', 'scan_master', 'clue_ladder', 'system_sprint'].includes(gameModeRef.current) ? 'play_page' : 'lobby');
      setRematchOffer(null);
      setRematchAsking(false);
      setRematchNote('');
      setGameResult(null);
      setQuestion(null);
      setAnswerResult(null);
      setRoundResults(null);
      setShowingRoundResult(false);
      setTriviaState(null);
      setTriviaResult(null);
      setTriviaDiceValue(null);
      setStreaks({});
      setSuddenDeath(false);
      setShowSuddenDeathScreen(false);
      setMyPowerups([]);
      setUsedPowerupThisQ(false);
      setIsFrozen(false);
      setHiddenOptions([]);
      setExtraTimeBonus(0);
      setShowPowerupIntro(false);
      audio.stopGameMusic();
      audio.startBgMusic();
    });

    socket.on('player_left', ({ username: uname }) => {
      showToast(`${uname} left the battle`);
    });

    socket.on('error', ({ message }) => {
      setError(message);
    });

    return () => {
      ['lobby_update', 'game_start', 'new_question', 'answer_count',
       'medathon_setup', 'medathon_progress', 'medathon_finished',
       'answer_result', 'round_results', 'game_over', 'game_reset',
       'player_left', 'error', 'sudden_death',
       'race_progress', 'trivia_turn', 'trivia_rolled', 'trivia_question', 'trivia_answer_result',
       'powerup_assigned', 'powerup_result', 'frozen', 'unfrozen',
       'duel_skip_votes', 'buzz_pause', 'buzz_section', 'buzz_notice', 'buzz_forfeited', 'buzz_rejoin_key', 'buzz_lost', 'connect', 'duel_rematch_offer', 'duel_rematch_declined',
       'duel_rematch_accepted'].forEach(e => socket.off(e));
      socket.disconnect();
      audio.stopBgMusic();
    };
  }, [showToast]);

  // ── Connect socket with JWT when entering game flow ───────────────────────

  function connectSocket() {
    socket.auth = { token: getToken() };
    if (!socket.connected) socket.connect();
  }

  // ── Emit user_online event when user is logged in ──────────────────────

  useEffect(() => {
    if (user?.id && socket.connected) {
      socket.emit('user_online', user.id);
    }
  }, [user, socket.connected]);

  // ── Friend invites: join a friend's lobby / invite after creating ───────

  useEffect(() => {
    const onJoin = (e) => {
      if (!e.detail?.code) return;
      e.preventDefault();          // handled here — no page load needed
      setPendingJoin(e.detail.code);
    };
    window.addEventListener(JOIN_EVENT, onJoin);
    return () => window.removeEventListener(JOIN_EVENT, onJoin);
  }, []);

  useEffect(() => {
    if (!pendingJoin || !username || phase === 'loading' || phase === 'landing' || phase === 'entry') return;
    if (['game', 'solo_game', 'tower', 'journey'].includes(phase)) {
      showToast('Finish what you are playing first, then join from the Friends page.');
      setPendingJoin(null);
      return;
    }
    const code = pendingJoin;
    setPendingJoin(null);
    if (lobbyId) {
      if (lobbyId === code) { setPhase(p => (p === 'lobby' ? p : 'play_page')); return; }
      socket.emit('leave_lobby');
      setLobbyId(''); setPlayers([]); setIsHost(false);
    }
    setError('');
    setPlayInitialMode(null);
    setPhase('play_page');
    connectSocket();
    const go = () => {
      socket.timeout(5000).emit('join_lobby', { username, lobbyId: code, clanTag: user?.clan?.tag ?? null, isGuest: !user }, (err, res) => {
        if (err)     { showToast('No response from server. Please try again.'); return; }
        if (!res.ok) { showToast(res.error ?? 'Could not join that lobby.'); return; }
        setLobbyId(res.lobbyId);
        setIsHost(false);
        audio.startBgMusic();
      });
    };
    if (socket.connected) go(); else socket.once('connect', go);
  }, [pendingJoin, username, phase]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const target = pendingInviteRef.current;
    if (!target) return;
    if (!lobbyId || !isHost) {
      if (phase === 'play_page' && !lobbyId) showToast(`Create a lobby — ${target.username} will be invited.`, 4000);
      return;
    }
    pendingInviteRef.current = null;
    inviteFriend(target.id).then(res => {
      showToast(res.ok ? `Invite sent to ${target.username}` : (res.error || 'Could not send the invite.'));
    });
  }, [lobbyId, isHost, phase]); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Auth handlers ─────────────────────────────────────────────────────────

  function handleGoogleLogin() {
    redirectToGoogle();
  }

  // Landing "Enter" (logged-out) → show the styled sign-in card (UsernameEntry)
  // so the visitor can pick Google or Guest, instead of jumping straight to
  // Google OAuth. Reuses the existing 'entry' phase (same card the auth_error /
  // logout / logged-out ?play deep-links already land on).
  function handleShowSignIn() {
    setError('');
    setPhase('entry');
  }

  function handleLogout() {
    clearToken();
    // Logging out means logging out of both kinds of session, or the next
    // load would quietly sign them back in as the guest they used to be.
    clearGuestName();
    setUser(null);
    setUsername('');
    socket.disconnect();
    audio.stopBgMusic();
    audio.stopGameMusic();
    audio.stopMedathonMusic();
    setPhase('entry');
  }

  // ── Game-flow handlers ─────────────────────────────────────────────────────

  // Guest "sign-in" creates no account — there is no server call here, the name
  // is just captured client-side (guests pass isGuest:true on socket events).
  // So the honest trigger point is "the name is confirmed", which is also when
  // the real username first exists. Destination is the mode_split phase, which
  // is where this flow has always gone; guests never route to /dashboard.
  function handleGuestLogin(name) {
    setUsername(name);
    setError('');
    // Remembered here, so a refresh mid-session keeps them signed in as this
    // guest rather than sending them back to the landing page to retype it.
    setGuestName(name);
    setGuestWelcome(name);
  }

  function finishGuestLogin() {
    setGuestWelcome(null);
    connectSocket();
    setPhase('mode_split');
  }

  function handlePlayNow() {
    connectSocket();
    setPhase('mode_split');
  }

  function handleSelectStep1() {
    // Show the Story/Online split
    setPhase('mode_split');
  }

  function handleSelectDifficulty(diff) {
    setDifficulty(diff);
    setPhase('mode_split');
  }

  function handleSelectGameMode(mode) {
    setGameMode(mode);
    if (mode === 'training_grounds') {
      setPhase('training_grounds');
    } else {
      setPhase('lobby_select');
    }
  }

  function handlePlayPageModeSelect(modeOrOptions, legacyOptions = {}) {
    // Handle both old (mode, options) and new ({mode, action, ...}) signatures
    let mode, action, lobbyCode, squadSize, fillTeam, exam, step;
    if (typeof modeOrOptions === 'string') {
      // Legacy signature: handlePlayPageModeSelect('mode_id', {options})
      mode = modeOrOptions;
      action = 'find';
    } else {
      // New signature: handlePlayPageModeSelect({mode, action, lobbyCode, ...})
      mode = modeOrOptions.mode;
      action = modeOrOptions.action || 'find';
      lobbyCode = modeOrOptions.lobbyCode;
      squadSize = modeOrOptions.squadSize;
      fillTeam = modeOrOptions.fillTeam;
      exam = modeOrOptions.exam;
      step = modeOrOptions.step;
    }

    console.log('handlePlayPageModeSelect received:', { mode, action, modeOrOptions });

    // Scan Master solo: no lobby, no socket — straight into a run.
    if (mode === 'scan_master' && action === 'solo') {
      setGameMode('scan_master');
      setScanSolo(modeOrOptions?.scanOptions || { systems: [], count: 10 });
      setPhase('scan_solo');
      return;
    }

    setGameMode(mode);
    // Launching anything from the play page clears the Story→AnKing initial mode,
    // so returning from a game lands on the normal play page, not AnKing
    setPlayInitialMode(null);

    // For solo modes, go directly
    if (mode === 'tower') {
      setPhase('tower');
    } else if (mode === 'training_grounds') {
      // Entered from the Play Page, so Back belongs there.
      setTgReturnPhase('play_page');
      setPhase('training_grounds');
    } else {
      // For multiplayer modes, handle based on action
      if (action === 'create') {
        // CREATE LOBBY - skip all intermediate screens, create directly
        setError('');
        const lobbySubject = mode === 'scan_master' ? 'scan_master' : 'all';
        const lobbyDifficulty = 'easy'; // Default to easy, can be changed in lobby
        setSubject(lobbySubject);
        setDifficulty(lobbyDifficulty);

        socket.timeout(5000).emit('create_lobby', {
          username,
          subject: lobbySubject,
          gameMode: mode,
          difficulty: lobbyDifficulty,
          clanTag: user?.clan?.tag ?? null,
          isGuest: !user
        }, (err, res) => {
          if (err) { setError('No response from server. Please try again.'); return; }
          if (!res.ok) { setError(res.error ?? 'Failed to create lobby.'); return; }
          setLobbyId(res.lobbyId);
          setIsHost(true);
          // Stay on play_page, lobby will show as overlay
          audio.startBgMusic();
        });
      } else if (action === 'join') {
        // JOIN LOBBY - skip intermediate screen, join directly with code
        setError('');
        socket.timeout(5000).emit('join_lobby', {
          username,
          lobbyId: lobbyCode,
          clanTag: user?.clan?.tag ?? null,
          isGuest: !user
        }, (err, res) => {
          if (err) { setError('No response from server. Please try again.'); return; }
          if (!res.ok) { setError(res.error ?? 'Failed to join lobby.'); return; }
          setLobbyId(res.lobbyId);
          setIsHost(false);
          // Stay on play_page, lobby will show as overlay
          audio.startBgMusic();
        });
      } else if (action === 'find') {
        // FIND MATCH - use quick join (matchmaking)
        handleQuickJoin({ mode });
      }
    }
  }

  function handleStartTrainingPractice(topicData) {
    setTrainingTopic(topicData);
    setSoloSubject(topicData.category);
    setDifficulty(topicData.difficulty);
    setPhase('solo_game');
  }

  function handlePlayJourneyLevel({ subject, levelKey, questionsUrl, levelLabel, wasMastery, questionOrder, isBonus, isPractice, freePractice }) {
    setJourneyContext({ subject, levelKey, questionsUrl, levelLabel, wasMastery, questionOrder, isBonus, isPractice, freePractice });
    setPhase('solo_game');
  }

  function handleJourneyComplete({ pct, activeSeconds, answered }) {
    setJourneyReentry({
      pct,
      // How many questions were actually answered, for Daily Activity.
      answered,
      // Carried through so JourneyMode's completion POST can report how long the
      // attempt actually took (SoloGame unmounts before that POST fires).
      seconds:     activeSeconds,
      subject:     journeyContext.subject,
      levelKey:    journeyContext.levelKey,
      questionsUrl: journeyContext.questionsUrl,
      levelLabel:  journeyContext.levelLabel,
      wasMastery:  journeyContext.wasMastery,
      // Kept so "Try Again" replays under the same order choice — the URL
      // already carries the question order, this carries the option order.
      questionOrder: journeyContext.questionOrder,
      // A bonus run never reaches /api/journey/complete — it doesn't touch
      // progress, unlocks, or mastery. JourneyMode's reentry effect checks
      // this flag before it does anything else.
      isBonus: !!journeyContext.isBonus,
      // Rating practice spans the whole subject, so it clears no level and
      // must not reach /api/journey/complete either.
      isPractice: !!journeyContext.isPractice,
    });
    setJourneyContext(null);
    setPhase('journey');
  }

  // Training Grounds folder completion: fires at game-over for the trainingTopic path
  // (reuses SoloGame's existing J3a onComplete — no SoloGame change). Pure side-effect:
  // POSTs the folder key + pct so the server can record best % / >=85% completion.
  // The category key uniquely identifies the folder (subject/topicId) so the matching
  // folder card in Training Grounds shows the green tick.
  function handleTrainingComplete({ pct, activeSeconds }) {
    if (!trainingTopic) return;
    const token = getToken();
    if (!token) return; // guests don't record completions
    // Whole-folder / sub-folder runs carry an explicit completionKey (group:<id>);
    // single-topic runs keep the original subject/topicId key (byte-identical).
    const category = trainingTopic.completionKey || `${trainingTopic.category}/${trainingTopic.topicId}`;
    fetch(`${SERVER_URL}/api/training-complete`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      // seconds: active answering time for this run, for the activity log
      body: JSON.stringify({ category, pct, seconds: activeSeconds }),
    }).catch(() => {});
  }

  // Game-over → back to the Training Grounds topic list of the practiced subject.
  // Reuses the training_grounds phase; tgInitialSubject makes TG auto-open that subject.
  function handleBackToTopics() {
    setTgInitialSubject(trainingTopic?.category || null);
    setPhase('training_grounds');
  }

  function handleShowSubjectSelect() {
    setError('');
    // Scan Master has no subject selection — always uses image questions
    if (gameMode === 'scan_master') {
      setSubject('scan_master');
      setPhase('lobby_difficulty');
    } else {
      setPhase('subject_select');
    }
  }

  function handleLobbySubjectSelect(selectedSubject) {
    setSubject(selectedSubject);
    setPhase('lobby_difficulty');
  }

  function handleLobbyDifficultySelect(diff) {
    setDifficulty(diff);
    // Create lobby with chosen subject and difficulty
    setError('');
    socket.timeout(5000).emit('create_lobby', { username, subject, gameMode, difficulty: diff, clanTag: user?.clan?.tag ?? null, isGuest: !user }, (err, res) => {
      if (err)      { setError('No response from server. Please try again.'); return; }
      if (!res.ok)  { setError(res.error ?? 'Failed to create lobby.'); return; }
      setLobbyId(res.lobbyId);
      setIsHost(true);
      setPhase('lobby');
      audio.startBgMusic();
    });
  }

  function handleShowJoinInput() {
    setError('');
    setPhase('join_input');
  }

  function handleJoinLobby(code) {
    setError('');
    socket.timeout(5000).emit('join_lobby', { username, lobbyId: code, clanTag: user?.clan?.tag ?? null, isGuest: !user }, (err, res) => {
      if (err)      { setError('No response from server. Please try again.'); return; }
      if (!res.ok)  { setError(res.error ?? 'Failed to join lobby.'); return; }
      setLobbyId(res.lobbyId);
      setIsHost(false);
      setPhase('lobby');
      audio.startBgMusic();
    });
  }

  function handleStartGame()   { socket.emit('start_game'); }
  function handleAddBot(difficulty)  { socket.emit('add_bot',    { difficulty }); }
  function handleRemoveBot(botId)    { socket.emit('remove_bot', { botId }); }
  function handleToggleQuickJoin(open) { socket.emit('toggle_quick_join', { open }); }

  // `mode` is passed when the caller has only just picked it: setGameMode has
  // not landed yet, so the state would still hold the previous mode.
  function handleQuickJoin({ onCreating, onError, mode = null } = {}) {
    setError('');
    socket.timeout(8000).emit('quick_join', { username, gameMode: mode || gameMode, difficulty, clanTag: user?.clan?.tag ?? null, isGuest: !user }, (err, res) => {
      if (err) {
        setError('Quick join timed out. Please try again.');
        if (onError) onError();
        return;
      }
      if (!res.ok) {
        setError(res.error ?? 'Quick join failed.');
        if (onError) onError();
        return;
      }
      if (res.created) {
        if (onCreating) onCreating();
        setTimeout(() => {
          setLobbyId(res.lobbyId);
          setSubject(res.subject || 'all');
          setIsHost(true);
          setOpenToQuickJoin(true);
          // Stay on play_page, lobby will show as overlay
          audio.startBgMusic();
        }, 1200);
      } else {
        setLobbyId(res.lobbyId);
        setSubject(res.subject || 'all');
        setIsHost(false);
        setOpenToQuickJoin(true);
        // Stay on play_page, lobby will show as overlay
        audio.startBgMusic();
      }
    });
  }

  function handleTriviaRoll() {
    socket.emit('trivia_roll');
  }

  function handleUsePowerup(type, targetId) {
    socket.emit('use_powerup', { type, targetId: targetId || null });
  }

  // Attention tracking for the match report: starts when a match starts and
  // stops the moment it ends. See matchWatch.js for what a browser can and
  // cannot actually observe.
  useEffect(() => {
    if (phase !== 'game') return undefined;
    return watchMatch((evt) => {
      try { socket.emit('match_event', evt); } catch { /* socket may be gone */ }
    });
  }, [phase]);

  function handleAnswer(answer) {
    if (hasAnswered) return;
    if (gameMode === 'battle_royale' && !isAlive) return;
    setMyAnswer(answer);
    setHasAnswered(true);
    socket.emit('submit_answer', { answer });
  }

  function handleShowSoloMode()              { setError(''); setTrainingTopic(null); setPhase('solo_subject'); }
  function handleSoloSubjectSelect(s)        { setSoloSubject(s); setPhase('solo_difficulty'); }
  function handleSoloDifficultySelect(diff)  { setDifficulty(diff); setPhase('solo_game'); }
  function handleSoloTryAgain()              { setSoloKey(k => k + 1); setPhase('solo_game'); }
  function handlePlayAgain() {
    // Every other mode resets its own room. A duel asks the rival first —
    // there are only two of you, and the second duel is theirs to agree to.
    if (gameMode !== 'pvp_duel') { socket.emit('reset_game'); return; }
    setRematchNote('');
    setRematchAsking(true);
    socket.timeout(8000).emit('duel_rematch_request', {}, (err, res) => {
      if (err || !res?.ok) {
        setRematchAsking(false);
        setRematchNote(err ? 'No answer from the server.' : (res?.error || 'Could not ask for a rematch.'));
      }
    });
  }

  function handleRematchAnswer(accept) {
    setRematchOffer(null);
    socket.emit('duel_rematch_response', { accept });
    if (!accept) setRematchNote('');
  }

  // From a results screen back to the Online page: leave the room (the
  // server drops us from the lobby) and land where Online always lands.
  function handleBackToOnline() {
    audio.stopGameMusic();
    audio.stopMedathonMusic();
    socket.emit('leave_lobby');
    setLobbyId('');
    setPlayers([]);
    setIsHost(false);
    setError('');
    setGameResult(null);
    setPlayInitialMode(null);
    setPhase('play_page');
  }

  function handleReturnHome() {
    audio.setPsychosisTheme(false);
    audio.stopBgMusic();
    audio.stopGameMusic();
    audio.stopMedathonMusic();
    socket.disconnect();

    if (user) {
      window.location.href = '/dashboard';
      return;
    }

    setPhase('entry');
    setUsername('');
    setLobbyId('');
    setSubject('all');
    setDifficulty('easy');
    setIsHost(false);
    setPlayers([]);
    setError('');
    setQuestion(null);
    setRound(0);
    setMyAnswer(null);
    setHasAnswered(false);
    setAnsweredCount(0);
    setTotalAlive(0);
    setMyLives(3);
    setMyScore(0);
    setIsAlive(true);
    setAnswerResult(null);
    setRoundResults(null);
    setShowingRoundResult(false);
    setGameResult(null);
    setToast('');
  }

  // Keep the level mirror in step with whatever last set `user`.
  useEffect(() => {
    if (user?.level != null) levelRef.current = user.level;
  }, [user?.level]);

  function toggleMute() {
    const next = !muted;
    setMuted(next);
    audio.setMuted(next);
  }

  // ── Render ─────────────────────────────────────────────────────────────────

  // The duel HUD carries its own Sound toggle and Forfeit button, and its
  // fixed top-left plate sits where the floating buttons live — hide the
  // global pair for that screen only.
  const inDuelHud   = (phase === 'game' && (gameMode === 'pvp_duel' || gameMode === 'medathon'))
    || ((phase === 'game' || phase === 'game_over') && (gameMode === 'medjinx' || gameMode === 'scan_master' || gameMode === 'clue_ladder' || gameMode === 'system_sprint'))
    || phase === 'scan_solo';
  const showMuteBtn = ['lobby', 'game', 'game_over', 'solo_game', 'tower'].includes(phase) && !inDuelHud;

  return (
    <Suspense fallback={
      <div style={{
        height:'100vh', display:'flex', alignItems:'center',
        justifyContent:'center', background:'#090914',
        color:'rgba(200,165,60,0.8)', fontFamily:'Cinzel,serif', fontSize:'18px'
      }}>
        Loading MedVale...
      </div>
    }>
      <div style={{ minHeight: '100vh', overflow: 'auto' }}>
        {toast && <div className="notification">{toast}</div>}

      {showMuteBtn && (
        <button className="mute-btn" onClick={toggleMute} title={muted ? 'Unmute' : 'Mute'}>
          {muted ? '🔇' : '🔊'}
        </button>
      )}

      {phase === 'landing' && (
        <RouteErrorBoundary name="LandingPage"><LandingPage onSignIn={handleShowSignIn} /></RouteErrorBoundary>
      )}

      {phase === 'loading' && (
        <div className="screen entry-screen">
          <div className="spinner" style={{ width: 52, height: 52 }} />
        </div>
      )}

      {phase === 'entry' && (
        <UsernameEntry
          onJoin={handleGuestLogin}
          onGoogleLogin={handleGoogleLogin}
          error={error}
        />
      )}

      {phase === 'exam_select' && (
        <ExamSelect
          username={username}
          onSelectStep1={handleSelectStep1}
        />
      )}

      {phase === 'difficulty_select' && (
        <DifficultySelect
          username={username}
          onSelectDifficulty={handleSelectDifficulty}
          onBack={() => window.location.href = '/dashboard'}
        />
      )}

      {phase === 'mode_split' && (
        <RouteErrorBoundary name="ModeSplit">
        <ModeSplit
          onStory={() => setPhase('story_menu')}
          onOnline={() => { setPlayInitialMode(null); setPhase('play_page'); }}
          onTraining={() => { setTgReturnPhase('mode_split'); setPhase('training_grounds'); }}
          onMinigames={() => { window.location.href = '/minigames'; }}
          onBack={() => window.location.href = '/dashboard'}
        />
        </RouteErrorBoundary>
      )}

      {phase === 'story_menu' && (
        <RouteErrorBoundary name="StoryMenu">
        <StoryMenu
          onBack={() => setPhase('mode_split')}
          onJourney={(trk) => { setJourneyTrack(trk === 'rapid' || trk === 'full' ? trk : null); setPhase('journey'); }}
          onAnKing={() => { setPlayInitialMode('anking'); setPhase('play_page'); }}
          // A real route, not a phase — same navigation style as the /dashboard
          // links above.
          onMedworld={() => { window.location.href = '/medworld'; }}
          onSaudiMLE={() => { window.location.href = '/saudi-mle'; }}
          onMehlman={() => { window.location.href = '/mehlman'; }}
          onMinigames={() => { window.location.href = '/minigames'; }}
          onOET={() => { window.location.href = '/oet'; }}
          onClinical={() => { window.location.href = '/clinical'; }}
          course={user?.course}
          initialSub={storyInitialSub}
        />
        </RouteErrorBoundary>
      )}

      {phase === 'play_page' && (
        <RouteErrorBoundary name="PlayPage">
        <PlayPage
          user={user}
          username={username}
          initialMode={playInitialMode}
          onModeSelect={handlePlayPageModeSelect}
          onBack={() => window.location.href = '/dashboard'}
          error={error}
          onClearError={() => setError('')}
          lobbyId={lobbyId}
          lobbyPlayers={players}
          isHost={isHost}
          lobbySubject={subject}
          lobbyGameMode={gameMode}
          openToQuickJoin={openToQuickJoin}
          duelOptions={duelOptions}
          onDuelOptions={(opts) => {
            // The source travels with EVERY change, even one that did not
            // touch it. Left out, the server fills in its own default, and a
            // host who only picked a system would have silently changed
            // which bank the match is drawn from.
            const withSource = {
              ...opts,
              source: opts.source || (gameMode === 'pvp_duel' ? 'pvp_duel' : 'default'),
            };
            // Optimistic: the lobby reflects the choice at once, and the
            // server's own lobby_update confirms it a moment later.
            setDuelOptions(withSource);
            socket.emit('set_duel_options', { options: withSource });
          }}
          clOptions={clOptions}
          onClOptions={(opts) => {
            setClOptions(opts);
            socket.emit('set_cl_options', { options: opts });
          }}
          ssOptions={ssOptions}
          onSsOptions={(opts) => {
            setSsOptions(opts);
            socket.emit('set_ss_options', { options: opts });
          }}
          scanOptions={scanOptions}
          onScanOptions={(opts) => {
            setScanOptions(opts);
            socket.emit('set_scan_options', { options: opts });
          }}
          medjinxOptions={medjinxOptions}
          onMedjinxOptions={(opts) => {
            // Optimistic, like the duel: the lobby_update that follows is
            // the server's sanitized version of the same thing.
            setMedjinxOptions(opts);
            socket.emit('set_medjinx_options', { options: opts });
          }}
          onStartGame={handleStartGame}
          onAddBot={handleAddBot}
          onRemoveBot={handleRemoveBot}
          onToggleQuickJoin={handleToggleQuickJoin}
          onLeaveLobby={() => {
            socket.emit('leave_lobby');
            setLobbyId('');
            setPlayers([]);
            setIsHost(false);
            setError('');
          }}
        />
        </RouteErrorBoundary>
      )}

      {phase === 'lobby_select' && (
        <LobbySelect
          username={username}
          onCreateLobby={handleShowSubjectSelect}
          onJoinLobby={handleShowJoinInput}
          onSoloMode={handleShowSoloMode}
          onQuickJoin={handleQuickJoin}
          onBack={() => setPhase('play_page')}
        />
      )}

      {phase === 'subject_select' && (
        <SubjectSelect
          username={username}
          onSelect={handleLobbySubjectSelect}
          onBack={() => { setError(''); setPhase('lobby_select'); }}
        />
      )}

      {phase === 'lobby_difficulty' && (
        <DifficultySelect
          username={username}
          onSelectDifficulty={handleLobbyDifficultySelect}
          onBack={() => setPhase(gameMode === 'scan_master' ? 'lobby_select' : 'subject_select')}
        />
      )}

      {phase === 'join_input' && (
        <JoinLobbyInput
          username={username}
          onJoin={handleJoinLobby}
          onBack={() => { setError(''); setPhase('lobby_select'); }}
          error={error}
        />
      )}

      {phase === 'lobby' && (
        <RouteErrorBoundary name="Lobby">
        <Lobby
          lobbyId={lobbyId}
          subject={subject}
          gameMode={gameMode}
          players={players}
          isHost={isHost}
          onStartGame={handleStartGame}
          onAddBot={handleAddBot}
          onRemoveBot={handleRemoveBot}
          openToQuickJoin={openToQuickJoin}
          onToggleQuickJoin={handleToggleQuickJoin}
          error={error}
        />
        </RouteErrorBoundary>
      )}

      {phase === 'game' && gameMode === 'battle_royale' && (
        <RouteErrorBoundary name="GameRoom">
        <GameRoom
          question={question}
          round={round}
          timeLimit={timeLimit}
          myAnswer={myAnswer}
          hasAnswered={hasAnswered}
          answeredCount={answeredCount}
          totalAlive={totalAlive}
          myLives={myLives}
          myScore={myScore}
          isAlive={isAlive}
          players={players}
          answerResult={answerResult}
          roundResults={roundResults}
          showingRoundResult={showingRoundResult}
          onAnswer={handleAnswer}
          username={username}
          onTick={audio.playTick}
          streaks={streaks}
          suddenDeath={suddenDeath}
          showSuddenDeathScreen={showSuddenDeathScreen}
          myPowerups={myPowerups}
          usedPowerupThisQ={usedPowerupThisQ}
          onUsePowerup={handleUsePowerup}
          isFrozen={isFrozen}
          hiddenOptions={hiddenOptions}
          extraTimeBonus={extraTimeBonus}
          showPowerupIntro={showPowerupIntro}
          socketId={socket.id}
          gameMode={gameMode}
        />
        </RouteErrorBoundary>
      )}

      {phase === 'game' && gameMode === 'trivia_pursuit' && (
        <RouteErrorBoundary name="TriviaGame">
        <TriviaGame
          triviaState={triviaState}
          triviaResult={triviaResult}
          onAnswer={handleAnswer}
          onRoll={handleTriviaRoll}
          diceValue={triviaDiceValue}
          username={username}
          socketId={socket.id}
          onTick={audio.playTick}
          hasAnswered={hasAnswered}
          myAnswer={myAnswer}
          streaks={streaks}
        />
        </RouteErrorBoundary>
      )}

      {phase === 'game' && gameMode === 'speed_race' && (
        <RouteErrorBoundary name="SpeedRaceGame">
        <SpeedRaceGame
          question={question}
          round={round}
          timeLimit={timeLimit}
          myAnswer={myAnswer}
          hasAnswered={hasAnswered}
          answeredCount={answeredCount}
          totalAlive={totalAlive}
          raceProgress={raceProgress}
          answerResult={answerResult}
          onAnswer={handleAnswer}
          username={username}
          onTick={audio.playTick}
          streaks={streaks}
          myPowerups={myPowerups}
          usedPowerupThisQ={usedPowerupThisQ}
          onUsePowerup={handleUsePowerup}
          hiddenOptions={hiddenOptions}
          extraTimeBonus={extraTimeBonus}
          showPowerupIntro={showPowerupIntro}
          socketId={socket.id}
        />
        </RouteErrorBoundary>
      )}

      {phase === 'game' && gameMode === 'pvp_duel' && (
        <RouteErrorBoundary name="PvpDuelGame">
        <PvpDuelGame
          totalRounds={duelRun.totalRounds}
          duelSource={duelRun.source}
          powers={duelOptions?.powers !== false}
          explanations={duelOptions?.explanations !== false}
          skipVotes={duelSkipVotes}
          onSkipExplanation={() => socket.emit('skip_explanation')}
          question={question}
          round={round}
          timeLimit={timeLimit}
          myAnswer={myAnswer}
          hasAnswered={hasAnswered}
          answeredCount={answeredCount}
          players={players}
          answerResult={answerResult}
          roundResults={roundResults}
          showingRoundResult={showingRoundResult}
          onAnswer={handleAnswer}
          username={username}
          onTick={audio.playTick}
          socketId={socket.id}
          user={user}
          muted={muted}
          onToggleMute={toggleMute}
          duelHistory={duelHistory}
          onRoundComplete={(entry) => setDuelHistory(h => (
            // Keyed by round: a re-render must not record the same round
            // twice, and the server may resend a result.
            h.some(e => e.round === entry.round) ? h : [...h, entry]
          ))}
          onForfeit={() => {
            // Not a disconnect any more. The server ends the duel for BOTH
            // players and everyone lands on the results screen, which is
            // where someone who just gave up most wants to be.
            socket.emit('forfeit_duel');
          }}
        />
        </RouteErrorBoundary>
      )}

      {/* Portalled onto the body, so where it sits in this tree decides only
          when it mounts, not what it covers. */}
      {medathonIntro && phase === 'game' && gameMode === 'medathon' && (
        <MedathonIntro
          muted={muted}
          players={players}
          user={user}
          socketId={socket.id}
          onMusic={() => audio.startMedathonMusic()}
          onDone={endMedathonIntro}
        />
      )}

      {phase === 'game' && gameMode === 'medathon' && (
        <RouteErrorBoundary name="MedathonGame">
        <MedathonGame
          question={question}
          timeLimit={timeLimit}
          myAnswer={myAnswer}
          hasAnswered={hasAnswered}
          answerResult={answerResult}
          progress={medathonProgress}
          setup={medathonSetup}
          onAnswer={handleAnswer}
          username={username}
          onTick={audio.playTick}
          socketId={socket.id}
          muted={muted}
          onToggleMute={toggleMute}
          onQuit={handleReturnHome}
          introDone={!medathonIntro}
          onResend={() => socket.emit('medathon_resend')}
        />
        </RouteErrorBoundary>
      )}

      {/* MedJinx keeps one component from the first round to the final
          standings: the last breakdown and the results are the same room,
          so it stays mounted across game → game_over. */}
      {(phase === 'game' || phase === 'game_over') && gameMode === 'medjinx' && (
        <RouteErrorBoundary name="MedJinxGame">
        <MedJinxGame
          players={players}
          username={username}
          socketId={socket.id}
          isHost={isHost}
          gameResult={phase === 'game_over' ? gameResult : null}
          muted={muted}
          onToggleMute={toggleMute}
          onLeave={handleReturnHome}
          onPlayAgain={handlePlayAgain}
        />
        </RouteErrorBoundary>
      )}

      {/* Scan Master, online: one component from the first image to the
          final podium, like MedJinx. */}
      {(phase === 'game' || phase === 'game_over') && gameMode === 'scan_master' && (
        <RouteErrorBoundary name="ScanMasterGame">
        <ScanMasterGame
          mode="online"
          players={players}
          username={username}
          isHost={isHost}
          gameResult={phase === 'game_over' ? gameResult : null}
          muted={muted}
          onToggleMute={toggleMute}
          onLeave={handleReturnHome}
          onPlayAgain={handlePlayAgain}
        />
        </RouteErrorBoundary>
      )}

      {/* Clue Ladder: one component from the first clue to the podium. */}
      {(phase === 'game' || phase === 'game_over') && gameMode === 'clue_ladder' && (
        <RouteErrorBoundary name="ClueLadderGame">
        <ClueLadderGame
          players={players}
          username={username}
          isHost={isHost}
          gameResult={phase === 'game_over' ? gameResult : null}
          muted={muted}
          onToggleMute={toggleMute}
          onLeave={handleReturnHome}
          onPlayAgain={handlePlayAgain}
        />
        </RouteErrorBoundary>
      )}

      {/* System Sprint: one component from the first question to the podium. */}
      {(phase === 'game' || phase === 'game_over') && gameMode === 'system_sprint' && (
        <RouteErrorBoundary name="SystemSprintGame">
        <SystemSprintGame
          players={players}
          username={username}
          isHost={isHost}
          gameResult={phase === 'game_over' ? gameResult : null}
          muted={muted}
          onToggleMute={toggleMute}
          onLeave={handleReturnHome}
          onPlayAgain={handlePlayAgain}
        />
        </RouteErrorBoundary>
      )}

      {phase === 'scan_solo' && (
        <RouteErrorBoundary name="ScanMasterSolo">
        <ScanMasterGame
          mode="solo"
          username={username}
          soloOptions={scanSolo}
          muted={muted}
          onToggleMute={toggleMute}
          onExit={() => { setScanSolo(null); setPhase('play_page'); }}
        />
        </RouteErrorBoundary>
      )}

      {phase === 'game' && gameMode === 'buzz_fun' && (
        <RouteErrorBoundary name="BuzzFunGame">
        <BuzzFunGame
          question={question}
          round={round}
          timeLimit={timeLimit}
          myAnswer={myAnswer}
          hasAnswered={hasAnswered}
          answeredCount={answeredCount}
          totalAlive={totalAlive}
          myScore={myScore}
          players={players}
          answerResult={answerResult}
          roundResults={roundResults}
          showingRoundResult={showingRoundResult}
          onAnswer={handleAnswer}
          username={username}
          skipVotes={duelSkipVotes}
          onSkip={() => socket.emit('skip_explanation')}
          pause={buzzPause}
          section={buzzSection}
          canPause={(players?.length || 0) === 1}
          onPause={(p) => socket.emit('buzz_pause', { paused: p })}
          onForfeit={() => socket.emit('buzz_forfeit')}
        />
        </RouteErrorBoundary>
      )}

      {/* A duel is two players, so it ends on a Match Results card rather
          than a podium. The shared leaderboard RANKS A FIELD — with exactly
          two entrants that says almost nothing, and the numbers a duel
          actually generates (damage dealt, HP left) were not on it at all.
          Every other mode still finishes on the board. */}
      {phase === 'game_over' && gameMode === 'pvp_duel' && (
        <RouteErrorBoundary name="PvpDuelResults">
        <PvpDuelResults
          gameResult={gameResult}
          history={duelHistory}
          username={username}
          onPlayAgain={handlePlayAgain}
          onHome={handleReturnHome}
          isGuest={!user}
          onSignIn={handleGoogleLogin}
          rematchOffer={rematchOffer}
          rematchAsking={rematchAsking}
          rematchNote={rematchNote}
          onRematchAnswer={handleRematchAnswer}
        />
        </RouteErrorBoundary>
      )}

      {phase === 'game_over' && gameMode === 'buzz_fun' && (
        <RouteErrorBoundary name="BuzzFunResults">
        <BuzzFunResults
          gameResult={gameResult}
          username={username}
          onPlayAgain={handlePlayAgain}
          onOnline={handleBackToOnline}
          onHome={handleReturnHome}
          isGuest={!user}
          onSignIn={handleGoogleLogin}
        />
        </RouteErrorBoundary>
      )}

      {phase === 'game_over' && gameMode !== 'pvp_duel' && gameMode !== 'medjinx' && gameMode !== 'scan_master' && gameMode !== 'clue_ladder' && gameMode !== 'system_sprint' && gameMode !== 'buzz_fun' && (
        <RouteErrorBoundary name="Leaderboard">
        <Leaderboard
          gameResult={gameResult}
          username={username}
          gameMode={gameMode}
          onPlayAgain={handlePlayAgain}
          isGuest={!user}
          onSignIn={handleGoogleLogin}
        />
        </RouteErrorBoundary>
      )}

      {phase === 'solo_subject' && (
        <SubjectSelect
          username={username}
          onSelect={handleSoloSubjectSelect}
          onBack={() => { setError(''); setPhase('lobby_select'); }}
        />
      )}

      {phase === 'solo_difficulty' && (
        <DifficultySelect
          username={username}
          onSelectDifficulty={handleSoloDifficultySelect}
          onBack={() => setPhase('solo_subject')}
        />
      )}

      {phase === 'solo_game' && (
        <RouteErrorBoundary name="SoloGame">
        <SoloGame
          key={soloKey}
          subject={journeyContext ? journeyContext.subject.id : soloSubject}
          username={username}
          difficulty={journeyContext ? undefined : difficulty}
          onBack={journeyContext
            ? () => { setJourneyReentry({ pct: null, subject: journeyContext.subject }); setJourneyContext(null); setPhase('journey'); }
            : handleReturnHome}
          onTryAgain={journeyContext       ? undefined : handleSoloTryAgain}
          onBackToTopics={(!journeyContext && trainingTopic) ? handleBackToTopics : undefined}
          topicId={journeyContext          ? undefined : trainingTopic?.topicId}
          questionsUrl={journeyContext?.questionsUrl || trainingTopic?.questionsUrl}
          onComplete={journeyContext       ? handleJourneyComplete : (trainingTopic ? handleTrainingComplete : undefined)}
          levelLabel={journeyContext?.levelLabel}
          studySubjectName={journeyContext?.subject?.name || null}
          isJourney={!!journeyContext}
          // Free practice: every question must be rated before moving on.
          journeyMustRate={!!journeyContext?.freePractice}
          // Journey's "In order" means as authored, options included. Every
          // other mode keeps the anti-memorisation shuffle.
          shuffleOptions={journeyContext?.questionOrder !== 'sequential'}
        />
        </RouteErrorBoundary>
      )}

      {phase === 'journey' && (
        <RouteErrorBoundary name="JourneyMode">
        <JourneyMode
          username={username}
          onBack={() => setPhase('story_menu')}
          onHome={() => { window.location.href = '/dashboard'; }}
          onPlayLevel={handlePlayJourneyLevel}
          journeyReentry={journeyReentry}
          onReentryConsumed={() => setJourneyReentry(null)}
          initialTrack={journeyTrack}
        />
        </RouteErrorBoundary>
      )}

      {phase === 'tower' && (
        <RouteErrorBoundary name="TowerMode">
        <TowerMode
          username={username}
          onBack={() => setPhase('play_page')}
        />
        </RouteErrorBoundary>
      )}

      {/* Training Grounds is under development: ?training=1 links, topic
          shortcuts and back-navigation all reach this phase, so it is closed
          here rather than only on the Choose Your Path card. */}
      {phase === 'training_grounds' && TRAINING_GROUNDS_LOCKED && (
        <div className="ms-screen">
          <button className="ms-back-btn" onClick={() => setPhase('mode_split')}>← Back</button>
          <div className="tg-locked">
            <div className="tg-locked-icon" aria-hidden="true">🎯</div>
            <h1 className="tg-locked-title">Training Grounds</h1>
            <p className="tg-locked-badge">Under development</p>
            <p className="tg-locked-sub">This mode isn&apos;t available yet. Check back soon.</p>
          </div>
        </div>
      )}
      {phase === 'training_grounds' && !TRAINING_GROUNDS_LOCKED && (
        <RouteErrorBoundary name="TrainingGrounds">
        <TrainingGrounds
          user={user}
          onBack={() => setPhase(tgReturnPhase)}
          onStartPractice={handleStartTrainingPractice}
          initialSubject={tgInitialSubject}
          onInitialConsumed={() => setTgInitialSubject(null)}
        />
        </RouteErrorBoundary>
      )}

      {/* Real level-up celebration — see the game_over handler above. No
          reward chips: nothing in the payload reports per-level rewards, and
          inventing numbers would be worse than omitting them. */}
      {/* Guest welcome — plays after the name is confirmed, before mode_split. */}
      {guestWelcome && (
        <WelcomeOverlay username={guestWelcome} onDone={finishGuestLogin} />
      )}

      {levelUpTo != null && (
        <LevelUpOverlay
          level={levelUpTo}
          username={user?.username || username}
          onClose={() => setLevelUpTo(null)}
        />
      )}
      </div>
    </Suspense>
  );
}
