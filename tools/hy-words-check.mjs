// `node tools/hy-words-check.mjs` — checks the HY Words bank
// (client/src/hyd/words). Fails (exit 1) when an item:
//   - has a duplicate id, a duplicate word, or an unknown chapter;
//   - has no answer, not exactly 3 distractors, or a repeated choice;
//   - has a word (stem) over 120 characters or no takeaway;
//   - lacks a buzzword note for a distractor;
//   - has an answer much longer than its distractors (a giveaway).
import { HY_WORDS_SYSTEMS, hyWordsItems } from '../client/src/hyd/words/index.js';

const problems = [];
for (const sys of HY_WORDS_SYSTEMS.filter(s => !s.soon)) {
  const ids = new Set();
  const words = new Set();
  const chapters = new Set(sys.chapters.map(c => c.id));
  for (const r of sys.items) {
    if (ids.has(r.id)) problems.push(`${sys.id}: ${r.id} is used twice`);
    ids.add(r.id);
    const w = r.q.toLowerCase();
    if (words.has(w)) problems.push(`${sys.id} ${r.id}: the word "${r.q}" is used twice`);
    words.add(w);
    if (!chapters.has(r.ch)) problems.push(`${sys.id} ${r.id}: unknown chapter ${r.ch}`);
    if (!Array.isArray(r.n) || r.n.length !== 3) problems.push(`${sys.id} ${r.id}: need 3 distractors`);
    for (const o of r.n || []) if (!r.w?.[o]) problems.push(`${sys.id} ${r.id}: no note for "${o}"`);
    for (const o of Object.keys(r.w || {})) if (!(r.n || []).includes(o)) problems.push(`${sys.id} ${r.id}: note for "${o}", which is not a distractor`);
  }
  const items = hyWordsItems(sys.id);
  let longest = 0;
  for (const it of items) {
    const tag = `${sys.id} ${it.from}`;
    if (!it.a) problems.push(`${tag}: no answer`);
    if (new Set(it.choices.map(c => c.toLowerCase())).size !== it.choices.length) problems.push(`${tag}: repeated choice`);
    if (!it.q || it.q.length > 120) problems.push(`${tag}: word is ${it.q?.length || 0} chars (max 120)`);
    if (!it.k) problems.push(`${tag}: no takeaway`);
    const maxWrong = Math.max(...it.choices.slice(1).map(c => c.length));
    if (it.a.length > maxWrong * 1.6 + 6) problems.push(`${tag}: answer much longer than the distractors (${it.a.length} vs ${maxWrong})`);
    if (it.a.length > maxWrong) longest++;
  }
  console.log(`${sys.name}: ${items.length} words, answer is the longest option in ${Math.round((100 * longest) / Math.max(1, items.length))}%`);
  console.log(`  ${sys.chapters.map(c => `${c.id} ${sys.items.filter(r => r.ch === c.id).length}`).join(', ')}`);
}
if (problems.length) {
  console.log(`\n${problems.length} problem(s):\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log('OK');
