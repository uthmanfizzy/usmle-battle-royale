/**
 * My knowledge gaps → ChatGPT (/my-gaps).
 *
 * loadGaps() asks the server for every question the student rated as a weak
 * recall (GET /api/gaps/mine) and fills in the question text for the banks
 * that live in client code (HY Fun banks, MW Concise, the Rapid modes);
 * the server already filled Inner Circle, FA HY Qs and Medworld. A question
 * whose text can't be found still counts toward its mode's totals.
 *
 * buildPrompt() turns that into one message for ChatGPT: who the student
 * is studying for, the rules for the tutor, the weak areas, then the
 * questions themselves (most recent and weakest first).
 */
import { authFetch } from '../auth';
import { bankLoaders } from '../hyd/banks/loaders';

export const WEAK_RATINGS = [
  { key: 'knowledge_gap', label: 'Knowledge Gap', icon: '🧠', weight: 4 },
  { key: 'careless_miss', label: 'Careless Miss', icon: '😅', weight: 3 },
  { key: 'lucky_guess', label: 'Lucky Guess', icon: '🍀', weight: 2 },
  { key: 'somewhat_know', label: 'Somewhat Know', icon: '🤔', weight: 1 },
];
const WEIGHT = Object.fromEntries(WEAK_RATINGS.map(r => [r.key, r.weight]));

export const MODE_NAMES = {
  medworld: 'Medworld Original', uw_concise: 'MW Concise', mw_rapid: 'Medworld Rapid', medrx_rapid: 'MedRx Rapid',
  inner_circle: 'Inner Circle Rapid Recall', inner_circle_ca: 'Inner Circle Clinical Application', inner_circle_ch: 'Inner Circle Challenge',
  hy_diseases: 'HY Diseases', hy_pathology: 'HY Pathology', hy_pharmacology: 'HY Pharmacology',
  hy_diseases_rapid: 'HY Diseases Rapid', hy_pathology_rapid: 'HY Pathology Rapid', hy_pharmacology_rapid: 'HY Pharmacology Rapid',
  hy_words: 'HY Words', hy_bigotry: 'HY Bigotry', hy_risk: 'Risk Factors', hy_anatomy: 'HY Anatomy', hy_screening: 'HY Screening',
  hy_prognosis: 'HY Prognosis', hy_next_step: 'Best Next Step', past_usmle: 'Past USMLE',
  fa_images: 'FA Images', fa_hy_qs: 'FA HY Qs', fa_journey: 'FA Clinical Journeys', nbme_images: 'NBME Images',
  amboss_200: 'Amboss 200 Concepts', amboss_ethics: 'Amboss HY Ethics', kaplan_ethics: 'Kaplan Ethics',
};

const plain = (s, n = 400) => {
  const t = String(s || '').replace(/\*\*|==/g, '').replace(/\s+/g, ' ').trim();
  return t.length > n ? `${t.slice(0, n - 1)}…` : t;
};

/** mode:id -> { q, a, topic, system } for the banks that live in client code. */
async function clientBanks(rows) {
  const out = new Map();
  const want = new Set(rows.map(r => r.mode));
  const add = (mode, id, v) => out.set(`${mode}:${id}`, v);
  const jobs = [];

  // Download only the banks with weak ratings.
  for (const [mode, load] of Object.entries(bankLoaders)) {
    if (!want.has(mode)) continue;
    jobs.push(load().then(({ default: bank }) => {
      const subjectName = Object.fromEntries((bank.subjects || []).map(s => [s.id, s.name]));
      for (const [subj, d] of Object.entries(bank.data || {})) {
        for (const c of d.cases || []) {
          add(bank.mode, c.id, {
            q: plain(bank.cards?.[c.id]?.s || c.s || c.q || c.stem), a: plain(c.a || c.name, 160),
            topic: c.tag || null, system: subjectName[subj] || subj,
          });
        }
      }
    }).catch(() => {}));
  }
  // Medworld Rapid.
  if (want.has('mw_rapid')) {
    jobs.push(import('../hyd/rapid').then(({ RAPID_SYSTEMS, rapidItems }) => {
      for (const s of RAPID_SYSTEMS) for (const it of rapidItems(s.id)) add('mw_rapid', it.id, { q: plain(it.q), a: plain(it.a, 160), topic: it.tag || null, system: s.name });
    }).catch(() => {}));
  }
  // MedRx Rapid.
  if (want.has('medrx_rapid')) {
    jobs.push(import('../medrx/rapid').then(({ MEDRX_RAPID_SYSTEMS, medrxRapidItems }) => {
      for (const s of MEDRX_RAPID_SYSTEMS) for (const it of medrxRapidItems(s.id)) add('medrx_rapid', it.id, { q: plain(it.q), a: plain(it.a, 160), topic: null, system: s.name });
    }).catch(() => {}));
  }
  // HY Fun Rapid.
  if ([...want].some(m => /^hy_.*_rapid$/.test(m))) {
    jobs.push(import('../hyd/rapid/hyfun').then(({ HY_RAPID_BANKS, hyRapidItems }) => {
      const modeOf = { diseases: 'hy_diseases_rapid', patho: 'hy_pathology_rapid', pharm: 'hy_pharmacology_rapid' };
      for (const [bank, systems] of Object.entries(HY_RAPID_BANKS)) {
        for (const s of systems.filter(x => !x.soon)) {
          for (const it of hyRapidItems(bank, s.id)) add(modeOf[bank], it.id, { q: plain(it.q), a: plain(it.a, 160), topic: null, system: s.name });
        }
      }
    }).catch(() => {}));
  }
  // Past USMLE (question_id = <paper id>-<index>).
  if (want.has('past_usmle')) {
    const ids = new Set(rows.filter(r => r.mode === 'past_usmle')
      .map(r => String(r.id).replace(/-\d+$/, '')));
    jobs.push(import('../hyd/pastStep1').then(({ PAPERS, STEPS }) =>
      Promise.allSettled(PAPERS.filter(p => ids.has(p.id)).map(async p => {
        const step = STEPS.find(s => s.id === p.step)?.name || '';
        const questions = await p.load();
        questions.forEach((q, i) => add('past_usmle', `${p.id}-${i}`, { q: plain(q.q), a: plain(q.o[q.a], 160), topic: null, system: `${q.s} (${step})` }));
      }))
    ).catch(() => {}));
  }
  // HY Words.
  if (want.has('hy_words')) {
    jobs.push(import('../hyd/words').then(({ HY_WORDS_SYSTEMS, hyWordsItems, HY_WORDS_STEP2_SYSTEMS, hyWordsStep2Items }) => {
      for (const s of HY_WORDS_SYSTEMS.filter(x => !x.soon)) {
        for (const it of hyWordsItems(s.id)) add('hy_words', it.id, { q: `When I see "${plain(it.q)}", I should think…`, a: plain(it.a, 160), topic: null, system: s.name });
      }
      for (const s of HY_WORDS_STEP2_SYSTEMS.filter(x => !x.soon)) {
        for (const it of hyWordsStep2Items(s.id)) add('hy_words', it.id, { q: `Step 2 CK: "${plain(it.q)}" - next step?`, a: plain(`${it.a} (${it.k})`, 220), topic: null, system: `${s.name} (Step 2 CK)` });
      }
    }).catch(() => {}));
  }
  await Promise.all(jobs);
  return out;
}

/**
 * → { items: [{ mode, id, rating, at, q?, a?, topic?, system? }], problems }
 * Items are newest first; `q` is missing where the question text is not known.
 */
export async function loadGaps() {
  const res = await authFetch('/api/gaps/mine');
  if (res.status === 404) throw new Error('not_deployed');
  if (!res.ok) throw new Error('failed');
  const j = await res.json();
  const fa = j.fa || [];
  const lookup = await clientBanks(fa.filter(r => !r.q));
  const items = [
    ...fa.map(r => (r.q ? r : { ...r, ...(lookup.get(`${r.mode}:${r.id}`) || {}) })),
    ...(j.medworld || []).map(r => ({ ...r, mode: 'medworld' })),
  ].sort((x, y) => String(y.at || '').localeCompare(String(x.at || '')));
  return { items, problems: j.problems || [] };
}

/** Weak areas: system → { total, byRating, topics: Map(topic → n) }, weakest first. */
export function weakAreas(items) {
  const by = new Map();
  for (const it of items) {
    const sys = it.system || MODE_NAMES[it.mode] || it.mode;
    if (!by.has(sys)) by.set(sys, { system: sys, total: 0, score: 0, byRating: {}, topics: new Map() });
    const e = by.get(sys);
    e.total += 1;
    e.score += WEIGHT[it.rating] || 1;
    e.byRating[it.rating] = (e.byRating[it.rating] || 0) + 1;
    if (it.topic) e.topics.set(it.topic, (e.topics.get(it.topic) || 0) + 1);
  }
  return [...by.values()].sort((a, b) => b.score - a.score);
}

const RATING_LABEL = Object.fromEntries(WEAK_RATINGS.map(r => [r.key, r.label]));

/**
 * The message for ChatGPT. `items` already filtered to what the student
 * picked; at most `maxQs` questions are written out in full.
 */
export function buildPrompt({ items, exam = 'USMLE Step 1 and Step 2 CK', maxQs = 25, focus = '' }) {
  const areas = weakAreas(items);
  const withText = items.filter(i => i.q)
    .sort((a, b) => (WEIGHT[b.rating] || 0) - (WEIGHT[a.rating] || 0) || String(b.at || '').localeCompare(String(a.at || '')))
    .slice(0, maxQs);
  const lines = [];
  lines.push(`I'm a medical student preparing for ${exam}. I use a study app (Medvale) where, after each question, I rate how well I knew it. Below are the questions I rated as weak, so you can see my knowledge gaps.`);
  lines.push('');
  lines.push('How my ratings work: "Knowledge Gap" = I did not know it; "Careless Miss" = I knew it but slipped; "Lucky Guess" = I got it right without knowing why; "Somewhat Know" = shaky.');
  lines.push('');
  lines.push('Please act as my tutor:');
  lines.push('1. Start with a short summary of the patterns you see in my gaps (which concepts keep coming up, and what they have in common).');
  lines.push('2. Then teach the weakest area first: explain the core mechanism simply, the classic presentation, and the look-alikes I am likely confusing it with.');
  lines.push('3. Quiz me with one short question at a time and wait for my answer before going on. Correct me when I am wrong.');
  lines.push('4. Keep it high-yield and exam-focused. Ask me which area I want next when one is done.');
  if (focus.trim()) { lines.push(''); lines.push(`What I want to focus on today: ${focus.trim()}`); }
  lines.push('');
  lines.push(`## My weak areas (${items.length} weak ratings)`);
  for (const a of areas.slice(0, 12)) {
    const r = WEAK_RATINGS.filter(x => a.byRating[x.key]).map(x => `${a.byRating[x.key]} ${x.label}`).join(', ');
    const topics = [...a.topics.entries()].sort((x, y) => y[1] - x[1]).slice(0, 6).map(([t, n]) => (n > 1 ? `${t} (${n})` : t));
    lines.push(`- ${a.system}: ${r}${topics.length ? `. Topics: ${topics.join('; ')}` : ''}`);
  }
  if (withText.length) {
    lines.push('');
    lines.push(`## The questions (${withText.length} of the weakest, newest first)`);
    withText.forEach((it, i) => {
      const where = [MODE_NAMES[it.mode] || it.mode, it.system, it.topic].filter(Boolean).join(' · ');
      lines.push(`${i + 1}. [${RATING_LABEL[it.rating] || it.rating}] (${where})`);
      lines.push(`   Q: ${it.q}`);
      if (it.a) lines.push(`   Correct answer: ${it.a}`);
    });
  }
  lines.push('');
  lines.push('Start with step 1.');
  return lines.join('\n');
}

/** ChatGPT opens with the message already typed when it fits in a link. */
export const CHATGPT_URL = 'https://chatgpt.com/';
export function chatgptLink(prompt) {
  const url = `${CHATGPT_URL}?q=${encodeURIComponent(prompt)}`;
  return url.length <= 7500 ? url : CHATGPT_URL;
}
