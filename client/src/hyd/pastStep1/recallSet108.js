/**
 * Past Step 1 · Recall set 108: a 193-item exam-experience list (from 4.pdf, pages 724-745). Items that only make sense with their picture, or that were too vague, were left out.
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

export const RECALL_SET_108 = [
  Q(1, 'Behavioral Science', 'A 16-year-old wants contraception. First priority before prescribing?', 'Assess likely adherence and sexual history', ['School environment', 'Parental permission', 'Pelvic exam'], 'Choose a method she will use reliably.'),
  Q(2, 'Pharmacology', 'Hypokalemia on loop and thiazide diuretics. Add?', 'Spironolactone', ['Acetazolamide', 'Mannitol', 'Furosemide'], 'Potassium-sparing.'),
  Q(3, 'Endocrinology', 'Licorice (glycyrrhetinic acid) causes:', 'Hypertension and hypokalemia with low renin and aldosterone', ['Hypotension', 'Hyperkalemia', 'High aldosterone'], 'Inhibits 11β-HSD2.'),
  Q(4, 'Pharmacology', 'Ulcer drug that forms a protective barrier over the ulcer?', 'Sucralfate', ['Omeprazole', 'Misoprostol', 'Ranitidine'], 'Needs acid to polymerize.'),
  Q(5, 'Hematology', 'Family bleeding disorder with prolonged PTT and bleeding time, normal PT. Diagnosis?', 'Von Willebrand disease', ['Hemophilia A', 'Vitamin K deficiency', 'Bernard-Soulier'], 'Treat with desmopressin.'),
  Q(6, 'Anatomy', 'Pain on active abduction above 90° with normal passive motion. Diagnosis?', 'Rotator cuff tendinopathy or tear', ['AC joint injury', 'Humerus fracture', 'Adhesive capsulitis'], 'Supraspinatus impingement.'),
  Q(7, 'Anatomy', 'Erb palsy involves which roots?', 'C5-C6', ['C8-T1', 'C7', 'T2'], 'Waiter\'s tip posture.'),
  Q(8, 'Pathology', 'Diaphyseal tumor in an 11-year-old with small round blue cells. Genetics?', 't(11;22)', ['Trinucleotide repeat', 'RB1 loss', 't(9;22)'], 'Ewing sarcoma.'),
  Q(9, 'Pathology', 'Young man with sudden big toe pain. Aspirate?', 'Negatively birefringent needle-shaped crystals', ['Positively birefringent needles', 'Negatively birefringent rhomboids', 'Positively birefringent rhomboids'], 'Gout; pseudogout crystals are rhomboid and positive.'),
  Q(10, 'Pathology', 'Dry eyes and dry mouth. Serious complication?', 'Marginal zone B-cell lymphoma', ['Hepatocellular carcinoma', 'Osteosarcoma', 'Melanoma'], 'Sjögren syndrome.'),
  Q(11, 'Pathology', 'Flat brown lesion on an older man\'s sun-exposed nose. Likely?', 'Solar (senile) lentigo', ['Erysipelas', 'Seborrheic keratosis', 'Basal cell carcinoma'], 'Benign pigmented macule.'),
  Q(12, 'Genetics', 'Holoprosencephaly gene?', 'Sonic hedgehog', ['WNT7', 'FGF', 'HOX'], 'Also linked to trisomy 13.'),
  Q(13, 'Neurology', 'Parkinson disease shows overactivity of which nucleus?', 'Subthalamic nucleus (indirect pathway)', ['Substantia nigra', 'Caudate', 'Red nucleus'], 'Target for deep brain stimulation.'),
  Q(14, 'Pathology', 'Night vision loss with drusen in a middle-aged adult. Diagnosis?', 'Macular degeneration', ['Retinitis pigmentosa', 'Glaucoma', 'Cataract'], 'Dry form.'),
  Q(15, 'Pharmacology', 'Antiepileptic that causes gum hyperplasia?', 'Phenytoin', ['Valproate', 'Ethosuximide', 'Lamotrigine'], 'Also hirsutism.'),
  Q(16, 'Behavioral Science', 'A colleague who shouts at staff admits to drinking. What should you do?', 'Report to the physician health program or supervisor', ['Keep it secret', 'Confront him publicly', 'Call the police'], 'Impaired physicians must be reported.'),
  Q(17, 'Psychiatry', 'Depressed mood and anhedonia 4 weeks after delivery. Diagnosis?', 'Major depressive disorder with peripartum onset', ['Postpartum blues', 'Brief psychotic disorder', 'Adjustment disorder'], 'Lasts more than 2 weeks.'),
  Q(18, 'Psychiatry', 'Shaking episodes whenever she argues with her partner, with normal EEG. Diagnosis?', 'Conversion disorder', ['Epilepsy', 'Malingering', 'Panic disorder'], 'Functional neurologic symptoms.'),
  Q(19, 'Neurology', 'Pain from a left pelvic fracture ascends in the:', 'Right spinothalamic tract', ['Left spinothalamic tract', 'Left dorsal column', 'Right dorsal column'], 'Crosses at the spinal level.'),
  Q(20, 'Physiology', 'Efferent arteriole constriction. GFR and RPF?', 'GFR up, RPF down', ['Both up', 'Both down', 'GFR down, RPF up'], 'Filtration fraction rises.'),
  Q(21, 'Pathology', 'Hydronephrosis with normal ureters. Site of obstruction?', 'Ureteropelvic junction', ['Vesicoureteral junction', 'Urethra', 'Bladder neck'], 'Most common congenital obstruction.'),
  Q(22, 'Anatomy', 'The hymen derives from:', 'Urogenital sinus', ['Müllerian ducts', 'Wolffian ducts', 'Genital tubercle'], 'Junction of sinovaginal bulbs and sinus.'),
  Q(23, 'Microbiology', 'Classmates with parotid swelling. Complication?', 'Orchitis (mumps)', ['Meningitis only', 'Myocarditis', 'Encephalitis always'], 'Also aseptic meningitis and pancreatitis.'),
  Q(24, 'Biochemistry', 'HMG-CoA lyase deficiency impairs:', 'Ketone body formation', ['Cholesterol synthesis', 'Fatty acid synthesis', 'Glycolysis'], 'Hypoketotic hypoglycemia.'),
  Q(25, 'Behavioral Science', 'Workers exposed to asbestos are followed for years for cancer. Design?', 'Prospective cohort', ['Case-control', 'Cross-sectional', 'RCT'], 'Exposure first, then outcome.'),
  Q(26, 'Anatomy', 'Fluid from a pancreatic laceration accumulates first in the:', 'Lesser sac (omental bursa)', ['Hepatorenal recess', 'Pouch of Douglas', 'Paracolic gutter'], 'Pancreas lies behind the lesser sac.'),
  Q(27, 'Pharmacology', 'Vitamin given with isoniazid?', 'Pyridoxine (B6)', ['Thiamine', 'Folate', 'B12'], 'Prevents neuropathy.'),
  Q(28, 'Microbiology', 'HIV with bilateral interstitial infiltrates and cysts on silver stain. Organism?', 'Pneumocystis jirovecii', ['Histoplasma', 'CMV', 'Cryptococcus'], 'CD4 under 200.'),
  Q(29, 'Endocrinology', 'Hypercalcemia and a father with a pancreatic islet tumor. Test?', 'MEN1 gene testing', ['RET testing', 'VHL testing', 'BRCA testing'], 'Parathyroid, pancreas, pituitary.'),
  Q(30, 'Cardiology', 'Long QT with sensorineural deafness. Channel?', 'Potassium channel (Jervell and Lange-Nielsen)', ['Sodium channel', 'Calcium channel', 'Chloride channel'], 'Autosomal recessive.'),
  Q(31, 'Endocrinology', 'Diabetes in three generations from a young age without obesity. Type?', 'MODY (autosomal dominant)', ['Type 1', 'Type 2', 'Gestational'], 'Glucokinase or HNF mutations.'),
  Q(32, 'Anatomy', 'Emergency airway when choking cannot be relieved. Incision?', 'Cricothyroid membrane', ['Thyrohyoid membrane', 'Below the cricoid', 'Through the thyroid gland'], 'Cricothyrotomy.'),
  Q(33, 'Pharmacology', 'Progesterone antagonist used for abortion?', 'Mifepristone', ['Misoprostol', 'Clomiphene', 'Danazol'], 'Combined with misoprostol.'),
  Q(34, 'Endocrinology', 'High GH and IGF-1 with short stature. Cause?', 'IGF-1 receptor resistance', ['GH excess', 'GH receptor defect', 'IGF-1 excess'], 'IGF-1 cannot act on tissues.'),
  Q(35, 'Endocrinology', 'Short 4th and 5th metacarpals with low calcium. PTH?', 'High (pseudohypoparathyroidism)', ['Low', 'Normal', 'Absent'], 'End-organ resistance (GNAS).'),
  Q(36, 'Physiology', 'Obstructive sleep apnea effect on systemic and pulmonary resistance?', 'Both increased', ['Both decreased', 'Systemic up, pulmonary down', 'Unchanged'], 'Hypoxic vasoconstriction and sympathetic surges.'),
  Q(37, 'Pathology', 'Pernicious anemia causes hyperplasia of which cells?', 'G cells (and ECL cells)', ['Parietal cells', 'Chief cells', 'Goblet cells'], 'Achlorhydria raises gastrin.'),
  Q(38, 'Pathology', 'Cystine stones are due to a defect in:', 'Renal tubular reabsorption of dibasic amino acids', ['Purine metabolism', 'Oxalate metabolism', 'Calcium absorption'], 'Hexagonal crystals.'),
  Q(39, 'Immunology', 'Sarcoidosis hypersensitivity type?', 'Type IV', ['Type I', 'Type II', 'Type III'], 'Th1 granulomas.'),
  Q(40, 'Neurology', 'Horizontal gaze palsy with inability to adduct on lateral gaze. Lesion?', 'Medial longitudinal fasciculus', ['CN III', 'CN VI nucleus only', 'Frontal eye field'], 'Internuclear ophthalmoplegia.'),
  Q(41, 'Pathology', 'Dyspnea and bilateral infiltrates when cleaning bird cages. Diagnosis?', 'Hypersensitivity pneumonitis', ['Psittacosis', 'Asthma', 'Sarcoidosis'], 'Type III and IV reaction.'),
  Q(42, 'Cardiology', 'Tamponade 3 weeks after MI. Cause?', 'Free wall rupture or Dressler pericarditis', ['Papillary muscle rupture', 'Ventricular aneurysm only', 'Reinfarction'], 'Dressler occurs weeks after.'),
  Q(43, 'Biochemistry', 'Mitochondrial DNA mutation affects:', 'Oxidative phosphorylation', ['Glycolysis', 'Pentose phosphate pathway', 'Urea cycle'], 'Encodes electron transport proteins.'),
  Q(44, 'Microbiology', 'Endocarditis after valve replacement with gamma-hemolytic gram-positive cocci. Organism?', 'Enterococcus', ['Strep pneumoniae', 'Strep pyogenes', 'Staph aureus'], 'Also Staph epidermidis.'),
  Q(45, 'Pathology', 'Changes visible 2 hours after MI?', 'None on light microscopy', ['Neutrophils', 'Granulation tissue', 'Scar'], 'Changes appear after 4 hours.'),
  Q(46, 'Microbiology', 'After splenectomy, risk of:', 'Encapsulated organisms (S. pneumoniae)', ['Mycobacteria', 'Fungi', 'Viruses'], 'Vaccinate before surgery.'),
  Q(47, 'Microbiology', 'Linear streaks of papules after a cat scratch. Diagnosis?', 'Sporotrichosis or Bartonella', ['Tinea', 'Impetigo', 'Herpes'], 'Sporothrix spreads along lymphatics.'),
  Q(48, 'Pathology', 'Nonsmoking woman with many small lung nodules and weight loss. Cancer?', 'Adenocarcinoma', ['Squamous cell', 'Small cell', 'Mesothelioma'], 'Most common in nonsmokers.'),
  Q(49, 'Microbiology', 'Genital warts are caused by:', 'HPV 6 and 11', ['HPV 16 and 18', 'HSV', 'Molluscum'], 'Condyloma acuminatum.'),
  Q(50, 'Pathology', 'Dysplasia limited to the cervical epithelium. Diagnosis?', 'Carcinoma in situ', ['Invasive carcinoma', 'Metaplasia', 'Hyperplasia'], 'Basement membrane intact.'),
  Q(51, 'Microbiology', 'Diarrhea after clindamycin. Diagnosis?', 'Pseudomembranous colitis (C. difficile)', ['Giardia', 'Shigella', 'Lactose intolerance'], 'Treat with oral vancomycin or fidaxomicin.'),
  Q(52, 'Microbiology', 'HIV with CD4 below 50 and vascular skin papules. Organism?', 'Bartonella henselae', ['HHV-8', 'Molluscum', 'Cryptococcus'], 'Bacillary angiomatosis.'),
  Q(53, 'Pharmacology', 'Primaquine is added to chloroquine to kill:', 'Liver hypnozoites', ['Blood schizonts', 'Gametocytes only', 'Sporozoites in mosquito'], 'Prevents vivax relapse.'),
  Q(54, 'Pathology', 'RUQ pain and perihepatic adhesions in a woman with PID. Syndrome?', 'Fitz-Hugh-Curtis', ['Budd-Chiari', 'Cholecystitis', 'Hepatitis A'], 'Violin-string adhesions.'),
  Q(55, 'Pharmacology', 'Drug for HIV with hepatitis B coinfection?', 'Tenofovir (NRTI)', ['Enfuvirtide', 'Maraviroc', 'Raltegravir'], 'Covers both viruses.'),
  Q(56, 'Pathology', 'Varices without liver disease (splenic vein thrombosis). Other finding?', 'Splenomegaly', ['Ascites', 'Spider angiomas', 'Gynecomastia'], 'Isolated gastric varices.'),
  Q(57, 'Immunology', 'Acute cellular rejection is mediated by:', 'CD8 T cells against donor MHC I', ['CD8 against MHC II', 'CD4 against MHC I', 'Preformed antibodies'], 'Also CD4 cells via MHC II.'),
  Q(58, 'Immunology', 'Pepsin cleaves IgG into F(ab\')2. Function that remains?', 'Antigen binding', ['Complement activation', 'Placental transfer', 'Opsonization'], 'Fc is degraded.'),
  Q(59, 'Hematology', 'High ferritin and low serum iron. Diagnosis?', 'Anemia of chronic disease', ['Iron deficiency', 'Thalassemia', 'Sideroblastic anemia'], 'Hepcidin traps iron.'),
  Q(60, 'Pathology', 'Child with nephrotic syndrome. Lipids?', 'Increased cholesterol and triglycerides', ['Low cholesterol', 'Unchanged', 'Low triglycerides'], 'Liver makes more lipoproteins.'),
  Q(61, 'Pathology', 'Kidney transplant on cyclosporine with worsening function and interstitial infiltrate. Biopsy?', 'Acute rejection', ['Cyclosporine toxicity', 'Chronic rejection', 'CMV'], 'Mononuclear infiltrate with tubulitis.'),
  Q(62, 'Pharmacology', 'Drug that depletes B cells?', 'Rituximab', ['Basiliximab', 'Abatacept', 'Tacrolimus'], 'Anti-CD20.'),
  Q(63, 'Neurology', 'Congo red-positive vessel deposits in an elderly brain cause:', 'Lobar hemorrhage', ['Lacunar infarcts', 'Subdural hematoma', 'Hydrocephalus'], 'Cerebral amyloid angiopathy.'),
  Q(64, 'Pathology', 'Vitamin reduced in chronic kidney disease?', 'Vitamin D (calcitriol)', ['Vitamin A', 'Vitamin K', 'Vitamin B12'], 'Less 1α-hydroxylase.'),
  Q(65, 'Neurology', 'Paraneoplastic cerebellar degeneration is associated with:', 'Small cell lung, breast and ovarian cancer', ['Prostate cancer', 'Colon cancer', 'Melanoma'], 'Anti-Yo and anti-Hu antibodies.'),
  Q(66, 'Pharmacology', 'Phospholipase A2 releases:', 'Arachidonic acid', ['Diacylglycerol', 'IP3', 'Cholesterol'], 'Blocked by corticosteroids.'),
  Q(67, 'Physiology', 'Adenosine in the kidney:', 'Constricts the afferent arteriole', ['Dilates the afferent arteriole', 'Constricts the efferent only', 'Has no effect'], 'Tubuloglomerular feedback; blocked by caffeine.'),
  Q(68, 'Neurology', 'Bitemporal hemianopia in a child with calcified suprasellar mass. Diagnosis?', 'Craniopharyngioma', ['Pituitary adenoma', 'Meningioma', 'Pinealoma'], 'From Rathke pouch.'),
  Q(69, 'Pharmacology', 'Diabetes drug that closes K-ATP channels?', 'Sulfonylurea (glipizide)', ['Metformin', 'Pioglitazone', 'Acarbose'], 'Triggers insulin release.'),
  Q(70, 'Pathology', 'Painless rectal bleeding in a child. Diagnosis?', 'Meckel diverticulum', ['Intussusception', 'Hirschsprung', 'Volvulus'], 'Ectopic gastric mucosa.'),
  Q(71, 'Pathology', 'Fulminant hepatitis in a pregnant woman returning from India. Virus?', 'Hepatitis E', ['Hepatitis A', 'Hepatitis C', 'Hepatitis D'], 'High mortality in pregnancy.'),
  Q(72, 'Neurology', 'Lesion of which thalamic nucleus causes visual field loss?', 'Lateral geniculate', ['Medial geniculate', 'VPL', 'VPM'], 'Medial geniculate is hearing.'),
  Q(73, 'Pharmacology', 'Drug dose from Vd 40 L and target 2 mg/L?', '80 mg', ['20 mg', '40 mg', '160 mg'], 'Loading dose = Vd × concentration.'),
  Q(74, 'Behavioral Science', 'Earlier detection by screening without longer life. Bias?', 'Lead-time bias', ['Length-time bias', 'Selection bias', 'Recall bias'], 'Survival appears longer.'),
  Q(75, 'Behavioral Science', 'For skewed data, the best measure of center is:', 'Median', ['Mean', 'Mode', 'Range'], 'Less affected by outliers.'),
  Q(76, 'Microbiology', 'Herpes zoster virus travels to the skin via:', 'Retrograde axonal transport in sensory nerves', ['Blood', 'Lymph', 'CSF'], 'Reactivates from dorsal root or trigeminal ganglia.'),
  Q(77, 'Biochemistry', 'Lactulose lowers ammonia by:', 'Acidifying the colon, trapping NH4+', ['Raising urea synthesis', 'Killing all bacteria', 'Binding ammonia directly'], 'Osmotic laxative.'),
  Q(78, 'Microbiology', 'Complication of diphtheria?', 'Myocarditis', ['Glomerulonephritis', 'Rheumatic fever', 'Endocarditis'], 'Toxin inhibits EF-2.'),
  Q(79, 'Pathology', 'Enzymes that remodel scar tissue?', 'Matrix metalloproteinases', ['Lysyl oxidase', 'Elastase only', 'Collagenase inhibitors'], 'Need zinc.'),
  Q(80, 'Anatomy', 'Inguinal bulge extending into the scrotum in a boy. Location?', 'Lateral to the inferior epigastric vessels', ['Medial to inferior epigastric vessels', 'Below the inguinal ligament', 'At the umbilicus'], 'Indirect hernia through the deep ring.'),
  Q(81, 'Pathology', 'Crohn disease biopsy?', 'Noncaseating granulomas', ['Crypt abscesses only', 'Caseating granulomas', 'Pseudopolyps only'], 'Transmural.'),
  Q(82, 'Anatomy', 'Opening the mouth depends on which muscle?', 'Lateral pterygoid', ['Masseter', 'Temporalis', 'Medial pterygoid'], 'The others close the jaw.'),
  Q(83, 'Neurology', 'Nonfluent speech with good comprehension and poor repetition. Lesion?', 'Broca area', ['Wernicke area', 'Arcuate fasciculus', 'Angular gyrus'], 'Inferior frontal gyrus.'),
  Q(84, 'Psychiatry', 'A patient treats the doctor like her father. Concept?', 'Transference', ['Countertransference', 'Projection', 'Displacement'], 'Patient projects feelings onto the physician.'),
  Q(85, 'Pathology', 'Cocaine use in pregnancy increases risk of:', 'Placental abruption', ['Placenta previa', 'Polyhydramnios', 'Macrosomia'], 'Vasoconstriction.'),
  Q(86, 'Anatomy', 'Two cervices imply:', 'Uterus didelphys', ['Bicornuate uterus', 'Septate uterus', 'Arcuate uterus'], 'Failed Müllerian fusion.'),
  Q(87, 'Anatomy', 'Fecal incontinence after delivery. Muscle?', 'External anal sphincter', ['Internal anal sphincter', 'Piriformis', 'Obturator internus'], 'Perineal tear.'),
  Q(88, 'Pharmacology', 'Allergic rhinitis in a driver. Best antihistamine?', 'Loratadine (second generation)', ['Diphenhydramine', 'Chlorpheniramine', 'Hydroxyzine'], 'Less sedating.'),
  Q(89, 'Anatomy', 'Coloboma results from failure of:', 'Choroid fissure closure', ['Lens placode', 'Optic vesicle', 'Neural crest'], 'Associated with CHARGE.'),
];
