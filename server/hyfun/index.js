'use strict';
/**
 * HY Fun banks — HY Diseases, HY Pathology and HY Pharmacology — as plain
 * multiple-choice questions for the live modes (Medathon).
 *
 * The banks are client code (client/src/hyd); pool.json is built from them by
 * `node tools/hyfun-pool/build.mjs`, with the same stems and answer choices
 * the Qbank shows. Rerun it after adding cases.
 *
 * Each question carries `subject` as a Medathon subject key (cardiology,
 * renal, psychiatry…) so a run spreads over systems like the main bank.
 */
let questions = [];
try { ({ questions } = require('./pool.json')); }
catch (err) { console.warn('[hyfun] pool.json unavailable —', err.message); }

const SOURCES = ['hy_diseases', 'hy_pathology', 'hy_pharmacology'];

const bySource = new Map(SOURCES.map(s => [s, []]));
for (const q of questions) {
  if (!bySource.has(q.source)) continue;
  bySource.get(q.source).push({
    id: q.id,
    subject: q.subject,
    difficulty: 'medium',
    question: q.question,
    options: q.options,
    correct: q.correct,
    explanation: q.explanation || '',
    game_modes: [q.source],
    _hyfun: true,
  });
}

/** A fresh copy of one bank's questions (callers may shuffle it). */
const poolFor = (source) => (bySource.get(source) || []).slice();

module.exports = { SOURCES, poolFor, counts: () => Object.fromEntries([...bySource].map(([k, v]) => [k, v.length])) };
