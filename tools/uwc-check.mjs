// Sanity check for MW Concise (client/src/hyd/uwc).
//   node tools/uwc-check.mjs
// Every case: a known ward, a stem under 360 characters with highlighted
// clues, a why-note (30+ characters) for every clue and no note without a
// clue, one answer plus four ruled-out choices each with a full-sentence
// reason, a short explanation and 1-5 HY points, and no smart quotes.
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const load = (f) => import(pathToFileURL(path.resolve('client/src/hyd/uwc', f)).href);
const subjects = [
  ['nephro', 'uwc_np', await load('nephro.js'), 'UWC_NEPHRO_CASES', 'UWC_NEPHRO_CHAPTERS'],
  ['endo', 'uwc_en', await load('endo.js'), 'UWC_ENDO_CASES', 'UWC_ENDO_CHAPTERS'],
  ['pulm', 'uwc_pl', await load('pulm.js'), 'UWC_PULM_CASES', 'UWC_PULM_CHAPTERS'],
  ['repro', 'uwc_ob', await load('repro.js'), 'UWC_REPRO_CASES', 'UWC_REPRO_CHAPTERS'],
  ['immuno', 'uwc_im', await load('immuno.js'), 'UWC_IMMUNO_CASES', 'UWC_IMMUNO_CHAPTERS'],
  ['cardio', 'uwc_ca', await load('cardio.js'), 'UWC_CARDIO_CASES', 'UWC_CARDIO_CHAPTERS'],
  ['hemonc', 'uwc_ho', await load('hemonc.js'), 'UWC_HEMONC_CASES', 'UWC_HEMONC_CHAPTERS'],
  ['micro', 'uwc_mi', await load('micro.js'), 'UWC_MICRO_CASES', 'UWC_MICRO_CHAPTERS'],
  ['psych', 'uwc_ps', await load('psych.js'), 'UWC_PSYCH_CASES', 'UWC_PSYCH_CHAPTERS'],
  ['neuro', 'uwc_ne', await load('neuro.js'), 'UWC_NEURO_CASES', 'UWC_NEURO_CHAPTERS'],
  ['gastro', 'uwc_gi', await load('gastro.js'), 'UWC_GASTRO_CASES', 'UWC_GASTRO_CHAPTERS'],
  ['msk', 'uwc_rh', await load('msk.js'), 'UWC_MSK_CASES', 'UWC_MSK_CHAPTERS'],
];
const { caseLabRows } = await load('labs.js');
const errs = [];
const ids = new Set();
for (const [label, prefix, mod, casesKey, chaptersKey] of subjects) {
  const cases = mod[casesKey];
  const wards = new Set(mod[chaptersKey].map(c => c.id));
  for (const c of cases) {
    const at = (m) => errs.push(`${label} ${c.id}: ${m}`);
    if (!c.id.startsWith(prefix)) at(`id must start ${prefix}`);
    if (ids.has(c.id)) at('duplicate id'); ids.add(c.id);
    if (!wards.has(c.chapter)) at(`unknown ward ${c.chapter}`);
    for (const k of ['src', 'tag', 'ask', 's', 'a', 'x']) if (!c[k]) at(`missing ${k}`);
    if (c.s.length > 360) at(`stem too long (${c.s.length})`);
    const clues = [...c.s.matchAll(/\*\*(.+?)\*\*/g)].map(m => m[1]);
    if (!clues.length) at('no highlighted clue');
    for (const k of clues) if (!c.w?.[k] || c.w[k].length < 30) at(`clue "${k}" needs a why-note`);
    for (const k of Object.keys(c.w || {})) if (!clues.includes(k)) at(`note "${k}" is not a clue`);
    const wrong = Object.entries(c.wrong || {});
    if (wrong.length !== 4) at(`needs 4 wrong choices (has ${wrong.length})`);
    for (const [k, v] of wrong) {
      if (k === c.a) at('a wrong choice equals the answer');
      if (!/[.!?]$/.test(v || '')) at(`why-not for "${k}" is not a full sentence`);
    }
    // labs: the case's own lab table (every row needs a known lab name).
    if (c.labs) {
      try { for (const r of caseLabRows(c)) if (!r.value && r.value !== 0) at(`lab ${r.name} has no value`); } catch (e) { at(e.message); }
    }
    // ow: why-not notes for the MW Original choices, keyed by letter.
    for (const [k, v] of Object.entries(c.ow || {})) {
      if (!/^[A-J]$/.test(k)) at(`ow key "${k}" must be a choice letter`);
      if (!/[.!?]$/.test(v || '') || v.length < 20) at(`ow note ${k} is not a full sentence`);
    }
    if (c.cols) {
      const all = [c.a, ...Object.keys(c.wrong || {})];
      for (const k of all) if (k.split(' | ').length !== c.cols.length) at(`table choice "${k}" needs ${c.cols.length} cells`);
      if (new Set(all).size !== all.length) at('two table choices are identical');
    }
    if (c.x.length > 420 || !/[.!?]$/.test(c.x)) at('x must be a short full-sentence explanation');
    if (!Array.isArray(c.hy) || c.hy.length < 1 || c.hy.length > 5) at('needs 1-5 hy points');
    for (const h of c.hy || []) if (!/[.!?]$/.test(h)) at(`hy not a full sentence: ${h.slice(0, 40)}`);
    // more: optional deep-dive sections [{ t: title, b: text }], titles unique.
    if (c.more != null) {
      if (!Array.isArray(c.more) || c.more.length > 6) at('more must be an array of up to 6 sections');
      const ts = new Set();
      for (const m of c.more || []) {
        if (!m?.t || m.t.length > 70) at('more section needs a short title');
        if (ts.has(m?.t)) at(`more title repeated: ${m?.t}`);
        ts.add(m?.t);
        if (!m?.b || m.b.length < 40 || !/[.!?]$/.test(m.b)) at(`more "${m?.t}" needs full-sentence text`);
        if ((String(m?.b).match(/\*\*/g) || []).length % 2) at(`more "${m?.t}" has an unclosed **`);
      }
    }
    if (/[‘’“”]/.test(JSON.stringify(c))) at('smart quotes');
  }
  console.log(`${label}: ${cases.length} cases`, Object.fromEntries([...wards].map(w => [w, cases.filter(c => c.chapter === w).length])));
}
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log('ok');
