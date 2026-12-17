// `node tools/mw-rapid-check.mjs` — checks the Medworld Rapid bank
// (client/src/hyd/rapid). Fails (exit 1) when an item:
//   - points at a MW Concise case that does not exist, or one used twice;
//   - has no answer, or not exactly 3 distractors, or a repeated choice;
//   - has a stem over 120 characters (rapid means one breath) or no takeaway;
//   - has an answer much longer than its distractors (a giveaway).
import { RAPID_SYSTEMS, rapidItems } from '../client/src/hyd/rapid/index.js';

const problems = [];
const ratingIds = new Set();
for (const sys of RAPID_SYSTEMS) {
  const seen = new Set();
  for (const r of sys.items) {
    if (sys.standalone) {
      if (seen.has(r.id)) problems.push(`${sys.id}: ${r.id} is used twice`);
      seen.add(r.id);
      if (!sys.chapters.some(c => c.id === `gi-${r.ch}`)) problems.push(`${sys.id}: ${r.id} has unknown chapter ${r.ch}`);
      continue;
    }
    if (!sys.byId[r.from]) problems.push(`${sys.id}: ${r.from} is not a MW Concise case`);
    if (seen.has(r.from)) problems.push(`${sys.id}: ${r.from} is used twice`);
    seen.add(r.from);
  }
  const items = rapidItems(sys.id);
  for (const it of items) {
    const tag = `${sys.id} ${it.from}`;
    if (ratingIds.has(it.id)) problems.push(`${tag}: duplicate rating key ${it.id}`);
    ratingIds.add(it.id);
    if (!sys.chapters.some(c => c.id === it.chapter)) problems.push(`${tag}: unknown chapter ${it.chapter}`);
    for (const choice of it.choices.slice(1)) {
      if (!it.why[choice]?.trim()) problems.push(`${tag}: missing explanation for ${choice}`);
    }
    if (!it.a) problems.push(`${tag}: no answer (a table case needs its own a)`);
    if (it.choices.length !== 4) problems.push(`${tag}: ${it.choices.length - 1} distractors, need 3`);
    if (new Set(it.choices.map(c => String(c).toLowerCase())).size !== it.choices.length) problems.push(`${tag}: repeated choice`);
    if (!it.q || it.q.length > 120) problems.push(`${tag}: stem is ${it.q?.length || 0} chars (max 120)`);
    if (it.hy.length < 3 || it.hy.some(line => !/[.!?]$/.test(line.trim()))) {
      problems.push(`${tag}: expected a sentence explaining the answer and at least two high-yield points`);
    }
    if (new Set(it.hy).size !== it.hy.length) problems.push(`${tag}: repeated teaching point`);
    if (!it.k) problems.push(`${tag}: no takeaway`);
    const longest = Math.max(...it.choices.slice(1).map(c => String(c).length));
    if (it.a && it.a.length > longest * 1.6 + 6) problems.push(`${tag}: answer much longer than the distractors (${it.a.length} vs ${longest})`);
  }
  const avg = Math.round(items.reduce((n, i) => n + i.q.length, 0) / Math.max(1, items.length));
  console.log(`${sys.name}: ${items.length} items, average stem ${avg} chars, ${sys.standalone ? 'standalone' : `${sys.items.length}/${Object.keys(sys.byId).length} Concise cases covered`}`);
}
if (problems.length) {
  console.log(`\n${problems.length} problem(s):\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log('OK');
