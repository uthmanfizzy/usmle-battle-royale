import { wordCount, lengthOf as trackerLength } from '../questionLength.mjs';
export { wordCount };
export const weak = ['knowledge_gap', 'careless_miss', 'lucky_guess', 'somewhat_know'];
export const lengths = [
  ['short', 'Short', '1–40 words'],
  ['medium', 'Medium', '41–100 words'],
  ['long', 'Long', '101+ words'],
];
export const clean = x => typeof x === 'string' ? x.replace(/\*\*|==/g, '').trim() : '';
export const lengthOf = n => {
  const kind = trackerLength(n);
  return kind === 'quick' ? 'short' : kind;
};

export function prepare(rows) {
  const seen = new Set(), items = [];
  let missing = 0;
  for (const row of rows) {
    const key = row.mode + ':' + row.id;
    // All feeds return the latest rating first. Never reintroduce an older miss.
    if (seen.has(key)) continue;
    seen.add(key);
    if (!weak.includes(row.rating)) continue;
    const q = clean(row.q), a = clean(row.a);
    if (!q || !a || !row.mode || row.id == null) { missing++; continue; }
    const words = wordCount([q, row.labs]);
    items.push({ ...row, q, a, key, words, length: lengthOf(words) });
  }
  return { items, missing };
}

export function filterItems(items, {ratings, sizes, min, max, query}) {
  const needle = query.trim().toLowerCase();
  return items.filter(i => ratings.includes(i.rating) && sizes.includes(i.length)
    && (!min || i.words >= Number(min)) && (!max || i.words <= Number(max))
    && (!needle || [i.system, i.topic, i.q].join(' ').toLowerCase().includes(needle)));
}

function shuffle(list, random) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function byMode(items) {
  const pools = new Map();
  for (const item of items) {
    if (!pools.has(item.mode)) pools.set(item.mode, []);
    pools.get(item.mode).push(item);
  }
  return pools;
}

// Caps are ceilings. Equal mixing redistributes unused places to banks with cards left.
export function mix(pools, excluded, caps, size, balanced, random = Math.random) {
  const bags = [];
  for (const [mode, rows] of pools) {
    if (excluded.includes(mode)) continue;
    const cap = caps[mode];
    const bag = shuffle(rows, random).slice(0, cap === '' || cap == null ? rows.length : Number(cap));
    if (bag.length) bags.push(bag);
  }
  if (!balanced) return shuffle(bags.flat(), random).slice(0, size);
  const block = [];
  while (block.length < size && bags.length) {
    for (const bag of shuffle(bags, random)) {
      if (block.length === size) break;
      block.push(bag.pop());
      if (!bag.length) bags.splice(bags.indexOf(bag), 1);
    }
  }
  return shuffle(block, random);
}

// Never invent distractors or guess a key. Keep letter-dependent choices in source order.
export function choices(item, random = Math.random) {
  if (!Array.isArray(item.options) || item.options.length < 2) return [];
  const list = item.options.map((s, i) => ({ text:clean(s), i }));
  if (list.some(o => !o.text) || !list.some(o => o.text === item.a)
      || new Set(list.map(o => o.text.toLowerCase())).size !== list.length) return [];
  return item.fixed || item.scan || list.some(o => /\b(?:above|below|both [A-H] and [A-H])\b/i.test(o.text))
    ? list : shuffle(list, random);
}

export function ratingRequest({mode, id, store}, rating) {
  const key = encodeURIComponent(id);
  if (store === 'medworld') return ['/api/medworld-questions/' + key + '/rate', {rating}];
  if (mode === 'journey' || mode === 'journey_boss') {
    return ['/api/journey-questions/' + key + '/rate', {rating, source: mode === 'journey_boss' ? 'boss' : 'journey'}];
  }
  if (mode === 'anki') return ['/api/anki/cards/' + key + '/rate', {rating}];
  if (mode === 'hy_flashcards') return ['/api/hy-flashcards/' + key + '/rate', {rating}];
  if (mode === 'amboss_qbank') return ['/api/amboss-qbank/rate', {question_id:id, rating}];
  return ['/api/fa-ratings', {mode, question_id:id, rating}];
}

// Keep the exam boundary ahead of every count, cap and block draw.
const stepOne = new Set([
  'journey', 'journey_boss', 'fa_images', 'medworld', 'uw_concise', 'mw_rapid',
  'medrx', 'medrx_rapid', 'amboss_qbank', 'amboss_200', 'amboss_200_concepts',
  'amboss_ethics', 'kaplan_ethics', 'mehlman_rapid_fire', 'hy_diseases',
  'hy_diseases_rapid', 'hy_pathology', 'hy_pathology_rapid', 'hy_pharmacology',
  'hy_pharmacology_rapid', 'hy_bigotry', 'hy_risk', 'hy_anatomy', 'hy_prognosis',
]);
const stepTwo = new Set([
  'inner_circle', 'inner_circle_ca', 'inner_circle_ch', 'fa_algorithms', 'fa_journey',
  'divine_intervention', 'cms_forms', 'nbme_images', 'hy_next_step', 'hy_screening',
  'mehlman_rapid_fire_step2',
]);

export function matchesExam({mode, id, step, deckStep}, exam) {
  switch (mode) {
    case 'fa_hy_qs': return step === exam;
    case 'anki': return deckStep === 'both' || deckStep === 'step' + exam;
    case 'past_usmle': return String(id).startsWith('s' + exam + '-');
    case 'nbme_forms': return String(id).startsWith('nbme-s1-') === (exam === 1);
    case 'hy_words': return String(id).startsWith('hyw2_') === (exam === 2);
    case 'mehlman_recall':
    case 'clinical': return true;
    default: return (exam === 1 ? stepOne : stepTwo).has(mode);
  }
}
