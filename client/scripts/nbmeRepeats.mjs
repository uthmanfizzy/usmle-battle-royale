// Run from client with node scripts/nbmeRepeats.mjs after importing forms.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { reviewedTopics } from './nbmeSubconcepts.mjs';

const dir = new URL('../src/data/nbme/', import.meta.url);
// Reviewed teaching targets. References use form/block.question. The same
// drug with a different target (e.g. toxicity vs mechanism) stays separate.
const facts = {
  'Fluorouracil inhibits thymidylate synthase, blocking dUMP → dTMP': '1/3.36 5/3.13 22/1.21',
  'Warfarin reduces vitamin K dependent clotting factor carboxylation': '11/2.19 12/3.03',
  'Warfarin has a delayed effect because circulating clotting factors persist': '6/1.31 18/2.19 25/4.21',
  'Heparin exposure followed by an immune platelet drop': '18/1.40 19/1.20 20/2.18 23/1.45',
  'Adenosine rapidly terminates paroxysmal supraventricular tachycardia': '5/3.27 33/1.38',
  'Vinblastine prevents microtubule assembly': '6/1.39 12/1.11',
  'Gastric proton pump inhibitors block H⁺/K⁺ ATPase': '12/1.09 23/3.41 33/3.03',
  'Continuous GnRH agonist therapy for prostate cancer': '12/1.25 31/3.39 33/3.31',
  'Neonatal respiratory distress from congenital diaphragmatic hernia': '16/4.48 33/1.19',
  'Asthma and eosinophilic vasculitis in Churg-Strauss syndrome': '27/3.24 33/3.20',
  'Cholera toxin keeps Gs active and stimulates adenylyl cyclase': '17/1.07 21/1.37 33/4.12',
  'Methanol poisoning treatment inhibits alcohol dehydrogenase': '15/3.24 26/4.37',
  'T cells mediate allergic contact dermatitis': '5/1.13 17/2.27',
  'Cisplatin acts by damaging DNA': '4/3.13 13/2.05',
  'Ondansetron blocks 5-HT3 receptors to prevent chemotherapy-induced vomiting': '5/3.24 27/3.20',
  'Viral thymidine kinase activates acyclovir and its loss causes resistance': '5/3.41 20/3.28 30/2.16',
  'Ciprofloxacin resistance from altered DNA gyrase': '13/3.17 24/2.36 30/4.38',
  'Levofloxacin resistance from altered bacterial topoisomerase': '11/2.02 28/3.21',
  'Isoniazid depletes vitamin B6 (pyridoxine)': '4/2.33 7/2.38 28/3.45',
  'Lactulose traps ammonia as ammonium in the colon': '7/1.48 11/2.21 25/2.38',
  'Misoprostol prevents NSAID-induced ulcers': '3/4.39 4/2.39',
  'Metformin reduces hepatic gluconeogenesis': '19/2.27 28/1.35',
  'Metformin and the risk of lactic acidosis': '1/3.01 13/4.20 27/1.09',
  'Carbidopa limits peripheral levodopa conversion': '4/4.49 6/1.03 25/3.09',
  'Acetaminophen toxicity depletes protective glutathione': '3/1.10 15/1.03 25/3.22',
  'Chronic alcohol use increases acetaminophen toxicity by inducing CYP enzymes': '13/2.49 16/3.04 26/3.26 30/1.39',
  'Aripiprazole is a partial dopamine receptor agonist': '12/2.26 27/3.30',
  'McArdle disease and muscle glycogen phosphorylase deficiency': '4/1.02 16/2.21 30/4.18',
  'Calculate relative risk by dividing exposed risk by comparison risk': '1/1.26 5/1.23 25/3.44 26/3.15 28/1.50 30/1.07 33/1.44',
  'Calculate an odds ratio from a 2 × 2 table': '2/2.11 11/3.13 17/3.28 19/1.02 28/2.23',
  'Calculate specificity among people without disease': '6/4.44 7/4.22 15/2.43 23/2.20 24/1.12 31/4.20',
  'Absolute risk reduction equals control risk minus treated risk': '16/1.32 20/1.06 22/2.30 32/3.19',
  'Estimate carrier frequency with Hardy–Weinberg (2pq)': '27/4.23 30/4.17 33/4.29',
  'How sample size changes confidence interval width': '5/1.49 16/2.16 18/2.45 21/4.03 31/4.41',
  'Relative risk reduction equals one minus the risk ratio': '18/4.02 33/1.11',
  'Relating prevalence to incidence and disease duration': '5/1.30 30/3.05',
  'Pertussis and increased adenylyl cyclase activity': '11/1.24 12/3.41 28/2.30',
  'Left sternal border systolic murmur in ventricular septal defect': '4/2.36 13/4.08 29/2.21',
  'Scaphoid fracture after a fall on the hand': '21/1.20 28/1.16',
  'Cluster headache with severe attacks in recurring bouts': '3/3.24 13/2.10 21/3.03 24/2.17 29/3.37',
  'Bone pain or pathologic fracture from multiple myeloma': '3/4.18 12/2.50 13/2.09',
  'Impaired platelet adhesion in von Willebrand disease': '1/3.14 26/4.01 27/3.04 32/2.38',
  'Dilated cardiomyopathy with impaired systolic function': '2/3.07 5/4.16 15/4.41 16/2.25',
  'Painful genital vesicles suggest herpes simplex': '19/3.45 21/2.34 27/3.05 28/3.22',
  'Pleural effusion on chest examination': '1/2.42 17/4.42 27/1.24',
  'Dermatomyositis with skin findings and muscle weakness': '5/1.42 16/3.01 28/4.07',
  'Chest pain reproducible on palpation in costochondritis': '16/4.42 25/3.43 31/3.21',
  'Renal artery beading in fibromuscular dysplasia': '17/4.37 28/1.49 33/2.21',
  'Recurrent infections with catalase-positive organisms in chronic granulomatous disease': '28/4.04 30/1.19 31/1.06',
  'Recurrent abrupt autonomic attacks in panic disorder': '2/2.36 19/4.34 30/4.21 33/2.44',
  'Rigidity and elevated creatine kinase in neuroleptic malignant syndrome': '7/3.29 29/3.13',
  'Left atrial mass suggesting myxoma': '12/1.06 16/3.15',
  'Normal-pressure hydrocephalus and its clinical triad': '13/3.05 15/2.18 30/3.17',
  'Postpartum hemorrhage from placenta accreta': '7/1.36 13/1.07 33/3.13',
};

const clean = text => text.normalize('NFKC').toLowerCase()
  .replace(/(?<=\d)\.(?=\d)/g, ' decimal ').replace(/[^\p{L}\p{N}↑↓±+%<>−]+/gu, ' ').trim();
function pairs(text) {
  const words = text.split(' ');
  return new Set(words.slice(1).map((word, i) => words[i] + ' ' + word));
}
function dice(a, b) {
  let shared = 0;
  for (const term of a) if (b.has(term)) shared++;
  return 2 * shared / (a.size + b.size || 1);
}
function prepare(q, form) {
  const text = clean(q.stem);
  const choices = q.options.map(o => clean(o.t)).sort().join(' | ');
  const verbatim = [q.stem, ...q.options.map(o => o.t).sort()].map(t => t.trim().replace(/\s+/g, ' '));
  return { ref: form + '/' + q.id, form, verbatim: JSON.stringify(verbatim), stem: pairs(text),
    options: pairs(choices), key: clean(q.options[q.answer]?.t || '') };
}

function wording(a, b) {
  if (a.form === b.form || a.stem.size < 9 || b.stem.size < 9) return;
  if (a.key && b.key && a.key !== b.key &&
    (a.key.length < 6 || dice(pairs(a.key), pairs(b.key)) < .5)) return;
  if (a.verbatim === b.verbatim) return 'same';
  const stem = dice(a.stem, b.stem);
  const choices = dice(a.options, b.options);
  if (stem >= .76 && choices >= .63 && (a.key && a.key === b.key || stem >= .9)) return 'similar';
}

// Only targeted groups with the same tested relationship. Exclude broad
// subject labels, associations and shared disease names by themselves.
const specific = /^(Donor T cells|Recipient T cells|Cyclosporine|T-cell suppression|Superantigen|Proteasome inhibition|Reactive T cells|CD40 ligand|Secondary hyperparathyroidism|Diuretic use|Integrin defects|Defective respiratory burst|Androgen receptor defects|Enfuvirtide)/;
export function generateRepeats() {
  const forms = {}, index = new Map(), groups = new Map(), matches = new Map();
  for (const file of readdirSync(dir)) {
    const m = /^step1(?:Form(\d+))?\.json$/.exec(file);
    if (!m) continue;
    const form = Number(m[1] || 1);
    const rows = JSON.parse(readFileSync(new URL(file, dir))).flatMap(b => b.practice || b.questions);
    forms[form] = rows.length;
    for (const row of rows) {
      const q = prepare(row, form);
      if (index.has(q.ref)) throw Error(q.ref);
      index.set(q.ref, q);
    }
  }
  function record(a, b, kind, fact) {
    if (!a || !b) throw Error('Invalid reference for ' + fact);
    if (a.form === b.form) return;
    const key = a.ref + ':' + b.ref;
    const prior = matches.get(key);
    matches.set(key, [a.ref, b.ref, prior?.[2] || kind, fact || prior?.[3] || '']);
  }
  // Inverted bigram index avoids comparing unrelated questions. Do not
  // infer A matches C from separate A–B and B–C comparisons.
  const frequencies = new Map();
  for (const q of index.values()) {
    for (const t of q.stem) frequencies.set(t, (frequencies.get(t) || 0) + 1);
  }
  const postings = new Map();
  for (const q of [...index.values()].sort((a,b) => a.form - b.form)) {
    // Dice >= .76 requires over 61% of each stem's bigrams to match,
    // so at least one of its rarest 40% must occur in the other stem.
    const rare = [...q.stem].sort((a,b) => frequencies.get(a) - frequencies.get(b))
      .slice(0, Math.ceil(q.stem.size * .4));
    const candidates = new Set(rare.flatMap(t => postings.get(t) || []));
    for (const term of q.stem) {
      if (!postings.has(term)) postings.set(term, []);
      postings.get(term).push(q);
    }
    for (const prev of candidates) {
      const kind = wording(prev, q);
      if (kind) record(prev, q, kind);
    }
  }
  for (const [name, list] of Object.entries(facts)) {
    groups.set(name, list.split(' ').map(id => id.replace('/', '/b').replace('.', '-q')));
  }
  for (const { name, refs } of reviewedTopics().subtopics) {
    if (specific.test(name)) groups.set(name, Object.entries(refs).flatMap(([form, ids]) =>
      Number(form) ? ids.map(id => form + '/' + id) : []));
  }
  for (const [name, refs] of groups) {
    const rows = refs.map(ref => {
      if (!index.has(ref)) throw Error('Missing ' + ref);
      return index.get(ref);
    }).sort((a,b) => a.form - b.form);
    rows.forEach((q, i) => rows.slice(0, i).forEach(prev => record(prev, q, 'fact', name)));
  }
  return { forms, pairs: [...matches.values()] };
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  writeFileSync(new URL('stepOneRepeats.json', dir), JSON.stringify(generateRepeats()) + '\n');
}
