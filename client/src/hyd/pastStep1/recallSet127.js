/**
 * Past Step 1 · Recall set 127: Study notes from 4.pdf pages 178-181: pathology and high-yield list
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

export const RECALL_SET_127 = [
  Q(1, 'Pathology', 'High oxygen therapy in premature infants can cause blindness from what?', 'Retinopathy of prematurity', ['Retinoblastoma', 'Congenital cataract', 'Glaucoma'], 'Abnormal retinal vessel growth.'),
  Q(2, 'Immunology', 'Dry eyes, dry mouth and arthritis raise the risk of which cancer?', 'B-cell (MALT) lymphoma', ['Thyroid cancer', 'Squamous cell carcinoma', 'Myeloma'], 'Sjögren syndrome; anti-Ro/La.'),
  Q(3, 'Nutrition', 'Bitot spots and keratomalacia are caused by deficiency of which vitamin?', 'Vitamin A', ['Vitamin C', 'Riboflavin', 'Vitamin E'], 'Xerophthalmia.'),
  Q(4, 'Hematology', 'Schistocytes (helmet cells) are seen in which anemias?', 'Microangiopathic hemolytic anemias (HUS, TTP, DIC)', ['Iron deficiency', 'Hereditary spherocytosis', 'Aplastic anemia'], 'Mechanical RBC damage.'),
  Q(5, 'Microbiology', 'Giving ampicillin to a patient with infectious mononucleosis causes what?', 'A maculopapular rash', ['Hepatitis', 'Anaphylaxis', 'Hemolysis'], 'Not true allergy.'),
  Q(6, 'Hematology', 'Myelofibrosis is distinguished from CML by what?', 'Teardrop cells and dry tap without BCR-ABL', ['Low LAP', 'Philadelphia chromosome', 'Basophilia'], 'JAK2 in half of cases.'),
  Q(7, 'Hematology', 'Which translocation causes BCL2 overexpression?', 't(14;18) in follicular lymphoma', ['t(8;14)', 't(9;22)', 't(11;14)'], 'Blocks apoptosis.'),
  Q(8, 'Neurology', 'Hemorrhages in the midbrain and pons after uncal herniation are called what?', 'Duret hemorrhages', ['Charcot-Bouchard aneurysms', 'Berry aneurysms', 'Petechial hemorrhages'], 'Usually fatal.'),
  Q(9, 'Neurology', 'Hypertensive intracerebral hemorrhage most often occurs where?', 'Putamen (lenticulostriate arteries)', ['Cerebral cortex', 'Occipital lobe', 'Spinal cord'], 'Charcot-Bouchard microaneurysms.'),
  Q(10, 'Genetics', 'High-pitched cat-like cry, microcephaly and intellectual disability?', 'Cri-du-chat (5p deletion)', ['Williams syndrome', 'Angelman syndrome', 'Trisomy 13'], 'Short arm of chromosome 5.'),
  Q(11, 'Genetics', 'Cleft lip and palate, polydactyly and holoprosencephaly?', 'Trisomy 13 (Patau)', ['Trisomy 18', 'Trisomy 21', 'Turner syndrome'], 'Cutis aplasia.'),
  Q(12, 'Hematology', 'Increased osmotic fragility of red cells indicates what?', 'Hereditary spherocytosis', ['Sickle cell disease', 'Thalassemia', 'G6PD deficiency'], 'EMA binding test is now preferred.'),
  Q(13, 'Pathology', 'Singer nodules occur where?', 'True vocal cords', ['False vocal cords', 'Epiglottis', 'Trachea'], 'Voice overuse.'),
  Q(14, 'Pathology', 'Spontaneous pneumothorax in a tall young man is usually from what?', 'Rupture of apical subpleural blebs (paraseptal emphysema)', ['Asthma', 'Pneumonia', 'Lung cancer'], 'Distal acinar emphysema.'),
  Q(15, 'Pathology', 'Facial swelling and dilated neck veins in a smoker with a lung mass?', 'Superior vena cava syndrome', ['Pancoast syndrome', 'Horner syndrome', 'Cor pulmonale'], 'Small cell carcinoma is a common cause.'),
  Q(16, 'Pathology', 'Chewing betel nut raises the risk of which cancer?', 'Oral squamous cell carcinoma', ['Gastric adenocarcinoma', 'Nasopharyngeal carcinoma', 'Esophageal adenocarcinoma'], 'Also leukoplakia and submucous fibrosis.'),
  Q(17, 'Pathology', 'Autoimmune (type A) gastritis affects which region?', 'Body and fundus', ['Antrum', 'Cardia only', 'Pylorus only'], 'Type B (H. pylori) affects the antrum.'),
  Q(18, 'Pathology', 'Itching, jaundice and anti-mitochondrial antibodies in a middle-aged woman?', 'Primary biliary cholangitis', ['Primary sclerosing cholangitis', 'Autoimmune hepatitis', 'Choledocholithiasis'], 'Ursodiol.'),
  Q(19, 'Pathology', 'Acute pancreatitis causes hypocalcemia through what?', 'Calcium deposition in fat necrosis (saponification)', ['Low PTH', 'Vitamin D deficiency', 'Hypomagnesemia only'], 'Poor prognostic sign.'),
  Q(20, 'Pathology', 'Karyotype of a complete hydatidiform mole?', '46,XX (paternal only)', ['69,XXY', '47,XXY', '45,X'], 'Empty egg; no fetal parts.'),
  Q(21, 'Pathology', 'Karyotype of a partial hydatidiform mole?', 'Triploid (69,XXY)', ['46,XX paternal', '46,XY maternal', '47,XX+21'], 'Two sperm fertilize one egg.'),
  Q(22, 'Endocrinology', 'A thyroid nodule that does not take up radioactive iodine is called what?', 'Cold nodule', ['Hot nodule', 'Toxic adenoma', 'Graves nodule'], 'Higher cancer risk.'),
  Q(23, 'Endocrinology', 'Which anterior pituitary cells are acidophils?', 'Somatotrophs and lactotrophs', ['Corticotrophs and thyrotrophs', 'Gonadotrophs', 'All cells'], 'Basophils make FSH, LH, ACTH, TSH.'),
  Q(24, 'Neurology', 'Pure motor hemiparesis from a lacunar stroke is in which structure?', 'Posterior limb of the internal capsule', ['Thalamus', 'Cerebellum', 'Occipital cortex'], 'Pure sensory lacunes are in the thalamus.'),
  Q(25, 'Microbiology', 'CSF in bacterial meningitis shows what?', 'Low glucose, high protein, neutrophils', ['Normal glucose, lymphocytes', 'High glucose', 'Low protein'], 'Viral is lymphocytic with normal glucose.'),
  Q(26, 'Immunology', 'Which complement component is the main neutrophil chemotactic factor?', 'C5a', ['C3b', 'C1q', 'C9'], 'Also an anaphylatoxin.'),
  Q(27, 'Immunology', 'Which complement fragment is the main opsonin?', 'C3b', ['C5a', 'C3a', 'C4a'], 'IgG is the other.'),
  Q(28, 'Pathology', 'Which mediator inhibits platelet aggregation and causes vasodilation?', 'Prostacyclin (PGI2)', ['Thromboxane A2', 'ADP', 'Thrombin'], 'Made by endothelium.'),
  Q(29, 'Hematology', 'PT measures which coagulation pathway?', 'Extrinsic (factor VII)', ['Intrinsic', 'Fibrinolytic', 'Platelet function'], 'PTT measures intrinsic.'),
  Q(30, 'Pathology', 'Exudate differs from transudate by having what?', 'High protein and specific gravity', ['Low protein', 'Few cells', 'Low LDH'], 'Inflammation increases permeability.'),
  Q(31, 'Biochemistry', 'Hurler syndrome lacks which enzyme?', 'α-L-iduronidase', ['Iduronate sulfatase', 'Hexosaminidase A', 'Arylsulfatase A'], 'Corneal clouding.'),
  Q(32, 'Biochemistry', 'Musty body odor and fair skin in an infant. Deficient enzyme?', 'Phenylalanine hydroxylase', ['Tyrosinase', 'Homogentisate oxidase', 'Branched-chain ketoacid dehydrogenase'], 'PKU.'),
  Q(33, 'Genetics', 'Which inheritance pattern does Hunter syndrome follow?', 'X-linked recessive', ['Autosomal recessive', 'Autosomal dominant', 'Mitochondrial'], 'Hurler is autosomal recessive.'),
  Q(34, 'Biochemistry', 'Fabry disease lacks which enzyme?', 'α-galactosidase A', ['β-glucocerebrosidase', 'Sphingomyelinase', 'Hexosaminidase A'], 'Ceramide trihexoside builds up.'),
  Q(35, 'Immunology', 'Contact dermatitis and the tuberculin test are which hypersensitivity type?', 'Type IV', ['Type I', 'Type II', 'Type III'], 'T-cell mediated.'),
  Q(36, 'Immunology', 'Rejection within minutes of transplantation is caused by what?', 'Preformed antibodies', ['CD8 T cells', 'NK cells', 'Donor T cells'], 'Hyperacute rejection.'),
  Q(37, 'Immunology', 'Which transplant rejection type responds best to immunosuppression?', 'Acute rejection', ['Hyperacute rejection', 'Chronic rejection', 'Graft-versus-host disease'], 'Cellular, weeks to months.'),
  Q(38, 'Pathology', 'Carcinomas usually spread by lymph. Which carcinoma spreads early through veins?', 'Renal cell carcinoma', ['Breast carcinoma', 'Colon carcinoma', 'Squamous cell carcinoma'], 'Also HCC and follicular thyroid.'),
  Q(39, 'Embryology', 'Cleft lip results from failure of fusion between which structures?', 'Maxillary and medial nasal prominences', ['Lateral palatine processes', 'Mandibular prominences', 'Frontonasal and lateral nasal'], 'Cleft palate is failure of palatine shelves.'),
  Q(40, 'Pathology', 'Calcified suprasellar mass with bitemporal hemianopia in a child?', 'Craniopharyngioma', ['Pituitary adenoma', 'Pinealoma', 'Medulloblastoma'], 'Rathke pouch remnant.'),
  Q(41, 'Neurology', 'The medial geniculate body relays which sense?', 'Hearing', ['Vision', 'Taste', 'Touch'], 'Lateral is vision.'),
  Q(42, 'Embryology', 'The midgut is supplied by which artery?', 'Superior mesenteric artery', ['Celiac trunk', 'Inferior mesenteric artery', 'Internal iliac artery'], 'Duodenum to two-thirds of the transverse colon.'),
  Q(43, 'Behavioral Science', 'Hallucinations while falling asleep are typical of which disorder?', 'Narcolepsy', ['Schizophrenia', 'Delirium', 'Depression'], 'Hypnagogic.'),
  Q(44, 'Biostatistics', 'Rejecting a true null hypothesis is what?', 'Type I (α) error', ['Type II (β) error', 'Power', 'Confounding'], 'False positive.'),
  Q(45, 'Biostatistics', 'Statistical power equals what?', '1 − β', ['α', '1 − α', 'β'], 'Increase sample size to raise power.'),
  Q(46, 'Neurology', 'Epidural hematoma is caused by tearing of which vessel?', 'Middle meningeal artery', ['Bridging veins', 'Basilar artery', 'Superior sagittal sinus'], 'Lucid interval.'),
  Q(47, 'Behavioral Science', 'Order of Kübler-Ross stages of grief?', 'Denial, anger, bargaining, depression, acceptance', ['Anger, denial, depression, bargaining, acceptance', 'Bargaining, denial, anger, acceptance', 'Shock, guilt, anger, acceptance'], 'Not always sequential.'),
  Q(48, 'Embryology', 'Reichert cartilage (2nd arch) forms which ear bone?', 'Stapes', ['Malleus', 'Incus', 'Tympanic ring'], 'Meckel cartilage forms malleus and incus.'),
  Q(49, 'Anatomy', 'Wrist drop after midshaft humerus fracture injures which nerve?', 'Radial nerve', ['Median nerve', 'Ulnar nerve', 'Axillary nerve'], 'Spiral groove.'),
  Q(50, 'Anatomy', 'Foot drop after fibular neck fracture injures which nerve?', 'Common peroneal nerve', ['Tibial nerve', 'Femoral nerve', 'Obturator nerve'], 'Loss of dorsiflexion and eversion.'),
  Q(51, 'Anatomy', 'A direct inguinal hernia passes where?', 'Medial to the inferior epigastric vessels', ['Lateral to the inferior epigastric vessels', 'Through the femoral canal', 'Through the deep ring'], 'Hesselbach triangle.'),
  Q(52, 'Anatomy', 'At which vertebral level does the esophagus pass through the diaphragm?', 'T10', ['T8', 'T12', 'L1'], 'IVC T8, aorta T12.'),
  Q(53, 'Neurology', 'Hemiballismus results from a lesion of which structure?', 'Contralateral subthalamic nucleus', ['Caudate', 'Substantia nigra', 'Cerebellum'], 'Often lacunar stroke.'),
  Q(54, 'Biochemistry', 'Where does N-linked glycosylation begin?', 'Rough ER', ['Golgi', 'Lysosome', 'Cytosol'], 'O-linked occurs in the Golgi.'),
  Q(55, 'Immunology', 'Which enzyme deficiency causes autosomal recessive SCID?', 'Adenosine deaminase', ['HGPRT', 'Purine nucleoside phosphorylase only', 'Myeloperoxidase'], 'Toxic dATP accumulates.'),
  Q(56, 'Neurology', 'Which nucleus makes serotonin and helps initiate sleep?', 'Raphe nuclei', ['Locus coeruleus', 'Nucleus basalis', 'Ventral tegmental area'], 'Locus coeruleus makes NE.'),
  Q(57, 'Biochemistry', 'Rate-limiting enzyme of glycolysis?', 'Phosphofructokinase-1', ['Hexokinase', 'Pyruvate kinase', 'Glyceraldehyde-3-P dehydrogenase'], 'Activated by F2,6BP and AMP.'),
  Q(58, 'Biochemistry', 'Which gluconeogenic enzyme is absent in muscle?', 'Glucose-6-phosphatase', ['Pyruvate carboxylase', 'Fructose-1,6-bisphosphatase', 'PEPCK'], 'Muscle cannot release glucose.'),
  Q(59, 'Nutrition', 'Diarrhea, dermatitis and dementia can result from carcinoid syndrome. Why?', 'Tryptophan is diverted to serotonin, causing niacin deficiency', ['Vitamin B12 deficiency', 'Zinc loss', 'Thiamine deficiency'], 'Also Hartnup disease and INH.'),
  Q(60, 'Biochemistry', 'Which amino acids are purely ketogenic?', 'Leucine and lysine', ['Phenylalanine and tyrosine', 'Glycine and alanine', 'Valine and methionine'], 'Cannot make glucose.'),
  Q(61, 'Biochemistry', 'Which enzyme esterifies cholesterol in HDL?', 'LCAT', ['ACAT', 'HMG-CoA reductase', 'Lipoprotein lipase'], 'Activated by ApoA-I.'),
  Q(62, 'Biochemistry', 'The Cori cycle moves what from muscle to liver?', 'Lactate', ['Alanine', 'Glucose', 'Ketone bodies'], 'Liver converts it to glucose.'),
  Q(63, 'Physiology', 'Which photoreceptors are concentrated in the fovea?', 'Cones', ['Rods', 'Ganglion cells', 'Bipolar cells only'], 'Rods dominate the periphery for night vision.'),
  Q(64, 'Embryology', 'Gastrulation forming three germ layers occurs in which week?', '3rd week', ['1st week', '2nd week', '4th week'], 'Primitive streak from epiblast.'),
  Q(65, 'Microbiology', 'Painful inguinal buboes after a painless genital ulcer?', 'Lymphogranuloma venereum (C. trachomatis L1-L3)', ['Chancroid', 'Primary syphilis', 'Herpes'], 'Doxycycline.'),
  Q(66, 'Neurology', 'Chorea in a child after streptococcal infection?', 'Sydenham chorea', ['Huntington disease', 'Wilson disease', 'Tourette syndrome'], 'Major criterion of rheumatic fever.'),
];
