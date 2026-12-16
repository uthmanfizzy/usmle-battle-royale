'use strict';

/**
 * The engine behind the Inner Circle vignette tracks (Clinical Application in
 * ./clinical.js, Challenge in ./challenge.js). Each track is a list of systems
 * whose sections are bank files of rows; see those files for the row shape.
 *
 *   makeTrack({ track: 'clinical', prefix: 'icca', systems })
 *
 * gives { SYSTEMS, BANKS, ID_RE, catalog, run, again }. Question ids are
 * `<prefix>_<system>-<sha1(stem) first 10>`, so editing a stem changes its id.
 */

const crypto = require('crypto');

const COUNTS = [10, 20, 40, 0];

function shuffle(a) {
  const r = a.slice();
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}

function makeTrack({ track, prefix, systems, legacy = {} }) {
  const ID_RE = new RegExp(`^${prefix}_[a-z0-9]+-[0-9a-f]{10}$`);

  function build(sys) {
    const out = [];
    for (const [section, file] of sys.sections) {
      let rows;
      try { rows = require(file); } catch (e) { if (e.code === 'MODULE_NOT_FOUND' && String(e.message).includes(file)) continue; throw e; }
      // Some sections share a differential between rapid and clinical prompts.
      for (const r of rows[track] ?? rows) {
        const id = `${prefix}_${sys.id}-${crypto.createHash('sha1').update(r.stem).digest('hex').slice(0, 10)}`;
        out.push({
          id, system: sys.id, section, concept: `${sys.id}:${r.c}`, topic: r.topic, page: r.page,
          image: r.img ? `/inner-circle/${sys.id}/${r.img}.webp` : null,
          imageAlt: r.alt || null,
          explanationImage: r.exp ? `/inner-circle/${sys.id}/${r.exp}.webp` : null,
          stem: r.stem, answer: r.options[0], options: r.options,
          why: Object.fromEntries(r.options.slice(1).map((o, i) => [o, r.why?.[i] || null])),
          reason: r.reason, clue: r.clue, take: r.take, verify: r.verify || null,
          steps: Array.isArray(r.steps) ? r.steps : null,
          trap: r.trap || null,
          // Challenge only: what kind of decision it tests, the distracting
          // findings and why they do not decide it, and the closest wrong option.
          kind: r.kind || null,
          noise: Array.isArray(r.noise) ? r.noise : null,
          near: r.near ? r.options[r.near] : null,
          closest: r.closest || null,
        });
      }
    }
    return out;
  }

  const BANKS = Object.fromEntries(systems.map(s => [s.id, build(s)]));
  const BY_ID = new Map(Object.values(BANKS).flat().map(q => [q.id, q]));
  const BY_CONCEPT = new Map();
  for (const q of BY_ID.values()) {
    if (!BY_CONCEPT.has(q.concept)) BY_CONCEPT.set(q.concept, []);
    BY_CONCEPT.get(q.concept).push(q);
  }

  // Questions that were retired or regenerated keep their ratings: an old id
  // points at the current question of the same concept (nothing is deleted).
  const ALIASES = {};
  for (const [old, info] of Object.entries(legacy)) {
    const now = BY_CONCEPT.get(info.concept);
    if (now && !BY_ID.has(old)) ALIASES[old] = now[0].id;
  }

  function catalog() {
    return {
      track, aliases: ALIASES,
      systems: systems.filter(s => BANKS[s.id].length).map(s => {
        const bank = BANKS[s.id];
        return {
          id: s.id, name: s.name, icon: s.icon, pages: s.pages, count: bank.length, images: bank.filter(q => q.image).length,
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
      id: q.id, track, system: q.system, section: q.section, topic: q.topic, page: q.page,
      image: q.image, imageAlt: q.imageAlt, explanationImage: q.explanationImage,
      stem: q.stem, options, correct: options.indexOf(q.answer),
      why: options.map(o => (o === q.answer ? null : q.why[o] || null)),
      reason: q.reason, clue: q.clue, takeHome: q.take, verify: q.verify,
      steps: q.steps, trap: q.trap,
      kind: q.kind, noise: q.noise, closest: q.closest,
      near: q.near ? options.indexOf(q.near) : null,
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

  return { SYSTEMS: systems, BANKS, ID_RE, catalog, run, again };
}

module.exports = { makeTrack };
