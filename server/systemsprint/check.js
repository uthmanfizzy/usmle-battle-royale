'use strict';

// Sanity checks for the System Sprint bank. Run: node server/systemsprint/check.js
const { SYSTEMS, questions, cyber, IMAGE_SYSTEMS, imageQuestions } = require('./bank');
const { examFits } = require('./game');

const problems = [];
const say = (q, msg) => problems.push(`${q.id}: ${msg}`);
const seenQ = new Set();

for (const q of [...questions, ...imageQuestions]) {
  if (q.imageOnly && !/^[a-z0-9-]{1,70}$/.test(q.imageKey || '')) say(q, 'image row needs an imageKey (lowercase letters, digits, dashes)');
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
  // Tighter rule for every system: the answer may not stand out as the clearly longest option.
  if (q.answer.length > longestWrong + Math.max(4, longestWrong * 0.15)) say(q, `answer longer than every option (${q.answer.length} vs ${longestWrong})`);
  if (!/[.?!)]$/.test(q.explanation.trim())) say(q, 'explanation should end with punctuation');
  if (q.question.length > 220) say(q, `question too long to read in 20 s (${q.question.length} chars)`);
  if (q.explanation.length > 320) say(q, `explanation too long to read in 10 s (${q.explanation.length} chars)`);
  // Smart quotes break nothing here, but keep the bank plain ASCII punctuation.
  for (const s of [q.question, q.answer, q.explanation, ...q.wrong, ...(q.why || [])]) {
    if (/[‘’“”]/.test(s)) { say(q, 'contains curly quotes'); break; }
  }
}

// Cyberpsychosis rows: two choices, the answer and the strongest differential.
for (const q of cyber) {
  if (!['S1', 'S2', 'B'].includes(q.exam)) say(q, `bad exam tag "${q.exam}"`);
  for (const k of ['topic', 'question', 'answer', 'explanation']) {
    if (typeof q[k] !== 'string' || !q[k].trim()) say(q, `missing ${k}`);
  }
  const d = q.wrong[0];
  if (typeof d !== 'string' || !d.trim()) say(q, 'missing differential');
  else if (d.trim().toLowerCase() === String(q.answer).trim().toLowerCase()) say(q, 'differential is the answer');
  else if (q.answer.length > d.length + Math.max(4, d.length * 0.15)) say(q, `answer clearly longer than the differential (${q.answer.length} vs ${d.length})`);
  if (typeof q.why[0] !== 'string' || !q.why[0].trim()) say(q, 'missing why-not-the-differential note');
  else if (q.why[0].length > 200) say(q, 'why-not note over 200 chars');
  const key = String(q.question).trim().toLowerCase();
  if (seenQ.has(key)) say(q, 'duplicate question text');
  seenQ.add(key);
  if (String(q.question).length > 170) say(q, `question too long to read in the 10 s cyber clock (${q.question.length} chars)`);
  if (String(q.explanation).length > 320) say(q, `explanation too long (${q.explanation.length} chars)`);
}

console.log(`System Sprint bank: ${questions.length} questions, ${cyber.length} Cyberpsychosis`);
for (const s of SYSTEMS) {
  const qs = questions.filter(q => q.system === s.id);
  const counts = ['step1', 'step2', 'both', 'all'].map(e => `${e} ${qs.filter(q => examFits(q.exam, e)).length}`).join(' · ');
  const topics = new Map();
  for (const q of qs) topics.set(q.topic, (topics.get(q.topic) || 0) + 1);
  console.log(`  ${s.icon} ${s.name}: ${qs.length} (S1 ${qs.filter(q => q.exam === 'S1').length}, S2 ${qs.filter(q => q.exam === 'S2').length}, both ${qs.filter(q => q.exam === 'B').length}) -> ${counts}`);
  console.log(`    topics: ${[...topics].map(([t, n]) => `${t} ${n}`).join(', ')}`);
  const longestAns = qs.filter(q => q.answer.length > Math.max(...q.wrong.map(w => w.length))).length;
  console.log(`    answer is the longest option in ${Math.round(100 * longestAns / qs.length)}% of questions`);
}

for (const s of IMAGE_SYSTEMS) {
  const qs = imageQuestions.filter(q => q.system === s.id);
  const longestAns = qs.filter(q => q.answer.length > Math.max(...q.wrong.map(w => w.length))).length;
  console.log(`  ${s.icon} ${s.name} (image mode): ${qs.length} questions on ${new Set(qs.map(q => q.imageKey)).size} figures; answer is the longest option in ${Math.round(100 * longestAns / Math.max(1, qs.length))}%`);
}

if (problems.length) {
  console.error(`\n${problems.length} problem(s):`);
  for (const p of problems) console.error('  ' + p);
  process.exit(1);
}
console.log('OK');
