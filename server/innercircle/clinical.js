'use strict';

/**
 * Inner Circle · Clinical Application — the middle of the three Inner Circle
 * tracks (Rapid Recall · Clinical Application · Challenge). Each question is a
 * 3–5 line Step 2 CK vignette (up to 7 with labs) that makes the student APPLY
 * one Inner Circle concept: diagnosis, next step, best test, first-line
 * treatment, a threshold, a complication.
 *
 * Banks are CODE in clinical/<system>/<section>.js; run
 * `node server/innercircle/check.js` after editing. Row shape:
 *
 *   {
 *     c: 'concept-key',          // rows sharing c test the same concept in a
 *                                // different scenario ("Ask me again")
 *     topic, page,               // Inner Circle topic and notes page
 *     stem,                      // the vignette; '\n' starts a lab line
 *     options: [correct, wrong x4],
 *     why: [why wrong 1..4],     // aligned with options[1..4]: why it is wrong
 *                                // here AND when it would be right
 *     reason,                    // clinical reasoning, full sentences
 *     clue,                      // the decisive finding
 *     take,                      // Inner Circle takeaway (one line)
 *     verify?,                   // set when a point should be checked against
 *                                // current guidelines (shown as a flag)
 *   }
 */

const crypto = require('crypto');

const SYSTEMS = [
  {
    id: 'gi', name: 'Gastroenterology', icon: '🍽️', pages: [467, 581],
    sections: [
      ['Salivary Glands & Esophagus', './clinical/gi/esophagus'],
      ['Stomach & Dyspepsia', './clinical/gi/stomach'],
      ['Diarrhea & Constipation', './clinical/gi/diarrhea'],
      ['Liver', './clinical/gi/liver'],
      ['Gallbladder & Bile Ducts', './clinical/gi/biliary'],
      ['Pancreas & Spleen', './clinical/gi/pancreas'],
      ['Small Bowel, IBS & IBD', './clinical/gi/smallbowel'],
      ['Colon & Lower GI Bleeding', './clinical/gi/colon'],
      ['Anorectal, Peritoneum & Hernia', './clinical/gi/anorectal'],
      ['GI Tumors & Miscellaneous', './clinical/gi/tumors'],
      ['Pediatric GI', './clinical/gi/peds'],
      ['Surgery, Trauma & GI Bleeding', './clinical/gi/surgery'],
    ],
  },
];

const ID_RE = /^icca_[a-z0-9]+-[0-9a-f]{10}$/;

function build(sys) {
  const out = [];
  for (const [section, file] of sys.sections) {
    let rows;
    try { rows = require(file); } catch (e) { if (e.code === 'MODULE_NOT_FOUND') continue; throw e; }
    for (const r of rows) {
      const id = `icca_${sys.id}-${crypto.createHash('sha1').update(r.stem).digest('hex').slice(0, 10)}`;
      out.push({
        id, system: sys.id, section, concept: `${sys.id}:${r.c}`, topic: r.topic, page: r.page,
        stem: r.stem, answer: r.options[0], options: r.options,
        why: Object.fromEntries(r.options.slice(1).map((o, i) => [o, r.why?.[i] || null])),
        reason: r.reason, clue: r.clue, take: r.take, verify: r.verify || null,
      });
    }
  }
  return out;
}

const BANKS = Object.fromEntries(SYSTEMS.map(s => [s.id, build(s)]));
const BY_ID = new Map(Object.values(BANKS).flat().map(q => [q.id, q]));
const BY_CONCEPT = new Map();
for (const q of BY_ID.values()) {
  if (!BY_CONCEPT.has(q.concept)) BY_CONCEPT.set(q.concept, []);
  BY_CONCEPT.get(q.concept).push(q);
}
const COUNTS = [10, 20, 40, 0];

function shuffle(a) {
  const r = a.slice();
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}

function catalog() {
  return {
    track: 'clinical',
    systems: SYSTEMS.filter(s => BANKS[s.id].length).map(s => {
      const bank = BANKS[s.id];
      return {
        id: s.id, name: s.name, icon: s.icon, pages: s.pages, count: bank.length, images: 0,
        concepts: new Set(bank.map(q => q.concept)).size,
        ids: bank.map(q => q.id),
        sections: s.sections.map(([name]) => {
          const qs = bank.filter(q => q.section === name);
          const topics = [];
          for (const q of qs) {
            let t = topics.find(x => x.id === q.topic);
            if (!t) topics.push(t = { id: q.topic, count: 0, ids: [] });
            t.count += 1; t.ids.push(q.id);
          }
          return { id: name, count: qs.length, topics };
        }).filter(sec => sec.count),
      };
    }),
    counts: COUNTS,
  };
}

/** One question as the page gets it: options shuffled, the answer's index. */
function serve(q) {
  const options = shuffle(q.options);
  return {
    id: q.id, track: 'clinical', system: q.system, section: q.section, topic: q.topic, page: q.page,
    stem: q.stem, options, correct: options.indexOf(q.answer),
    why: options.map(o => (o === q.answer ? null : q.why[o] || null)),
    reason: q.reason, clue: q.clue, takeHome: q.take, verify: q.verify,
    // How many other scenarios test this concept ("Ask me again").
    variants: BY_CONCEPT.get(q.concept).length - 1,
  };
}

/**
 * A block, as for Rapid Recall, but one scenario per concept: a concept is
 * never asked twice in a block while other concepts are left to fill it.
 */
function run({ parts, count, ids, unrated, rated }) {
  const only = (ids && ids.length) || unrated ? new Set(ids || []) : null;
  const ratedSet = new Set(rated || []);
  const pool = [];
  const done = new Set();
  for (const part of parts) {
    if (!BANKS[part.system] || done.has(part.system)) continue;
    done.add(part.system);
    const want = new Set((part.topics || []).map(String));
    for (const q of BANKS[part.system]) {
      if ((!want.size || want.has(q.topic))
        && (!only || only.has(q.id) || (unrated && !ratedSet.has(q.id)))) pool.push(q);
    }
  }
  const n = COUNTS.includes(Number(count)) ? Number(count) : 20;
  const seen = new Set();
  const first = [];
  const repeats = [];
  for (const q of shuffle(pool)) {
    if (seen.has(q.concept)) repeats.push(q); else { seen.add(q.concept); first.push(q); }
  }
  // Fill with second scenarios only when every concept is already in.
  const picked = [...first, ...repeats];
  return (n ? picked.slice(0, n) : picked).map(serve);
}

/** "Ask me again": another scenario of the same concept, not one in `exclude`. */
function again(id, exclude) {
  const q = BY_ID.get(id);
  if (!q) return null;
  const skip = new Set([id, ...exclude]);
  const rest = BY_CONCEPT.get(q.concept).filter(x => !skip.has(x.id));
  return rest.length ? serve(shuffle(rest)[0]) : null;
}

module.exports = { SYSTEMS, BANKS, ID_RE, catalog, run, again };
