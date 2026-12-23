// From client/ run node scripts/nbmeConcepts.mjs after importing Step 1 forms.
// Generate only references. Neither stems nor answer keys go in the browser index.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { reviewedTopics } from './nbmeSubconcepts.mjs';
import { concepts } from '../../server/nbmeConceptRules.mjs';

const dir = new URL('../src/data/nbme/', import.meta.url);
const clean = s => s.normalize('NFKC').toLowerCase().replace(/[’']/g, '').replace(/[-–—]/g, ' ').replace(/\s+/g,' ').trim();
const pattern = s => s && new RegExp('\\b(?:'+s+')\\b','i');
const rules = concepts.map(([name,focus,clues])=>({name,focus:pattern(focus),clues:pattern(clues)}));

// Prefer the actual key and the teaching point. Later sentences often
// explain *wrong* choices. Only specific clinical clues use the entire stem.
export function identify(q) {
  const stem = clean(q.stem);
  const answer = clean(q.options?.[q.answer]?.t || '');
  const explanation = clean([q.explain || ''].flat().join(' '));
  const lead = explanation.split(/incorrect answers?|incorrect choices?|choice [a-j] is|\.(?= [a-z]{3,} )/)[0].slice(0,170);
  const ask = stem.split(/[.!] /).at(-1);
  const focus = [answer, lead, ask].join(' | ');
  return rules.filter(rule => rule.focus.test(focus) || rule.clues?.test(stem)).map(rule=>rule.name);
}

export function generate() {
  const { subtopics, classify } = reviewedTopics();
  const forms = {};
  const rows = new Map();
  for (const file of readdirSync(dir)) {
    const match = /^step1(?:Form(\d+))?\.json$/.exec(file);
    const free = /^step1Free120(Old|New)\.json$/.exec(file);
    if (!match && !free) continue;
    const number = free ? 'free120-' + free[1].toLowerCase() : match[1] || '1';
    const blocks = JSON.parse(readFileSync(new URL(file,dir)));
    const items = blocks.flatMap(b=>b.practice || b.questions);
    forms[number] = items.length;
    for (const q of items) {
      for (const name of classify(number + '/' + q.id, identify(q))) {
        if (!rows.has(name)) rows.set(name,{});
        const refs = rows.get(name);
        (refs[number] ||= []).push(q.id);
      }
    }
  }
  const entries = [...rows].filter(([,refs])=>Object.keys(refs).length>1)
    .map(([name,refs])=>({name,refs,count:Object.values(refs).flat().length}))
    .sort((a,b)=>b.count-a.count || Object.keys(b.refs).length-Object.keys(a.refs).length || a.name.localeCompare(b.name,'en'));
  const matched = new Set();
  for (const { refs } of entries) {
    for (const [form, ids] of Object.entries(refs)) {
      for (const id of ids) matched.add(form + '/' + id);
    }
  }
  return { forms, matched: matched.size, entries, subtopics };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const data = generate();
  writeFileSync(new URL('stepOneConcepts.json',dir),JSON.stringify(data,null,2)+'\n');
  console.log(data.entries.length,'repeated concepts across',Object.keys(data.forms).length,'forms');
}
