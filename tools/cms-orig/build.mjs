// Build an original CMS-style form from tools/cms-orig/<name>a.mjs + <name>b.mjs.
//   node tools/cms-orig/build.mjs neuro1 [blindOut.json]
//
// - Checks every item (fields, clue spans, smart quotes, option style).
// - Places the answer at a seeded, balanced position and shuffles the distractors.
// - Shuffles topic order with a fixed seed so one system never sits twice in a row.
// - Question ids are pinned to item keys in ids.json, so ratings and saved answers
//   stay with their question when items are added, rewritten or reordered.
//   A key that disappears has its id retired (never reused); the old text lives
//   in tools/cms-orig/archive/.
// - Fails on answer-length bias: the correct option must not be predictable by length.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));
const FORMS = {
  neuro1: { parts: ['neuro1a.mjs', 'neuro1b.mjs', 'neuro1c.mjs', 'neuro1d.mjs'], id: 'neuroX1', qid: 'cms-neurox1', seed: 1701, prior: 'neuroX1-v1.js' },
  neuro2: { parts: ['neuro2a.mjs', 'neuro2b.mjs', 'neuro2c.mjs', 'neuro2d.mjs'], id: 'neuroX2', qid: 'cms-neurox2', seed: 2903, prior: 'neuroX2-v1.js' },
};
const KINDS = ['dx', 'mgmt', 'ix', 'cx', 'pharm', 'mech', 'prog', 'prev'];
const name = process.argv[2] || 'neuro1';
const cfg = FORMS[name];
if (!cfg) throw new Error(`Unknown form ${name}`);

const items = [];
for (const p of cfg.parts) items.push(...(await import(pathToFileURL(path.join(here, p)))).default);

const plain = s => String(s).replace(/\{\{(.+?)\|\|.+?\}\}/g, '$1');
const errors = [];
const warns = [];
const bad = (k, m) => errors.push(`${k}: ${m}`);
const keys = new Set();
const SMART = /[‘’“”]/;
for (const it of items) {
  const k = it.key || '?';
  if (keys.has(k)) bad(k, 'duplicate key'); keys.add(k);
  for (const f of ['topic', 'kind', 'stem', 'ask', 'concept', 'takeaway']) if (!it[f]) bad(k, `missing ${f}`);
  if (!KINDS.includes(it.kind)) bad(k, `bad kind ${it.kind}`);
  if (!Array.isArray(it.explain) || it.explain.length < 2) bad(k, 'explain needs 2+ lines');
  if (!it.explain?.some(l => l.startsWith('**Key findings:**'))) bad(k, 'explain lacks a Key findings line');
  if (!it.right?.[0] || !it.right?.[1]) bad(k, 'right needs [text, why]');
  if (!Array.isArray(it.wrong) || it.wrong.length < 4) bad(k, 'needs 4+ wrong options');
  for (const w of it.wrong || []) if (w.length !== 3 || w.some(x => !x)) bad(k, `wrong option needs [text, why, when]: ${w[0]}`);
  const texts = [it.right?.[0], ...(it.wrong || []).map(w => w[0])];
  if (new Set(texts.map(t => t?.toLowerCase())).size !== texts.length) bad(k, 'duplicate option text');
  // Options are bare choices: no reasons, parentheses or "because".
  for (const t of texts) {
    if (/\([^)]*\s[^)]*\)|\bbecause\b|\bsince\b|\bto (reduce|prevent|treat|improve)\b/i.test(t || '')) bad(k, `option explains itself: "${t}"`);
    if ((t || '').length > 70 && !it.longOptions) bad(k, `option over 70 chars (set longOptions if truly needed): "${t}"`);
  }
  // Length bias inside the item: the key must not stand out as the longest by a margin.
  const lens = texts.map(t => (t || '').length);
  const others = lens.slice(1).sort((a, b) => a - b);
  if (lens[0] > Math.max(...others) * 1.35 && lens[0] - Math.max(...others) > 12) bad(k, `correct option clearly longest (${lens[0]} vs ${Math.max(...others)})`);
  if (!/\{\{(.+?)\|\|(.+?)\}\}/.test(it.stem)) bad(k, 'stem needs at least one {{clue||note}}');
  if (it.stem.replace(/\{\{(.+?)\|\|(.+?)\}\}/g, '').match(/\{\{|\}\}|\|\|/)) bad(k, 'malformed clue span');
  it._words = plain(it.stem).split(/\s+/).length;
  if (it._words < 25 || it._words > 280) bad(k, `stem length ${it._words} words`);
  if (SMART.test(JSON.stringify(it))) bad(k, 'smart quotes');
}
if (items.length !== 50) bad('form', `expected 50 items, got ${items.length}`);

// Stable ids.
const idsPath = path.join(here, 'ids.json');
const allIds = JSON.parse(readFileSync(idsPath, 'utf8'));
const book = allIds[name] ||= {};
book._retired ||= [];
for (const k of Object.keys(book)) if (k !== '_retired' && !keys.has(k)) { book._retired.push(book[k]); delete book[k]; }
const used = new Set([...Object.entries(book).filter(([k]) => k !== '_retired').map(([, v]) => v), ...book._retired]);
let next = 1;
for (const it of items) {
  if (!book[it.key]) { while (used.has(`${cfg.qid}-${next}`)) next++; book[it.key] = `${cfg.qid}-${next}`; used.add(book[it.key]); }
}

if (errors.length) { console.error(errors.join('\n')); process.exit(1); }

// Seeded shuffle, then nudge apart neighbours from the same system.
let s = cfg.seed;
const rnd = () => ((s = (s * 1103515245 + 12345) % 2147483648) / 2147483648);
const order = [...items].sort((a, b) => a.key.localeCompare(b.key));
for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
const sys = it => it.topic.split(' / ')[0];
for (let pass = 0; pass < 20; pass++) {
  let moved = false;
  for (let i = 1; i < order.length; i++) {
    if (sys(order[i]) !== sys(order[i - 1])) continue;
    const j = order.findIndex((c, x) => x > i && sys(c) !== sys(order[i - 1]) && (x + 1 >= order.length || sys(order[x + 1]) !== sys(order[i])) && sys(order[x - 1]) !== sys(order[i]));
    if (j > 0) { [order[i], order[j]] = [order[j], order[i]]; moved = true; }
  }
  if (!moved) break;
}

// Saved runs and miss-analysis entries store the picked option's INDEX, so a
// question that is not rewritten (no rev bump) keeps the option order it was
// first published with (cfg.prior, matched by option text or by its reason).
const prior = new Map();
if (cfg.prior) {
  const old = (await import(pathToFileURL(path.join(here, 'archive', cfg.prior)))).default.flatMap(b => b.questions);
  for (const q of old) prior.set(q.id, q);
}
const fixedOrder = it => {
  const old = !it.rev && prior.get(book[it.key]);
  if (!old) return null;
  const mine = [{ t: it.right[0], why: it.right[1], _right: true }, ...it.wrong.map(([t, why, when]) => ({ t, why, when }))];
  if (mine.length !== old.options.length) return null;
  const out = old.options.map(o => mine.find(m => m.t === o.t || m.why === o.why));
  // A replaced distractor takes the slot of the one it replaced.
  const spare = mine.filter(m => !out.includes(m));
  out.forEach((x, i) => { if (!x) out[i] = spare.shift(); });
  if (out.some(x => !x) || new Set(out).size !== out.length || !out[old.answer]?._right) return null;
  return out;
};
// Answer positions: a seeded, balanced spread (each letter used about equally,
// never the same letter more than twice running); distractors shuffled around it.
const slots = [];
{
  const counts = {};
  for (const it of order) { const f = fixedOrder(it); if (f) { const i = f.findIndex(o => o._right); counts[i] = (counts[i] || 0) + 1; } }
  let prev = [];
  for (const it of order) {
    const f = fixedOrder(it);
    if (f) { const i = f.findIndex(o => o._right); prev = [prev.at(-1), i].filter(x => x != null); slots.push(i); continue; }
    const n = it.wrong.length + 1;
    const pick = [...Array(n).keys()].filter(i => !(prev.length === 2 && prev[0] === i && prev[1] === i))
      .sort((a, b) => (counts[a] || 0) - (counts[b] || 0) || rnd() - 0.5);
    const low = pick.filter(i => (counts[i] || 0) === (counts[pick[0]] || 0));
    const i = low[Math.floor(rnd() * low.length)];
    counts[i] = (counts[i] || 0) + 1;
    prev = [prev.at(-1), i].filter(x => x != null);
    slots.push(i);
  }
}
const questions = order.map((it, qi) => {
  const wrong = it.wrong.map(([t, why, when]) => ({ t, why, when }));
  for (let i = wrong.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [wrong[i], wrong[j]] = [wrong[j], wrong[i]]; }
  const opts = [...wrong];
  opts.splice(slots[qi], 0, { t: it.right[0], why: it.right[1], _right: true });
  const answer = slots[qi];
  const fixed = fixedOrder(it);
  if (fixed) opts.splice(0, opts.length, ...fixed);
  return {
    id: book[it.key],
    stem: it.stem,
    ...(it.labs ? { labs: it.labs } : {}),
    ask: it.ask,
    options: opts.map(({ _right, ...o }) => o),
    answer,
    topic: it.topic,
    kind: it.kind,
    ...(it.rev ? { rev: it.rev } : {}),
    concept: it.concept,
    explain: it.explain,
    takeaway: it.takeaway,
  };
});

const blocks = [{ id: 's1', name: 'Block 1', questions }];
const out = path.join(here, '..', '..', 'client', 'src', 'data', 'nbme', `${cfg.id}.js`);
writeFileSync(out, `// GENERATED by tools/cms-orig/build.mjs from tools/cms-orig/${cfg.parts.join(' + ')} — edit those, then rebuild.\n// Original CMS-style questions written for this app; no CMS item is reproduced or paraphrased.\nexport default ${JSON.stringify(blocks, null, 2)};\n`);
writeFileSync(idsPath, JSON.stringify(allIds, null, 2) + '\n');

// Form-level report.
const tally = f => questions.reduce((m, q) => (m[f(q)] = (m[f(q)] || 0) + 1, m), {});
console.log(`Wrote ${out} (${questions.length} questions)`);
console.log('Answer letters:', tally(q => 'ABCDEFG'[q.answer]));
console.log('Kinds:', tally(q => q.kind));
const w = order.map(i => i._words).sort((a, b) => a - b);
const band = x => (x < 70 ? 'short <70' : x <= 140 ? 'medium 70-140' : 'long >140');
console.log(`Stem words: min ${w[0]}, median ${w[25]}, max ${w[w.length - 1]};`, tally(q => band(plain(q.stem).split(/\s+/).length)), `with lab tables: ${questions.filter(q => q.labs).length}`);
const rank = { longest: 0, shortest: 0, middle: 0, tiedLongest: 0 };
let uniqueLongest = 0, uniqueShortest = 0;
for (const q of questions) {
  const L = q.options.map(o => o.t.length), a = L[q.answer], max = Math.max(...L), min = Math.min(...L);
  if (a === max) { rank.longest++; if (L.filter(x => x === max).length > 1) rank.tiedLongest++; else uniqueLongest++; }
  else if (a === min) { rank.shortest++; if (L.filter(x => x === min).length === 1) uniqueShortest++; }
  else rank.middle++;
}
const chance = questions.reduce((t, q) => t + 1 / q.options.length, 0);
console.log(`Correct answer length: longest ${rank.longest} (ties ${rank.tiedLongest}), shortest ${rank.shortest}, middle ${rank.middle}. "Pick the longest" scores ${uniqueLongest}/50, "pick the shortest" ${uniqueShortest}/50; chance is ${chance.toFixed(1)}.`);
if (uniqueLongest > chance * 1.6 || uniqueShortest > chance * 1.6) { console.error('FAIL: answer length predicts the key.'); process.exitCode = 1; }
const adj = questions.filter((q, i) => i && sys(q) === sys(questions[i - 1])).length;
console.log('Same-system neighbours:', adj);
if (warns.length) console.log(warns.join('\n'));

// Blind copy for independent reviewers: no answers, no explanations, clue notes stripped.
if (process.argv[3]) {
  writeFileSync(process.argv[3], JSON.stringify(questions.map(q => ({
    id: q.id, stem: plain(q.stem), labs: q.labs, ask: q.ask,
    options: q.options.map((o, i) => `${'ABCDEFG'[i]}. ${o.t}`),
  })), null, 2));
  console.log('Blind copy:', process.argv[3]);
}
