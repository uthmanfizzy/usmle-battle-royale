// Sanity check for HY Pharmacology (client/src/hyd/pharm).
//   node tools/hyph-check.mjs
// Every case: three look-alikes that are other cases, vs among them, every
// clue note in the stem, an ask line, and HY points written "prompt: answer".
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';

const load = (f) => import(pathToFileURL(path.resolve('client/src/hyd/pharm', f)).href);
async function folder(dir, files, prefix) {
  const parts = await Promise.all(files.map(f => load(`${dir}/${f}`)));
  const src = fs.readFileSync(path.resolve('client/src/hyd/pharm', dir, 'index.js'), 'utf8');
  const chapters = [...src.matchAll(new RegExp(`\\{ id: '(${prefix.replace('_', '-')}[a-z0-9-]+)'`, 'g'))].map(m => m[1]);
  return { prefix, cases: parts.flatMap(m => m.default), chapters };
}
const problems = [];
const { default: pulm } = await import('../client/src/hyd/pulmonary/pharm.js');
const { renalPharm } = await import('../client/src/hyd/renalFun/index.js');
const { endoPharm } = await import('../client/src/hyd/endoFun/index.js');
const { reproPharm } = await import('../client/src/hyd/reproFun/index.js');
const { immunoPharm } = await import('../client/src/hyd/immunoFun/index.js');
const { giPharm } = await import('../client/src/hyd/giFun/index.js');
const subjects = [
  { prefix: 'rgi_', cases: giPharm.cases, chapters: giPharm.chapters.map(ch => ch.id) },
  { prefix: 'rim_', cases: immunoPharm.cases, chapters: immunoPharm.chapters.map(ch => ch.id) },
  { prefix: 'rrp_', cases: reproPharm.cases, chapters: reproPharm.chapters.map(ch => ch.id) },
  { prefix: 'ren_', cases: endoPharm.cases, chapters: endoPharm.chapters.map(ch => ch.id) },
  { prefix: 'rrn_', cases: renalPharm.cases, chapters: renalPharm.chapters.map(ch => ch.id) },
  { prefix: 'rlu_', cases: pulm.cases, chapters: pulm.chapters.map(ch => ch.id) },
  await folder('psych', ['rpAntipsychotic.js', 'rpMood.js', 'rpAddiction.js'], 'rp_'),
  await folder('cardio', ['rcPressure.js', 'rcPumpLipid.js', 'rcRhythm.js'], 'rc_'),
  await folder('biochem', ['rbNucleotide.js', 'rbMachinery.js', 'rbMetabolic.js'], 'rb_'),
  await folder('micro', ['rmAntibacterial.js', 'rmMycoFungalParasite.js', 'rmAntiviral.js'], 'rm_'),
];
for (const { prefix, cases, chapters: chList } of subjects) {
  const ids = new Set(cases.map(c => c.id));
  const names = new Set(cases.map(c => c.name));
  const chapters = new Set(chList);
  if (ids.size !== cases.length) problems.push(`${prefix}: duplicate ids`);
  if (names.size !== cases.length) problems.push(`${prefix}: duplicate names`);
  for (const ch of chapters) if (!cases.some(c => c.chapter === ch)) problems.push(`${ch}: empty ward`);
  for (const c of cases) {
    const p = (m) => problems.push(`${c.id}: ${m}`);
    if (!c.id.startsWith(prefix)) p(`id must start ${prefix}`);
    if (!chapters.has(c.chapter)) p(`unknown chapter ${c.chapter}`);
    for (const k of ['name', 's', 'x', 'tag', 'ask']) if (!c[k]) p(`missing ${k}`);
    const look = Object.keys(c.lookalikes || {});
    if (look.length !== 3) p(`${look.length} lookalikes`);
    look.forEach(l => { if (!ids.has(l)) p(`lookalike ${l} unknown`); if (l === c.id) p('lists itself'); });
    if (!look.includes(c.vs)) p(`vs ${c.vs} not a lookalike`);
    if (!Array.isArray(c.hy) || c.hy.length < 1 || c.hy.length > 5) p('needs 1-5 hy');
    for (const h of c.hy || []) if (!/^([^:]{3,70}):\s+(.+)$/.test(h)) p(`hy not "prompt: answer": ${h.slice(0, 40)}`);
    const clues = [...c.s.matchAll(/\*\*(.+?)\*\*/g)].map(m => m[1]);
    if (!clues.length) p('no clue');
    clues.forEach(k => { if (!c.w?.[k]) p(`clue "${k}" has no note`); });
    Object.keys(c.w || {}).forEach(k => { if (!clues.includes(k)) p(`note "${k}" is not a clue`); });
    if (/[‘’“”]/.test(JSON.stringify(c))) p('smart quotes');
  }
  console.log(`${prefix} ${cases.length} cases, ${chapters.size} wards`);
}
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
console.log('ok');
