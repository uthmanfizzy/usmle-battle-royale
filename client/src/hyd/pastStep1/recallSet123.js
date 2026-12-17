/**
 * Past Step 1 · Recall set 123: Study notes from 4.pdf pages 160-163: hallmark findings list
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

export const RECALL_SET_123 = [
  Q(1, 'Microbiology', 'Acute necrotizing ulcerative gingivitis ("trench mouth") involves which anaerobe?', 'Fusobacterium with spirochetes', ['Actinomyces', 'Streptococcus mutans', 'Candida'], 'Vincent infection.'),
  Q(2, 'Biochemistry', 'Severe fasting hypoglycemia, lactic acidosis and hepatomegaly. Deficient enzyme?', 'Glucose-6-phosphatase', ['Debranching enzyme', 'Muscle phosphorylase', 'Acid maltase'], 'Von Gierke disease.'),
  Q(3, 'Pathology', 'Brown tumors of bone indicate which condition?', 'Hyperparathyroidism (osteitis fibrosa cystica)', ['Paget disease', 'Multiple myeloma', 'Osteopetrosis'], 'Osteoclastic resorption with fibrous replacement.'),
  Q(4, 'Hematology', 'Most common inherited bleeding disorder with prolonged bleeding time and sometimes PTT?', 'von Willebrand disease', ['Hemophilia A', 'Bernard-Soulier', 'Factor V Leiden'], 'Usually autosomal dominant.'),
  Q(5, 'Hematology', 'IgM paraprotein with hyperviscosity and PAS-positive Dutcher bodies?', 'Waldenström macroglobulinemia', ['Multiple myeloma', 'MGUS', 'CLL'], 'No lytic bone lesions.'),
  Q(6, 'Neurology', 'Ipsilateral facial pain and temperature loss, contralateral body loss, dysphagia and hoarseness. Artery?', 'PICA', ['AICA', 'Anterior spinal artery', 'Basilar artery'], 'Lateral medullary (Wallenberg) syndrome.'),
  Q(7, 'Pathology', 'Bilateral adrenal hemorrhage in meningococcal sepsis?', 'Waterhouse-Friderichsen syndrome', ['Sheehan syndrome', 'Addison disease from TB', 'Nelson syndrome'], 'Associated with DIC.'),
  Q(8, 'Neurology', 'Ipsilateral CN III palsy with contralateral hemiparesis localizes where?', 'Medial midbrain (Weber syndrome)', ['Lateral medulla', 'Medial pons', 'Lateral pons'], 'PCA branches.'),
  Q(9, 'Microbiology', 'Jaundice, renal failure and conjunctival suffusion after exposure to rat urine?', 'Weil disease (severe leptospirosis)', ['Hepatitis A', 'Yellow fever', 'Hantavirus'], 'Leptospira interrogans.'),
  Q(10, 'Endocrinology', 'MEN1 involves which glands?', 'Parathyroid, pituitary and pancreas', ['Medullary thyroid, pheochromocytoma, parathyroid', 'Medullary thyroid, pheochromocytoma, neuromas', 'Adrenal cortex and thyroid only'], 'MEN1 gene (menin).'),
  Q(11, 'Neurology', 'Fluent speech with poor comprehension localizes where?', 'Superior temporal gyrus (Wernicke area)', ['Inferior frontal gyrus', 'Arcuate fasciculus', 'Angular gyrus'], 'Receptive aphasia.'),
  Q(12, 'Neurology', 'Confusion, ataxia and ophthalmoplegia in an alcoholic. Deficiency?', 'Thiamine', ['Niacin', 'B12', 'Pyridoxine'], 'Mammillary bodies; give thiamine before glucose.'),
  Q(13, 'Immunology', 'Eczema, thrombocytopenia with small platelets and recurrent infections in a boy?', 'Wiskott-Aldrich syndrome', ['Bruton agammaglobulinemia', 'DiGeorge syndrome', 'Hyper-IgM'], 'X-linked WAS gene.'),
  Q(14, 'Endocrinology', 'A large iodine load transiently suppresses thyroid hormone synthesis. Name?', 'Wolff-Chaikoff effect', ['Jod-Basedow phenomenon', 'Sick euthyroid', 'Thyroid storm'], 'Used before thyroid surgery.'),
  Q(15, 'Pathology', 'A Zenker diverticulum forms where?', 'Above the cricopharyngeus (Killian triangle)', ['Mid-esophagus', 'Above the LES', 'Duodenum'], 'False diverticulum; halitosis.'),
  Q(16, 'Pathology', 'Recurrent jejunal ulcers and diarrhea from a gastrin-secreting tumor?', 'Zollinger-Ellison syndrome', ['Ménétrier disease', 'VIPoma', 'Carcinoid'], 'Secretin stimulation raises gastrin.'),
  Q(17, 'Cardiology', 'Mitral stenosis plus an ostium secundum ASD?', 'Lutembacher syndrome', ['Eisenmenger syndrome', 'Holt-Oram syndrome', 'Ebstein anomaly'], 'Rare combination.'),
  Q(18, 'Endocrinology', 'Autoimmune adrenal insufficiency with Hashimoto thyroiditis and type 1 diabetes?', 'Autoimmune polyglandular syndrome type 2 (Schmidt)', ['MEN2', 'APECED', 'Nelson syndrome'], 'HLA-DR3/DR4.'),
  Q(19, 'Neurology', 'High CSF protein with normal cell count is classic for what?', 'Guillain-Barré syndrome', ['Bacterial meningitis', 'Multiple sclerosis', 'Viral meningitis'], 'Albuminocytologic dissociation.'),
  Q(20, 'Cardiology', 'Aschoff bodies are found in which disease?', 'Rheumatic fever', ['Infective endocarditis', 'Viral myocarditis', 'Sarcoidosis'], 'Anitschkow caterpillar cells.'),
  Q(21, 'Hematology', 'Auer rods with DIC and t(15;17)?', 'Acute promyelocytic leukemia', ['CML', 'ALL', 'CLL'], 'Treat with ATRA.'),
  Q(22, 'Hematology', 'Sickle cell disease results from which substitution?', 'Glutamate to valine at position 6 of β-globin', ['Glutamate to lysine', 'Valine to glutamate', 'Deletion of α genes'], 'HbC is glutamate to lysine.'),
  Q(23, 'Hematology', 'Aplastic crisis in sickle cell disease is caused by which virus?', 'Parvovirus B19', ['EBV', 'CMV', 'HHV-6'], 'Infects erythroid precursors.'),
  Q(24, 'Pharmacology', 'Hydroxyurea helps sickle cell disease by what?', 'Raising fetal hemoglobin', ['Lowering HbS production', 'Chelating iron', 'Increasing 2,3-BPG'], 'Fewer crises.'),
  Q(25, 'Hematology', 'Basophilic stippling with microcytic anemia and abdominal pain in a child in an old house?', 'Lead poisoning', ['Iron deficiency', 'Thalassemia minor', 'B12 deficiency'], 'Inhibits ALA dehydratase and ferrochelatase.'),
  Q(26, 'Pathology', 'Birbeck (tennis racket) granules are seen in which cells?', 'Langerhans cell histiocytosis', ['Mast cells', 'Plasma cells', 'Reed-Sternberg cells'], 'CD1a and S-100 positive.'),
  Q(27, 'Cardiology', 'Boot-shaped heart on X-ray?', 'Tetralogy of Fallot', ['Transposition', 'Coarctation', 'Ebstein anomaly'], 'RV hypertrophy.'),
  Q(28, 'Rheumatology', 'Bouchard nodes affect which joints?', 'Proximal interphalangeal joints in osteoarthritis', ['DIP joints in RA', 'MCP joints in RA', 'First MTP in gout'], 'Heberden nodes are DIP.'),
  Q(29, 'Pathology', 'Call-Exner bodies are seen in which ovarian tumor?', 'Granulosa cell tumor', ['Dysgerminoma', 'Yolk sac tumor', 'Sertoli-Leydig tumor'], 'Estrogen excess; endometrial hyperplasia.'),
  Q(30, 'Microbiology', 'Painful genital ulcer with suppurative lymph nodes?', 'Chancroid (Haemophilus ducreyi)', ['Primary syphilis', 'Granuloma inguinale', 'LGV'], 'Syphilis chancre is painless.'),
  Q(31, 'Neurology', 'Nystagmus, intention tremor and scanning speech suggest which disease?', 'Multiple sclerosis', ['Parkinson disease', 'Huntington disease', 'ALS'], 'Charcot triad.'),
  Q(32, 'Pathology', 'Charcot-Leyden crystals in sputum are from what?', 'Eosinophil proteins in asthma', ['Neutrophils in pneumonia', 'Macrophages in TB', 'Mast cells in COPD'], 'Curschmann spirals too.'),
  Q(33, 'Pathology', 'Chocolate cysts of the ovary indicate what?', 'Endometriosis', ['Dermoid cyst', 'Corpus luteum cyst', 'Serous cystadenoma'], 'Old blood.'),
  Q(34, 'Endocrinology', 'Tapping the facial nerve causes facial twitching. Electrolyte disorder?', 'Hypocalcemia', ['Hypercalcemia', 'Hypokalemia', 'Hypernatremia'], 'Chvostek sign.'),
  Q(35, 'Pathology', 'Codman triangle on X-ray suggests which tumor?', 'Osteosarcoma', ['Ewing sarcoma', 'Giant cell tumor', 'Osteoid osteoma'], 'Periosteal elevation.'),
  Q(36, 'Microbiology', 'Cold agglutinins with atypical pneumonia indicate which organism?', 'Mycoplasma pneumoniae', ['Legionella', 'Chlamydophila pneumoniae', 'Streptococcus pneumoniae'], 'IgM against I antigen.'),
  Q(37, 'Microbiology', 'Moist flat wart-like lesions in the genital area are seen in which stage of syphilis?', 'Secondary', ['Primary', 'Tertiary', 'Latent'], 'Condyloma lata are highly infectious.'),
  Q(38, 'Pathology', 'Councilman bodies represent what?', 'Apoptotic hepatocytes in viral hepatitis', ['Mallory hyaline', 'Fatty change', 'Iron deposits'], 'Eosinophilic globules.'),
  Q(39, 'Microbiology', 'Currant-jelly sputum in an alcoholic?', 'Klebsiella pneumoniae', ['Streptococcus pneumoniae', 'Haemophilus influenzae', 'Pseudomonas'], 'Upper lobe aspiration pneumonia.'),
  Q(40, 'Microbiology', 'Donovan bodies (intracellular bacteria in macrophages) indicate what?', 'Granuloma inguinale', ['Chancroid', 'LGV', 'Leishmaniasis'], 'Klebsiella granulomatis.'),
  Q(41, 'Rheumatology', 'Eburnation (polished ivory-like bone) is seen in what?', 'Osteoarthritis', ['Rheumatoid arthritis', 'Gout', 'Osteoporosis'], 'Loss of cartilage.'),
  Q(42, 'Microbiology', 'Erythema migrans is the first sign of which infection?', 'Lyme disease', ['Rocky Mountain spotted fever', 'Syphilis', 'Ehrlichiosis'], 'Borrelia burgdorferi.'),
  Q(43, 'Pathology', 'Ferruginous bodies in lung tissue indicate what?', 'Asbestos exposure', ['Silicosis', 'Coal dust', 'Berylliosis'], 'Iron-coated fibers.'),
  Q(44, 'Microbiology', 'A Ghon focus plus hilar nodes is called what?', 'Ghon complex (primary TB)', ['Ranke complex', 'Simon focus', 'Assmann focus'], 'Ranke is the calcified version.'),
  Q(45, 'Neurology', 'A boy uses his hands to climb up his legs to stand. Disease?', 'Duchenne muscular dystrophy', ['Spinal muscular atrophy', 'Myasthenia gravis', 'Polymyositis'], 'Gowers sign.'),
  Q(46, 'Hematology', 'Heinz bodies and bite cells after oxidant drugs?', 'G6PD deficiency', ['Hereditary spherocytosis', 'Sickle cell disease', 'PNH'], 'Precipitated hemoglobin.'),
  Q(47, 'Hematology', 'Hypersegmented neutrophils indicate what?', 'Megaloblastic anemia', ['Iron deficiency', 'Anemia of chronic disease', 'Thalassemia'], 'B12 or folate deficiency.'),
  Q(48, 'Microbiology', 'Fever and rash a few hours after penicillin for syphilis?', 'Jarisch-Herxheimer reaction', ['Penicillin allergy', 'Serum sickness', 'Stevens-Johnson syndrome'], 'Release of bacterial products.'),
  Q(49, 'Physiology', 'Deep rapid respirations in DKA are called what?', 'Kussmaul breathing', ['Cheyne-Stokes breathing', 'Biot breathing', 'Apneustic breathing'], 'Respiratory compensation for acidosis.'),
  Q(50, 'Pathology', 'Kimmelstiel-Wilson nodules are seen in which disease?', 'Diabetic nephropathy', ['Amyloidosis', 'Lupus nephritis', 'Membranous nephropathy'], 'Nodular glomerulosclerosis.'),
  Q(51, 'Microbiology', 'Koilocytes are caused by which virus?', 'HPV', ['HSV', 'Molluscum virus', 'CMV'], 'Perinuclear halo.'),
  Q(52, 'Pathology', 'Lines of Zahn indicate what?', 'A thrombus formed in flowing blood before death', ['Postmortem clot', 'Fat embolus', 'Infarct'], 'Alternating platelets/fibrin and RBCs.'),
  Q(53, 'Pathology', 'Lumpy-bumpy granular deposits on immunofluorescence after strep pharyngitis?', 'Poststreptococcal glomerulonephritis', ['Membranous nephropathy', 'Goodpasture syndrome', 'Minimal change disease'], 'Subepithelial humps.'),
  Q(54, 'Pathology', 'Michaelis-Gutmann bodies in the bladder?', 'Malakoplakia', ['Interstitial cystitis', 'Urothelial carcinoma', 'Schistosomiasis'], 'Defective macrophages, often E. coli.'),
  Q(55, 'Microbiology', 'Negri bodies in Purkinje and hippocampal neurons?', 'Rabies', ['Herpes encephalitis', 'Measles', 'Polio'], 'Cytoplasmic inclusions.'),
  Q(56, 'Cardiology', 'Notching of the ribs on X-ray?', 'Coarctation of the aorta', ['Tetralogy of Fallot', 'Marfan syndrome', 'PDA'], 'Enlarged intercostal collaterals.'),
  Q(57, 'Pathology', 'Nutmeg liver is caused by what?', 'Chronic passive congestion from right heart failure', ['Alcoholic cirrhosis', 'Hepatitis B', 'Hemochromatosis'], 'Centrilobular congestion.'),
  Q(58, 'Microbiology', 'Owl-eye intranuclear inclusions are typical of which virus?', 'CMV', ['HSV', 'Adenovirus', 'Rabies'], 'Enlarged cells.'),
  Q(59, 'Pathology', 'Painless jaundice with palpable gallbladder suggests what?', 'Carcinoma of the pancreatic head', ['Gallstones', 'Hepatitis', 'Cholangitis'], 'Courvoisier sign.'),
  Q(60, 'Pathology', 'Pautrier microabscesses are seen in what?', 'Mycosis fungoides', ['Psoriasis', 'Dermatitis herpetiformis', 'Melanoma'], 'Epidermal T-cell clusters.'),
  Q(61, 'Pathology', 'Panacinar emphysema is classic for which condition?', 'Alpha-1 antitrypsin deficiency', ['Smoking', 'Asbestosis', 'Cystic fibrosis'], 'Lower lobes.'),
  Q(62, 'Pathology', 'Psammoma bodies are seen in which tumor?', 'Papillary thyroid carcinoma', ['Follicular thyroid carcinoma', 'Medullary thyroid carcinoma', 'Anaplastic carcinoma'], 'Also serous ovarian, meningioma, mesothelioma.'),
  Q(63, 'Hematology', 'Dark morning urine, hemolysis and thrombosis. Diagnosis?', 'Paroxysmal nocturnal hemoglobinuria', ['G6PD deficiency', 'Hereditary spherocytosis', 'Cold agglutinin disease'], 'CD55/CD59 loss; flow cytometry.'),
  Q(64, 'Pathology', 'Reinke crystals are found in which tumor?', 'Leydig cell tumor', ['Seminoma', 'Sertoli cell tumor', 'Yolk sac tumor'], 'Androgen- or estrogen-producing.'),
  Q(65, 'Pathology', 'Soap-bubble lesion at the epiphysis of the distal femur?', 'Giant cell tumor of bone', ['Osteosarcoma', 'Ewing sarcoma', 'Osteochondroma'], 'Ages 20-40.'),
  Q(66, 'Pathology', 'Spike-and-dome pattern on silver stain?', 'Membranous nephropathy', ['Minimal change disease', 'FSGS', 'MPGN'], 'Anti-PLA2R antibodies.'),
  Q(67, 'Pathology', 'Tram-track glomerular basement membrane?', 'Membranoproliferative glomerulonephritis', ['Membranous nephropathy', 'Alport syndrome', 'IgA nephropathy'], 'Mesangial interposition.'),
  Q(68, 'Pathology', 'Thyroidization of the kidney is seen in what?', 'Chronic pyelonephritis', ['Acute tubular necrosis', 'Polycystic kidney disease', 'Diabetic nephropathy'], 'Eosinophilic casts in atrophic tubules.'),
  Q(69, 'Pathology', 'Migratory thrombophlebitis suggests which cancer?', 'Pancreatic adenocarcinoma', ['Renal cell carcinoma', 'Hepatocellular carcinoma', 'Colon cancer'], 'Trousseau syndrome.'),
  Q(70, 'Pathology', 'Left supraclavicular node enlargement suggests which cancer?', 'Gastric carcinoma', ['Lung cancer', 'Breast cancer', 'Lymphoma'], 'Virchow node.'),
  Q(71, 'Microbiology', 'Warthin-Finkeldey multinucleated giant cells are seen in what?', 'Measles', ['HSV', 'RSV', 'Varicella'], 'Lymphoid tissue.'),
  Q(72, 'Endocrinology', 'Whipple triad is used to confirm what?', 'Hypoglycemia (e.g., insulinoma)', ['Diabetes', 'Thyroid storm', 'Adrenal crisis'], 'Symptoms, low glucose, relief with glucose.'),
  Q(73, 'Embryology', 'Raised AFP in maternal serum suggests what?', 'Open neural tube defect', ['Down syndrome', 'Trisomy 18', 'Turner syndrome'], 'Down syndrome lowers AFP.'),
  Q(74, 'Microbiology', 'Septate hyphae branching at 45° angles?', 'Aspergillus', ['Mucor', 'Candida', 'Cryptococcus'], 'Mucor has wide right-angle branching.'),
  Q(75, 'Pathology', 'Ground-glass hepatocytes are seen in which condition?', 'Chronic hepatitis B', ['Hepatitis A', 'Alcoholic hepatitis', 'Wilson disease'], 'Accumulated HBsAg.'),
  Q(76, 'Cardiology', 'An S4 indicates what?', 'A stiff ventricle (e.g., hypertrophy)', ['Volume overload', 'Normal in children', 'Mitral stenosis'], 'Atrial kick into a noncompliant ventricle.'),
  Q(77, 'Pathology', 'Increased Reid index indicates which disease?', 'Chronic bronchitis', ['Emphysema', 'Asthma', 'Bronchiectasis'], 'Mucous gland hypertrophy.'),
  Q(78, 'Pharmacology', 'Drug-induced lupus is caused by which drugs?', 'Hydralazine, procainamide and isoniazid', ['Penicillin and sulfa', 'Phenytoin and carbamazepine', 'Statins'], 'Anti-histone antibodies.'),
];
