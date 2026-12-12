'use strict';

/**
 * FA Clinical Journeys — First Aid Journey's Step 2 CK Qbank, rebuilt so each
 * high-yield fact becomes a small clinical journey of three or four layers:
 *
 *   1. Knowledge         — the First Aid fact (reuses an FA HY Qs question
 *                          when one exists, so its id stays the same)
 *   2. Clinical Instinct — what the finding means, why it matters, how it
 *                          shifts the differential, and one rule to carry
 *   3. Algorithm Lab     — one case with switchable variables; every
 *                          combination has a stored, checked outcome
 *                          (optional: left out when no honest variable exists)
 *   4. Examiner Mode     — an original NBME-style vignette on the same concept
 *
 * The journeys are code (journeys/*.js), so a change ships with a commit; run
 * `node server/fajourney/check.js` after editing. The Algorithm Lab's
 * decisions are a rule table (first match wins), never generated at run time.
 *
 * Per-layer progress lives in fa_journey_progress (fa-journey-migration.sql);
 * first attempts are write-once so retries and exploration never overwrite
 * them. The recall rating per journey uses fa_question_ratings, mode
 * 'fa_journey'.
 */

const crypto = require('crypto');

const FILES = ['./journeys/obstetrics', './journeys/neurology', './journeys/renal'];

// First Aid for the Step 2 CK chapters the journeys belong to (ids match FA HY Qs).
const SYSTEMS = [
  { id: 'neuro2', name: 'Neurology', icon: '🧠' },
  { id: 'ob', name: 'Obstetrics', icon: '🤰' },
  { id: 'renal2', name: 'Renal & Genitourinary', icon: '🫘' },
];

const LAYERS = ['l1', 'l2', 'l3', 'l4'];

/** Every combination of an Algorithm Lab's variables, as { var: value } objects. */
function combos(variables) {
  let out = [{}];
  for (const v of variables) {
    const next = [];
    for (const c of out) for (const o of v.options) next.push({ ...c, [v.id]: o.v });
    out = next;
  }
  return out;
}
const comboKey = (variables, c) => variables.map(v => `${v.id}=${c[v.id]}`).join('|');

/** Does a rule's `when` ({ var: value | [values] }) match this combination? */
function matches(when, c) {
  return Object.entries(when || {}).every(([k, want]) => (Array.isArray(want) ? want.includes(c[k]) : c[k] === want));
}
/** The first rule that matches (rules are ordered: first match wins). */
function ruleFor(lab, c) {
  return (lab.rules || []).find(r => matches(r.when, c)) || null;
}

/** The FA HY Qs question a journey's Layer 1 points at, by chapter + topic. */
function hyqLayer1(ref) {
  const fa = require('../fahyq');
  const q = (fa.BANKS[ref.chapter] || []).find(x => x.topic === ref.topic && (!ref.stemHas || x.stem.includes(ref.stemHas)));
  if (!q) throw new Error(`fajourney: FA HY Qs question not found (${ref.chapter} / ${ref.topic})`);
  return { id: q.id, source: 'fa_hy_qs', page: q.page, book: 'First Aid for the Step 2 CK', stem: q.stem, options: q.options, explanation: q.explanation };
}

function build(j) {
  const l1 = j.l1.hyq
    ? hyqLayer1(j.l1.hyq)
    : {
      // A Layer 1 written for the journey (no FA HY Qs question yet): a stable
      // id from the stem, the same scheme FA HY Qs uses.
      id: `${j.system}-${crypto.createHash('sha1').update(j.l1.stem).digest('hex').slice(0, 10)}`,
      source: 'journey', page: j.l1.page || null, book: j.l1.book || null,
      stem: j.l1.stem, options: j.l1.options, explanation: j.l1.explanation,
    };
  let l3 = null;
  if (j.l3) {
    const all = combos(j.l3.variables);
    const table = {};
    for (const c of all) {
      const r = ruleFor(j.l3, c);
      table[comboKey(j.l3.variables, c)] = r ? (j.l3.rules.indexOf(r)) : -1;
    }
    l3 = { ...j.l3, table, total: all.length };
  }
  return { ...j, l1, l3, layers: j.l3 ? 4 : 3 };
}

let JOURNEYS = null;
function journeys() {
  if (!JOURNEYS) JOURNEYS = FILES.flatMap(f => require(f)).map(build);
  return JOURNEYS;
}
const byId = (id) => journeys().find(j => j.id === id);

/** Curriculum coverage: which book sections have journeys, and which are still to write. */
function inventory() {
  const out = {};
  for (const f of FILES) {
    const mod = require(f);
    if (mod.INVENTORY) out[mod.INVENTORY.system] = mod.INVENTORY;
  }
  return out;
}

function catalog() {
  const js = journeys();
  return {
    systems: SYSTEMS.map(s => ({ ...s, count: js.filter(j => j.system === s.id).length })).filter(s => s.count),
    journeys: js.map(j => ({
      id: j.id, system: j.system, section: j.section, concept: j.concept, title: j.title,
      layers: j.layers, l1Id: j.l1.id, l1Source: j.l1.source, status: j.review?.status || 'draft',
    })),
    inventory: inventory(),
  };
}

function shuffle(a) {
  const r = a.slice();
  for (let i = r.length - 1; i > 0; i--) { const k = Math.floor(Math.random() * (i + 1)); [r[i], r[k]] = [r[k], r[i]]; }
  return r;
}
// A multiple-choice layer for the browser: options shuffled, the correct index marked.
function mcq(layer) {
  const options = shuffle(layer.options);
  return { ...layer, options, correct: options.indexOf(layer.options[0]) };
}

/** Journeys ready to play: the same data, each MCQ layer shuffled. */
function prepare(j) {
  return {
    id: j.id, system: j.system, section: j.section, concept: j.concept, title: j.title,
    tags: j.tags || [], refs: j.refs || [], review: j.review || null, layers: j.layers,
    l1: mcq(j.l1), l2: mcq(j.l2), l3: j.l3, l4: mcq(j.l4),
  };
}

// ── Progress ────────────────────────────────────────────────────────────────
const JID = /^[a-z0-9][a-z0-9-]{2,63}$/;
const bool = (v) => (v === true || v === false ? v : undefined);
const tally = (v) => (v && Number.isFinite(v.right) && Number.isFinite(v.total)
  ? { right: Math.max(0, Math.min(99, Math.round(v.right))), total: Math.max(0, Math.min(99, Math.round(v.total))) } : undefined);

/** One layer's state, cleaned: MCQ layers are booleans, the Algorithm Lab a right/total tally. */
function cleanLayer(name, v) {
  if (!v || typeof v !== 'object') return undefined;
  const pick = name === 'l3' ? tally : bool;
  const out = { first: pick(v.first), last: pick(v.last), tries: Math.max(0, Math.min(999, Number(v.tries) || 0)) };
  if (name === 'l3') out.explored = Math.max(0, Math.min(999, Number(v.explored) || 0));
  return out;
}
/**
 * Merge a new report into the saved state. The first attempt is WRITE-ONCE:
 * whatever was recorded first stays, so retries and later exploration are
 * tracked separately (last, tries) and never rewrite first-attempt accuracy.
 */
function merge(saved, incoming) {
  const out = { ...(saved || {}) };
  for (const name of LAYERS) {
    const v = cleanLayer(name, incoming?.[name]);
    if (!v) continue;
    const s = out[name] || {};
    out[name] = {
      first: s.first !== undefined ? s.first : v.first,
      last: v.last !== undefined ? v.last : s.last,
      tries: Math.max(s.tries || 0, v.tries || 0),
      ...(name === 'l3' ? { explored: Math.max(s.explored || 0, v.explored || 0) } : {}),
    };
  }
  if (incoming?.done && !out.completed_at) out.completed_at = new Date().toISOString();
  return out;
}

function mount(app, { rateLimit, requireAuth, getSupabase, isMissingTable }) {
  app.get('/api/fa-journey/catalog', rateLimit(60, 60000), (req, res) => res.json(catalog()));

  // The journeys of a block, in the order asked for.
  app.post('/api/fa-journey/run', rateLimit(30, 60000), (req, res) => {
    const ids = (Array.isArray(req.body?.ids) ? req.body.ids : []).map(String).filter(x => JID.test(x)).slice(0, 200);
    res.json({ journeys: ids.map(byId).filter(Boolean).map(prepare) });
  });

  app.get('/api/fa-journey/progress', requireAuth, async (req, res) => {
    const supabase = getSupabase();
    if (!supabase) return res.json({ progress: {}, reason: 'no_supabase' });
    try {
      const out = {};
      for (let from = 0; from < 10000; from += 1000) {
        const { data, error } = await supabase.from('fa_journey_progress')
          .select('journey_id, state').eq('user_id', req.userId)
          .order('journey_id', { ascending: true }).range(from, from + 999);
        if (error) return res.json({ progress: {}, reason: isMissingTable(error, 'fa_journey_progress') ? 'missing_table' : 'failed' });
        (data || []).forEach(r => { out[r.journey_id] = r.state || {}; });
        if (!data || data.length < 1000) break;
      }
      res.json({ progress: out });
    } catch (err) {
      console.warn('[fa-journey progress] failed —', err.message);
      res.json({ progress: {}, reason: 'failed' });
    }
  });

  // { journey_id, state: { l1: {first,last,tries}, ..., done } } — merged with what is saved.
  app.post('/api/fa-journey/progress', requireAuth, rateLimit(240, 60000), async (req, res) => {
    const jid = String(req.body?.journey_id || '');
    if (!JID.test(jid) || !byId(jid)) return res.status(400).json({ error: 'Unknown journey.' });
    const supabase = getSupabase();
    if (!supabase) return res.json({ ok: false, reason: 'no_supabase' });
    try {
      const { data: row, error: readErr } = await supabase.from('fa_journey_progress')
        .select('state').eq('user_id', req.userId).eq('journey_id', jid).maybeSingle();
      if (readErr) {
        return res.json({ ok: false, reason: isMissingTable(readErr, 'fa_journey_progress') ? 'missing_table' : 'failed' });
      }
      const state = merge(row?.state, req.body?.state);
      const { error } = await supabase.from('fa_journey_progress').upsert(
        { user_id: req.userId, journey_id: jid, state, updated_at: new Date().toISOString() },
        { onConflict: 'user_id,journey_id' },
      );
      if (error) return res.json({ ok: false, reason: isMissingTable(error, 'fa_journey_progress') ? 'missing_table' : 'failed' });
      res.json({ ok: true, state });
    } catch (err) {
      console.warn('[fa-journey progress POST] failed —', err.message);
      res.json({ ok: false, reason: 'failed' });
    }
  });
}

module.exports = { journeys, byId, catalog, prepare, combos, comboKey, ruleFor, matches, merge, SYSTEMS, mount };
