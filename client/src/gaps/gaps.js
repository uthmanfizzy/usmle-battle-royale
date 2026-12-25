/**
 * My knowledge gaps → ChatGPT (/my-gaps).
 *
 * loadGaps() asks the server for every question the student rated
 * (GET /api/gaps/mine) and fills in the question text for the banks
 * that live in client code (HY Fun banks, MW Concise, the Rapid modes);
 * the server already filled Inner Circle, FA HY Qs and Medworld. A question
 * whose text can't be found still counts toward its mode's totals.
 *
 * buildPrompt() turns that into one message for ChatGPT: who the student
 * is studying for, the rules for the tutor, the weak areas, then the
 * questions themselves (most recent and weakest first).
 */
import { questionText } from '../data/nbme/exportQuestions.mjs';
import { authFetch } from '../auth';
import { bankLoaders } from '../hyd/banks/loaders';

import { RATINGS, sprintRatings } from './sprintRatings';
export { RATINGS };
const WEIGHT = Object.fromEntries(RATINGS.map(r => [r.key, r.weight]));

export const MODE_NAMES = {
  retraining: 'Retraining block',
  amboss_qbank: 'AMBOSS Qbank', cms_forms: 'CMS Forms', nbme_forms: 'NBME Forms', hy_flashcards: 'HY Flashcards', anki: 'Anki',
  saudi_mle: 'Saudi MLE', ore_lds: 'ORE / LDS', mehlman_rapid_fire: 'Mehlman Rapid Fire',
  mehlman_rapid_fire_step2: 'Mehlman Rapid Fire Step 2', oet: 'OET', clinical: 'Clinical',
  amboss_200_concepts: 'Amboss 200 Concepts', medrx: 'MedRx',
  system_sprint: 'Psychosis',
  journey: 'First Aid Journey', journey_boss: 'First Aid Journey · Bosses',
  medworld: 'Medworld Original', uw_concise: 'MW Concise', mw_rapid: 'Medworld Rapid', medrx_rapid: 'MedRx Rapid',
  inner_circle: 'Inner Circle Rapid Recall', inner_circle_ca: 'Inner Circle Clinical Application', inner_circle_ch: 'Inner Circle Challenge',
  hy_diseases: 'HY Diseases', hy_pathology: 'HY Pathology', hy_pharmacology: 'HY Pharmacology',
  hy_diseases_rapid: 'HY Diseases Rapid', hy_pathology_rapid: 'HY Pathology Rapid', hy_pharmacology_rapid: 'HY Pharmacology Rapid',
  hy_words: 'HY Words', hy_bigotry: 'HY Bigotry', hy_risk: 'Risk Factors', hy_anatomy: 'HY Anatomy', hy_screening: 'HY Screening',
  hy_prognosis: 'HY Prognosis', hy_next_step: 'Best Next Step', past_usmle: 'Past USMLE',
  fa_images: 'FA Images', fa_hy_qs: 'FA HY Qs', fa_algorithms: 'FA Clinical Algorithms', mehlman_recall: 'Mehlman Recall', fa_journey: 'FA Clinical Journeys', nbme_images: 'NBME Images',
  amboss_200: 'Amboss 200 Concepts', amboss_ethics: 'Amboss HY Ethics', kaplan_ethics: 'Kaplan Ethics', divine_intervention: 'Divine Intervention',
};

const plain = (s, n = Infinity) => {
  const t = String(s || '').replace(/\*\*|==/g, '').replace(/\s+/g, ' ').trim();
  return t.length > n ? `${t.slice(0, n - 1)}…` : t;
};

/** mode:id -> { q, a, topic, system } for the banks that live in client code. */
async function clientBanks(rows, play = false, unrated = null) {
  const out = new Map();
  const want = new Set(unrated ? [unrated.mode] : rows.map(r => r.mode));
  const failed = error => { if (unrated) throw error; };
  const settle = jobs => unrated ? Promise.all(jobs) : Promise.allSettled(jobs);
  const needed = new Set(rows.map(r => r.mode + ':' + r.id));
  const add = (mode, id, v) => {
    const key = mode + ':' + id;
    if (unrated) {
      if (mode !== unrated.mode || unrated.rated.has(String(id)) || !v.q) return;
      if (mode === 'hy_words' && unrated.step && id.startsWith('hyw2_') !== (Number(unrated.step) === 2)) return;
      out.set(key, { mode, id, rating: unrated.ratings?.get(String(id)) || 'unrated', ...v });
    } else if (needed.has(key)) out.set(key, v);
  };
  const jobs = [];

  // Download only requested banks.
  for (const [mode, load] of Object.entries(bankLoaders)) {
    if (!want.has(mode)) continue;
    jobs.push(load().then(({ default: bank }) => {
      const subjectName = Object.fromEntries((bank.subjects || []).map(s => [s.id, s.name]));
      for (const [subj, d] of Object.entries(bank.data || {})) {
        for (const c of d.cases || []) {
          const stem = plain(bank.cards?.[c.id]?.s || c.s || c.q || c.stem);
          const ask = plain(c.ask || bank.ask);
          const answer = c.orig?.options?.['ABCDEFGHIJKLMNOPQRSTUVWXYZ'.indexOf(c.orig.correct)] || c.a || c.name;
          add(bank.mode, c.id, {
            q: ask && !stem.endsWith(ask) && ask !== 'Best answer?' ? stem + ' ' + ask : stem,
            a: plain(answer),
            ...((unrated || play) && {
              options: c.orig?.options || (c.wrong && !Array.isArray(c.wrong) && typeof c.wrong === 'object'
                ? [answer, ...Object.keys(c.wrong)] : null),
            }),
            ...(play && {
              cols: c.cols, explanation: c.x || c.orig?.explanation, why: c.wrong,
              image: c.img || c.orig?.image, images: c.orig?.images,
            }),
            topic: c.tag || null, system: subjectName[subj] || subj,
          });
        }
      }
    }).catch(failed));
  }
  // Read the embedded built-in banks without running the game or loading personal imports.
  if (want.has('mehlman_recall')) {
    jobs.push(fetch('/mehlman-recall.html').then(r => r.text()).then(html => {
      const doc = new DOMParser().parseFromString(html, 'text/html');
      for (const bank of doc.querySelectorAll('script[data-recall]')) {
        let topic = '', number = 0;
        for (const line of bank.textContent.trim().split('\n')) {
          if (line.startsWith('@')) { topic = line.slice(1); continue; }
          if (!line.trim()) continue;
          const [, q, a] = line.split('|');
          add('mehlman_recall', `${bank.dataset.recall}-${++number}`, {
            q: plain(q), a: plain(a), topic, system: bank.dataset.name,
          });
        }
      }
    }).catch(failed));
  }
  // Medworld Rapid.
  if (want.has('mw_rapid')) {
    jobs.push(import('../hyd/rapid').then(({ RAPID_SYSTEMS, rapidItems }) => {
      for (const s of RAPID_SYSTEMS) for (const it of rapidItems(s.id)) add('mw_rapid', it.id, { q: plain(it.q), a: plain(it.a), ...(unrated && { options: it.choices }), topic: it.tag || null, system: s.name });
    }).catch(failed));
  }
  // MedRx Rapid.
  if (want.has('medrx_rapid')) {
    jobs.push(import('../medrx/rapid').then(({ MEDRX_RAPID_SYSTEMS, medrxRapidItems }) => {
      for (const s of MEDRX_RAPID_SYSTEMS) for (const it of medrxRapidItems(s.id)) add('medrx_rapid', it.id, { q: plain(it.q), a: plain(it.a), ...(unrated && { options: it.choices }), topic: null, system: s.name });
    }).catch(failed));
  }
  // HY Fun Rapid.
  if ([...want].some(m => /^hy_.*_rapid$/.test(m))) {
    jobs.push(import('../hyd/rapid/hyfun').then(({ HY_RAPID_BANKS, hyRapidItems }) => {
      const modeOf = { diseases: 'hy_diseases_rapid', patho: 'hy_pathology_rapid', pharm: 'hy_pharmacology_rapid' };
      for (const [bank, systems] of Object.entries(HY_RAPID_BANKS)) {
        for (const s of systems.filter(x => !x.soon)) {
          for (const it of hyRapidItems(bank, s.id)) add(modeOf[bank], it.id, { q: plain(it.q), a: plain(it.a), ...(unrated && { options: it.choices }), topic: null, system: s.name });
        }
      }
    }).catch(failed));
  }
  // Past USMLE (question_id = <paper id>-<index>).
  if (want.has('past_usmle')) {
    const ids = new Set(rows.filter(r => r.mode === 'past_usmle')
      .map(r => String(r.id).replace(/-\d+$/, '')));
    jobs.push(import('../hyd/pastStep1').then(({ PAPERS, STEPS }) =>
      settle(PAPERS.filter(p => unrated ? !unrated.step || p.step === Number(unrated.step) : ids.has(p.id)).map(async p => {
        const step = STEPS.find(s => s.id === p.step)?.name || '';
        const questions = await p.load();
        questions.forEach((q, i) => add('past_usmle', `${p.id}-${i}`, { q: plain(q.q), a: plain(q.o[q.a]), ...((play || unrated) && { options: q.o }), ...(play && { explanation: q.why, image: q.img }), topic: null, system: `${q.s} (${step})` }));
      }))
    ).catch(failed));
  }
  // HY Words.
  if (want.has('hy_words')) {
    jobs.push(import('../hyd/words').then(({ HY_WORDS_SYSTEMS, hyWordsItems, HY_WORDS_STEP2_SYSTEMS, hyWordsStep2Items }) => {
      for (const s of HY_WORDS_SYSTEMS.filter(x => !x.soon)) {
        for (const it of hyWordsItems(s.id)) add('hy_words', it.id, { q: `When I see "${plain(it.q)}", I should think…`, a: plain(it.a), ...(unrated && { options: it.choices }), topic: null, system: s.name });
      }
      for (const s of HY_WORDS_STEP2_SYSTEMS.filter(x => !x.soon)) {
        for (const it of hyWordsStep2Items(s.id)) add('hy_words', it.id, { q: `Step 2 CK: "${plain(it.q)}" - next step?`, a: plain(`${it.a} (${it.k})`), ...(unrated && { options: it.choices }), topic: null, system: `${s.name} (Step 2 CK)` });
      }
    }).catch(failed));
  }
  if (want.has('cms_forms') || want.has('nbme_forms')) {
    jobs.push(import('../data/nbme').then(({ CMS_FORMS, NBME_FORMS, STEP1_NBME_FORMS, LETTERS }) => {
      const loads = [];
      for (const [mode, forms] of [['cms_forms', CMS_FORMS], ['nbme_forms', [...NBME_FORMS, ...STEP1_NBME_FORMS]]]) {
        if (!want.has(mode)) continue;
        const ids = new Set(rows.filter(r => r.mode === mode).map(r => String(r.id)));
        for (const form of forms) {
          if (unrated?.formId && form.id !== unrated.formId) continue;
          if (unrated?.step && mode === 'nbme_forms' && form.id.startsWith('nbme-s1-') !== (Number(unrated.step) === 1)) continue;
          if (!form.load || (!unrated && mode === 'nbme_forms' && ![...ids].some(id => id.startsWith(form.id + '-')))) continue;
          loads.push(form.load().then(blocks => {
            for (const block of blocks) for (const [i, q] of (block.practice || block.questions || []).entries()) {
              if (unrated?.blockId != null && String(block.id) !== String(unrated.blockId)) continue;
              const id = mode === 'cms_forms' ? String(q.id) : form.id + '-' + q.id;
              if (!unrated && !ids.has(id)) continue;
              const answer = q.options?.[q.answer];
              if (unrated) {
                add(mode, id, {
                  system: (mode === 'nbme_forms' ? (form.id.startsWith('nbme-s1-') ? 'Step 1 · ' : 'Step 2 · ') : '') + form.name,
                  q: questionText(form, [{ ...block, questions: [{ ...q, sourceNumber: q.sourceNumber ?? i + 1 }] }]),
                  a: plain(answer?.t || answer),
                });
                continue;
              }
              if (play) {
                const stem = [q.stem, q.stem2, q.ask].join(' ').replace(/\{\{(.*?)\|\|.*?\}\}/gs, '$1');
                add(mode, id, {
                  system: form.name, q: plain(stem) || (q.scan ? 'Review the original question' : ''),
                  a: plain(answer?.t || answer), options: q.options.map(o => plain(o.t || o)),
                  explanation: q.explain, labs: q.labs, image: q.image?.src, scan: q.scan,
                  fixed: true,
                });
                continue;
              }
              if (q.scan) {
                const options = q.options.map((o, i) => LETTERS[i] + ') ' + o.t).join('  ');
                add(mode, id, {
                  system: 'Step 1 · ' + form.name, topic: q.topic,
                  q: plain(q.topic + ' (OCR, ask for the original image if needed) ' + q.stem + ' ' + options),
                  a: plain(LETTERS[q.answer] + '. ' + answer.t + ' ' + q.explain.join(' ')),
                });
                continue;
              }
              add(mode, id, {
                system: form.name, a: plain(answer?.t || answer),
                q: plain([q.stem, q.stem2, q.ask].join(' ').replace(/\{\{(.*?)\|\|.*?\}\}/gs, '$1')),
              });
            }
          }));
        }
      }
      return settle(loads);
    }).catch(failed));
  }
  if (want.has('nbme_images')) {
    jobs.push(import('../data/nbme/hyImages').then(({ HY_IMAGES }) => {
      for (const item of HY_IMAGES) add('nbme_images', item.id, {
        system: item.src, ...(play && { image: item.img, explanation: item.x }), q: plain([item.stem, item.ask].join(' ')), a: plain(item.a),
      });
    }).catch(failed));
  }
  if (want.has('divine_intervention')) {
    jobs.push(import('../divine/folders').then(({ FOLDERS, questionsOf }) => {
      for (const folder of FOLDERS) for (const q of questionsOf(folder)) add('divine_intervention', q.id, {
        q: plain(q.stem), ...((play || unrated) && { options: q.options }), a: plain(q.options[0]), topic: q.card.title, system: folder.name,
      });
    }).catch(failed));
  }
  const ethics = async (mode) => {
    const kaplan = mode === 'kaplan_ethics';
    const [book, tests] = await Promise.all([
      kaplan ? import('../kaplanEthics/kaplanEthicsData') : import('../ethics/ethicsData'),
      import('../ethicsQbank'),
    ]);
    const chapters = kaplan ? book.DOCKETS : book.CHAPTERS;
    const cases = kaplan ? book.CASES : book.SCENARIOS;
    for (const item of [...cases, ...(kaplan ? tests.KAPLAN_QBANK : tests.AMBOSS_QBANK)]) {
      const chapter = item.docket || item.ch || item.topic;
      add(mode, item.id, {
        system: chapters.find(c => c.id === chapter)?.name || chapter,
        q: plain([item.file || item.stem || item.ctx, item.ask || item.says].join(' ')),
        a: plain(item.opts?.[0]?.t), ...((play || unrated) && { options: item.opts?.map(o => o.t) }), ...(play && { explanation: item.opts?.[0]?.why }),
      });
    }
  };
  for (const mode of ['amboss_ethics', 'kaplan_ethics']) {
    if (want.has(mode)) jobs.push(ethics(mode).catch(failed));
  }
  await Promise.all(jobs);
  return out;
}

// User-requested export only. A failed or outdated ratings response must
// never turn every question in the bank into an unrated question.
export function loadUnrated(mode, step, formId, blockId) {
  return loadBankQuestions(mode, step, formId, blockId, false);
}

export async function loadBankQuestions(mode, step, formId, blockId, fullBank) {
  const res = await authFetch('/api/gaps/unrated?mode=' + encodeURIComponent(mode) + (fullBank ? '&includeRated=1' : ''));
  if (!res.ok) throw Error(res.status === 404 ? 'not_deployed' : 'failed');
  const { items, ratedIds, ratings, fullBank: complete } = await res.json();
  // Older servers ignore includeRated. Never label a partial response as the full bank.
  if (fullBank && !complete) throw Error('not_deployed');
  if (Array.isArray(items)) return { items, problems: [] };
  if (!Array.isArray(fullBank ? ratings : ratedIds)) throw Error('failed');
  const bank = await clientBanks([], false, { mode, step, formId, blockId, rated: fullBank ? new Set() : new Set(ratedIds.map(String)),
    ratings: fullBank ? new Map(ratings) : null });
  const byId = new Intl.Collator('en', { numeric: true });
  const ordered = [...bank.values()].sort((a, b) => byId.compare(a.id, b.id));
  return { items: ordered, problems: [] };
}

/**
 * → { items: [{ mode, id, rating, at, q?, a?, topic?, system? }], problems }
 * Items are newest first; `q` is missing where the question text is not known.
 */
export async function loadGaps(scope, step, play = false) {
  const modes = scope?.split(',');
  const res = await authFetch('/api/gaps/mine?scope=' + (play ? 'retraining' : 'all') + (scope ? '&modes=' + encodeURIComponent(scope) : ''));
  if (res.status === 404) throw new Error('not_deployed');
  if (!res.ok) throw new Error('failed');
  const j = await res.json();
  if ((play && !j.retraining) || (scope && !j.modes)) throw new Error('not_deployed');
  const fa = (j.fa || []).filter(r => {
    if (modes && !modes.includes(r.mode)) return false;
    if (step && r.mode === 'nbme_forms') return r.id.startsWith('nbme-s1-') === (Number(step) === 1);
    if (step && r.mode === 'past_usmle') return r.id.startsWith('s' + step + '-');
    if (step && r.mode === 'hy_words') return r.id.startsWith('hyw2_') === (step === 2);
    return true;
  });
  const lookup = await clientBanks(fa.filter(r => !r.q), play);
  const items = [
    ...(scope ? [] : sprintRatings()),
    ...fa.map(r => (r.q ? r : { ...r, ...(lookup.get(`${r.mode}:${r.id}`) || {}) })),
    ...(j.medworld || []).filter(r => !modes || modes.includes(r.mode)).map(r => ({ mode: 'medworld', ...r, ...(play && { store: 'medworld' }) })),
  ].sort((x, y) => String(y.at || '').localeCompare(String(x.at || '')));
  return { items, problems: j.problems || [], ...(play && { unavailable: j.unavailable || 0 }) };
}

// Parse deck markup in an inert template. Only plain text goes in the message.
export function cardText(html) {
  const template = document.createElement('template');
  template.innerHTML = html || '';
  template.content.querySelectorAll('script,style').forEach(el => el.remove());
  template.content.querySelectorAll('br,p,div,li').forEach(el => el.after(' '));
  return plain(template.content.textContent);
}

export async function loadDeckRatings(deck, unrated = false) {
  const items = [];
  const seen = new Set();
  for (let offset = 0; ; offset += 500) {
    const res = await authFetch('/api/anki/decks/' + encodeURIComponent(deck.id) + '/session?pile=' + (unrated ? 'all' : 'rated') + '&limit=500&offset=' + offset);
    if (!res.ok) throw new Error('failed');
    const { cards } = await res.json();
    for (const card of cards) {
      if (seen.has(card.id)) continue;
      seen.add(card.id);
      if (unrated && card.state?.rating) continue;
      items.push({ mode: 'anki', id: card.id, rating: card.state?.rating || 'unrated', at: card.state?.updated_at, system: card.subdeck || deck.name,
        q: cardText(card.front_html), a: cardText(card.back_html) });
    }
    if (cards.length < 500 || seen.size <= offset) break;
  }
  return { items, problems: [] };
}

/** Weak areas: system → { total, byRating, topics: Map(topic → n) }, weakest first. */
export function weakAreas(items) {
  const by = new Map();
  for (const it of items) {
    const sys = it.system || MODE_NAMES[it.mode] || it.mode;
    if (!by.has(sys)) by.set(sys, { system: sys, total: 0, score: 0, byRating: {}, topics: new Map() });
    const e = by.get(sys);
    e.total += 1;
    e.score += WEIGHT[it.rating] ?? 0;
    e.byRating[it.rating] = (e.byRating[it.rating] || 0) + 1;
    if (it.topic) e.topics.set(it.topic, (e.topics.get(it.topic) || 0) + 1);
  }
  return [...by.values()].sort((a, b) => b.score - a.score);
}

export const EXPORT_RATINGS = [{ key: 'unrated', label: 'Unrated', icon: '○' }, ...RATINGS];
const RATING_LABEL = Object.fromEntries(EXPORT_RATINGS.map(r => [r.key, r.label]));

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
  const modes = [...new Set(items.map(i => MODE_NAMES[i.mode] || i.mode))];
  const hasUnrated = items.some(i => i.rating === 'unrated');
  if (hasUnrated) lines.push(`I am preparing for ${exam}. Unrated means I have not assessed my recall. Quiz me before judging what I know. Keep the answer hidden until I respond. Shuffle unlettered options when quizzing me. Ask for any missing figures instead of guessing.`);
  else lines.push(`I'm a medical student preparing for ${exam}. I use a study app (Medvale) where, after each question, I rate how well I knew it. Here are my selected ratings. Use strong ratings for spaced review and focus teaching on any gaps.`);
  lines.push('');
  const meanings = {
    knowledge_gap: 'I did not know it', careless_miss: 'I knew it but slipped',
    lucky_guess: 'I got it right without knowing why', somewhat_know: 'shaky recall',
    fully_understood: 'I understood it', long_term_memory: 'confident recall',
  };
  const selected = new Set(items.map(i => i.rating));
  for (const r of RATINGS) if (selected.has(r.key)) lines.push(r.label + ' means ' + meanings[r.key] + '.');
  lines.push('');
  lines.push('Please act as my tutor.');
  lines.push(hasUnrated ? '1. Ask the first question without giving away its topic or answer.' : '1. Summarise recurring concepts and patterns in my selected questions.');
  lines.push(areas.some(a => a.score)
    ? '2. Teach the weakest area first. Explain the mechanism, classic presentation and common look-alikes.'
    : hasUnrated ? '2. Assess my understanding, then explain the mechanism and key clues after each attempt.'
    : '2. Review these familiar concepts using harder examples and spaced recall.');
  lines.push('3. Quiz me with one short question at a time and wait for my answer before going on. Correct me when I am wrong.');
  lines.push('4. Keep it high-yield and exam-focused. Ask me which area I want next when one is done.');
  if (focus.trim()) { lines.push(''); lines.push(`What I want to focus on today: ${focus.trim()}`); }
  lines.push('');
  lines.push(`## My selection (${items.length} questions)`);
  lines.push('Game modes: ' + modes.join(', '));
  for (const a of areas) {
    const r = EXPORT_RATINGS.filter(x => a.byRating[x.key]).map(x => `${a.byRating[x.key]} ${x.label}`).join(', ');
    const topics = [...a.topics.entries()].sort((x, y) => y[1] - x[1]).slice(0, 6).map(([t, n]) => (n > 1 ? `${t} (${n})` : t));
    lines.push(`- ${a.system}: ${r}${topics.length ? `. Topics: ${topics.join('; ')}` : ''}`);
  }
  if (withText.length) {
    lines.push('');
    lines.push(`## The questions (${withText.length} selected${hasUnrated ? '' : ', weakest first'})`);
    withText.forEach((it, i) => {
      const where = [MODE_NAMES[it.mode] || it.mode, it.system, it.topic].filter(Boolean).join(' · ');
      lines.push(`${i + 1}. [${RATING_LABEL[it.rating] || it.rating}] (${where})`);
      lines.push(`   Q: ${it.q}`);
      if (Array.isArray(it.options) && it.options.length > 1) {
        lines.push('   Options: ' + it.options.map(o => plain(o?.t || o?.text || o)).join(' | '));
      }
      if (it.a) lines.push(`   Correct answer: ${it.a}`);
    });
  }
  lines.push('');
  const missing = items.filter(i => !i.q);
  if (missing.length) {
    lines.push('Question text unavailable. Use these ratings for the summary only.');
    for (const it of missing) lines.push([MODE_NAMES[it.mode] || it.mode, it.system, it.id, RATING_LABEL[it.rating]].filter(Boolean).join(' · '));
  }
  lines.push('Start with step 1.');
  return lines.join('\n');
}

/** ChatGPT opens with the message already typed when it fits in a link. */
export const CHATGPT_URL = 'https://chatgpt.com/';
export function chatgptLink(prompt) {
  const url = `${CHATGPT_URL}?q=${encodeURIComponent(prompt)}`;
  return url.length <= 7500 ? url : CHATGPT_URL;
}
