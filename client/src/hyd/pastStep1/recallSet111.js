/**
 * Past Step 1 · Recall set 111: a numbered list of 105 recalls with the student's answers (from 4.pdf, pages 1034-1043). Where the student was wrong or unsure, the standard answer is used.
 *
 * Each recall was rebuilt into a short question: the correct answer plus
 * three wrong choices, with a short explanation. Recalls with no clear answer,
 * image-only items and repeats were left out; answers follow standard Step 1
 * teaching.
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

export const RECALL_SET_111 = [
  Q(1, 'Behavioral Science', 'Hospital A: 10 of 20 pneumonia patients died; hospital B: 25 of 100. Interpretation?', 'Case fatality in A is twice that in B', ['B is 2.5 times higher', 'They are equal', 'A is 4 times higher'], '50% versus 25%.'),
  Q(2, 'Behavioral Science', 'Relative risk of 4 means:', 'The exposed group has 4 times the risk of disease', ['4% absolute risk', 'Odds are 4 times higher in cases', 'Risk is 4% lower'], 'RR = incidence exposed / incidence unexposed.'),
  Q(3, 'Behavioral Science', 'A trial using a small group of healthy college volunteers. Phase?', 'Phase I', ['Phase II', 'Phase III', 'Phase IV'], 'Safety and pharmacokinetics.'),
  Q(4, 'Behavioral Science', 'Increasing sample size increases:', 'Power', ['Type II error', 'Standard error', 'Confidence interval width'], 'Also narrows the CI.'),
  Q(5, 'Behavioral Science', 'A director follows WHO triage guidelines when supplies are scarce. Principle?', 'Justice', ['Beneficence', 'Nonmaleficence', 'Autonomy'], 'Fair distribution of resources.'),
  Q(6, 'Behavioral Science', 'A competent patient\'s son asks you not to disclose his cancer. Action?', 'Ask the patient how much he wants to know, then tell him', ['Withhold the diagnosis', 'Tell the son only', 'Get an ethics consult first'], 'Respect the patient\'s own preferences.'),
  Q(7, 'Behavioral Science', 'Best design to find the prevalence of a rare disease?', 'Cross-sectional study', ['Case-control', 'Cohort', 'RCT'], 'Measures existing cases at one time.'),
  Q(8, 'Behavioral Science', 'SLE patient in opioid withdrawal says only oxycodone helps her worsening pain. Best step?', 'Refill and reassess pain control', ['Refuse, she is addicted', 'Refer to detox', 'Taper oxycodone abruptly'], 'Withdrawal shows dependence, not addiction.'),
  Q(9, 'Behavioral Science', 'A 12-year-old with recurrent DKA refuses insulin. Best step?', 'Explore her reasons for refusing', ['Hospitalize her', 'Report to child protection', 'Switch to oral drugs'], 'Address barriers first.'),
  Q(10, 'Behavioral Science', 'A discharged patient invites you to dinner in gratitude. Response?', 'Decline politely while thanking her', ['Accept', 'Decline harshly', 'Accept with her family present'], 'Maintain professional boundaries.'),
  Q(11, 'Behavioral Science', 'A 4-year-old thinks the tall cup holds more. Another expected ability?', 'Retrieves a hidden object (object permanence)', ['Understands conservation', 'Abstract thinking', 'Long attention span'], 'Preoperational stage.'),
  Q(12, 'Pharmacology', 'Irinotecan inhibits:', 'Topoisomerase I', ['Topoisomerase II', 'Thymidylate synthase', 'Microtubules'], 'Causes diarrhea.'),
  Q(13, 'Biochemistry', 'DNA polymerase with 5\'→3\' exonuclease activity?', 'DNA polymerase I', ['DNA polymerase III', 'Primase', 'Ligase'], 'Removes RNA primers.'),
  Q(14, 'Biochemistry', 'A cysteine is replaced by tryptophan. Expected effect?', 'Loss of a disulfide bond', ['Loss of a phosphorylation site', 'Gain of glycosylation', 'No change'], 'Cysteines form disulfide bonds.'),
  Q(15, 'Pathology', 'Breast cancer with a mismatch repair defect. Other increased risk?', 'Colorectal cancer', ['Lung cancer', 'Melanoma', 'Thyroid cancer'], 'Lynch syndrome.'),
  Q(16, 'Biochemistry', 'Coarse facies with high plasma lysosomal enzymes. Organelle?', 'Golgi apparatus', ['Lysosome', 'ER', 'Peroxisome'], 'I-cell disease.'),
  Q(17, 'Pathology', 'Cell swelling after injury is due to:', 'Loss of Na/K ATPase activity', ['Increased protein synthesis', 'Apoptosis', 'Lysosome rupture'], 'Reversible injury.'),
  Q(18, 'Pathology', 'Child with leukocoria later develops a bone tumor. Which?', 'Osteosarcoma', ['Ewing sarcoma', 'Chondrosarcoma', 'Giant cell tumor'], 'RB1 loss.'),
  Q(19, 'Genetics', 'Hemangioblastoma with a father who had renal cell carcinoma. Diagnosis?', 'Von Hippel-Lindau', ['NF2', 'Tuberous sclerosis', 'Li-Fraumeni'], 'VHL gene on chromosome 3.'),
  Q(20, 'Genetics', 'A rare disease is common in an Amish community. Reason?', 'Founder effect', ['Natural selection', 'Heterozygote advantage', 'New mutations'], 'Small founding population.'),
  Q(21, 'Neurology', 'Weakness and inability to release a handshake. Gene?', 'DMPK', ['Dystrophin', 'SMN1', 'Frataxin'], 'Myotonic dystrophy.'),
  Q(22, 'Biochemistry', 'Night blindness and dry scaly skin. Vitamin function?', 'Epithelial cell differentiation (vitamin A)', ['Collagen hydroxylation', 'Clotting factor carboxylation', 'Antioxidant'], 'Retinoic acid regulates gene expression.'),
  Q(23, 'Biochemistry', 'Methylmalonic aciduria with normal mutase activity. Supplement?', 'Vitamin B12', ['Folate', 'Biotin', 'B6'], 'Cofactor problem.'),
  Q(24, 'Biochemistry', 'Infant with cataracts and E. coli sepsis. Mechanism?', 'Abnormal galactose metabolism', ['Fructose intolerance', 'Glycogen storage', 'Urea cycle defect'], 'Galactosemia.'),
  Q(25, 'Biochemistry', 'Exercise cramps with myoglobinuria and no lactate rise. Enzyme?', 'Muscle glycogen phosphorylase', ['Carnitine acyltransferase', 'Phosphofructokinase', 'Acid maltase'], 'McArdle disease.'),
  Q(26, 'Biochemistry', 'Exercise cramps with normal lactate rise. Defect?', 'Fatty acid β-oxidation (e.g., CPT II)', ['Glycogen phosphorylase', 'Glycolysis', 'Mitochondrial DNA'], 'Prolonged exercise or fasting triggers.'),
  Q(27, 'Microbiology', 'Prolonged tampon use with shock and high liver enzymes. Mechanism?', 'Superantigen linking MHC II and TCR', ['Endotoxin', 'Invasive infection', 'IgE'], 'TSST-1.'),
  Q(28, 'Microbiology', 'Fever, relative bradycardia and rose spots. Organism?', 'Salmonella typhi', ['Shigella', 'Rickettsia', 'Brucella'], 'Typhoid fever.'),
  Q(29, 'Microbiology', 'Heart block in a Connecticut resident. Organism?', 'Borrelia burgdorferi', ['Trypanosoma cruzi', 'Coxsackie', 'Strep pyogenes'], 'Lyme carditis.'),
  Q(30, 'Microbiology', 'Fever and chills after starting penicillin for syphilis. Explanation?', 'Jarisch-Herxheimer reaction from killed spirochetes', ['Penicillin allergy', 'Treatment failure', 'Serum sickness'], 'Self-limited.'),
  Q(31, 'Microbiology', 'Vaginal candidiasis in a woman with poorly controlled diabetes. Main predisposition?', 'Hyperglycemia', ['Multiple partners', 'ACE inhibitor', 'Low estrogen'], 'Glucose favors yeast.'),
  Q(32, 'Microbiology', 'Itchy serpiginous rash after walking barefoot on a beach. Cause?', 'Hookworm larvae (cutaneous larva migrans)', ['Scabies', 'Tinea', 'Schistosoma'], 'Animal hookworms.'),
  Q(33, 'Microbiology', 'Lateral-spined egg. Intermediate host?', 'Snail', ['Mosquito', 'Fish', 'Sandfly'], 'Schistosoma mansoni.'),
  Q(34, 'Neurology', 'HIV patient with forgetfulness and diffuse atrophy without focal lesions. Diagnosis?', 'HIV-associated dementia', ['Toxoplasmosis', 'PML', 'CNS lymphoma'], 'Microglial nodules.'),
  Q(35, 'Microbiology', 'Spontaneous bacterial peritonitis in cirrhosis. Organism?', 'E. coli', ['Staph aureus', 'Bacteroides', 'Enterococcus only'], 'Gut translocation.'),
  Q(36, 'Pharmacology', 'Young man with epididymitis and no organisms on Gram stain. Antibiotic?', 'Azithromycin or doxycycline (Chlamydia)', ['Ceftriaxone alone', 'Penicillin', 'Metronidazole'], 'Chlamydia does not Gram stain.'),
  Q(37, 'Microbiology', 'Recurrent painful penile lesions without lymphadenopathy. Organism?', 'HSV-2', ['Treponema', 'Haemophilus ducreyi', 'HPV'], 'Recurrences at the same site.'),
  Q(38, 'Microbiology', 'Penicillin- and cephalosporin-resistant pneumococcus. Mechanism?', 'Altered penicillin-binding proteins', ['β-lactamase', 'Efflux', 'Porin loss'], 'Pneumococcus does not make β-lactamase.'),
  Q(39, 'Pharmacology', 'Ganciclovir-resistant CMV. Mechanism?', 'Mutated viral kinase (UL97)', ['Thymidine kinase', 'Reverse transcriptase', 'Protease'], 'Ganciclovir needs viral phosphorylation.'),
  Q(40, 'Microbiology', 'Key step in coronavirus replication?', 'Direct translation of its positive-sense RNA in the cytoplasm', ['Integration into host DNA', 'Nuclear replication', 'Reverse transcription'], 'Positive-sense RNA acts as mRNA.'),
  Q(41, 'Immunology', 'Infant with PCP and low HLA-DR (MHC II) expression. Which cells are low?', 'CD4 T cells', ['CD8 T cells', 'B cells only', 'NK cells'], 'Bare lymphocyte syndrome.'),
  Q(42, 'Immunology', 'Breast cancer cells reaching a lymph node first enter the:', 'Subcapsular sinus', ['Paracortex', 'Medullary cords', 'Germinal centers'], 'Afferent lymph drains there.'),
  Q(43, 'Immunology', 'Respiratory burst depends on:', 'NADPH oxidase', ['Catalase', 'Glutathione peroxidase', 'Superoxide dismutase'], 'Produces superoxide.'),
  Q(44, 'Pharmacology', 'Anemia in ESRD treatment?', 'Erythropoietin', ['Iron alone', 'B12', 'Folate'], 'Kidneys make EPO.'),
  Q(45, 'Pathology', 'Incidental lung nodule with disorganized cartilage and tissue. Diagnosis?', 'Hamartoma', ['Carcinoid', 'Adenocarcinoma', 'Granuloma'], 'Popcorn calcification.'),
  Q(46, 'Neurology', 'Muscle weakness with an anterior mediastinal mass. Antibodies?', 'Against postsynaptic ACh receptors', ['Presynaptic Ca channels', 'MuSK', 'GQ1b'], 'Myasthenia gravis with thymoma.'),
  Q(47, 'Pharmacology', 'Nasal decongestant phenylephrine acts by:', 'α1 activation of phospholipase C', ['β2 activation of adenylyl cyclase', 'H1 blockade', 'M3 blockade'], 'Vasoconstriction.'),
  Q(48, 'Pharmacology', 'Warfarin INR drops after starting:', 'Carbamazepine', ['Fluconazole', 'Amiodarone', 'Metronidazole'], 'CYP inducer.'),
  Q(49, 'Physiology', 'Which is higher in an 80-year-old than a 20-year-old?', 'Pulse pressure', ['Arterial compliance', 'Maximal heart rate', 'Cardiac output'], 'Stiffer aorta.'),
  Q(50, 'Behavioral Science', 'A 2-year-old slaps kids who take her toys; otherwise normal. Diagnosis?', 'Normal behavior', ['Autism', 'Conduct disorder', 'ODD'], 'Parallel play at this age.'),
  Q(51, 'Psychiatry', 'A doctor wants to slap a teen who reminds him of his son. Concept?', 'Countertransference', ['Transference', 'Projection', 'Displacement'], 'Doctor\'s feelings toward the patient.'),
  Q(52, 'Psychiatry', 'Out-of-body experiences after a past assault. Diagnosis?', 'Depersonalization/derealization disorder', ['PTSD only', 'Schizophrenia', 'Conversion'], 'Intact reality testing.'),
  Q(53, 'Psychiatry', 'Many unexplained symptoms with normal workups and excessive worry. Diagnosis?', 'Somatic symptom disorder', ['Illness anxiety', 'Factitious', 'Conversion'], 'Distress about symptoms.'),
  Q(54, 'Psychiatry', 'Electrolyte disturbance in bulimia?', 'Hypokalemia', ['Hyperkalemia', 'Hypernatremia', 'Hypercalcemia'], 'With metabolic alkalosis.'),
  Q(55, 'Neurology', 'Dilated lateral and third ventricles. Embryologic origin of the blockage?', 'Mesencephalon (cerebral aqueduct)', ['Diencephalon', 'Metencephalon', 'Telencephalon'], 'Aqueductal stenosis.'),
  Q(56, 'Neurology', 'Dominant MCA stroke on angiography. Finding?', 'Aphasia', ['Leg weakness', 'Ataxia', 'Visual loss only'], 'Also face and arm weakness.'),
  Q(57, 'Neurology', 'Aortic surgery injures the great radicular artery. Syndrome?', 'Anterior spinal cord syndrome', ['Brown-Séquard', 'Central cord', 'Dorsal column loss'], 'Artery of Adamkiewicz.'),
  Q(58, 'Anatomy', 'Ophthalmoplegia with V1 sensory loss. Foramen?', 'Superior orbital fissure', ['Foramen rotundum', 'Foramen ovale', 'Optic canal'], 'CN III, IV, V1 and VI.'),
  Q(59, 'Neurology', 'Noise-induced right sensorineural hearing loss. Rinne and Weber?', 'Air > bone on the right; Weber to the left', ['Bone > air on the right; Weber right', 'Air > bone; Weber midline', 'Bone > air; Weber left'], 'Sensorineural loss lateralizes away.'),
  Q(60, 'Pathology', 'Red eyelid margins with morning crusting. Diagnosis?', 'Blepharitis', ['Conjunctivitis', 'Scleritis', 'Episcleritis'], 'Eyelid inflammation.'),
  Q(61, 'Pharmacology', 'SSRI user given a migraine drug develops hyperreflexia and agitation. Drug?', 'Sumatriptan', ['Propranolol', 'Ibuprofen', 'Metoclopramide'], 'Serotonin syndrome.'),
  Q(62, 'Pharmacology', 'Drug for delirium tremens with a long half-life?', 'Diazepam', ['Alprazolam', 'Triazolam', 'Haloperidol'], 'Long-acting benzodiazepines smooth withdrawal.'),
  Q(63, 'Anatomy', 'Right adrenalectomy risks injury to:', 'IVC', ['Inferior mesenteric artery', 'Abdominal aorta', 'Phrenic nerve'], 'Right adrenal vein drains directly into the IVC.'),
  Q(64, 'Pharmacology', 'Cough suppressant with least constipation?', 'Dextromethorphan', ['Codeine', 'Oxycodone', 'Diphenhydramine'], 'Minimal opioid effects on gut.'),
  Q(65, 'Pharmacology', '5-HT4 partial agonist for constipation-predominant IBS?', 'Tegaserod', ['Alosetron', 'Ondansetron', 'Loperamide'], 'Alosetron is a 5-HT3 antagonist.'),
  Q(66, 'Genetics', 'Connexin 26 mutations cause deafness by disrupting recycling of:', 'Potassium in the cochlea', ['Sodium', 'Calcium', 'Chloride'], 'Gap junctions.'),
  Q(67, 'Endocrinology', 'Perimenopausal hot flashes. FSH?', 'High', ['Low', 'Normal', 'Absent'], 'Ovarian failure.'),
  Q(68, 'Neurology', 'Unilateral hydrocephalus. Obstruction?', 'Foramen of Monro', ['Cerebral aqueduct', 'Foramen of Magendie', 'Arachnoid granulations'], 'One lateral ventricle dilates.'),
  Q(69, 'Pharmacology', 'Candida endocarditis in a drug user. Treatment?', 'Amphotericin B (or echinocandin)', ['Fluconazole alone', 'Nystatin', 'Terbinafine'], 'Often needs surgery.'),
  Q(70, 'Anatomy', 'Congenital diaphragmatic hernia results from failure of the:', 'Pleuroperitoneal membrane', ['Septum transversum', 'Esophageal mesentery', 'Body wall'], 'Usually left posterolateral (Bochdalek).'),
  Q(71, 'Anatomy', 'Lesser curvature gastric ulcer bleeds from:', 'Left gastric artery', ['Gastroduodenal', 'Short gastric', 'Splenic'], 'Posterior duodenal ulcers erode the GDA.'),
  Q(72, 'Pathology', 'Earliest sign of salicylate toxicity in a child?', 'Tachypnea', ['Bradycardia', 'Hypothermia', 'Constipation'], 'Respiratory center stimulation.'),
  Q(73, 'Hematology', 'Basophilia with low leukocyte alkaline phosphatase. Diagnosis?', 'CML', ['Leukemoid reaction', 'Polycythemia vera', 'AML'], 'BCR-ABL.'),
  Q(74, 'Pharmacology', 'Long-term treatment of ankylosing spondylitis not controlled by NSAIDs?', 'TNF inhibitor (infliximab)', ['Methotrexate', 'Prednisone', 'Hydroxychloroquine'], 'Prevents progression.'),
];
