// Audit original CMS-style forms against the real CMS forms of the same specialty, and for answer-length bias.
//   node tools/cms-orig/audit.mjs neuroX1 [neuroX2 ...] [--pairs out.json]
// Reports, per question:
//   - nearest CMS question by stem TF-IDF cosine (textual similarity)
//   - option-set overlap (Jaccard of normalised option texts) and whether the correct answer text matches
//   - where the correct option ranks by length (longest / shortest / middle)
// --pairs writes each question with its 3 nearest CMS items for a conceptual-similarity reviewer.
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const nbme = path.join(here, '..', '..', 'client', 'src', 'data', 'nbme');
const args = process.argv.slice(2);
const pairsAt = args.indexOf('--pairs');
const pairsOut = pairsAt >= 0 ? args[pairsAt + 1] : null;
const forms = args.filter((a, i) => !a.startsWith('--') && i !== pairsAt + 1 || pairsAt < 0 && !a.startsWith('--'));
const REF = { neuro: ['neuro3', 'neuro4', 'neuro5', 'neuro6', 'neuro7', 'neuro8'] };

const load = async f => (await import(pathToFileURL(path.join(nbme, `${f}.js`)))).default.flatMap(b => b.questions);
const plain = s => String(s).replace(/\{\{(.+?)\|\|.+?\}\}/g, '$1').replace(/\*+/g, '');
const STOP = new Set('a an the of and or to in on with for is was are were has had have he she his her it its this that at by from as be been which who after before than over under into most following patient patients year old man woman comes office physician department emergency because history examination shows no not'.split(' '));
const toks = s => plain(s).toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(w => w.length > 2 && !STOP.has(w));
const norm = s => plain(s).toLowerCase().replace(/[^a-z0-9]/g, '');

const ref = [];
for (const f of REF.neuro) for (const q of await load(f)) ref.push({ ...q, form: f });
const df = new Map();
const docs = ref.map(q => new Set(toks(q.stem)));
docs.forEach(d => d.forEach(w => df.set(w, (df.get(w) || 0) + 1)));
const idf = w => Math.log((ref.length + 1) / ((df.get(w) || 0) + 1)) + 1;
const vec = s => { const m = new Map(); for (const w of toks(s)) m.set(w, (m.get(w) || 0) + 1); for (const [w, c] of m) m.set(w, c * idf(w)); return m; };
const cos = (a, b) => { let d = 0, x = 0, y = 0; for (const [w, v] of a) { x += v * v; if (b.has(w)) d += v * b.get(w); } for (const v of b.values()) y += v * v; return d / (Math.sqrt(x * y) || 1); };
const refVecs = ref.map(q => vec(q.stem));

const pairs = [];
for (const f of forms) {
  const qs = await load(f);
  const rank = { longest: 0, shortest: 0, middle: 0 };
  let predicted = 0;
  console.log(`\n=== ${f} (${qs.length} questions) ===`);
  console.log('n   cos   optJ  sameKey  len(rank)  nearest CMS');
  for (const [i, q] of qs.entries()) {
    const v = vec(q.stem);
    const scored = ref.map((r, j) => ({ r, s: cos(v, refVecs[j]) })).sort((a, b) => b.s - a.s);
    const best = scored[0];
    const opts = new Set(q.options.map(o => norm(o.t)));
    const optJ = Math.max(...ref.map(r => { const o = new Set(r.options.map(x => norm(x.t))); const inter = [...opts].filter(x => o.has(x)).length; return inter / (opts.size + o.size - inter); }));
    const key = norm(q.options[q.answer].t);
    const sameKey = ref.filter(r => norm(r.options[r.answer].t) === key);
    const lens = q.options.map(o => plain(o.t).length);
    const L = lens[q.answer], max = Math.max(...lens), min = Math.min(...lens);
    const r = L === max ? 'longest' : L === min ? 'shortest' : 'middle';
    rank[r]++;
    if (lens.indexOf(max) === q.answer && lens.filter(x => x === max).length === 1) predicted++;
    const flag = best.s > 0.35 || optJ > 0.4 || sameKey.length ? ' <-' : '';
    console.log(`${String(i + 1).padStart(2)}  ${best.s.toFixed(2)}  ${optJ.toFixed(2)}  ${String(sameKey.length).padStart(3)}      ${r.padEnd(8)} ${best.r.form}:${best.r.id} ${best.r.topic || ''}${flag}`);
    pairs.push({
      form: f, id: q.id, topic: q.topic, stem: plain(q.stem), options: q.options.map(o => o.t), answer: q.options[q.answer].t,
      nearest: [...new Map([...scored.slice(0, 3).map(x => x.r), ...sameKey].map(x => [x.id, x])).values()].slice(0, 5)
        .map(x => ({ id: x.id, topic: x.topic, stem: plain(x.stem), options: x.options.map(o => o.t), answer: x.options[x.answer].t })),
    });
  }
  const n = qs.length;
  console.log(`Correct answer is longest ${rank.longest}/${n}, shortest ${rank.shortest}/${n}, middle ${rank.middle}/${n}; "pick the unique longest" scores ${predicted}/${n} (chance about ${Math.round(n / 5)})`);
}
if (pairsOut) { writeFileSync(pairsOut, JSON.stringify(pairs, null, 2)); console.log('pairs ->', pairsOut); }
