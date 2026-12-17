/**
 * Past Step 1 · Recall set 100: a numbered list of about 180 recalls with the student's answers and remembered options (from 4.pdf, pages 423-439). Where the student was wrong or unsure, the standard answer is used.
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

export const RECALL_SET_100 = [
  Q(1, 'Behavioral Science', 'An immigrant boy has round red marks on his back; his mother speaks little English. Next step?', 'Use an interpreter to ask about cupping or other traditional practices', ['Culture the lesions for fungi', 'Report to child protective services', 'Blood culture'], 'Cupping and coining leave round marks that mimic abuse.'),
  Q(2, 'Psychiatry', 'A woman with unstable relationships describes friends as either wonderful or terrible. Defense?', 'Splitting', ['Projection', 'Reaction formation', 'Displacement'], 'Splitting is typical of borderline personality disorder.'),
  Q(3, 'Behavioral Science', 'A teen stays up late gaming and sleeps through mornings. Cause?', 'Poor sleep habits', ['Narcolepsy', 'Circadian rhythm disorder', 'Depression'], 'Voluntary late nights explain the sleepiness.'),
  Q(4, 'Behavioral Science', 'The family now agrees to the father\'s DNR after seeing his suffering. Next step?', 'Remove the tube and provide comfort care', ['Obtain a court order', 'Get written consent from each child', 'Continue until ethics review'], 'The surrogates\' decision follows the patient\'s best interests.'),
  Q(5, 'Behavioral Science', 'A relative risk confidence interval includes 1. Interpretation?', 'Not statistically significant', ['Significant increase', 'Significant decrease', 'Confounded'], 'RR or OR intervals including 1 do not reject the null.'),
  Q(6, 'Behavioral Science', 'An ROC curve for a test giving random results is:', 'The diagonal line (AUC 0.5)', ['A curve hugging the top left', 'A horizontal line', 'A curve below the diagonal'], 'A useless test is no better than chance.'),
  Q(7, 'Anatomy', 'After thyroidectomy, a patient cannot raise vocal pitch. Which muscle?', 'Cricothyroid (external laryngeal nerve)', ['Posterior cricoarytenoid', 'Lateral cricoarytenoid', 'Thyroarytenoid'], 'The external branch of the superior laryngeal nerve runs with the superior thyroid artery.'),
  Q(8, 'Anatomy', 'A shunt to lower portal pressure connects:', 'Portal vein to IVC', ['Portal vein to hepatic artery', 'Splenic vein to splenic artery', 'SMV to IMA'], 'Portocaval shunts send portal blood into the systemic circulation.'),
  Q(9, 'Anatomy', 'Erectile dysfunction after prostatectomy. Which nerves?', 'Cavernous nerves (pelvic splanchnic fibers from the inferior hypogastric plexus)', ['Pudendal nerve', 'Genitofemoral nerve', 'Lumbar splanchnics'], 'Parasympathetic fibers run posterolateral to the prostate.'),
  Q(10, 'Neurology', 'Double vision when going downstairs. Nerve?', 'Trochlear (CN IV)', ['Oculomotor', 'Abducens', 'Optic'], 'Superior oblique depresses the adducted eye.'),
  Q(11, 'Anatomy', 'Where does fertilization usually occur?', 'Ampulla of the uterine tube', ['Isthmus', 'Infundibulum', 'Uterine cavity'], 'Ectopic pregnancies are also most common in the ampulla.'),
  Q(12, 'Pathology', 'A 20-year-old has a mobile, well-defined breast mass. Diagnosis?', 'Fibroadenoma', ['Fibrocystic change', 'Ductal carcinoma', 'Phyllodes tumor'], 'The commonest benign breast tumor in young women.'),
  Q(13, 'Cardiology', 'ECG with diffuse ST elevation and PR depression after a viral illness. Diagnosis?', 'Acute pericarditis', ['Anterior MI', 'Hyperkalemia', 'Brugada syndrome'], 'Pain improves sitting forward.'),
  Q(14, 'Microbiology', 'A child with meningitis and lymphocytes in CSF in summer. Virus?', 'Coxsackie B (enterovirus)', ['HSV-1', 'Mumps', 'Measles'], 'Enteroviruses cause most viral meningitis.'),
  Q(15, 'Microbiology', 'Non-scrapable white plaques on the side of the tongue in HIV. Virus?', 'EBV (oral hairy leukoplakia)', ['Candida', 'HPV', 'HSV'], 'Candida scrapes off; hairy leukoplakia does not.'),
  Q(16, 'Microbiology', 'Purple skin lesions in AIDS. Virus family?', 'Herpesviridae (HHV-8)', ['Papillomaviridae', 'Polyomaviridae', 'Retroviridae'], 'Kaposi sarcoma herpesvirus.'),
  Q(17, 'Microbiology', 'With CD4 under 50, which infection is especially linked to AIDS?', 'Bacillary angiomatosis (Bartonella)', ['Streptococcal pharyngitis', 'Influenza', 'Gonorrhea'], 'Vascular papules in advanced AIDS.'),
  Q(18, 'Microbiology', 'Right-sided endocarditis in an injection drug user. Empiric drug?', 'Vancomycin', ['Piperacillin', 'Cefepime alone', 'Penicillin G'], 'Staph aureus (often MRSA) is likely.'),
  Q(19, 'Pharmacology', 'An older man ruptures his Achilles tendon after starting an antibiotic. Which?', 'Ciprofloxacin', ['Amoxicillin', 'Doxycycline', 'Azithromycin'], 'Fluoroquinolones cause tendinopathy, especially with steroids.'),
  Q(20, 'Microbiology', 'An infant with sepsis, meningitis and a petechial rash. Organism?', 'Neisseria meningitidis', ['Group B strep', 'Listeria', 'E. coli'], 'Petechial or purpuric rash suggests meningococcemia.'),
  Q(21, 'Biochemistry', 'Exercise intolerance with cramps and myoglobinuria. Enzyme?', 'Muscle glycogen phosphorylase (McArdle)', ['Glucose-6-phosphatase', 'Acid maltase', 'Debranching enzyme'], 'No lactate rise with exercise.'),
  Q(22, 'Biochemistry', 'Hypoketotic hypoglycemia with fasting. What to test?', 'Acylcarnitine profile (fatty acid oxidation)', ['Urine organic acids for MSUD', 'Ammonia only', 'Glycogen in muscle'], 'MCAD and carnitine defects prevent ketone production.'),
  Q(23, 'Biochemistry', 'Scurvy after months of poor diet. Defective enzyme?', 'Prolyl and lysyl hydroxylase', ['Lysyl oxidase', 'Collagen peptidase', 'Glycosyltransferase'], 'Vitamin C is needed to hydroxylate procollagen.'),
  Q(24, 'Biochemistry', 'A baby with galactosemia. Urine finding?', 'Reducing substance (galactose)', ['Ketones only', 'Glucose', 'Fructose'], 'Galactose is a reducing sugar not detected by glucose oxidase strips.'),
  Q(25, 'Biochemistry', 'Maple syrup urine disease involves metabolism of:', 'Branched-chain amino acids (leucine, isoleucine, valine)', ['Phenylalanine', 'Methionine', 'Tyrosine'], 'Branched-chain α-ketoacid dehydrogenase is deficient.'),
  Q(26, 'Immunology', 'An infant has recurrent respiratory infections. Which antibody is dimeric in secretions?', 'IgA', ['IgM', 'IgG', 'IgE'], 'Secretory IgA has a J chain and secretory component.'),
  Q(27, 'Endocrinology', 'What causes the anion gap in DKA?', 'Ketoacids (β-hydroxybutyrate and acetoacetate)', ['Lactate', 'Chloride', 'Phosphate'], 'Unmeasured ketoanions raise the gap.'),
  Q(28, 'Pharmacology', 'tPA works by increasing:', 'Plasmin activity', ['Thrombin', 'Antithrombin', 'Factor Xa'], 'tPA converts plasminogen to plasmin.'),
  Q(29, 'Hematology', 'G6PD deficiency causes hemolysis due to:', 'Reduced neutralization of reactive oxygen species', ['Membrane cytoskeleton defects', 'Complement activation', 'Abnormal hemoglobin'], 'Less NADPH means less reduced glutathione.'),
  Q(30, 'Microbiology', 'Which vaccine is contraindicated in pregnancy?', 'Varicella (live)', ['Influenza (inactivated)', 'Tdap', 'Hepatitis B'], 'Live vaccines (MMR, varicella) are avoided.'),
  Q(31, 'Microbiology', 'Cellulitis after a cat bite. Organism?', 'Pasteurella multocida', ['Bartonella', 'Staph aureus', 'Eikenella'], 'Treat with amoxicillin-clavulanate.'),
  Q(32, 'Pharmacology', 'Spasticity in multiple sclerosis. Drug?', 'Baclofen', ['Dantrolene first', 'Succinylcholine', 'Botulinum only'], 'Baclofen is a GABA-B agonist in the spinal cord.'),
  Q(33, 'Pathology', 'Confusion, decreased vision and very high blood pressure. Diagnosis?', 'Hypertensive emergency', ['Migraine', 'Stroke', 'Glaucoma'], 'Lower blood pressure carefully with IV agents.'),
  Q(34, 'Anatomy', 'Esophageal surgery risks injury to:', 'Vagus nerves', ['Phrenic nerves', 'Sympathetic trunk', 'Hypoglossal nerve'], 'The vagal trunks run on the esophagus.'),
  Q(35, 'Anatomy', 'A displaced distal radius fracture compresses:', 'Median nerve', ['Ulnar nerve', 'Radial nerve', 'Musculocutaneous'], 'Acute carpal tunnel syndrome can follow.'),
  Q(36, 'Anatomy', 'After a long leg cast, the dorsum of the foot is numb except near the big toe web. Nerve?', 'Superficial fibular (peroneal) nerve', ['Deep fibular nerve', 'Tibial nerve', 'Saphenous nerve'], 'The deep fibular supplies the first web space.'),
  Q(37, 'Pathology', 'A boy has a diaphyseal bone tumor positive for CD99. Genetics?', 't(11;22) EWS-FLI1 (Ewing sarcoma)', ['t(X;18)', 'RB1 loss', 'MYC amplification'], 'Small round blue cells with onion-skin periosteal reaction.'),
  Q(38, 'Pathology', 'Gallstones after gastric banding. Why?', 'Rapid weight loss', ['High-fat diet', 'Hemolysis', 'Ileal resection'], 'Mobilized cholesterol supersaturates bile.'),
  Q(39, 'Endocrinology', 'Belly fat increases with age because of a decline in:', 'Growth hormone', ['Insulin', 'T4', 'Cortisol'], 'GH falls with aging, reducing lipolysis.'),
  Q(40, 'Anatomy', 'A limb bud is separated from the body early; bone and tendon form but no muscle. Why?', 'Myoblasts from somites cannot migrate in', ['Neural crest failure', 'Lateral plate mesoderm missing', 'AER removal'], 'Limb muscle comes from somitic myotomes; bones from lateral plate mesoderm.'),
  Q(41, 'Neurology', 'A child with untreated strabismus is at long-term risk of:', 'Amblyopia', ['Blindness in both eyes', 'Deafness', 'Glaucoma'], 'The brain suppresses the deviating eye.'),
  Q(42, 'Anatomy', 'A lateral neck mass anterior to sternocleidomastoid. Embryologic defect?', 'Persistent cervical sinus (second branchial cleft cyst)', ['Thyroglossal duct', 'Third pouch', 'Cystic hygroma'], 'Branchial cleft cysts are lateral and do not move with swallowing.'),
  Q(43, 'Neurology', 'Connexin 32 mutations (X-linked Charcot-Marie-Tooth) affect:', 'Gap junctions in Schwann cells', ['Tight junctions', 'Desmosomes', 'Adherens junctions'], 'Connexins form gap junction channels.'),
  Q(44, 'Hematology', 'Polycythemia in a heavy smoker. Which hemoglobin is raised?', 'Carboxyhemoglobin (HbA bound to CO)', ['HbF', 'HbA2', 'HbS'], 'CO lowers O2 delivery, stimulating EPO.'),
  Q(45, 'Pathology', 'A newborn with bilious vomiting and a double bubble sign. Diagnosis?', 'Duodenal atresia', ['Pyloric stenosis', 'Esophageal atresia', 'Hirschsprung disease'], 'Common in Down syndrome; caused by failed recanalization.'),
  Q(46, 'Pathology', 'Bilateral cleft lip and palate in a baby whose grandmother had a cleft lip. Type of defect?', 'Malformation', ['Deformation', 'Disruption', 'Sequence'], 'Malformations are intrinsic errors of development, often multifactorial.'),
  Q(47, 'Pharmacology', 'Ethanol elimination follows:', 'Zero-order kinetics', ['First-order kinetics', 'Flow-limited kinetics', 'Two-compartment kinetics'], 'A constant amount is removed per hour once alcohol dehydrogenase saturates.'),
  Q(48, 'Anatomy', 'Order of intestinal wall layers from lumen outward?', 'Mucosa, submucosa, muscularis externa, serosa', ['Submucosa, mucosa, serosa, muscularis', 'Mucosa, muscularis, submucosa, serosa', 'Serosa, muscularis, submucosa, mucosa'], 'Meissner plexus is in the submucosa; Auerbach in the muscularis.'),
  Q(49, 'Pathology', 'Red spots on the lips with recurrent nosebleeds. Risk?', 'GI bleeding from telangiectasias', ['Colon cancer', 'Hamartomatous polyps', 'Pheochromocytoma'], 'Hereditary hemorrhagic telangiectasia.'),
  Q(50, 'Neurology', 'Night terrors occur in which sleep stage?', 'Slow-wave (N3, delta) sleep', ['REM sleep', 'N1', 'N2'], 'Sleepwalking and enuresis also occur in N3.'),
  Q(51, 'Pathology', 'Multiple brown, stuck-on lesions on an older man\'s back. Diagnosis?', 'Seborrheic keratosis', ['Actinic keratosis', 'Melanoma', 'Lentigo maligna'], 'Benign proliferation of basal keratinocytes with horn cysts.'),
  Q(52, 'Pathology', 'A superficial skin abrasion heals by:', 'Proliferation and migration of basal keratinocytes', ['Fibroblast scar formation', 'Dermal regeneration', 'Melanocyte proliferation'], 'Epidermal stem cells in the basal layer re-epithelialize.'),
  Q(53, 'Pathology', 'Additional finding in osteoarthritis?', 'Osteophytes and focal cartilage loss', ['Pannus', 'Tophi', 'Periarticular erosions'], 'Bouchard and Heberden nodes are osteophytes.'),
  Q(54, 'Pathology', 'Scalp tenderness when combing hair and jaw pain in an older woman. Diagnosis?', 'Giant cell (temporal) arteritis', ['Fibromyalgia', 'Migraine', 'Trigeminal neuralgia'], 'Give steroids promptly to prevent blindness.'),
  Q(55, 'Endocrinology', 'Primary hyperparathyroidism with bone pain and cysts. Bone lesion?', 'Osteitis fibrosa cystica', ['Osteopetrosis', 'Osteomalacia', 'Paget disease'], 'Brown tumors from increased osteoclast activity.'),
  Q(56, 'Pharmacology', 'Which drug prolongs the action potential yet rarely causes torsades?', 'Amiodarone', ['Sotalol', 'Dofetilide', 'Quinidine'], 'Amiodarone blocks multiple channels, limiting torsades risk.'),
  Q(57, 'Cardiology', 'A stroke from a paradoxical embolus. Likely defect?', 'Patent foramen ovale', ['VSD', 'PDA', 'Coarctation'], 'Venous clots cross to the left atrium when right pressure rises.'),
  Q(58, 'Cardiology', 'Which defect results from failed neural crest migration?', 'Conotruncal defects (e.g., tetralogy, persistent truncus)', ['Ostium primum ASD', 'Secundum ASD', 'Muscular VSD'], 'Neural crest forms the aorticopulmonary septum.'),
  Q(59, 'Biochemistry', 'Myopathy with ragged red fibers and high lactate. Inheritance?', 'Mitochondrial (maternal)', ['Autosomal dominant', 'X-linked recessive', 'Autosomal recessive'], 'MERRF and MELAS.'),
  Q(60, 'Pharmacology', 'Rifampin works by:', 'Inhibiting bacterial DNA-dependent RNA polymerase', ['Inhibiting mycolic acid synthesis', 'Inhibiting DNA gyrase', 'Binding 30S'], 'It blocks mRNA synthesis and turns body fluids orange.'),
  Q(61, 'Microbiology', 'Predominant cells in a sporotrichosis lesion on the hand?', 'Macrophages (granulomatous inflammation)', ['Neutrophils only', 'Eosinophils', 'Plasma cells'], 'Sporothrix causes pyogranulomatous lymphocutaneous lesions.'),
  Q(62, 'Pathology', 'Oliguria after furosemide and other drugs with muddy brown casts. Mechanism?', 'Tubular obstruction from necrotic cells (ATN)', ['Glomerular immune complexes', 'Interstitial eosinophils', 'Papillary necrosis'], 'Sloughed tubular cells form casts.'),
  Q(63, 'Pharmacology', 'Anticoagulant for heparin-induced thrombocytopenia?', 'Argatroban', ['Warfarin first', 'Enoxaparin', 'Platelet transfusion'], 'A direct thrombin inhibitor avoids heparin cross-reactivity.'),
  Q(64, 'Hematology', 'A 75-year-old with macrocytic anemia and thrombocytopenia who eats well and does not drink. Likely?', 'Myelodysplastic syndrome', ['Folate deficiency', 'Alcoholism', 'Iron deficiency'], 'MDS causes cytopenias in older adults.'),
  Q(65, 'Psychiatry', 'After a terminal diagnosis, a woman becomes afraid to sleep alone. Defense?', 'Regression', ['Denial', 'Displacement', 'Sublimation'], 'Returning to childlike behavior under stress.'),
  Q(66, 'Microbiology', 'The atypical lymphocytes in infectious mononucleosis are:', 'CD8+ T cells', ['Infected B cells', 'NK cells', 'Monocytes'], 'Reactive cytotoxic T cells respond to EBV-infected B cells.'),
  Q(67, 'Pharmacology', 'Creatinine rises after starting enalapril. Most likely explanation?', 'Expected effect from efferent arteriole dilation', ['Acute interstitial nephritis', 'Glomerulonephritis', 'Rhabdomyolysis'], 'Up to 30% rise is acceptable; larger rises suggest renal artery stenosis.'),
  Q(68, 'Pathology', 'A child falls on his abdomen from a swing and becomes hypotensive. Likely injury?', 'Splenic rupture', ['Liver laceration only', 'Duodenal hematoma', 'Kidney contusion'], 'The spleen is the most commonly injured abdominal organ in blunt trauma.'),
  Q(69, 'Microbiology', 'A teen has one lesion that becomes many hypopigmented scaly patches. Next step?', 'KOH scraping', ['Biopsy', 'Wood lamp only', 'Steroids'], 'Tinea versicolor shows spaghetti-and-meatballs yeast and hyphae.'),
  Q(70, 'Pathology', 'Bronze skin and heart failure; autopsy shows iron in the heart. Inheritance?', 'Autosomal recessive (HFE)', ['Autosomal dominant', 'X-linked', 'Mitochondrial'], 'Hereditary hemochromatosis (C282Y).'),
  Q(71, 'Pharmacology', 'Cranberry or grapefruit juice raises drug levels by:', 'Inhibiting CYP3A4', ['Inducing CYP3A4', 'Inhibiting P-glycoprotein only', 'Raising albumin'], 'Grapefruit is the classic CYP3A4 inhibitor.'),
  Q(72, 'Pharmacology', 'Effect of epinephrine on blood vessels before and after an α-blocker?', 'Vasoconstriction (Gq, IP3) before; vasodilation (β2, Gs, cAMP) after', ['Vasodilation both times', 'No change', 'Vasoconstriction both times'], 'Epinephrine reversal unmasks β2 effects.'),
  Q(73, 'Pathology', 'Diabetic foot ulcer mainly results from:', 'Peripheral neuropathy', ['Arterial insufficiency only', 'Venous stasis', 'Vasculitis'], 'Loss of protective sensation leads to unnoticed trauma.'),
  Q(74, 'Cardiology', 'Hypertrophic cardiomyopathy is caused by mutation of:', 'β-myosin heavy chain (sarcomere proteins)', ['Dystrophin', 'Titin only', 'Fibrillin'], 'Autosomal dominant sarcomere mutations.'),
  Q(75, 'Microbiology', 'A child touched a sleeping bat; no bite is seen. Next step?', 'Rabies immunoglobulin and vaccine', ['Nothing', 'Observe for symptoms', 'Test the child for rabies'], 'Bat bites can be unnoticed; give postexposure prophylaxis.'),
  Q(76, 'Pathology', 'Predominant cells in acute appendicitis?', 'Neutrophils', ['Lymphocytes', 'Macrophages', 'Eosinophils'], 'Acute inflammation infiltrates the muscularis.'),
  Q(77, 'Biochemistry', 'A ketogenic diet inhibits which pathway?', 'Glycolysis (and lipogenesis)', ['Ketogenesis', 'Fatty acid oxidation', 'Gluconeogenesis'], 'Low insulin and carbohydrate shift metabolism to fat oxidation.'),
  Q(78, 'Endocrinology', 'Final height in untreated precocious puberty?', 'Tall as a child, short as an adult', ['Always tall', 'Always short', 'Unaffected'], 'Early estrogen closes growth plates early.'),
  Q(79, 'Neurology', 'A girl loses milestones with hand-wringing. Diagnosis?', 'Rett syndrome', ['Autism', 'Fragile X', 'Angelman syndrome'], 'MECP2 mutation, X-linked dominant.'),
  Q(80, 'Physiology', 'Main mechanism of heat loss in a hot desert?', 'Evaporation of sweat', ['Radiation', 'Conduction', 'Convection'], 'When air is hotter than skin, only evaporation removes heat.'),
  Q(81, 'Pathology', 'First event after a skin cut?', 'Vasoconstriction', ['Platelet plug', 'Fibrin formation', 'Neutrophil influx'], 'Reflex vasoconstriction precedes primary hemostasis.'),
  Q(82, 'Pharmacology', 'CMV retinitis in HIV. Treatment?', 'Ganciclovir (or valganciclovir)', ['Acyclovir', 'Oseltamivir', 'Amphotericin B'], 'Foscarnet if resistant.'),
  Q(83, 'Pathology', 'Intrinsic apoptosis releases which mitochondrial protein?', 'Cytochrome c', ['Caspase-8', 'Fas ligand', 'Perforin'], 'Cytochrome c activates caspase-9 in the apoptosome.'),
  Q(84, 'Pathology', 'A pancreatitis patient has a fluid collection on CT weeks later. Diagnosis?', 'Pseudocyst', ['Abscess', 'Adenocarcinoma', 'True cyst'], 'Lined by granulation tissue, not epithelium.'),
];
