import SERVER_URL from '../../serverUrl';

// Where a duel can draw its questions from. The ids are game_modes tags and
// are whitelisted server-side — this list is the menu, not the authority.
export const DUEL_JOURNEY = 'first_aid_journey';

export const DUEL_SOURCES = [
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

export const GAME_MODES = [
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
