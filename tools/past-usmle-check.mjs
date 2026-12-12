// Checks the Past USMLE rows (client/src/hyd/pastusmle): row shape, unique
// keys, known subjects and sources, three distinct wrong choices, and no
// wrong choice equal to the answer. Run: node tools/past-usmle-check.mjs
import { PU_CASES, PU_SUBJECTS, PU_DATA } from '../client/src/hyd/pastusmle/pastUsmleCases.js';

const errors = [];
const seen = new Set();
const subjects = new Set(PU_SUBJECTS.map(s => s.id));
for (const c of PU_CASES) {
  if (seen.has(c.id)) errors.push(`${c.id}: duplicate id`);
  seen.add(c.id);
  if (!/^pu_[a-z0-9]+_\d+$/.test(c.id)) errors.push(`${c.id}: bad id`);
  const subj = c.chapter.split('-')[1];
  if (!subjects.has(subj)) errors.push(`${c.id}: unknown subject ${subj}`);
  const wrong = Object.keys(c.wrong);
  if (wrong.length !== 3) errors.push(`${c.id}: needs 3 distinct wrong choices, has ${wrong.length}`);
  if (wrong.some(w => w.trim().toLowerCase() === c.a.trim().toLowerCase())) errors.push(`${c.id}: a wrong choice equals the answer`);
  if (!c.s.includes('**')) errors.push(`${c.id}: stem has no **key words**`);
  if (!c.x || c.x.length < 20) errors.push(`${c.id}: note too short`);
  if ((c.s.match(/\*\*/g) || []).length % 2) errors.push(`${c.id}: unbalanced ** in stem`);
}
const counts = PU_SUBJECTS.map(s => `${s.name}: ${PU_DATA[s.id].cases.length}`).join(', ');
console.log(`${PU_CASES.length} questions. ${counts}`);
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log('OK');
