/**
 * Past Step 1 · June 2015: questions rebuilt from one student's notes on a
 * Step 1 sitting on 2 June 2015 (about 64 recalls, written in Arabic with
 * English answer choices), from a large recall compilation. Pictures are the
 * ones the writer put in the notes to match what was shown in the exam.
 *
 * Each recall was rebuilt into a short question: the recalled answer plus
 * three wrong choices. Recalls with no usable answer and repeats were left
 * out; where the recalled answer was wrong it was corrected against standard
 * Step 1 teaching, and the explanation gives the right point.
 *
 * Q(n, subject, stem, answer, [wrong choices], why): n = the recall's number
 * in the notes. Choices are shuffled when played. Only append: a
 * question's position is part of its rating id.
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

export const RECALLS_2015_JUN = [
  Q(2, 'Pharmacology', 'Untreated hypertension; enlarged but not displaced apex beat. Best combination?', 'Losartan + hydrochlorothiazide', ['Atenolol + calcium channel blocker', 'Furosemide + atenolol', 'Hydralazine + clonidine'], 'ARB plus thiazide; LVH regresses with RAAS blockade.'),
  Q(3, 'Physiology', 'Creatinine 16 and BUN 100 with a high anion gap acidosis. Cause?', 'Renal failure (uremia)', ['Lactic acidosis', 'Diarrhea', 'Ketoacidosis'], 'Retained acids.'),
  { ...Q(4, 'Physiology', 'Pressure–volume loop: a drug lowers afterload only (preload and contractility unchanged). Effect?', 'Lower pressure at point 2, same slope of A, larger stroke volume', ['Steeper slope of A, smaller stroke volume', 'Higher pressure at 2, same stroke volume', 'Lower slope of A, lower stroke volume'], 'Loop shifts left at the end-systolic side; contractility line (A) unchanged.'), img: IMG + 'x28-04.jpg', imgAlt: 'Pressure–volume loop with line A and point 2' },
  Q(5, 'Pathology', 'After an MI, creatinine and potassium rise, then normalize within days. Diagnosis?', 'Acute tubular necrosis', ['Prerenal azotemia', 'Interstitial nephritis', 'Renal artery stenosis'], 'Ischemic, recovers as tubules regenerate.'),
  Q(6, 'Behavioral Science', '3-year-old from a Spanish-speaking family speaks in meaningful sentences mixing Spanish and English. Next?', 'Reassure', ['Speech therapy', 'Hearing test', 'Developmental assessment'], 'Normal bilingual language development.'),
  { ...Q(8, 'Pathology', 'Cell line A keeps dividing longer than line B. What was given to line A?', 'Telomerase', ['p53', 'Rb', 'VHL'], 'Telomerase prevents replicative senescence.'), img: IMG + 'x28-08.jpg', imgAlt: 'Cell number over time for lines A and B' },
  Q(9, 'Biochemistry & Genetics', 'Protein overexpressed by a mutation upstream of its gene, not in the coding sequence. Site?', 'Promoter/enhancer (transcription factor binding site)', ['Exon', 'Intron splice site', 'Poly-A signal'], 'Regulates transcription.'),
  Q(10, 'Behavioral Science', 'Case-control study of biopsy-proven breast cancer. Best controls?', 'Random women without a personal history of breast cancer', ['Women without a family history', 'Their sisters', 'Hospital staff'], 'Controls must lack the disease, not the risk factor.'),
  Q(11, 'Behavioral Science', 'Large randomized double-blind trial comparing a new drug with standard care. Phase?', 'Phase 3', ['Phase 1', 'Phase 2', 'Phase 4'], 'Large comparative efficacy trials.'),
  Q(12, 'Immunology', 'Vaccinated student pricked by HBV-positive blood. Her blood 15 minutes later shows?', 'Anti-HBs only', ['HBsAg', 'Anti-HBc IgM', 'HBeAg'], 'Immunity from vaccination.'),
  Q(14, 'Pharmacology', 'Thiazide side effect?', 'Hyperuricemia', ['Hypercalciuria', 'Hyperkalemia', 'Hypoglycemia'], 'Competes with urate secretion.'),
  Q(15, 'Physiology', '75-year-old with osteoporosis. Best to prevent fractures among these?', 'Sun exposure (vitamin D)', ['Protein supplements', 'Bed rest', 'Fluid restriction'], 'Vitamin D with calcium, plus fall prevention.'),
  Q(16, 'Pathology', 'Suspected prostate cancer. Next step?', 'Digital rectal exam', ['Pelvic CT', 'Urinalysis', 'Urine cytology'], 'With PSA. (The writer chose CT.)'),
  Q(17, 'Pathology', 'Man eating and talking at a party turns blue and dies. Cause?', 'Foreign-body airway obstruction', ['Alcohol', 'SARS', 'MI'], 'Café coronary.'),
  Q(18, 'Microbiology', 'Itchy foot lesion with visible burrows. Diagnosis?', 'Scabies', ['Cutaneous larva migrans', 'Tinea pedis', 'Contact dermatitis'], 'Burrows. (Serpiginous tracks would be larva migrans.)'),
  Q(19, 'Pathology', 'Poorly controlled diabetic: painless red swollen first MTP joint with burning. Cause?', 'Neuropathy (Charcot arthropathy)', ['Strep pyogenes', 'RA', 'Gout'], 'Painless joint destruction.'),
  Q(20, 'Physiology', 'Sight of food causes salivation and stomach gurgling. Mechanism?', 'Vagal ACh via M3 receptors, lowering somatostatin from D cells', ['Gastrin acting on neuroendocrine cells', 'Secretin release', 'CCK release'], 'Cephalic phase.'),
  Q(21, 'Physiology', 'High-protein, low-carbohydrate meal raises insulin, yet glucose stays normal. Why?', 'The meal also raises glucagon', ['Amino acids become glucose', 'Cortisol blocks uptake', 'Insulin is inactive'], 'Amino acids stimulate both. (The writer chose the first option.)'),
  Q(22, 'Behavioral Science', 'Refugee with past persecution avoids eye contact; BMI 21. Assess first?', 'Mental state (depression, PTSD)', ['Nutrition', 'Electrolytes', 'Thyroid'], 'Trauma history.'),
  Q(23, 'Pathology', 'Peptic ulcer in a man with a meat-heavy diet. Main risk factor?', 'H. pylori', ['Diet', 'Ethnicity', 'Low income'], 'Commonest cause.'),
  Q(24, 'Pharmacology', 'Aspirin causes gastric ulcers mainly by?', 'Less prostaglandin-driven mucus and bicarbonate', ['More acid secretion', 'More gastrin', 'H. pylori growth'], 'COX-1 inhibition.'),
  Q(25, 'Pharmacology', 'One drug treating both HIV and hepatitis B?', 'Lamivudine (also tenofovir, emtricitabine)', ['Interferon-α', 'Didanosine', 'Ritonavir'], 'NRTI active against HBV polymerase. (The writer chose interferon.)'),
  Q(26, 'Pharmacology', 'Rash and agranulocytosis during hyperthyroid treatment. Which drug (pregnancy not mentioned)?', 'Methimazole', ['PTU', 'Propranolol', 'Iodide'], 'Both cause agranulocytosis; PTU is known for liver injury.'),
  Q(28, 'Pharmacology', 'Asthmatic child: inhaled fluticasone causes hoarseness. Controller alternative?', 'Montelukast', ['Ipratropium', 'Tiotropium', 'Theophylline'], 'Leukotriene antagonist.'),
  Q(29, 'Pathology', 'Anorexia nervosa: lab suggesting good prognosis?', 'Normal potassium and electrolytes', ['Low albumin', 'High amylase', 'Low phosphate'], 'Absence of purging complications. (The writer chose normal uric acid.)'),
  Q(30, 'Anatomy', 'Uvula deviates to the right. Lesion?', 'Left vagus nerve', ['Right vagus', 'Left hypoglossal', 'Right glossopharyngeal'], 'Deviates away from the lesion.'),
  { ...Q(31, 'Anatomy', 'Pacing electrode passed to the right ventricular apex. Chamber in these CT slices?', 'Right ventricle (RV)', ['Left atrium', 'Pulmonary artery', 'Aortic root'], 'RV lies anterior, behind the sternum.'), img: IMG + 'x28-31.jpg', imgAlt: 'Axial CT slices of the heart with chambers labelled' },
  { ...Q(32, 'Anatomy', 'Cannot form new memories; old memories intact. Lesion in this section?', 'Hippocampus', ['Caudate', 'Amygdala', 'Globus pallidus'], 'Anterograde amnesia.'), img: IMG + 'x28-32.jpg', imgAlt: 'Coronal brain section with structures labelled' },
  Q(33, 'Immunology', 'Recurrent Staph aureus and Aspergillus infections. Diagnosis?', 'Chronic granulomatous disease', ['Bruton', 'DiGeorge', 'LAD'], 'Catalase-positive organisms.'),
  Q(34, 'Physiology', 'Pulmonary edema in heart failure is from?', 'Increased capillary hydrostatic pressure', ['Low oncotic pressure', 'Leaky capillaries', 'Lymphatic block'], 'Starling forces.'),
  { ...Q(35, 'Anatomy', 'Ultrasound 8 weeks after the last period. Structure at the arrow?', 'Yolk sac', ['Amnion', 'Placenta', 'Umbilical cord'], 'Seen in early gestation.'), img: IMG + 'x28-35.jpg', imgAlt: 'Early pregnancy ultrasound with arrows' },
  Q(36, 'Pathology', '4-year-old with edema only. Also expected?', 'Hyperlipidemia', ['Hematuria', 'Hypertension', 'Low complement'], 'Minimal change nephrotic syndrome.'),
  Q(37, 'Pathology', 'Death days after MI; hole between the ventricles. Event?', 'Interventricular septal rupture', ['Free wall rupture', 'Papillary rupture', 'Aneurysm'], '3–5 days.'),
  Q(38, 'Microbiology', 'Malaria despite chemoprophylaxis for Africa. Species?', 'P. falciparum', ['P. vivax', 'P. ovale', 'P. malariae'], 'Chloroquine resistance.'),
  Q(39, 'Microbiology', 'Ampicillin-resistant strain loses resistance permanently when grown without ampicillin. Why?', 'Loss of the resistance plasmid', ['Gene down-regulation', 'Point mutation reversal', 'Transposon jump'], 'Irreversible.'),
  Q(40, 'Microbiology', 'Red painful areola after nipple piercing; acid-fast organism. Species?', 'M. fortuitum (rapid grower)', ['M. marinum', 'M. tuberculosis', 'MAC'], 'Piercings, procedures.'),
  Q(41, 'Microbiology', 'Uncontrolled diabetic with broad, non-septate hyphae. Organism?', 'Rhizopus (mucormycosis)', ['Aspergillus', 'Candida', 'Cryptococcus'], 'Right-angle branching.'),
  Q(42, 'Pathology', 'Combative homeless woman with glue and alcohol in her bag has an arrhythmia. Mechanism?', 'Myocardial sensitization to catecholamines', ['Accessory pathway', 'Hypokalemia only', 'Long QT gene'], 'Sudden sniffing death.'),
  Q(43, 'Biochemistry & Genetics', 'Marfan-like habitus with high homocysteine and methionine. Give?', 'Vitamin B6', ['Folate only', 'B12', 'Biotin'], 'Cystathionine β-synthase deficiency.'),
  Q(46, 'Behavioral Science', 'Patient says “you are the best doctor ever”. Defense?', 'Idealization', ['Reaction formation', 'Isolation of affect', 'Denial'], 'All-good view.'),
  Q(47, 'Anatomy', 'Transsphenoidal pituitary surgery passes through?', 'Sphenoid sinus', ['Ethmoid', 'Frontal sinus', 'Cribriform plate'], 'Route.'),
  Q(48, 'Pathology', 'Vasculitis linked to hepatitis B?', 'Polyarteritis nodosa', ['GPA', 'Takayasu', 'Kawasaki'], 'Medium vessels.'),
  Q(49, 'Microbiology', 'Creamy white discharge with vaginal pH 7. Why is pH high?', 'Loss of lactobacilli', ['Candida overgrowth', 'Estrogen excess', 'Blood'], 'Bacterial vaginosis or trichomonas.'),
  Q(50, 'Biochemistry & Genetics', 'Kartagener syndrome defect?', 'Axonemal dynein arms', ['Desmin', 'Chloride channel', 'Iron channel'], 'Immotile cilia.'),
  { ...Q(51, 'Microbiology', 'Young adult with a red swollen joint; joint fluid shown. Diagnosis?', 'Gonococcal arthritis', ['Gout', 'Osteoarthritis', 'RA'], 'Neutrophils with intracellular diplococci.'), img: IMG + 'x28-51.jpg', imgAlt: 'Joint fluid smear with neutrophils' },
  Q(52, 'Pathology', 'Asian woman with abdominal pain and anemia (folk remedy). Cause?', 'Lead poisoning', ['Iron deficiency', 'Thalassemia', 'Porphyria'], 'Basophilic stippling.'),
  Q(53, 'Physiology', 'Shear stress dilates a vessel through?', 'Nitric oxide', ['Local myogenic reaction', 'β2 stimulation', 'Adenosine'], 'Flow-mediated dilation.'),
  { ...Q(55, 'Immunology', 'Which vessel forms the most antigen–antibody complexes?', 'B', ['A', 'C', 'All equal'], 'Equivalence zone.'), img: IMG + 'x28-55.jpg', imgAlt: 'Three vessels A, B and C with antigen and antibody' },
  Q(56, 'Pathology', 'Leakage on coughing or laughing, none at night. Diagnosis?', 'Stress incontinence', ['Urge', 'Overflow', 'Fistula'], 'Pelvic floor weakness.'),
  Q(57, 'Pathology', 'Stress incontinence mechanism?', 'Urethral hypermobility (weak pelvic support)', ['Detrusor overactivity', 'Outlet obstruction', 'Neurogenic bladder'], 'Bladder neck descends.'),
  Q(58, 'Biochemistry & Genetics', 'Classic Turner syndrome; genetic mechanism among these?', 'Isochromosome Xq', ['Microdeletion', 'Microduplication', 'Uniparental disomy'], 'Monosomy and mosaicism are commoner but were not offered.'),
  Q(59, 'Anatomy', 'Trigeminal neuralgia: block V2 at?', 'Foramen rotundum', ['Foramen ovale', 'Foramen magnum', 'Jugular foramen'], 'Maxillary nerve.'),
  Q(60, 'Anatomy', 'Testing the MCL: force on the tibia?', 'Valgus', ['Varus', 'Anterior drawer', 'Posterior drawer'], 'Opens the medial side.'),
  Q(61, 'Anatomy', 'Ductus arteriosus origin?', 'Left 6th aortic arch', ['Right 6th arch', '4th arch', '3rd arch'], 'Pulmonary arch.'),
  Q(62, 'Pharmacology', 'Young woman needs acne treatment and contraception. Mechanism wanted?', 'Anti-androgen (combined pill, e.g., with drospirenone)', ['Anti-estrogen', 'Anti-inflammatory', 'Retinoid'], 'Lowers free androgen.'),
  { ...Q(63, 'Microbiology', 'Large stone filling the renal pelvis. Associated organism?', 'Proteus mirabilis', ['E. coli', 'Klebsiella', 'Staph saprophyticus'], 'Urease → struvite.'), img: IMG + 'x28-63.jpg', imgAlt: 'Bisected kidneys with a stone at the arrow' },
  Q(64, 'Pathology', 'Child with Auer rods in blasts. Complication?', 'DIC', ['Gout', 'Hypercalcemia', 'Splenic rupture'], 'Especially APL (M3).'),
];
