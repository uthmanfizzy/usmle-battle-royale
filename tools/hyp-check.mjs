// Sanity check for HY Pathology (client/src/hyd/patho): General Pathology
// (pa_) and Biochemistry (pb_).
//   node tools/hyp-check.mjs
// Every case has exactly three look-alikes, each another case in the same
// subject; vs is one of them; every note key in w is a **clue** in the stem.
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const load = (f) => import(pathToFileURL(path.resolve('client/src/hyd/patho', f)).href);
const { PATHO_CASES, PATHO_CHAPTERS } = await load('pathoCases.js');
// The biochem index imports its parts without extensions (Vite style), so
// load the parts directly here.
const fs = await import('node:fs');
// A subject folder: its parts (loaded directly) and the ward ids in index.js.
async function folder(dir, files, prefix) {
  const parts = await Promise.all(files.map(f => load(`${dir}/${f}`)));
  const src = fs.readFileSync(path.resolve('client/src/hyd/patho', dir, 'index.js'), 'utf8');
  const chapters = [...src.matchAll(new RegExp(`\\{ id: '(${prefix.replace('_', '-')}[a-z0-9-]+)'`, 'g'))].map(m => m[1]);
  return { prefix, cases: parts.flatMap(m => m.default), chapters };
}
const problems = [];
const { default: pulm } = await import('../client/src/hyd/pulmonary/patho.js');
const { giPatho } = await import('../client/src/hyd/giFun/index.js');
const subjects = [
  { prefix: 'pgi_', cases: giPatho.cases, chapters: giPatho.chapters.map(ch => ch.id) },
  { prefix: 'plu_', cases: pulm.cases, chapters: pulm.chapters.map(ch => ch.id) },
  { prefix: 'pa_', cases: PATHO_CASES, chapters: PATHO_CHAPTERS.map(ch => ch.id) },
  await folder('biochem', ['bpMolecular.js', 'bpCell.js', 'bpMetabolism.js'], 'pb_'),
  await folder('endo', ['peGlands.js', 'peAdrenalPancreas.js'], 'pe_'),
  await folder('repro', ['prDevPregnancy.js', 'prOrgans.js'], 'pr_'),
  await folder('heme', ['phRed.js', 'phClot.js', 'phNeoplasm.js'], 'ph_'),
  await folder('immuno', ['piResponses.js', 'piDefects.js'], 'pi_'),
  await folder('psych', ['ppMind.js', 'ppBody.js'], 'pp_'),
  await folder('renal', ['pnPhysiology.js', 'pnGlomerular.js', 'pnMasses.js'], 'pn_'),
  await folder('cardio', ['pcDevFlow.js', 'pcRhythmVessel.js', 'pcHeart.js'], 'pc_'),
  await folder('micro', ['pmBacteria.js', 'pmToxinGenes.js', 'pmVirusParasite.js'], 'pm_'),
];
for (const { prefix, cases, chapters: chList } of subjects) {
const ids = new Set(cases.map(c => c.id));
const chapters = new Set(chList);
if (ids.size !== cases.length) problems.push(`${prefix}: duplicate ids`);
for (const ch of chapters) if (cases.filter(c => c.chapter === ch).length < 1) problems.push(`${ch}: empty ward`);
for (const c of cases) {
  const p = (m) => problems.push(`${c.id}: ${m}`);
  if (!c.id.startsWith(prefix)) p(`id must start ${prefix}`);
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
console.log(`${prefix} ${cases.length} cases, ${chapters.size} wards`);
}
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log('ok');
