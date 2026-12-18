// Checks hyd/strongOptions.js (HY Fun Qbank answer-choice swaps).
//   node tools/hyf-options-check.mjs
// Every dropped id must be one of the case's look-alikes, every added id a
// real HY Fun case (not the answer, not already offered) with a why-not, and
// each case must still offer exactly three wrong choices.
import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import os from 'node:os';

const { build } = createRequire(path.resolve('client/package.json'))('esbuild');
// Every HY Fun case module (HY Diseases, Pathology, Pharmacology).
const MODS = {
  'bioCases': 'BIO_CASES', 'immuno/immunoCases': 'IMMUNO_CASES', 'heme/hemeCases': 'HEME_CASES',
  'repro/reproCases': 'REPRO_CASES', 'micro/microCases': 'MICRO_CASES', 'renal/renalCases': 'RENAL_CASES',
  'resp/respCases': 'RESP_CASES', 'endo/endoCases': 'ENDO_CASES', 'gi/giCases': 'GI_CASES',
  'psych/psychCases': 'PSYCH_CASES', 'cardio/cardioCases': 'CARDIO_CASES', 'patho/pathoCases': 'PATHO_CASES', 'patho/biochem': 'BP_CASES',
  'patho/endo': 'PE_CASES', 'patho/repro': 'PR_CASES', 'patho/heme': 'PH_CASES', 'patho/immuno': 'PI_CASES',
  'patho/psych': 'PP_CASES', 'patho/renal': 'PN_CASES', 'patho/cardio': 'PC_CASES', 'patho/micro': 'PM_CASES', 'pharm/psych': 'RP_CASES', 'pharm/cardio': 'RC_CASES', 'pharm/biochem': 'RB_CASES', 'pharm/micro': 'RM_CASES',
};
const hyd = path.resolve('client/src/hyd');
const out = path.join(os.tmpdir(), `hyf-options-${process.pid}.mjs`);
await build({
  stdin: {
    contents: Object.entries(MODS).map(([f, v], i) => `import { ${v} as m${i} } from ${JSON.stringify(path.join(hyd, f))};`).join('\n')
      + `\nexport const ALL = [${Object.keys(MODS).map((_, i) => `...m${i}`).join(', ')}];`
      + `\nexport { STRONG_OPTIONS, strongLookalikes } from ${JSON.stringify(path.join(hyd, 'strongOptions.js'))};`,
    resolveDir: hyd, loader: 'js',
  },
  bundle: true, format: 'esm', platform: 'node', outfile: out, logLevel: 'error',
});
const { ALL, STRONG_OPTIONS, strongLookalikes } = await import(pathToFileURL(out).href);
const byId = Object.fromEntries(ALL.map(c => [c.id, c]));
const errs = [];
for (const [id, o] of Object.entries(STRONG_OPTIONS)) {
  const c = byId[id];
  if (!c) { errs.push(`${id}: not an HY Fun case`); continue; }
  for (const d of o.drop) if (!(d in (c.lookalikes || {}))) errs.push(`${id}: drop ${d} is not a look-alike`);
  for (const [a, why] of Object.entries(o.add)) {
    if (!byId[a]) errs.push(`${id}: add ${a} is not an HY Fun case`);
    if (a === id) errs.push(`${id}: adds itself`);
    if (a in (c.lookalikes || {}) && !o.drop.includes(a)) errs.push(`${id}: ${a} already offered`);
    if (!why || why.length < 40) errs.push(`${id}: ${a} needs a why-not`);
  }
  const n = Object.keys(strongLookalikes(c)).length;
  if (n !== 3) errs.push(`${id}: ${n} wrong choices, needs 3`);
}
console.log(errs.length ? errs.join('\n') : `ok: ${Object.keys(STRONG_OPTIONS).length} cases with stronger choices`);
process.exit(errs.length ? 1 : 0);
