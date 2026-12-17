/**
 * Past Step 1 · Recall set 135: Study notes from 4.pdf pages 412-418: UWorld bullet notes part 6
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

export const RECALL_SET_135 = [
  Q(1, 'Cardiology', 'Death in the acute phase of rheumatic fever is usually from what?', 'Myocarditis with heart failure', ['Mitral stenosis', 'Endocarditis', 'Arrhythmia from fibrosis'], 'Stenosis takes years.'),
  Q(2, 'Pathology', 'Cystic dilation of medullary collecting ducts with stones and a normal cortex?', 'Medullary sponge kidney', ['ADPKD', 'ARPKD', 'Medullary cystic kidney disease'], 'Usually benign.'),
  Q(3, 'Pharmacology', 'Lidocaine preferentially blocks sodium channels in which tissue?', 'Depolarized ischemic myocardium', ['Normal atria', 'AV node', 'Purkinje fibers at rest'], 'Class IB.'),
  Q(4, 'Pathology', 'Renal failure and blue toes after cardiac catheterization in an elderly patient?', 'Atheroembolic disease (cholesterol emboli)', ['Contrast nephropathy only', 'Vasculitis', 'Renal vein thrombosis'], 'Cholesterol clefts; eosinophilia.'),
  Q(5, 'Microbiology', 'Which stain shows Cryptococcus capsule red?', 'Mucicarmine', ['Gram stain', 'Ziehl-Neelsen', 'Giemsa'], 'India ink shows a halo.'),
  Q(6, 'Embryology', 'The 3rd aortic arch gives rise to what?', 'Common and proximal internal carotid arteries', ['Aortic arch', 'Pulmonary arteries', 'Maxillary artery'], '"C is the 3rd letter".'),
  Q(7, 'Neurology', 'Which artery supplies Broca and Wernicke areas?', 'Middle cerebral artery', ['Anterior cerebral artery', 'Posterior cerebral artery', 'Basilar artery'], 'Dominant hemisphere.'),
  Q(8, 'Pharmacology', 'Chloramphenicol inhibits what?', '50S peptidyl transferase', ['30S initiation complex', 'Translocation', 'DNA gyrase'], 'Gray baby syndrome.'),
  Q(9, 'Endocrinology', 'Delayed puberty with anosmia?', 'Kallmann syndrome', ['Klinefelter syndrome', 'Turner syndrome', 'Prader-Willi'], 'GnRH neurons fail to migrate.'),
  Q(10, 'Pathology', 'Aortic dissection begins with what?', 'An intimal tear', ['Adventitial rupture', 'Thrombosis', 'Atheroma rupture'], 'Ascending aorta most common.'),
  Q(11, 'Pharmacology', 'Fibrates cause gallstones by inhibiting which enzyme?', 'Cholesterol 7α-hydroxylase', ['HMG-CoA reductase', 'Lipoprotein lipase', 'ACAT'], 'Less bile acid synthesis.'),
  Q(12, 'Biochemistry', 'Lipoprotein lipase deficiency causes accumulation of what?', 'Chylomicrons (type I)', ['LDL', 'HDL', 'IDL only'], 'Pancreatitis and eruptive xanthomas.'),
  Q(13, 'Pathology', 'Isolated atrial amyloidosis is derived from which protein?', 'Atrial natriuretic peptide', ['Transthyretin', 'Light chains', 'Serum amyloid A'], 'Senile systemic is transthyretin.'),
  Q(14, 'Genetics', 'Why do women with hemochromatosis present later than men?', 'Menstrual blood loss removes iron', ['Estrogen blocks iron absorption', 'They absorb less iron', 'X-linked inheritance'], 'After menopause.'),
  Q(15, 'Microbiology', 'Infants infected with hepatitis B at birth face what risk?', 'Very high chance of chronic infection (about 90%)', ['Fulminant hepatitis in all', 'Immediate clearance', 'No risk if mother is HBeAg negative'], 'Give vaccine and HBIG.'),
  Q(16, 'Pathology', 'Long slender microvilli on electron microscopy distinguish which tumor?', 'Mesothelioma', ['Adenocarcinoma', 'Squamous cell carcinoma', 'Sarcoma'], 'Calretinin positive.'),
  Q(17, 'Pharmacology', 'After benzodiazepines in status epilepticus, which drug is added to prevent recurrence?', 'Phenytoin or fosphenytoin', ['Ethosuximide', 'Carbamazepine', 'Gabapentin'], 'Long-acting.'),
  Q(18, 'Pharmacology', 'Nitrates relax smooth muscle through which second messenger?', 'cGMP', ['cAMP', 'IP3', 'Calcium'], 'Mimic nitric oxide.'),
  Q(19, 'Pathology', 'Gallbladder inflammation without stones in an ICU patient?', 'Acalculous cholecystitis', ['Biliary colic', 'Cholangitis', 'Gallbladder cancer'], 'Ischemia and stasis.'),
  Q(20, 'Pharmacology', 'Envelope-shaped calcium oxalate crystals and anion gap acidosis after antifreeze ingestion?', 'Ethylene glycol', ['Methanol', 'Isopropanol', 'Salicylate'], 'Treat with fomepizole.'),
  Q(21, 'Pathology', 'Which colon areas are watershed zones prone to ischemia?', 'Splenic flexure and rectosigmoid junction', ['Cecum and ascending colon', 'Rectum', 'Hepatic flexure'], 'Hypotension.'),
  Q(22, 'Microbiology', 'Which agar is used to grow Corynebacterium diphtheriae?', 'Cystine-tellurite agar', ['Bordet-Gengou', 'Thayer-Martin', 'MacConkey'], 'Black colonies.'),
  Q(23, 'Microbiology', 'Migratory polyarthritis, tenosynovitis and pustules in a young adult?', 'Disseminated gonococcal infection', ['Reactive arthritis', 'Rheumatoid arthritis', 'Lyme disease'], 'Ceftriaxone.'),
  Q(24, 'Pharmacology', 'Slow acetylators are at higher risk of toxicity from which drugs?', 'Isoniazid, hydralazine, procainamide', ['Warfarin and phenytoin', 'Digoxin', 'Lithium'], 'N-acetyltransferase.'),
  Q(25, 'Immunology', 'Chronic rejection of a lung transplant causes what?', 'Bronchiolitis obliterans', ['Pulmonary fibrosis', 'Emphysema', 'Lung abscess'], 'Fibrosis of small airways.'),
  Q(26, 'Cardiology', 'Hypotension, JVD and muffled heart sounds is which triad?', 'Beck triad (tamponade)', ['Virchow triad', 'Cushing triad', 'Charcot triad'], 'Pulsus paradoxus.'),
  Q(27, 'Endocrinology', 'TNF-α causes insulin resistance by phosphorylating IRS-1 on which residues?', 'Serine and threonine', ['Tyrosine', 'Histidine', 'Arginine'], 'Blocks tyrosine signaling.'),
  Q(28, 'Pathology', 'A tumor with no resemblance to its tissue of origin is called what?', 'Anaplastic', ['Well differentiated', 'Metaplastic', 'Hyperplastic'], 'Poor prognosis.'),
  Q(29, 'Cardiology', 'Hypertrophic cardiomyopathy usually involves mutations in which protein?', 'β-myosin heavy chain', ['Dystrophin', 'Titin only', 'Desmin'], 'Autosomal dominant.'),
  Q(30, 'Anatomy', 'Voice fatigue and loss of high pitch after thyroidectomy injures which nerve?', 'External branch of superior laryngeal nerve', ['Recurrent laryngeal nerve', 'Vagus trunk', 'Hypoglossal nerve'], 'Cricothyroid.'),
  Q(31, 'Pathology', 'Most intracranial schwannomas arise where?', 'Cerebellopontine angle (CN VIII)', ['Spinal cord', 'Optic nerve', 'Trigeminal ganglion'], 'Hearing loss and tinnitus.'),
  Q(32, 'Pharmacology', 'Which drugs lower the seizure threshold?', 'Bupropion, isoniazid and imipenem', ['Valproate and lamotrigine', 'Benzodiazepines', 'Gabapentin'], 'Also tramadol.'),
  Q(33, 'Pharmacology', 'Benztropine is avoided in which patients?', 'Those with BPH or angle-closure glaucoma', ['Those with asthma', 'Those with diarrhea', 'Those with bradycardia'], 'Antimuscarinic.'),
  Q(34, 'Anatomy', 'Which structure runs with the ovarian vessels and is at risk during oophorectomy?', 'Ureter (near the suspensory ligament)', ['Femoral nerve', 'Obturator artery', 'Uterine artery'], 'Infundibulopelvic ligament.'),
  Q(35, 'Pathology', 'Most common site of distant lung cancer metastasis?', 'Adrenal glands', ['Liver only', 'Kidney', 'Spleen'], 'Also brain and bone.'),
  Q(36, 'Physiology', 'Carotid massage slows tachycardia by what?', 'Raising baroreceptor firing and vagal tone, slowing AV conduction', ['Lowering vagal tone', 'Blocking β1 receptors', 'Blocking sodium channels'], 'For SVT.'),
  Q(37, 'Pharmacology', 'Enfuvirtide blocks which HIV protein?', 'gp41', ['gp120', 'Reverse transcriptase', 'Integrase'], 'Fusion inhibitor.'),
  Q(38, 'Pharmacology', 'Mifepristone acts how?', 'Progesterone receptor antagonist', ['Prostaglandin analog', 'Estrogen agonist', 'GnRH antagonist'], 'Combined with misoprostol.'),
  Q(39, 'Immunology', 'Recurrent infections with high IgM and no IgG or IgA. Defect?', 'CD40 ligand (hyper-IgM syndrome)', ['BTK', 'ADA', 'WAS'], 'No class switching.'),
  Q(40, 'Rheumatology', 'Diffuse pain with multiple tender points in a young woman with normal labs?', 'Fibromyalgia', ['Polymyositis', 'Polymyalgia rheumatica', 'Rheumatoid arthritis'], 'Sleep disturbance.'),
  Q(41, 'Pharmacology', 'Why should patients on levodopa alone avoid vitamin B6?', 'It increases peripheral decarboxylation of levodopa', ['It blocks dopamine receptors', 'It inhibits MAO', 'It causes neuropathy'], 'Carbidopa prevents this.'),
  Q(42, 'Pathology', 'Which marker identifies angiosarcoma?', 'CD31', ['CD20', 'CD117', 'S-100'], 'Endothelial origin.'),
  Q(43, 'Biochemistry', 'Sucrose is composed of what?', 'Glucose and fructose', ['Glucose and galactose', 'Glucose and glucose', 'Fructose and galactose'], 'Lactose is glucose plus galactose.'),
  Q(44, 'Neurology', 'The afferent limb of the corneal reflex is carried by which nerve?', 'Nasociliary branch of V1', ['Facial nerve', 'Optic nerve', 'V2'], 'Efferent is CN VII.'),
  Q(45, 'Biochemistry', 'Which enzyme converts norepinephrine to epinephrine and is induced by cortisol?', 'PNMT', ['Dopamine β-hydroxylase', 'Tyrosine hydroxylase', 'COMT'], 'Adrenal medulla.'),
  Q(46, 'Cardiology', 'Which maneuver increases the murmur of hypertrophic cardiomyopathy?', 'Valsalva or standing', ['Squatting', 'Handgrip', 'Leg raise'], 'Less preload worsens obstruction.'),
  Q(47, 'Endocrinology', 'Growth hormone mainly promotes growth through which hormone?', 'IGF-1 from the liver', ['Insulin', 'Somatostatin', 'Thyroxine'], 'Acts on growth plates.'),
  Q(48, 'Pharmacology', 'Restlessness and inability to sit still after starting haloperidol?', 'Akathisia', ['Acute dystonia', 'Tardive dyskinesia', 'Parkinsonism'], 'Treat with propranolol.'),
  Q(49, 'Pharmacology', 'Cholestyramine can worsen which lipid level?', 'Triglycerides', ['LDL', 'HDL', 'Lp(a)'], 'Avoid in hypertriglyceridemia.'),
  Q(50, 'Pathology', 'Eggshell calcification of hilar nodes indicates what?', 'Silicosis', ['Asbestosis', 'Sarcoidosis', 'Berylliosis'], 'Foundry workers, sandblasters.'),
  Q(51, 'Pathology', 'Most common benign lung tumor (popcorn calcification)?', 'Hamartoma', ['Carcinoid', 'Adenoma', 'Lipoma'], 'Cartilage and fat.'),
  Q(52, 'Pathology', 'Appendicitis usually starts with what?', 'Luminal obstruction by a fecalith or lymphoid hyperplasia', ['Bacterial invasion of normal appendix', 'Ischemia', 'Torsion'], 'Periumbilical pain moves to McBurney point.'),
  Q(53, 'Cardiology', 'A rise in JVP on inspiration is called what?', 'Kussmaul sign', ['Pulsus paradoxus', 'Hepatojugular reflux', 'Cannon a waves'], 'Constrictive pericarditis.'),
  Q(54, 'Cardiology', 'Mid-systolic click followed by a late systolic murmur?', 'Mitral valve prolapse', ['Aortic stenosis', 'Mitral stenosis', 'HCM'], 'Myxomatous degeneration.'),
  Q(55, 'Pathology', 'Most important modifiable risk factor for pancreatic cancer?', 'Smoking', ['Alcohol', 'Gallstones', 'Obesity only'], 'Also chronic pancreatitis.'),
  Q(56, 'Embryology', 'Most common cause of a raised maternal serum AFP?', 'Incorrect gestational dating', ['Neural tube defect', 'Twins', 'Abdominal wall defect'], 'Confirm with ultrasound.'),
  Q(57, 'Pathology', 'Most common complication of acute pancreatitis weeks later?', 'Pseudocyst', ['Abscess', 'Pancreatic cancer', 'Diabetes'], 'Lined by granulation tissue, not epithelium.'),
  Q(58, 'Biochemistry', 'In homocystinuria due to cystathionine synthase deficiency, which amino acid becomes essential?', 'Cysteine', ['Methionine', 'Tyrosine', 'Arginine'], 'Cannot be made from methionine.'),
  Q(59, 'Cardiology', 'Plaque rupture with occlusive thrombus causes what?', 'Transmural MI', ['Stable angina', 'Prinzmetal angina', 'Subendocardial MI only'], 'Stable angina comes from fixed >75% stenosis.'),
  Q(60, 'Pharmacology', 'Caspofungin inhibits synthesis of what?', 'β-glucan in the fungal cell wall', ['Ergosterol', 'Chitin', 'Fungal DNA'], 'Echinocandin.'),
];
