// The games on the Online play page, for the admin panel's on/off switches.
// Admin → Online Games stores the choice in game_modes_config ({ id: { enabled } }),
// which the Play page and the server both read. A mode the admin has never set
// falls back to its default: off when it is marked comingSoon in PlayPage.jsx
// (keep ONLINE_MODES_OFF_BY_DEFAULT in server/index.js the same).
export const ONLINE_MODES = [
  { id: 'battle_royale',    name: 'Battle Royale',         icon: '💀', comingSoon: true },
  { id: 'speed_race',       name: 'Speed Race',            icon: '⚡' },
  { id: 'scan_master',      name: 'Scan Master',           icon: '🔬' },
  { id: 'minigame_haven',   name: 'Minigame Haven',        icon: '🎮' },
  { id: 'clue_ladder',      name: 'Clue Ladder',           icon: '🪜' },
  { id: 'system_sprint',    name: 'Psychosis',             icon: '🌀' },
  { id: 'buzz_fun',         name: 'Buzz Fun',              icon: '🧠' },
  { id: 'medathon',         name: 'Medathon',              icon: '🏁' },
  { id: 'medjinx',          name: 'MedJinx',               icon: '🧪' },
  { id: 'trivia_pursuit',   name: 'USMLE Medical Trivia',  icon: '🎲' },
  { id: 'hy_blitz',         name: 'HY Blitz',              icon: '⚡' },
  { id: 'clinical_dungeon', name: 'Clinical Dungeon',      icon: '🫀' },
  { id: 'pvp_duel',         name: 'PvP Arenas',            icon: '⚔️' },
];

export function isModeEnabled(config, id) {
  const set = config?.[id]?.enabled;
  if (typeof set === 'boolean') return set;
  return !ONLINE_MODES.find(m => m.id === id)?.comingSoon;
}
