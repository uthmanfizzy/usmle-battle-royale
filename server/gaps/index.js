'use strict';

// ── My knowledge gaps (for "Talk to ChatGPT about my gaps") ─────────────────
//
// GET /api/gaps/mine — every question the signed-in student rated as a weak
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
  const add = (mode, items, sysName) => {
    for (const q of items || []) {
      lookup.set(`${mode}:${q.id}`, {
        stem: q.stem, answer: q.answer,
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
      for (const [sys, items] of Object.entries(t.BANKS)) add(mode, items, () => name(sys));
    }
  } catch (e) { console.warn('[gaps] Inner Circle banks unavailable —', e.message); }
  try {
    const fa = require('../fahyq');
    const chName = (id) => fa.CHAPTERS.find(c => c.id === id)?.name || id;
    for (const [ch, items] of Object.entries(fa.BANKS)) add('fa_hy_qs', items, () => chName(ch));
  } catch (e) { console.warn('[gaps] FA HY Qs bank unavailable —', e.message); }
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

const clip = (s, n) => {
  const t = String(s || '').replace(/\*\*|==/g, '').replace(/\s+/g, ' ').trim();
  return t.length > n ? `${t.slice(0, n - 1)}…` : t;
};

module.exports = function attachGaps({ app, getSupabase, requireAuth, rateLimit }) {
  app.get('/api/gaps/mine', requireAuth, rateLimit(20, 60 * 1000), async (req, res) => {
    const supabase = getSupabase();
    if (!supabase) return res.json({ fa: [], medworld: [] });
    const out = { fa: [], medworld: [], problems: [] };
    const banks = serverBanks();

    // fa_question_ratings — every mode at once.
    try {
      for (let from = 0; from < MAX_ROWS; from += 1000) {
        const { data, error } = await supabase.from('fa_question_ratings')
          .select('mode, question_id, rating, updated_at')
          .eq('user_id', req.userId).in('rating', WEAK)
          .order('updated_at', { ascending: false }).range(from, from + 999);
        if (error) { out.problems.push('fa_question_ratings'); break; }
        for (const r of data || []) {
          const known = banks.get(`${r.mode}:${r.question_id}`);
          out.fa.push({
            mode: r.mode, id: r.question_id, rating: r.rating, at: r.updated_at,
            ...(known ? { q: clip(known.stem, 400), a: clip(known.answer, 160), topic: known.topic, system: known.system } : {}),
          });
        }
        if (!data || data.length < 1000) break;
      }
    } catch (e) { out.problems.push('fa_question_ratings'); console.warn('[gaps] fa ratings —', e.message); }

    // Medworld Original — joined to the question for its text.
    try {
      for (let from = 0; from < MAX_ROWS; from += 1000) {
        const { data, error } = await supabase.from('medworld_question_ratings')
          .select('question_id, rating, updated_at, questions!inner(question, choices, correct, category)')
          .eq('user_id', req.userId).in('rating', WEAK)
          .order('updated_at', { ascending: false }).range(from, from + 999);
        if (error) { out.problems.push('medworld_question_ratings'); break; }
        for (const r of data || []) {
          const q = r.questions || {};
          out.medworld.push({
            id: r.question_id, rating: r.rating, at: r.updated_at,
            q: clip(q.question, 400), a: clip(correctText(q.choices, q.correct), 160), system: q.category || null,
          });
        }
        if (!data || data.length < 1000) break;
      }
    } catch (e) { out.problems.push('medworld_question_ratings'); console.warn('[gaps] medworld ratings —', e.message); }

    res.json(out);
  });
};
