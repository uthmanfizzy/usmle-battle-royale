'use strict';
// node server/faalgo/check.js — validates every FA Clinical Algorithms bank and
// prints the coverage tracker (per algorithm, difficulty mix, question types).
// FAALGO_ONLY=cardio,gi node server/faalgo/check.js checks just those chapters.
const { BANKS, CHAPTERS, DIFFS, TYPES } = require('./index');

let problems = 0;
const bad = (q, msg) => { problems++; console.log(`${q.id || '?'} [${q.sec}] ${msg}`); };
const isText = (v) => typeof v === 'string' && v.trim().length > 0;
const textOrList = (v) => v === undefined || isText(v) || (Array.isArray(v) && v.length && v.every(isText));

const ids = new Set();
const ONLY = process.env.FAALGO_ONLY ? process.env.FAALGO_ONLY.split(',') : null;
for (const ch of CHAPTERS) {
  if (ONLY && !ONLY.includes(ch.id)) continue;
  const bank = BANKS[ch.id];
  const stems = new Set();
  let longest = 0;
  for (const q of bank) {
    if (!/^[a-z]+-\d{2}-\d{2}$/.test(q.id || '')) bad(q, 'id must look like neu-05-03');
    if (ids.has(q.id)) bad(q, 'duplicate id');
    ids.add(q.id);
    const sec = ch.sections.find(s => s[0] === q.sec);
    if (!sec) bad(q, `section ${q.sec} is not one of the chapter's algorithms`);
    else if (!(q.page >= sec[2] && q.page <= sec[3])) bad(q, `page ${q.page} is outside ${q.sec} (${sec[2]}-${sec[3]})`);
    for (const f of ['topic', 'sub', 'concept', 'stem', 'ask', 'expl', 'obj']) if (!isText(q[f])) bad(q, `missing ${f}`);
    if (!TYPES.includes(q.type)) bad(q, `type "${q.type}" is not one of the question types`);
    if (!DIFFS[q.diff]) bad(q, `diff "${q.diff}" should be E, M or H`);
    if (!/\?$/.test((q.ask || '').trim())) bad(q, 'the question line should end with ?');
    if (!Array.isArray(q.options) || q.options.length !== 5) { bad(q, 'needs 5 options'); continue; }
    const lower = q.options.map(o => String(o).trim().toLowerCase());
    if (new Set(lower).size !== 5) bad(q, 'duplicate options');
    const longestWrong = Math.max(...q.options.slice(1).map(o => o.length));
    if (q.answer.length > longestWrong * 1.5 + 8) bad(q, `answer stands out by length (${q.answer.length} vs ${longestWrong})`);
    if (q.answer.length > longestWrong) longest++;
    if (q.answer.length > 6 && `${q.stem} ${q.ask}`.toLowerCase().includes(q.answer.toLowerCase())) bad(q, 'answer appears in the stem');
    if (stems.has(q.stem)) bad(q, 'duplicate stem');
    stems.add(q.stem);
    if (!/\*\*[^*]+\*\*/.test(q.expl || '')) bad(q, 'explanation has no **bold** key term');
    if (((q.expl || '').match(/\*\*/g) || []).length % 2) bad(q, 'unbalanced ** in explanation');
    const all = [q.expl, q.obj, ...(q.hyf || []), ...(q.path || [])].join(' ');
    if (/\b(option|choice|answer) [A-E]\b/i.test(all)) bad(q, 'refers to an option letter (options are shuffled)');
    if (!Array.isArray(q.clues) || q.clues.length < 2 || !q.clues.every(c => Array.isArray(c) && c.length === 2 && c.every(isText))) bad(q, 'clues should be 2+ [finding, meaning] pairs');
    if (!Array.isArray(q.path) || q.path.length < 3 || !q.path.every(isText)) bad(q, 'path should have 3+ steps');
    if (!Array.isArray(q.hyf) || !q.hyf.length || !q.hyf.every(isText)) bad(q, 'needs at least one high-yield fact');
    for (const f of ['inv', 'mgmt', 'comp']) if (!textOrList(q[f])) bad(q, `${f} should be text or a list of text`);
    if (q.table && !(Array.isArray(q.table.head) && Array.isArray(q.table.rows) && q.table.rows.every(r => r.length === q.table.head.length))) bad(q, 'table rows must match the header');
    if (q.flag !== undefined && !isText(q.flag)) bad(q, 'flag should be text');
    if (!['draft', 'reviewed'].includes(q.review)) bad(q, 'review should be draft or reviewed');
  }

  // Coverage tracker.
  const n = bank.length;
  console.log(`\n${ch.name}: ${n} questions`);
  for (const [id, title] of ch.sections) {
    const qs = bank.filter(q => q.sec === id);
    const d = Object.keys(DIFFS).map(k => `${k}${qs.filter(q => q.diff === k).length}`).join(' ');
    console.log(`  ${id.padEnd(6)} ${title.padEnd(38)} ${String(qs.length).padStart(3)}  ${d}  topics: ${[...new Set(qs.map(q => q.topic))].join(', ')}`);
  }
  const pct = (k) => Math.round((bank.filter(q => q.diff === k).length / n) * 100);
  console.log(`  difficulty: Easy ${pct('E')}% · Moderate ${pct('M')}% · Hard ${pct('H')}% (target 20/50/30)`);
  const types = {};
  bank.forEach(q => { types[q.type] = (types[q.type] || 0) + 1; });
  console.log('  types:', types);
  console.log(`  answer is the longest option: ${Math.round((longest / n) * 100)}% (chance ≈ 20%)`);
  const flagged = bank.filter(q => q.flag);
  console.log(`  flagged for verification: ${flagged.length}`);
  flagged.forEach(q => console.log(`    ${q.id}: ${q.flag}`));
}
console.log(problems ? `\n${problems} problem(s)` : '\nOK');
process.exit(problems ? 1 : 0);
