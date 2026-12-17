/**
 * Past Step 1 · Recall set 103: a 72-item exam-experience list with brief answers (from 4.pdf, pages 535-540). Items already covered elsewhere or too vague were left out.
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

export const RECALL_SET_103 = [
  Q(1, 'Neurology', 'A hand is reattached with nerve repair. Expected motor and sensory recovery?', 'Sensory improves more than motor', ['Both fully recover', 'Neither recovers', 'Motor recovers but sensory does not'], 'Regrowth is about 1 mm/day; muscle end plates degenerate first.'),
  Q(2, 'Behavioral Science', 'A population pyramid with a wide base and narrow top indicates:', 'A developing country', ['A developed country', 'A past war', 'Selective female loss'], 'High birth and death rates.'),
  Q(3, 'Psychiatry', 'A man paralyzed after a fall now leads a wheelchair basketball club. Defense?', 'Sublimation', ['Denial', 'Suppression', 'Reaction formation'], 'Redirecting toward a valued activity.'),
  Q(4, 'Pathology', 'Japanese man with weight loss and early satiety. Next step?', 'Upper endoscopy', ['CT abdomen first', 'Barium enema', 'H. pylori breath test only'], 'Suspect gastric adenocarcinoma.'),
  Q(5, 'Cardiology', 'Holosystolic murmur after MI. Likely?', 'Mitral regurgitation from papillary muscle rupture', ['VSD from birth', 'Aortic stenosis', 'Tricuspid regurgitation'], 'Days 2-7 after MI.'),
  Q(6, 'Pharmacology', 'Head lice treatment?', 'Permethrin or malathion', ['Albendazole', 'Mebendazole', 'Griseofulvin'], 'Topical pediculicides.'),
  Q(7, 'Pharmacology', 'Nystatin works by:', 'Binding ergosterol and forming membrane pores', ['Inhibiting ergosterol synthesis', 'Inhibiting β-glucan', 'Inhibiting microtubules'], 'Polyene like amphotericin.'),
  Q(8, 'Pharmacology', 'St John\'s wort reduces levels of other drugs by inducing:', 'CYP3A4', ['CYP2D6', 'CYP2E1', 'UGT1A1'], 'Lowers OCP and cyclosporine levels.'),
  Q(9, 'Immunology', 'Fever, rash and arthralgia a week after a new drug. Mechanism?', 'Immune complex deposition (type III)', ['IgE (type I)', 'Antibody to cell surface (type II)', 'T cells (type IV)'], 'Serum sickness.'),
  Q(10, 'Immunology', 'Advantage of killed vaccines?', 'Cannot cause infection', ['Lifelong immunity', 'Strong cellular response', 'Single dose'], 'Safe in immunocompromised patients.'),
  Q(11, 'Anatomy', 'Lymph from a perianal lesion below the pectinate line drains to:', 'Superficial inguinal nodes', ['Internal iliac nodes', 'Inferior mesenteric nodes', 'Deep inguinal only'], 'Above the line drains to internal iliac.'),
  Q(12, 'Pathology', 'Achalasia is caused by:', 'Loss of myenteric (Auerbach) plexus neurons', ['Excess acid', 'Submucosal fibrosis', 'Scleroderma'], 'LES fails to relax.'),
  Q(13, 'Pathology', 'Most common cause of gastric ulcer?', 'H. pylori', ['NSAIDs only', 'Zollinger-Ellison', 'Stress'], 'NSAIDs are second.'),
  Q(14, 'Physiology', 'After terminal ileum resection, besides B12 malabsorption, what is lost?', 'Bile acid reabsorption', ['Iron absorption', 'Folate absorption', 'Calcium absorption'], 'Leads to fat malabsorption and gallstones.'),
  Q(15, 'Pathology', 'Peutz-Jeghers syndrome polyps are:', 'Hamartomas', ['Adenomas', 'Hyperplastic', 'Inflammatory'], 'With mucocutaneous pigmentation.'),
  Q(16, 'Pathology', 'Gynecomastia in cirrhosis is due to:', 'Reduced estrogen breakdown and increased SHBG', ['Prolactinoma', 'Testosterone excess', 'Low SHBG'], 'Higher estrogen-to-androgen ratio.'),
  Q(17, 'Genetics', 'Many early cancers in a family (sarcoma, breast, brain). Gene?', 'TP53', ['RB1', 'APC', 'BRCA2'], 'Li-Fraumeni syndrome.'),
  Q(18, 'Pathology', 'GI bleeding precipitates encephalopathy in cirrhosis because:', 'Blood protein raises ammonia', ['Bilirubin rises', 'Hypoglycemia', 'Low sodium'], 'Treat with lactulose.'),
  Q(19, 'Pathology', 'Major cancer risk in hemochromatosis?', 'Hepatocellular carcinoma', ['Pancreatic cancer', 'Cholangiocarcinoma', 'Colon cancer'], 'From cirrhosis.'),
  Q(20, 'Genetics', 'Malignant hyperthermia mutation?', 'Ryanodine receptor (RYR1)', ['Dihydropyridine receptor only', 'Na channel', 'Dystrophin'], 'Autosomal dominant.'),
  Q(21, 'Pharmacology', 'Orlistat side effect?', 'Fat-soluble vitamin malabsorption', ['Hypoglycemia', 'Hepatotoxicity', 'Lactic acidosis'], 'Inhibits pancreatic lipase.'),
  Q(22, 'Hematology', 'Basophilic stippling in a child with abdominal pain. Next test?', 'Blood lead level', ['Bone marrow biopsy', 'Hemoglobin electrophoresis', 'Iron studies'], 'Lead inhibits ALA dehydratase and ferrochelatase.'),
  Q(23, 'Microbiology', 'Atypical pneumonia with cold agglutinins. Organism?', 'Mycoplasma pneumoniae', ['Chlamydophila', 'Legionella', 'S. pneumoniae'], 'IgM against RBC I antigen.'),
  Q(24, 'Hematology', 'Auer rods are seen in:', 'Acute myeloid leukemia', ['ALL', 'CML', 'CLL'], 'Especially APL (M3).'),
  Q(25, 'Hematology', 'Follicular lymphoma t(14;18) causes:', 'BCL-2 overexpression (less apoptosis)', ['MYC activation', 'Cyclin D1 activation', 'BCR-ABL'], 'Anti-apoptotic protein.'),
  Q(26, 'Hematology', 'Langerhans cell histiocytosis marker?', 'CD1a (and S-100)', ['CD20', 'CD30', 'CD117'], 'Birbeck granules.'),
  Q(27, 'Pharmacology', 'Unlike unfractionated heparin, LMWH:', 'Acts mainly on factor Xa, less on thrombin', ['Inhibits thrombin directly', 'Needs PTT monitoring', 'Is reversed fully by protamine'], 'Monitored with anti-Xa levels.'),
  Q(28, 'Pharmacology', 'Peripheral neuropathy during chemotherapy. Drug?', 'Vincristine', ['Cyclophosphamide', 'Methotrexate', 'Doxorubicin'], 'Microtubule inhibitor.'),
  Q(29, 'Hematology', 'Heparin does not raise the PTT. Likely cause?', 'Antithrombin III deficiency', ['Factor V Leiden', 'Protein C deficiency', 'Vitamin K deficiency'], 'Heparin needs antithrombin.'),
  Q(30, 'Pharmacology', 'Mouth ulcers and pancytopenia on methotrexate. Antidote?', 'Leucovorin (folinic acid)', ['Mesna', 'Dexrazoxane', 'Vitamin K'], 'Bypasses DHFR.'),
  Q(31, 'Pharmacology', 'Hydroxyurea helps sickle cell disease by:', 'Raising HbF', ['Raising HbA2', 'Lowering platelets', 'Chelating iron'], 'HbF inhibits polymerization.'),
  Q(32, 'Pharmacology', 'Etoposide works by:', 'Inhibiting topoisomerase II', ['Inhibiting topoisomerase I', 'Alkylating DNA', 'Blocking microtubules'], 'S and G2 phase.'),
  Q(33, 'Anatomy', 'Thoracic outlet syndrome involves which part of the brachial plexus?', 'Lower trunk (C8-T1)', ['Upper trunk', 'Lateral cord', 'Posterior cord'], 'Cervical rib compression.'),
  Q(34, 'Anatomy', 'Lost ankle reflex. Disc?', 'L5-S1', ['L3-L4', 'L4-L5', 'L2-L3'], 'S1 root.'),
  Q(35, 'Pharmacology', 'Sildenafil acts on smooth muscle of:', 'Corpora cavernosa', ['Corpus spongiosum', 'Dartos', 'Bulbospongiosus'], 'PDE-5 inhibition raises cGMP.'),
  Q(36, 'Pathology', 'Anti-Jo-1 antibodies are seen in:', 'Polymyositis or dermatomyositis', ['SLE', 'Scleroderma', 'Sjögren'], 'Anti-tRNA synthetase; associated with interstitial lung disease.'),
  Q(37, 'Pathology', 'Most important prognostic factor in melanoma?', 'Tumor depth (Breslow thickness)', ['Diameter', 'Color', 'Age'], 'Vertical growth predicts metastasis.'),
  Q(38, 'Neurology', 'Circadian rhythm is controlled by:', 'Suprachiasmatic nucleus', ['Ventromedial nucleus', 'Arcuate nucleus', 'Supraoptic nucleus'], 'Drives pineal melatonin.'),
  Q(39, 'Neurology', 'Parkinson disease inclusions contain:', 'α-synuclein', ['Tau', 'Huntingtin', 'Amyloid β'], 'Lewy bodies.'),
  Q(40, 'Neurology', 'Disinhibited, aggressive behavior and poor judgment. Lesion?', 'Frontal lobe', ['Occipital lobe', 'Cerebellum', 'Hippocampus'], 'Prefrontal cortex.'),
  Q(41, 'Neurology', 'Epidural hematoma is from:', 'Middle meningeal artery', ['Bridging veins', 'Berry aneurysm', 'Lenticulostriate arteries'], 'Lucid interval after temporal fracture.'),
  Q(42, 'Neurology', 'Infant with hypotonia, tongue fasciculations and absent reflexes. Diagnosis?', 'Werdnig-Hoffmann (SMA type 1)', ['Botulism', 'Duchenne', 'Myasthenia'], 'SMN1 deletion; anterior horn loss.'),
  Q(43, 'Neurology', 'Headache with eye findings from cavernous sinus thrombosis. Nerve first affected?', 'Abducens (CN VI)', ['Oculomotor', 'Trochlear', 'V2'], 'CN VI runs freely through the sinus.'),
  Q(44, 'Neurology', 'Multiple sclerosis lesions are driven by:', 'Autoreactive T cells against myelin', ['Antibodies to ACh receptor', 'Viral infection of oligodendrocytes', 'Complement deficiency'], 'CD4 Th1 and Th17 cells, with CD8 cells too.'),
  Q(45, 'Neurology', 'Recurrent headaches with nausea around menses and a family history. Diagnosis?', 'Migraine', ['Cluster headache', 'Tension headache', 'Pseudotumor cerebri'], 'Estrogen withdrawal trigger.'),
  Q(46, 'Neurology', 'Pinealoma causes:', 'Loss of upward gaze (Parinaud)', ['Bitemporal hemianopia', 'Horner syndrome', 'Ptosis only'], 'Compresses the dorsal midbrain.'),
  Q(47, 'Pharmacology', 'First-line treatment of absence seizures?', 'Ethosuximide', ['Phenytoin', 'Carbamazepine', 'Gabapentin'], 'Blocks T-type Ca channels.'),
  Q(48, 'Neurology', 'Orexin is produced in the:', 'Lateral hypothalamus', ['Pineal gland', 'Locus coeruleus', 'Raphe nuclei'], 'Loss causes narcolepsy.'),
];
