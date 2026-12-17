/**
 * Past Step 1 · Recall set 104: a subject-grouped exam-experience list of 54 recalls with remembered options (from 4.pdf, pages 574-581). Where the student was wrong or unsure, the standard answer is used.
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

export const RECALL_SET_104 = [
  Q(1, 'Behavioral Science', 'Piaget stage of a 12-year-old?', 'Formal operational', ['Concrete operational', 'Preoperational', 'Sensorimotor'], 'Abstract reasoning begins around 11-12.'),
  Q(2, 'Behavioral Science', 'A Muslim woman in labor with unstable vitals refuses a male doctor; he is the only one available. Best step?', 'Ask if she accepts examination with her husband present', ['Have the nurse examine and report', 'Refer her to her obstetrician 2 hours away', 'Get a court order'], 'Respect her values while providing urgent care.'),
  Q(3, 'Behavioral Science', 'A psychiatrist is attracted to a patient he treats for depression. Best action?', 'Continue treating her professionally without disclosing it', ['Tell her and end the relationship', 'Refer her without explanation', 'Tell her but keep treating'], 'Romantic relationships with psychiatric patients are never acceptable.'),
  Q(4, 'Behavioral Science', 'City of 1 million: 60 GBM cases at year start, 30 die; 30 new cases, 10 die. Year-end prevalence?', '5 per 100,000', ['6 per 100,000', '9 per 100,000', '3 per 100,000'], '60 − 30 + 30 − 10 = 50 living cases.'),
  Q(5, 'Biochemistry', 'A virus inserts a gene that lets adult cells proliferate indefinitely. Gene product?', 'Telomerase', ['RNA polymerase', 'DNA polymerase', 'Topoisomerase'], 'Maintains telomere length.'),
  Q(6, 'Biochemistry', 'Hunter syndrome accumulates substrate in:', 'Lysosomes', ['Peroxisomes', 'Golgi', 'RER'], 'Iduronate sulfatase deficiency; X-linked.'),
  Q(7, 'Biochemistry', 'Phenylalanine normalizes on diet but intellectual disability develops. Defective metabolism of?', 'Tetrahydrobiopterin (BH4)', ['Phenylalanine', 'Tyrosine', 'Folate'], 'BH4 is also needed for dopamine and serotonin synthesis.'),
  Q(8, 'Biochemistry', 'Diarrhea, dementia and a sun-exposed rash. Which amino acid is a precursor of the missing vitamin?', 'Tryptophan', ['Tyrosine', 'Methionine', 'Histidine'], 'Niacin (pellagra); also in Hartnup disease.'),
  Q(9, 'Genetics', 'High hCG and inhibin, low AFP on the quad screen. Diagnosis?', 'Trisomy 21', ['Trisomy 18', 'Trisomy 13', 'Neural tube defect'], 'Trisomy 18 has low hCG.'),
  Q(10, 'Genetics', 'Ehlers-Danlos affects skin, joints and vessels from one gene. Concept?', 'Pleiotropy', ['Anticipation', 'Allelic heterogeneity', 'Variable expressivity'], 'One gene, multiple phenotypic effects.'),
  Q(11, 'Genetics', 'Sickle cell trait is common where falciparum malaria is endemic. Concept?', 'Natural selection (heterozygote advantage)', ['Heteroplasmy', 'Pleiotropy', 'Genetic drift'], 'Carriers survive malaria better.'),
  Q(12, 'Microbiology', 'Organism involved in acne?', 'Cutibacterium (Propionibacterium) acnes', ['Staph aureus', 'Strep pyogenes', 'Malassezia'], 'Anaerobic gram-positive rod.'),
  Q(13, 'Microbiology', 'Tapeworm infection from raw fish with B12 deficiency. Organism?', 'Diphyllobothrium latum', ['Taenia solium', 'Ascaris', 'Strongyloides'], 'Treat with praziquantel.'),
  Q(14, 'Microbiology', 'Cystitis in a young woman with gram-positive cocci in clusters, novobiocin resistant. Organism?', 'Staphylococcus saprophyticus', ['Staph aureus', 'Staph epidermidis', 'Enterococcus'], 'Second commonest cause of UTI in young women.'),
  Q(15, 'Microbiology', 'Itchy pustules on the buttocks after a pool party. Transmission?', 'Contaminated warm water', ['Fecal-oral', 'Sexual', 'Respiratory'], 'Pseudomonas hot tub folliculitis.'),
  Q(16, 'Microbiology', 'Tick bite in Massachusetts. Co-infections transmitted by Ixodes?', 'Anaplasma and Babesia (and Lyme)', ['Relapsing fever and Anaplasma', 'Rocky Mountain spotted fever', 'Tularemia'], 'Ixodes carries Borrelia, Babesia and Anaplasma.'),
  Q(17, 'Microbiology', 'Rice-water diarrhea after Africa with curved gram-negative rods. Organism?', 'Vibrio cholerae', ['Campylobacter', 'ETEC', 'Shigella'], 'Toxin raises cAMP.'),
  Q(18, 'Microbiology', 'Vancomycin-resistant Enterococcus alters:', 'The peptide portion of peptidoglycan (D-Ala-D-Lac)', ['Polysaccharide portion', 'Penicillin-binding proteins', 'Ribosomes'], 'D-Ala-D-Ala changed to D-Ala-D-Lac.'),
  Q(19, 'Pharmacology', 'HIV drug most associated with lipodystrophy?', 'Protease inhibitors (e.g., ritonavir)', ['Enfuvirtide', 'Raltegravir', 'Maraviroc'], 'Fat redistribution and hyperglycemia.'),
  Q(20, 'Pharmacology', 'HIV drug that binds gp41 to block fusion?', 'Enfuvirtide', ['Maraviroc', 'Raltegravir', 'Efavirenz'], 'Maraviroc blocks CCR5.'),
  Q(21, 'Pharmacology', 'Caspofungin mechanism?', 'Inhibits β-glucan synthesis in the cell wall', ['Binds ergosterol', 'Inhibits ergosterol synthesis', 'Inhibits microtubules'], 'Echinocandin.'),
  Q(22, 'Microbiology', 'Best test for C. difficile colitis?', 'Stool test for toxin (PCR for toxin genes)', ['Stool culture', 'Blood culture', 'Colonoscopy first'], 'The organism can be normal flora.'),
  Q(23, 'Microbiology', 'Kidney transplant patient with owl-eye inclusions on biopsy. Treatment?', 'Ganciclovir', ['Acyclovir', 'Cidofovir only', 'Ribavirin'], 'CMV.'),
  Q(24, 'Cardiology', 'Pericardial effusion after a febrile viral illness. Most common viral cause?', 'Coxsackie B', ['EBV', 'Influenza', 'CMV'], 'Enteroviruses cause most viral pericarditis. The student picked influenza.'),
  Q(25, 'Microbiology', 'Atypical lymphocytes in mononucleosis are:', 'Activated CD8 T cells', ['Infected B cells', 'Activated B cells', 'Infected T cells'], 'Reactive to EBV-infected B cells.'),
  Q(26, 'Pharmacology', 'E. coli cystitis at 39 weeks of pregnancy. Drug?', 'Amoxicillin (or cephalexin, per sensitivity)', ['TMP-SMX', 'Ciprofloxacin', 'Tetracycline'], 'Sulfonamides near term risk kernicterus.'),
  Q(27, 'Pharmacology', 'Ulcerative colitis not responding to aminosalicylates. Biologic target?', 'TNF-α', ['IL-2', 'IL-5', 'CD20'], 'Infliximab or adalimumab.'),
  Q(28, 'Microbiology', 'Shock after rhinoplasty with nasal packing. Overactivated cells?', 'T cells (superantigen)', ['Macrophages directly', 'Neutrophils', 'B cells'], 'TSST-1 links MHC II to TCR.'),
  Q(29, 'Cardiology', 'Tall man with bounding carotid pulses and a diastolic murmur. Diagnosis?', 'Aortic regurgitation', ['Mitral stenosis', 'Aortic stenosis', 'VSD'], 'Marfan aortic root dilation.'),
  Q(30, 'Pharmacology', 'Main antianginal effect of nitroglycerin?', 'Venodilation lowers preload', ['Coronary dilation', 'Increased preload', 'Arteriolar dilation mainly'], 'Reduces wall stress and O2 demand.'),
  Q(31, 'Anatomy', 'Pelvic fracture with blood at the meatus. Injured urethra?', 'Membranous', ['Prostatic', 'Penile', 'Bulbar'], 'Straddle injuries hit the bulbar urethra.'),
  Q(32, 'Anatomy', 'Ejaculatory ducts (from the seminal vesicles) open into:', 'Prostatic urethra', ['Membranous urethra', 'Penile urethra', 'Bladder neck'], 'Open at the seminal colliculus. The student picked membranous.'),
  Q(33, 'Pathology', 'Renal arterioles with onion-skin thickening at autopsy. Cause?', 'Malignant hypertension', ['Diabetes', 'Amyloidosis', 'Vasculitis'], 'Hyperplastic arteriolosclerosis.'),
  Q(34, 'Anatomy', 'Infant with scrotal swelling and bowel obstruction. Embryologic defect?', 'Patent processus vaginalis', ['Undescended testis', 'Patent urachus', 'Persistent vitelline duct'], 'Indirect inguinal hernia.'),
  Q(35, 'Pathology', 'Esophageal tumor in the lower third in a man with reflux. Histology?', 'Adenocarcinoma', ['Squamous cell carcinoma', 'Leiomyoma', 'Small cell'], 'Arises from Barrett metaplasia.'),
  Q(36, 'Pathology', 'Older woman with rectal bleeding and outpouchings on barium enema. Pathology?', 'False diverticula (mucosa and submucosa only)', ['True diverticula', 'Polyps', 'Ulcerative colitis'], 'Sigmoid diverticulosis.'),
  Q(37, 'Neurology', 'Boy with focal seizures and a ring-enhancing temporal lesion after otitis media. Diagnosis?', 'Brain abscess', ['Glioblastoma', 'HSV encephalitis', 'Meningitis'], 'Spread from the middle ear.'),
  Q(38, 'Pharmacology', 'Drug of choice for trigeminal neuralgia?', 'Carbamazepine', ['Gabapentin', 'Sumatriptan', 'Phenytoin'], 'Na channel blocker.'),
  Q(39, 'Neurology', 'Loss of vibration and proprioception in the left leg only. Lesion?', 'Left fasciculus gracilis', ['Right fasciculus gracilis', 'Left fasciculus cuneatus', 'Right spinothalamic tract'], 'Dorsal columns are ipsilateral; gracilis is medial.'),
  Q(40, 'Pharmacology', 'Acute gout attack of the knee. Best drug now?', 'Indomethacin', ['Allopurinol', 'Aspirin', 'Probenecid'], 'Aspirin worsens urate retention.'),
  Q(41, 'Endocrinology', 'Basal body temperature rises after ovulation and stays high beyond 2 weeks. Cause?', 'Pregnancy', ['Anovulation', 'Menopause', 'Luteal phase defect'], 'Progesterone from the corpus luteum keeps temperature high.'),
  Q(42, 'Pharmacology', 'After one month of acetazolamide: urine pH, serum HCO3, serum pH?', 'Increased, decreased, decreased', ['Decreased, increased, increased', 'Increased, increased, increased', 'Decreased, decreased, decreased'], 'Bicarbonate loss causes metabolic acidosis.'),
  Q(43, 'Pharmacology', 'Neomycin helps hepatic encephalopathy by:', 'Killing ammonia-producing gut bacteria', ['Acidifying the stool', 'Increasing urea cycle activity', 'Binding ammonia'], 'Lactulose acidifies; neomycin reduces bacteria.'),
  Q(44, 'Cardiology', 'Sudden dyspnea 2 days after MI. Likely?', 'Papillary muscle rupture', ['Dressler syndrome', 'Ventricular aneurysm', 'Free wall rupture'], 'Acute mitral regurgitation and pulmonary edema.'),
  Q(45, 'Hematology', 'Platelets fall days after heparin. Mechanism?', 'IgG antibodies against heparin-PF4 complexes', ['Direct platelet toxicity', 'Splenic sequestration', 'Marrow suppression'], 'HIT is a thrombotic risk.'),
];
