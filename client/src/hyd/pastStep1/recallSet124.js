/**
 * Past Step 1 · Recall set 124: Study notes from 4.pdf pages 164-168: neuro and most-common list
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

export const RECALL_SET_124 = [
  Q(1, 'Neurology', 'Floppy infant with tongue fasciculations and absent reflexes. Diagnosis?', 'Spinal muscular atrophy type 1 (Werdnig-Hoffmann)', ['Duchenne muscular dystrophy', 'Infant botulism', 'Myasthenia gravis'], 'Anterior horn cell loss (SMN1).'),
  Q(2, 'Neurology', 'B12 deficiency damages which spinal cord tracts?', 'Dorsal columns and lateral corticospinal tracts', ['Anterior horns only', 'Spinothalamic tracts only', 'Dorsal roots only'], 'Subacute combined degeneration.'),
  Q(3, 'Neurology', 'Which disease has both UMN and LMN signs without sensory loss?', 'ALS', ['Multiple sclerosis', 'Guillain-Barré', 'Polio'], 'Riluzole.'),
  Q(4, 'Neurology', 'Anterior spinal artery occlusion spares which modality?', 'Vibration and proprioception', ['Pain and temperature', 'Motor function', 'Bladder control'], 'Dorsal columns are supplied by posterior spinal arteries.'),
  Q(5, 'Neurology', 'Which hypothalamic nucleus controls circadian rhythm?', 'Suprachiasmatic nucleus', ['Ventromedial nucleus', 'Arcuate nucleus', 'Paraventricular nucleus'], 'Drives melatonin release.'),
  Q(6, 'Neurology', 'A lesion of the ventromedial hypothalamus causes what?', 'Hyperphagia and obesity', ['Anorexia', 'Hyperthermia', 'Insomnia'], 'Satiety center.'),
  Q(7, 'Neurology', 'A lesion of the lateral hypothalamus causes what?', 'Anorexia and starvation', ['Obesity', 'Diabetes insipidus', 'Rage'], 'Hunger center.'),
  Q(8, 'Neurology', 'Dopamine from which hypothalamic nucleus inhibits prolactin?', 'Arcuate nucleus', ['Supraoptic nucleus', 'Suprachiasmatic nucleus', 'Lateral nucleus'], 'Tuberoinfundibular pathway.'),
  Q(9, 'Hematology', 'Acanthocytes with fat malabsorption and ataxia in a child?', 'Abetalipoproteinemia', ['Lead poisoning', 'Hereditary spherocytosis', 'Liver disease only'], 'MTP deficiency; no ApoB.'),
  Q(10, 'Pathology', 'Most common adrenal medullary tumor in children?', 'Neuroblastoma', ['Pheochromocytoma', 'Wilms tumor', 'Adrenal carcinoma'], 'N-myc amplification.'),
  Q(11, 'Microbiology', 'Most common cause of sporadic severe viral encephalitis?', 'HSV-1', ['West Nile virus', 'Enterovirus', 'Rabies'], 'Temporal lobe involvement.'),
  Q(12, 'Microbiology', 'Most common cause of bacterial meningitis in neonates?', 'Group B Streptococcus', ['N. meningitidis', 'Hib', 'S. pneumoniae'], 'Then E. coli and Listeria.'),
  Q(13, 'Microbiology', 'Most common cause of bacterial meningitis in older adults?', 'Streptococcus pneumoniae', ['N. meningitidis', 'Hib', 'Group B strep'], 'Listeria also in elderly.'),
  Q(14, 'Pathology', 'Most common benign liver tumor?', 'Cavernous hemangioma', ['Hepatic adenoma', 'Focal nodular hyperplasia', 'Hamartoma'], 'Avoid biopsy.'),
  Q(15, 'Pathology', 'Most common benign breast tumor in young women?', 'Fibroadenoma', ['Intraductal papilloma', 'Phyllodes tumor', 'Lipoma'], 'Mobile, rubbery.'),
  Q(16, 'Pathology', 'Most common tumor of the uterus?', 'Leiomyoma', ['Endometrial carcinoma', 'Leiomyosarcoma', 'Adenomyosis'], 'Estrogen-sensitive.'),
  Q(17, 'Pathology', 'Most common malignant brain tumor in children (posterior fossa, cerebellum)?', 'Medulloblastoma', ['Glioblastoma', 'Meningioma', 'Craniopharyngioma'], 'Homer-Wright rosettes.'),
  Q(18, 'Pathology', 'Most common primary malignant brain tumor in adults?', 'Glioblastoma', ['Meningioma', 'Schwannoma', 'Oligodendroglioma'], 'Pseudopalisading necrosis.'),
  Q(19, 'Microbiology', 'Most common cause of acute bacterial endocarditis?', 'Staphylococcus aureus', ['Viridans streptococci', 'Enterococcus', 'Strep bovis'], 'Destroys normal valves.'),
  Q(20, 'Microbiology', 'Most common cause of subacute endocarditis on damaged valves?', 'Viridans streptococci', ['Staphylococcus aureus', 'Pseudomonas', 'Candida'], 'Dextran production.'),
  Q(21, 'Microbiology', 'Endocarditis in IV drug users most often affects which valve?', 'Tricuspid', ['Mitral', 'Aortic', 'Pulmonic'], 'S. aureus.'),
  Q(22, 'Pathology', 'Most common primary cardiac tumor in adults?', 'Myxoma', ['Rhabdomyoma', 'Angiosarcoma', 'Lipoma'], 'Left atrium; ball-valve obstruction.'),
  Q(23, 'Pathology', 'Cardiac rhabdomyoma in a child is associated with which syndrome?', 'Tuberous sclerosis', ['NF1', 'Down syndrome', 'Marfan syndrome'], 'Most common pediatric cardiac tumor.'),
  Q(24, 'Pharmacology', 'Which chemotherapy drug causes dilated cardiomyopathy?', 'Doxorubicin', ['Bleomycin', 'Vincristine', 'Cisplatin'], 'Dexrazoxane protects.'),
  Q(25, 'Pharmacology', 'Long-term cyclophosphamide raises the risk of which bladder cancer?', 'Transitional cell carcinoma', ['Squamous cell carcinoma', 'Adenocarcinoma', 'Small cell carcinoma'], 'Also hemorrhagic cystitis; mesna protects.'),
  Q(26, 'Endocrinology', 'Most common cause of congenital adrenal hyperplasia?', '21-hydroxylase deficiency', ['11β-hydroxylase deficiency', '17α-hydroxylase deficiency', '3β-HSD deficiency'], 'Salt wasting and virilization.'),
  Q(27, 'Endocrinology', 'Which CAH form causes virilization with hypertension?', '11β-hydroxylase deficiency', ['21-hydroxylase deficiency', '17α-hydroxylase deficiency', 'StAR deficiency'], '11-deoxycorticosterone excess.'),
  Q(28, 'Endocrinology', 'Most common cause of Cushing syndrome overall?', 'Exogenous glucocorticoids', ['Pituitary adenoma', 'Adrenal adenoma', 'Ectopic ACTH'], 'Low ACTH.'),
  Q(29, 'Endocrinology', 'Most common cause of primary adrenal insufficiency in developed countries?', 'Autoimmune adrenalitis', ['Tuberculosis', 'Metastases', 'Hemorrhage'], 'TB is common in developing countries.'),
  Q(30, 'Pathology', 'Most common cause of death in diabetics?', 'Myocardial infarction', ['Renal failure', 'Infection', 'Ketoacidosis'], 'Accelerated atherosclerosis.'),
  Q(31, 'Endocrinology', 'Most common cause of hypoparathyroidism?', 'Thyroid or neck surgery', ['Autoimmune', 'DiGeorge syndrome', 'Magnesium excess'], 'Inadvertent gland removal.'),
  Q(32, 'Genetics', 'Most common inherited cause of intellectual disability?', 'Fragile X syndrome', ['Down syndrome', 'PKU', 'Rett syndrome'], 'Down is the most common genetic cause overall.'),
  Q(33, 'Microbiology', 'Which Chlamydia serotypes cause trachoma?', 'A-C', ['D-K', 'L1-L3', 'All serotypes'], 'Leading infectious cause of blindness.'),
  Q(34, 'Microbiology', 'Which Chlamydia serotypes cause genital infection?', 'D-K', ['A-C', 'L1-L3', 'TWAR'], 'L1-L3 cause LGV.'),
  Q(35, 'Pathology', 'Most common cause of SIADH from a tumor?', 'Small cell lung carcinoma', ['Squamous cell lung carcinoma', 'Adenocarcinoma', 'Renal cell carcinoma'], 'Hyponatremia.'),
  Q(36, 'Pathology', 'Most common tumor of the appendix?', 'Carcinoid tumor', ['Adenocarcinoma', 'Mucocele', 'Lymphoma'], 'Syndrome only with liver metastases.'),
  Q(37, 'Cardiology', 'Most common congenital heart defect?', 'VSD', ['ASD', 'PDA', 'Tetralogy of Fallot'], 'Membranous part.'),
  Q(38, 'Cardiology', 'Most common cause of early cyanotic heart disease overall?', 'Tetralogy of Fallot', ['VSD', 'ASD', 'Coarctation'], 'Transposition is most common in newborns.'),
  Q(39, 'Neurology', 'Internuclear ophthalmoplegia in a young woman is due to a lesion of what?', 'Medial longitudinal fasciculus', ['Abducens nucleus', 'Oculomotor nerve', 'Optic chiasm'], 'Classic for MS.'),
  Q(40, 'Pathology', 'Most common type of esophageal cancer worldwide?', 'Squamous cell carcinoma', ['Adenocarcinoma', 'Leiomyosarcoma', 'Small cell carcinoma'], 'Adenocarcinoma dominates in the US.'),
  Q(41, 'Microbiology', 'Most common form of tularemia?', 'Ulceroglandular', ['Pneumonic', 'Typhoidal', 'Oculoglandular'], 'Tick or rabbit exposure.'),
  Q(42, 'Pathology', 'Most common testicular germ cell tumor?', 'Seminoma', ['Yolk sac tumor', 'Embryonal carcinoma', 'Choriocarcinoma'], 'Radiosensitive.'),
  Q(43, 'Pathology', 'Most common gynecologic malignancy in the US?', 'Endometrial carcinoma', ['Ovarian carcinoma', 'Cervical carcinoma', 'Vulvar carcinoma'], 'Postmenopausal bleeding.'),
  Q(44, 'Cardiology', 'Most commonly affected valve in rheumatic heart disease?', 'Mitral', ['Aortic', 'Tricuspid', 'Pulmonic'], 'Mitral stenosis.'),
  Q(45, 'Endocrinology', 'Most common functioning pituitary adenoma?', 'Prolactinoma', ['Somatotroph adenoma', 'Corticotroph adenoma', 'Thyrotroph adenoma'], 'Treat with cabergoline.'),
  Q(46, 'Pathology', 'ADPKD is associated with which intracranial lesion?', 'Berry aneurysm', ['Arteriovenous malformation', 'Meningioma', 'Hemangioblastoma'], 'PKD1 on chromosome 16.'),
  Q(47, 'Endocrinology', 'Most common pancreatic islet cell tumor?', 'Insulinoma', ['Gastrinoma', 'Glucagonoma', 'VIPoma'], 'Whipple triad.'),
  Q(48, 'Pathology', 'Where do most childhood brain tumors arise?', 'Below the tentorium (posterior fossa)', ['Above the tentorium', 'Spinal cord', 'Pituitary'], 'Adults are supratentorial.'),
  Q(49, 'Pathology', 'Most common lung tumors overall are what?', 'Metastases', ['Adenocarcinoma', 'Squamous cell carcinoma', 'Hamartoma'], 'Multiple nodules.'),
  Q(50, 'Pathology', 'Most common cause of cancer death in women?', 'Lung cancer', ['Breast cancer', 'Colon cancer', 'Ovarian cancer'], 'Breast is most common by incidence.'),
  Q(51, 'Pathology', 'Most common cause of nephrotic syndrome in children?', 'Minimal change disease', ['FSGS', 'Membranous nephropathy', 'MPGN'], 'Responds to steroids.'),
  Q(52, 'Pathology', 'Most common neoplastic colon polyp?', 'Tubular adenoma', ['Villous adenoma', 'Hyperplastic polyp', 'Hamartomatous polyp'], 'Villous has the highest malignant risk.'),
  Q(53, 'Pathology', 'Most common ovarian malignancy?', 'Serous cystadenocarcinoma', ['Mucinous cystadenocarcinoma', 'Dysgerminoma', 'Granulosa cell tumor'], 'Psammoma bodies.'),
  Q(54, 'Pathology', 'Most common benign salivary gland tumor?', 'Pleomorphic adenoma', ['Warthin tumor', 'Mucoepidermoid carcinoma', 'Acinic cell tumor'], 'Parotid; recurs if incompletely excised.'),
  Q(55, 'Endocrinology', 'Most common cause of primary hyperparathyroidism?', 'Parathyroid adenoma', ['Parathyroid hyperplasia', 'Parathyroid carcinoma', 'MEN2A'], 'Hypercalcemia found incidentally.'),
  Q(56, 'Endocrinology', 'Secondary hyperparathyroidism most often results from what?', 'Chronic kidney disease', ['Parathyroid adenoma', 'Vitamin D excess', 'Lithium'], 'Low calcium, high phosphate.'),
  Q(57, 'Pathology', 'Wilms tumor is associated with deletion on which chromosome?', '11p (WT1)', ['13q', '17p', '3p'], 'WAGR syndrome.'),
  Q(58, 'Pathology', 'Most common site of colonic diverticula?', 'Sigmoid colon', ['Cecum', 'Transverse colon', 'Rectum'], 'High intraluminal pressure.'),
  Q(59, 'Neurology', 'Contralateral face/arm weakness with aphasia indicates which artery?', 'Middle cerebral artery', ['Anterior cerebral artery', 'Posterior cerebral artery', 'Basilar artery'], 'Most common embolic stroke site.'),
  Q(60, 'Pathology', 'Most common skin cancer?', 'Basal cell carcinoma', ['Squamous cell carcinoma', 'Melanoma', 'Merkel cell carcinoma'], 'Pearly papules; rarely metastasizes.'),
  Q(61, 'Pathology', 'Most common hereditary cause of fatal lung disease in Caucasians?', 'Cystic fibrosis', ['Alpha-1 antitrypsin deficiency', 'Kartagener syndrome', 'Sickle cell disease'], 'CFTR on chromosome 7.'),
  Q(62, 'Pathology', 'Most common carcinoid site and how is it treated symptomatically?', 'Small intestine; octreotide', ['Stomach; PPIs', 'Lung; steroids', 'Colon; surgery only'], 'Somatostatin analog.'),
  Q(63, 'Pathology', 'Hodgkin lymphoma subtype more common in young women?', 'Nodular sclerosis', ['Mixed cellularity', 'Lymphocyte depleted', 'Lymphocyte rich'], 'Lacunar cells; mediastinal mass.'),
  Q(64, 'Pathology', 'Most common peptic ulcer location associated with blood group O?', 'Duodenum', ['Gastric fundus', 'Esophagus', 'Jejunum'], 'Gastric ulcers are on the lesser curvature.'),
  Q(65, 'Pathology', 'Most common type of non-Hodgkin lymphoma in adults?', 'Diffuse large B-cell lymphoma', ['Follicular lymphoma', 'Burkitt lymphoma', 'Mantle cell lymphoma'], 'Aggressive.'),
];
