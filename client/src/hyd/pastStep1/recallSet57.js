/**
 * Past Step 1 · Recall set 57 (undated): questions rebuilt from one student's
 * Arabic list of about 40 Step 1 recalls, giving the main idea of each
 * question rather than its wording, from a large recall compilation. The
 * notes give no exam date.
 *
 * Each recall was rebuilt into a short question: the correct answer plus
 * three wrong choices. Recalls with no clear answer, ones that need a figure
 * the notes do not have, and repeats were left out; the answers follow
 * standard Step 1 teaching.
 *
 * Q(n, subject, stem, answer, [wrong choices], why): n = the recall's number
 * in the list. Choices are shuffled when played. Only append: a question's
 * position is part of its rating id.
 */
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


export const RECALL_SET_57 = [
  Q(1, 'Physiology', 'How does unconjugated bilirubin from the spleen reach the hepatic sinusoids?', 'Portal vein', ['Hepatic artery', 'Hepatic veins', 'Thoracic duct'], 'Bilirubin from splenic red cell breakdown goes through the splenic and portal veins, bound to albumin.'),
  Q(2, 'Anatomy', 'A man has testicular cancer. Which lymph nodes are checked for spread?', 'Para-aortic nodes', ['Internal iliac nodes', 'Superficial inguinal nodes', 'Deep inguinal nodes'], 'The testes drain along the gonadal vessels to the para-aortic nodes.'),
  Q(3, 'Anatomy', 'In Parkinson disease, which basal ganglia structure shows increased activity?', 'Globus pallidus internus', ['Striatum (direct pathway)', 'Substantia nigra pars compacta', 'Thalamus'], 'Loss of dopamine increases inhibitory output from GPi to the thalamus.'),
  Q(5, 'Anatomy', 'Which way do the fibers of the external oblique run?', 'Inferomedially ("hands in pockets")', ['Superomedially', 'Horizontally', 'Vertically'], 'The internal oblique runs at right angles to it.'),
  Q(6, 'Anatomy', 'The superficial inguinal ring is an opening in which structure?', 'External oblique aponeurosis', ['Conjoint tendon', 'Transversalis fascia', 'Internal oblique'], 'The deep ring is in the transversalis fascia.'),
  Q(7, 'Microbiology', 'What is the usual course of CMV infection acquired after birth in a healthy person?', 'Asymptomatic', ['Flu-like illness with rash', 'Multisystem necrosis', 'Chronic hepatitis'], 'Most infections are silent; some cause mononucleosis-like illness.'),
  Q(8, 'Pathology', 'A 16-year-old with severe acne has blackheads. What is the first step in their formation?', 'Plugging of the hair follicle by keratin and sebum', ['Bacterial infection of sweat glands', 'Oxidized blood in the pore', 'Melanocyte hyperplasia'], 'Open comedones look black from oxidized melanin and lipid.'),
  Q(9, 'Immunology', 'A diabetic with poor leg circulation has foot gangrene. Without amputation he will die because of local failure of what?', 'Neutrophil killing of microbes', ['Complement', 'CD8+ T cells', 'NK cells'], 'Ischemia and hyperglycemia impair neutrophil function.'),
  Q(10, 'Anatomy', 'A fracture of L4 injures which structure?', 'Cauda equina', ['Conus medullaris', 'Spinal cord', 'Sympathetic trunk'], 'The cord ends at L1–L2.'),
  Q(11, 'Biochemistry', 'A patient has intention tremor, ataxia and nystagmus. Which deficiency is the cause?', 'Vitamin E', ['Essential fatty acids', 'Selenium', 'Zinc'], 'Vitamin E deficiency damages the spinocerebellar tracts and dorsal columns.'),
  Q(12, 'Physiology', 'What reduces Na+ pumping out of cells?', 'Lower extracellular K+', ['Lower extracellular Ca2+', 'Adding insulin', 'Adding ATP'], 'Na+/K+-ATPase needs extracellular K+; insulin stimulates it.'),
  Q(13, 'Pharmacology', 'Amphotericin B causes potassium loss because it binds what in human cells?', 'Cholesterol', ['Ergosterol', 'α-helical proteins', 'Phospholipase'], 'It binds ergosterol in fungi but also cholesterol, forming pores in renal tubular cells.'),
  Q(14, 'Pharmacology', 'A depressed woman also has bulimia. Which drug is contraindicated?', 'Bupropion', ['Fluoxetine', 'Sertraline', 'Mirtazapine'], 'Bupropion lowers the seizure threshold in eating disorders.'),
  Q(15, 'Pharmacology', 'Which drug blocks NMDA receptors and causes dissociative symptoms?', 'Ketamine', ['Propofol', 'Midazolam', 'Etomidate'], 'Dissociative anesthetic.'),
  Q(17, 'Endocrinology', 'Compared with a woman of normal weight, what is found in an obese woman?', 'Higher fasting insulin', ['Lower leptin', 'Higher cholesterol excretion', 'Lower triglycerides'], 'Insulin resistance; leptin is high in obesity.'),
  Q(18, 'Biochemistry', 'You want an inserted gene to be expressed only in liver cells. What do you do?', 'Link the gene to the albumin promoter', ['Inject it into the hepatic artery', 'Link it to a ubiquitous promoter', 'Insert it into mitochondria'], 'Tissue-specific promoters drive tissue-specific expression.'),
  Q(20, 'Pharmacology', 'Which drug combination is contraindicated?', 'Verapamil and atenolol', ['Lisinopril and amlodipine', 'Atenolol and amlodipine', 'Hydrochlorothiazide and lisinopril'], 'Two AV-nodal blockers risk heart block and severe bradycardia.'),
  Q(21, 'Pharmacology', 'Why is a patient told to remove a nitroglycerin patch at night?', 'To prevent nitrate tolerance', ['To prevent orthostatic hypotension', 'To prevent nightly headache', 'To prevent methemoglobinemia'], 'A daily nitrate-free interval keeps it working.'),
  Q(23, 'Biochemistry', 'A defect in acid phosphatase causes hepatosplenomegaly and neurodegeneration. Where is the problem?', 'Lysosomes', ['Peroxisomes', 'Mitochondria', 'Golgi apparatus'], 'Acid hydrolases work in lysosomes.'),
  Q(25, 'Pharmacology', 'A patient with MI has symptomatic bradycardia. What do you give?', 'Atropine', ['Metoprolol', 'Adenosine', 'Digoxin'], 'Blocks vagal tone on the SA and AV nodes.'),
  Q(26, 'Pharmacology', 'What should be monitored in a patient taking niacin?', 'Blood glucose and liver enzymes (ALT)', ['Potassium', 'Creatine kinase only', 'Thyroid function'], 'Niacin can raise glucose and uric acid and is hepatotoxic.'),
  Q(27, 'Anatomy', 'Kegel exercises strengthen which muscle?', 'Levator ani', ['Bulbospongiosus', 'Obturator internus', 'Gluteus maximus'], 'The main pelvic floor muscle.'),
  Q(30, 'Pathology', 'Three years after a colon polyp is removed, what is found at the site?', 'Normal mucosa', ['Fibrous scar', 'Granulation tissue', 'Squamous metaplasia'], 'Colonic epithelium regenerates completely.'),
  Q(31, 'Pathology', 'What are the vegetations of infective endocarditis made of?', 'Platelets and fibrin with bacteria', ['Calcium deposits', 'Immune complexes only', 'Lymphocytes'], 'Bacteria are trapped in a platelet-fibrin mesh.'),
  Q(33, 'Microbiology', 'In tinea versicolor, which enzyme is inhibited to cause pale patches?', 'Tyrosinase', ['Phenylalanine hydroxylase', 'Dopamine β-hydroxylase', 'Homogentisate oxidase'], 'Malassezia makes azelaic acid, which blocks tyrosinase.'),
  Q(34, 'Behavioral Science', 'A Korean child with his mother has round red concentric lesions 3 cm across, only on his back. What do you do?', 'Ask the mother whether he has had cupping', ['Scrape the lesions for fungus', 'Ask the child alone about abuse', 'Report child abuse'], 'Cupping is a traditional practice that leaves round marks.'),
  Q(35, 'Pharmacology', 'A man\'s blood alcohol is 360 mg/dL. How will it change over the next hours?', 'It falls by the same amount each hour', ['It halves each hour', 'It falls quickly, then slowly', 'It stays the same'], 'Ethanol metabolism is zero-order.'),
  Q(36, 'Reproductive', 'A pregnant woman has diabetes. What causes macrosomia in the baby?', 'Glucose crossing the placenta passively (facilitated diffusion)', ['Active transport of glucose', 'Insulin crossing the placenta', 'Triglycerides crossing the placenta'], 'Maternal glucose raises fetal insulin, a growth hormone for the fetus; insulin does not cross.'),
  Q(37, 'Anatomy', 'A man has a complete spinal cord transection at T3. What is he at risk of?', 'Autonomic dysreflexia', ['Complex regional pain syndrome', 'Horner syndrome only', 'Diabetes insipidus'], 'Lesions above T6 cause massive sympathetic reflex hypertension.'),
  Q(38, 'Anatomy', 'A boy has a fracture of the mandible near the midline and numbness of the lower lip and chin. Which nerve is injured?', 'Inferior alveolar nerve', ['Lingual nerve', 'Chorda tympani', 'Facial nerve'], 'It ends as the mental nerve.'),
  Q(39, 'Anatomy', 'After radical prostatectomy a man has erectile dysfunction. Which nerves were injured?', 'Pelvic splanchnic (cavernous) nerves', ['Pudendal nerve', 'Hypogastric nerve', 'Obturator nerve'], 'Parasympathetic fibers cause erection.'),
];
