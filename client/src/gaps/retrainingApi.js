import { authFetch } from '../auth';
import { loadGaps, loadDeckRatings, cardText } from './gaps';
import { rateSprint } from './sprintRatings';
import { weak, prepare, ratingRequest } from './retraining';

async function decks() {
  const res = await authFetch('/api/anki/decks');
  if (!res.ok) throw Error('Anki');
  const data = await res.json();
  const items = [], problems = [];
  for (const deck of data.decks || []) {
    if (!weak.some(r => deck.stats?.ratings?.[r])) continue;
    try {
      const result = await loadDeckRatings(deck);
      items.push(...result.items);
    } catch { problems.push('Anki · ' + deck.name); }
  }
  return { items, problems };
}

export async function loadRetraining() {
  const [main, extra] = await Promise.all([
    loadGaps(null, null, true),
    decks().catch(() => ({items:[], problems:['Anki']})),
  ]);
  const rows = main.items.map(row => row.mode === 'hy_flashcards'
    ? {...row, q:cardText(row.q), a:cardText(row.a)} : row);
  const result = prepare(rows.concat(extra.items));
  return {
    items: result.items, missing: result.missing + main.unavailable,
    problems: [...main.problems, ...extra.problems],
  };
}

export async function saveRating(item, rating) {
  if (item.mode === 'system_sprint') {
    rateSprint(undefined, {id:item.id, question:item.q, options:[item.a], correctIndex:0,
      system:{name:item.system}, topic:item.topic}, rating);
    return;
  }
  const [url, body] = ratingRequest(item, rating);
  const response = await authFetch(url, {method:'POST', body:JSON.stringify(body)});
  if (!response.ok || !(await response.json()).ok) throw Error('Could not save rating');
}
