'use strict';

/**
 * node server/fajourney/check.js
 *
 * Validates every FA Clinical Journey:
 *   - required fields on every layer; MCQ options unique, correct listed first
 *   - Examiner Mode: every wrong option explained (closest or others), clues given
 *   - Algorithm Lab: EVERY combination of the variables is enumerated and must
 *     hit a rule; answers must be real choices; the base case must be a
 *     playable (non-invalid, non-ambiguous) outcome; every rule must be reachable
 *   - no answer-is-the-longest giveaway pattern across the bank (warning)
 *   - inventory entries name journeys that exist
 * Exits 1 on any error.
 */

const { journeys, combos, comboKey, ruleFor } = require('./index');

const errors = [];
const warns = [];
const err = (j, m) => errors.push(`${j}: ${m}`);
const warn = (j, m) => warns.push(`${j}: ${m}`);
const nonEmpty = (s) => typeof s === 'string' && s.trim().length > 0;

function checkMcq(jid, name, L, min = 4) {
  if (!L) return err(jid, `${name} missing`);
  if (!nonEmpty(L.stem)) err(jid, `${name}.stem missing`);
  if (!Array.isArray(L.options) || L.options.length < min) err(jid, `${name} needs at least ${min} options`);
  else if (new Set(L.options).size !== L.options.length) err(jid, `${name} has duplicate options`);
  if (/[‘’“”]/.test(JSON.stringify(L))) warn(jid, `${name} contains curly quotes`);
}

let longest = 0;
let mcqs = 0;
const ids = new Set();
let combosTotal = 0;

for (const j of journeys()) {
  const id = j.id;
  if (ids.has(id)) err(id, 'duplicate journey id');
  ids.add(id);
  for (const f of ['system', 'section', 'concept', 'title']) if (!nonEmpty(j[f])) err(id, `${f} missing`);
  if (!Array.isArray(j.refs) || !j.refs.length) err(id, 'refs missing');
  if (!j.review?.checked) err(id, 'review.checked date missing');

  // Layer 1
  checkMcq(id, 'l1', j.l1, 5);
  if (!nonEmpty(j.l1.explanation)) err(id, 'l1.explanation missing');
  else if ((j.l1.explanation.match(/==/g) || []).length % 2) err(id, 'l1.explanation has an unbalanced == mark');

  // Layer 2
  checkMcq(id, 'l2', j.l2, 4);
  for (const f of ['means', 'matters', 'shift', 'rule']) if (!nonEmpty(j.l2[f])) err(id, `l2.${f} missing`);

  // Layer 4
  checkMcq(id, 'l4', j.l4, 5);
  const L4 = j.l4;
  if (!Array.isArray(L4.clues) || !L4.clues.length) err(id, 'l4.clues missing');
  for (const f of ['reasoning', 'rule']) if (!nonEmpty(L4[f])) err(id, `l4.${f} missing`);
  const wrong = L4.options.slice(1);
  if (!L4.closest || !wrong.includes(L4.closest.option)) err(id, 'l4.closest.option must be one of the wrong options');
  const explained = new Set([L4.closest?.option, ...(L4.others || []).map(o => o.option)]);
  for (const o of wrong) if (!explained.has(o)) err(id, `l4 wrong option not explained: "${o}"`);
  for (const o of L4.others || []) if (!wrong.includes(o.option)) err(id, `l4.others names an option that is not a wrong option: "${o.option}"`);
  if (/\b(diagnosis|syndrome)\b/i.test(L4.stem) && /\bis\b.*\b(diagnosis)\b/i.test(L4.stem)) warn(id, 'l4 stem may name the diagnosis');

  for (const L of [j.l1, j.l2, j.l4]) {
    mcqs += 1;
    const len = L.options.map(o => o.length);
    if (len[0] === Math.max(...len) && len.filter(x => x === len[0]).length === 1) longest += 1;
  }

  // Layer 3
  if (j.l3) {
    const lab = j.l3;
    if (!nonEmpty(lab.case) || !nonEmpty(lab.ask)) err(id, 'l3.case / l3.ask missing');
    const choiceIds = new Set((lab.choices || []).map(c => c.id));
    if (choiceIds.size < 3) err(id, 'l3 needs at least 3 choices');
    const varIds = new Set();
    for (const v of lab.variables || []) {
      if (varIds.has(v.id)) err(id, `l3 variable id repeated: ${v.id}`);
      varIds.add(v.id);
      if (!v.options || v.options.length < 2) err(id, `l3 variable ${v.id} needs 2+ options`);
      if (!v.options.some(o => o.v === v.base)) err(id, `l3 variable ${v.id} base "${v.base}" is not an option`);
    }
    for (const r of lab.rules || []) {
      for (const [k, want] of Object.entries(r.when || {})) {
        const v = lab.variables.find(x => x.id === k);
        if (!v) { err(id, `l3 rule uses unknown variable ${k}`); continue; }
        for (const w of [].concat(want)) if (!v.options.some(o => o.v === w)) err(id, `l3 rule uses unknown value ${k}=${w}`);
      }
      const kinds = ['answer', 'ambiguous', 'invalid'].filter(k => r[k] !== undefined);
      if (kinds.length !== 1) err(id, `l3 rule must have exactly one of answer/ambiguous/invalid: ${JSON.stringify(r.when)}`);
      if (r.answer !== undefined && !choiceIds.has(r.answer)) err(id, `l3 rule answer "${r.answer}" is not a choice`);
      if ((r.answer !== undefined || r.ambiguous !== undefined) && !nonEmpty(r.why)) err(id, `l3 rule ${JSON.stringify(r.when)} needs a why`);
    }
    const used = new Set();
    for (const c of combos(lab.variables)) {
      combosTotal += 1;
      const r = ruleFor(lab, c);
      if (!r) { err(id, `l3 combination has no rule: ${comboKey(lab.variables, c)}`); continue; }
      used.add(r);
    }
    (lab.rules || []).forEach((r, i) => { if (!used.has(r)) err(id, `l3 rule #${i + 1} ${JSON.stringify(r.when)} is never reached`); });
    const base = Object.fromEntries(lab.variables.map(v => [v.id, v.base]));
    const br = ruleFor(lab, base);
    if (!br || br.answer === undefined) err(id, 'l3 base case must have a definite answer');
    const answered = new Set(lab.rules.filter(r => r.answer).map(r => r.answer));
    if (answered.size < 2) warn(id, 'l3 has only one possible answer — is a lab worth it?');
  }
}

const rate = Math.round((longest / mcqs) * 100);
console.log(`FA Clinical Journeys: ${ids.size} journeys, ${mcqs} MCQ layers, ${combosTotal} Algorithm Lab combinations checked.`);
console.log(`Correct answer is the longest option in ${rate}% of MCQ layers.`);
if (rate > 45) warns.push(`bank: correct answer is the longest option ${rate}% of the time`);

// Inventory
const { catalog } = require('./index');
for (const [sys, inv] of Object.entries(catalog().inventory)) {
  for (const s of inv.sections) for (const jid of s.journeys) if (!ids.has(jid)) errors.push(`inventory ${sys}/${s.id}: unknown journey ${jid}`);
}

warns.forEach(w => console.warn(`WARN  ${w}`));
errors.forEach(e => console.error(`ERROR ${e}`));
if (errors.length) { console.error(`${errors.length} error(s).`); process.exit(1); }
console.log('OK');
