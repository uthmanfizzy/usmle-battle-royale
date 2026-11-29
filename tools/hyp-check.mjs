// Sanity check for HY Pathology (client/src/hyd/patho).
//   node tools/hyp-check.mjs
// Every case has exactly three look-alikes, each another pathology case;
// vs is one of them; every note key in w is a **clue** in the stem.
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const file = path.resolve('client/src/hyd/patho/pathoCases.js');
const { PATHO_CASES, PATHO_CHAPTERS } = await import(pathToFileURL(file).href);
const ids = new Set(PATHO_CASES.map(c => c.id));
const chapters = new Set(PATHO_CHAPTERS.map(ch => ch.id));
const problems = [];
if (ids.size !== PATHO_CASES.length) problems.push('duplicate ids');
for (const c of PATHO_CASES) {
  const p = (m) => problems.push(`${c.id}: ${m}`);
  if (!c.id.startsWith('pa_')) p('id must start pa_');
  if (!chapters.has(c.chapter)) p(`unknown chapter ${c.chapter}`);
  for (const k of ['name', 's', 'x', 'tag']) if (!c[k]) p(`missing ${k}`);
  const look = Object.keys(c.lookalikes || {});
  if (look.length !== 3) p(`${look.length} lookalikes`);
  look.forEach(l => { if (!ids.has(l)) p(`lookalike ${l} unknown`); if (l === c.id) p('lists itself'); });
  if (!look.includes(c.vs)) p(`vs ${c.vs} not a lookalike`);
  if (!Array.isArray(c.hy) || !c.hy.length) p('no hy');
  const clues = [...c.s.matchAll(/\*\*(.+?)\*\*/g)].map(m => m[1]);
  Object.keys(c.w || {}).forEach(k => { if (!clues.includes(k)) p(`note "${k}" is not a clue in the stem`); });
}
console.log(`${PATHO_CASES.length} cases, ${PATHO_CHAPTERS.length} wards`);
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log('ok');
