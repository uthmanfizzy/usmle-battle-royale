// Builds server/systemsprint/bank/past-usmle.json: the Past USMLE recall
// papers (HY Fun, client/src/hyd/pastStep1) as plain questions for the
// Psychosis HY mode. The papers are client code; rerun this after adding or
// changing a paper:
//   node tools/past-usmle-pool/build.mjs
// Ids are PU-<paper id>-<position>, the same position the Past USMLE ratings
// use, so they stay stable as long as papers are only appended to.
import { uniqueQuestions } from '../../client/src/hyd/pastStep1/unique.js';
import { subjectOf } from '../../client/src/hyd/pastStep1/study.js';
import { optionDisplay } from '../../client/src/hyd/pastStep1/optionDisplay.js';
import { explanationLines } from '../../client/src/hyd/pastStep1/explanation.js';
import facts from '../../client/src/hyd/pastStep1/reviewFacts.json' with { type: 'json' };
import { biostats } from '../../server/systemsprint/bank/psychosis.js';
import { adapt } from './sprint.mjs';
import { build } from '../../client/node_modules/esbuild/lib/main.js';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(mkdtempSync(path.join(tmpdir(), 'pastusmle-')), 'entry.mjs');
await build({ entryPoints: [path.resolve(here, '../../client/src/hyd/pastStep1/index.js')], bundle: true, format: 'esm', platform: 'node', outfile: out, logLevel: 'error' });
const { PAPERS } = await import(pathToFileURL(out).href);

// Use the same deduplicated Step 1 catalogue as HY Fun, including new sets.
const refs = uniqueQuestions(PAPERS);
const unique = new Map(refs.map(ref => [ref.key, ref]));
const questions = [];
let excluded = 0;
for (const p of PAPERS) {
  const items = await p.load();
  if (items.length !== p.count) throw new Error('Incorrect paper count for ' + p.id);
  items.forEach((q, i) => {
    const id = 'PU-' + p.id + '-' + String(i + 1).padStart(3, '0');
    const key = p.id + '-' + i;
    const step1 = p.step === 1;
    const ref = unique.get(key);
    if (step1 && !ref) return;
    const topic = step1 ? subjectOf(ref) : q.s || 'Step 2 CK';
    if (step1 && (/biostat|statistics|study design/i.test(q.s) || biostats({ id, topic, question: q.q }))) { excluded++; return; }
    const original = q.o.map(s => s.trim());
    const labels = step1 ? optionDisplay(original) : original;
    const ordered = values => [values[q.a], ...values.filter((_, j) => j !== q.a)];
    const [answer, ...wrong] = ordered(labels);
    if (!q.q || !q.why || !answer || !wrong.length || wrong.some(x => !x) ||
        new Set(labels.map(s => s.toLowerCase())).size !== labels.length) throw new Error('Invalid recall ' + id);
    const review = labels.some((s,j) => s !== original[j]) ? ordered(original) : undefined;
    const notes = [q.note, ...(q.comments || [])].filter(Boolean);
    questions.push({
      id, exam: step1 ? 'S1' : 'S2', paper: p.id, topic, question: q.q.trim(),
      img: q.img || null, imgAlt: q.imgAlt || null, answer, wrong, review,
      explanation: step1 ? explanationLines(q, key, facts).join('\n') : q.why.trim(),
      notes: step1 && notes.length ? notes : undefined,
    });
  });
}
const sprint = questions.filter(q => q.exam === 'S1');
if (sprint.length + excluded !== refs.length || new Set(sprint.map(q=>q.id)).size !== sprint.length)
  throw new Error('Missing or duplicated Step 1 source IDs');
adapt(sprint);
const file = path.resolve(here, '../../server/systemsprint/bank/past-usmle.json');
writeFileSync(file, JSON.stringify({ edition: refs.length, excluded, questions }) + '\n');
console.log('Step 1:', refs.length - excluded, 'excluded:', excluded, 'Step 2:', questions.filter(q => q.exam === 'S2').length);
