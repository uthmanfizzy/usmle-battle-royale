/**
 * Past Step 1 · Recall set 122: Study notes from 4.pdf pages 157-159: eponymous disease list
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

export const RECALL_SET_122 = [
  Q(1, 'Pathology', 'Polyostotic fibrous dysplasia, precocious puberty and café-au-lait spots in a girl. Diagnosis?', 'McCune-Albright syndrome', ['Neurofibromatosis type 1', 'Tuberous sclerosis', 'Peutz-Jeghers syndrome'], 'Mosaic GNAS activating mutation.'),
  Q(2, 'Pathology', 'Hereditary nephritis with sensorineural deafness and eye problems. Diagnosis?', 'Alport syndrome', ['Goodpasture syndrome', 'IgA nephropathy', 'Fabry disease'], 'Type IV collagen defect.'),
  Q(3, 'Neurology', 'Pupils that accommodate but do not react to light are pathognomonic for what?', 'Tertiary (neuro)syphilis', ['Diabetes', 'Multiple sclerosis', 'Horner syndrome'], 'Argyll Robertson pupil.'),
  Q(4, 'Pathology', 'Chiari II malformation is classically associated with which defect?', 'Lumbosacral myelomeningocele', ['Holoprosencephaly', 'Anencephaly', 'Syringomyelia only'], 'Cerebellar tonsil and vermis herniation with hydrocephalus.'),
  Q(5, 'Physiology', 'Bartter syndrome resembles chronic use of which diuretic?', 'Loop diuretic', ['Thiazide', 'Amiloride', 'Spironolactone'], 'NKCC2 defect; hypokalemic alkalosis, high renin.'),
  Q(6, 'Neurology', 'A lower motor neuron facial nerve palsy differs from a UMN lesion how?', 'It affects the whole half of the face including the forehead', ['It spares the forehead', 'It affects both sides', 'It spares the mouth'], 'UMN lesions spare the forehead.'),
  Q(7, 'Hematology', 'Large platelets with defective adhesion due to missing GpIb. Diagnosis?', 'Bernard-Soulier syndrome', ['Glanzmann thrombasthenia', 'von Willebrand disease', 'ITP'], 'Glanzmann is GpIIb/IIIa (aggregation).'),
  Q(8, 'Neurology', 'Most common site of berry aneurysm?', 'Anterior communicating artery', ['Basilar artery', 'Middle cerebral artery', 'Posterior inferior cerebellar artery'], 'Associated with ADPKD.'),
  Q(9, 'Microbiology', 'Recrudescence of epidemic typhus years later is called what?', 'Brill-Zinsser disease', ['Rocky Mountain spotted fever', 'Scrub typhus', 'Q fever'], 'Rickettsia prowazekii.'),
  Q(10, 'Neurology', 'Spinal cord hemisection causes contralateral loss of which sensation?', 'Pain and temperature', ['Vibration', 'Proprioception', 'Motor power'], 'Brown-Séquard: ipsilateral weakness and dorsal column loss.'),
  Q(11, 'Pathology', 'Hepatic vein thrombosis with abdominal pain, hepatomegaly and ascites. Diagnosis?', 'Budd-Chiari syndrome', ['Portal vein thrombosis', 'Right heart failure', 'Cirrhosis'], 'Nutmeg liver; polycythemia vera is a cause.'),
  Q(12, 'Pathology', 'Segmental thrombosing vasculitis of the limbs in a young male smoker. Diagnosis?', 'Thromboangiitis obliterans (Buerger disease)', ['Polyarteritis nodosa', 'Takayasu arteritis', 'Raynaud disease'], 'Stop smoking.'),
  Q(13, 'Pathology', 'Which translocation is classic for Burkitt lymphoma?', 't(8;14)', ['t(14;18)', 't(11;14)', 't(9;22)'], 'c-MYC; starry-sky pattern.'),
  Q(14, 'Physiology', 'Decompression sickness is caused by bubbles of which gas?', 'Nitrogen', ['Oxygen', 'Carbon dioxide', 'Helium'], 'Rapid ascent.'),
  Q(15, 'Immunology', 'Albinism, peripheral neuropathy and recurrent pyogenic infections. Defect?', 'Microtubule polymerization (LYST gene)', ['NADPH oxidase', 'CD18', 'BTK'], 'Chédiak-Higashi; giant granules.'),
  Q(16, 'Physiology', 'Hypertension, hypokalemia and low renin suggests what?', 'Primary hyperaldosteronism', ['Renal artery stenosis', 'Bartter syndrome', 'Secondary hyperaldosteronism'], 'Conn syndrome.'),
  Q(17, 'Biochemistry', 'Cori disease (type III glycogenosis) lacks which enzyme?', 'Debranching enzyme', ['Glucose-6-phosphatase', 'Muscle phosphorylase', 'Acid maltase'], 'Limit dextrin accumulates.'),
  Q(18, 'Biochemistry', 'Which unconjugated hyperbilirubinemia responds to phenobarbital?', 'Crigler-Najjar type II', ['Crigler-Najjar type I', 'Dubin-Johnson', 'Rotor syndrome'], 'Residual UGT activity.'),
  Q(19, 'Pathology', 'Transmural inflammation, skip lesions and granulomas indicate what?', 'Crohn disease', ['Ulcerative colitis', 'Ischemic colitis', 'Pseudomembranous colitis'], 'Fistulas and cobblestoning.'),
  Q(20, 'Pathology', 'Acute gastric ulcer after severe burns?', 'Curling ulcer', ['Cushing ulcer', 'Peptic ulcer', 'Marginal ulcer'], 'Hypovolemia reduces mucosal blood flow.'),
  Q(21, 'Pathology', 'Acute gastric ulcer after head trauma?', 'Cushing ulcer', ['Curling ulcer', 'Dieulafoy lesion', 'Zollinger-Ellison ulcer'], 'Vagal stimulation raises acid.'),
  Q(22, 'Endocrinology', 'Painful thyroid with high ESR after a viral illness?', 'Subacute granulomatous (de Quervain) thyroiditis', ['Hashimoto thyroiditis', 'Riedel thyroiditis', 'Graves disease'], 'Self-limited.'),
  Q(23, 'Embryology', 'DiGeorge syndrome results from failure of which pharyngeal pouches?', '3rd and 4th', ['1st and 2nd', '2nd only', '4th and 6th'], 'Thymus and parathyroid aplasia.'),
  Q(24, 'Cardiology', 'Fibrinous pericarditis weeks after MI is called what?', 'Dressler syndrome', ['Constrictive pericarditis', 'Tamponade', 'Libman-Sacks'], 'Autoimmune.'),
  Q(25, 'Biochemistry', 'Conjugated hyperbilirubinemia with a black liver?', 'Dubin-Johnson syndrome', ['Rotor syndrome', 'Gilbert syndrome', 'Crigler-Najjar'], 'Defective canalicular excretion (MRP2).'),
  Q(26, 'Genetics', 'Rocker-bottom feet, clenched hands, micrognathia and heart defects. Trisomy?', 'Trisomy 18', ['Trisomy 13', 'Trisomy 21', 'Monosomy X'], 'Edwards syndrome.'),
  Q(27, 'Cardiology', 'Late cyanosis from a long-standing VSD reversing to right-to-left is called what?', 'Eisenmenger syndrome', ['Tetralogy of Fallot', 'Transposition', 'Truncus arteriosus'], 'Pulmonary hypertension causes reversal.'),
  Q(28, 'Anatomy', 'Waiter’s tip posture results from injury to which part of the brachial plexus?', 'Upper trunk (C5-C6)', ['Lower trunk', 'Posterior cord', 'Medial cord'], 'Erb palsy.'),
  Q(29, 'Pathology', 'Small round blue cell bone tumor in a boy with t(11;22)?', 'Ewing sarcoma', ['Osteosarcoma', 'Chondrosarcoma', 'Giant cell tumor'], 'Onion-skin periosteum.'),
  Q(30, 'Pathology', 'Rheumatoid arthritis, splenomegaly and neutropenia?', 'Felty syndrome', ['Sjögren syndrome', 'Still disease', 'Caplan syndrome'], 'Recurrent infections.'),
  Q(31, 'Pathology', 'Colon polyps with osteomas and soft tissue tumors?', 'Gardner syndrome', ['Turcot syndrome', 'Peutz-Jeghers', 'Lynch syndrome'], 'APC variant.'),
  Q(32, 'Biochemistry', 'Gaucher disease lacks which enzyme?', 'Glucocerebrosidase', ['Sphingomyelinase', 'Hexosaminidase A', 'Galactocerebrosidase'], 'Crumpled tissue-paper macrophages.'),
  Q(33, 'Hematology', 'Defective platelet aggregation from GpIIb/IIIa deficiency?', 'Glanzmann thrombasthenia', ['Bernard-Soulier', 'von Willebrand disease', 'Hemophilia A'], 'Normal platelet count.'),
  Q(34, 'Endocrinology', 'Graves disease antibodies are directed against what?', 'TSH receptor', ['Thyroid peroxidase', 'Thyroglobulin', 'T4'], 'Stimulating IgG.'),
  Q(35, 'Neurology', 'Ascending weakness with areflexia after a GI infection?', 'Guillain-Barré syndrome', ['Myasthenia gravis', 'ALS', 'Multiple sclerosis'], 'Campylobacter is a classic trigger.'),
  Q(36, 'Pathology', 'Palpable purpura on buttocks and legs, arthralgia, abdominal pain after URI in a child?', 'Henoch-Schönlein purpura (IgA vasculitis)', ['ITP', 'Kawasaki disease', 'Meningococcemia'], 'IgA deposits.'),
  Q(37, 'Neurology', 'Huntington disease mostly atrophies which structure?', 'Caudate nucleus', ['Substantia nigra', 'Cerebellum', 'Hippocampus'], 'CAG repeat on chromosome 4.'),
  Q(38, 'Immunology', 'Cold staphylococcal abscesses, eczema and very high IgE?', 'Hyper-IgE (Job) syndrome', ['Wiskott-Aldrich', 'CGD', 'Chédiak-Higashi'], 'STAT3 defect.'),
  Q(39, 'Microbiology', 'Kaposi sarcoma is caused by which virus?', 'HHV-8', ['EBV', 'HPV', 'CMV'], 'Common in AIDS.'),
  Q(40, 'Pathology', 'Situs inversus, chronic sinusitis, bronchiectasis and infertility. Defect?', 'Dynein arm', ['CFTR', 'Kinesin', 'Fibrillin'], 'Primary ciliary dyskinesia.'),
  Q(41, 'Pathology', 'Fever over 5 days, red lips, conjunctivitis and coronary aneurysms in a child?', 'Kawasaki disease', ['Scarlet fever', 'Measles', 'HSP'], 'IVIG and aspirin.'),
  Q(42, 'Neurology', 'Hyperorality and hypersexuality follow bilateral lesions of which structure?', 'Amygdala', ['Hippocampus', 'Mammillary bodies', 'Hypothalamus'], 'Klüver-Bucy; e.g., HSV encephalitis.'),
  Q(43, 'Pathology', 'Krukenberg tumor of the ovary usually comes from where?', 'Stomach (signet-ring cells)', ['Colon', 'Breast', 'Pancreas'], 'Bilateral ovarian metastases.'),
  Q(44, 'Biochemistry', 'Self-mutilation, gout and intellectual disability in a boy. Deficient enzyme?', 'HGPRT', ['APRT', 'Adenosine deaminase', 'Xanthine oxidase'], 'Lesch-Nyhan.'),
  Q(45, 'Cardiology', 'Sterile vegetations on both sides of valve leaflets in SLE?', 'Libman-Sacks endocarditis', ['Marantic endocarditis', 'Rheumatic heart disease', 'Infective endocarditis'], 'Usually mitral.'),
  Q(46, 'Pathology', 'Mucosal tears at the GE junction after retching?', 'Mallory-Weiss syndrome', ['Boerhaave syndrome', 'Barrett esophagus', 'Zenker diverticulum'], 'Hematemesis; Boerhaave is full-thickness.'),
  Q(47, 'Biochemistry', 'Exercise cramps and myoglobinuria with no lactate rise. Enzyme?', 'Muscle glycogen phosphorylase', ['Debranching enzyme', 'Acid maltase', 'Glucose-6-phosphatase'], 'McArdle disease.'),
  Q(48, 'Embryology', 'Meckel diverticulum is a remnant of what?', 'Vitelline (omphalomesenteric) duct', ['Urachus', 'Allantois', 'Ductus venosus'], 'Rule of 2s; may have gastric tissue.'),
  Q(49, 'Pathology', 'Ovarian fibroma with ascites and hydrothorax?', 'Meigs syndrome', ['Krukenberg tumor', 'Pseudomyxoma peritonei', 'Brenner tumor'], 'Resolves after removal.'),
  Q(50, 'Pathology', 'Giant gastric rugae with protein loss?', 'Ménétrier disease', ['Zollinger-Ellison', 'Linitis plastica', 'H. pylori gastritis'], 'Mucous cell hyperplasia.'),
  Q(51, 'Pathology', 'Medial calcification of the radial artery without obstruction?', 'Mönckeberg medial calcific sclerosis', ['Atherosclerosis', 'Hyaline arteriolosclerosis', 'Takayasu arteritis'], 'Pipestem arteries.'),
  Q(52, 'Endocrinology', 'Pituitary tumor and skin pigmentation after bilateral adrenalectomy for Cushing disease?', 'Nelson syndrome', ['Sheehan syndrome', 'Addison disease', 'MEN1'], 'Loss of cortisol feedback.'),
  Q(53, 'Biochemistry', 'Niemann-Pick disease lacks which enzyme?', 'Sphingomyelinase', ['Glucocerebrosidase', 'Hexosaminidase A', 'Arylsulfatase A'], 'Foamy histiocytes, cherry-red spot.'),
  Q(54, 'Pathology', 'Epistaxis, telangiectasias and GI bleeding inherited dominantly?', 'Hereditary hemorrhagic telangiectasia', ['von Willebrand disease', 'Sturge-Weber', 'Peutz-Jeghers'], 'Osler-Weber-Rendu.'),
  Q(55, 'Pathology', 'Mucocutaneous pigmentation and hamartomatous GI polyps?', 'Peutz-Jeghers syndrome', ['FAP', 'Juvenile polyposis', 'Gardner syndrome'], 'STK11, dominant.'),
  Q(56, 'Pathology', 'Dysphagia, esophageal webs and iron-deficiency anemia?', 'Plummer-Vinson syndrome', ['Achalasia', 'Zenker diverticulum', 'Schatzki ring'], 'Raises esophageal SCC risk.'),
  Q(57, 'Biochemistry', 'Pompe disease lacks which enzyme?', 'Lysosomal acid α-1,4-glucosidase', ['Debranching enzyme', 'Muscle phosphorylase', 'Glucose-6-phosphatase'], 'Cardiomegaly in infants.'),
  Q(58, 'Microbiology', 'Tuberculous osteomyelitis of the spine is called what?', 'Pott disease', ['Paget disease', 'Scheuermann disease', 'Charcot spine'], 'Thoracic vertebrae.'),
  Q(59, 'Embryology', 'Bilateral renal agenesis leads to oligohydramnios and which lung problem?', 'Pulmonary hypoplasia', ['Hyaline membrane disease', 'Bronchiectasis', 'CCAM'], 'Potter sequence.'),
  Q(60, 'Pathology', 'Microvesicular fatty liver and encephalopathy in a child given aspirin for a viral illness?', 'Reye syndrome', ['Hepatitis A', 'Wilson disease', 'Acetaminophen toxicity'], 'Avoid aspirin in children.'),
  Q(61, 'Endocrinology', 'Thyroid replaced by dense fibrosis extending into neck structures?', 'Riedel thyroiditis', ['Hashimoto thyroiditis', 'Anaplastic carcinoma', 'De Quervain thyroiditis'], 'Rock-hard thyroid; IgG4-related.'),
  Q(62, 'Pathology', 'Leukemic phase of mycosis fungoides with Sézary cells?', 'Sézary syndrome', ['Adult T-cell leukemia', 'Hairy cell leukemia', 'CLL'], 'Cerebriform CD4+ cells.'),
  Q(63, 'Pathology', 'Squamous cell carcinoma in situ on the glans penis?', 'Erythroplasia of Queyrat', ['Bowen disease', 'Bowenoid papulosis', 'Peyronie disease'], 'Red velvety plaque.'),
  Q(64, 'Pathology', 'Proximal tubule dysfunction with glycosuria and aminoaciduria from expired tetracycline?', 'Fanconi syndrome', ['Bartter syndrome', 'Liddle syndrome', 'Type 1 RTA'], 'Type 2 RTA.'),
  Q(65, 'Pathology', 'Fibrosis of the tunica albuginea causing penile curvature?', 'Peyronie disease', ['Priapism', 'Phimosis', 'Balanitis'], 'Dupuytren-like.'),
  Q(66, 'Cardiology', 'Calcified pericardium in a patient with a history of TB causes what?', 'Constrictive pericarditis', ['Restrictive cardiomyopathy', 'Dilated cardiomyopathy', 'Pericardial effusion'], 'Kussmaul sign, pericardial knock.'),
];
