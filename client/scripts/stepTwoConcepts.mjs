// Run from client/ with node scripts/stepTwoConcepts.mjs after importing forms.
// The browser gets references only. Source questions still load on demand.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import { identify } from './nbmeConcepts.mjs';
import { clinicalRules } from '../src/data/nbme/stepTwoTopics.mjs';

const dir = new URL('../src/data/nbme/', import.meta.url);
const plain = text => (text || '').replace(/\{\{([^|]+)\|\|.*?\}\}/g, '$1').replaceAll('*', '');
const first = text => plain(text).split(/(?<=[.!?])\s+(?=[A-Z][a-z])|incorrect (?:choices|answers)/i)[0].slice(0, 220);

export function identifyClinical(q) {
  // Use a supplied letter only when all available keys agree.
  const keys = [...new Set(q.reference?.entries || [])];
  const answer = q.answer ?? (keys.length === 1 ? 'ABCDEFGHIJKLMNOP'.indexOf(keys[0]) : -1);
  const lead = q.explain?.[/^(?:Correct Answer|Step Prep)/i.test(q.explain?.[0]) ? 1 : 0];
  const notes = [q.topic, first(q.concept), first(q.takeaway), first(lead), q.reference?.note]
    .filter(Boolean).join(' | ');
  const stem = [q.stem, q.stem2, q.ask].filter(Boolean).map(plain).join(' ');
  const focus = [q.options?.[answer]?.t, notes, q.ask].filter(Boolean).join(' | ');
  // Keep labs and incidental history out of the last-line question matcher.
  const ask = q.ask || stem.match(/(?:^|[.!] )((?:What|Which|How|Why) [^?]+\?)$/i)?.[1] || '';
  const names = new Set(identify({ stem: stem + '. ' + (ask || 'Question'), options: [{ t: focus }], answer: 0 }));
  // Routine differential counts and blood gas panels alone don't imply
  // that the item tested leukocyte function or acid-base physiology.
  if (!/chemotaxis|diapedesis|neutrophil/i.test(focus)) names.delete('Neutrophils and chemotaxis');
  if (!/acid.?base|acidosis|alkalosis|anion gap/i.test(focus + ' ' + ask)) names.delete('Acid–base disorders');
  const normalized = focus.normalize('NFKC').replace(/[’']/g, '').replace(/[-–—]/g, ' ')
    .replace(/(?:pulmonary|portal|intracranial|ocular) hypertension/gi, '');
  for (const [name, pattern] of clinicalRules) if (pattern.test(normalized)) names.add(name);
  // Hypertension often occurs in a symptom list for a different diagnosis.
  const primary = [q.topic, q.options?.[answer]?.t, first(q.concept), q.ask].join(' ');
  if (!/hypertens/i.test(primary) && !/(?:^|[|.] )(?:(?:primary|secondary|essential|systemic|arterial|severe|chronic) )?hypertens|blood pressure|hypertensive (emergency|urgency|encephalopathy)|antihypertensive/i.test(normalized)) {
    names.delete('Hypertension');
  }
  return [...names];
}

export async function generateStepTwo() {
  // Forms 3 and 4 are scan-only. Their topic tags were derived offline
  // from OCR of the question and supplied key, plus available form notes.
  const scans = JSON.parse(readFileSync(new URL('stepTwoScanTopics.json', import.meta.url)));
  const vite = await createServer({ configFile: false, server: { middlewareMode: true, hmr: false, ws: false, watch: null } });
  try {
    const { NBME_FORMS, CMS_FORMS, NEUROLOGY_ORIGINAL_FORMS } = await vite.ssrLoadModule('/src/data/nbme/index.js');
    const forms = {};
    const groups = new Map();
    for (const form of [...NBME_FORMS, ...CMS_FORMS]) {
      if (!form.load || NEUROLOGY_ORIGINAL_FORMS.includes(form)) continue;
      const blocks = await form.load();
      forms[form.id] = 0;
      blocks.forEach((block, b) => {
        // Match practice navigation, including unscored practice but excluding
        // separate review-only items with missing material.
        (block.practice || block.questions).forEach((q, i) => {
          forms[form.id]++;
          const names = scans[form.id]?.[q.id] ?? identifyClinical(q);
          for (const name of names) {
            if (!groups.has(name)) groups.set(name, {});
            const refs = groups.get(name);
            (refs[form.id] ||= []).push('b' + (b + 1) + '-q' + (i + 1));
          }
        });
      });
    }
    const entries = [...groups].filter(([, refs]) => Object.keys(refs).length > 1)
      .map(([name, refs]) => ({ name, refs, count: Object.values(refs).flat().length }));
    return { forms, entries };
  } finally { await vite.close(); }
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const index = await generateStepTwo();
  writeFileSync(new URL('stepTwoConcepts.json', dir), JSON.stringify(index, null, 2) + '\n');
}
