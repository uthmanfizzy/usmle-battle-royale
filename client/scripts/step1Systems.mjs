// Run alongside step1Duplicates.mjs after adding papers. Only compact subject
// codes ship with the picker, so opening it doesn't load every question.
// Covers both Qbanks. Step 1 papers go first so their codes never shift when
// Step 2 CK adds a subject name.
import { createServer } from 'vite';
import { writeFile } from 'node:fs/promises';
const aliases = {
  Pharm:'Pharmacology', Path:'Pathology', Neuro:'Neurology', Micro:'Microbiology',
  Cardio:'Cardiology', Biochem:'Biochemistry', Heme:'Hematology', Renal:'Nephrology',
  GI:'Gastroenterology', Repro:'Reproductive', Psych:'Psychiatry', Biostats:'Biostatistics',
  Stats:'Biostatistics', Endo:'Endocrinology', Endocrine:'Endocrinology',
  Pulmonary:'Pulmonology', Pulm:'Pulmonology', Resp:'Pulmonology', Respiratory:'Pulmonology',
  MSK:'Musculoskeletal', Derm:'Dermatology', Rheum:'Rheumatology', Peds:'Pediatrics',
  Behavioral:'Behavioral Science', 'Behavioral science':'Behavioral Science',
  'Cell biology':'Cell Biology', Emergency:'Emergency Medicine',
  'Emergency medicine':'Emergency Medicine', 'Preventive medicine':'Prevention',
};
// Step 2 CK files hematology and oncology as one subject.
const step2 = { 'Infectious disease':'Infectious Disease', Hematology:'Hematology & Oncology',
  Oncology:'Hematology & Oncology', 'Vascular medicine':'Cardiology' };
const vite = await createServer({configFile:false,server:{middlewareMode:true,ws:false,watch:null}});
try {
  const { PAPERS } = await vite.ssrLoadModule('/src/hyd/pastStep1/index.js');
  const names = [], codes = {};
  const ordered = [...PAPERS.filter(p=>p.step===1), ...PAPERS.filter(p=>p.step!==1)];
  for (const p of ordered) {
    const questions = await p.load();
    if (questions.length !== p.count) throw Error(p.id);
    codes[p.id] = questions.map(q => {
      const name = (p.step === 2 && step2[q.s]) || aliases[q.s] || q.s || 'Other';
      if (!names.includes(name)) names.push(name);
      return String.fromCharCode(65 + names.indexOf(name));
    }).join('');
  }
  await writeFile('src/hyd/pastStep1/systems.json',JSON.stringify({names,codes},null,2)+'\n');
} finally { await vite.close(); }
