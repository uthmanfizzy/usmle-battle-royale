import { getIdentity } from '../auth';

export const RATINGS = [
  { key: 'knowledge_gap', label: 'Knowledge Gap', icon: '🧠', weight: 4 },
  { key: 'careless_miss', label: 'Careless Miss', icon: '😅', weight: 3 },
  { key: 'lucky_guess', label: 'Lucky Guess', icon: '🍀', weight: 2 },
  { key: 'somewhat_know', label: 'Somewhat Know', icon: '🤔', weight: 1 },
  { key: 'fully_understood', label: 'Fully Understood', icon: '✅', weight: 0 },
  { key: 'long_term_memory', label: 'Long-term Memory', icon: '🗄️', weight: 0 },
];
function storageKey(username) {
  const identity = getIdentity();
  if (!identity) throw new Error('Identity unavailable');
  return 'ssp_ratings_v1:' + (identity === 'visitor' ? 'guest:' + username : identity);
}

function read(username) {
  return JSON.parse(localStorage.getItem(storageKey(username)) || '{}');
}

export function sprintRatings(username) {
  try {
    return Object.values(read(username)).filter(r => r?.id && RATINGS.some(c => c.key === r.rating));
  } catch { return []; }
}

export function rateSprint(username, item, rating) {
  const rows = read(username);
  rows[item.id] = {
    mode: 'system_sprint', id: item.id, rating, at: new Date().toISOString(),
    system: item.system?.name || 'Psychosis', topic: item.topic,
    q: item.question, a: item.options[item.correctIndex],
  };
  localStorage.setItem(storageKey(username), JSON.stringify(rows));
}
