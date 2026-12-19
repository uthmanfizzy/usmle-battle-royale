// Run from client with node scripts/step1Duplicates.mjs after editing papers.
// Only the alias table ships to browsers. The questions stay in lazy paper chunks.
import { createServer } from 'vite';
import { writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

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

// Human-reviewed paraphrases. Similarity alone also matches distinct tasks
// (e.g. identifying a disease vs predicting the result of a test).
const repeats = [
  ['s1-x87-6', 's1-x22-129'],
  ['s1-2014-633', 's1-x22-129'],
  ['s1-x115-23', 's1-x109-18'],
  ['s1-x24-36', 's1-x22-145'],
  ['s1-x85-64', 's1-x05-87'],
  ['s1-x76-38', 's1-2014-292'],
  ['s1-x76-34', 's1-2014-363'],
  ['s1-x65-116', 's1-x52-29'],
  ['s1-x01-30', 's1-2014-337'],
  ['s1-x98-86', 's1-x90-69'],
  ['s1-x98-43', 's1-x50-71'],
  ['s1-x96-32', 's1-x18-71'],
  ['s1-x95-0', 's1-x80-9'],
  ['s1-x94-98', 's1-x21-74'],
  ['s1-x94-152', 's1-x01-181'],
  ['s1-x94-113', 's1-x01-128'],
  ['s1-x88-81', 's1-x20-174'],
  ['s1-x81-30', 's1-2015-q3-19'],
  ['s1-x79-28', 's1-x03-32'],
  ['s1-x78-15', 's1-x10-2'],
  ['s1-x74-36', 's1-x13-75'],
  ['s1-x73-21', 's1-x09-60'],
  ['s1-x72-2', 's1-x03-2'],
  ['s1-x71-4', 's1-2014-942'],
  ['s1-x66-59', 's1-2015-q3-35'],
  ['s1-x65-60', 's1-x08-4'],
  ['s1-x65-115', 's1-x26-30'],
  ['s1-x26-24', 's1-x17-205'],
  ['s1-x23-112', 's1-x15-12'],
  ['s1-x17-65', 's1-2014-382'],
  ['s1-x17-209', 's1-x02-7'],
  ['s1-x14-116', 's1-x04-97'],
  ['s1-x131-36', 's1-x04-96'],
  ['s1-x131-36', 's1-2016-04-11'],
  ['s1-x13-68', 's1-x04-11'],
  ['s1-x122-21', 's1-x87-51'],
  ['s1-x12-72', 's1-2014-q1-109'],
  ['s1-x12-60', 's1-x06-136'],
  ['s1-x113-123', 's1-x98-85'],
  ['s1-x109-43', 's1-x22-136'],
  ['s1-x102-55', 's1-x15-21'],
  ['s1-x102-33', 's1-x84-1'],
  ['s1-x101-16', 's1-x87-6'],
  ['s1-x03-81', 's1-2014-102'],
  ['s1-2017-08-22', 's1-2014-q1-59'],
  ['s1-2016-04-11', 's1-x04-96'],
  ['s1-2015-06-43', 's1-x01-209'],
  ['s1-x98-74', 's1-x89-99'],
  ['s1-x94-17', 's1-x01-20'],
  ['s1-x17-185', 's1-x05-114'],
  ['s1-x115-115', 's1-x64-52'],
  ['s1-x96-68', 's1-x19-41'],
  ['s1-x67-8', 's1-2014-298'],
  ['s1-x126-34', 's1-x96-67'],
  ['s1-2018-05-66', 's1-x03-112'],
  ['s1-2014-986', 's1-2014-99'],
  ['s1-x97-60', 's1-2014-796'],
  ['s1-x79-28', 's1-x61-111'],
  ['s1-x61-111', 's1-x03-32'],
  ['s1-x100-81', 's1-2014-157'],
  ['s1-x22-52', 's1-2014-422'],
  ['s1-x72-32', 's1-x03-39'],
  ['s1-x17-191', 's1-2014-757'],
  ['s1-x89-22', 's1-x75-15'],
  ['s1-x93-49', 's1-x80-53'],
  ['s1-x85-106', 's1-x05-151'],
  ['s1-x105-37', 's1-2014-449'],
  ['s1-x94-56', 's1-x01-64'],
  ['s1-2017-08-43', 's1-x17-112'],
  ['s1-x62-112', 's1-x13-63'],
  ['s1-x100-79', 's1-x17-51'],
  ['s1-x91-34', 's1-x23-69'],
  ['s1-x89-135', 's1-x75-105'],
  ['s1-x12-14', 's1-x01-191'],
  ['s1-x50-40', 's1-x12-32'],
  ['s1-x94-169', 's1-x01-205'],
  ['s1-x104-24', 's1-x67-39'],
  ['s1-x122-41', 's1-x117-76'],
  ['s1-x113-113', 's1-x93-22'],
  ['s1-x75-10', 's1-x65-110'],
  ['s1-x22-96', 's1-x17-203'],
  ['s1-x123-68', 's1-x17-114'],
  ['s1-x01-274', 's1-x19-41'],
  ['s1-x94-157', 's1-x01-187'],
  ['s1-x26-63', 's1-x17-170'],
  ['s1-x94-60', 's1-x01-70'],
  ['s1-x94-50', 's1-x01-57'],
  ['s1-x101-0', 's1-x100-4'],
  ['s1-x120-8', 's1-x01-4'],
  ['s1-x72-48', 's1-x23-173'],
  ['s1-x95-65', 's1-x65-123'],
  ['s1-x71-43', 's1-2014-163'],
  ['s1-x51-33', 's1-x11-38'],
  ['s1-x113-107', 's1-x98-70'],
  ['s1-x76-28', 's1-x11-74'],
  ['s1-x93-7', 's1-x80-47'],
  ['s1-x122-56', 's1-x12-7'],
  ['s1-x41-31', 's1-x33-53'],
  ['s1-x101-12', 's1-x02-28'],
  ['s1-x102-49', 's1-x66-28'],
  ['s1-x105-8', 's1-x15-92'],
  ['s1-x05-133', 's1-2014-795'],
  ['s1-2014-795', 's1-2014-339'],
  ['s1-x109-57', 's1-x01-192'],
  ['s1-x113-100', 's1-x87-7'],
  ['s1-x93-39', 's1-x19-55'],
  ['s1-x73-55', 's1-x17-340'],
  ['s1-x130-26', 's1-x65-38'],
  ['s1-x76-26', 's1-x55-30'],
  ['s1-x100-81', 's1-x21-31'],
  ['s1-x113-42', 's1-x98-2'],
  ['s1-2017-08-43', 's1-2014-163'],
  ['s1-x119-82', 's1-x16-137'],
  ['s1-x133-30', 's1-x91-57'],
  ['s1-x84-41', 's1-x73-45'],
  ['s1-x130-17', 's1-x05-11'],
  ['s1-x14-132', 's1-x06-154'],
  ['s1-x69-49', 's1-x57-30'],
  ['s1-x17-31', 's1-x06-152'],
  ['s1-x94-72', 's1-2014-q1-71'],
  ['s1-x78-104', 's1-2016-a-32'],
  ['s1-x85-22', 's1-x05-31'],
  ['s1-x89-38', 's1-x65-150'],
  ['s1-x27-40', 's1-x16-53'],
  ['s1-x103-46', 's1-x16-157'],
  ['s1-x66-114', 's1-2014-804'],
  ['s1-x65-75', 's1-x09-60'],
  ['s1-x105-36', 's1-x90-34'],
  ['s1-x13-83', 's1-x11-59'],
  ['s1-x11-82', 's1-x01-285'],
  ['s1-x120-37', 's1-x78-67'],
  ['s1-x66-59', 's1-x18-71'],
  ['s1-x113-97', 's1-x98-60'],
  ['s1-x88-41', 's1-2014-402'],
  ['s1-x85-91', 's1-x05-130'],
  ['s1-x113-98', 's1-x98-62'],
  ['s1-x50-93', 's1-x14-89'],
  ['s1-x68-24', 's1-x23-87'],
  ['s1-x72-7', 's1-x03-9'],
  ['s1-x87-13', 's1-x84-48'],
  ['s1-x80-9', 's1-x15-21'],
  ['s1-x82-10', 's1-x26-9'],
  ['s1-x68-24', 's1-2017-08-73'],
  ['s1-x114-105', 's1-x22-133'],
  ['s1-x06-78', 's1-x01-241'],
  ['s1-x94-94', 's1-x01-107'],
  ['s1-x116-44', 's1-x01-131'],
  ['s1-x51-72', 's1-2014-66'],
  ['s1-x18-53', 's1-x09-79'],
  ['s1-x72-82', 's1-x03-100'],
  ['s1-x14-118', 's1-2014-11'],
  ['s1-x98-24', 's1-x17-151'],
  ['s1-x113-25', 's1-2014-1105'],
  ['s1-x105-24', 's1-x16-99'],
  ['s1-x30-103', 's1-2014-139'],
  ['s1-x109-17', 's1-x04-0'],
  ['s1-x50-66', 's1-x14-118'],
  ['s1-x51-102', 's1-x17-81'],
  ['s1-x83-9', 's1-x05-112'],
  ['s1-x114-121', 's1-x03-110'],
  ['s1-x116-44', 's1-x100-20'],
  ['s1-x103-10', 's1-x15-27'],
  ['s1-x118-2', 's1-x17-65'],
  ['s1-x54-81', 's1-x17-109'],
  ['s1-x15-45', 's1-x05-40'],
  ['s1-x51-155', 's1-x16-150'],
  ['s1-x83-35', 's1-2014-287'],
  ['s1-x127-41', 's1-x19-65'],
  ['s1-x105-8', 's1-x81-66'],
  ['s1-x06-162', 's1-x04-26'],
  ['s1-x92-5', 's1-x65-100'],
  ['s1-x94-6', 's1-x01-8'],
  ['s1-x135-44', 's1-2014-467'],
  ['s1-x101-76', 's1-x66-105'],
  ['s1-2019-23-b-14', 's1-x29-67'],
  ['s1-x83-35', 's1-2018-05-43'],
  ['s1-x119-29', 's1-x07-40'],
  ['s1-x104-13', 's1-2019-01-13-96'],
  ['s1-x03-108', 's1-x02-36'],
  ['s1-x97-15', 's1-x17-28'],
  ['s1-x130-29', 's1-x119-49'],
];

export async function findDuplicates(papers) {
  const aliases = {};
  const exact = new Map();
  const prompts = new Map();
  const groups = new Map();
  for (const paper of papers.filter(p => p.step === 1)) {
    const questions = await paper.load();
    if (questions.length !== paper.count) throw new Error('Wrong question count for ' + paper.id);
    questions.forEach((q, i) => {
      const key = paper.id + '-' + i;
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
  const root = key => {
    while (aliases[key]) key = aliases[key];
    return key;
  };
  const keys = new Set(papers.filter(p => p.step === 1).flatMap(p =>
    Array.from({length:p.count}, (_, i) => p.id + '-' + i)));
  for (const [copy, original] of repeats) {
    if (!keys.has(copy) || !keys.has(original)) continue;
    const from = root(copy), to = root(original);
    if (from !== to) aliases[from] = to;
  }
  for (const key of Object.keys(aliases)) aliases[key] = root(key);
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
