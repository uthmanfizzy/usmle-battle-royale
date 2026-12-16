/**
 * Past Step 1 · Recall set 86: two short undated lists of recalls (about 75 items in all), from a large recall compilation. Where the student was unsure or wrong, the standard answer is used.
 *
 * Each recall was rebuilt into a short question: the correct answer plus
 * three wrong choices, with a short explanation. Recalls with no clear answer
 * and repeats were left out; answers follow standard Step 1 teaching.
 *
 * Q(n, subject, stem, answer, [wrong choices], why). Choices are shuffled when
 * played. Only append: a question's position is part of its rating id.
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

export const RECALL_SET_86 = [
  Q(1, 'Pathology', 'A gastrinoma causes which change in the stomach?', 'Parietal cell hyperplasia with thick gastric folds', ['Atrophic gastritis', 'Intestinal metaplasia', 'G-cell loss'], 'Gastrin is trophic.'),
  Q(2, 'Endocrinology', 'A baby of a diabetic mother has hypoglycemia after birth because of:', 'Fetal β-cell hyperplasia and hyperinsulinemia', ['Adrenal insufficiency', 'Glycogen storage disease', 'Low glucagon'], 'Maternal glucose drives fetal insulin.'),
  Q(3, 'Pathology', 'Peaked T waves in chronic renal failure indicate:', 'Hyperkalemia', ['Hypokalemia', 'Hypocalcemia', 'Hypermagnesemia'], 'Reduced excretion.'),
  Q(4, 'Pathology', 'A man of Mediterranean origin becomes pale and weak after an antibiotic. Diagnosis?', 'G6PD deficiency', ['Hereditary spherocytosis', 'β-thalassemia', 'Sickle cell'], 'Oxidant stress hemolysis.'),
  Q(5, 'Pharmacology', 'Antiarrhythmic causing pulmonary fibrosis:', 'Amiodarone', ['Sotalol', 'Lidocaine', 'Digoxin'], 'Also thyroid and liver effects.'),
  Q(6, 'Microbiology', 'Pancytopenia and splenomegaly after returning from the Middle East. Organism?', 'Leishmania donovani', ['Plasmodium', 'Schistosoma', 'Babesia'], 'Visceral leishmaniasis.'),
  Q(7, 'Pathology', 'Kidney stones in Crohn disease are usually:', 'Calcium oxalate', ['Uric acid', 'Struvite', 'Cystine'], 'Fat binds calcium, freeing oxalate for absorption.'),
  Q(8, 'Pharmacology', 'A patient with RA on methotrexate becomes pale and fatigued. Add:', 'Leucovorin (folinic acid)', ['Iron', 'B12', 'Epoetin'], 'Rescues folate.'),
  Q(9, 'Pharmacology', 'Hydroxyurea inhibits:', 'Ribonucleotide reductase', ['Thymidylate synthase', 'DHFR', 'Topoisomerase II'], 'Also raises HbF.'),
  Q(10, 'Microbiology', 'Elementary bodies in the mother\'s genital tract put the newborn at risk of:', 'Conjunctivitis and pneumonia', ['Hydrocephalus', 'Deafness', 'Cataracts'], 'Chlamydia trachomatis.'),
  Q(11, 'Behavioral Science', 'Premature and term children are followed for 5 years to see who develops ADHD. Study type?', 'Prospective cohort', ['Clinical trial', 'Case-control', 'Cross-sectional'], 'Investigators did not assign exposure.'),
  Q(12, 'Immunology', 'Induration at a PPD site is caused mainly by:', 'CD4+ Th1 cells and macrophages', ['CD8+ T cells', 'Neutrophils', 'IgE'], 'Delayed-type hypersensitivity.'),
  Q(13, 'Pharmacology', 'Type 2 diabetes uncontrolled on metformin and glipizide. Add:', 'Basal insulin (glargine)', ['Acarbose', 'Insulin lispro alone', 'Insulin aspart alone'], 'Add basal insulin first.'),
  Q(14, 'Pathology', 'A woman notices her old hats no longer fit. Diagnosis?', 'GH-secreting pituitary adenoma (acromegaly)', ['Paget disease', 'Hydrocephalus', 'Hypothyroidism'], 'Bone growth.'),
  Q(15, 'Behavioral Science', 'A patient\'s daughter from another state calls with concerns about her father. Best response?', 'Listen to her concerns', ['Tell her you cannot talk to her', 'Ask her to appoint a spokesperson', 'Give full medical details'], 'Listening does not breach confidentiality.'),
  Q(16, 'Behavioral Science', 'HPV prevalence rises from 32% to 43% of 200 people between years 2 and 3. Annual incidence in year 3?', '22/136', ['22/200', '86/200', '11/100'], 'New cases (22) over those at risk (136).'),
  Q(17, 'Anatomy', 'The caudate nucleus projects mainly to the:', 'Globus pallidus (and substantia nigra)', ['Thalamus', 'Cortex', 'Cerebellum'], 'Striatal output.'),
  Q(18, 'Microbiology', 'EBV mononucleosis is confirmed by:', 'Heterophile (Monospot) antibody test', ['Cold agglutinins', 'Weil-Felix', 'VDRL'], 'Agglutinates sheep RBCs.'),
  Q(19, 'Pathology', 'A girl\'s osteosarcoma most often involves mutation of:', 'TP53 (or RB1)', ['EXT1', 'APC', 'KIT'], 'EXT1 causes osteochondromas.'),
  Q(20, 'Pediatrics', 'An 8-year-old girl has clear vaginal discharge and washes with harsh soap. Cause?', 'Irritant vulvovaginitis from poor hygiene/soap', ['Bacterial vaginosis', 'Gonorrhea', 'Candida'], 'Nonspecific vulvovaginitis.'),
  Q(21, 'Pediatrics', 'Main fall risk for a 2-month-old over the next 2 months:', 'Falling from a bed or changing table', ['Falling while standing', 'Falling down stairs', 'No risk'], 'Infants wriggle and start rolling at 4 months.'),
  Q(22, 'Pathology', 'A well-appearing infant with direct bilirubin 12 mg/dL and pale stools. Diagnosis?', 'Biliary atresia', ['Physiologic jaundice', 'Gilbert syndrome', 'Breast milk jaundice'], 'Conjugated hyperbilirubinemia needs urgent workup.'),
  Q(23, 'Pathology', 'Dysphagia to solids and liquids in CREST syndrome is due to:', 'Smooth muscle atrophy and fibrosis', ['Loss of NO neurons', 'Upper esophageal web', 'Candida'], 'Lower esophageal sphincter becomes incompetent.'),
  Q(24, 'Immunology', 'Which interleukin dampens inflammation?', 'IL-10', ['IL-1', 'IL-6', 'IL-12'], 'Also TGF-β.'),
  Q(25, 'Pathology', '12-24 hours after an MI, histology shows:', 'Coagulative necrosis with neutrophils beginning', ['Granulation tissue', 'Many macrophages', 'Scar'], 'Wavy fibers at 4-12 hours.'),
  Q(26, 'Pharmacology', 'Hospital diarrhea treated with a drug causing metallic taste:', 'Metronidazole', ['Vancomycin', 'Fidaxomicin', 'Ciprofloxacin'], 'C difficile.'),
  Q(27, 'Behavioral Science', 'Lower disease prevalence in a population has what effect on positive predictive value?', 'Decreases PPV', ['Increases PPV', 'No effect', 'Decreases sensitivity'], 'Fewer true positives.'),
  Q(28, 'Behavioral Science', 'Triage of victims by urgency follows which principle?', 'Justice', ['Autonomy', 'Beneficence', 'Nonmaleficence'], 'Fair allocation.'),
  Q(29, 'Behavioral Science', 'A patient speaks no English; his bilingual son is present; not an emergency. Best?', 'Use a professional interpreter', ['Ask the son', 'Ask any bilingual staff', 'Use gestures'], 'Avoid family interpreters.'),
  Q(30, 'Pediatrics', 'An 8-month-old sits alone, rolls, has stranger anxiety and says "mama". Development?', 'Normal in all areas', ['Motor delay', 'Social delay', 'Language delay'], 'All age-appropriate.'),
  Q(31, 'Microbiology', 'A gardener\'s ascending lymphangitis is caused by a fungus that is:', 'Dimorphic', ['Mold only', 'Yeast only', 'Encapsulated yeast'], 'Sporothrix schenckii.'),
  Q(32, 'Microbiology', 'The intermediate host of Schistosoma:', 'Snail', ['Mosquito', 'Fish', 'Pig'], 'Cercariae penetrate skin.'),
  Q(33, 'Microbiology', 'Latent herpes zoster resides in:', 'Dorsal root ganglia', ['Trigeminal ganglion only', 'B cells', 'Skin'], 'VZV.'),
  Q(34, 'Microbiology', 'Watery diarrhea in a child under 2 in winter. Most common virus?', 'Rotavirus', ['Norovirus', 'Adenovirus', 'Astrovirus'], 'Norovirus causes outbreaks in adults.'),
  Q(35, 'Pharmacology', 'Isoniazid can cause which anemia?', 'Sideroblastic (microcytic)', ['Megaloblastic', 'Hemolytic only', 'Aplastic'], 'B6 needed for heme synthesis.'),
  Q(36, 'Pharmacology', 'Antifungal that binds ergosterol in the cell membrane:', 'Amphotericin B', ['Caspofungin', 'Griseofulvin', 'Flucytosine'], 'Forms pores.'),
  Q(37, 'Pharmacology', 'Antifungal that blocks cell wall synthesis:', 'Caspofungin', ['Fluconazole', 'Nystatin', 'Terbinafine'], 'β-glucan.'),
  Q(38, 'Anatomy', 'A perianal abscess drains to:', 'Superficial inguinal nodes', ['Internal iliac nodes', 'Para-aortic nodes', 'Inferior mesenteric nodes'], 'Below the pectinate line.'),
  Q(39, 'Immunology', 'After splenectomy, which function is most impaired?', 'Opsonization and clearance of encapsulated bacteria', ['Chemotaxis', 'Margination', 'Delayed hypersensitivity'], 'Splenic macrophages.'),
  Q(40, 'Immunology', 'IL-5 stimulates:', 'Eosinophil growth and differentiation', ['Neutrophils', 'Th1 cells', 'Platelets'], 'Also IgA.'),
  Q(41, 'Pharmacology', 'A drug blocking fibrinogen binding to platelets:', 'Abciximab (GP IIb/IIIa inhibitor)', ['Clopidogrel', 'Aspirin', 'Heparin'], 'Final common pathway.'),
  Q(42, 'Pathology', 'Pleural fluid protein/serum protein > 0.5 indicates:', 'Exudate', ['Transudate', 'Chylothorax', 'Empyema only'], 'Light criteria.'),
  Q(43, 'Pathology', 'Hepatocellular carcinoma in a Chinese patient linked to aflatoxin involves mutation of:', 'TP53', ['KRAS', 'APC', 'RB1'], 'Aflatoxin causes a p53 codon 249 mutation.'),
];
