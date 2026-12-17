/**
 * Past Step 1 · Recall set 131: Study notes from 4.pdf pages 384-390: UWorld bullet notes part 2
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

export const RECALL_SET_131 = [
  Q(1, 'Biochemistry', 'Which molecules remove introns from pre-mRNA?', 'snRNPs (spliceosome)', ['tRNA', 'Ribosomes', 'RNA polymerase III'], 'Anti-Smith antibodies target snRNPs.'),
  Q(2, 'Behavioral Science', 'A competent patient does not want to know their diagnosis. What should the doctor do?', 'Respect the wish and ask whom to share information with', ['Tell them anyway', 'Tell only the family', 'Refer to ethics committee first'], 'Autonomy.'),
  Q(3, 'Pharmacology', 'Abciximab blocks what?', 'GpIIb/IIIa binding to fibrinogen', ['ADP receptor', 'COX-1', 'Thrombin'], 'Used in PCI.'),
  Q(4, 'Pharmacology', 'Which agent is used in a bronchoprovocation test for asthma?', 'Methacholine', ['Albuterol', 'Ipratropium', 'Histamine blocker'], 'Muscarinic agonist.'),
  Q(5, 'Pharmacology', 'Valproate in pregnancy raises the risk of what?', 'Neural tube defects', ['Ebstein anomaly', 'Cleft palate only', 'Limb defects only'], 'Give folate.'),
  Q(6, 'Pathology', 'First test in suspected giant cell arteritis?', 'ESR', ['Temporal artery ultrasound only', 'CT head', 'ANCA'], 'Start steroids promptly.'),
  Q(7, 'Neurology', 'The pathogenic prion protein differs from normal PrP by what?', 'β-pleated sheet conformation', ['α-helical conformation', 'Different amino acid sequence', 'Glycosylation only'], 'Protease resistant.'),
  Q(8, 'Hematology', 'Massive blood transfusion can cause which electrolyte problem?', 'Hypocalcemia from citrate', ['Hypercalcemia', 'Hypokalemia', 'Hypernatremia'], 'Citrate binds calcium.'),
  Q(9, 'Pharmacology', 'Which antiplatelet drugs block the P2Y12 ADP receptor?', 'Clopidogrel and ticlopidine', ['Aspirin', 'Abciximab', 'Dipyridamole'], 'Ticlopidine causes neutropenia.'),
  Q(10, 'Pharmacology', 'Cilostazol and dipyridamole work how?', 'Inhibit phosphodiesterase, raising cAMP', ['Block ADP receptor', 'Inhibit COX', 'Block GpIIb/IIIa'], 'Cilostazol treats claudication.'),
  Q(11, 'Physiology', 'Low estrogen causes bone loss by increasing what?', 'RANKL-driven osteoclast activity', ['Osteoprotegerin', 'Calcitonin', 'Osteoblast activity'], 'Postmenopausal osteoporosis.'),
  Q(12, 'Endocrinology', 'Hypoglycemia with high insulin and low C-peptide suggests what?', 'Exogenous insulin', ['Insulinoma', 'Sulfonylurea use', 'Adrenal insufficiency'], 'Insulinoma and sulfonylureas raise C-peptide.'),
  Q(13, 'Neurology', 'Worsening MS symptoms after a hot shower is called what?', 'Uhthoff phenomenon', ['Lhermitte sign', 'Charcot triad', 'Marcus Gunn pupil'], 'Heat slows conduction in demyelinated axons.'),
  Q(14, 'Microbiology', 'Uropathogenic E. coli adhere to the urothelium using what?', 'P fimbriae', ['K1 capsule', 'LT toxin', 'Flagella'], 'Pyelonephritis.'),
  Q(15, 'Anatomy', 'Brunner glands are found where and secrete what?', 'Duodenal submucosa; alkaline mucus', ['Jejunum; enzymes', 'Stomach; acid', 'Ileum; IgA'], 'Unique to duodenum.'),
  Q(16, 'Immunology', 'HLA-B27 is which MHC class?', 'Class I', ['Class II', 'Class III', 'Not an MHC gene'], 'Ankylosing spondylitis.'),
  Q(17, 'Pharmacology', 'Phenytoin works by blocking what?', 'Voltage-gated sodium channels', ['T-type calcium channels', 'GABA transaminase', 'NMDA receptors'], 'Zero-order kinetics.'),
  Q(18, 'Anatomy', 'Meckel diverticulum is a true diverticulum. What does that mean?', 'It contains all layers of the bowel wall', ['It has only mucosa', 'It lacks muscularis', 'It is acquired'], 'Zenker is false.'),
  Q(19, 'Pharmacology', 'Doxorubicin cardiotoxicity is caused by what?', 'Free radical damage', ['Calcium overload', 'Coronary vasospasm', 'Autoimmunity'], 'Dexrazoxane is an iron chelator that protects.'),
  Q(20, 'Pathology', 'Lactase deficiency shows what on intestinal biopsy?', 'Normal mucosa', ['Villous atrophy', 'Granulomas', 'Foamy macrophages'], 'Breath hydrogen test.'),
  Q(21, 'Pharmacology', 'Clomiphene induces ovulation in PCOS how?', 'Blocks hypothalamic estrogen receptors, raising GnRH and FSH', ['Directly stimulates follicles', 'Lowers androgen', 'Mimics LH'], 'SERM.'),
  Q(22, 'Microbiology', 'A fungus ball in an old TB cavity is caused by what?', 'Aspergillus (aspergilloma)', ['Mucor', 'Histoplasma', 'Cryptococcus'], 'Hemoptysis.'),
  Q(23, 'Pathology', 'A gastric lesion that does not penetrate the muscularis mucosae is called what?', 'Erosion', ['Ulcer', 'Fistula', 'Perforation'], 'Ulcers go deeper.'),
  Q(24, 'Microbiology', 'Candida forms germ tubes in serum at 37 °C. What does this identify?', 'Candida albicans', ['Cryptococcus', 'Aspergillus', 'Malassezia'], 'Germ tube test.'),
  Q(25, 'Physiology', 'Where is most filtered water reabsorbed regardless of hydration?', 'Proximal tubule', ['Loop of Henle', 'Distal tubule', 'Collecting duct'], 'About two-thirds.'),
  Q(26, 'Physiology', 'Most potent stimulus for cerebral vasodilation?', 'Rising PaCO2', ['Falling PaO2 above 60 mmHg', 'Adenosine', 'Sympathetic tone'], 'Hyperventilation lowers ICP.'),
  Q(27, 'Cardiology', 'Head bobbing and bounding pulses suggest which valve lesion?', 'Aortic regurgitation', ['Aortic stenosis', 'Mitral stenosis', 'Tricuspid regurgitation'], 'Wide pulse pressure.'),
  Q(28, 'Genetics', 'Achondroplasia results from a mutation in which gene?', 'FGFR3 (activating)', ['COL1A1', 'Fibrillin-1', 'COL2A1'], 'Autosomal dominant.'),
  Q(29, 'Pathology', 'Acute necrotizing pancreatitis is a major risk factor for which complication?', 'ARDS', ['Pulmonary embolism', 'Asthma', 'Pneumothorax'], 'Enzymes damage alveoli.'),
  Q(30, 'Physiology', 'Resting membrane potential is mainly determined by what?', 'Potassium permeability', ['Sodium permeability', 'Chloride permeability', 'Calcium permeability'], 'Close to the K+ equilibrium potential.'),
  Q(31, 'Pharmacology', 'Which drug treats both absence and tonic-clonic seizures?', 'Valproate', ['Ethosuximide', 'Phenytoin', 'Carbamazepine'], 'Ethosuximide only treats absence.'),
  Q(32, 'Biochemistry', 'Hexagonal crystals in urine with a positive cyanide-nitroprusside test?', 'Cystinuria', ['Hartnup disease', 'Uric acid stones', 'Oxalate stones'], 'Defective COLA transporter.'),
  Q(33, 'Neurology', 'Hyperacusis with facial palsy is from paralysis of which muscle?', 'Stapedius (CN VII)', ['Tensor tympani (CN V)', 'Levator palpebrae', 'Buccinator'], 'Bell palsy.'),
  Q(34, 'Cardiology', 'Opening snap after S2 indicates what?', 'Mitral stenosis', ['Mitral regurgitation', 'Aortic stenosis', 'VSD'], 'Shorter interval means more severe.'),
  Q(35, 'Cardiology', 'Fixed wide splitting of S2 indicates what?', 'Atrial septal defect', ['RBBB', 'Pulmonary stenosis', 'Aortic stenosis'], 'Does not vary with respiration.'),
  Q(36, 'Anatomy', 'Which roots form the phrenic nerve?', 'C3-C5', ['C1-C3', 'C5-C7', 'T1-T2'], '"C3, 4, 5 keeps the diaphragm alive".'),
  Q(37, 'Pharmacology', 'Colchicine works how?', 'Blocks tubulin polymerization, inhibiting neutrophil migration', ['Inhibits xanthine oxidase', 'Increases uric acid excretion', 'Inhibits COX'], 'Diarrhea is common.'),
  Q(38, 'Pharmacology', 'TCA overdose deaths are caused by what?', 'Arrhythmias from sodium channel block', ['Respiratory depression', 'Hepatic failure', 'Hyperthermia'], 'Treat with sodium bicarbonate.'),
  Q(39, 'Pharmacology', 'Dantrolene treats malignant hyperthermia by blocking what?', 'Ryanodine receptor calcium release', ['Nicotinic receptors', 'Dopamine receptors', 'Sodium channels'], 'Inherited RYR1 mutation.'),
  Q(40, 'Pharmacology', 'Methicillin resistance in S. aureus results from what?', 'Altered penicillin-binding protein (PBP2a)', ['β-lactamase', 'Efflux pumps', 'Reduced porins'], 'mecA gene.'),
  Q(41, 'Biochemistry', 'Failure to activate trypsinogen in the gut is due to deficiency of which enzyme?', 'Enteropeptidase (enterokinase)', ['Trypsin', 'Chymotrypsin', 'Lipase'], 'Diarrhea and hypoproteinemia.'),
  Q(42, 'Pathology', 'Chronic lymphedema after mastectomy predisposes to which tumor?', 'Lymphangiosarcoma (Stewart-Treves)', ['Kaposi sarcoma', 'Recurrent breast cancer only', 'Lipoma'], 'Years after surgery.'),
  Q(43, 'Immunology', 'NK cells are identified by which markers?', 'CD16 and CD56', ['CD3 and CD4', 'CD19 and CD20', 'CD14'], 'Kill cells lacking MHC I.'),
  Q(44, 'Genetics', 'Inherited long QT syndrome usually results from mutations in which channel?', 'Potassium channels', ['Sodium channels only', 'Calcium channels', 'Chloride channels'], 'Torsades risk.'),
  Q(45, 'Pharmacology', 'Perchlorate and pertechnetate act on the thyroid how?', 'Competitively block iodide uptake', ['Inhibit TPO', 'Block T4 release', 'Block deiodinase'], 'Na/I symporter.'),
  Q(46, 'Biochemistry', 'Hydroxylation of proline and lysine in collagen requires which vitamin?', 'Vitamin C', ['Vitamin B6', 'Vitamin K', 'Copper'], 'Occurs in the RER.'),
  Q(47, 'Physiology', 'Which marker reflects osteoclast activity?', 'Tartrate-resistant acid phosphatase', ['Bone alkaline phosphatase', 'Osteocalcin', 'PTH'], 'Also urinary hydroxyproline.'),
  Q(48, 'Pathology', 'Main risk factor for abdominal aortic aneurysm?', 'Atherosclerosis', ['Hypertension alone', 'Syphilis', 'Marfan syndrome'], 'Smoking and male sex.'),
  Q(49, 'Pathology', 'Severe hypertriglyceridemia can present with what?', 'Acute pancreatitis', ['MI', 'Stroke', 'Tendon xanthomas'], 'Chylomicrons.'),
  Q(50, 'Pathology', 'Macrovesicular steatosis and portal lymphoid aggregates suggest which hepatitis?', 'Hepatitis C', ['Hepatitis A', 'Hepatitis B', 'Hepatitis E'], 'Chronic.'),
  Q(51, 'Neurology', 'After CNS injury, which cells proliferate to form a scar?', 'Astrocytes (gliosis)', ['Oligodendrocytes', 'Microglia only', 'Fibroblasts'], 'Glial scar.'),
  Q(52, 'Pharmacology', 'Dihydropyridine calcium channel blockers commonly cause what?', 'Ankle edema and flushing', ['Bradycardia', 'Cough', 'Hyperkalemia'], 'Arteriolar dilation.'),
  Q(53, 'Biochemistry', 'Maple syrup urine disease lacks which enzyme?', 'Branched-chain α-ketoacid dehydrogenase', ['Phenylalanine hydroxylase', 'Cystathionine synthase', 'Homogentisate oxidase'], 'Restrict leucine, isoleucine, valine.'),
  Q(54, 'Embryology', 'Annular pancreas results from abnormal migration of what?', 'Ventral pancreatic bud', ['Dorsal pancreatic bud', 'Hepatic diverticulum', 'Septum transversum'], 'Duodenal obstruction.'),
  Q(55, 'Cardiology', 'Most common cause of aortic stenosis under age 60?', 'Bicuspid aortic valve', ['Rheumatic fever', 'Senile calcification', 'Endocarditis'], 'Turner syndrome association.'),
  Q(56, 'Immunology', 'Major basic protein from eosinophils kills what?', 'Helminths', ['Bacteria', 'Viruses', 'Fungi'], 'Also damages airway epithelium in asthma.'),
  Q(57, 'Endocrinology', 'In β cells, rising ATP closes which channel?', 'ATP-sensitive potassium channels', ['Voltage-gated sodium channels', 'Chloride channels', 'Calcium release channels'], 'Depolarization releases insulin; sulfonylureas act here.'),
  Q(58, 'Pathology', 'Brown pigment gallstones are associated with what?', 'Biliary infection (bacterial β-glucuronidase)', ['Hemolysis', 'Obesity', 'Crohn disease'], 'Common in Asia.'),
  Q(59, 'Microbiology', 'Taking up free DNA from the environment is called what?', 'Transformation', ['Conjugation', 'Transduction', 'Transposition'], 'S. pneumoniae, H. influenzae, Neisseria.'),
  Q(60, 'Microbiology', 'Hydrocephalus, diffuse intracranial calcifications and chorioretinitis in a newborn?', 'Congenital toxoplasmosis', ['Congenital CMV', 'Congenital rubella', 'Congenital syphilis'], 'CMV calcifications are periventricular.'),
  Q(61, 'Pathology', 'Systemic mastocytosis causes gastric ulcers via what?', 'Histamine-driven acid hypersecretion', ['Gastrin excess', 'H. pylori', 'NSAID use'], 'Urticaria pigmentosa.'),
  Q(62, 'Embryology', 'Amniotic fluid acetylcholinesterase is raised in what?', 'Open neural tube defects', ['Down syndrome', 'Trisomy 18', 'Renal agenesis'], 'Along with AFP.'),
  Q(63, 'Pharmacology', 'Lower MAC means what about an inhaled anesthetic?', 'Higher potency', ['Lower potency', 'Faster onset', 'Slower onset'], 'Potency = 1/MAC.'),
  Q(64, 'Pharmacology', 'Which antidepressant has no sexual side effects?', 'Bupropion', ['Sertraline', 'Paroxetine', 'Clomipramine'], 'Also helps smoking cessation.'),
];
