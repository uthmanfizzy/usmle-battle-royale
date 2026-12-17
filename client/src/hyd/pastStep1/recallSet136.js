/**
 * Past Step 1 · Recall set 136: Study notes from 4.pdf pages 419-421: UWorld bullet notes part 7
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

export const RECALL_SET_136 = [
  Q(1, 'Pathology', 'Colon cancer arising in ulcerative colitis differs from sporadic cancer how?', 'Younger patients, flat dysplasia, often multifocal', ['Older patients only', 'Always from polyps', 'Right side only'], 'Surveillance colonoscopy.'),
  Q(2, 'Pathology', 'Why does an intestinal carcinoid without metastases not cause carcinoid syndrome?', 'The liver inactivates serotonin from portal blood', ['It secretes no serotonin', 'Serotonin is excreted by the kidney', 'Gut neurons absorb it'], 'Liver metastases bypass this.'),
  Q(3, 'Pathology', 'Which stage of lobar pneumonia comes first?', 'Congestion', ['Red hepatization', 'Gray hepatization', 'Resolution'], 'Vascular dilation, bacteria-rich exudate.'),
  Q(4, 'Pathology', 'Polyarteritis nodosa is associated with which infection?', 'Hepatitis B', ['Hepatitis C', 'HIV', 'Strep throat'], 'Spares the lungs; ANCA negative.'),
  Q(5, 'Pathology', 'PAS-positive globules in periportal hepatocytes indicate what?', 'Alpha-1 antitrypsin deficiency', ['Glycogen storage disease', 'Wilson disease', 'Hepatitis B'], 'Misfolded Z protein.'),
  Q(6, 'Pathology', 'Hemosiderin-laden macrophages in the lungs (heart failure cells) indicate what?', 'Left heart failure with pulmonary congestion', ['Pneumonia', 'Asbestosis', 'Pulmonary embolism'], 'Prussian blue positive.'),
  Q(7, 'Neurology', 'Subacute cerebellar ataxia in a woman later found to have ovarian cancer?', 'Paraneoplastic cerebellar degeneration (anti-Yo)', ['Wernicke encephalopathy', 'Multiple sclerosis', 'Cerebellar metastasis'], 'Purkinje cell antibodies.'),
  Q(8, 'Physiology', 'Demyelination in MS lowers which axonal property?', 'Length (space) constant', ['Time constant', 'Resting potential', 'Threshold'], 'Signals decay faster.'),
  Q(9, 'Immunology', 'Class switching to IgE is driven by which cytokines?', 'IL-4 and IL-13', ['IL-2 and IFN-γ', 'IL-10', 'IL-17'], 'Th2.'),
  Q(10, 'Neurology', 'Sudden painless monocular blindness with a cherry-red macula?', 'Central retinal artery occlusion', ['Central retinal vein occlusion', 'Retinal detachment', 'Optic neuritis'], 'Pale retina.'),
  Q(11, 'Biochemistry', 'In essential fructosuria, how is fructose metabolized?', 'Hexokinase converts it to fructose-6-phosphate', ['Aldolase B', 'Fructokinase', 'Glucokinase'], 'Benign; fructokinase deficiency.'),
  Q(12, 'Biochemistry', 'Hyperammonemia with low citrulline and no orotic aciduria suggests which defect?', 'Carbamoyl phosphate synthetase I or NAG synthase deficiency', ['OTC deficiency', 'Arginase deficiency', 'Argininosuccinate lyase deficiency'], 'OTC deficiency raises orotic acid.'),
  Q(13, 'Neurology', 'Light in the injured eye causes no constriction of either pupil, but light in the normal eye constricts both. Lesion?', 'Optic nerve of the injured eye', ['Oculomotor nerve', 'Edinger-Westphal nucleus', 'Optic chiasm'], 'Afferent pupillary defect.'),
  Q(14, 'Cardiology', 'ST elevation in II, III and aVF indicates occlusion of which artery?', 'Right coronary artery', ['LAD', 'Left circumflex', 'Left main'], 'Inferior MI.'),
  Q(15, 'Cardiology', 'ST elevation in V1-V4 indicates occlusion of which artery?', 'LAD', ['RCA', 'Left circumflex', 'Posterior descending'], 'Anteroseptal MI.'),
  Q(16, 'Pharmacology', 'Combining statins with fibrates raises the risk of what?', 'Myopathy', ['Hypoglycemia', 'Bleeding', 'Pancreatitis'], 'Especially gemfibrozil.'),
  Q(17, 'Pathology', 'Which markers confirm small cell lung carcinoma?', 'Chromogranin, synaptophysin, neuron-specific enolase', ['Cytokeratin 7 and TTF-1 only', 'CD20', 'Desmin'], 'Neuroendocrine.'),
  Q(18, 'Neurology', 'Episodic vertigo, tinnitus and fluctuating hearing loss?', 'Ménière disease', ['Acoustic neuroma', 'BPPV', 'Labyrinthitis'], 'Endolymphatic hydrops.'),
  Q(19, 'Immunology', 'Goodpasture antibodies target which protein?', 'α3 chain of type IV collagen', ['Type I collagen', 'Laminin', 'Fibrillin'], 'Linear IgG.'),
  Q(20, 'Pathology', 'NSAID-induced acute renal injury mainly affects which compartment?', 'Interstitium', ['Glomeruli', 'Renal arteries', 'Collecting system'], 'Also minimal change disease.'),
  Q(21, 'Endocrinology', 'β-endorphin and ACTH come from which precursor?', 'POMC', ['Proinsulin', 'Prepro-enkephalin', 'Prodynorphin'], 'Also MSH.'),
  Q(22, 'Genetics', 'Sarcomas, breast cancer, brain tumors and adrenal carcinoma in a young family?', 'Li-Fraumeni syndrome (TP53)', ['Lynch syndrome', 'MEN1', 'NF1'], 'Autosomal dominant.'),
  Q(23, 'Pharmacology', 'Which drug blocks aldosterone without antiandrogen effects?', 'Eplerenone', ['Spironolactone', 'Amiloride', 'Triamterene'], 'No gynecomastia.'),
  Q(24, 'Neurology', 'Personality change and language problems with frontotemporal atrophy?', 'Frontotemporal dementia (Pick disease)', ['Alzheimer disease', 'Lewy body dementia', 'Vascular dementia'], 'Tau-positive Pick bodies.'),
  Q(25, 'Pathology', 'Muddy-brown granular casts indicate what?', 'Acute tubular necrosis', ['Glomerulonephritis', 'Pyelonephritis', 'Nephrotic syndrome'], 'Ischemic or toxic.'),
  Q(26, 'Pathology', 'Which conditions cause renal papillary necrosis?', 'Sickle cell disease, diabetes, analgesics and pyelonephritis', ['Lupus and vasculitis', 'Minimal change disease', 'Alport syndrome'], 'Flank pain and hematuria.'),
  Q(27, 'Pathology', 'Which colon adenoma has the highest malignant potential?', 'Villous adenoma', ['Tubular adenoma', 'Hyperplastic polyp', 'Juvenile polyp'], 'Size also matters.'),
  Q(28, 'Pharmacology', 'Which drug protects kidneys from cisplatin?', 'Amifostine', ['Mesna', 'Leucovorin', 'Dexrazoxane'], 'Free radical scavenger.'),
  Q(29, 'Biochemistry', 'RAS is what type of protein?', 'Small monomeric GTPase', ['Receptor tyrosine kinase', 'Transcription factor', 'Serine kinase'], 'Upstream of MAP kinase.'),
];
