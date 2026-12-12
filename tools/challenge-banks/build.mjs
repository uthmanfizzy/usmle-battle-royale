// Builds server/challenges/banks.json: the case ids of the client-side Qbanks
// (MW Concise, HY Bigotry, Risk Factors), per subject, so a Personal Challenge can be
// "finish this bank". Ratings are stored under these ids. Rerun after adding
// cases:
//   node tools/challenge-banks/build.mjs
import { build } from '../../client/node_modules/esbuild/lib/main.js';
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(mkdtempSync(path.join(tmpdir(), 'chbanks-')), 'entry.mjs');
await build({ entryPoints: [path.join(here, 'entry.js')], bundle: true, format: 'esm', platform: 'node', outfile: out, logLevel: 'error', loader: { '.png': 'empty', '.jpg': 'empty', '.svg': 'empty', '.css': 'empty' } });
const m = await import(pathToFileURL(out).href);

const ids = (cases) => [...new Set(cases.map(c => c.id))];
const banks = {
  uw_concise: {
    label: 'MW Concise', icon: '⚡', group: 'MW Concise',
    subjects: [
      ['nephro', 'Nephrology', '🫘', m.UWC_NEPHRO_CASES], ['endo', 'Endocrinology', '🦋', m.UWC_ENDO_CASES],
      ['pulm', 'Pulmonology', '🫁', m.UWC_PULM_CASES], ['repro', 'Reproductive', '🤰', m.UWC_REPRO_CASES],
      ['immuno', 'Immunology', '🛡️', m.UWC_IMMUNO_CASES], ['cardio', 'Cardiology', '🫀', m.UWC_CARDIO_CASES],
    ].map(([id, name, icon, cases]) => ({ id, name, icon, ids: ids(cases) })),
  },
  hy_bigotry: {
    label: 'HY Bigotry', icon: '🌍', group: 'HY Fun Qbanks',
    subjects: m.BIGOTRY_SUBJECTS.map(s => ({ id: s.id, name: s.name, icon: s.icon, ids: ids(m.BIGOTRY_DATA[s.id].cases) })),
  },
  hy_risk: {
    label: 'Risk Factors', icon: '🎯', group: 'HY Fun Qbanks',
    subjects: m.RISK_SUBJECTS.map(s => ({ id: s.id, name: s.name, icon: s.icon, ids: ids(m.RISK_DATA[s.id].cases) })),
  },
  hy_anatomy: {
    label: 'HY Anatomy', icon: '🦴', group: 'HY Fun Qbanks',
    subjects: m.ANAT_SUBJECTS.map(s => ({ id: s.id, name: s.name, icon: s.icon, ids: ids(m.ANAT_DATA[s.id].cases) })),
  },
  hy_screening: {
    label: 'HY Screening', icon: '🩻', group: 'HY Fun Qbanks',
    subjects: m.SCREEN_SUBJECTS.map(s => ({ id: s.id, name: s.name, icon: s.icon, ids: ids(m.SCREEN_DATA[s.id].cases) })),
  },
  hy_prognosis: {
    label: 'HY Prognosis', icon: '🔮', group: 'HY Fun Qbanks',
    subjects: m.PROG_SUBJECTS.map(s => ({ id: s.id, name: s.name, icon: s.icon, ids: ids(m.PROG_DATA[s.id].cases) })),
  },
  past_usmle: {
    label: 'Past USMLE', icon: '📜', group: 'HY Fun Qbanks',
    subjects: m.PU_SUBJECTS.filter(s => s.open).map(s => ({ id: s.id, name: s.name, icon: s.icon, ids: ids(m.PU_DATA[s.id].cases) })),
  },
  hy_next_step: {
    label: 'Best Next Step', icon: '🩺', group: 'HY Fun Qbanks',
    subjects: m.NS_SUBJECTS.map(s => ({ id: s.id, name: s.name, icon: s.icon, ids: ids(m.NS_DATA[s.id].cases) })),
  },
};
const file = path.resolve(here, '../../server/challenges/banks.json');
writeFileSync(file, JSON.stringify({ built: new Date().toISOString().slice(0, 10), banks }) + '\n');
for (const [k, b] of Object.entries(banks)) console.log(k, b.subjects.map(s => `${s.id} ${s.ids.length}`).join(', '));
