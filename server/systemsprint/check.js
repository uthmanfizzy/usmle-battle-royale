'use strict';

// Sanity checks for the System Sprint bank. Run: node server/systemsprint/check.js
const { SYSTEMS, questions } = require('./bank');
const { examFits } = require('./game');

const problems = [];
const say = (q, msg) => problems.push(`${q.id}: ${msg}`);
const seenQ = new Set();

for (const q of questions) {
  if (!['S1', 'S2', 'B'].includes(q.exam)) say(q, `bad exam tag "${q.exam}"`);
  for (const k of ['topic', 'question', 'answer', 'explanation']) {
    if (typeof q[k] !== 'string' || !q[k].trim()) say(q, `missing ${k}`);
  }
  if (!Array.isArray(q.wrong) || q.wrong.length !== 3) { say(q, 'needs exactly 3 wrong options'); continue; }
  const opts = [q.answer, ...q.wrong].map(s => String(s).trim().toLowerCase());
  if (new Set(opts).size !== 4) say(q, 'options are not all different');
  if (!Array.isArray(q.why) || q.why.length !== 3 || q.why.some(w => typeof w !== 'string' || !w.trim())) say(q, 'needs 3 why-wrong notes (bank/why)');
  else if (q.why.some(w => w.length > 200)) say(q, 'why-wrong note over 200 chars');
  const key = q.question.trim().toLowerCase();
  if (seenQ.has(key)) say(q, 'duplicate question text');
  seenQ.add(key);
  // The answer must not give itself away by length.
  const longestWrong = Math.max(...q.wrong.map(w => w.length));
  if (q.answer.length > longestWrong * 1.5 + 8) say(q, `answer much longer than the options (${q.answer.length} vs ${longestWrong})`);
  if (!/[.?!)]$/.test(q.explanation.trim())) say(q, 'explanation should end with punctuation');
  if (q.question.length > 220) say(q, `question too long to read in 20 s (${q.question.length} chars)`);
  if (q.explanation.length > 320) say(q, `explanation too long to read in 10 s (${q.explanation.length} chars)`);
  // Smart quotes break nothing here, but keep the bank plain ASCII punctuation.
  for (const s of [q.question, q.answer, q.explanation, ...q.wrong, ...(q.why || [])]) {
    if (/[‘’“”]/.test(s)) { say(q, 'contains curly quotes'); break; }
  }
}

console.log(`System Sprint bank: ${questions.length} questions`);
for (const s of SYSTEMS) {
  const qs = questions.filter(q => q.system === s.id);
  const counts = ['step1', 'step2', 'both', 'all'].map(e => `${e} ${qs.filter(q => examFits(q.exam, e)).length}`).join(' · ');
  const topics = new Map();
  for (const q of qs) topics.set(q.topic, (topics.get(q.topic) || 0) + 1);
  console.log(`  ${s.icon} ${s.name}: ${qs.length} (S1 ${qs.filter(q => q.exam === 'S1').length}, S2 ${qs.filter(q => q.exam === 'S2').length}, both ${qs.filter(q => q.exam === 'B').length}) -> ${counts}`);
  console.log(`    topics: ${[...topics].map(([t, n]) => `${t} ${n}`).join(', ')}`);
}

if (problems.length) {
  console.error(`\n${problems.length} problem(s):`);
  for (const p of problems) console.error('  ' + p);
  process.exit(1);
}
console.log('OK');
