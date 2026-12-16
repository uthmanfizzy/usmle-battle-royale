/**
 * Past Step 1 · April 2016: questions rebuilt from a team-written list of about
 * 60 Step 1 recalls headed "Team work April 2016", with the choices they
 * remembered, from a large recall compilation.
 *
 * Each recall was rebuilt into a short question: the recalled answer plus
 * three wrong choices. Recalls with no usable answer, ones that need a
 * figure the notes do not have, and repeats were left out; where the recalled
 * answer was wrong it was corrected against standard Step 1 teaching, and the
 * explanation gives the right point.
 *
 * Q(n, subject, stem, answer, [wrong choices], why): n = the recall's number
 * in the list. Choices are shuffled when played. Only append: a question's
 * position is part of its rating id.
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

export const RECALLS_2016_APR = [
  { ...Q(1, 'Pharmacology', 'Dose-response curves shown; the unlabeled curve is the control. Which drug has the same potency but lower efficacy?', 'C', ['A', 'B', 'D'], 'Same EC50 (half-maximal dose) with a lower maximum.'), img: IMG + 'a16-1.jpg', imgAlt: 'Dose-response curves: normal, A, B, C and D' },
  Q(3, 'Hematology', 'Bleeding after tooth extraction; ristocetin test abnormal, platelet size normal, platelet adhesion low. What is low?', 'von Willebrand factor', ['GpIIb/IIIa', 'GpIb', 'Factor VIII alone'], 'vWD is the most common inherited bleeding disorder.'),
  Q(4, 'Pathology', 'Smoker with ring-enhancing brain lesions in the posterior fossa; history of BPH and resected hyperplastic colon polyps. Source of metastases?', 'Lung adenocarcinoma', ['Prostate adenocarcinoma', 'Colon adenocarcinoma', 'Melanoma'], 'Lung is the commonest source of brain metastases.'),
  Q(5, 'Psychiatry', 'Six months after his wife\'s death, a man sleeps poorly, hears her voice and blames a survivor. Which finding is most worrying?', 'Feeling worthless with no meaning or hope', ['Hearing his wife\'s voice', 'Anger at the friend who survived', 'Trouble sleeping'], 'Worthlessness and hopelessness point to major depression, not grief.'),
  Q(6, 'Pathology', 'Cholesterol gallstones form when bile has?', 'Less bile salt, more cholesterol', ['More bile salt, less cholesterol', 'More bilirubin', 'More lecithin'], 'Supersaturation with cholesterol.'),
  Q(7, 'Pharmacology', 'Bethanechol overdose. Effect on heart rate?', 'Decreased', ['Increased', 'No change', 'Ventricular tachycardia'], 'Muscarinic agonist.'),
  Q(8, 'Pharmacology', 'A glaucoma drug causes breathing difficulty. Which?', 'Timolol', ['Latanoprost', 'Brimonidine', 'Acetazolamide'], 'Nonselective β-blocker causes bronchospasm.'),
  Q(9, 'Pathology', 'Cause of kidney failure in multiple myeloma?', 'Bence Jones proteins (light chain cast nephropathy)', ['Amyloid only', 'Hypokalemia', 'Urate stones only'], 'Also hypercalcemia.'),
  Q(10, 'Physiology', 'A pale newborn\'s low hemoglobin corrects in a week. Hormone source?', 'Kidney (erythropoietin)', ['Liver', 'Bone marrow', 'Spleen'], 'After birth EPO comes mainly from the kidney.'),
  Q(11, 'Pharmacology', 'Drug for paroxysmal nocturnal hemoglobinuria works on?', 'Complement (C5)', ['CD55 production', 'Erythropoietin receptor', 'Iron absorption'], 'Eculizumab.'),
  Q(12, 'Pathology', 'After cardiac catheterization: livedo reticularis, blue toes and creatinine 0.8 to 1.9. Cause?', 'Cholesterol emboli to the renal arteries', ['Contrast nephropathy', 'Renal artery atherosclerosis', 'Renal vein thrombosis'], 'Also eosinophilia and low complement.'),
  Q(13, 'Pharmacology', 'Colchicine works on?', 'β-tubulin (microtubules), reducing neutrophil migration', ['Xanthine oxidase', 'COX-2', 'URAT1'], 'Acute gout.'),
  Q(15, 'Pharmacology', 'Two weeks on low-dose statin: severe muscle pain, normal CK. Next step?', 'Stop the statin', ['Continue the same dose', 'Add a fibrate', 'Check thyroid only'], 'Restart later at a lower dose or with another statin.'),
  Q(16, 'Microbiology', 'Teacher with runny nose, fever and muscle aches. Cause?', 'Influenza', ['Bronchitis', 'Strep throat', 'Mycoplasma'], 'Myalgia points to flu.'),
  Q(17, 'Pediatrics', '9-month-old, exclusively breastfed, now underweight. What is lacking in breast milk?', 'Iron', ['Carbohydrate', 'Protein', 'Calcium'], 'Also vitamin D; start iron-rich foods at 6 months.'),
  Q(18, 'Biochemistry & Genetics', 'A girl eats only a cheeseburger, fries and pie each day. What is lacking?', 'Iron (and vitamins)', ['Calcium', 'Protein', 'Phosphorus'], 'Cheese gives calcium.'),
  Q(19, 'Physiology', 'Healthy older person with low FEV1. Why?', 'Increased lung compliance (less elastic recoil)', ['Decreased compliance', 'Stronger diaphragm', 'More surfactant'], 'Aging lung behaves like mild emphysema.'),
  { ...Q(20, 'Pathology', 'Colon polyp shown. Diagnosis?', 'Lipoma', ['Adenoma', 'Hyperplastic polyp', 'Leiomyoma'], 'Mature fat in the submucosa.'), img: IMG + 'a16-20.jpg', imgAlt: 'Colon wall with mature fat beneath the mucosa' },
  Q(21, 'Pathology', 'Patient with past colon cancer suddenly has many seborrheic keratoses. Concern?', 'Internal malignancy (Leser-Trélat sign)', ['Normal aging', 'Psoriasis', 'Drug reaction'], 'Often GI adenocarcinoma.'),
  Q(22, 'Pharmacology', 'Why stop ibuprofen when starting aspirin for heart protection?', 'Ibuprofen reversibly blocks COX-1 and keeps aspirin from binding', ['They raise bleeding together only', 'Ibuprofen speeds aspirin clearance', 'They cause kidney failure'], 'Aspirin must reach serine 529 to acetylate COX-1.'),
  Q(23, 'Pharmacology', 'Kidney failure with GERD. Which drug needs no dose change?', 'Proton pump inhibitor', ['Ranitidine', 'Sucralfate|aluminum accumulates', 'Cimetidine'], 'PPIs are cleared by the liver.'),
  Q(24, 'Pharmacology', 'Why is naloxone combined with buprenorphine for home use?', 'Naloxone blocks euphoria if the tablet is injected', ['Naloxone boosts the effect', 'It prevents constipation', 'It slows absorption'], 'Naloxone is not absorbed orally.'),
  Q(25, 'Physiology', 'Hemorrhagic shock. What happens in the adrenal medulla?', 'Tyrosine hydroxylase activity increases', ['Dopamine decarboxylase is inhibited', 'PNMT falls', 'Catecholamine release stops'], 'Rate-limiting step of catecholamine synthesis.'),
  Q(26, 'Biochemistry & Genetics', 'Healthy 43-year-old pregnant woman. Fetus most at risk of?', 'Down syndrome', ['Neural tube defect', 'Cleft lip', 'Achondroplasia'], 'Maternal age raises nondisjunction.'),
  Q(27, 'Pathology', 'Child with autosomal recessive polycystic kidney disease. Look for?', 'Congenital hepatic fibrosis', ['Berry aneurysms', 'Pancreatic cysts', 'Mitral prolapse'], 'Portal hypertension. (The recall wrote cirrhosis.)'),
  Q(28, 'Pathology', 'In megaloblastic anemia, what is decreased?', 'Thymidine', ['Adenosine', 'Uracil', 'Guanosine'], 'dTMP synthesis needs folate.'),
  Q(29, 'Pathology', 'Child with nephrotic syndrome. What is high in serum?', 'Cholesterol', ['Albumin', 'IgA', 'Antithrombin'], 'The liver makes more lipoproteins.'),
  Q(30, 'Anatomy', 'Dilated common hepatic and intrahepatic bile ducts. Where is the stone?', 'Common bile duct', ['Cystic duct', 'Pancreatic duct', 'Gallbladder neck'], 'Obstruction below the hepatic duct.'),
  Q(31, 'Pathology', 'Bedbound 80-year-old after a stroke has a skin breakdown over the coccyx. Cause?', 'Pressure ulcer', ['Vitamin C deficiency', 'Cellulitis', 'Vasculitis'], 'Reposition every 2 hours.'),
  Q(32, 'Biochemistry & Genetics', 'Mother has sickle cell disease, father has trait. Chance a child has trait?', '1/2', ['1/4', '3/4', '0'], 'All children get S from mother; half get A from father.'),
  Q(33, 'Behavioral Science', 'Patient with a poor prognosis says "let\'s start chemo right away, I need to beat this". Best reply?', 'Ask what he understands about his prognosis', ['Start chemotherapy now', 'Talk about hospice immediately', 'Refer to psychiatry'], 'Find out what he knows before giving more information.'),
  Q(34, 'Pathology', 'Black girl with a keloid after ear piercing. Mediator?', 'TGF-β (excess type III collagen)', ['VEGF', 'TNF-α', 'IL-2'], 'Overgrowth beyond the wound.'),
  Q(35, 'Biochemistry & Genetics', 'An autosomal recessive disease is more common among the Amish. Why?', 'Founder effect', ['Natural selection', 'Mutation rate', 'Heterozygote advantage'], 'Small founding population.'),
  Q(36, 'Pathology', 'Older woman in a wheelchair after hip fracture skips rehabilitation. Main risk?', 'Subdural hematoma from falls while transferring', ['Depression', 'Cerebral infarction', 'Pneumonia'], 'Elderly atrophic brain with stretched bridging veins.'),
  Q(37, 'Physiology', 'First place carbohydrate digestion begins?', 'Mouth (salivary amylase)', ['Stomach', 'Pancreas', 'Small intestine'], 'Salivary α-amylase.'),
  Q(38, 'Immunology', 'Without MHC II, which cells are reduced?', 'CD4 T cells', ['CD8 T cells', 'NK cells', 'Neutrophils'], 'Bare lymphocyte syndrome.'),
  Q(39, 'Pathology', 'Obese woman with iron deficiency and pica in every pregnancy. Which weight-loss method should NOT be advised?', 'Gastric bypass', ['Diet change', 'Exercise', 'Behavioral therapy'], 'Bypass worsens iron and B12 absorption.'),
  Q(40, 'Anatomy', 'Femoral line insertion point: midway between?', 'Anterior superior iliac spine and pubic symphysis (midinguinal point)', ['Anterior inferior iliac spine and pubic symphysis', 'ASIS and pubic tubercle', 'ASIS and rectus abdominis'], 'Femoral vein lies medial to the artery.'),
  Q(41, 'Psychiatry', 'Brain abnormality in schizophrenia?', 'Enlarged ventricles with reduced hippocampus', ['Caudate atrophy', 'Cerebellar atrophy', 'Pineal calcification'], 'Also dopamine excess in mesolimbic paths.'),
  Q(42, 'Anatomy', 'Psoas abscess with an absent cremasteric reflex. Nerve?', 'Genitofemoral nerve', ['Iliohypogastric nerve', 'Ilioinguinal nerve', 'Obturator nerve'], 'It pierces the psoas.'),
  Q(43, 'Pathology', 'EF below 30%, both ventricles dilated with thrombi, and a lung consolidation with effusion. Cause of the lung findings?', 'Embolus from the right ventricle (pulmonary infarct)', ['Embolus from the left ventricle', 'Pulmonary hypertension', 'Pneumonia'], 'Right-sided thrombi go to the lungs.'),
  Q(44, 'Biochemistry & Genetics', 'Main fuel of the heart in diabetic ketoacidosis?', 'Ketone bodies (acetoacetate)', ['Glucose', 'Lactate', 'Amino acids'], 'Heart uses fatty acids and ketones.'),
  Q(45, 'Pathology', 'A drug to prevent radiation damage should target?', 'Free radical formation', ['Lymphocytes', 'Collagen', 'Platelets'], 'Ionizing radiation forms hydroxyl radicals.'),
  { ...Q(46, 'Pathology', 'Young man with an itchy rash that began 10 days ago with one patch, shown. Diagnosis?', 'Pityriasis rosea', ['Tinea corporis', 'Psoriasis', 'Secondary syphilis'], 'Herald patch, then a Christmas-tree pattern; HHV-6/7.'), img: IMG + 'a16-46.jpg', imgAlt: 'Oval scaly patches on the trunk' },
  Q(47, 'Behavioral Science', 'Drinking is linked to only one breast cancer subtype. How to analyze?', 'Stratification', ['Matching', 'Randomization', 'Blinding'], 'Analyze separately by subtype.'),
  Q(48, 'Anatomy', 'Pericardiectomy for constrictive pericarditis risks which nerve?', 'Phrenic nerve', ['Vagus', 'Long thoracic', 'Recurrent laryngeal'], 'Runs on the pericardium anterior to the lung root.'),
  Q(49, 'Biochemistry & Genetics', 'A man has severe hemochromatosis; his younger sister has the same genotype but mild disease. Why?', 'Sex-limited expression (menstrual iron loss)', ['Age penetrance', 'Anticipation', 'Imprinting'], 'Women present later.'),
  Q(50, 'Anatomy', 'After vaginal delivery with a fourth-degree tear, she is at risk of?', 'Fecal incontinence', ['Urinary retention', 'Uterine prolapse', 'Pudendal neuralgia'], 'External anal sphincter damage.'),
  Q(51, 'Microbiology', 'Gram-negative bacterium with a type III secretion system (injectisome). Example?', 'Pseudomonas aeruginosa', ['Staphylococcus aureus', 'Streptococcus pyogenes', 'Clostridium'], 'Also Salmonella, Shigella, E coli.'),
  { ...Q(52, 'Anatomy', 'CT: both lateral ventricles dilated, third ventricle normal; a small mass at the arrow. Site of obstruction?', 'Interventricular foramen (of Monro)', ['Cerebral aqueduct', 'Fourth ventricle outlets', 'Arachnoid granulations'], 'Colloid cyst of the third ventricle.'), img: IMG + 'a16-52.jpg', imgAlt: 'Axial head CTs with arrows on the lateral ventricles' },
  Q(60, 'Anatomy', 'Surgical portosystemic shunt connecting which veins?', 'Splenic vein to left renal vein', ['Portal vein to hepatic vein', 'IVC to SVC', 'Inferior mesenteric to femoral'], 'Distal splenorenal (Warren) shunt.'),
];
