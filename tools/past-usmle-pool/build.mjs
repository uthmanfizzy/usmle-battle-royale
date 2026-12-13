// Builds server/systemsprint/bank/past-usmle.json: the Past USMLE recall
// papers (HY Fun, client/src/hyd/pastStep1) as plain questions for the
// Psychosis HY mode. The papers are client code; rerun this after adding or
// changing a paper:
//   node tools/past-usmle-pool/build.mjs
// Ids are PU-<paper id>-<position>, the same position the Past USMLE ratings
// use, so they stay stable as long as papers are only appended to.
import { build } from '../../client/node_modules/esbuild/lib/main.js';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(mkdtempSync(path.join(tmpdir(), 'pastusmle-')), 'entry.mjs');
await build({ entryPoints: [path.resolve(here, '../../client/src/hyd/pastStep1/index.js')], bundle: true, format: 'esm', platform: 'node', outfile: out, logLevel: 'error' });
const { PAPERS } = await import(pathToFileURL(out).href);

const questions = [];
const skipped = [];
for (const p of PAPERS) {
  const items = await p.load();
  if (items.length !== p.count) throw new Error(`Update the count for ${p.id} in pastStep1/index.js`);
  items.forEach((q, i) => {
    const id = `PU-${p.id}-${String(i + 1).padStart(3, '0')}`;
    const opts = Array.isArray(q.o) ? q.o.map(o => String(o).trim()) : [];
    const answer = opts[q.a];
    const wrong = opts.filter((_, j) => j !== q.a);
    if (!q.q || !answer || wrong.length < 1 || new Set(opts).size !== opts.length) { skipped.push(id); return; }
    questions.push({
      id,
      exam: p.step === 2 ? 'S2' : 'S1',
      paper: p.id,
      topic: q.s || (p.step === 2 ? 'Step 2 CK' : 'Step 1'),
      question: String(q.q).trim(),
      img: q.img || null,
      imgAlt: q.imgAlt || null,
      answer,
      wrong,
      explanation: String(q.why || '').trim(),
    });
  });
}
const file = path.resolve(here, '../../server/systemsprint/bank/past-usmle.json');
writeFileSync(file, JSON.stringify({ built: new Date().toISOString().slice(0, 10), papers: PAPERS.map(p => ({ id: p.id, step: p.step, title: p.title, count: p.count })), questions }) + '\n');
const n = (e) => questions.filter(q => q.exam === e).length;
console.log(`wrote ${questions.length} questions: Step 1 ${n('S1')}, Step 2 CK ${n('S2')}`);
if (skipped.length) console.log(`skipped ${skipped.length}: ${skipped.slice(0, 20).join(', ')}`);
