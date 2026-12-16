// Sanity check for the Divine Intervention bank (client/src/divine).
//   node tools/divine-check.mjs
// Card shape, section keys, unique ids, 5 unique options per question,
// no smart quotes, balanced ** markers, rating-key length, and per-folder counts.
import { pathToFileURL } from 'node:url';
import fs from 'node:fs';
import path from 'node:path';

const dir = path.resolve('client/src/divine/bank');
const FOLDERS = {
  im: ['im_cardio', 'im_pulm', 'im_gi', 'im_renal', 'im_endo', 'im_rheum', 'im_p2a', 'im_p2b', 'im_p3a', 'im_p3b', 'im_p4'],
  neuro: ['neuro', 'neuro_eye', 'neuro_p2a', 'neuro_p2b', 'neuro_p4'], peds: ['peds', 'peds_p2', 'peds_p3'], obgyn: ['obgyn', 'obgyn_p2', 'obgyn_p3'], surg: ['surg', 'surg_p3', 'surg_p4'], psych: ['psych', 'psych_p3', 'psych_p4'],
  heme: ['heme', 'heme_p2', 'heme_p3', 'heme_p4'], id: ['id', 'id_p2', 'id_p2b', 'id_p3', 'id_p4'], derm: ['derm', 'derm_p4'], em: ['em', 'em_p2', 'em_p3'], fm: ['fm', 'fm_p3', 'fm_p4'],
  risk: ['risk', 'risk_p2', 'risk_p2b', 'risk_p3', 'risk_p4'], pharm: ['pharm', 'pharm_p2', 'pharm_p4'], ethics: ['ethics', 'ethics_p2', 'ethics_p3', 'ethics_p4'], biostats: ['biostats'],
  rapid: ['rapid', 'rapid_p2', 'rapid_p3a', 'rapid_p3b', 'rapid_p3c', 'rapid_p3d', 'rapid_p4a'],
};
const KEYS = new Set(['present', 'risk', 'patho', 'dx', 'tx', 'comp', 'contra', 'pearls']);

// Every bank file must be listed in a folder.
const files = fs.readdirSync(dir).filter(f => f.endsWith('.js')).map(f => f.replace(/\.js$/, ''));
const listed = new Set(Object.values(FOLDERS).flat());
const errors = [];
for (const f of files) if (!listed.has(f)) errors.push(`${f}.js is not in any folder`);
// folders.js must import every listed file.
const foldersSrc = fs.readFileSync(path.resolve('client/src/divine/folders.js'), 'utf8');
for (const f of listed) if (!foldersSrc.includes(`'./bank/${f}'`)) errors.push(`folders.js does not import ${f}`);

const SMART = /[‘’“”]/;
const checkText = (where, s) => {
  if (typeof s !== 'string' || !s.trim()) { errors.push(`${where}: empty text`); return; }
  if (SMART.test(s)) errors.push(`${where}: smart quote`);
  if ((s.match(/\*\*/g) || []).length % 2) errors.push(`${where}: unbalanced **`);
};

let total = 0, totalCards = 0;
const rows = [];
for (const [fid, list] of Object.entries(FOLDERS)) {
  const ids = new Set();
  let qs = 0, cards = 0;
  for (const f of list) {
    const bank = (await import(pathToFileURL(path.join(dir, f + '.js')).href)).default;
    if (!Array.isArray(bank)) { errors.push(`${f}: default export is not an array`); continue; }
    for (const c of bank) {
      const at = `${f}:${c.id}`;
      if (!/^[a-z0-9-]+$/.test(c.id || '')) errors.push(`${at}: bad id`);
      if (ids.has(c.id)) errors.push(`${at}: duplicate card id in folder ${fid}`);
      ids.add(c.id);
      for (const k of ['sub', 'title']) checkText(`${at}.${k}`, c[k]);
      if (!Array.isArray(c.s) || !c.s.length) errors.push(`${at}: no sections`);
      for (const sec of c.s || []) {
        const key = String(sec[0]).split(':')[0];
        if (!KEYS.has(key)) errors.push(`${at}: unknown section ${sec[0]}`);
        if (sec.length < 2) errors.push(`${at}: empty section ${sec[0]}`);
        for (const line of sec.slice(1)) {
          if (typeof line === 'string') checkText(`${at}/${key}`, line);
          else if (line && Array.isArray(line.t)) {
            const w = line.t[0].length;
            line.t.forEach((r, i) => {
              if (r.length !== w) errors.push(`${at}/${key}: table row ${i} has ${r.length} cells, header ${w}`);
              r.forEach(cell => { if (cell) checkText(`${at}/${key} table`, cell); });
            });
          } else if (line && Array.isArray(line.f)) line.f.forEach(s => checkText(`${at}/${key} flow`, s));
          else errors.push(`${at}/${key}: unknown line type`);
        }
      }
      if (!Array.isArray(c.q) || !c.q.length) errors.push(`${at}: no questions`);
      // Question ids (di_<folder>_<card>_<n>) are rating keys: the server takes at most 64 chars.
      if ((`di_${fid}_${c.id}_${(c.q || []).length}`).length > 64) errors.push(`${at}: question id over 64 chars`);
      (c.q || []).forEach((q, i) => {
        const qa = `${at} q${i + 1}`;
        if (!Array.isArray(q) || q.length !== 3) { errors.push(`${qa}: must be [stem, options, why]`); return; }
        checkText(`${qa} stem`, q[0]); checkText(`${qa} why`, q[2]);
        if (!Array.isArray(q[1]) || q[1].length !== 5) errors.push(`${qa}: needs 5 options`);
        else {
          q[1].forEach(o => checkText(`${qa} option`, o));
          const low = q[1].map(o => o.trim().toLowerCase());
          if (new Set(low).size !== 5) errors.push(`${qa}: duplicate options`);
        }
        qs++;
      });
      cards++;
    }
  }
  rows.push(`${fid.padEnd(9)} ${String(cards).padStart(3)} cards ${String(qs).padStart(4)} q`);
  total += qs; totalCards += cards;
}

console.log(rows.join('\n'));
console.log(`TOTAL     ${totalCards} cards ${total} q`);
if (errors.length) {
  console.error(`\n${errors.length} problem(s):\n` + errors.join('\n'));
  process.exit(1);
}
console.log('OK');
