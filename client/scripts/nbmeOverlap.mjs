// Run node scripts/nbmeOverlap.mjs after updating forms, local banks or rules.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { signature } from '../../server/nbmeOverlap.mjs';
import uwc from '../src/hyd/banks/uwc.js';
import { SCENARIOS } from '../src/ethics/ethicsData.js';
import { MEDRX_RAPID_SYSTEMS } from '../src/medrx/rapid/index.js';

const dir = new URL('../src/data/nbme/', import.meta.url);
export async function generateOverlap() {
  const forms = {};
  for (const file of readdirSync(dir)) {
    const match = /^step1(?:Form(\d+)|Free120(Old|New))?\.json$/.exec(file);
    if (!match) continue;
    const number = match[2] ? 'free120-' + match[2].toLowerCase() : match[1] || '1';
    const blocks = JSON.parse(readFileSync(new URL(file, dir)));
    forms[number] = blocks.flatMap(b => b.practice || b.questions).map(q =>
      signature(q.id, q.stem, q.options.map(o => o.t), q.answer, q.explain));
  }
  const concise = Object.values(uwc.data).flatMap(({ cases }) => cases.map(q =>
    signature(q.src, q.s + ' ' + q.ask, [q.a, ...Object.keys(q.wrong)], 0,
      [q.x, q.hy, q.w, q.wrong, q.ow])));
  const ethics = SCENARIOS.map(q => signature(q.id, q.ctx + ' ' + q.says,
    q.opts.map(o => o.t), 0, [q.rule, q.hy, q.opts.map(o => o.why)]));
  const rapid = MEDRX_RAPID_SYSTEMS.flatMap(s => s.items.map(q =>
    signature(q.id, q.q, [q.a, ...q.n], 0, [q.k, q.w])));
  return { forms, concise, ethics, rapid };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  writeFileSync(new URL('stepOneOverlap.json', dir), JSON.stringify(await generateOverlap()) + '\n');
}
