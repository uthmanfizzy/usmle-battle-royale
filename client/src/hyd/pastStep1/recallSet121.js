/**
 * Past Step 1 · Recall set 121: Study notes from 4.pdf pages 141-155: flashcards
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

export const RECALL_SET_121 = [
  Q(1, 'Pharmacology', 'In cyanide poisoning, nitrites help by what?', 'Oxidizing hemoglobin to methemoglobin, which binds cyanide', ['Binding cyanide directly', 'Reducing methemoglobin', 'Stimulating complex IV'], 'Thiosulfate then forms excretable thiocyanate.'),
  Q(2, 'Immunology', 'Hemolytic disease of the newborn is which hypersensitivity type?', 'Type II', ['Type I', 'Type III', 'Type IV'], 'Maternal IgG against fetal Rh antigen.'),
  Q(3, 'Pathology', 'Which necrosis is seen in vasculitis and malignant hypertension?', 'Fibrinoid necrosis', ['Caseous necrosis', 'Liquefactive necrosis', 'Fat necrosis'], 'Plasma proteins leak into vessel walls.'),
  Q(4, 'Behavioral Science', 'Which study design compares past chemical exposure between lung cancer patients and controls?', 'Case-control study', ['Cohort study', 'Randomized trial', 'Cross-sectional study'], 'Gives an odds ratio.'),
  Q(5, 'Pathology', 'What renal immunofluorescence pattern does granulomatosis with polyangiitis show?', 'Pauci-immune (little or no staining)', ['Linear IgG', 'Granular IgG and C3', 'Mesangial IgA'], 'Crescentic GN.'),
  Q(6, 'Genetics', 'Duchenne muscular dystrophy usually results from which mutation type?', 'Frameshift deletion', ['In-frame deletion', 'Trinucleotide repeat', 'Missense mutation only'], 'Becker is usually in-frame.'),
  Q(7, 'Pathology', 'Which necrosis is typical of myocardial infarction?', 'Coagulative necrosis', ['Liquefactive necrosis', 'Caseous necrosis', 'Fat necrosis'], 'Brain infarcts are liquefactive.'),
  Q(8, 'Pharmacology', 'Which loop diuretic carries the highest ototoxicity risk?', 'Ethacrynic acid', ['Furosemide', 'Bumetanide', 'Torsemide'], 'Also used in sulfa allergy.'),
  Q(9, 'Physiology', 'Tympanic membrane rupture causes which hearing loss?', 'Conductive', ['Sensorineural', 'Mixed central', 'None'], 'Weber lateralizes to the affected ear.'),
  Q(10, 'Anatomy', 'Which vein drains the posterior thoracic and abdominal walls into the SVC?', 'Azygos vein', ['Internal thoracic vein', 'Brachiocephalic vein', 'IVC'], 'Collateral pathway in IVC obstruction.'),
  Q(11, 'Microbiology', 'EBV gp350 binds which receptor on B cells?', 'CD21 (CR2)', ['CD4', 'CD19', 'CD40'], 'The complement C3d receptor.'),
  Q(12, 'Nutrition', 'Which vitamin deficiency worsens measles?', 'Vitamin A', ['Vitamin C', 'Vitamin D', 'Vitamin E'], 'Vitamin A is given to children with measles.'),
  Q(13, 'Nutrition', 'Which vitamin is an antioxidant that protects membranes from lipid peroxidation?', 'Vitamin E', ['Vitamin K', 'Vitamin D', 'Vitamin A'], 'Deficiency causes hemolysis and neuropathy.'),
  Q(14, 'Microbiology', 'Which M. tuberculosis virulence factor inhibits neutrophils and triggers TNF release?', 'Cord factor (trehalose dimycolate)', ['Sulfatides', 'Tuberculin', 'Capsule'], 'Serpentine cording.'),
  Q(15, 'Microbiology', 'Which viruses make up the former papovavirus family?', 'Papillomaviruses and polyomaviruses', ['Herpesviruses', 'Adenoviruses', 'Poxviruses'], 'Small naked dsDNA viruses.'),
  Q(16, 'Nutrition', 'Folate deficiency raises thrombosis and atherosclerosis risk by raising what?', 'Homocysteine', ['Methylmalonic acid', 'LDL', 'Lipoprotein(a)'], 'B12 deficiency also raises it.'),
  Q(17, 'Physiology', 'Lowering extracellular sodium does what to the action potential?', 'Reduces its amplitude', ['Increases its amplitude', 'No change', 'Hyperpolarizes the resting potential'], 'Less driving force for Na+ entry.'),
  Q(18, 'Microbiology', 'Which N. meningitidis component triggers cytokine release and shock?', 'Lipooligosaccharide', ['Capsule', 'IgA protease', 'Pili'], 'Endotoxin activity.'),
  Q(19, 'Microbiology', 'What is the main risk of spilling a hydatid cyst during surgery?', 'Anaphylaxis', ['Hemorrhage', 'Sepsis', 'Bile leak'], 'Instill scolicidal agents first.'),
  Q(20, 'Physiology', 'Where are T tubules located in skeletal muscle?', 'At the A-I band junction', ['At the Z line', 'In the H band', 'At the M line'], 'In cardiac muscle they are at the Z line.'),
  Q(21, 'Neurology', 'Broca area lies where?', 'Inferior frontal gyrus (areas 44 and 45)', ['Superior temporal gyrus', 'Angular gyrus', 'Precentral gyrus'], 'Expressive aphasia.'),
  Q(22, 'Physiology', 'Hypokalemia that does not correct with potassium needs checking of which electrolyte?', 'Magnesium', ['Calcium', 'Phosphate', 'Sodium'], 'Low Mg increases renal K+ wasting.'),
  Q(23, 'Physiology', 'Physiologic splitting of S2 widens with what?', 'Inspiration', ['Expiration', 'Valsalva', 'Standing'], 'Delayed P2 from greater RV filling.'),
  Q(24, 'Physiology', 'Where is surfactant stored in type II pneumocytes?', 'Lamellar bodies', ['Weibel-Palade bodies', 'Secretory granules', 'Peroxisomes'], 'Released into alveoli.'),
  Q(25, 'Microbiology', 'Where does latent VZV reside?', 'Dorsal root ganglia', ['Trigeminal ganglion only', 'B cells', 'Brainstem'], 'Reactivates as shingles.'),
  Q(26, 'Pathology', 'Which pneumoconiosis increases tuberculosis risk?', 'Silicosis', ['Asbestosis', 'Berylliosis', 'Coal workers’ pneumoconiosis'], 'Silica impairs macrophages.'),
  Q(27, 'Physiology', 'What creates the charge barrier of the glomerular basement membrane?', 'Heparan sulfate', ['Collagen type I', 'Hyaluronic acid', 'Fibronectin only'], 'Lost in minimal change disease.'),
  Q(28, 'Embryology', 'Which pharyngeal arch gives the pharyngeal constrictors and cricothyroid?', '4th', ['2nd', '3rd', '6th'], 'Superior laryngeal nerve.'),
  Q(29, 'Microbiology', 'Which compound gives bacterial spores heat resistance?', 'Dipicolinic acid', ['Peptidoglycan', 'Teichoic acid', 'Mycolic acid'], 'Autoclave to kill.'),
  Q(30, 'Neurology', 'Which tract carries crude touch and pressure?', 'Anterior spinothalamic tract', ['Dorsal columns', 'Lateral corticospinal tract', 'Spinocerebellar tract'], 'Lateral tract carries pain and temperature.'),
  Q(31, 'Microbiology', 'Which H. pylori enzyme lets it survive gastric acid?', 'Urease', ['Catalase', 'Coagulase', 'Lipase'], 'Generates ammonia.'),
  Q(32, 'Anatomy', 'In left-dominant circulation, the posterior descending artery arises from which artery?', 'Left circumflex artery', ['Right coronary artery', 'LAD', 'Left main'], 'About 8% of people.'),
  Q(33, 'Embryology', 'Treacher Collins syndrome involves which arch?', '1st arch', ['2nd arch', '3rd arch', '4th arch'], 'Mandibular hypoplasia.'),
  Q(34, 'Immunology', 'Which lupus antibody is specific but not related to disease activity?', 'Anti-Smith', ['Anti-dsDNA', 'ANA', 'Anti-histone'], 'Anti-dsDNA tracks nephritis.'),
  Q(35, 'Embryology', 'Which arch gives all intrinsic laryngeal muscles except cricothyroid?', '6th', ['4th', '3rd', '2nd'], 'Recurrent laryngeal nerve.'),
  Q(36, 'Physiology', 'Which bone cells act as mechanosensors?', 'Osteocytes', ['Osteoclasts', 'Osteoblasts', 'Chondrocytes'], 'Connected by canaliculi.'),
  Q(37, 'Embryology', 'Which cranial nerve belongs to the 2nd arch?', 'Facial nerve (CN VII)', ['Trigeminal nerve', 'Glossopharyngeal nerve', 'Vagus nerve'], 'Muscles of facial expression.'),
  Q(38, 'Embryology', 'Which cranial nerve belongs to the 3rd arch?', 'Glossopharyngeal nerve', ['Facial nerve', 'Vagus nerve', 'Hypoglossal nerve'], 'Stylopharyngeus.'),
  Q(39, 'Physiology', 'Which hormone develops the male external genitalia?', 'Dihydrotestosterone', ['Testosterone', 'AMH', 'Estradiol'], 'Testosterone develops the Wolffian ducts.'),
  Q(40, 'Microbiology', 'Clostridium perfringens α-toxin is what kind of enzyme?', 'Phospholipase (lecithinase)', ['Protease', 'ADP-ribosyltransferase', 'Adenylate cyclase'], 'Myonecrosis and hemolysis.'),
  Q(41, 'Immunology', 'Which immunoglobulin is most often deficient in ataxia-telangiectasia?', 'IgA', ['IgM', 'IgD', 'IgE excess'], 'Sinopulmonary infections.'),
  Q(42, 'Biochemistry', 'Classic galactosemia predisposes neonates to sepsis from which organism?', 'E. coli', ['Group B strep', 'Listeria', 'Staphylococcus aureus'], 'Remove galactose from the diet.'),
  Q(43, 'Pathology', 'Hodgkin lymphoma can cause hypercalcemia through what?', 'Calcitriol production', ['PTHrP', 'Bone metastases only', 'PTH'], 'Also seen in granulomatous disease.'),
  Q(44, 'Physiology', 'Growth hormone signals through which pathway?', 'JAK2/STAT', ['cAMP', 'IP3/DAG', 'Nuclear receptor'], 'Also prolactin and EPO.'),
  Q(45, 'Microbiology', 'Most common parasitic cause of myocarditis?', 'Trypanosoma cruzi', ['Toxoplasma', 'Trichinella', 'Plasmodium'], 'Chagas disease.'),
  Q(46, 'Pathology', 'Fatty casts with Maltese crosses are seen in what?', 'Nephrotic syndrome', ['Nephritic syndrome', 'ATN', 'Pyelonephritis'], 'Lipiduria.'),
  Q(47, 'Microbiology', 'Which nematodes cause iron deficiency anemia?', 'Hookworms (Ancylostoma, Necator)', ['Ascaris', 'Enterobius', 'Trichinella'], 'Larvae penetrate skin.'),
  Q(48, 'Pharmacology', 'Interferon-α acts through which pathway?', 'JAK-STAT', ['cAMP', 'Tyrosine kinase receptor directly', 'Nuclear receptor'], 'Antiviral protein synthesis.'),
  Q(49, 'Immunology', 'In MHC class II processing, which component is degraded to free the peptide groove?', 'Invariant chain', ['β2-microglobulin', 'TAP', 'Calnexin'], 'CLIP is the residual fragment.'),
  Q(50, 'Biochemistry', 'Which porphyria causes port-wine urine with abdominal pain and no photosensitivity?', 'Acute intermittent porphyria', ['Porphyria cutanea tarda', 'Erythropoietic protoporphyria', 'Lead poisoning'], 'Porphobilinogen deaminase.'),
  Q(51, 'Pharmacology', 'Which acetaminophen metabolite causes liver necrosis?', 'NAPQI', ['Glucuronide conjugate', 'Sulfate conjugate', 'Salicylate'], 'Depletes glutathione.'),
  Q(52, 'Pathology', 'Which cell first drives Paget disease of bone?', 'Osteoclast', ['Osteoblast', 'Osteocyte', 'Chondrocyte'], 'Followed by disorganized osteoblastic repair.'),
  Q(53, 'Physiology', 'High-altitude pulmonary edema is caused by what?', 'Hypoxic pulmonary vasoconstriction raising capillary pressure', ['Left heart failure', 'Infection', 'Low oncotic pressure'], 'Cerebral edema follows hypoxic vasodilation.'),
  Q(54, 'Physiology', 'Which receptors are found in all autonomic ganglia?', 'Nicotinic (NN)', ['Muscarinic M2', 'α1', 'β1'], 'Both sympathetic and parasympathetic.'),
  Q(55, 'Genetics', 'A child with familial retinoblastoma is later at risk of which tumor?', 'Osteosarcoma', ['Wilms tumor', 'Neuroblastoma', 'Medulloblastoma'], 'Germline RB1 loss.'),
  Q(56, 'Biochemistry', 'Why do patients with galactosemia get cataracts?', 'Galactitol accumulates in the lens', ['Sorbitol from glucose', 'Fructose', 'Glycogen'], 'Aldose reductase converts galactose.'),
  Q(57, 'Immunology', 'Serum sickness is which hypersensitivity type?', 'Type III', ['Type I', 'Type II', 'Type IV'], 'Low C3; fever, rash, arthralgia.'),
  Q(58, 'Physiology', 'Which cells secrete hCG after implantation?', 'Syncytiotrophoblasts', ['Cytotrophoblasts only', 'Corpus luteum', 'Decidua'], 'Maintains the corpus luteum.'),
  Q(59, 'Biochemistry', 'Why can skeletal muscle not release glucose from glycogen?', 'It lacks glucose-6-phosphatase', ['It lacks glycogen phosphorylase', 'It lacks hexokinase', 'It lacks GLUT4'], 'Muscle uses glycogen for itself.'),
  Q(60, 'Physiology', 'Wide splitting of S1 accentuated by inspiration indicates delayed closure of which valve?', 'Tricuspid valve', ['Mitral valve', 'Aortic valve', 'Pulmonic valve'], 'Seen in RBBB.'),
  Q(61, 'Immunology', 'In diffuse proliferative lupus nephritis, the deposits are made of what?', 'Anti-dsDNA–DNA immune complexes', ['Anti-GBM antibodies', 'IgA', 'Light chains'], 'Wire-loop lesions.'),
  Q(62, 'Neurology', 'Wilson disease damages which basal ganglia structure?', 'Putamen', ['Caudate', 'Subthalamic nucleus', 'Substantia nigra'], 'Cystic degeneration.'),
  Q(63, 'Pathology', 'Generalized osteosclerosis with fractures on X-ray suggests what?', 'Osteopetrosis', ['Osteoporosis', 'Paget disease', 'Osteomalacia'], 'Brittle dense bone.'),
  Q(64, 'Pathology', 'Painful heavy periods with a uniformly enlarged boggy uterus. Diagnosis?', 'Adenomyosis', ['Leiomyoma', 'Endometrial carcinoma', 'Endometriosis of the ovary'], 'Endometrial glands within myometrium.'),
  Q(65, 'Microbiology', 'Which worm can obstruct the biliary tree?', 'Ascaris lumbricoides', ['Enterobius', 'Trichuris', 'Strongyloides'], 'Biliary colic and pancreatitis.'),
  Q(66, 'Pharmacology', 'Glycerol phenylbutyrate treats which condition?', 'Hyperammonemia from urea cycle defects', ['Hyperuricemia', 'Hypercalcemia', 'Hyperkalemia'], 'Nitrogen scavenger.'),
  Q(67, 'Microbiology', 'Chagas disease can cause which GI disorder?', 'Secondary achalasia (megaesophagus)', ['Crohn disease', 'Celiac disease', 'Hirschsprung disease'], 'Destruction of myenteric neurons.'),
  Q(68, 'Pathology', 'Cerebellar hemangioblastoma with retinal angiomas indicates what?', 'Von Hippel-Lindau disease', ['Sturge-Weber syndrome', 'NF1', 'Tuberous sclerosis'], 'VHL on chromosome 3.'),
  Q(69, 'Immunology', 'Giardiasis is common in which immunodeficiency?', 'Antibody deficiency such as IgA deficiency or CVID', ['CGD', 'C5-C9 deficiency', 'LAD'], 'Secretory IgA protects the gut.'),
  Q(70, 'Pharmacology', 'Imatinib inhibits which kinase?', 'BCR-ABL', ['EGFR', 'BRAF', 'JAK2'], 'Chronic myeloid leukemia.'),
  Q(71, 'Pathology', 'Microscopic polyangiitis differs from GPA how?', 'No granulomas or nasopharyngeal disease', ['It has granulomas', 'It involves only large vessels', 'It is c-ANCA'], 'p-ANCA (MPO).'),
  Q(72, 'Physiology', 'PTH increases calcitriol by activating which enzyme?', 'Renal 1α-hydroxylase', ['Hepatic 25-hydroxylase', '24-hydroxylase', '7-dehydrocholesterol reductase'], 'In the proximal tubule.'),
  Q(73, 'Pathology', 'A paraesophageal hernia involves what?', 'The fundus herniating while the GE junction stays in place', ['The GE junction sliding upward', 'Small bowel herniation', 'Colon in the chest'], 'Sliding hernia is more common.'),
  Q(74, 'Pharmacology', 'Primaquine is added for P. vivax and ovale to kill what?', 'Liver hypnozoites', ['Gametocytes only', 'Blood schizonts', 'Sporozoites'], 'Test for G6PD first.'),
  Q(75, 'Physiology', 'RANKL is secreted by which cells?', 'Osteoblasts', ['Osteoclasts', 'Osteocytes only', 'Macrophages'], 'Activates osteoclast precursors.'),
  Q(76, 'Pharmacology', 'Rapid development of tolerance after a few doses is called what?', 'Tachyphylaxis', ['Dependence', 'Sensitization', 'Potentiation'], 'E.g., nitrates, ephedrine.'),
  Q(77, 'Behavioral Science', 'Formication (bugs crawling on skin) occurs with what?', 'Cocaine use or alcohol withdrawal', ['Opioid withdrawal', 'LSD use', 'Benzodiazepine use'], 'Tactile hallucinations.'),
  Q(78, 'Microbiology', 'A strawberry cervix is caused by which organism?', 'Trichomonas vaginalis', ['Candida', 'Gardnerella', 'Chlamydia'], 'Treat both partners.'),
  Q(79, 'Microbiology', 'Kala-azar is diagnosed by finding what?', 'Macrophages containing amastigotes', ['Trypomastigotes in blood', 'Cysts in stool', 'Eggs in urine'], 'Leishmania donovani.'),
  Q(80, 'Pharmacology', 'Treatment for Whipple disease?', 'Long course of antibiotics such as TMP-SMX', ['Gluten-free diet', 'Steroids', 'Pancreatic enzymes'], 'Often ceftriaxone first.'),
  Q(81, 'Immunology', 'X-linked agammaglobulinemia presents when?', 'After 6 months as maternal IgG wanes', ['At birth', 'In adulthood', 'In adolescence'], 'BTK defect; no B cells.'),
  Q(82, 'Immunology', 'β2-microglobulin is part of which molecule?', 'MHC class I', ['MHC class II', 'T-cell receptor', 'IgG'], 'Also raised in myeloma.'),
  Q(83, 'Pathology', 'Liver metastases from colon cancer spread by which route?', 'Portal venous system', ['Lymphatics', 'Hepatic artery', 'Direct extension'], 'Most common site of colon metastasis.'),
];
