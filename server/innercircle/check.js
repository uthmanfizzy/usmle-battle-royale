'use strict';

/**
 * Sanity check for the Inner Circle banks: `node server/innercircle/check.js`.
 * Fails (exit 1) on a broken row; prints the answer-is-longest rate, which
 * should stay well under half (chance is 20%).
 */

const fs = require('fs');
const path = require('path');
const { SYSTEMS, BANKS } = require('./index');
const crypto = require('crypto');
// A why.js key that is not a question id (the stem changed) is a lost note.
for (const sys of SYSTEMS) {
  let why = {};
  try { why = require(`./${sys.id}/why`); } catch { /* none yet */ }
  const ids = new Set(BANKS[sys.id].map(q => q.id));
  for (const id of Object.keys(why)) if (!ids.has(id)) { console.log(`✗ ${sys.id}/why.js: ${id} is not a question (stem edited?)`); process.exitCode = 1; }
}

// Pictures live in the client's public folder; every one a row names must exist.
const PUBLIC = path.join(__dirname, '..', '..', 'client', 'public');

let bad = 0;
const fail = (q, msg) => { bad += 1; console.log(`✗ [${q.system}/${q.section}/${q.topic}] ${msg}\n    ${q.stem.slice(0, 90)}`); };

function checkPictures(q) {
  for (const url of [q.image, q.explanationImage]) {
    if (url && !fs.existsSync(path.join(PUBLIC, url))) fail(q, `missing picture ${url}`);
  }
  // Stem pictures are the masked/cropped q_* versions, never a labelled figure.
  if (q.image && !/\/q_[a-z0-9_]+\.webp$/.test(q.image)) fail(q, 'stem picture must be a q_* (unlabelled) image');
  if (q.image && !q.imageAlt) fail(q, 'stem picture needs alt text');
}

for (const sys of SYSTEMS) {
  const bank = BANKS[sys.id];
  const stems = new Set();
  const topicSection = {};
  let longest = 0;
  let notes = 0;
  let shortest = 0;
  for (const q of bank) {
    if (q.options.length !== 5) fail(q, `has ${q.options.length} options`);
    if (new Set(q.options.map(o => o.toLowerCase())).size !== q.options.length) fail(q, 'duplicate option');
    if (stems.has(q.stem)) fail(q, 'duplicate stem');
    stems.add(q.stem);
    if (!q.topic || !q.explanation || !q.takeHome) fail(q, 'missing topic, explanation or take-home');
    if (!(q.page >= sys.pages[0] && q.page <= sys.pages[1])) fail(q, `page ${q.page} outside ${sys.pages}`);
    const marks = (q.explanation.match(/==/g) || []).length;
    if (!marks || marks % 2) fail(q, 'explanation needs balanced ==marks==');
    if (/[‘’“”]/.test(q.options.join('') + q.stem)) fail(q, 'curly quote in stem/options');
    if (q.answer.length > 12 && q.stem.toLowerCase().includes(q.answer.toLowerCase())) fail(q, 'answer appears in the stem');
    if (topicSection[q.topic] && topicSection[q.topic] !== q.section) fail(q, `topic also used in ${topicSection[q.topic]}`);
    topicSection[q.topic] = q.section;
    // Every sentence should end properly (full sentences, not notes).
    if (!/[.!?]$/.test(q.explanation.replace(/==/g, '').trim())) fail(q, 'explanation does not end in a full stop');
    checkPictures(q);
    for (const [opt, note] of Object.entries(q.why)) {
      if (!q.options.slice(1).includes(opt)) fail(q, `why note for "${opt}" matches no wrong option`);
      else if (!/[.!?]$/.test(String(note).trim())) fail(q, `why note for "${opt}" is not a full sentence`);
      else notes += 1;
    }
    const maxOther = Math.max(...q.options.slice(1).map(o => o.length));
    if (q.answer.length > maxOther) longest += 1;
    if (q.answer.length < Math.min(...q.options.slice(1).map(o => o.length))) shortest += 1;
    if (q.answer.length > maxOther * 2.2 && q.answer.length > 30) fail(q, 'correct answer is far longer than every distractor');
  }
  const topics = Object.keys(topicSection).length;
  console.log(`${sys.name}: ${bank.length} questions (${bank.filter(q => q.image).length} with a picture), ${topics} topics, ${sys.sections.length} sections; answer is longest ${Math.round((longest / bank.length) * 100)}%, shortest ${Math.round((shortest / bank.length) * 100)}%; why-wrong notes ${notes}/${bank.length * 4}`);
}
// ── Clinical Application (./clinical.js) ──
const CA = require('./clinical');
const sentence = (t) => /[.!?)]$/.test(String(t || '').trim());
for (const sys of CA.SYSTEMS) {
  const bank = CA.BANKS[sys.id];
  const stems = new Set();
  const concepts = {};
  let longest = 0;
  for (const q of bank) {
    const f = (msg) => fail({ system: `${sys.id}·CA`, section: q.section, topic: q.topic, stem: q.stem }, msg);
    checkPictures(q);
    if (q.options.length !== 5) f(`has ${q.options.length} options`);
    if (new Set(q.options.map(o => o.toLowerCase())).size !== q.options.length) f('duplicate option');
    if (stems.has(q.stem)) f('duplicate stem');
    stems.add(q.stem);
    if (!(q.page >= sys.pages[0] && q.page <= sys.pages[1])) f(`page ${q.page} outside ${sys.pages}`);
    for (const k of ['reason', 'clue', 'take']) if (!sentence(q[k])) f(`${k} missing or not a full sentence`);
    for (const o of q.options.slice(1)) if (!sentence(q.why[o])) f(`no full-sentence why note for "${o}"`);
    if (/[‘’“”]/.test(q.options.join('') + q.stem)) f('curly quote in stem/options');
    const lines = Math.ceil(q.stem.length / 95) + (q.stem.match(/\n/g) || []).length;
    if (q.stem.length < 120 || lines > 10) f(`stem length ${q.stem.length} chars (~${lines} lines) outside the 3-7 line vignette`);
    if (q.answer.length > 12 && q.stem.toLowerCase().includes(q.answer.toLowerCase())) f('answer appears in the stem');
    (concepts[q.concept] ||= []).push(q);
    if (q.answer.length > Math.max(...q.options.slice(1).map(o => o.length))) longest += 1;
  }
  const single = Object.entries(concepts).filter(([, v]) => v.length < 2).map(([k]) => k);
  if (single.length) console.log(`  ! ${sys.id} CA concepts with no second scenario (Ask me again): ${single.join(', ')}`);
  console.log(`${sys.name} · Clinical Application: ${bank.length} questions, ${Object.keys(concepts).length} concepts; answer is longest ${Math.round((longest / bank.length) * 100)}%`);
}

// ── Challenge (./challenge.js) ──
// The NBME-level standard (Dec 2026): no maximum length but at least 7 lines;
// purposeful distracting findings, each explained; a named closest wrong
// option; wrong-option notes that say when that option becomes right; a mix
// of decision types; and never a Clinical Application stem made longer.
const CH = require('./challenge');
const KINDS = ['diagnosis', 'next-step', 'sequence', 'escalation', 'exception', 'priority', 'interpretation', 'complication', 'prognosis', 'prevention', 'ethics'];
const words = (t) => new Set(String(t).toLowerCase().match(/[a-z0-9]+/g) || []);
const jaccard = (a, b) => { let n = 0; for (const w of a) if (b.has(w)) n += 1; return n / (a.size + b.size - n || 1); };
const caStems = Object.values(CA.BANKS).flat().map(q => words(q.stem));
const regen = [];
for (const sys of CH.SYSTEMS) {
  const bank = CH.BANKS[sys.id];
  const stems = new Set();
  const concepts = new Set();
  const kinds = {};
  let longest = 0;
  let totalLines = 0;
  for (const q of bank) {
    const f = (msg) => { regen.push(`${sys.id}/${q.section}/${q.topic}: ${msg}`); fail({ system: `${sys.id}·CH`, section: q.section, topic: q.topic, stem: q.stem }, msg); };
    checkPictures(q);
    if (q.options.length !== 5) f(`has ${q.options.length} options`);
    if (new Set(q.options.map(o => o.toLowerCase())).size !== q.options.length) f('duplicate option');
    if (stems.has(q.stem)) f('duplicate stem');
    stems.add(q.stem);
    if (concepts.has(q.concept)) f(`concept ${q.concept} used twice`);
    concepts.add(q.concept);
    if (!(q.page >= sys.pages[0] && q.page <= sys.pages[1])) f(`page ${q.page} outside ${sys.pages}`);
    if (!KINDS.includes(q.kind)) f(`kind "${q.kind}" is not one of ${KINDS.join(', ')}`);
    kinds[q.kind] = (kinds[q.kind] || 0) + 1;
    for (const k of ['reason', 'clue', 'take', 'closest']) if (!sentence(q[k])) f(`${k} missing or not a full sentence`);
    if (!q.near || !q.options.slice(1).includes(q.near)) f('near must name one of the wrong options (index 1-4)');
    if (!Array.isArray(q.noise) || !q.noise.length || q.noise.some(x => !sentence(x))) f('needs 1+ full-sentence distracting-information notes');
    if (!Array.isArray(q.steps) || q.steps.length < 3 || q.steps.some(x => !sentence(x))) f('needs 3+ full-sentence reasoning steps');
    for (const o of q.options.slice(1)) {
      const w = q.why[o];
      if (!sentence(w)) f(`no full-sentence why note for "${o}"`);
      else if (!/\b(if|when|would|once|after|before|unless|only|reserved|indicated|used|considered|treats?|for (a|an|the)|is for|are for|first-line|such as|fits?|suits?|causes?|gives?|shows?|is diagnosed|typically|helps?|acceptable|appropriate|recommended|needed|required|suspected|likely)\b/i.test(w)) f(`why note for "${o}" does not say when it becomes right`);
    }
    if (/[‘’“”]/.test(q.options.join('') + q.stem)) f('curly quote in stem/options');
    const lines = q.stem.split('\n').reduce((n, l) => n + Math.ceil(l.length / 95), 0);
    totalLines += lines;
    if (lines < 7 || q.stem.length < 600) f(`stem ~${lines} lines / ${q.stem.length} chars, under the 7-line minimum`);
    if (q.answer.length > 12 && q.stem.toLowerCase().includes(q.answer.toLowerCase())) f('answer appears in the stem');
    const w = words(q.stem);
    const near = Math.max(0, ...caStems.map(c => jaccard(w, c)));
    if (near > 0.45) f(`stem overlaps a Clinical Application stem (${Math.round(near * 100)}%)`);
    if (q.answer.length > Math.max(...q.options.slice(1).map(o => o.length))) longest += 1;
  }
  for (const [k, n] of Object.entries(kinds)) {
    if (n / bank.length > 0.4) { bad += 1; console.log(`✗ ${sys.id}·CH: ${Math.round((n / bank.length) * 100)}% of questions are "${k}"; mix the decision types`); }
  }
  console.log(`${sys.name} · Challenge: ${bank.length} questions, ${concepts.size} concepts, ~${Math.round(totalLines / (bank.length || 1))} lines a stem; answer is longest ${Math.round((longest / bank.length) * 100)}%`);
  console.log(`  kinds: ${Object.entries(kinds).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k} ${n}`).join(' · ')}`);
}
const legacy = require('./challenge/legacy.json');
const aliased = Object.keys(CH.catalog().aliases).length;
const retired = Object.keys(legacy).filter(id => !Object.values(CH.BANKS).flat().some(q => q.id === id)).length;
console.log(`Challenge audit: ${retired} retired question ids, ${aliased} carry their ratings to a rewritten question${retired - aliased ? `, ${retired - aliased} concept(s) dropped (ratings kept, unlinked)` : ''}.`);
if (regen.length) console.log(`Challenge: ${regen.length} problem(s) flagged for regeneration.`);

if (bad) { console.log(`\n${bad} problem(s).`); process.exit(1); }
console.log('OK');
