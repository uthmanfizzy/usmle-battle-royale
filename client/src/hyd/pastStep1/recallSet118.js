/**
 * Past Step 1 · Recall set 118: Study notes from 4.pdf pages 109-118: flashcards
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

export const RECALL_SET_118 = [
  Q(1, 'Pharmacology', 'Which drug increases 6-mercaptopurine toxicity?', 'Allopurinol', ['Probenecid', 'Colchicine', 'Indomethacin'], 'Xanthine oxidase metabolizes 6-MP.'),
  Q(2, 'Pharmacology', 'Which drug protects against doxorubicin cardiotoxicity?', 'Dexrazoxane', ['Mesna', 'Leucovorin', 'Amifostine'], 'Iron chelator.'),
  Q(3, 'Pharmacology', 'Which drug prevents vasospasm after subarachnoid hemorrhage?', 'Nimodipine', ['Nifedipine', 'Verapamil', 'Labetalol'], 'Calcium channel blocker.'),
  Q(4, 'Pharmacology', 'Tetracyclines should not be taken with which?', 'Milk, antacids or iron', ['Grapefruit juice', 'Alcohol', 'Caffeine'], 'Divalent cations chelate the drug.'),
  Q(5, 'Pharmacology', 'Which drug treats malignant hyperthermia by blocking ryanodine receptors?', 'Dantrolene', ['Baclofen', 'Succinylcholine', 'Tizanidine'], 'Prevents calcium release from the SR.'),
  Q(6, 'Pharmacology', 'Which drug rescues normal cells from methotrexate toxicity?', 'Leucovorin', ['Folic acid', 'Mesna', 'Vitamin B12'], 'Folinic acid bypasses DHFR.'),
  Q(7, 'Pharmacology', 'Sumatriptan relieves migraine by what?', '5-HT1B/1D agonism causing vasoconstriction and less substance P release', ['5-HT3 antagonism', 'Dopamine blockade', 'COX inhibition'], 'Contraindicated in coronary disease.'),
  Q(8, 'Pharmacology', 'Which drug treats lithium-induced nephrogenic DI while continuing lithium?', 'Amiloride', ['Desmopressin', 'Furosemide', 'Demeclocycline'], 'Blocks lithium entry through ENaC.'),
  Q(9, 'Pharmacology', 'Which drug treats spasticity in multiple sclerosis by acting on GABA-B receptors?', 'Baclofen', ['Diazepam', 'Dantrolene', 'Tizanidine'], 'Acts in the spinal cord.'),
  Q(10, 'Pharmacology', 'Which drug treats postoperative urinary retention?', 'Bethanechol', ['Oxybutynin', 'Tamsulosin', 'Atropine'], 'Muscarinic agonist.'),
  Q(11, 'Pharmacology', 'Why are penicillins synergistic with aminoglycosides against enterococci?', 'Cell wall damage lets the aminoglycoside enter', ['Penicillin inhibits aminoglycoside-modifying enzymes', 'They share a ribosomal target', 'Penicillin increases renal excretion'], 'Synergy in endocarditis.'),
  Q(12, 'Pharmacology', 'Why are β-blockers avoided in acute cocaine toxicity?', 'Unopposed α-adrenergic vasoconstriction', ['They worsen hypoglycemia', 'They cause seizures', 'They prolong QT'], 'Use benzodiazepines.'),
  Q(13, 'Pharmacology', 'Which drug lowers LDL by blocking intestinal cholesterol absorption?', 'Ezetimibe', ['Cholestyramine', 'Niacin', 'Gemfibrozil'], 'Blocks NPC1L1.'),
  Q(14, 'Pharmacology', 'Which drug modestly prolongs survival in ALS?', 'Riluzole', ['Baclofen', 'Levodopa', 'Donepezil'], 'Reduces glutamate release.'),
  Q(15, 'Pharmacology', 'Which antifungals inhibit β-glucan synthesis?', 'Echinocandins', ['Azoles', 'Polyenes', 'Griseofulvin'], 'Caspofungin, micafungin.'),
  Q(16, 'Pharmacology', 'Which direct muscarinic agonist constricts the pupil and treats acute angle-closure glaucoma?', 'Pilocarpine', ['Atropine', 'Timolol', 'Latanoprost'], 'Opens the trabecular meshwork.'),
  Q(17, 'Pharmacology', 'Which drug treats depression and smoking cessation without sexual side effects?', 'Bupropion', ['Sertraline', 'Varenicline', 'Paroxetine'], 'NE/DA reuptake inhibitor.'),
  Q(18, 'Pharmacology', 'Which drug lowers VLDL by suppressing fatty acid release from adipose tissue?', 'Niacin', ['Ezetimibe', 'Statins', 'Orlistat'], 'Also raises HDL most.'),
  Q(19, 'Pharmacology', 'Which antiviral causes lethal hypermutation of RNA viruses?', 'Ribavirin', ['Acyclovir', 'Oseltamivir', 'Zidovudine'], 'Guanosine analogue.'),
  Q(20, 'Pharmacology', 'Which drug inhibits ribonucleotide reductase?', 'Hydroxyurea', ['Methotrexate', '5-FU', 'Cytarabine'], 'Also raises HbF in sickle cell disease.'),
  Q(21, 'Pharmacology', 'Which drug is used for CMV retinitis when ganciclovir fails?', 'Foscarnet', ['Acyclovir', 'Valacyclovir', 'Zidovudine'], 'Pyrophosphate analogue; nephrotoxic.'),
  Q(22, 'Pharmacology', 'Which drug class is contraindicated in hereditary angioedema?', 'ACE inhibitors', ['Antihistamines', 'Corticosteroids', 'Androgens'], 'They raise bradykinin.'),
  Q(23, 'Pharmacology', 'Disulfiram inhibits which enzyme?', 'Aldehyde dehydrogenase', ['Alcohol dehydrogenase', 'CYP2E1', 'Catalase'], 'Fomepizole inhibits alcohol dehydrogenase.'),
  Q(24, 'Pharmacology', 'Which opioid is a κ agonist and partial μ agonist with less respiratory depression?', 'Butorphanol', ['Morphine', 'Fentanyl', 'Methadone'], 'Can cause withdrawal in opioid users.'),
  Q(25, 'Pharmacology', 'Which SERM prevents osteoporosis and lowers breast cancer risk?', 'Raloxifene', ['Tamoxifen', 'Clomiphene', 'Anastrozole'], 'No endometrial stimulation; VTE risk.'),
  Q(26, 'Pharmacology', 'Which drug should not be combined with HIV protease inhibitors because it lowers their levels?', 'Rifampin', ['Isoniazid', 'Azithromycin', 'Fluconazole'], 'Strong CYP3A4 inducer.'),
  Q(27, 'Pharmacology', 'Which drug is a soluble TNF decoy receptor?', 'Etanercept', ['Infliximab', 'Adalimumab', 'Anakinra'], 'Fusion protein.'),
  Q(28, 'Pharmacology', 'Isoniazid inhibits synthesis of what?', 'Mycolic acids', ['Arabinogalactan', 'Peptidoglycan', 'RNA'], 'Activated by KatG.'),
  Q(29, 'Pharmacology', 'Which topical agent oxidizes bacterial proteins in acne?', 'Benzoyl peroxide', ['Tretinoin', 'Clindamycin', 'Isotretinoin'], 'Bactericidal against Cutibacterium acnes.'),
  Q(30, 'Pharmacology', 'Dactinomycin is used for which childhood tumors?', 'Wilms tumor, Ewing sarcoma and rhabdomyosarcoma', ['Neuroblastoma only', 'Retinoblastoma', 'ALL'], 'Intercalates DNA.'),
  Q(31, 'Pharmacology', 'Penicillin binds which bacterial enzymes?', 'Transpeptidases (penicillin-binding proteins)', ['DNA gyrase', 'RNA polymerase', 'Dihydropteroate synthase'], 'Mimics D-Ala-D-Ala.'),
  Q(32, 'Pharmacology', 'Which vasopressor raises blood pressure mainly by increasing vascular resistance?', 'Norepinephrine', ['Dobutamine', 'Isoproterenol', 'Low-dose dopamine'], 'α1 > β1.'),
  Q(33, 'Pharmacology', 'Which drug treats BRAF V600E melanoma?', 'Vemurafenib', ['Imatinib', 'Trastuzumab', 'Erlotinib'], 'BRAF kinase inhibitor.'),
  Q(34, 'Pharmacology', 'Mifepristone terminates pregnancy by what mechanism?', 'Progesterone receptor antagonism', ['Estrogen agonism', 'Prostaglandin agonism', 'Oxytocin agonism'], 'Often combined with misoprostol.'),
  Q(35, 'Pharmacology', 'Which drug lowers portal pressure to prevent variceal bleeding?', 'Propranolol (nonselective β-blocker)', ['Metoprolol', 'Nitroglycerin', 'Furosemide'], 'Reduces splanchnic flow.'),
  Q(36, 'Pharmacology', 'Trastuzumab treats which cancers?', 'HER2-positive breast and gastric cancer', ['EGFR-mutant lung cancer', 'CD20 lymphoma', 'BRAF melanoma'], 'Cardiotoxicity risk.'),
  Q(37, 'Pharmacology', 'Rho(D) immune globulin is given to prevent what?', 'Hemolytic disease of the newborn', ['ABO incompatibility', 'Neonatal jaundice from G6PD', 'Preterm labor'], 'Given at 28 weeks and after delivery.'),
  Q(38, 'Pharmacology', 'Tacrolimus binds which protein?', 'FKBP-12', ['Cyclophilin', 'mTOR directly', 'IL-2 receptor'], 'Inhibits calcineurin.'),
  Q(39, 'Pharmacology', 'Which CMV drug commonly causes neutropenia?', 'Ganciclovir', ['Foscarnet', 'Cidofovir', 'Acyclovir'], 'Bone marrow suppression.'),
  Q(40, 'Pharmacology', 'Bisphosphonates can cause which rare complication?', 'Osteonecrosis of the jaw', ['Osteosarcoma', 'Hypercalcemia', 'Avascular necrosis of the hip'], 'Also pill esophagitis.'),
  Q(41, 'Pharmacology', 'Which drug blocks gp41-mediated HIV fusion?', 'Enfuvirtide', ['Maraviroc', 'Raltegravir', 'Ritonavir'], 'Binds HR1 of gp41.'),
  Q(42, 'Pharmacology', 'NNRTIs differ from NRTIs in what way?', 'They do not need intracellular phosphorylation', ['They are nucleoside analogues', 'They act on integrase', 'They block protease'], 'Nevirapine, efavirenz.'),
  Q(43, 'Pharmacology', 'Which drugs prolong the PR interval?', 'β-blockers and non-dihydropyridine calcium channel blockers', ['Class IA drugs', 'Loop diuretics', 'Nitrates'], 'They slow AV conduction.'),
  Q(44, 'Pharmacology', 'Which drug treats anaerobic lung abscess (above the diaphragm)?', 'Clindamycin', ['Metronidazole', 'Gentamicin', 'Aztreonam'], 'Metronidazole for below the diaphragm.'),
  Q(45, 'Pharmacology', 'Which drugs treat nocturnal enuresis?', 'Desmopressin and imipramine', ['Oxybutynin and bethanechol', 'Diazepam', 'Furosemide'], 'Desmopressin is first line.'),
  Q(46, 'Physiology', 'High estrogen in pregnancy causes which thyroid test change?', 'Raised total T4 with normal free T4', ['Low total T4', 'High free T4 and low TSH', 'High TSH'], 'TBG rises.'),
  Q(47, 'Pharmacology', 'Which drug regimen treats Hodgkin lymphoma?', 'ABVD (doxorubicin, bleomycin, vinblastine, dacarbazine)', ['CHOP', 'BEP', 'FOLFOX'], 'Pulmonary fibrosis from bleomycin.'),
  Q(48, 'Pharmacology', 'Which drug lowers uric acid in chronic gout by increasing renal excretion?', 'Probenecid', ['Allopurinol', 'Colchicine', 'Pegloticase'], 'Uricosuric.'),
  Q(49, 'Pharmacology', 'Which glaucoma drug reduces aqueous humor production by inhibiting carbonic anhydrase?', 'Acetazolamide', ['Latanoprost', 'Pilocarpine', 'Atropine'], 'Timolol and brimonidine also reduce production.'),
  Q(50, 'Pharmacology', 'Which acute treatment shifts potassium into cells?', 'IV insulin with dextrose', ['IV calcium gluconate', 'Kayexalate', 'Furosemide'], 'Calcium only stabilizes the membrane.'),
  Q(51, 'Pharmacology', 'Which drugs used in stress testing dilate coronary vessels?', 'Adenosine and dipyridamole', ['Dobutamine', 'Atropine', 'Nitroglycerin only'], 'Coronary steal.'),
  Q(52, 'Pharmacology', 'Which drug causes a disulfiram-like reaction?', 'Metronidazole', ['Amoxicillin', 'Ciprofloxacin', 'Doxycycline'], 'Also some cephalosporins and procarbazine.'),
  Q(53, 'Physiology', 'TNF-α induces insulin resistance by what?', 'Serine phosphorylation of insulin receptor substrate', ['Blocking insulin secretion', 'Increasing insulin degradation', 'Downregulating GLUT2'], 'Links obesity and diabetes.'),
  Q(54, 'Physiology', 'Which electrolyte disturbance shortens the QT interval?', 'Hypercalcemia', ['Hypocalcemia', 'Hypokalemia', 'Hypomagnesemia'], 'Hypocalcemia prolongs QT.'),
  Q(55, 'Physiology', 'Hypercalcemia causes polyuria by what mechanism?', 'Nephrogenic diabetes insipidus', ['Osmotic diuresis', 'Central DI', 'SIADH'], 'Reduced aquaporin expression.'),
  Q(56, 'Physiology', 'Which ion accumulates in the cytosol as a hallmark of irreversible cell injury?', 'Calcium', ['Potassium', 'Magnesium', 'Chloride'], 'Activates destructive enzymes.'),
  Q(57, 'Embryology', 'The ductus arteriosus derives from which aortic arch?', '6th arch', ['3rd arch', '4th arch', '1st arch'], 'Also the pulmonary arteries.'),
  Q(58, 'Physiology', 'Kallikrein converts kininogen into what?', 'Bradykinin', ['Angiotensin II', 'Histamine', 'Plasmin'], 'ACE degrades bradykinin.'),
  Q(59, 'Physiology', 'Which enzyme deficiencies virilize an XX fetus?', '21-hydroxylase or 11β-hydroxylase', ['17α-hydroxylase', '5α-reductase', 'Aromatase in the fetus only'], '11β-hydroxylase deficiency also causes hypertension.'),
  Q(60, 'Physiology', 'GLP-1 and GIP are which type of hormones?', 'Incretins', ['Counterregulatory hormones', 'Neuropeptides', 'Adipokines'], 'Oral glucose gives more insulin than IV glucose.'),
  Q(61, 'Biochemistry', 'Which enzyme deficiency causes porphyria cutanea tarda?', 'Uroporphyrinogen decarboxylase', ['Porphobilinogen deaminase', 'Ferrochelatase', 'ALA synthase'], 'Blistering photosensitivity; tea-colored urine.'),
  Q(62, 'Immunology', 'Adenosine deaminase deficiency causes SCID by accumulation of what?', 'dATP toxic to lymphocytes', ['Uric acid', 'Orotic acid', 'Homocysteine'], 'dATP inhibits ribonucleotide reductase.'),
  Q(63, 'Biochemistry', 'Which prokaryotic polymerase removes RNA primers with 5′→3′ exonuclease activity?', 'DNA polymerase I', ['DNA polymerase III', 'Primase', 'Ligase'], 'Pol III synthesizes most DNA.'),
  Q(64, 'Immunology', 'Myeloperoxidase produces which bactericidal compound?', 'Hypochlorous acid (bleach)', ['Superoxide', 'Hydrogen peroxide', 'Nitric oxide'], 'Uses H2O2 and chloride.'),
  Q(65, 'Pharmacology', 'Which antiepileptic is used for status epilepticus prophylaxis and causes gingival hyperplasia?', 'Phenytoin', ['Valproate', 'Ethosuximide', 'Lamotrigine'], 'Sodium channel blocker; zero-order kinetics.'),
  Q(66, 'Pharmacology', 'A biphasic plasma concentration curve reflects what?', 'Rapid distribution followed by slower elimination', ['Zero-order elimination', 'Enterohepatic recirculation', 'Saturation of absorption'], 'Two-compartment model.'),
  Q(67, 'Biochemistry', 'Which enzyme makes RNA primers for DNA replication?', 'Primase', ['Helicase', 'Topoisomerase', 'Telomerase'], 'DNA polymerase needs a 3′-OH.'),
  Q(68, 'Pharmacology', 'Valproate raises GABA by inhibiting which enzyme?', 'GABA transaminase', ['Glutamate decarboxylase', 'Monoamine oxidase', 'Acetylcholinesterase'], 'Also blocks sodium and T-type channels.'),
  Q(69, 'Biochemistry', 'Which RNA polymerase works in the nucleolus making rRNA?', 'RNA polymerase I', ['RNA polymerase II', 'RNA polymerase III', 'Mitochondrial RNA polymerase'], 'Pol II makes mRNA.'),
  Q(70, 'Pharmacology', 'Local anesthetics block which fibers first?', 'Small-diameter fibers', ['Large-diameter fibers', 'Motor fibers first', 'All equally'], 'Pain fibers before motor fibers.'),
  Q(71, 'Behavioral Science', 'A new treatment prolongs survival without curing. What happens to prevalence and incidence?', 'Prevalence rises; incidence is unchanged', ['Both rise', 'Both fall', 'Incidence rises; prevalence unchanged'], 'Longer disease duration.'),
  Q(72, 'Anatomy', 'Which ligament contains the ovarian vessels?', 'Suspensory ligament of the ovary', ['Round ligament', 'Cardinal ligament', 'Ovarian ligament'], 'Ligated in oophorectomy.'),
  Q(73, 'Pharmacology', 'Which drug properties keep it in plasma (low Vd)?', 'Large size, high protein binding and high charge', ['Small size and lipophilicity', 'Low protein binding', 'Neutral charge'], 'Vd about 3-5 L.'),
  Q(74, 'Microbiology', 'Which fungus causes thin-walled lung cavities with hemoptysis in the Southwest US?', 'Coccidioides immitis', ['Histoplasma', 'Blastomyces', 'Cryptococcus'], 'Arthroconidia inhaled from soil.'),
  Q(75, 'Immunology', 'Wiskott-Aldrich syndrome mutations impair what?', 'Actin cytoskeleton reorganization in T cells and platelets', ['NADPH oxidase', 'Integrins', 'V(D)J recombination'], 'WAS gene, X-linked.'),
  Q(76, 'Anatomy', 'Which ligament passes through the inguinal canal to the labia majora?', 'Round ligament of the uterus', ['Broad ligament', 'Ovarian ligament', 'Uterosacral ligament'], 'Gubernaculum remnant.'),
  Q(77, 'Immunology', 'Which genes start V(D)J recombination?', 'RAG1 and RAG2', ['AIRE', 'FOXP3', 'BTK'], 'Defects cause SCID.'),
  Q(78, 'Physiology', 'Which glands become malodorous through bacterial action and open into hair follicles?', 'Apocrine glands', ['Eccrine glands', 'Sebaceous glands', 'Holocrine glands'], 'Axilla and groin.'),
  Q(79, 'Physiology', 'The murmur of tricuspid regurgitation changes how with inspiration?', 'Increases', ['Decreases', 'Disappears', 'No change'], 'More venous return to the right heart.'),
  Q(80, 'Physiology', 'As renal perfusion pressure falls, filtration fraction does what?', 'Increases', ['Decreases', 'Stays constant', 'Falls to zero'], 'Efferent constriction by angiotensin II.'),
  Q(81, 'Physiology', 'Alkalosis affects ionized calcium how?', 'Decreases it as albumin binds more calcium', ['Increases it', 'No change', 'Raises total calcium'], 'Can cause tetany in hyperventilation.'),
  Q(82, 'Physiology', 'During moderate exercise, arterial PaO2 and PaCO2 do what?', 'Stay normal', ['PaO2 falls, PaCO2 rises', 'Both fall', 'Both rise'], 'Ventilation matches metabolism.'),
  Q(83, 'Physiology', 'During Valsalva, intrathoracic and intra-abdominal pressures do what?', 'Both increase', ['Both decrease', 'Thoracic falls, abdominal rises', 'No change'], 'Reduces venous return.'),
  Q(84, 'Physiology', 'A step-up in oxygen saturation in the pulmonary artery suggests what?', 'Patent ductus arteriosus', ['Tetralogy of Fallot', 'Transposition', 'Coarctation'], 'Left-to-right shunting into the PA.'),
  Q(85, 'Physiology', 'With insulin resistance, hepatic gluconeogenesis does what?', 'Increases', ['Decreases', 'Unchanged', 'Stops'], 'Contributes to fasting hyperglycemia.'),
  Q(86, 'Physiology', 'In hypertrophic cardiomyopathy, Valsalva and squatting have what effects on the murmur?', 'Valsalva increases it; squatting decreases it', ['Both increase it', 'Both decrease it', 'Valsalva decreases it; squatting increases it'], 'Less preload worsens the obstruction.'),
  Q(87, 'Hematology', 'Which hematologic abnormality is common in lupus?', 'Thrombocytopenia', ['Polycythemia', 'Thrombocytosis', 'Eosinophilia'], 'Also hemolytic anemia and leukopenia.'),
  Q(88, 'Pathology', 'In myasthenia gravis, antibodies cause what at the end plate?', 'Fewer functional acetylcholine receptors', ['Decreased ACh release', 'Increased acetylcholinesterase', 'Calcium channel blockade'], 'Receptor internalization and complement damage.'),
  Q(89, 'Pharmacology', 'Nitroglycerin causes which hemodynamic changes?', 'Lower preload and stroke volume with reflex tachycardia', ['Higher preload', 'Higher afterload', 'Bradycardia'], 'Mainly venodilation.'),
  Q(90, 'Pathology', 'Pernicious anemia shows which pattern?', 'Low intrinsic factor and acid with high gastrin', ['High acid and low gastrin', 'Normal gastrin', 'High intrinsic factor'], 'Atrophic body gastritis.'),
  Q(91, 'Physiology', 'Which pineal hormone inhibits LH and FSH?', 'Melatonin', ['Serotonin', 'Prolactin', 'Oxytocin'], 'Involved in seasonal and circadian rhythms.'),
  Q(92, 'Physiology', 'Which hormone promotes cardiac fibrosis and remodeling?', 'Aldosterone', ['ANP', 'Insulin', 'Glucagon'], 'Spironolactone improves survival in heart failure.'),
  Q(93, 'Physiology', 'Which hormones are diabetogenic?', 'Growth hormone and cortisol', ['Insulin and amylin', 'GLP-1 and GIP', 'Somatostatin'], 'They increase insulin resistance.'),
  Q(94, 'Immunology', 'Naive mature B cells express which immunoglobulins?', 'IgM and IgD', ['IgG and IgA', 'IgE only', 'IgM only'], 'Class switching follows activation.'),
  Q(95, 'Physiology', 'Amenorrhea in anorexia nervosa is caused by what?', 'Reduced hypothalamic GnRH secretion', ['Ovarian failure', 'High prolactin', 'Pituitary tumor'], 'Hypogonadotropic hypogonadism.'),
];
