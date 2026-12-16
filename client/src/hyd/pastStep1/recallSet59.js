/**
 * Past Step 1 · Recall set 59 (undated): questions rebuilt from one student's
 * Arabic list of about 70 Step 1 recalls, plus an extra section of the
 * questions that were new to them, from a large recall compilation. The
 * notes give no exam date.
 *
 * Each recall was rebuilt into a short question: the correct answer plus
 * three wrong choices. Recalls with no clear answer, ones that need a figure
 * the notes do not have, and repeats were left out; the answers follow
 * standard Step 1 teaching.
 *
 * Q(n, subject, stem, answer, [wrong choices], why): n = the recall's number
 * in the list; the unnumbered extra section is numbered from 70. Choices are
 * shuffled when played. Only append: a question's position is part of its
 * rating id.
 */
const IMG = '/past-step1/recalls/';
// A wrong choice written "choice|reason" adds "Not choice: reason." to the explanation.
const Q = (n, s, q, answer, wrong, why) => {
  const o = [answer];
  const notes = [];
  for (const w of wrong) {
    const [text, reason] = w.split('|');
    o.push(text);
    if (reason) notes.push(`Not ${text}: ${reason}`);
  }
  return { n, s, q, o, a: 0, why: [why, ...notes].join(' ') };
};


export const RECALL_SET_59 = [
  Q(5, 'Pathology', 'A patient has normal calcium and phosphate but high alkaline phosphatase. What does bone histology show?', 'Mosaic pattern of lamellar bone', ['Thin trabeculae with normal mineral', 'Unmineralized osteoid', 'Brown tumors'], 'Paget disease of bone.'),
  Q(6, 'Pathology', 'How does the t(11;22) of Ewing sarcoma cause cancer?', 'EWS-FLI1 fusion transcription factor', ['Activated tyrosine kinase', 'KRAS GTPase activation', 'Loss of p53'], 'The fusion protein drives abnormal gene expression.'),
  Q(13, 'Anatomy', 'An elderly man has a scaly red forehead. Which nerve carries sensation from there?', 'Ophthalmic division of the trigeminal (V1)', ['Maxillary division (V2)', 'Mandibular division (V3)', 'Temporal branch of the facial nerve|motor only'], 'Actinic keratosis on sun-exposed skin.'),
  Q(14, 'Pharmacology', 'Severe brief pain at the corner of the mouth and upper lip spreading to the nose. How does the first-line drug work?', 'Blocks sodium channels', ['Opens chloride channels', 'Blocks calcium channels', 'Inhibits GABA reuptake'], 'Trigeminal neuralgia: carbamazepine.'),
  Q(15, 'Pathology', 'A young woman has episodes of zigzag lines in her vision. What is the likely cause?', 'Migraine with aura', ['Brain tumor', 'Retinal detachment', 'Seizure'], 'Scintillating scotoma.'),
  Q(20, 'Endocrinology', 'A truck driver with BMI 40 needs to lose weight. Which diet?', 'Calorie-restricted diet', ['High-fiber diet alone', 'Low-protein diet', 'High-fat diet'], 'Weight loss needs an energy deficit.'),
  Q(24, 'Pharmacology', 'What does epinephrine do to the bronchi?', 'Dilates them via β2 receptors', ['Constricts them via α1', 'Constricts them via M3', 'No effect'], 'Used in anaphylaxis.'),
  Q(28, 'Microbiology', 'What is the main virulence factor of Neisseria meningitidis?', 'Polysaccharide capsule', ['Exotoxin', 'Flagella', 'Spores'], 'Also endotoxin (LOS); vaccines target the capsule.'),
  Q(29, 'Microbiology', 'A woman with many sexual partners has a baby with eye and teeth abnormalities. What is the diagnosis?', 'Congenital syphilis', ['Congenital rubella', 'Congenital CMV', 'Congenital toxoplasmosis'], 'Interstitial keratitis and Hutchinson teeth.'),
  Q(33, 'Pathology', 'A soft mass in the back shows mature fat cells. What is it?', 'Lipoma', ['Liposarcoma', 'Hibernoma', 'Fibroma'], 'Most common soft tissue tumor.'),
  Q(35, 'Pathology', 'A patient has dark urine, pale stools and right upper quadrant pain. What is the best first test?', 'Ultrasound', ['CT abdomen', 'ERCP', 'HIDA scan'], 'Look for dilated ducts and stones.'),
  Q(36, 'Pharmacology', 'Which antacid can cause metabolic alkalosis and raise blood pressure?', 'Sodium bicarbonate', ['Omeprazole', 'Ranitidine', 'Magnesium hydroxide'], 'Systemic absorption with a sodium load.'),
  Q(37, 'Anatomy', 'A 48-year-old has a groin hernia, worse with lifting, lateral to the inferior epigastric artery. What type?', 'Indirect inguinal hernia', ['Direct inguinal hernia', 'Femoral hernia', 'Umbilical hernia'], 'Read to the end: the location decides.'),
  { ...Q(46, 'Immunology', 'Five tubes contain falling amounts of antibody (tube 1 most) and rising amounts of antigen (tube 5 most). Where is precipitation greatest?', 'Tube 3 (zone of equivalence)', ['Tube 1', 'Tube 5', 'Tube 2'], 'Lattice formation peaks when antibody and antigen are balanced.') },
  Q(47, 'Behavioral Science', 'Two groups have 95% confidence intervals for their means that do not overlap. What does this show?', 'The difference is statistically significant', ['The difference is not significant', 'The study is biased', 'Nothing can be concluded'], 'Non-overlapping 95% CIs mean p < 0.05.'),
  Q(52, 'Pathology', 'An ovarian tumor spreads over the liver surface but not to the bare area. How did it spread?', 'Seeding of the peritoneal cavity', ['Blood spread', 'Lymphatic spread', 'Direct invasion'], 'The bare area has no peritoneum.'),
  Q(59, 'Immunology', 'Myasthenia gravis targets which receptors?', 'Nicotinic acetylcholine receptors', ['Muscarinic receptors', 'Presynaptic calcium channels', 'Ryanodine receptors'], 'At the neuromuscular junction.'),
  Q(61, 'Immunology', 'Which cells cause a positive PPD reaction?', 'T cells (CD4+ Th1)', ['B cells', 'Neutrophils', 'Mast cells'], 'Type IV delayed hypersensitivity.'),
  Q(63, 'Biochemistry', 'A 6-month-old starting fruit has vomiting and hypoglycemia. Which enzyme?', 'Aldolase B', ['Fructokinase', 'Galactose-1-phosphate uridyltransferase', 'Glucose-6-phosphatase'], 'Hereditary fructose intolerance.'),
  Q(64, 'Biochemistry', 'A patient has muscle cramps after exercise. Which enzyme?', 'Muscle glycogen phosphorylase', ['Liver glycogen phosphorylase', 'Debranching enzyme', 'Acid maltase'], 'McArdle disease.'),
  Q(65, 'Pharmacology', 'How does cisplatin work?', 'Cross-links DNA', ['Inhibits topoisomerase II', 'Inhibits microtubules', 'Inhibits dihydrofolate reductase'], 'Alkylating-like platinum compound.'),
  Q(70, 'Biochemistry', 'Mice homozygous for a mutation clear glucose faster after a load, make less glucose, and store more liver glycogen. If the mutation raises synthesis of one enzyme, which?', 'Glucokinase', ['Glucose-6-phosphatase', 'Phosphoglucomutase', 'Glucose-6-phosphate dehydrogenase'], 'More hepatic glucose trapping pushes glucose into glycogen.'),
  Q(71, 'Pathology', 'At surgery for appendicitis, the peritoneal surfaces nearby are covered in granulation tissue. What will it lead to?', 'Fibrous adhesions', ['Fistulas', 'Complete regeneration', 'Abscess'], 'Granulation tissue matures into scar.'),
  Q(72, 'Behavioral Science', 'Participants are recruited from ten different hospitals. What does this improve?', 'External validity', ['Internal validity', 'Reduction of type II error', 'Reduction of confounding'], 'A more varied sample makes results more generalizable.'),
  Q(73, 'Microbiology', 'A GTP analog that resists hydrolysis by the Gs protein of β2 receptors acts like which toxin?', 'Cholera toxin', ['Pertussis toxin', 'Botulinum toxin', 'Tetanus toxin'], 'Cholera keeps Gs active; pertussis blocks Gi.'),
  Q(74, 'Physiology', 'A patient with hepatic encephalopathy has high ammonia. What is expected in the brain?', 'Increased glutamine synthesis by astrocytes', ['Decreased nitric oxide uptake by neurons', 'Increased GABA breakdown', 'Neuronal necrosis'], 'Astrocytes swell as glutamine builds up.'),
  Q(75, 'Pathology', 'An 11-year-old\'s calf muscle wastes after months in a cast. What happens in the muscle cells?', 'Polyubiquitination of proteins', ['More anaerobic glycolysis', 'Necrosis', 'Hyperplasia'], 'Disuse atrophy works through the ubiquitin-proteasome pathway.'),
  Q(76, 'Pathology', 'A man has a ruddy face and itching after hot showers, with high hemoglobin and platelets. What is the defect?', 'JAK2 mutation', ['BCR-ABL', 'EPO-secreting tumor', 'CALR mutation'], 'Polycythemia vera.'),
  Q(77, 'Behavioral Science', 'An elderly woman living with her son and daughter-in-law is brought by her brother; she is disheveled with signs of neglect. Besides treating her, what must you do?', 'Call adult protective services', ['Call the son to discuss abuse', 'Talk with the brother about abuse', 'Call the police immediately'], 'Suspected elder abuse is reported to APS.'),
  Q(78, 'Pharmacology', 'After an acute gout attack treated with ibuprofen, which drug increases uric acid excretion?', 'Probenecid', ['Allopurinol', 'Rasburicase', 'Colchicine'], 'Allopurinol lowers production instead.'),
  Q(79, 'Microbiology', 'A hospital outbreak of pneumonia; the organism grows on charcoal yeast extract but not chocolate agar. What best prevents spread?', 'Heating the water tanks', ['Hand washing', 'Isolation of affected patients', 'Sterile cleaning of equipment'], 'Legionella lives in water systems; it does not spread person to person.'),
  Q(80, 'Immunology', 'A patient with Graves disease and vitiligo has MCV 105. Which other antibody is likely?', 'Anti-intrinsic factor', ['Anti-CCP', 'Anti-dsDNA', 'Anti-centromere'], 'Autoimmune diseases cluster; pernicious anemia.'),
  { ...Q(82, 'Pharmacology', 'The dotted line shows a ventricular action potential after a drug: slower depolarization and longer repolarization. Which drug?', 'Amiodarone', ['Lidocaine', 'Sotalol|no sodium channel effect', 'Procainamide'], 'Amiodarone has class I, II, III and IV effects.'), img: IMG + 'x59-82.jpg', imgAlt: 'Ventricular action potential with and without the drug' },
];
