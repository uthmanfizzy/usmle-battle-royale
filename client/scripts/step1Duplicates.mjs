// Run from client with node scripts/step1Duplicates.mjs after editing papers.
// Builds the alias table for both Qbanks (Step 1 and Step 2 CK). Each step is
// matched on its own, so a question never hides one from the other exam.
// Only the alias table ships to browsers. The questions stay in lazy paper chunks.
import { createServer } from 'vite';
import { writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import reviewedFile from '../src/hyd/pastStep1/reviewedDuplicates.json' with { type: 'json' };

// Pairs confirmed by reading them (mostly Step 2 CK vignettes, which the
// wording matcher below is too strict to catch). The "_" entry is a note.
const REVIEWED = Object.fromEntries(Object.entries(reviewedFile).filter(([key]) => key !== '_'));

const normalize = text => text.normalize('NFKC').toLowerCase()
  .replace(/[‐‑–—]/g, '-').replace(/([a-z])-(?=[a-z])/g, '$1 ')
  .replace(/[’']/g, '').replace(/[?:!;,."()]+(?!\d)/g, ' ').replace(/\s+/g, ' ').trim();

const filler = new Set('a an the of for in to is are was were does do by with what which how where who this that most likely patient has have presents presenting following develops seen typical classic finding common'.split(' '));
function terms(stem) {
  return stem.replace(/\b(?:mechanism of action|works? by|moa|how does (.+) work$)\b/g, '$1 mechanism')
    .replace(/\b(?:diagnosis|dx)\b/g, 'diagnosis')
    .replace(/\b(?:drug of choice|treatment of choice|therapy)\b/g, 'treatment')
    .replace(/\b(?:associated with|due to|caused by)\b/g, 'cause')
    .replace(/\b(?:organism|pathogen|bug)\b/g, 'organism')
    .split(/\s+/).filter(t => t && !filler.has(t));
}

// Don't collapse short stems on a topic alone. For looser matches require
// the same answer, substantial shared wording and unchanged clinical modifiers.
function signature(q) {
  const stem = normalize(q.q);
  const words = terms(stem);
  const guard = words.filter(t => /\d|[+<>%−]|^(?:no|not|except|without|least|never|absent|left|right|low|high|before|after|first|last|increased?|decreased?|positive|negative|modifiable|benign|malignant|pregnant|acute|chronic|adult|child|male|female|prevent|contraindicated)$/.test(t));
  return {
    exact: [q.img || '', stem].join('|'),
    prompt: words.join(' '),
    set: new Set(words),
    group: [q.img || '', normalize(q.o[q.a].replace(/\s+\([^()]*\)$/, '')), ...guard].join('|'),
  };
}

function similar(a, b) {
  const small = Math.min(a.size, b.size);
  const large = Math.max(a.size, b.size);
  if (small < 3 || small / large < 0.65) return false;
  let shared = 0;
  for (const word of a) if (b.has(word)) shared++;
  return shared === large || (shared >= 3 && 2 * shared / (small + large) >= 0.74);
}

export async function findDuplicates(papers, reviewed = REVIEWED) {
  const aliases = {};
  for (const step of [...new Set(papers.map(p => p.step))].sort()) {
    const exact = new Map();
    const prompts = new Map();
    const groups = new Map();
    for (const paper of papers.filter(p => p.step === step)) {
      const questions = await paper.load();
      if (questions.length !== paper.count) throw new Error('Wrong question count for ' + paper.id);
      questions.forEach((q, i) => {
        const key = paper.id + '-' + i;
        if (reviewed[key]) { aliases[key] = reviewed[key]; return; }
        const { exact: stem, prompt, set, group } = signature(q);
        const candidates = groups.get(group) || [];
        const normalized = (q.img || '') + '|' + prompt;
        const match = exact.get(stem) || prompts.get(normalized) || candidates.find(c => (prompt && c.prompt === prompt) || similar(c.set, set))?.key;
        exact.set(stem, match || key);
        if (match) aliases[key] = match;
        else {
          if (set.size >= 2) prompts.set(normalized, key);
          candidates.push({ key, prompt, set });
          groups.set(group, candidates);
        }
      });
    }
  }
  // A reviewed pair can point at a question the matcher later folded away.
  for (const key of Object.keys(aliases)) {
    const seen = new Set([key]);
    while (aliases[aliases[key]] && !seen.has(aliases[key])) { seen.add(aliases[key]); aliases[key] = aliases[aliases[key]]; }
  }
  return aliases;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const vite = await createServer({ configFile: false, server: { middlewareMode: true, ws: false, watch: null } });
  try {
    const { PAPERS } = await vite.ssrLoadModule('/src/hyd/pastStep1/index.js');
    const aliases = await findDuplicates(PAPERS);
    await writeFile('src/hyd/pastStep1/duplicates.json', JSON.stringify(aliases, null, 2) + '\n');
    console.log(Object.keys(aliases).length, 'duplicate questions');
  } finally {
    await vite.close();
  }
}
