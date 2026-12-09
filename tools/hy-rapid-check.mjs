// `node tools/hy-rapid-check.mjs` — checks the HY Fun Rapid banks
// (client/src/hyd/rapid/hyfun.js). Fails (exit 1) when an item:
//   - has a duplicate id or an unknown chapter;
//   - has no answer, not exactly 3 distractors, or a repeated choice;
//   - has a stem over 120 characters or no takeaway;
//   - lacks a why-not note for a distractor;
//   - has an answer much longer than its distractors (a giveaway);
//   - (systems with a `notes` map) has fewer than 3 high-yield points, a
//     "would be right if" note missing for a distractor, or a note keyed to
//     text that is not one of its distractors; or a note for an unknown id.
import { HY_RAPID_BANKS, hyRapidItems } from '../client/src/hyd/rapid/hyfun.js';

const problems = [];
for (const [bank, systems] of Object.entries(HY_RAPID_BANKS)) for (const sys of systems.filter(x => !x.soon)) {
  const seen = new Set();
  const chapters = new Set(sys.chapters.map(c => c.id));
  for (const r of sys.items) {
    if (seen.has(r.id)) problems.push(`${sys.id}: ${r.id} is used twice`);
    seen.add(r.id);
    if (!chapters.has(r.ch)) problems.push(`${sys.id}: ${r.id} has unknown chapter ${r.ch}`);
    if (!Array.isArray(r.n) || r.n.length !== 3) problems.push(`${sys.id} ${r.id}: need 3 distractors`);
    for (const o of r.n || []) if (!r.w?.[o]) problems.push(`${sys.id} ${r.id}: no why-not note for "${o}"`);
    if (sys.notes || r.hy || r.when) {
      const note = sys.notes ? sys.notes[r.id] : { hy: r.hy, when: r.when };
      if (!note || !Array.isArray(note.hy) || note.hy.length < 3) problems.push(`${sys.id} ${r.id}: needs 3+ high-yield points`);
      for (const o of r.n || []) if (!note?.when?.[o]) problems.push(`${sys.id} ${r.id}: no "would be right if" note for "${o}"`);
      for (const o of Object.keys(note?.when || {})) if (!(r.n || []).includes(o)) problems.push(`${sys.id} ${r.id}: note for "${o}", which is not a distractor`);
    }
  }
  for (const id of Object.keys(sys.notes || {})) if (!seen.has(id)) problems.push(`${sys.id}: notes for unknown item ${id}`);
  const items = hyRapidItems(bank, sys.id);
  let longest = 0;
  for (const it of items) {
    const tag = `${sys.id} ${it.from}`;
    if (!it.a) problems.push(`${tag}: no answer`);
    if (new Set(it.choices.map(c => String(c).toLowerCase())).size !== it.choices.length) problems.push(`${tag}: repeated choice`);
    if (!it.q || it.q.length > 120) problems.push(`${tag}: stem is ${it.q?.length || 0} chars (max 120)`);
    if (!it.k) problems.push(`${tag}: no takeaway`);
    const maxWrong = Math.max(...it.choices.slice(1).map(c => String(c).length));
    if (it.a.length > maxWrong * 1.6 + 6) problems.push(`${tag}: answer much longer than the distractors (${it.a.length} vs ${maxWrong})`);
    if (it.a.length > maxWrong) longest++;
  }
  const avg = Math.round(items.reduce((n, i) => n + i.q.length, 0) / Math.max(1, items.length));
  const perCh = sys.chapters.map(c => `${c.id} ${sys.items.filter(r => r.ch === c.id).length}`).join(', ');
  console.log(`${bank} · ${sys.name}: ${items.length} items, average stem ${avg} chars, answer is the longest option in ${Math.round((100 * longest) / Math.max(1, items.length))}%`);
  console.log(`  ${perCh}`);
}
if (problems.length) {
  console.log(`\n${problems.length} problem(s):\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log('OK');
