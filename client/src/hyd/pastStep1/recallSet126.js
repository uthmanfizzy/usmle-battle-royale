/**
 * Past Step 1 · Recall set 126: Study notes from 4.pdf pages 173-177: anti-infective, anti-neoplastic and pathology list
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

export const RECALL_SET_126 = [
  Q(1, 'Pharmacology', 'Sulfonamides act as structural analogs of what?', 'PABA', ['Folic acid', 'Thymidine', 'Glutamate'], 'Inhibit dihydropteroate synthase.'),
  Q(2, 'Pharmacology', 'Which tetracycline can be used in renal failure?', 'Doxycycline', ['Tetracycline', 'Demeclocycline', 'Minocycline'], 'Fecal elimination.'),
  Q(3, 'Pharmacology', 'Single-dose treatment of uncomplicated gonorrhea?', 'Ceftriaxone', ['Penicillin G', 'Azithromycin alone', 'Doxycycline'], 'IM injection.'),
  Q(4, 'Pharmacology', 'Clavulanic acid works by what?', 'Inhibiting β-lactamase', ['Inhibiting transpeptidase', 'Blocking cell wall precursors', 'Inhibiting protein synthesis'], 'Combined with amoxicillin.'),
  Q(5, 'Pharmacology', 'Pyridoxine is given with isoniazid to prevent what?', 'Peripheral neuropathy', ['Hepatitis', 'Lupus-like syndrome', 'Seizures only'], 'INH depletes B6.'),
  Q(6, 'Pharmacology', 'Which antiparasitic is a depolarizing neuromuscular blocker in worms?', 'Pyrantel pamoate', ['Praziquantel', 'Ivermectin', 'Albendazole'], 'Treats pinworm and hookworm.'),
  Q(7, 'Pharmacology', 'Which antibiotics bind the 30S ribosomal subunit?', 'Aminoglycosides and tetracyclines', ['Macrolides and clindamycin', 'Chloramphenicol and linezolid', 'Penicillins'], '"Buy AT 30, CELL at 50".'),
  Q(8, 'Pharmacology', 'Gray baby syndrome is caused by which drug?', 'Chloramphenicol', ['Tetracycline', 'Sulfonamides', 'Gentamicin'], 'Neonates lack UDP-glucuronyl transferase.'),
  Q(9, 'Pharmacology', 'Rare but fatal hematologic side effect of chloramphenicol?', 'Aplastic anemia', ['Hemolytic anemia', 'Thrombocytosis', 'Polycythemia'], 'Dose-independent.'),
  Q(10, 'Pharmacology', 'Drug of choice for trichomoniasis and giardiasis?', 'Metronidazole', ['Fluconazole', 'Doxycycline', 'Albendazole'], 'Disulfiram-like reaction.'),
  Q(11, 'Pharmacology', 'TMP-SMX blocks which pathway?', 'Folate synthesis (DHFR and dihydropteroate synthase)', ['Cell wall synthesis', 'DNA gyrase', 'Protein synthesis'], 'Sequential blockade.'),
  Q(12, 'Pharmacology', 'Drug of choice for schistosomiasis?', 'Praziquantel', ['Mebendazole', 'Ivermectin', 'Pyrantel pamoate'], 'Also tapeworms.'),
  Q(13, 'Pharmacology', 'Which drug treats African trypanosomiasis with CNS involvement?', 'Melarsoprol', ['Suramin', 'Nifurtimox', 'Pentamidine'], 'Arsenical.'),
  Q(14, 'Pharmacology', 'Which drug treats Chagas disease?', 'Nifurtimox (or benznidazole)', ['Melarsoprol', 'Suramin', 'Chloroquine'], 'Trypanosoma cruzi.'),
  Q(15, 'Pharmacology', 'Which drug treats leishmaniasis?', 'Sodium stibogluconate', ['Metronidazole', 'Chloroquine', 'Praziquantel'], 'Pentavalent antimony; also amphotericin.'),
  Q(16, 'Pharmacology', 'Which antifungal accumulates in keratin and treats dermatophytes?', 'Griseofulvin', ['Nystatin', 'Amphotericin B', 'Flucytosine'], 'Inhibits microtubules.'),
  Q(17, 'Pharmacology', 'Which antimalarial treats chloroquine-resistant P. falciparum prophylaxis?', 'Mefloquine', ['Primaquine', 'Chloroquine', 'Quinidine'], 'Neuropsychiatric effects.'),
  Q(18, 'Pharmacology', 'Which antifungal is used topically or orally (unabsorbed) for candidiasis?', 'Nystatin', ['Amphotericin B IV', 'Griseofulvin', 'Caspofungin'], 'Binds ergosterol.'),
  Q(19, 'Pharmacology', 'Imipenem is given with cilastatin to do what?', 'Prevent renal breakdown by dehydropeptidase I', ['Inhibit β-lactamase', 'Increase CNS penetration', 'Reduce seizures'], 'Imipenem lowers seizure threshold.'),
  Q(20, 'Pharmacology', 'Rapid vancomycin infusion causes what?', 'Red man syndrome from histamine release', ['Ototoxicity', 'Nephrotoxicity', 'Anaphylaxis'], 'Slow the infusion; antihistamines.'),
  Q(21, 'Pharmacology', 'Which penicillin needs no dose adjustment in renal failure?', 'Nafcillin', ['Ampicillin', 'Penicillin G', 'Piperacillin'], 'Biliary excretion.'),
  Q(22, 'Pharmacology', 'Sulfonamides given to neonates can cause what?', 'Kernicterus', ['Gray baby syndrome', 'Tooth discoloration', 'Cartilage damage'], 'Displace bilirubin from albumin.'),
  Q(23, 'Pharmacology', 'Ribavirin is used for which infection in infants?', 'RSV', ['Influenza', 'HSV', 'CMV'], 'Also hepatitis C.'),
  Q(24, 'Pharmacology', 'Which immunosuppressant inhibits calcineurin without bone marrow suppression?', 'Cyclosporine', ['Azathioprine', 'Mycophenolate', 'Cyclophosphamide'], 'Nephrotoxic.'),
  Q(25, 'Pharmacology', 'Cisplatin toxicity includes which?', 'Nephrotoxicity and ototoxicity', ['Cardiotoxicity', 'Pulmonary fibrosis', 'Hemorrhagic cystitis'], 'Amifostine protects.'),
  Q(26, 'Pharmacology', 'Leucovorin rescue is used with which drug?', 'Methotrexate', ['5-FU', 'Cyclophosphamide', 'Cisplatin'], 'Bypasses DHFR.'),
  Q(27, 'Pharmacology', 'Allopurinol increases the toxicity of which drug?', 'Azathioprine (6-MP)', ['Methotrexate', 'Cyclosporine', 'Prednisone'], 'Xanthine oxidase metabolizes 6-MP.'),
  Q(28, 'Pharmacology', 'Tamoxifen raises the risk of which cancer?', 'Endometrial carcinoma', ['Ovarian carcinoma', 'Breast carcinoma', 'Cervical carcinoma'], 'Partial agonist in endometrium.'),
  Q(29, 'Pharmacology', 'Flutamide is combined with leuprolide for prostate cancer to block what?', 'The androgen flare from initial GnRH agonism', ['Estrogen receptors', 'Prolactin release', '5α-reductase'], 'Androgen receptor antagonist.'),
  Q(30, 'Pharmacology', 'Megestrol is used for endometrial cancer and appetite stimulation. What is it?', 'A progestin', ['A progesterone receptor antagonist', 'An aromatase inhibitor', 'An androgen'], 'Progesterone receptor agonist.'),
  Q(31, 'Pharmacology', 'Which alkylating agents cross the blood-brain barrier for brain tumors?', 'Nitrosoureas (carmustine, lomustine)', ['Busulfan', 'Cyclophosphamide', 'Cisplatin'], 'Lipophilic.'),
  Q(32, 'Pharmacology', 'Which drug selectively destroys pancreatic β cells and treats insulinoma?', 'Streptozocin', ['Diazoxide', 'Octreotide', 'Glipizide'], 'Nitrosourea.'),
  Q(33, 'Pharmacology', 'Cytarabine is the drug of choice for which leukemia?', 'AML', ['CLL', 'CML', 'Hairy cell leukemia'], 'Pyrimidine analog.'),
  Q(34, 'Pharmacology', 'Dactinomycin is used for which tumors?', 'Wilms tumor and rhabdomyosarcoma', ['Testicular cancer', 'AML', 'Breast cancer'], 'DNA intercalator.'),
  Q(35, 'Pharmacology', 'Paclitaxel acts how?', 'Stabilizes microtubules, blocking mitosis', ['Inhibits microtubule assembly', 'Inhibits topoisomerase II', 'Cross-links DNA'], 'Ovarian and breast cancer.'),
  Q(36, 'Cardiology', 'Progressive PR prolongation until a dropped beat?', 'Mobitz type I (Wenckebach)', ['Mobitz type II', 'First-degree block', 'Third-degree block'], 'AV nodal; usually benign.'),
  Q(37, 'Cardiology', 'Which AV block may progress to complete heart block and needs a pacemaker?', 'Mobitz type II', ['Mobitz type I', 'First-degree block', 'Sinus arrhythmia'], 'Infranodal.'),
  Q(38, 'Cardiology', 'Painless red macules on palms and soles in endocarditis?', 'Janeway lesions', ['Osler nodes', 'Roth spots', 'Splinter hemorrhages'], 'Septic microemboli.'),
  Q(39, 'Cardiology', 'Tender nodules on finger pads in endocarditis?', 'Osler nodes', ['Janeway lesions', 'Heberden nodes', 'Splinter hemorrhages'], 'Immune complex.'),
  Q(40, 'Nutrition', 'Wet beriberi causes which heart problem?', 'High-output dilated cardiomyopathy', ['Restrictive cardiomyopathy', 'HOCM', 'Pericarditis'], 'Thiamine deficiency.'),
  Q(41, 'Pathology', 'Hemorrhagic pericarditis is usually caused by what?', 'Tuberculosis or malignancy', ['Viral infection', 'Uremia', 'Dressler syndrome'], 'Bloody effusion.'),
  Q(42, 'Pathology', 'Restrictive cardiomyopathy in the elderly is most often due to what?', 'Amyloidosis', ['Alcohol', 'Coxsackie B', 'Doxorubicin'], 'Also sarcoidosis, hemochromatosis.'),
  Q(43, 'Microbiology', 'Progressive multifocal leukoencephalopathy is caused by which virus?', 'JC virus', ['BK virus', 'CMV', 'HHV-6'], 'Polyomavirus; AIDS.'),
  Q(44, 'Pathology', 'Flea-bitten kidney with petechial hemorrhages is seen in what?', 'Malignant hypertension', ['Chronic pyelonephritis', 'Diabetic nephropathy', 'Amyloidosis'], 'Fibrinoid necrosis and onion-skinning.'),
  Q(45, 'Pathology', 'Podocyte foot process effacement on electron microscopy without other findings?', 'Minimal change disease', ['Membranous nephropathy', 'MPGN', 'IgA nephropathy'], 'Nephrotic in children.'),
  Q(46, 'Pathology', 'Dense deposit disease is which type of MPGN?', 'Type II (C3 nephritic factor)', ['Type I', 'Type III', 'Membranous'], 'Only C3 deposits.'),
  Q(47, 'Pathology', 'Asthma, nasal polyps and aspirin sensitivity form which triad?', 'Aspirin-exacerbated respiratory disease (Samter triad)', ['Churg-Strauss', 'Kartagener', 'Löffler'], 'Leukotriene excess.'),
  Q(48, 'Pathology', 'Pancoast tumor causes which nerve symptoms?', 'Ulnar-side arm pain and Horner syndrome', ['Phrenic palsy only', 'Recurrent laryngeal palsy only', 'Facial palsy'], 'Lower brachial plexus.'),
  Q(49, 'Pathology', 'Which necrosis is typical of acute pancreatitis?', 'Enzymatic fat necrosis with saponification', ['Caseous necrosis', 'Coagulative necrosis', 'Fibrinoid necrosis'], 'Calcium soaps.'),
  Q(50, 'Pathology', 'Which type of necrosis occurs in TB and histoplasmosis?', 'Caseous necrosis', ['Liquefactive necrosis', 'Fibrinoid necrosis', 'Fat necrosis'], 'Cheese-like.'),
  Q(51, 'Pathology', 'Most common source of pulmonary emboli?', 'Deep veins of the legs', ['Right atrium', 'Pelvic arteries', 'Upper limb veins'], 'Above the knee.'),
  Q(52, 'Pathology', 'A saddle embolus can cause what?', 'Acute cor pulmonale and sudden death', ['Left ventricular failure', 'Stroke', 'Mesenteric ischemia'], 'Pulmonary trunk bifurcation.'),
  Q(53, 'Pathology', 'A venous clot causes a stroke through a patent foramen ovale. Name?', 'Paradoxical embolism', ['Fat embolism', 'Septic embolism', 'Air embolism'], 'Right-to-left shunt.'),
  Q(54, 'Pathology', 'Which tumor marker is used to follow colon cancer?', 'CEA', ['AFP', 'CA-125', 'PSA'], 'Not for screening.'),
  Q(55, 'Pathology', 'Vinyl chloride exposure causes which tumor?', 'Angiosarcoma of the liver', ['Hepatocellular carcinoma', 'Mesothelioma', 'Bladder cancer'], 'Also arsenic and Thorotrast.'),
  Q(56, 'Pathology', 'Schistosoma haematobium causes which cancer?', 'Squamous cell carcinoma of the bladder', ['Transitional cell carcinoma', 'Cholangiocarcinoma', 'Colon cancer'], 'Clonorchis causes cholangiocarcinoma.'),
  Q(57, 'Pathology', 'Aflatoxin from Aspergillus flavus causes which cancer?', 'Hepatocellular carcinoma', ['Gastric cancer', 'Esophageal cancer', 'Pancreatic cancer'], 'p53 mutation.'),
  Q(58, 'Biochemistry', 'Dark urine on standing, blue-black cartilage and arthritis. Deficient enzyme?', 'Homogentisate oxidase', ['Phenylalanine hydroxylase', 'Tyrosinase', 'Fumarylacetoacetate hydrolase'], 'Alkaptonuria (ochronosis).'),
  Q(59, 'Pathology', 'Frothy pulmonary edema is typical of which overdose?', 'Heroin', ['Cocaine', 'Benzodiazepines', 'Amphetamines'], 'Noncardiogenic edema.'),
  Q(60, 'Microbiology', 'Saddle nose, Hutchinson teeth and saber shins indicate what?', 'Congenital syphilis', ['Congenital rubella', 'Congenital CMV', 'Toxoplasmosis'], 'Also interstitial keratitis and deafness.'),
  Q(61, 'Microbiology', 'Which tapeworm causes B12 deficiency?', 'Diphyllobothrium latum', ['Taenia solium', 'Echinococcus', 'Hymenolepis'], 'Raw fish.'),
  Q(62, 'Cardiology', 'Acute mitral regurgitation days after an inferior MI is from rupture of what?', 'Papillary muscle', ['Free wall', 'Interventricular septum', 'Chordae from endocarditis'], 'Posteromedial muscle (single blood supply).'),
  Q(63, 'Cardiology', 'Occlusion of the left circumflex artery affects which wall?', 'Lateral (and posterior) left ventricle', ['Anterior septum', 'Right ventricle', 'Inferior wall only'], 'LAD supplies the anterior wall.'),
  Q(64, 'Pathology', 'Cystic medial degeneration of the aorta predisposes to what?', 'Aortic dissection', ['Abdominal aortic aneurysm', 'Coarctation', 'Takayasu arteritis'], 'Marfan, hypertension.'),
  Q(65, 'Pathology', 'Gray hepatization in lobar pneumonia occurs when?', 'Days 3-8 (RBC breakdown with fibrin)', ['First 24 hours', 'Days 1-3', 'After 2 weeks'], 'Red hepatization comes first.'),
  Q(66, 'Pathology', 'Bronchiectasis most often involves which lobes?', 'Lower lobes', ['Upper lobes', 'Middle lobe only', 'Lingula only'], 'Except CF, which favors upper lobes.'),
];
