/**
 * Past Step 1 · Recall set 63 (2nd quarter 2014): questions rebuilt from one
 * student's ("Bipolar Bear", Aleppo) recall notes on a Step 1 sitting in the
 * second quarter of 2014, written mostly in Arabic with English answer
 * choices, from a large recall compilation.
 *
 * Each recall was rebuilt into a short question: the correct answer plus
 * three wrong choices. Recalls with no clear answer, ones that need a figure
 * the notes do not have, and repeats were left out; the answers follow
 * standard Step 1 teaching. Where the student's own pick was wrong or
 * unsure, the standard answer is used and the explanation says so.
 *
 * Q(n, subject, stem, answer, [wrong choices], why): n = the recall's number
 * in the notes. Choices are shuffled when played. Only append: a question's
 * position is part of its rating id.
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

export const RECALL_SET_63 = [
  { ...Q(1, 'Immunology', 'In the flow cytometry plot shown (FOXP3 on the x-axis, CD25 on the y-axis), which cells are in the upper right quadrant?', 'Regulatory T cells', ['NK cells', 'Naive B cells', 'Cytotoxic T cells'], 'Tregs are CD4+ CD25+ FOXP3+.'), img: IMG + 'x63-1.jpg', imgAlt: 'Flow cytometry plot of CD25 against FOXP3' },
  Q(2, 'Immunology', 'A defect in the genes needed to make MHC class II molecules (HLA-DR, -DQ) lowers which cells in the blood?', 'CD4+ T cells', ['CD8+ T cells', 'B cells', 'NK cells'], 'Bare lymphocyte syndrome: without MHC II, CD4+ cells are not positively selected in the thymus.'),
  Q(3, 'Immunology', 'An infant has recurrent infections; IgG, IgA and IgE are very low and IgM is high. B cells cannot class switch although the T-cell CD40 ligand is normal. Which receptor on the B cells is defective?', 'CD40', ['CD40 ligand|the stem says the T-cell ligand is normal', 'Toll-like receptor 4', 'CD28'], 'Class switching needs CD40L on T cells to bind CD40 on B cells.'),
  Q(4, 'Anatomy', 'A woman has a posterior dislocation of the shoulder. Which muscle lies directly posterior to the glenohumeral joint and is most likely injured?', 'Teres minor', ['Coracobrachialis', 'Pectoralis minor', 'Latissimus dorsi'], 'Teres minor and infraspinatus (rotator cuff) lie behind the joint. The student hesitated between teres minor and latissimus dorsi.'),
  Q(6, 'Psychiatry', 'An older man has 4 months of forgetfulness that began after his wife died 6 months ago. Best next step?', 'Assess him for major depressive disorder', ['Start treatment for Alzheimer dementia', 'Order a brain MRI', 'Reassure him that this is normal grief'], 'Depression in the elderly can mimic dementia (pseudodementia) and is treatable.'),
  Q(7, 'Behavioral Science', 'A study is enlarged from 100 to 10,000 participants. How do the standard deviation and the standard error of the mean change?', 'SD unchanged, SEM decreases', ['Both decrease', 'SD decreases, SEM unchanged', 'Both unchanged'], 'SD describes the spread of the data; SEM = SD / sqrt(n) falls with larger n.'),
  Q(9, 'Pathology', 'A 5-year-old girl gets second-degree burns in a bathtub and develops edema. Which plasma component mediates the increased vascular permeability?', 'Bradykinin', ['IL-1', 'Nitric oxide', 'Prostacyclin'], 'Bradykinin (kinin system) increases permeability and causes pain.'),
  { ...Q(11, 'Biochemistry', 'Mice homozygous for a mutant gene have faster glucose clearance on a glucose tolerance test (shown), lower hepatic glucose output and more liver glycogen. The gene most likely increases synthesis of which enzyme?', 'Glucokinase', ['Glucose-6-phosphatase', 'Phosphoglucomutase', 'Glucose-6-phosphate dehydrogenase'], 'More hepatic glucokinase traps glucose as glucose-6-phosphate for glycogen and lowers glucose output.'), img: IMG + 'x63-11.jpg', imgAlt: 'Glucose tolerance curves for wild-type and mutant mice' },
  Q(12, 'Anatomy', 'During prostatectomy, nerves on the posterolateral prostate are cut. What results?', 'Erectile dysfunction', ['Fecal incontinence', 'Urinary retention', 'Loss of scrotal sensation'], 'The cavernous nerves (pelvic parasympathetics) run posterolateral to the prostate.'),
  Q(13, 'Endocrinology', 'An 11-month-old has hypoglycemia with high insulin and normal C-peptide. Cause?', 'Exogenous insulin administration', ['Sulfonylurea ingestion|it raises C-peptide too', 'Insulinoma', 'Activating KATP channel mutation'], 'Injected insulin has no C-peptide; consider abuse (factitious disorder imposed on another).'),
  Q(14, 'Pharmacology', 'A man treated for refractory depression has a severe headache and very high blood pressure after taking something that boosted the effect of his antidepressant. Which drug is he taking?', 'MAO inhibitor', ['SSRI', 'Bupropion', 'Mirtazapine'], 'Tyramine plus MAO inhibitors causes hypertensive crisis.'),
  Q(15, 'Pharmacology', 'Mechanism of metoclopramide?', 'D2 receptor antagonist', ['H1 antagonist', 'H2 antagonist', '5-HT3 antagonist'], 'It is a prokinetic and antiemetic.'),
  Q(16, 'Pharmacology', 'The best drug for an acute migraine attack acts on which receptors?', 'Serotonin 5-HT1B/1D receptors', ['Dopamine D2', 'Histamine H1', 'Muscarinic M3'], 'Triptans are 5-HT1B/1D agonists.'),
  Q(17, 'Pathology', 'A study links an enterotoxigenic Bacteroides fragilis toxin (a metalloprotease) to colon cancer. What would colon biopsies of carriers show?', 'Chronic inflammation', ['Abscesses', 'Granulomas', 'Squamous metaplasia'], 'Chronic inflammation promotes colorectal cancer.'),
  Q(19, 'Pathology', 'At appendectomy, the serosa of the appendix and neighboring structures is covered with granulation tissue. What will this lead to?', 'Fibrous adhesions', ['Fistulas', 'Abscess', 'Malignancy'], 'Granulation tissue matures into scar.'),
  Q(20, 'Physiology', 'Exercise raises blood pressure in one group; in a group given phentolamine it does not. Which G protein subunit mediates the vasoconstriction?', 'Gq', ['Gs', 'Gi', 'Gt'], 'Alpha-1 receptors (blocked by phentolamine) signal via Gq.'),
  Q(21, 'Microbiology', 'After splenectomy a patient has fever and intraerythrocytic ring forms, but tests for Plasmodium are negative. Organism?', 'Babesia microti', ['Plasmodium vivax', 'Bartonella', 'Ehrlichia'], 'Babesiosis is severe in asplenic patients.'),
  Q(22, 'Immunology', 'A child with Aspergillus infections has an abnormal dihydrorhodamine test. What can his phagocytes not make?', 'Superoxide anions', ['Myeloperoxidase', 'Lysozyme', 'Defensins'], 'CGD: NADPH oxidase deficiency.'),
  Q(23, 'Pharmacology', 'A pregnant 16-year-old has pyelonephritis. Best empiric treatment?', 'Ceftriaxone', ['Ciprofloxacin|fluoroquinolones are avoided in pregnancy', 'TMP-SMX|it is avoided in pregnancy', 'Vancomycin'], 'Ceftriaxone is safe and covers E. coli. The student chose ampicillin, but resistance is common.'),
  Q(24, 'Pharmacology', 'Which drug used in chronic kidney disease can raise blood pressure?', 'Erythropoietin', ['Ergocalciferol', 'Sevelamer', 'Calcitriol'], 'EPO increases hematocrit and vascular tone.'),
  Q(26, 'Microbiology', 'A farm worker who helped deliver lambs has endocarditis with negative routine cultures. Organism?', 'Coxiella burnetii', ['Brucella', 'Bartonella henselae', 'Pasteurella multocida'], 'Q fever is spread by aerosols from birth products.'),
  Q(27, 'Biochemistry', 'Which dietary fat most raises LDL and lowers HDL, and should be avoided?', 'Trans-unsaturated fat', ['Omega-3 fats', 'Cis-monounsaturated fat', 'Omega-6 fats'], 'Trans fats are the most atherogenic.'),
  Q(28, 'Pharmacology', 'Candida becomes resistant to fluconazole. Mechanism?', 'Decreased binding of fluconazole to lanosterol demethylase', ['Decreased cytosine permease|that is flucytosine resistance', 'Increased ergosterol binding', 'Beta-1,3-glucan synthase mutation'], 'ERG11 changes reduce azole binding.'),
  Q(29, 'Pharmacology', 'What should a patient avoid while taking ciprofloxacin?', 'Calcium carbonate antacids', ['Omeprazole', 'Acetaminophen', 'Grapefruit juice'], 'Divalent cations chelate fluoroquinolones.'),
  Q(31, 'Psychiatry', 'A woman with bulimia abuses laxatives. Expected lab finding?', 'Hypokalemia', ['Hyperkalemia', 'Hypernatremia', 'Hypercalcemia'], 'GI losses lower potassium.'),
  Q(33, 'Behavioral Science', 'Recruiting study participants from many different places most improves which of the following?', 'External validity', ['Type II error', 'Internal validity', 'Precision'], 'Generalizability improves with diverse samples.'),
  Q(34, 'Physiology', 'A GTP analog resistant to hydrolysis is given with epinephrine to cells with beta-2 receptors. The effect resembles which toxin?', 'Cholera toxin', ['Botulinum toxin', 'Tetanus toxin', 'Diphtheria toxin'], 'Cholera toxin keeps Gs active, raising cAMP.'),
  Q(35, 'Physiology', 'What generates the slow waves of the gastrointestinal tract?', 'Interstitial cells of Cajal', ['Myenteric neurons', 'Enterochromaffin cells', 'Smooth muscle stretch receptors'], 'They are the GI pacemaker cells.'),
  Q(36, 'Biochemistry', 'Best method to study global gene expression in a cell?', 'Microarray', ['Southern blot', 'Western blot', 'Single-gene PCR'], 'Microarrays (or RNA-seq) measure thousands of transcripts.'),
  Q(38, 'Pathology', 'In hepatic encephalopathy, how does the brain handle excess ammonia?', 'Increased glutamine synthesis by astrocytes', ['Urea synthesis by neurons', 'Decreased glutamate in neurons', 'Increased GABA degradation'], 'Astrocytes convert ammonia to glutamine; this causes swelling.'),
  Q(39, 'Microbiology', 'Which gram-positive coccus most commonly causes mastitis?', 'Staphylococcus aureus', ['Staphylococcus epidermidis', 'Staphylococcus saprophyticus', 'Streptococcus pyogenes'], 'S. aureus.'),
  Q(41, 'Physiology', 'A child overdoses on aspirin; pH is 7.50. Expected HCO3- and K+?', 'Both decreased', ['Both increased', 'HCO3- increased, K+ decreased', 'HCO3- decreased, K+ increased'], 'Respiratory alkalosis with metabolic compensation; salicylates also cause K+ loss.'),
  Q(42, 'Pathology', 'A leg in a cast for months develops calf atrophy. What process increases in the muscle?', 'Ubiquitin-proteasome protein degradation', ['Anaerobic glycolysis', 'Apoptosis', 'Hypertrophy'], 'Disuse atrophy upregulates ubiquitin ligases.'),
  Q(43, 'Pathology', 'A child with raised intracranial pressure vomits on waking and develops breathing problems. Which herniation compresses the respiratory centers?', 'Tonsillar herniation', ['Subfalcine herniation', 'Uncal herniation', 'Central (transtentorial) herniation'], 'Cerebellar tonsils compress the medulla.'),
  Q(44, 'Biochemistry', 'An infant has cleft lip and palate, microcephaly and absent corpus callosum. Which signaling pathway is most likely impaired?', 'Sonic hedgehog', ['Wnt', 'FGF', 'BMP'], 'SHH defects cause holoprosencephaly.'),
  Q(46, 'Anatomy', 'During splenectomy, a ligature on the splenic artery would affect which branch?', 'Short gastric arteries', ['Gastroduodenal artery', 'Common hepatic artery', 'Superior pancreaticoduodenal artery'], 'Short gastrics arise from the splenic artery.'),
  Q(48, 'Pathology', 'A man has dementia, personality change and chorea; his father had the same. Expected finding?', 'Decreased GABAergic activity in the striatum', ['Increased cholinergic activity', 'Substantia nigra loss', 'Increased GABA'], 'Huntington disease: caudate atrophy.'),
  Q(49, 'Pathology', 'Six months after a stroke, which cells proliferate in the area?', 'Astrocytes', ['Neutrophils', 'Neurons', 'Oligodendrocytes'], 'Reactive gliosis forms a cystic scar.'),
  Q(50, 'Microbiology', 'Which influenza A enzyme releases progeny virions?', 'Neuraminidase', ['Hemagglutinin', 'RNA polymerase', 'M2 protein'], 'Oseltamivir blocks it.'),
  Q(51, 'Pathology', 'A man has itching after bathing, a ruddy face and high red cells and platelets. Defect?', 'JAK2 mutation', ['BCR-ABL', 'EPO-secreting tumor', 'Hypoxia'], 'Polycythemia vera.'),
  Q(53, 'Psychiatry', 'A woman treated for cancer volunteers in hospice care and finds it gratifying. Coping mechanism?', 'Altruism', ['Repression', 'Suppression', 'Acting out'], 'Helping others brings satisfaction.'),
  Q(54, 'Behavioral Science', 'A woman takes more alprazolam because it removes her anxiety. This is an example of what?', 'Negative reinforcement', ['Positive reinforcement', 'Punishment', 'Extinction'], 'Behavior increases because an aversive stimulus is removed.'),
  Q(56, 'Behavioral Science', 'An older disheveled woman with fever is brought by her brother; she lives with her son and daughter-in-law. Besides treating her, what should you do?', 'Contact adult protective services', ['Call the son to discuss abuse', 'Call the police immediately', 'Discharge her home'], 'Suspected elder abuse is reported to APS.'),
  Q(57, 'Behavioral Science', 'In a case-control study, cases over-report their past exposure. Effect on the odds ratio?', 'Overestimated', ['Underestimated', 'Unchanged', 'Becomes 1'], 'Recall bias inflates apparent association.'),
  Q(59, 'Pharmacology', 'A woman who drinks heavily takes acetaminophen and develops acute liver failure. What made it toxic?', 'Alcohol', ['St John\'s wort', 'Citalopram', 'Atorvastatin'], 'Chronic alcohol induces CYP2E1 and depletes glutathione.'),
  Q(60, 'Pharmacology', 'Which opioid should be avoided in kidney failure because a toxic metabolite accumulates?', 'Meperidine', ['Oxycodone', 'Hydrocodone', 'Fentanyl'], 'Normeperidine causes seizures.'),
  Q(61, 'Pharmacology', 'A woman treated with ceftriaxone for gonorrhea relapses; tests now show Chlamydia. Treatment?', 'Oral azithromycin', ['Repeat ceftriaxone', 'Penicillin G', 'Metronidazole'], 'Coinfection is common.'),
  Q(62, 'Immunology', 'A patient has recurrent Neisseria infections. Deficiency?', 'Terminal complement (C5-C9)', ['C1 esterase inhibitor', 'IgA', 'NADPH oxidase'], 'MAC deficiency.'),
  Q(63, 'Pathology', 'A 24-year-old has leg pain worse at night and relieved by aspirin. Diagnosis?', 'Osteoid osteoma', ['Osteosarcoma', 'Ewing sarcoma', 'Osteochondroma'], 'Prostaglandin-producing nidus.'),
  Q(64, 'Endocrinology', 'A patient has hyperglycemia, hypertension, hirsutism, obesity and striae. Problem?', 'Increased activity of the zona fasciculata', ['Zona glomerulosa', 'Adrenal medulla', 'Thyroid'], 'Cushing syndrome.'),
  { ...Q(65, 'Pathology', 'A child has the eye finding shown, a white pupillary reflex, from a retinal tumor. What is the molecular result?', 'Increased E2F transcription factor activity', ['Decreased cyclin D', 'Increased p53', 'Loss of telomerase'], 'Rb normally binds E2F; its loss frees E2F for G1-S transition.'), img: IMG + 'x63-65.jpg', imgAlt: 'Child with a white pupillary reflex in one eye' },
  Q(67, 'Pathology', 'Which finding supports acute lymphoblastic leukemia?', 'TdT-positive lymphoblasts', ['Auer rods', 'Smudge cells', 'Philadelphia chromosome in all cases'], 'TdT marks pre-B and pre-T lymphoblasts.'),
  Q(68, 'Pharmacology', 'A woman develops osteonecrosis of the jaw. Which drug?', 'Alendronate', ['Teriparatide', 'Raloxifene', 'Calcitonin'], 'Bisphosphonates.'),
  Q(80, 'Pharmacology', 'Mechanism of paclitaxel?', 'Stabilizes microtubules', ['Inhibits microtubule assembly', 'Inhibits topoisomerase II', 'Alkylates DNA'], 'Taxanes.'),
  Q(81, 'Pharmacology', 'A woman receiving anthracyclines should be monitored periodically for what?', 'Cardiac function', ['Thyroid function', 'Liver function', 'Hearing'], 'Doxorubicin causes cardiomyopathy.'),
  Q(82, 'Pharmacology', 'Before starting infliximab for rheumatoid arthritis, which test is needed?', 'PPD or interferon-gamma release assay', ['ANA', 'HLA-B27', 'Chest CT'], 'TNF blockade reactivates TB.'),
  { ...Q(83, 'Pathology', 'A smear shows spherocytes, as shown, and the direct Coombs test is positive. Diagnosis?', 'Autoimmune hemolytic anemia', ['Hereditary spherocytosis', 'Iron deficiency', 'Thalassemia'], 'Coombs positivity means antibody-mediated.'), img: IMG + 'x63-83.jpg', imgAlt: 'Blood smear with spherocytes' },
  Q(84, 'Pharmacology', 'A patient being treated for acne gets a bad sunburn after an hour outside. Which drug?', 'Doxycycline', ['Erythromycin', 'Clindamycin', 'Benzoyl peroxide'], 'Tetracyclines are photosensitizing.'),
  Q(85, 'Microbiology', 'After flea bites a traveler develops painful inguinal bubos; culture grows gram-negative rods. Organism?', 'Yersinia pestis', ['Bartonella', 'Pasteurella', 'Francisella'], 'Plague.'),
  Q(86, 'Pharmacology', 'After a tick bite a patient has a red rash with central clearing and is warned to avoid the sun. Drug?', 'Doxycycline', ['Ceftriaxone', 'Amoxicillin', 'Azithromycin'], 'Lyme disease.'),
  Q(87, 'Biochemistry', 'A lac operon mutation stops beta-galactosidase production even with lactose and transfers to another strain via a plasmid. Where is the mutation?', 'The repressor gene', ['Beta-galactosidase gene', 'CAP binding site', 'Operator'], 'A super-repressor acts in trans.'),
  Q(88, 'Anatomy', 'A patient understands speech but speaks and writes poorly. Where is the lesion?', 'Broca area (inferior frontal gyrus)', ['Wernicke area', 'Arcuate fasciculus', 'Angular gyrus'], 'Expressive aphasia.'),
  Q(73, 'Anatomy', 'A patient cannot protrude his mandible. Which muscle is affected?', 'Lateral pterygoid', ['Masseter', 'Temporalis', 'Buccinator'], 'It protrudes and opens the jaw.'),
  Q(74, 'Pathology', 'A patient with hilar adenopathy, dry mouth and parotid enlargement has a parotid biopsy. Expected finding?', 'Noncaseating granulomas', ['Interstitial lymphocytic infiltrate', 'Caseating granulomas', 'Acinar hyperplasia'], 'Sarcoidosis.'),
  Q(75, 'Biochemistry', 'A child lacks alpha-L-iduronidase. Problem?', 'Decreased degradation of glycosaminoglycans', ['Increased degradation', 'Increased synthesis', 'Decreased synthesis'], 'Hurler syndrome.'),
  Q(76, 'Biochemistry', 'Exercise intolerance, red urine and no rise in lactate. What accumulates in muscle?', 'Glycogen', ['Lactate', 'Lipid', 'Ammonia'], 'McArdle disease.'),
  Q(77, 'Pharmacology', 'A lipid-lowering drug causes facial warmth and tingling. Mechanism?', 'Inhibits hepatic VLDL synthesis', ['Inhibits HMG-CoA reductase', 'Activates PPAR-alpha', 'Inhibits cholesterol absorption'], 'Niacin flushing.'),
  Q(78, 'Pharmacology', 'After an acute gout attack resolves, which drug increases uric acid excretion?', 'Probenecid', ['Allopurinol', 'Rasburicase', 'Colchicine'], 'Uricosuric.'),
  Q(79, 'Biochemistry', 'A boy bites his fingers, has choreoathetosis and high uric acid. The missing enzyme works in which pathway?', 'Purine salvage', ['De novo purine synthesis', 'Pyrimidine salvage', 'Urea cycle'], 'HGPRT in Lesch-Nyhan.'),
  Q(90, 'Biochemistry', 'A girl with Rett syndrome is less affected than her mother. Explanation?', 'Skewed X inactivation', ['Gonadal mosaicism', 'Anticipation', 'Imprinting'], 'Random X inactivation varies.'),
  Q(91, 'Biochemistry', 'A boy has neurologic symptoms, anion-gap acidosis and burnt-sugar urine smell. Expected?', 'Increased leucine, isoleucine and valine', ['Decreased BCAAs', 'Increased phenylalanine', 'Increased homocysteine'], 'Maple syrup urine disease.'),
  Q(92, 'Microbiology', 'An organism has a cell membrane and wall but no outer membrane, envelope or nucleus. Which type?', 'Gram-positive bacterium', ['Gram-negative bacterium', 'Virus', 'Yeast'], 'Prokaryote without outer membrane.'),
  Q(94, 'Anatomy', 'After a car accident a man cannot abduct his fingers or plantar flex his foot. Which nerves?', 'Ulnar and tibial', ['Median and common peroneal', 'Radial and femoral', 'Ulnar and deep peroneal'], 'Interossei (ulnar) and calf muscles (tibial).'),
  Q(95, 'Microbiology', 'A hospital pneumonia outbreak is caused by an organism growing on charcoal yeast extract. Best prevention?', 'Heating the water supply', ['Hand washing', 'Isolating patients', 'Masks'], 'Legionella lives in water systems.'),
  Q(96, 'Pharmacology', 'Malabsorption with PAS-positive macrophages. Treatment?', 'Long-term antibiotics', ['Gluten-free diet', 'Steroids', 'Pancreatic enzymes'], 'Whipple disease.'),
  Q(97, 'Microbiology', 'Rheumatic fever follows infection with which Lancefield group?', 'Group A', ['Group B', 'Group D', 'Group C'], 'S. pyogenes.'),
  Q(100, 'Pathology', 'Endocarditis with Streptococcus gallolyticus (bovis). What should be investigated?', 'Colon cancer', ['Dental abscess', 'Urinary tract', 'IV drug use'], 'Colonoscopy.'),
  Q(101, 'Microbiology', 'Meningitis after kidney transplant; gram-positive rod with tumbling motility. Virulence factor?', 'Listeriolysin O', ['Protein A', 'Exotoxin A', 'IgA protease'], 'Listeria escapes the phagosome.'),
  Q(102, 'Physiology', 'A marathon runner collapses with flat neck veins and BP 90/60. Best step?', 'IV normal saline', ['Oral glucose', 'Oral fluids', 'Vasopressors'], 'Hypovolemia.'),
  Q(103, 'Microbiology', 'An infant has rhinorrhea and notched teeth. Organism?', 'Treponema pallidum', ['Rubella', 'CMV', 'Toxoplasma'], 'Congenital syphilis.'),
  Q(104, 'Pathology', 'A patient has hematuria and flank pain; imaging shows a renal cell carcinoma (clear cell type). Which hereditary syndrome is classically associated?', 'Von Hippel-Lindau disease', ['NF-1', 'Tuberous sclerosis', 'Osler-Weber-Rendu'], 'Clear cell RCC.'),
  { ...Q(114, 'Microbiology', 'A smear shows atypical lymphocytes, as shown. The virus binds which cells?', 'B lymphocytes', ['T lymphocytes', 'Monocytes', 'Neutrophils'], 'EBV binds CD21 on B cells.'), img: IMG + 'x63-114.jpg', imgAlt: 'Atypical lymphocytes' },
  Q(115, 'Microbiology', 'A pregnant woman with hepatitis has anti-HAV IgG+, IgM-, anti-HBs+, anti-HBc IgG+ and negative HCV RNA. Cause?', 'Hepatitis E virus', ['HAV', 'HBV', 'HCV'], 'HEV is severe in pregnancy.'),
  Q(117, 'Microbiology', 'A fungus grows as yeast in tissue and with conidia in culture. How is it acquired?', 'Inhaling conidia from the environment', ['Yeast from infected persons', 'Conidia from persons', 'Yeast from the environment'], 'Systemic mycoses are not contagious.'),
  Q(118, 'Pathology', 'A worker with an occupational lung exposure has chest symptoms and hilar lymphadenopathy, with noncaseating granulomas like sarcoidosis. Cause?', 'Berylliosis', ['Asbestosis', 'Silicosis', 'Coal workers pneumoconiosis'], 'It resembles sarcoidosis.'),
  Q(119, 'Biochemistry', 'A newborn has jaundice and hepatomegaly with a non-glucose reducing sugar in urine. Deficiency?', 'Galactose-1-phosphate uridyltransferase', ['Galactokinase', 'Aldolase B', 'Fructokinase'], 'Classic galactosemia.'),
  Q(120, 'Cardiology', 'A woman who recently delivered has dyspnea, crackles, low ejection fraction and dilated chambers. Diagnosis?', 'Peripartum cardiomyopathy', ['Hypertrophic cardiomyopathy', 'Restrictive cardiomyopathy', 'Constrictive pericarditis'], 'Dilated cardiomyopathy late pregnancy.'),
  Q(121, 'Anatomy', 'After mitral valve replacement, sutures injure an artery in the left atrioventricular groove. Which?', 'Circumflex artery', ['LAD', 'RCA', 'Posterior descending artery'], 'It runs near the mitral annulus.'),
  Q(122, 'Pharmacology', 'An HIV patient with CD4 125 starts prophylaxis. Mechanism?', 'Inhibits dihydrofolate reductase', ['Inhibits cell wall synthesis', 'Inhibits 30S', 'Inhibits ergosterol synthesis'], 'TMP-SMX for PCP.'),
  Q(123, 'Microbiology', 'A man has olfactory hallucinations and seizures from temporal lobe encephalitis. Organism?', 'HSV-1', ['CMV', 'JC virus', 'Rabies'], 'HSV encephalitis.'),
  Q(124, 'Pharmacology', 'A patient with positive PPD starts isoniazid. What should be added?', 'Vitamin B6', ['Vitamin B12', 'Folate', 'Rifampin'], 'Prevents neuropathy.'),
  Q(125, 'Biochemistry', 'An alcoholic on corn diet has photosensitive rash and diarrhea. Deficiency?', 'Niacin', ['Thiamine', 'Riboflavin', 'Vitamin C'], 'Pellagra.'),
  Q(126, 'Pathology', 'A patient with Graves disease and vitiligo has MCV 105. Other expected antibodies?', 'Anti-intrinsic factor', ['Anti-dsDNA', 'ANCA', 'Anti-centromere'], 'Pernicious anemia.'),
  Q(127, 'Immunology', 'Which cytokine drives CRP production?', 'IL-6', ['IL-2', 'IL-4', 'IL-10'], 'Liver acute-phase response.'),
  Q(130, 'Pathology', 'A pleural effusion has malignant cells. Cause?', 'Tumor infiltration of the pleura', ['Heart failure', 'Hypoalbuminemia', 'Cirrhosis'], 'Exudate.'),
  Q(131, 'Pathology', 'Hyaline membranes in ARDS after sepsis result from what?', 'Increased capillary permeability', ['Increased hydrostatic pressure', 'Decreased oncotic pressure', 'Decreased hydrostatic pressure'], 'Endothelial damage.'),
  Q(132, 'Pathology', 'An older woman has anemia, bone pain and lytic lesions. Expected?', 'Hypercalcemia', ['Hypocalcemia', 'Hypokalemia', 'Hypophosphatemia'], 'Multiple myeloma.'),
  Q(133, 'Pathology', 'A cirrhotic has prolonged PT and PTT. Cause?', 'Decreased clotting factor synthesis', ['Increased tPA', 'Antibodies', 'Platelet dysfunction'], 'Liver failure.'),
  Q(134, 'Microbiology', 'After shigellosis, E. coli becomes resistant to multiple antibiotics. Mechanism?', 'Conjugative R plasmid', ['Point mutation', 'Transduction', 'Transformation'], 'Shared plasmids.'),
  Q(135, 'Pathology', 'A tumor suppressor on 3p causes hemangioblastomas when mutated. Normal function?', 'Inhibits hypoxia-inducible factor', ['Inhibits Ras', 'Regulates p53', 'Inhibits E2F'], 'VHL.'),
  Q(136, 'Pharmacology', 'A man with BPH improved on prazosin. Which drug would worsen his symptoms?', 'Pseudoephedrine', ['Labetalol', 'Propranolol', 'Clonidine'], 'Alpha agonist.'),
  Q(137, 'Pathology', 'An MRI shows a spinal tumor with many psammoma bodies. Diagnosis?', 'Meningioma', ['Ependymoma', 'Glioblastoma', 'Schwannoma'], 'Psammoma bodies.'),
  { ...Q(129, 'Pharmacology', 'The cardiac action potential shown has a slower upstroke and longer repolarization after a drug. Which drug?', 'Procainamide', ['Lidocaine', 'Sotalol', 'Amiodarone'], 'Class IA.'), img: IMG + 'x63-129.jpg', imgAlt: 'Ventricular action potential before and after a drug' },
  Q(138, 'Pharmacology', 'A patient has bradycardia; you want to raise heart rate quickly. Drug?', 'Atropine', ['Epinephrine', 'Adenosine', 'Metoprolol'], 'Muscarinic blocker.'),
  Q(139, 'Cardiology', 'A newborn with transposition develops cyanosis early. Why?', 'Intact interventricular septum', ['PDA', 'ASD', 'Coarctation'], 'Without mixing.'),
  Q(141, 'Microbiology', 'Chest pain worse lying back and distant heart sounds. Most common organism?', 'Coxsackie B', ['Coxsackie A', 'Influenza', 'S. aureus'], 'Viral pericarditis.'),
  Q(142, 'Pathology', 'Which finding is most consistent with major burns?', 'Third spacing of fluid', ['Hyperthermia', 'Polycythemia', 'Hypokalemia'], 'Capillary leak.'),
  Q(143, 'Pathology', 'Gottron papules and heliotrope rash. Best test?', 'Creatine kinase', ['Anti-dsDNA', 'ANCA', 'Anti-centromere'], 'Dermatomyositis.'),
  Q(144, 'Pathology', 'Recurrent DVT in a man and his brother. Defect?', 'Decreased inactivation of factor V', ['Protein C deficiency', 'Antithrombin deficiency', 'Prothrombin mutation'], 'Factor V Leiden.'),
  Q(145, 'Physiology', 'A balloon raises right atrial pressure. Effect on ANP and sodium excretion?', 'Both increase', ['Both decrease', 'ANP up, sodium down', 'ANP down, sodium up'], 'ANP natriuresis.'),
  Q(147, 'Endocrinology', 'Most common cause of congenital hypothyroidism?', 'Thyroid dysgenesis', ['Maternal antibodies', 'Iodine excess', 'TSH deficiency'], 'Common cause.'),
  Q(148, 'Psychiatry', 'A girl with BMI 16 and fine hair. FSH and estrogen?', 'Both decreased', ['Both increased', 'FSH up, estrogen down', 'FSH down, estrogen up'], 'Anorexia.'),
  Q(149, 'Physiology', 'Which hormone raises duodenal pH?', 'Secretin', ['CCK', 'Gastrin', 'VIP'], 'Pancreatic bicarbonate.'),
  Q(150, 'Behavioral Science', 'A 3-year-old stacks 10 cubes, is toilet trained but has 30 words. Delayed?', 'Language', ['Gross motor', 'Fine motor', 'Social'], 'Normal is ~250 words.'),
  Q(151, 'Behavioral Science', 'A 3-year-old girl insists on standing to urinate. Best response?', 'Reassure that it is normal', ['Call protective services', 'Refer to psychiatry', 'Order hormones'], 'Gender play is normal.'),
  Q(154, 'Physiology', 'Expected change in elderly?', 'Decreased creatinine clearance', ['Increased GFR', 'Increased lean mass', 'Decreased body fat'], 'Renal aging.'),
  Q(155, 'Pathology', 'Refractory diarrhea improves with octreotide. What was increased?', 'VIP', ['Gastrin', 'Serotonin', 'Insulin'], 'VIPoma.'),
  Q(156, 'Biochemistry', 'Cholesterol 850 and father died young of MI. Deficiency?', 'LDL receptor', ['ApoC-II', 'ApoE', 'LPL'], 'FH.'),
  Q(157, 'Biochemistry', 'Low niacin may be caused by deficiency of which vitamin?', 'Vitamin B6', ['Vitamin B1', 'Vitamin B12', 'Folate'], 'B6 for tryptophan to niacin.'),
  Q(158, 'Anatomy', 'The inferior parathyroid glands share origin with the thymus. Origin?', 'Third pharyngeal pouch', ['Fourth', 'Second', 'First'], 'Pouch 3.'),
  Q(159, 'Pathology', 'An alcoholic with cirrhosis has MCV above 110. Mechanism?', 'Impaired DNA synthesis', ['Iron deficiency', 'Hemolysis', 'Bleeding'], 'Folate deficiency.'),
  Q(160, 'Pathology', 'Celiac disease increases risk for what?', 'Osteoporosis', ['Cholelithiasis', 'Colon cancer', 'Gastric cancer'], 'Malabsorption.'),
  Q(161, 'Pharmacology', 'Older woman with osteoporotic fractures. Drug?', 'Teriparatide', ['Calcitonin', 'Estrogen', 'Calcium alone'], 'Anabolic.'),
  Q(162, 'Anatomy', 'Weakness at the base of thumb from distal median nerve injury. Root?', 'T1', ['C5', 'C6', 'C7'], 'Thenar muscles.'),
  Q(163, 'Immunology', 'A skin window coverslip after hours. Predominant cell?', 'Neutrophils', ['Monocytes', 'NK cells', 'Lymphocytes'], 'First responders.'),
  Q(164, 'Anatomy', 'After CABG, loss of sensation over the medial leg. Nerve?', 'Saphenous nerve', ['Tibial', 'Common peroneal', 'Sural'], 'Vein harvest.'),
  Q(166, 'Anatomy', 'Fall on outstretched hand with snuffbox pain. Bone?', 'Scaphoid', ['Lunate', 'Hamate', 'Trapezium'], 'Most common carpal fracture.'),
];
