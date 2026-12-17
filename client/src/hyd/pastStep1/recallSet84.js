/**
 * Past Step 1 · Recall set 84: an undated list of 96 topic recalls ("c/v" means clinical vignette), from a large recall compilation. Where the student was unsure or wrong, the standard answer is used.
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

export const RECALL_SET_84 = [
  Q(1, 'Behavioral Science', 'Outliers in the data make which measure of central tendency preferred?', 'Median', ['Mean', 'Mode', 'Standard deviation'], 'Median resists outliers.'),
  Q(2, 'Pharmacology', 'Fluoroquinolones act on:', 'DNA gyrase (topoisomerase II) and topoisomerase IV', ['30S ribosome', 'Cell wall', 'RNA polymerase'], 'Block DNA replication.'),
  Q(3, 'Biochemistry', 'A tRNA charged with the wrong amino acid leads to:', 'Incorporation of the wrong amino acid at that codon', ['Termination', 'No translation', 'Frameshift'], 'Ribosome reads only the anticodon.'),
  Q(4, 'Microbiology', 'HPV E7 inactivates:', 'Rb', ['p53', 'BRCA1', 'APC'], 'E6 inactivates p53.'),
  Q(5, 'Biochemistry', 'A "bread and butter" diet lacking fruit impairs which step of collagen synthesis?', 'Hydroxylation of proline and lysine', ['Glycosylation', 'Triple-helix formation', 'Cross-linking by lysyl oxidase'], 'Vitamin C deficiency.'),
  Q(6, 'Biochemistry', 'No male-to-male transmission and skipped generations. Inheritance?', 'X-linked recessive', ['Autosomal dominant', 'X-linked dominant', 'Mitochondrial'], 'Carrier females.'),
  Q(7, 'Pathology', 'With ADPKD, screen for:', 'Intracranial berry aneurysms (MRA)', ['Liver cancer', 'Colon polyps', 'Pheochromocytoma'], 'Risk of subarachnoid hemorrhage.'),
  Q(8, 'Pathology', 'Recurrent epistaxis and telangiectasias are associated with:', 'Arteriovenous malformations', ['Colon cancer', 'Aortic aneurysm', 'Thrombosis'], 'Hereditary hemorrhagic telangiectasia.'),
  Q(9, 'Anatomy', 'Huntington disease atrophy of which structure?', 'Caudate nucleus', ['Substantia nigra', 'Hippocampus', 'Cerebellum'], 'Enlarged lateral ventricles.'),
  Q(10, 'Biochemistry', 'A boy has fragile X; his mother is normal. Mother likely has:', 'An FMR1 premutation', ['A full mutation', 'Uniparental disomy', 'No mutation'], 'Expansion during female meiosis.'),
  Q(11, 'Biochemistry', 'Hypotonia, muscle weakness and hypoketotic hypoglycemia. Diagnosis?', 'Primary carnitine deficiency', ['MCAD deficiency only in muscle', 'Pompe disease', 'McArdle disease'], 'Fatty acids cannot enter mitochondria.'),
  Q(12, 'Biochemistry', 'Eruptive xanthomas, pancreatitis and creamy plasma from birth. Defect?', 'Lipoprotein lipase deficiency', ['LDL receptor', 'Apo E', 'Apo B-48'], 'Hyperchylomicronemia.'),
  Q(13, 'Microbiology', 'Right after primary infection, M. tuberculosis survives by:', 'Blocking phagosome-lysosome fusion and growing in phagosomes', ['Living extracellularly', 'Escaping into cytoplasm', 'Killing macrophages'], 'Sulfatides.'),
  Q(14, 'Microbiology', 'Itchy folliculitis after a hot tub. Organism?', 'Pseudomonas aeruginosa', ['S aureus', 'Strep pyogenes', 'Malassezia'], 'Hot tub folliculitis.'),
  Q(15, 'Pharmacology', 'Lyme disease treatment in a 13-year-old:', 'Doxycycline', ['Ceftriaxone for all', 'Penicillin only', 'Azithromycin first'], 'Now used at all ages.'),
  Q(16, 'Microbiology', 'Mycoplasma pneumonia does not respond to penicillin because:', 'It lacks a cell wall', ['It produces β-lactamase', 'It is intracellular', 'It has porins'], 'Use macrolides.'),
  Q(17, 'Microbiology', 'Spherules filled with endospores in a desert traveler. Organism?', 'Coccidioides immitis', ['Histoplasma', 'Blastomyces', 'Cryptococcus'], 'Southwest US.'),
  Q(18, 'Microbiology', 'Yeast forming germ tubes at 37°C:', 'Candida albicans', ['Cryptococcus', 'Aspergillus', 'Malassezia'], 'Germ tube test.'),
  Q(19, 'Microbiology', 'Seizures with cystic brain lesions in an immigrant. Diagnosis?', 'Neurocysticercosis', ['Toxoplasmosis', 'Glioma', 'TB'], 'Taenia solium.'),
  Q(20, 'Anatomy', 'Adenoid (pharyngeal tonsil) removal can damage the:', 'Eustachian tube opening', ['Glossopharyngeal nerve', 'Carotid artery', 'Hypoglossal nerve'], 'Torus tubarius.'),
  Q(21, 'Pharmacology', 'Zidovudine works by:', 'Chain termination of reverse transcription', ['Inhibiting protease', 'Blocking integrase', 'Blocking fusion'], 'Lacks 3\' OH.'),
  Q(22, 'Immunology', 'Interstitial mononuclear infiltrate with tubulitis weeks after a kidney transplant. Diagnosis?', 'Acute cellular rejection', ['Hyperacute rejection', 'Chronic rejection', 'Tacrolimus toxicity'], 'T-cell mediated.'),
  Q(23, 'Pharmacology', 'Bevacizumab (anti-VEGF) is used in:', 'Retinopathy of prematurity and wet macular degeneration', ['Glaucoma', 'Cataract', 'Uveitis'], 'Blocks neovascularization.'),
  Q(24, 'Physiology', 'After admission for MI, BP and heart rate fall from vagal activation of:', 'M2 receptors', ['β1', 'M1', 'D1'], 'Bezold-Jarisch reflex in inferior MI.'),
  { ...Q(25, 'Pharmacology', 'Photosensitivity in a patient treated for UTI. Drug?', 'Trimethoprim-sulfamethoxazole', ['Nitrofurantoin', 'Amoxicillin', 'Fosfomycin'], 'Sulfonamides.'), img: IMG + 'x84-25.jpg', imgAlt: 'Red sunburn-like rash on sun-exposed skin with sharp borders' },
  Q(26, 'Cardiology', 'A pregnant woman has a soft systolic murmur at the left sternal border. Cause?', 'Increased blood volume (preload)', ['Mitral stenosis', 'VSD', 'Aortic regurgitation'], 'Flow murmur.'),
  Q(27, 'Cardiology', 'Dilated cardiomyopathy late in pregnancy or soon after delivery. Diagnosis?', 'Peripartum cardiomyopathy', ['Hypertrophic cardiomyopathy', 'Restrictive', 'Takotsubo'], 'Systolic heart failure.'),
  Q(28, 'Cardiology', 'Fever and pericarditis weeks after an MI. Diagnosis?', 'Dressler syndrome', ['Reinfarction', 'Free wall rupture', 'Ventricular aneurysm'], 'Autoimmune.'),
  Q(29, 'Cardiology', 'Childhood rheumatic fever, now a decrescendo diastolic murmur at the left sternal border. Valve?', 'Aortic regurgitation', ['Mitral stenosis', 'Aortic stenosis', 'Tricuspid regurgitation'], 'Rheumatic valve disease.'),
  Q(30, 'Cardiology', 'Drop in systolic BP of > 10 mmHg on inspiration with pericardial effusion. Sign?', 'Pulsus paradoxus', ['Kussmaul sign', 'Pulsus alternans', 'Water-hammer pulse'], 'Cardiac tamponade.'),
  Q(31, 'Endocrinology', 'Ambiguous genitalia in a girl with salt wasting and high 17-OH progesterone. Enzyme?', '21-hydroxylase', ['11β-hydroxylase', '17α-hydroxylase', 'Aromatase'], 'Classic CAH.'),
  Q(32, 'Endocrinology', 'The insulin receptor signals through:', 'Intrinsic tyrosine kinase', ['G protein and cAMP', 'Nuclear receptor', 'JAK-STAT'], 'Phosphorylates IRS-1.'),
  Q(33, 'Anatomy', 'A midline upward extension of thyroid tissue on a scan:', 'Pyramidal lobe', ['Follicular adenoma', 'Parathyroid', 'Thyroglossal cyst'], 'Remnant of the thyroglossal duct.'),
  Q(34, 'Endocrinology', 'Hypothyroidism with muscle cramps. CK is:', 'Elevated', ['Low', 'Normal', 'Unmeasurable'], 'Hypothyroid myopathy.'),
  Q(35, 'Endocrinology', 'Short stature, round face, short 4th metacarpals and PTH resistance. Diagnosis?', 'Albright hereditary osteodystrophy', ['Turner syndrome', 'Primary hypoparathyroidism', 'Achondroplasia'], 'GNAS mutation.'),
  Q(36, 'Pathology', 'A small bowel tumor with nests and rosettes and flushing. Urine shows increased:', '5-HIAA', ['VMA', 'Catecholamines', 'HVA'], 'Carcinoid.'),
  Q(37, 'Pathology', 'Celiac disease biopsy shows:', 'Villous blunting with intraepithelial lymphocytes', ['Granulomas', 'PAS-positive macrophages', 'Crypt abscesses'], 'Gluten-sensitive enteropathy.'),
  Q(38, 'Pharmacology', 'Crohn disease with skip lesions. Drug that blocks TNF:', 'Infliximab', ['Mesalamine', 'Metronidazole', 'Cyclosporine'], 'Anti-TNF.'),
  Q(39, 'Pediatrics', 'A child with viral gastroenteritis. Besides acetaminophen, give:', 'Fluid and electrolyte replacement', ['Antibiotics', 'Loperamide', 'Antiemetics only'], 'Oral rehydration.'),
  Q(40, 'Pharmacology', 'Misoprostol acts on which G protein in parietal cells?', 'Gi (reducing cAMP)', ['Gs', 'Gq', 'None'], 'PGE1 analog.'),
  Q(41, 'Pharmacology', 'Thromboangiitis obliterans with claudication. Drug that dilates and inhibits platelets:', 'Cilostazol', ['Aspirin only', 'Warfarin', 'Heparin'], 'PDE3 inhibitor; stop smoking.'),
  Q(42, 'Pharmacology', 'Cisplatin toxicities:', 'Nephrotoxicity and ototoxicity', ['Cardiotoxicity', 'Pulmonary fibrosis', 'Hemorrhagic cystitis'], 'Prevent with amifostine and hydration.'),
  Q(43, 'Anatomy', 'Swelling and pain behind the lateral malleolus. Tendon?', 'Peroneus brevis', ['Tibialis posterior', 'Achilles', 'Extensor hallucis'], 'Peroneal tendons.'),
  Q(44, 'Anatomy', 'Arm hangs adducted and internally rotated after a difficult delivery. Lesion?', 'Upper trunk (C5-C6) Erb palsy', ['Lower trunk', 'Radial nerve', 'Long thoracic nerve'], 'Waiter tip.'),
  Q(45, 'Anatomy', 'Weak thigh adduction. Nerve?', 'Obturator nerve', ['Femoral nerve', 'Sciatic nerve', 'Superior gluteal'], 'Adductor compartment.'),
  Q(46, 'Pathology', 'Osteomalacia: serum calcium and PTH?', 'Low or normal calcium, high PTH', ['High calcium, low PTH', 'Normal both', 'Low PTH'], 'Secondary hyperparathyroidism.'),
  Q(47, 'Pathology', 'A cancer associated with sudden onset of many seborrheic keratoses:', 'Gastric adenocarcinoma', ['Melanoma', 'Prostate cancer', 'Lymphoma'], 'Leser-Trélat sign.'),
  Q(48, 'Pathology', 'Dermatomyositis prompts screening for:', 'Occult malignancy', ['Hepatitis C', 'Thyroid disease', 'HIV'], 'Paraneoplastic association.'),
  Q(49, 'Anatomy', 'Holoprosencephaly results from mutation in:', 'Sonic hedgehog', ['WNT7', 'FGF8', 'HOX'], 'Midline patterning.'),
  Q(50, 'Physiology', 'Narcolepsy is characterized by:', 'REM within minutes of sleep onset', ['Long N3 sleep', 'No REM', 'Absence of alpha waves'], 'Hypocretin loss.'),
  Q(51, 'Anatomy', 'Quadriplegia with intact vertical eye movements and consciousness. Lesion?', 'Ventral pons (locked-in)', ['Midbrain', 'Medulla', 'Cortex'], 'Basilar artery.'),
  Q(52, 'Anatomy', 'Deficits of the spinal accessory nerve roots and hypoglossal nerve. The spinal roots of CN XI ascend through:', 'Foramen magnum', ['Jugular foramen', 'Hypoglossal canal', 'Foramen ovale'], 'CN XI enters via foramen magnum, exits jugular foramen.'),
  Q(53, 'Psychiatry', 'Stage of change: thinking about quitting but not yet ready to act:', 'Contemplation', ['Precontemplation', 'Preparation', 'Action'], 'Ambivalence.'),
  Q(54, 'Pathology', 'Radiolucent kidney stones:', 'Uric acid', ['Calcium oxalate', 'Struvite', 'Calcium phosphate'], 'Not seen on x-ray.'),
  Q(55, 'Pathology', 'Chronic pyelonephritis shows:', 'Coarse asymmetric corticomedullary scarring', ['Symmetric small kidneys', 'Cysts', 'Papillary necrosis only'], 'Thyroidization.'),
  Q(56, 'Pharmacology', 'Thiazides can cause:', 'Hyperglycemia and hyperuricemia', ['Hypoglycemia', 'Hyperkalemia', 'Hypercalciuria'], 'Hyper GLUC.'),
  Q(57, 'Pathology', 'A tall thin young athlete with sudden dyspnea and chest pain. Diagnosis?', 'Spontaneous pneumothorax', ['MI', 'PE', 'Asthma'], 'Ruptured apical blebs.'),
  Q(58, 'Pathology', 'Bilateral hilar adenopathy, noncaseating granulomas, high ACE. Diagnosis?', 'Sarcoidosis', ['Tuberculosis', 'Lymphoma', 'Histoplasmosis'], 'Black women.'),
];
