// Builds server/hyfun/pool.json: the HY Diseases, HY Pathology and HY
// Pharmacology Qbank cases as plain multiple-choice questions, so live modes
// (Medathon) can draw on them. The banks are client code; rerun this after
// adding cases:
//   node tools/hyfun-pool/build.mjs
import { build } from '../../client/node_modules/esbuild/lib/main.js';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(mkdtempSync(path.join(tmpdir(), 'hyfun-')), 'entry.mjs');
await build({ entryPoints: [path.join(here, 'entry.js')], bundle: true, format: 'esm', platform: 'node', outfile: out, logLevel: 'error' });
const { BANKS, cardOf, choicesOf } = await import(pathToFileURL(out).href);

const LETTERS = 'ABCDEFGH';
const plain = (s) => String(s || '').replace(/\*\*/g, '').trim();
const questions = [];
const skipped = [];
for (const bank of BANKS) {
  for (const [subject, cases] of bank.parts) {
    for (const c of cases) {
      const q = cardOf(c);
      const { correct, options } = choicesOf(c);
      const stem = plain(q?.s);
      const uniq = [...new Set(options.filter(Boolean))];
      if (!stem || !correct || uniq.length < 2 || !uniq.includes(correct)) { skipped.push(`${bank.source}:${c.id}`); continue; }
      const hy = Array.isArray(q.hy) ? q.hy.map(h => `• ${plain(h)}`).join('\n') : '';
      questions.push({
        id: `hyf_${c.id}`,
        source: bank.source,
        subject,
        question: `${stem}\n\n${bank.ask}`,
        options: uniq,
        correct: LETTERS[uniq.indexOf(correct)],
        explanation: [plain(q.x), hy].filter(Boolean).join('\n\n'),
      });
    }
  }
}
const file = path.resolve(here, '../../server/hyfun/pool.json');
writeFileSync(file, JSON.stringify({ built: new Date().toISOString().slice(0, 10), questions }) + '\n');
const count = (s) => questions.filter(q => q.source === s).length;
console.log(`wrote ${questions.length} questions: ${BANKS.map(b => `${b.source} ${count(b.source)}`).join(', ')}`);
if (skipped.length) console.log(`skipped ${skipped.length} (no stem or too few choices): ${skipped.slice(0, 10).join(', ')}${skipped.length > 10 ? '…' : ''}`);
