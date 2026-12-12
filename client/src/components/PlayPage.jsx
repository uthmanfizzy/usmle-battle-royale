import { useState, useEffect, Fragment } from 'react';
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
import SERVER_URL from '../serverUrl';

// Where a duel can draw its questions from. The ids are game_modes tags and
// are whitelisted server-side — this list is the menu, not the authority.
const DUEL_JOURNEY = 'first_aid_journey';

const DUEL_SOURCES = [
  // "Whatever this mode normally plays" — the default everywhere except a
  // duel, whose own pool is listed next and is what it has always drawn from.
  { id: 'default',            label: "This mode's own questions" },
  { id: 'pvp_duel',           label: 'PvP Arenas pool' },
  { id: DUEL_JOURNEY,         label: 'First Aid Journey' },
  { id: 'medworld',   label: 'Medworld' },
  { id: 'mehlman_rapid_fire', label: 'Mehlman Rapid Fire' },
  { id: 'saudi_mle',          label: 'Saudi MLE' },
  { id: 'ore_lds',            label: 'ORE / LDS' },
  { id: 'oet',                label: 'OET' },
  { id: 'clinical',           label: 'Clinical' },
  { id: 'amboss_200_concepts', label: 'Amboss 200 Concepts' },
  { id: 'medrx',              label: 'MedRx' },
  // The HY Fun Qbanks (server/hyfun). Offered in a Medathon only for now.
  { id: 'hy_diseases',        label: 'HY Diseases',     modes: ['medathon'] },
  { id: 'hy_pathology',       label: 'HY Pathology',    modes: ['medathon'] },
  { id: 'hy_pharmacology',    label: 'HY Pharmacology', modes: ['medathon'] },
  { id: 'battle_royale',      label: 'Battle Royale pool' },
  { id: 'all',                label: 'Everything' },
];

const GAME_MODES = [
  {
    id: 'battle_royale',
    name: 'BATTLE ROYALE',
    icon: '💀',
    shortDesc: 'Last doctor standing wins',
    meta: 'Multiplayer',
    // The arena skin: a colour per mode, and three facts that are true of it.
    accent: '220, 62, 48',
    tagline: 'Lives on the line',
    facts: ['3 lives', 'Sudden death', 'Last one standing'],
    // Default state when an admin has set nothing for this mode. Admin config
    // still wins either way, so a mode can be opened from /admin without a
    // deploy.
    comingSoon: true,
    longDescription: 'Drop into the medical arena. Wrong answers cost lives. Outlast every other player through skill and knowledge. Strategy and speed will lead you to victory.',
    supportsSolo: false,
  },
  {
    id: 'speed_race',
    name: 'SPEED RACE',
    icon: '⚡',
    shortDesc: 'First to 20 correct answers wins',
    meta: 'Multiplayer',
    accent: '86, 170, 235',
    tagline: 'Pure pace',
    facts: ['20 correct', 'No lives', 'Fastest wins'],
    longDescription: 'Race against the clock and your opponents. Answer 20 questions correctly as fast as possible. No lives lost, just pure speed and accuracy.',
    supportsSolo: false,
  },
  {
    id: 'scan_master',
    name: 'SCAN MASTER',
    icon: '🔬',
    shortDesc: 'Identify conditions from high-yield images',
    meta: 'Solo or 2–20 players',
    accent: '0, 184, 148',
    tagline: 'Read the film',
    facts: ['Pick your systems', 'Speed points', 'Streak bonus'],
    longDescription: 'High-yield USMLE images — ECGs, X-rays, histology, smears and skin. Pick the systems, read each image and choose the answer before the clock runs out. Play solo, or race friends: fast right answers and streaks earn the most points.',
    supportsSolo: false,
  },
  {
    id: 'minigame_haven',
    name: 'MINIGAME HAVEN',
    icon: '🎮',
    shortDesc: 'Read the curves of the heart.',
    meta: 'Solo or 2–20 players',
    accent: '172, 142, 255',
    tagline: 'Cardiology arcade',
    facts: ['5 games', 'Mixed marathon', 'Timed or practice'],
    longDescription: 'Read pressure–volume loops, trace electrical signals and predict changes in blood flow. Play solo, quick join a public game or invite friends to a private lobby. Every answer unlocks an interactive diagram.',
    href: '/minigame-haven',
    enterLabel: 'Enter Minigame Haven ›',
    supportsSolo: true,
  },
  {
    id: 'clue_ladder',
    name: 'CLUE LADDER',
    icon: '🪜',
    shortDesc: 'Name the disease in the fewest clues',
    meta: 'Solo or 2–20 players',
    accent: '245, 185, 63',
    tagline: 'Vague to obvious',
    facts: ['Six clues a case', 'Wrong guess = next clue', 'Fewest attempts wins'],
    longDescription: 'Each case opens with a brief, vague history. Guess the diagnosis — every wrong guess unlocks a sharper clue. Whoever names it in the fewest attempts wins. Reproductive, Hematology, Gastrointestinal, Endocrine and Immunology, every disease in First Aid, with a study note after each case.',
    supportsSolo: false,
  },
  {
    // Rapid-fire HY questions on one system, own bank (server/systemsprint)
    // and own lobby settings (SystemSprintLobby): system, exam focus, length.
    id: 'system_sprint',
    name: 'PSYCHOSIS',
    icon: '🌀',
    shortDesc: 'Rapid-fire HY questions in a neon cyber ward',
    meta: 'Solo or 2–20 players',
    accent: '255, 63, 216',
    tagline: 'No skips. No mercy.',
    facts: ['20 s a question', 'Step 1 · Step 2 CK · Both', 'Skip what you did today'],
    longDescription: 'Pick a system and race through rapid-fire high-yield questions on every part of it. Tailor the run to Step 1, Step 2 CK, or the questions both exams ask, and leave out questions you already did today or since a date you choose. Twenty seconds a question with no skipping: the answer shows when everyone has locked in or the clock runs out. Most correct answers wins. Psychiatry and Musculoskeletal are open now.',
    supportsSolo: false,
  },
  {
    id: 'buzz_fun',
    name: 'BUZZ FUN',
    icon: '🧠',
    shortDesc: 'Buzzwords, triads & classic HY facts',
    meta: 'Solo or multiplayer',
    accent: '230, 126, 34',
    tagline: 'Buzz first',
    facts: ['15s a card', 'Biochem · Immuno · Endo', 'Solo or race'],
    longDescription: 'Quick-fire flash cards of the buzzwords every exam leans on — Biochemistry, Immunology and Endocrinology: vitamins, storage diseases, immunodeficiencies, autoantibodies, thyroid, adrenal, diabetes and more — with a few high-yield points after every card. Fast answers, the first right buzz and streaks earn the most honey. Fifteen seconds a card; play solo (with pause) or race friends. Pick systems and topics in the lobby, or play them all mixed.',
    supportsSolo: false,
  },
  {
    id: 'medathon',
    name: 'MEDATHON',
    icon: '🏁',
    shortDesc: 'Race the whole of medicine, system by system.',
    meta: 'Multiplayer',
    accent: '214, 161, 63',
    tagline: 'The long race',
    facts: ['15 systems', '5 each', 'Speed bonus'],
    longDescription: 'Fifteen systems, five questions each, Cardio to Microbiology. Everyone races the same run at their own pace, and the faster you answer the bigger the bonus. Watch the field move on the live track. Right or wrong only — no explanations until the finish.',
    supportsSolo: false,
  },
  {
    // Free recall, scored by rarity. It has its own bank of topics and its
    // own lobby settings (MedJinxLobby) rather than the question sources the
    // other modes choose between.
    id: 'medjinx',
    name: 'MEDJINX',
    icon: '🧪',
    shortDesc: 'Name what goes with it. Rare answers pay.',
    meta: '2–20 players',
    accent: '155, 226, 45',
    tagline: 'Know what they overlook',
    facts: ['Typed answers', 'Rarity scoring', 'Open & clinical'],
    longDescription: 'A condition or a clinical vignette goes up, and everyone types as many correct associations as they can before the clock runs out. Each answer is worth its rarity — 1,000 for the obvious up to 8,000 for the obscure — shared between everyone who gave it. Then the whole answer bank is laid out and explained.',
    supportsSolo: false,
  },
  {
    // The trivia board: roll, move round a 36-space board, and win a wedge
    // by answering correctly on a subject's headquarters — cardiology,
    // neurology, pharmacology, microbiology, biochemistry, biostatistics.
    // All six, then a final question, wins. The server and the board UI
    // (TriviaGame / TriviaBoard) were already built; this is its card.
    id: 'trivia_pursuit',
    name: 'USMLE MEDICAL TRIVIA',
    icon: '🎲',
    shortDesc: 'Roll, move, and win all six subject wedges.',
    meta: 'Multiplayer',
    accent: '232, 84, 160',
    tagline: 'Six wedges to win',
    facts: ['6 subjects', 'Roll & move', 'Final question'],
    longDescription: 'Roll the dice and move round the board. Land on a subject’s headquarters — cardiology, neurology, pharmacology, microbiology, biochemistry or biostatistics — and answer correctly to win its wedge. Collect all six, then answer one final question to win.',
    supportsSolo: false,
  },
  {
    // Two-player rapid fire (moved here from Story Mode): one reads a card
    // out, the other answers aloud, the reader rates it. It has its own page
    // and lobby (/hy-blitz, with its own Step 1 / Step 2 CK switch), so the
    // card opens that page instead of selecting a battlefield.
    id: 'hy_blitz',
    name: 'HY BLITZ',
    icon: '⚡',
    shortDesc: 'One asks, one answers out loud.',
    meta: '2+ players',
    accent: '255, 196, 0',
    tagline: 'Rapid fire with a friend',
    facts: ['Step 1 & Step 2 CK', 'Answer out loud', 'Buzzer race with 3+'],
    longDescription: 'Rapid-fire high-yield cards with a friend. One reads the card, the other answers out loud, and the reader rates it. With three or more it becomes a buzzer race. Step 1 draws from Medworld, Step 2 CK from Inner Circle.',
    href: '/hy-blitz',
    enterLabel: 'Enter HY Blitz ›',
    supportsSolo: false,
  },
  {
    // A neon pixel dungeon on its own pages (client/public/clinical-dungeon):
    // the title screen, then the 2v2 quiz battle arena it opens from its
    // Online menu. Questions come from /api/clinical-dungeon/questions.
    id: 'clinical_dungeon',
    name: 'CLINICAL DUNGEON',
    icon: '🫀',
    shortDesc: '2v2 quiz battles in a neon pixel dungeon.',
    meta: '2V2',
    accent: '79, 246, 255',
    tagline: 'Answer, charge, strike',
    facts: ['2v2 battle', 'Mana from answers', '15 s a question'],
    longDescription: 'Pick your front fighter and team up for a 2v2 battle in the Neon Healer’s Terrace. Every right answer charges your team’s mana. Harder questions charge more. Spend it on a move and choose which enemy takes the hit. A wrong answer lets the other team strike back. Knock out both rivals to win.',
    href: `/clinical-dungeon/index.html?server=${encodeURIComponent(SERVER_URL)}`,
    enterLabel: 'Enter the dungeon ›',
    supportsSolo: false,
  },
  {
    // Real, live 1v1 mode (Phase 4a). Card copy follows the Deploy mockup's
    // "PvP Arenas" treatment; kept ALL-CAPS to match the five sibling names.
    id: 'pvp_duel',
    name: 'PVP ARENAS',
    icon: '⚔️',
    shortDesc: 'Duel rival healers in ranked combat.',
    meta: '1V1',
    accent: '155, 89, 182',
    tagline: 'One on one',
    facts: ['100 HP', 'First answer strikes', 'Auto-start'],
    longDescription: 'Face a single opponent in a duel of knowledge. Both of you see the same question — whoever answers correctly first strikes the other for 5 damage. Reduce your rival from 100 HP to zero to claim victory. The duel begins the moment your opponent arrives.',
    supportsSolo: false,
  },
];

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
  const [gameModesConfig, setGameModesConfig] = useState({});
  // Every system a duel could be narrowed to. Fetched once and only when a
  // duel lobby is actually open — the rest of this page has no use for it.
  const [subjects, setSubjects] = useState([]);
  // Chapters, for a duel drawn from the First Aid Journey. Fetched only when
  // that source is actually chosen — it is one of several, and most duels
  // never need the list.
  const [chapters, setChapters] = useState([]);
  const [playBgImage, setPlayBgImage] = useState(() => cachedImageMap('play').play_page_background || '');
  const [lobbyCode, setLobbyCode] = useState('');
  // MedJinx has a front door of its own (MedJinxHome): clicking its card
  // opens that page instead of only selecting it. `jinxQuick` is a Quick
  // Play in flight — a room has been asked for and, once it exists, gets
  // two bots and starts without the host touching the lobby.
  const [jinxHome, setJinxHome] = useState(false);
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
    // Not cleared on cleanup: clearing the flag above re-runs this effect,
    // and a cleanup here would cancel the very start it had just scheduled.
    setTimeout(() => onStartGame(), 450);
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
    setTimeout(() => onStartGame(), 600);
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

  // Never sit on a battlefield that isn't open. The default selection is made
  // before the admin config arrives, and Battle Royale — the default — is one
  // of the modes currently marked coming soon, so without this the page could
  // open with a locked mode selected and Deploy would act on it.
  useEffect(() => {
    const open = (m) => gameModesConfig[m.id]?.enabled ?? !m.comingSoon;
    const current = GAME_MODES.find(m => m.id === selectedMode);
    // A mode with no tile (Story Mode's AnKing) is not ours to second-guess.
    if (!current || open(current)) return;
    const first = GAME_MODES.find(m => !m.href && open(m));
    if (first) setSelectedMode(first.id);
  }, [gameModesConfig, selectedMode]);

  // Fetch game-modes config (drives the COMING SOON state per admin settings)
  // and the optional page background image.
  useEffect(() => {
    async function loadConfigs() {
      try {
        const res = await authFetch('/api/game-settings');
        const data = await res.json();
        setGameModesConfig(data.game_modes_config || {});
        rememberImageMap('play', { play_page_background: data.play_page_background || '' });
        setPlayBgImage(data.play_page_background || '');
      } catch (err) {
        console.error('Failed to load configs:', err);
      }
    }
    loadConfigs();
  }, []);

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

  useEffect(() => {
    // Every mode can be narrowed by system now, so the list is fetched for
    // any open lobby rather than only for a duel.
    if (!lobbyId || subjects.length) return undefined;
    let cancelled = false;
    authFetch('/api/subjects')
      .then(r => r.json())
      .then(d => {
        if (cancelled) return;
        // Only the ones that are switched on. /api/subjects returns the
        // inactive ones too (sorted after the active ones), and the first
        // version of this filter only dropped an explicit `false` — so a
        // row with no value at all, which the rest of the app treats as off,
        // was still being offered as something to duel over.
        //
        // Truthiness, to match how every other screen reads this column.
        const list = (d?.subjects || [])
          .filter(x => x && x.id && x.active)
          .map(x => ({ id: String(x.id).toLowerCase(), name: x.name || x.id }));
        setSubjects(list);
      })
      .catch(() => { /* the duel still plays, it just cannot be narrowed */ });
    return () => { cancelled = true; };
  }, [lobbyId, subjects.length]);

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

  // A duel keeps its own pool as the default; every other mode defaults to
  // the questions it has always played.
  const isDuel = lobbyGameMode === 'pvp_duel';
  // Buzz Fun plays only its own cards, so its lobby has no "Questions from"
  // and offers only the systems it actually has cards for.
  const isBuzz = lobbyGameMode === 'buzz_fun';
  // Buzz Fun can be played alone; every other mode needs a second player.
  // Buzz Fun and Clue Ladder can be played alone (the server agrees: minPlayersFor).
  const minPlayers = isBuzz || lobbyGameMode === 'clue_ladder' || lobbyGameMode === 'system_sprint' ? 1 : 2;
  // Topics picked, in order, as "subject::Topic" keys.
  const buzzTopics = Array.isArray(duelOptions?.topics) ? duelOptions.topics : [];
  const playerCount = lobbyPlayers?.length || 1;
  const duelSource = duelOptions?.source || (isDuel ? 'pvp_duel' : 'default');
  const duelIsJourney = duelSource === DUEL_JOURNEY;

  useEffect(() => {
    if (!duelIsJourney || chapters.length) return undefined;
    let cancelled = false;
    authFetch('/api/journey-chapters')
      .then(r => r.json())
      .then(d => {
        if (cancelled) return;
        setChapters((d?.chapters || []).filter(c => c && c.id));
      })
      .catch(() => { /* the duel still plays; it just cannot be narrowed */ });
    return () => { cancelled = true; };
  }, [duelIsJourney, chapters.length]);

  const chapterName = (id) => chapters.find(c => c.id === id)?.name || 'that chapter';

  // ── Narrowing a Journey match: subject → chapter → level ────────────────
  //
  // Chapters carry their subject, so one fetch of the whole list is also the
  // list of subjects — and the reason the chapter row needed this in the
  // first place is that chapter NAMES repeat across subjects. Six chapters
  // called "Embryology", one per subject, are indistinguishable in a flat
  // list; inside their subject they are obvious.
  const journeySubject = duelOptions?.journeySubject || null;
  const journeyChapterId = duelOptions?.chapterId || null;

  const journeySubjects = (() => {
    const seen = new Map();
    for (const c of chapters) {
      const id = String(c.subject || '').toLowerCase();
      if (!id || seen.has(id)) continue;
      seen.set(id, subjects.find(s => s.id === id)?.name
        || id.replace(/[_-]+/g, ' ').replace(/\b\w/g, ch => ch.toUpperCase()));
    }
    return [...seen].map(([id, name]) => ({ id, name }));
  })();

  // Only the chosen subject's chapters. No subject chosen is every chapter,
  // which is what the whole Journey means here.
  const journeyChapters = journeySubject
    ? chapters.filter(c => String(c.subject || '').toLowerCase() === journeySubject)
    : chapters;

  // Levels of the chosen chapter. Fetched only once a chapter is picked —
  // there is no such thing as "the levels" without one, and the endpoint
  // says so by returning nothing.
  const [levels, setLevels] = useState([]);
  useEffect(() => {
    if (!duelIsJourney || !journeyChapterId) { setLevels([]); return undefined; }
    let cancelled = false;
    authFetch(`/api/journey-levels?chapter_id=${encodeURIComponent(journeyChapterId)}`)
      .then(r => r.json())
      .then(d => { if (!cancelled) setLevels((d?.levels || []).filter(l => l && l.id)); })
      .catch(() => { if (!cancelled) setLevels([]); });
    return () => { cancelled = true; };
  }, [duelIsJourney, journeyChapterId]);

  const levelName = (id) => levels.find(l => l.id === id)?.name || 'that level';

  // Choosing higher up clears what was chosen below it: a chapter from
  // another subject, or a level from another chapter, would silently decide
  // the match while the screen showed the subject the host actually picked.
  const pickJourneySubject = (id) =>
    onDuelOptions?.({ ...duelOptions, journeySubject: id, chapterId: null, levelId: null });
  const pickJourneyChapter = (id) =>
    onDuelOptions?.({ ...duelOptions, chapterId: id, levelId: null });

  // What the host has narrowed to, always an array so the chips below can
  // treat "nothing chosen" and "field missing" the same way.
  const duelSubjects = Array.isArray(duelOptions?.subjects) ? duelOptions.subjects : [];
  // A system's name for the player who did NOT choose it. Falls back to the
  // id, tidied, if the list has not arrived.
  const subjectName = (id) => subjects.find(x => x.id === id)?.name
    || String(id).replace(/[_-]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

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
            <div className="arena-grid">
              {GAME_MODES
                // Admin config wins; a mode it says nothing about falls back
                // to its own comingSoon flag. Playable modes first, the
                // locked ones at the end of the wall.
                .map(mode => ({ mode, isEnabled: gameModesConfig[mode.id]?.enabled ?? !mode.comingSoon }))
                .sort((a, b) => Number(b.isEnabled) - Number(a.isEnabled))
                .map(({ mode, isEnabled }, i) => {
                const active = selectedMode === mode.id;
                return (
                  <button
                    type="button"
                    key={mode.id}
                    data-mode={mode.id}
                    className={`arena-card${active ? ' is-active' : ''}${isEnabled ? '' : ' is-locked'}`}
                    style={{ '--ac': mode.accent || '214, 161, 63', '--d': `${0.06 * i}s` }}
                    onClick={() => {
                      if (!isEnabled) return;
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
                    disabled={!isEnabled}
                    title={isEnabled ? mode.longDescription : `${mode.name} is locked — coming soon`}
                  >
                    <span className="arena-card-art" aria-hidden="true" />
                    <span className="arena-card-sheen" aria-hidden="true" />
                    <span className="arena-card-rail" aria-hidden="true" />
                    {/* Locked is said with a badge, not by draining the card's
                        colour — greying five of six made the whole wall look
                        like one repeated card. */}
                    <span className="arena-card-mark" aria-hidden="true">{mode.icon}</span>
                    {!isEnabled && (
                      <span className="arena-card-lockveil" aria-hidden="true">
                        <span className="arena-card-lockbadge">
                          <span className="arena-card-lockicon">🔒</span>
                          <span>Locked</span>
                        </span>
                        <span className="arena-card-lockribbon">Coming soon</span>
                      </span>
                    )}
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
                      {!isEnabled
                        ? <><span aria-hidden="true">🔒</span> Coming soon</>
                        : mode.href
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
            <div className="arena-deploy">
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
            </div>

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

      {/* ── PVP MATCHMAKING OVERLAY ────────────────────────────────────────
          Replaces the lobby panel for a PvP Arenas quick join: the duel
          auto-starts the moment a second player arrives, so the lobby's
          code/start-button UI is never actionable in that flow anyway. */}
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
              <div className="lobby-code-box">
                <span className="lobby-code-text">{lobbyId}</span>
                <button
                  className="lobby-copy-btn"
                  onClick={() => {
                    navigator.clipboard.writeText(lobbyId);
                  }}
                >
                  Copy
                </button>
              </div>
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

            {/* ── The duel's own settings ──────────────────────────────
                Shown in every duel lobby, editable only by the host: the
                player who JOINS needs to know what they are walking into as
                much as the host needs to choose it. A duel is the one mode
                where the pool is a real decision — the others draw from the
                general bank by design.

                MedJinx is the exception to all of it: its own bank, its own
                settings, and none of the rows below mean anything to it. */}
            {lobbyGameMode === 'medjinx' ? (
              <MedJinxLobby isHost={isHost} options={medjinxOptions} onChange={onMedjinxOptions} />
            ) : lobbyGameMode === 'scan_master' ? (
              <ScanMasterLobby isHost={isHost} options={scanOptions} onChange={onScanOptions} />
            ) : lobbyGameMode === 'clue_ladder' ? (
              <ClueLadderLobby isHost={isHost} options={clOptions} onChange={onClOptions} />
            ) : lobbyGameMode === 'system_sprint' ? (
              <SystemSprintLobby isHost={isHost} options={ssOptions} onChange={onSsOptions} username={username} />
            ) : isBuzz ? (
              <BuzzFunLobby isHost={isHost} options={duelOptions} onChange={onDuelOptions} subjects={buzzSubjects} medworldSubjects={buzzMedworldSubjects} />
            ) : (
              <div className="lobby-duel-section">
                <p className="lobby-duel-title">
                  {isHost ? (isDuel ? 'Duel settings' : 'Match settings') : 'The host has set'}
                </p>

                {!isBuzz && (
                <div className="lobby-duel-row">
                  <span className="lobby-duel-label">Questions from</span>
                  {isHost ? (
                    <select
                      className="lobby-duel-select"
                      value={duelSource}
                      onChange={(e) => onDuelOptions?.({ ...duelOptions, source: e.target.value })}
                    >
                      {DUEL_SOURCES.filter(s => !s.modes || s.modes.includes(lobbyGameMode)).map(s => (
                        <option key={s.id} value={s.id}>{s.label}</option>
                      ))}
                    </select>
                  ) : (
                    <span className="lobby-duel-value">
                      {DUEL_SOURCES.find(s => s.id === duelSource)?.label}
                    </span>
                  )}
                </div>
                )}

                {/* ── Which way through the Journey ──────────────────────
                    The Journey has two question sets over the same chapters:
                    Thorough, everything written, and Rapid, the short one.
                    A match drawn from it has to say which, or it would be
                    drawing from whichever one happened to be the default. */}
                {duelIsJourney && (
                  <div className="lobby-duel-row">
                    <span className="lobby-duel-label">Question set</span>
                    {isHost ? (
                      <div className="lobby-duel-choice">
                        <button
                          type="button"
                          className={`lobby-duel-chip${(duelOptions?.journeyTrack || 'full') === 'full' ? ' is-on' : ''}`}
                          onClick={() => onDuelOptions?.({ ...duelOptions, journeyTrack: 'full' })}
                        >
                          📖 Thorough
                        </button>
                        <button
                          type="button"
                          className={`lobby-duel-chip${duelOptions?.journeyTrack === 'rapid' ? ' is-on' : ''}`}
                          onClick={() => onDuelOptions?.({ ...duelOptions, journeyTrack: 'rapid' })}
                        >
                          ⚡ Rapid
                        </button>
                      </div>
                    ) : (
                      <span className="lobby-duel-value">
                        {duelOptions?.journeyTrack === 'rapid' ? 'Rapid — the short set' : 'Thorough — the full set'}
                      </span>
                    )}
                  </div>
                )}

                {/* How a duel is won, how long it runs, whether the ability
                    dock and the explanations appear — all of it is duel
                    machinery. The other modes have their own rules and only
                    share the question-source part above. */}
                {isDuel && (
                <div className="lobby-duel-row">
                  <span className="lobby-duel-label">Won by</span>
                  {isHost ? (
                    <div className="lobby-duel-choice">
                      <button
                        type="button"
                        className={`lobby-duel-chip${(duelOptions?.winBy || 'hp') === 'hp' ? ' is-on' : ''}`}
                        onClick={() => onDuelOptions?.({ ...duelOptions, winBy: 'hp' })}
                      >
                        Last one standing
                      </button>
                      <button
                        type="button"
                        className={`lobby-duel-chip${duelOptions?.winBy === 'rounds' ? ' is-on' : ''}`}
                        onClick={() => onDuelOptions?.({ ...duelOptions, winBy: 'rounds' })}
                      >
                        Set questions
                      </button>
                    </div>
                  ) : (
                    <span className="lobby-duel-value">
                      {duelOptions?.winBy === 'rounds'
                        ? `${duelOptions?.rounds || 10} questions`
                        : 'Last one standing'}
                    </span>
                  )}
                </div>
                )}

                {isDuel && duelOptions?.winBy === 'rounds' && isHost && (
                  <div className="lobby-duel-row">
                    <span className="lobby-duel-label">How many</span>
                    <div className="lobby-duel-choice">
                      {[5, 10, 15, 20].map(n => (
                        <button
                          key={n}
                          type="button"
                          className={`lobby-duel-chip${(duelOptions?.rounds || 10) === n ? ' is-on' : ''}`}
                          onClick={() => onDuelOptions?.({ ...duelOptions, rounds: n })}
                        >
                          {n}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* ── Narrowing a Journey match ─────────────────────────
                    Subject, then a chapter inside it, then a level inside
                    that — each step appearing only once the one above it
                    has been made, because each only means anything inside
                    the last. This replaces the systems row rather than
                    sitting beside it: the Journey's questions carry no
                    system of their own, so narrowing by both would filter
                    every one of them out. */}
                {duelIsJourney && (
                  <div className="lobby-duel-row lobby-duel-row--stack">
                    <span className="lobby-duel-label">Subject</span>
                    {isHost ? (
                      <div className="lobby-duel-subjects">
                        <button
                          type="button"
                          className={`lobby-duel-chip${!journeySubject ? ' is-on' : ''}`}
                          onClick={() => pickJourneySubject(null)}
                        >
                          Every subject
                        </button>
                        {journeySubjects.map(sub => (
                          <button
                            key={sub.id}
                            type="button"
                            className={`lobby-duel-chip${journeySubject === sub.id ? ' is-on' : ''}`}
                            aria-pressed={journeySubject === sub.id}
                            onClick={() => pickJourneySubject(sub.id)}
                          >
                            {sub.name}
                          </button>
                        ))}
                        {journeySubjects.length === 0 && (
                          <span className="lobby-duel-value">No subjects to choose from</span>
                        )}
                      </div>
                    ) : (
                      <span className="lobby-duel-value">
                        {journeySubject
                          ? (journeySubjects.find(x => x.id === journeySubject)?.name || journeySubject)
                          : 'Every subject'}
                      </span>
                    )}
                  </div>
                )}

                {/* A chapter is a chapter OF a subject, so this waits for
                   one. Chapter names repeat across subjects — six called
                   "Embryology" in one flat list told you nothing. */}
                {duelIsJourney && journeySubject && (
                  <div className="lobby-duel-row lobby-duel-row--stack">
                    <span className="lobby-duel-label">Chapter</span>
                    {isHost ? (
                      <div className="lobby-duel-subjects">
                        <button
                          type="button"
                          className={`lobby-duel-chip${!journeyChapterId ? ' is-on' : ''}`}
                          onClick={() => pickJourneyChapter(null)}
                        >
                          Every chapter
                        </button>
                        {journeyChapters.map(c => (
                          <button
                            key={c.id}
                            type="button"
                            className={`lobby-duel-chip${journeyChapterId === c.id ? ' is-on' : ''}`}
                            aria-pressed={journeyChapterId === c.id}
                            onClick={() => pickJourneyChapter(c.id)}
                          >
                            {c.name}
                          </button>
                        ))}
                        {journeyChapters.length === 0 && (
                          <span className="lobby-duel-value">That subject has no chapters yet</span>
                        )}
                      </div>
                    ) : (
                      <span className="lobby-duel-value">
                        {journeyChapterId ? chapterName(journeyChapterId) : 'Every chapter'}
                      </span>
                    )}
                  </div>
                )}

                {/* And a level is a level OF a chapter. "All levels" is the
                   whole chapter, which is what it was before this existed. */}
                {duelIsJourney && journeyChapterId && (
                  <div className="lobby-duel-row lobby-duel-row--stack">
                    <span className="lobby-duel-label">Level</span>
                    {isHost ? (
                      <div className="lobby-duel-subjects">
                        <button
                          type="button"
                          className={`lobby-duel-chip${!duelOptions?.levelId ? ' is-on' : ''}`}
                          onClick={() => onDuelOptions?.({ ...duelOptions, levelId: null })}
                        >
                          All levels
                        </button>
                        {levels.map(l => (
                          <button
                            key={l.id}
                            type="button"
                            className={`lobby-duel-chip${duelOptions?.levelId === l.id ? ' is-on' : ''}`}
                            aria-pressed={duelOptions?.levelId === l.id}
                            onClick={() => onDuelOptions?.({ ...duelOptions, levelId: l.id })}
                          >
                            {l.name}
                          </button>
                        ))}
                        {levels.length === 0 && (
                          <span className="lobby-duel-value">That chapter has no levels yet</span>
                        )}
                      </div>
                    ) : (
                      <span className="lobby-duel-value">
                        {duelOptions?.levelId ? levelName(duelOptions.levelId) : 'All levels'}
                      </span>
                    )}
                  </div>
                )}

                {/* ── Which systems ──────────────────────────────────
                    A duel used to take whatever the pool held. Picking one
                    system makes it a cardiology duel; picking several mixes
                    exactly those; picking none is everything, which is what
                    it always was. Shown as chips rather than a multi-select
                    because "which of these am I on" has to be readable at a
                    glance by the player who did not choose it. */}
                {!duelIsJourney && (
                <div className="lobby-duel-row lobby-duel-row--stack">
                  <span className="lobby-duel-label">Systems</span>
                  {isHost ? (
                    <div className="lobby-duel-subjects">
                      <button
                        type="button"
                        className={`lobby-duel-chip${!duelSubjects.length ? ' is-on' : ''}`}
                        onClick={() => onDuelOptions?.({ ...duelOptions, subjects: [] })}
                      >
                        Everything
                      </button>
                      {(isBuzz ? (buzzSubjects || []) : subjects).map(sub => {
                        const nextSubjects = duelSubjects.includes(sub.id)
                          ? duelSubjects.filter(x => x !== sub.id)
                          : [...duelSubjects, sub.id];
                        const on = duelSubjects.includes(sub.id);
                        return (
                          <button
                            key={sub.id}
                            type="button"
                            className={`lobby-duel-chip${on ? ' is-on' : ''}`}
                            aria-pressed={on}
                            onClick={() => onDuelOptions?.({
                              ...duelOptions,
                              subjects: nextSubjects,
                              // A topic from a system that is no longer in
                              // the match would have nothing to play.
                              ...(isBuzz ? {
                                topics: buzzTopics.filter(k => !nextSubjects.length || nextSubjects.includes(k.split('::')[0])),
                              } : {}),
                            })}
                          >
                            {sub.name}{isBuzz && sub.count ? <span className="lobby-duel-count"> · {sub.count}</span> : null}
                          </button>
                        );
                      })}
                      {(isBuzz ? !buzzSubjects : subjects.length === 0) && (
                        <span className="lobby-duel-value">Loading systems…</span>
                      )}
                    </div>
                  ) : (
                    <span className="lobby-duel-value">
                      {duelSubjects.length
                        ? duelSubjects.map(id => subjectName(id)).join(', ')
                        : 'Every system'}
                    </span>
                  )}
                </div>
                )}

                {/* ── Powers ────────────────────────────────────────────── */}
                {isDuel && (
                <div className="lobby-duel-row">
                  <span className="lobby-duel-label">Powers</span>
                  {isHost ? (
                    <div className="lobby-duel-choice">
                      <button
                        type="button"
                        className={`lobby-duel-chip${duelOptions?.powers !== false ? ' is-on' : ''}`}
                        onClick={() => onDuelOptions?.({ ...duelOptions, powers: true })}
                      >
                        On
                      </button>
                      <button
                        type="button"
                        className={`lobby-duel-chip${duelOptions?.powers === false ? ' is-on' : ''}`}
                        onClick={() => onDuelOptions?.({ ...duelOptions, powers: false })}
                      >
                        Off
                      </button>
                    </div>
                  ) : (
                    <span className="lobby-duel-value">
                      {duelOptions?.powers === false ? 'Off' : 'On'}
                    </span>
                  )}
                </div>
                )}

                {/* ── Explanations ─────────────────────────────────────── */}
                {isDuel && (
                <div className="lobby-duel-row">
                  <span className="lobby-duel-label">Explanations</span>
                  {isHost ? (
                    <div className="lobby-duel-choice">
                      <button
                        type="button"
                        className={`lobby-duel-chip${duelOptions?.explanations !== false ? ' is-on' : ''}`}
                        onClick={() => onDuelOptions?.({ ...duelOptions, explanations: true })}
                      >
                        Show them
                      </button>
                      <button
                        type="button"
                        className={`lobby-duel-chip${duelOptions?.explanations === false ? ' is-on' : ''}`}
                        onClick={() => onDuelOptions?.({ ...duelOptions, explanations: false })}
                      >
                        Skip them
                      </button>
                    </div>
                  ) : (
                    <span className="lobby-duel-value">
                      {duelOptions?.explanations === false ? 'Not shown' : 'Shown between rounds'}
                    </span>
                  )}
                </div>
                )}

                {isDuel && (
                <p className="lobby-duel-note">
                  {(duelOptions?.winBy || 'hp') === 'hp'
                    ? 'Both start on 100 HP. The first correct answer each round strikes for 5 — the duel ends when someone hits zero.'
                    : `${duelOptions?.rounds || 10} questions, then most damage dealt wins. A knockout still ends it early.`}
                </p>
                )}
                {isDuel && (
                <p className="lobby-duel-note">
                  {duelOptions?.explanations === false
                    ? 'No explanations — the next question comes straight away.'
                    : 'Either of you can call the explanation short; it moves on when you both have.'}
                  {duelOptions?.powers === false
                    ? ' The ability dock is hidden.'
                    : ' The ability dock is shown (display only for now).'}
                </p>
                )}
                {!isDuel && (
                  <p className="lobby-duel-note">
                    {isBuzz
                      ? `Buzz Fun plays its own cards${buzzSubjects?.length ? ` — ${buzzSubjects.map(x => `${x.count} ${x.name}`).join(', ')}` : ''}. Pick systems above, or leave Everything on to mix them.`
                      : duelSource === 'default'
                      ? `${lobbyModeData?.name || 'This mode'} plays its own questions. Pick another set above and the whole match is drawn from that instead.`
                      : 'Everyone in the match answers from this set. If it turns out too thin to play, the mode falls back to its usual questions.'}
                  </p>
                )}
              </div>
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
