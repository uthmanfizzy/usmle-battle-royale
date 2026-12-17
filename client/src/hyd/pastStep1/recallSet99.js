/**
 * Past Step 1 · Recall set 99: a subject-by-subject exam-experience list (behavioral science, biostats, biochemistry, immunology, microbiology and more) with the student's answers (from 4.pdf, pages 349-362). Items repeating recall set 98 were left out; where the student was wrong or unsure, the standard answer is used.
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

export const RECALL_SET_99 = [
  Q(1, 'Psychiatry', 'A woman has had 2 years of visits for headaches and joint pain, distressed that no doctor can help. Diagnosis?', 'Somatic symptom disorder', ['Conversion disorder', 'Illness anxiety disorder', 'Malingering'], 'Excessive distress about real physical symptoms for over 6 months.'),
  Q(2, 'Behavioral Science', 'A 14-month-old says only "mama" and "dada". Next step?', 'Reassure the mother', ['Hearing test', 'Speech therapy referral', 'Developmental screening for autism'], 'One or two words at 12-15 months is normal.'),
  Q(3, 'Psychiatry', 'A newborn\'s glucose readings at home differ from those the mother reports. Suspect?', 'Factitious disorder imposed on another', ['Glucometer error', 'Congenital hyperinsulinism', 'Neonatal adrenal insufficiency'], 'Fabricated symptoms or readings by a caregiver.'),
  Q(4, 'Psychiatry', 'Cravings in addiction are linked to:', 'Increased dopamine in the nucleus accumbens (mesolimbic pathway)', ['Decreased serotonin in the raphe', 'Increased GABA in the VTA', 'Decreased norepinephrine in the locus ceruleus'], 'The mesolimbic reward pathway drives craving.'),
  Q(5, 'Behavioral Science', 'A child cannot describe his pain. How should the interview start?', 'Open-ended questions', ['Closed yes-or-no questions', 'Ask the mother only', 'Leading questions'], 'Open questions let the patient tell the story.'),
  Q(6, 'Behavioral Science', 'An older man living alone wandered off; his daughter brings him. How to interview?', 'Interview him alone, paying attention to cognition', ['Interview only the daughter', 'Interview both together only', 'Refer to neurology without interviewing'], 'Respect his autonomy while assessing capacity.'),
  Q(7, 'Behavioral Science', 'A cigarette tax is an example of:', 'Community-level (population) primary prevention', ['Secondary prevention', 'Tertiary prevention', 'Quaternary prevention'], 'Policies that reduce exposure across a population are primary prevention.'),
  Q(8, 'Behavioral Science', 'Which test analyzes data in a 2x2 table of categorical variables?', 'Chi-square', ['t-test', 'ANOVA', 'Pearson correlation'], 'Chi-square compares proportions between categories.'),
  Q(9, 'Behavioral Science', 'Children with and without enuresis are compared for hours of TV watched. Design?', 'Case-control', ['Cohort', 'Cross-sectional', 'Randomized trial'], 'Groups are chosen by outcome and compared for past exposure.'),
  Q(10, 'Behavioral Science', 'Mean BP 120, SD 10. What fraction is above 130?', 'About 16%', ['About 2.5%', 'About 34%', 'About 50%'], '130 is +1 SD.'),
  Q(11, 'Biochemistry', 'How is gene expression silenced in chromatin?', 'Condensation into heterochromatin', ['Histone acetylation', 'Euchromatin formation', 'DNA demethylation'], 'Tightly packed heterochromatin is transcriptionally inactive.'),
  Q(12, 'Biochemistry', 'Aneuploidy can result from a defect in which structure?', 'Kinetochore', ['Centromere-free telomere', 'Nucleolus', 'Lamin'], 'Kinetochores attach chromosomes to spindle microtubules.'),
  Q(13, 'Biochemistry', 'HGPRT has an increased Km (lower affinity). Effect?', 'Increased de novo purine synthesis', ['Decreased uric acid', 'Increased pyrimidine synthesis', 'Decreased PRPP'], 'Less salvage leaves more PRPP, driving de novo synthesis and uric acid.'),
  Q(14, 'Pharmacology', 'Allopurinol is added to chemotherapy. Which drug dose must be reduced?', '6-mercaptopurine (or azathioprine)', ['Methotrexate', 'Cyclophosphamide', 'Vincristine'], 'Xanthine oxidase metabolizes 6-MP.'),
  Q(15, 'Biochemistry', 'A disorder appears in children of a consanguineous marriage. Inheritance?', 'Autosomal recessive', ['Autosomal dominant', 'X-linked dominant', 'Mitochondrial'], 'Related parents are more likely to share the same recessive allele.'),
  Q(16, 'Neurology', 'Marker for astrocytes?', 'GFAP', ['Synaptophysin', 'S-100 only', 'Desmin'], 'Glial fibrillary acidic protein is an intermediate filament.'),
  Q(17, 'Biochemistry', 'Y-chromosome DNA is found on an autosome in a healthy person. How?', 'Balanced translocation', ['Nondisjunction', 'Uniparental disomy', 'Mosaicism'], 'Genetic material moved between chromosomes without loss.'),
  Q(18, 'Endocrinology', 'In diabetic ketoacidosis, which changes occur?', 'Less peripheral glucose uptake, more gluconeogenesis and glycogenolysis', ['More glucose uptake', 'Less lipolysis', 'Less ketogenesis'], 'Without insulin, glucagon dominates.'),
  Q(19, 'Biochemistry', 'Pompe disease: deficient lysosomal enzyme?', 'Acid maltase (acid α-glucosidase)', ['Glucose-6-phosphatase', 'Muscle phosphorylase', 'Debranching enzyme'], 'Glycogen builds up in lysosomes of heart and muscle.'),
  Q(20, 'Hematology', 'A man has paroxysmal nocturnal hemoglobinuria. Where is the defect?', 'Acquired somatic mutation in a stem cell (PIGA gene)', ['X inactivation', 'Inherited germline mutation', 'Post-translational cleavage of CD59'], 'PIGA loss prevents GPI anchors for CD55 and CD59.'),
  Q(21, 'Anatomy', 'Lymph from the glans penis drains to:', 'Deep inguinal nodes', ['Superficial inguinal nodes', 'Para-aortic nodes', 'Internal iliac nodes'], 'The penile skin drains to superficial nodes; the glans to deep nodes.'),
  Q(22, 'Immunology', 'Which cytokine is key for granuloma formation in TB?', 'TNF-α', ['IL-4', 'IL-10', 'IL-5'], 'Anti-TNF drugs can reactivate latent TB.'),
  Q(23, 'Physiology', 'Pain after trauma is mediated mainly by:', 'Bradykinin (with PGE2)', ['Histamine', 'Serotonin', 'Leukotrienes'], 'Bradykinin directly stimulates nociceptors.'),
  Q(24, 'Immunology', 'Immediate hypersensitivity is mediated by:', 'IgE', ['IgG', 'IgM', 'T cells'], 'IgE on mast cells triggers degranulation.'),
  Q(25, 'Immunology', 'No MHC class II expression in the thymus. Effect?', 'No positive selection of CD4+ T cells', ['No CD8+ T cells', 'No B cells', 'No NK cells'], 'CD4+ T cells need MHC II for positive selection.'),
  Q(26, 'Immunology', 'Mice lacking Paneth cells lack which antimicrobial?', 'Defensins', ['Granzyme B', 'Lactoferrin', 'Lysozyme only'], 'Paneth cells secrete α-defensins; defects are linked to Crohn disease.'),
  Q(27, 'Immunology', 'Cytotoxic T cells lacking perforin can still induce apoptosis through:', 'Fas ligand binding Fas', ['CD40', 'MHC II', 'IL-2'], 'FasL-Fas activates caspase-8.'),
  Q(28, 'Microbiology', 'After cystoscopy, gram-positive cocci grow. Drug of choice without known resistance?', 'Vancomycin', ['Linezolid', 'Nafcillin', 'Gentamicin'], 'Empiric coverage for enterococci and MRSA.'),
  Q(29, 'Microbiology', 'A patient with prior rheumatic fever has fever, a regurgitant murmur and splenomegaly. Next step?', 'Blood cultures', ['ASO titer', 'Throat swab', 'Echocardiogram only'], 'Suspected endocarditis needs three sets of blood cultures.'),
  Q(30, 'Microbiology', 'UTI in a patient allergic to sulfonamides. First-line?', 'Nitrofurantoin', ['Ampicillin plus gentamicin', 'TMP-SMX', 'Vancomycin'], 'Nitrofurantoin is first-line for uncomplicated cystitis.'),
  Q(31, 'Microbiology', 'A pregnant immigrant with prior TB has bloody sputum and weight loss. Next step?', 'Chest x-ray (with abdominal shielding)', ['Sputum culture only', 'Pulmonary function test', 'Wait until after delivery'], 'CXR is safe in pregnancy; then sputum smears and culture.'),
  Q(32, 'Pathology', 'Milky white pleural fluid contains:', 'Triglycerides (chylothorax)', ['Cholesterol crystals', 'Pus', 'Protein only'], 'Thoracic duct injury or lymphoma leaks chylomicrons.'),
  Q(33, 'Pathology', 'An injection drug user dies of renal failure; kidneys show amyloid. Type?', 'AA amyloid', ['AL amyloid', 'β2-microglobulin', 'Transthyretin'], 'Chronic infection (skin abscesses) produces serum amyloid A.'),
  Q(34, 'Pharmacology', 'In chronic kidney disease, how are loading dose and dosing interval adjusted?', 'Same loading dose; longer interval', ['Lower loading dose; same interval', 'Higher loading dose', 'Shorter interval'], 'Loading dose depends on Vd; maintenance depends on clearance.'),
  Q(35, 'Pharmacology', 'Which decongestant is used to make methamphetamine?', 'Pseudoephedrine', ['Phenylephrine', 'Oxymetazoline', 'Dextromethorphan'], 'Sales are restricted for this reason.'),
  Q(36, 'Pharmacology', 'Antiarrhythmic that causes pulmonary fibrosis?', 'Amiodarone', ['Sotalol', 'Lidocaine', 'Verapamil'], 'Also thyroid, liver and skin toxicity.'),
  Q(37, 'Anatomy', 'Damage to the recurrent laryngeal nerve during thyroid surgery causes:', 'Loss of vocal cord abduction (hoarseness)', ['Loss of cricothyroid function', 'Loss of laryngeal sensation above the cords', 'Loss of swallowing'], 'Posterior cricoarytenoid, the only abductor, is supplied by the RLN.'),
  Q(38, 'Endocrinology', 'Metabolic effects of acromegaly?', 'Lipolysis up, glucose uptake down, gluconeogenesis up', ['Lipolysis down, glucose uptake up', 'Gluconeogenesis down', 'Insulin sensitivity up'], 'GH is diabetogenic.'),
  Q(39, 'Endocrinology', 'A 2-week-old has high TSH with normal T3 and T4. Next step?', 'Repeat thyroid tests (follow up)', ['Start levothyroxine now', 'Thyroid ultrasound', 'Radioactive iodine scan'], 'Mild TSH elevation with normal T4 often resolves; recheck soon.'),
  Q(40, 'Anatomy', 'A midline bulge between xiphoid and umbilicus after pregnancy. Which structure is weak?', 'Linea alba (rectus abdominis separation)', ['External oblique', 'Transversus abdominis', 'Arcuate line'], 'Diastasis recti widens the linea alba.'),
  Q(41, 'Pathology', 'Which cells cause fibrosis in cirrhosis?', 'Hepatic stellate (Ito) cells', ['Kupffer cells', 'Hepatocytes', 'Cholangiocytes'], 'Activated stellate cells become myofibroblasts.'),
  Q(42, 'Pathology', 'A 35-year-old woman on oral contraceptives has an incidental liver mass. Likely?', 'Hepatic adenoma', ['Hemangioma', 'Hepatocellular carcinoma', 'Focal nodular hyperplasia only in men'], 'OCPs promote adenomas, which can rupture.'),
  Q(43, 'Biochemistry', 'Low nitric oxide. Which amino acid could be supplemented?', 'Arginine', ['Glutamine', 'Tryptophan', 'Lysine'], 'NO synthase converts arginine to citrulline and NO.'),
  Q(44, 'Anatomy', 'A retroperitoneal bleed comes from which part of the duodenum?', 'Second (descending) part', ['First part (bulb)', 'Jejunum', 'Duodenal cap'], 'Duodenum parts 2-4 are retroperitoneal; the first part is mostly intraperitoneal.'),
  Q(45, 'Pharmacology', 'An elderly woman on NSAIDs has a gastric ulcer. Drug to heal it?', 'Omeprazole', ['Bismuth', 'Misoprostol only', 'Sucralfate'], 'PPIs heal NSAID ulcers fastest.'),
  Q(46, 'Physiology', 'A high-fat meal stimulates which hormone most?', 'CCK', ['Secretin', 'Gastrin', 'GIP'], 'Fatty acids and amino acids in the duodenum release CCK.'),
  Q(47, 'Hematology', 'Low haptoglobin indicates:', 'Intravascular hemolysis', ['Extravascular hemolysis only', 'Iron deficiency', 'Liver failure'], 'Haptoglobin binds free hemoglobin and is consumed.'),
  Q(48, 'Hematology', 'An HIV patient has isolated thrombocytopenia. Likely?', 'Immune thrombocytopenia (ITP)', ['TTP', 'DIC', 'Aplastic anemia'], 'HIV commonly causes ITP.'),
  Q(49, 'Pharmacology', 'Chelator for copper (Wilson disease)?', 'Penicillamine', ['Deferoxamine', 'Dimercaprol', 'EDTA'], 'Trientine and zinc are alternatives.'),
  Q(50, 'Anatomy', 'Jersey finger of the index finger. Nerve to the injured muscle?', 'Median (anterior interosseous) nerve', ['Ulnar nerve', 'Radial nerve', 'Musculocutaneous'], 'FDP to the index and middle fingers is median.'),
  Q(51, 'Anatomy', 'The Adams forward bend test screens for:', 'Scoliosis', ['Spondylolisthesis', 'Disc herniation', 'Ankylosing spondylitis'], 'A rib hump appears on bending forward.'),
  Q(52, 'Pharmacology', 'An asthmatic child on oral steroids grows poorly. Mechanism?', 'Steroids inhibit growth plate chondrocytes and GH action', ['Steroids cause hypothyroidism', 'Steroids raise IGF-1', 'Steroids block vitamin D absorption only'], 'Long-term systemic steroids suppress linear growth.'),
  Q(53, 'Pathology', 'A pearly ulcerated lesion on the nose. Diagnosis?', 'Basal cell carcinoma', ['Squamous cell carcinoma', 'Melanoma', 'Keratoacanthoma'], 'Rodent ulcer with rolled edges.'),
  Q(54, 'Pathology', 'Age spots on the back of an old woman\'s hands. Where are the pigment cells?', 'Stratum basale', ['Stratum spinosum', 'Stratum granulosum', 'Dermis'], 'Melanocytes sit in the basal layer.'),
  Q(55, 'Neurology', 'Ipsilateral CN III palsy and contralateral hemiparesis. Lesion?', 'Midbrain (Weber syndrome)', ['Pons', 'Medulla', 'Internal capsule'], 'Damage to the oculomotor fascicles and cerebral peduncle.'),
  Q(56, 'Neurology', 'Pain after a stroke on the opposite side. Lesion?', 'Thalamus (Dejerine-Roussy)', ['Internal capsule', 'Putamen', 'Cerebellum'], 'Thalamic pain syndrome follows VPL infarction.'),
  Q(57, 'Neurology', 'Dementia with visual hallucinations and parkinsonism. Diagnosis?', 'Lewy body dementia', ['Alzheimer disease', 'Frontotemporal dementia', 'Vascular dementia'], 'α-synuclein inclusions; sensitive to antipsychotics.'),
  Q(58, 'Neurology', 'Raised 14-3-3 protein in CSF suggests:', 'Prion disease (CJD)', ['Multiple sclerosis', 'Alzheimer disease', 'HSV encephalitis'], 'Rapid dementia with myoclonus.'),
  Q(59, 'Neurology', 'An irregular pupil (coloboma). Embryologic cause?', 'Failure of the optic (choroid) fissure to close', ['Neural crest migration failure', 'Lens placode failure', 'Retinal detachment'], 'The choroid fissure normally closes in week 7.'),
  Q(60, 'Pharmacology', 'A patient with Parkinson disease develops psychosis. Contraindicated drug?', 'Haloperidol', ['Quetiapine', 'Clozapine', 'Pimavanserin'], 'Strong D2 blockade worsens parkinsonism.'),
  Q(61, 'Anatomy', 'Horseshoe kidney results from fusion of:', 'The inferior poles of the metanephric blastema', ['The ureteric buds', 'The pronephros', 'The mesonephric ducts'], 'It gets trapped under the IMA.'),
];
