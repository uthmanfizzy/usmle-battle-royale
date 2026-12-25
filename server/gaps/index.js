'use strict';

// ── My knowledge gaps (for "Talk to ChatGPT about my gaps") ─────────────────
//
// GET /api/gaps/mine (scope=all also includes strong and Journey ratings) — every question the signed-in student rated as a weak
// recall (Knowledge Gap, Careless Miss, Lucky Guess, Somewhat Know), across
// the rating tables:
//   • fa_question_ratings (FA Images, HY Fun, Inner Circle, MW Concise, the
//     Rapid modes …), mode + question id;
//   • medworld_question_ratings (Medworld Original), joined to `questions`.
// Questions whose bank lives on the server (Inner Circle's three tracks,
// FA HY Qs, Medworld) come back with their stem, answer and topic; the
// client fills in the banks that live in client code (HY Fun, the Rapid
// modes) and counts the rest by mode.
//
// Paged in 1000s: PostgREST caps a select at 1000 rows and truncates silently.

const WEAK = ['knowledge_gap', 'careless_miss', 'lucky_guess', 'somewhat_know'];
const MAX_ROWS = 20000;

let lookup = null;
/** id -> { stem, answer, topic, system } for the server-side banks (built once). */
function serverBanks() {
  if (lookup) return lookup;
  lookup = new Map();
  const add = (mode, items, sysName, step) => {
    for (const q of items || []) {
      lookup.set(`${mode}:${q.id}`, {
        stem: q.stem, answer: q.answer,
        play: { step, options: q.options, image: q.image, explanation: q.explanation || q.reason || q.expl || q.takeHome, why: q.why },
        topic: q.topic || q.section || null,
        system: sysName ? sysName(q) : (q.system || q.chapter || null),
      });
    }
  };
  try {
    const ic = require('../innercircle');
    const name = (id) => ic.SYSTEMS.find(s => s.id === id)?.name || id;
    for (const [sys, items] of Object.entries(ic.BANKS)) add('inner_circle', items, () => name(sys));
    for (const [file, mode] of [['../innercircle/clinical', 'inner_circle_ca'], ['../innercircle/challenge', 'inner_circle_ch']]) {
      const t = require(file);
      for (const system of t.SYSTEMS) add(mode, t.BANKS[system.id], () => system.name);
    }
  } catch (e) { console.warn('[gaps] Inner Circle banks unavailable —', e.message); }
  try {
    const fa = require('../fahyq');
    const chName = (id) => fa.CHAPTERS.find(c => c.id === id)?.name || id;
    for (const [ch, items] of Object.entries(fa.BANKS)) add('fa_hy_qs', items, () => chName(ch), fa.CHAPTERS.find(c => c.id === ch)?.step);
  } catch (e) { console.warn('[gaps] FA HY Qs bank unavailable —', e.message); }
  try {
    const fa = require('../faalgo');
    const chName = (id) => fa.CHAPTERS.find(c => c.id === id)?.name || id;
    for (const [ch, items] of Object.entries(fa.BANKS)) add('fa_algorithms', items.map(q => ({ ...q, stem: `${q.stem} ${q.ask}` })), () => chName(ch));
  } catch (e) { console.warn('[gaps] FA Clinical Algorithms bank unavailable —', e.message); }
  try {
    // FA Clinical Journeys: one rating per journey (question_id = journey id).
    const fj = require('../fajourney');
    const sysName = (id) => fj.SYSTEMS.find(s => s.id === id)?.name || id;
    add('fa_journey', fj.journeys().map(j => ({
      id: j.id, options: j.l1.options, stem: `${j.concept}. ${j.l1.stem}`, answer: j.l1.options[0], topic: j.concept, system: sysName(j.system),
    })));
  } catch (e) { console.warn('[gaps] FA Clinical Journeys unavailable —', e.message); }
  return lookup;
}

/** The correct option's text from a `questions` row (choices + letter). */
function correctText(choices, letter) {
  if (!Array.isArray(choices) || !letter) return null;
  const i = String(letter).toUpperCase().charCodeAt(0) - 65;
  const byLabel = choices.find(c => c && typeof c === 'object' && String(c.label || c.letter || '').toUpperCase() === String(letter).toUpperCase());
  const c = byLabel || choices[i];
  if (c == null) return null;
  const t = typeof c === 'object' ? (c.text || c.option || c.value || '') : String(c);
  return t.replace(/^[A-H][.)]\s*/, '').trim() || null;
}

function playable(q) {
  const options = q.options || q.choices || (Array.isArray(q.distractors) ? [q.answer, ...q.distractors] : []);
  return {
    options: Array.isArray(options) ? options.map(c => correctText([c], 'A') || '') : [],
    images: q.stem_images?.length ? q.stem_images : q.image_url ? [q.image_url] : [],
    optionImages: q.option_images, audio: q.stem_audio_url, explanation: q.explanation,
  };
}

// AMBOSS Qbank stores ratings separately. Fetch only this user's rated
// rows. The existing per-mode endpoints still own all writes.
async function addOtherRatings(db, userId, out, ratings) {
  async function read(table, key, bank, fields, convert) {
    try {
      for (let start = 0; ; start += 1000) {
        const fetchRows = fields => db.from(table).select(fields)
          .eq('user_id', userId).in('rating', ratings).order(key).range(start, start + 999);
        let {data, error} = await fetchRows(key + ',rating,rated_at');
        if (error?.message?.includes('rated_at')) ({data, error} = await fetchRows(key + ',rating'));
        if (error) throw error;
        for (let i = 0; i < data.length; i += 75) {
          const batch = data.slice(i, i + 75);
          const found = await db.from(bank).select(fields).in('id', batch.map(r => r[key]));
          if (found.error) throw found.error;
          const byId = new Map(found.data.map(q => [q.id, q]));
          for (const row of batch) {
            const q = byId.get(row[key]);
            if (q) out.fa.push({ id: q.id, rating: row.rating, at: row.rated_at, ...convert(q) });
            else out.unavailable = (out.unavailable || 0) + 1;
          }
        }
        if (data.length < 1000) break;
      }
    } catch { out.problems.push(table); }
  }
  await read('amboss_qbank_answers', 'question_id', 'amboss_qbank', 'id,system,stem,choices,correct,stem_images',
    q => ({ mode:'amboss_qbank', q:q.stem, a:correctText(q.choices, q.correct), system:q.system, ...playable(q) }));
}

const clip = (s, n) => {
  const t = String(s || '').replace(/\*\*|==/g, '').replace(/\s+/g, ' ').trim();
  return t.length > n ? `${t.slice(0, n - 1)}…` : t;
};

const crypto = require('crypto');

const WEIGHT = { knowledge_gap: 4, careless_miss: 3, lucky_guess: 2, somewhat_know: 1 };
const RATING_LABEL = { knowledge_gap: 'Knowledge Gap', careless_miss: 'Careless Miss', lucky_guess: 'Lucky Guess', somewhat_know: 'Somewhat Know' };
const MODE_NAMES = {
  medworld: 'Medworld Original', uw_concise: 'MW Concise', mw_rapid: 'Medworld Rapid', medrx_rapid: 'MedRx Rapid',
  inner_circle: 'Inner Circle Rapid Recall', inner_circle_ca: 'Inner Circle Clinical Application', inner_circle_ch: 'Inner Circle Challenge',
  hy_diseases: 'HY Diseases', hy_pathology: 'HY Pathology', hy_pharmacology: 'HY Pharmacology',
  hy_diseases_rapid: 'HY Diseases Rapid', hy_pathology_rapid: 'HY Pathology Rapid', hy_pharmacology_rapid: 'HY Pharmacology Rapid',
  hy_words: 'HY Words', hy_bigotry: 'HY Bigotry', hy_risk: 'Risk Factors', hy_anatomy: 'HY Anatomy', hy_screening: 'HY Screening',
  hy_prognosis: 'HY Prognosis', hy_next_step: 'Best Next Step', past_usmle: 'Past USMLE',
  fa_images: 'FA Images', fa_hy_qs: 'FA HY Qs', fa_algorithms: 'FA Clinical Algorithms', mehlman_recall: 'Mehlman Recall', fa_journey: 'FA Clinical Journeys', nbme_images: 'NBME Images',
  amboss_200: 'Amboss 200 Concepts', amboss_ethics: 'Amboss HY Ethics', kaplan_ethics: 'Kaplan Ethics', divine_intervention: 'Divine Intervention',
};

// The interactive page can request all six ratings. Keep the external
// ChatGPT endpoints on the original weak-only scope.
async function fillExtraBanks(db, userId, out, ratings, modes, play) {
  if (!modes || modes.includes('journey') || modes.includes('journey_boss')) try {
    for (let from = 0; from < (play ? Infinity : MAX_ROWS); from += 1000) {
      const { data, error } = await db.from('journey_question_ratings')
        .select('question_id, source, rating, updated_at').eq('user_id', userId)
        .in('rating', ratings).order('updated_at', { ascending: false })
        .order('question_id').order('source').range(from, from + 999);
      if (error) throw error;
      for (const r of data) out.fa.push({
        mode: r.source === 'boss' ? 'journey_boss' : 'journey',
        id: r.question_id, rating: r.rating, at: r.updated_at,
      });
      if (data.length < 1000) break;
    }
  } catch { out.problems.push('journey_question_ratings'); }

  async function fill(mode, table, key, fields, subject) {
    const playFields = fields + (mode === 'fa_images' ? ',image_url,distractors,explanation' : ',explanation,image_url');
    const rows = out.fa.filter(r => r.mode === mode);
    try {
      for (let i = 0; i < rows.length; i += 75) {
        const batch = rows.slice(i, i + 75);
        const read = columns => db.from(table).select(columns).in(key, batch.map(r => r.id));
        let { data, error } = await read(play ? playFields : fields);
        if (play && error && mode !== 'fa_images') {
          out.problems.push(table + ' media');
          ({ data, error } = await read(fields));
        }
        if (error) throw error;
        const byId = new Map(data.map(q => [q[key], q]));
        for (const r of batch) {
          const q = byId.get(r.id);
          if (!q) continue;
          r.system = subject(q);
          r.q = clip(q.question || q.prompt || 'Identify the First Aid figure', Infinity);
          if (play) Object.assign(r, playable(q));
          r.a = clip(q.answer || correctText(q.options || q.choices, q.correct), Infinity);
        }
      }
    } catch { out.problems.push(table); }
  }
  await Promise.all([
    fill('journey', 'journey_questions', 'id', 'id,question,options,correct,journey_levels(journey_chapters(subject,name))',
      q => q.journey_levels?.journey_chapters?.subject || q.journey_levels?.journey_chapters?.name),
    fill('journey_boss', 'boss_questions', 'id', 'id,question,options,correct,subject', q => q.subject),
    fill('amboss_200', 'questions', 'question_id', 'question_id,question,choices,correct,category', q => q.category),
    fill('fa_images', 'fa_images', 'id', 'id,prompt,answer,system', q => q.system),
  ]);
}

/** Every weak rating of one student → { fa: [...], medworld: [...], problems: [...] }. */
// These banks share a ratings table. Scope by the question's actual tag.
const questionBanks = new Set(['medworld', 'saudi_mle', 'ore_lds', 'mehlman_rapid_fire', 'mehlman_rapid_fire_step2', 'oet', 'clinical', 'amboss_200_concepts', 'medrx']);
async function collectGaps(supabase, userId, all = false, modes = null, play = false) {
  const tag = modes?.find(mode => questionBanks.has(mode));
  const ratings = all ? [...WEAK, 'fully_understood', 'long_term_memory'] : WEAK;
  // Retraining replays the question. Preview limits can hide critical findings
  // and prevent a long correct answer from matching its original option.
  const fullText = all || play;
  const out = { fa: [], medworld: [], problems: [] };
  if (play) out.retraining = true;
  const banks = serverBanks();

  if (!tag) try {
    for (let from = 0; from < (play ? Infinity : MAX_ROWS); from += 1000) {
      const query = supabase.from('fa_question_ratings')
        .select('mode, question_id, rating, updated_at')
        .eq('user_id', userId).in('rating', ratings);
      if (modes) query.in('mode', modes);
      const { data, error } = await query.order('updated_at', { ascending: false }).order('question_id').order('mode').range(from, from + 999);
      if (error) { out.problems.push('fa_question_ratings'); break; }
      for (const r of data || []) {
        const known = banks.get(`${r.mode}:${r.question_id}`);
        out.fa.push({
          mode: r.mode, id: r.question_id, rating: r.rating, at: r.updated_at,
          ...(play && known ? known.play : {}),
          ...(known ? { q: clip(known.stem, fullText ? Infinity : 400), a: clip(known.answer, fullText ? Infinity : 160), topic: known.topic, system: known.system } : {}),
        });
      }
      if (!data || data.length < 1000) break;
    }
  } catch (e) { out.problems.push('fa_question_ratings'); console.warn('[gaps] fa ratings —', e.message); }

  if (!modes || tag) try {
    let rich = play;
    for (let from = 0; from < (play ? Infinity : MAX_ROWS); from += 1000) {
      const query = supabase.from('medworld_question_ratings')
        .select(rich
          ? 'question_id, rating, updated_at, questions!inner(question, choices, correct, category, game_modes, explanation, image_url, stem_images, option_images, stem_audio_url)'
          : 'question_id, rating, updated_at, questions!inner(question, choices, correct, category, game_modes)')
        .eq('user_id', userId).in('rating', ratings);
      if (tag) query.contains('questions.game_modes', JSON.stringify([tag]));
      const { data, error } = await query.order('updated_at', { ascending: false }).order('question_id').range(from, from + 999);
      if (error && rich && from === 0) {
        out.problems.push('medworld media');
        rich = false;
        from -= 1000;
        continue;
      }
      if (error) { out.problems.push('medworld_question_ratings'); break; }
      for (const r of data || []) {
        const q = r.questions || {};
        out.medworld.push({
          ...(play ? playable(q) : {}),
          mode: tag || q.game_modes?.find?.(m => questionBanks.has(m)) || 'medworld',
          id: r.question_id, rating: r.rating, at: r.updated_at,
          q: clip(q.question, fullText ? Infinity : 400), a: clip(correctText(q.choices, q.correct), fullText ? Infinity : 160), system: q.category || null,
        });
      }
      if (!data || data.length < 1000) break;
    }
  } catch (e) { out.problems.push('medworld_question_ratings'); console.warn('[gaps] medworld ratings —', e.message); }

  if ((all || play) && !tag) await fillExtraBanks(supabase, userId, out, ratings, modes, play);
  if (play || (all && (!modes || modes.includes('amboss_qbank')))) {
    await addOtherRatings(supabase, userId, out, ratings);
  }
  if (modes) {
    out.fa = out.fa.filter(row => modes.includes(row.mode));
    out.modes = modes;
  }
  return out;
}

// ── ChatGPT connection (Custom GPT Action) ──────────────────────────────────
//
// A student makes one read-only key on /my-gaps and pastes it into a Custom
// GPT's Action as a Bearer key. The key is random (never a JWT, so
// requireAuth refuses it everywhere else) and only its SHA-256 is stored in
// gpt_keys (gpt-keys-migration.sql). It reaches /api/gpt/gaps and nothing else.

const hashKey = (k) => crypto.createHash('sha256').update(String(k)).digest('hex');
const KEY_RE = /^mvg_[A-Za-z0-9_-]{40,}$/;

function gptAuth(getSupabase) {
  return async (req, res, next) => {
    // The key comes as a Bearer header (Actions) or in the URL (/mcp/<key>):
    // ChatGPT plugins can not send a typed-in API key to an MCP server.
    const auth = req.headers.authorization || '';
    const key = req.params?.key ? String(req.params.key).trim() : auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
    if (!KEY_RE.test(key)) return res.status(401).json({ error: 'Missing or malformed Medvale ChatGPT key. Make one on the My gaps page.' });
    const supabase = getSupabase();
    if (!supabase) return res.status(503).json({ error: 'Database unavailable' });
    const { data, error } = await supabase.from('gpt_keys').select('user_id').eq('key_hash', hashKey(key)).maybeSingle();
    if (error) return res.status(503).json({ error: 'ChatGPT keys are not set up on the server yet.' });
    if (!data) return res.status(401).json({ error: 'This key was revoked or replaced. Make a new one on the My gaps page.' });
    req.userId = data.user_id;
    supabase.from('gpt_keys').update({ last_used_at: new Date().toISOString() }).eq('user_id', data.user_id).then(() => {}, () => {});
    next();
  };
}

const lc = (s) => String(s || '').toLowerCase();

/** Flat, filtered, ChatGPT-friendly view of a student's gaps. */
function gptView(raw, query) {
  const ratings = String(query.rating || '').split(',').map(s => s.trim()).filter(r => WEAK.includes(r));
  const days = Math.max(0, Math.min(3650, parseInt(query.days, 10) || 0));
  const limit = Math.max(1, Math.min(150, parseInt(query.limit, 10) || 40));
  const area = lc(query.area).trim();
  const search = lc(query.search).trim();
  const since = days ? Date.now() - days * 86400000 : 0;

  let items = [
    ...raw.fa,
    ...raw.medworld.map(r => ({ ...r, mode: 'medworld' })),
  ].map(r => ({ ...r, source: MODE_NAMES[r.mode] || r.mode }));
  if (ratings.length) items = items.filter(i => ratings.includes(i.rating));
  if (since) items = items.filter(i => i.at && Date.parse(i.at) >= since);
  if (area) items = items.filter(i => [i.system, i.topic, i.source].some(v => lc(v).includes(area)));
  if (search) items = items.filter(i => [i.q, i.a, i.topic, i.system].some(v => lc(v).includes(search)));

  const by = new Map();
  for (const it of items) {
    const sys = it.system || it.source;
    if (!by.has(sys)) by.set(sys, { area: sys, total: 0, score: 0, by_rating: {}, topics: new Map() });
    const e = by.get(sys);
    e.total += 1; e.score += WEIGHT[it.rating] || 1;
    e.by_rating[RATING_LABEL[it.rating]] = (e.by_rating[RATING_LABEL[it.rating]] || 0) + 1;
    if (it.topic) e.topics.set(it.topic, (e.topics.get(it.topic) || 0) + 1);
  }
  const areas = [...by.values()].sort((a, b) => b.score - a.score).slice(0, 30).map(e => ({
    area: e.area, total: e.total, by_rating: e.by_rating,
    top_topics: [...e.topics.entries()].sort((x, y) => y[1] - x[1]).slice(0, 8).map(([t, n]) => ({ topic: t, count: n })),
  }));

  const byRating = {};
  for (const it of items) byRating[RATING_LABEL[it.rating]] = (byRating[RATING_LABEL[it.rating]] || 0) + 1;

  const withText = items.filter(i => i.q);
  const noText = {};
  for (const it of items) if (!it.q) noText[it.source] = (noText[it.source] || 0) + 1;

  const questions = withText
    .sort((a, b) => (WEIGHT[b.rating] || 0) - (WEIGHT[a.rating] || 0) || String(b.at || '').localeCompare(String(a.at || '')))
    .slice(0, limit)
    .map(i => ({
      rating: RATING_LABEL[i.rating], source: i.source, area: i.system || null, topic: i.topic || null,
      question: i.q, correct_answer: i.a || null, rated_at: i.at ? String(i.at).slice(0, 10) : null,
    }));

  return {
    filters: { rating: ratings.length ? ratings : 'all weak', days: days || 'all time', area: area || null, search: search || null, limit },
    total_weak_ratings: items.length,
    by_rating: byRating,
    weakest_areas: areas,
    questions,
    questions_shown: questions.length,
    questions_with_text: withText.length,
    rated_without_question_text: noText,
    ...(raw.problems.length ? { warning: `Some ratings could not be read: ${raw.problems.join(', ')}` } : {}),
  };
}

function openapi(serverUrl) {
  return {
    openapi: '3.1.0',
    info: { title: 'Medvale knowledge gaps', version: '1.0.0', description: "Read the student's weak self-ratings from the Medvale USMLE study app." },
    servers: [{ url: serverUrl }],
    paths: {
      '/api/gpt/gaps': {
        get: {
          operationId: 'getMyKnowledgeGaps',
          summary: 'The questions the student rated as weak, with their weakest areas',
          description: 'Ratings: knowledge_gap (did not know it), careless_miss (knew it but slipped), lucky_guess (right without knowing why), somewhat_know (shaky). Questions are sorted weakest first, then newest. Call again with filters to narrow down (e.g. area=cardio, days=7).',
          parameters: [
            { name: 'area', in: 'query', required: false, schema: { type: 'string' }, description: 'Only this organ system / subject / topic / source (case-insensitive substring), e.g. "cardio", "renal", "Inner Circle".' },
            { name: 'search', in: 'query', required: false, schema: { type: 'string' }, description: 'Only questions whose text, answer or topic contains this word, e.g. "anemia".' },
            { name: 'rating', in: 'query', required: false, schema: { type: 'string' }, description: 'Comma-separated: knowledge_gap, careless_miss, lucky_guess, somewhat_know. Default: all four.' },
            { name: 'days', in: 'query', required: false, schema: { type: 'integer' }, description: 'Only ratings from the last N days. Default: all time.' },
            { name: 'limit', in: 'query', required: false, schema: { type: 'integer' }, description: 'How many questions to write out (1-150, default 40).' },
          ],
          responses: { 200: { description: 'Summary of weak areas plus the weakest questions', content: { 'application/json': { schema: { type: 'object', additionalProperties: true } } } } },
        },
      },
    },
    components: { schemas: {}, securitySchemes: { bearerAuth: { type: 'http', scheme: 'bearer' } } },
    security: [{ bearerAuth: [] }],
  };
}

// ── MCP server for ChatGPT plugins (Streamable HTTP, JSON responses) ─────
//
// POST /mcp/<key> speaks just enough MCP for ChatGPT's "Add custom MCP
// server" (No authentication): initialize, tools/list, tools/call, ping.
// One read-only tool. The key in the path is the same mvg_ key as above.

const MCP_INSTRUCTIONS = "You are the student's USMLE tutor. Their study app, Medvale, records how well they knew each question: Knowledge Gap = did not know it; Careless Miss = knew it but slipped; Lucky Guess = right without knowing why; Somewhat Know = shaky. Whenever they ask about their gaps, weak areas, what to study, or to be quizzed, call get_my_knowledge_gaps first (narrow with area, search, days or rating when they are specific) and never invent gaps. Start with the patterns, teach the weakest area first (mechanism, classic presentation, look-alikes), then quiz ONE short question at a time and wait for the answer. Keep it high-yield and short: they often study in bed or by voice.";

const MCP_TOOLS = [{
  name: 'get_my_knowledge_gaps',
  title: 'My Medvale knowledge gaps',
  description: "The student's weak self-ratings from Medvale: their weakest areas and topics, plus the weakest questions with the correct answers. Sorted weakest first, then newest.",
  inputSchema: {
    type: 'object',
    properties: {
      area: { type: 'string', description: 'Only this organ system / subject / topic / source (case-insensitive substring), e.g. "cardio", "renal", "Inner Circle".' },
      search: { type: 'string', description: 'Only questions whose text, answer or topic contains this word, e.g. "anemia".' },
      rating: { type: 'string', description: 'Comma-separated: knowledge_gap, careless_miss, lucky_guess, somewhat_know. Default: all four.' },
      days: { type: 'integer', description: 'Only ratings from the last N days. Default: all time.' },
      limit: { type: 'integer', description: 'How many questions to write out (1-150, default 40).' },
    },
    additionalProperties: false,
  },
  annotations: { readOnlyHint: true, openWorldHint: false, destructiveHint: false },
}];

async function mcpOne(msg, ctx) {
  const { id, method, params } = msg || {};
  const ok = (result) => ({ jsonrpc: '2.0', id, result });
  const fail = (code, message) => ({ jsonrpc: '2.0', id: id ?? null, error: { code, message } });
  if (!msg || msg.jsonrpc !== '2.0' || typeof method !== 'string') return fail(-32600, 'Invalid request');
  if (id === undefined) return null; // a notification (e.g. notifications/initialized): no reply
  switch (method) {
    case 'initialize':
      return ok({
        protocolVersion: params?.protocolVersion || '2025-06-18',
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: 'medvale-gaps', title: 'Medvale knowledge gaps', version: '1.0.0' },
        instructions: MCP_INSTRUCTIONS,
      });
    case 'ping': return ok({});
    case 'tools/list': return ok({ tools: MCP_TOOLS });
    case 'tools/call': {
      if (params?.name !== 'get_my_knowledge_gaps') return fail(-32602, `Unknown tool: ${params?.name}`);
      try {
        const view = gptView(await collectGaps(ctx.supabase, ctx.userId), params.arguments || {});
        return ok({ content: [{ type: 'text', text: JSON.stringify(view) }], structuredContent: view, isError: false });
      } catch (e) {
        console.warn('[mcp] gaps —', e.message);
        return ok({ content: [{ type: 'text', text: 'Could not read the gaps right now. Try again in a moment.' }], isError: true });
      }
    }
    default: return fail(-32601, `Method not found: ${method}`);
  }
}

// Only the signed-in export dialog requests the complement of one bank.
// Never infer an empty rating history from a failed or truncated read.
const clientModes = new Set([
  'cms_forms', 'nbme_forms', 'divine_intervention', 'amboss_ethics', 'kaplan_ethics',
  'mehlman_recall', 'past_usmle', 'nbme_images', 'uw_concise', 'mw_rapid', 'medrx_rapid',
  'hy_words', 'hy_anatomy', 'hy_screening', 'hy_risk', 'hy_prognosis', 'hy_next_step',
  'hy_diseases', 'hy_pathology', 'hy_pharmacology', 'hy_bigotry',
  'hy_diseases_rapid', 'hy_pathology_rapid', 'hy_pharmacology_rapid',
]);
const databaseModes = new Set([...questionBanks, 'amboss_qbank', 'amboss_200', 'fa_images', 'journey', 'journey_boss']);

async function bankRatings(db, userId, mode) {
  const journey = mode === 'journey' || mode === 'journey_boss';
  const table = questionBanks.has(mode) ? 'medworld_question_ratings' :
    journey ? 'journey_question_ratings' : mode === 'amboss_qbank' ? 'amboss_qbank_answers' : 'fa_question_ratings';
  const ratings = new Map();
  for (let start = 0; ; start += 1000) {
    let query = db.from(table).select('question_id,rating').eq('user_id', userId);
    if (journey) query = query.eq('source', mode === 'journey' ? 'journey' : 'boss');
    if (table === 'fa_question_ratings') query = query.eq('mode', mode);
    const { data, error } = await query.order('question_id').range(start, start + 999);
    if (error || !Array.isArray(data)) throw error || Error('Missing ratings');
    for (const row of data) if (row.rating) ratings.set(String(row.question_id), row.rating);
    if (data.length < 1000) return ratings;
  }
}

module.exports = function attachGaps({ app, getSupabase, requireAuth, rateLimit, exportBank }) {
  app.get('/api/gaps/unrated', requireAuth, rateLimit(20, 60 * 1000), async (req, res) => {
    res.set('Cache-Control', 'private, no-store');
    const db = getSupabase();
    if (!db) return res.sendStatus(503);
    const mode = String(req.query.mode || '');
    const embedded = Object.hasOwn(MODE_NAMES, mode) && !databaseModes.has(mode) && !clientModes.has(mode);
    if (!embedded && !clientModes.has(mode) && !databaseModes.has(mode)) return res.sendStatus(400);
    try {
      const fullBank = req.query.includeRated === '1';
      const ratings = await bankRatings(db, req.userId, mode);
      if (clientModes.has(mode)) return res.json(fullBank
        ? { fullBank, ratings: [...ratings] }
        : { ratedIds: [...ratings.keys()] });
      const items = [];
      function add(id, q, a, system, topic, options) {
        const rating = ratings.get(String(id));
        if ((!fullBank && rating) || !q) return;
        items.push({ mode, id, rating: rating || 'unrated', q: clip(q, Infinity), a: clip(a, Infinity), system, topic, options });
      }
      if (embedded) {
        const prefix = mode + ':';
        for (const [key, value] of serverBanks()) {
          if (key.startsWith(prefix)) add(key.slice(prefix.length), value.stem, value.answer, value.system, value.topic, value.play.options);
        }
      } else {
        for (const row of await exportBank(mode)) {
          add(row.question_id ?? row.id, row.question || row.stem || row.prompt || (mode === 'fa_images' && 'Identify the First Aid figure'),
            row.answer || correctText(row.choices || row.options, row.correct),
            row.category || row.system || row.subject || row.journey_levels?.journey_chapters?.subject, undefined, playable(row).options);
        }
      }
      res.json(fullBank ? { fullBank, items } : { items });
    } catch { res.status(503).json({ error: 'Unable to verify unrated questions.' }); }
  });

  app.get('/api/gaps/mine', requireAuth, rateLimit(20, 60 * 1000), async (req, res) => {
    const supabase = getSupabase();
    if (!supabase) return res.status(503).json({ error: 'Ratings unavailable' });
    res.set('Cache-Control', 'private, no-store');
    const modes = req.query.modes ? String(req.query.modes).split(',') : null;
    // Shared question banks require a single JSON tag for the inner join.
    if (modes && (modes.length > 40 || (modes.length > 1 && modes.some(m => questionBanks.has(m))) || modes.some(m => !/^[a-z0-9_]{1,50}$/.test(m)))) {
      return res.status(400).json({ error: 'Invalid mode filter' });
    }
    res.json(await collectGaps(supabase, req.userId, req.query.scope === 'all', modes, req.query.scope === 'retraining' && !modes));
  });

  // ChatGPT key: status / make (replaces any old one) / disconnect.
  app.get('/api/gpt/key', requireAuth, async (req, res) => {
    const supabase = getSupabase();
    if (!supabase) return res.json({ connected: false });
    const { data, error } = await supabase.from('gpt_keys').select('created_at, last_used_at').eq('user_id', req.userId).maybeSingle();
    if (error) return res.json({ connected: false, setup_needed: true });
    res.json(data ? { connected: true, created_at: data.created_at, last_used_at: data.last_used_at } : { connected: false });
  });
  app.post('/api/gpt/key', requireAuth, rateLimit(10, 60 * 60 * 1000), async (req, res) => {
    const supabase = getSupabase();
    if (!supabase) return res.status(503).json({ error: 'Database unavailable' });
    const key = `mvg_${crypto.randomBytes(32).toString('base64url')}`;
    const { error } = await supabase.from('gpt_keys').upsert(
      { user_id: req.userId, key_hash: hashKey(key), created_at: new Date().toISOString(), last_used_at: null },
      { onConflict: 'user_id' },
    );
    if (error) { console.warn('[gpt] key save —', error.message); return res.status(503).json({ error: 'setup_needed' }); }
    res.json({ key });
  });
  app.delete('/api/gpt/key', requireAuth, async (req, res) => {
    const supabase = getSupabase();
    if (!supabase) return res.status(503).json({ error: 'Database unavailable' });
    const { error } = await supabase.from('gpt_keys').delete().eq('user_id', req.userId);
    if (error) return res.status(503).json({ error: 'Could not disconnect' });
    res.json({ ok: true });
  });

  // What the Custom GPT calls.
  app.get('/api/gpt/gaps', rateLimit(60, 60 * 1000), gptAuth(getSupabase), async (req, res) => {
    res.json(gptView(await collectGaps(getSupabase(), req.userId), req.query));
  });
  // MCP for ChatGPT plugins: https://<server>/mcp/<key>
  app.post('/mcp/:key', rateLimit(120, 60 * 1000), gptAuth(getSupabase), async (req, res) => {
    const ctx = { supabase: getSupabase(), userId: req.userId };
    const body = req.body;
    const replies = Array.isArray(body)
      ? (await Promise.all(body.map(m => mcpOne(m, ctx)))).filter(Boolean)
      : [await mcpOne(body, ctx)].filter(Boolean);
    if (!replies.length) return res.status(202).end();
    res.json(Array.isArray(body) ? replies : replies[0]);
  });
  // No server-to-client stream and no sessions: say so plainly.
  app.get('/mcp/:key', (req, res) => res.status(405).set('Allow', 'POST').json({ error: 'Use POST' }));
  app.delete('/mcp/:key', (req, res) => res.status(405).set('Allow', 'POST').json({ error: 'Use POST' }));

  app.get('/api/gpt/openapi.json', (req, res) => {
    res.json(openapi(`${req.protocol}://${req.get('host')}`));
  });
};

module.exports._test = { collectGaps, playable, gptView, hashKey, KEY_RE, mcpOne };
