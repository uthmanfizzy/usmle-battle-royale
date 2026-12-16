/**
 * Past Step 1 · Recall set 64 (undated): questions rebuilt from one
 * student's ("SIDDHi") topic-by-topic recall list of 140 short items, from a
 * large recall compilation. The notes give no exam date. Many items name only
 * a topic; only those with a clear question and answer were kept.
 *
 * Each recall was rebuilt into a short question: the correct answer plus
 * three wrong choices. Recalls with no clear answer, ones that need a figure
 * the notes do not have, and repeats were left out; the answers follow
 * standard Step 1 teaching. Where the student's own pick was wrong, the
 * standard answer is used and the explanation says so.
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

export const RECALL_SET_64 = [
  Q(2, 'Pathology', 'A patient has cancer of the ascending colon; his mother had endometrial cancer and an uncle had a brain tumor. Which gene defect is most likely?', 'DNA mismatch repair genes', ['BRCA1|the student picked BRCA, but this family pattern is Lynch syndrome', 'APC', 'RB1'], 'Right-sided colon cancer with endometrial and other cancers in relatives is Lynch syndrome (HNPCC), caused by mismatch repair defects.'),
  Q(4, 'Pharmacology', 'A woman with HER2/neu-positive breast cancer starts trastuzumab. She is at increased risk of which of the following?', 'Cardiotoxicity', ['Hemorrhagic cystitis', 'Pulmonary fibrosis', 'Ototoxicity'], 'Trastuzumab causes a usually reversible fall in ejection fraction.'),
  Q(6, 'Anatomy', 'After prostatectomy a man cannot achieve an erection. Which nerves were damaged?', 'Pelvic splanchnic nerves (cavernous nerves)', ['Pudendal nerve', 'Hypogastric (sympathetic) nerves', 'Genitofemoral nerve'], 'Erection is parasympathetic (S2-S4) via the cavernous nerves beside the prostate.'),
  Q(8, 'Pathology', 'Autopsy of an older man shows prostate cancer. Where has it most likely spread?', 'Bone', ['Liver', 'Brain', 'Lung only'], 'Prostate cancer causes osteoblastic bone metastases, often in the lumbar spine.'),
  Q(10, 'Pathology', 'A patient with no kidney disease has a high PTH and low calcium. Which condition is most likely?', 'Osteomalacia from vitamin D deficiency', ['Primary hyperparathyroidism|calcium would be high', 'Osteoporosis|calcium and PTH are normal', 'Paget disease of bone'], 'Low vitamin D lowers calcium absorption, causing secondary hyperparathyroidism and poor bone mineralization.'),
  Q(11, 'Pathology', 'An African American woman with sarcoidosis has hypercalcemia. What is increased?', '1,25-dihydroxyvitamin D', ['24,25-dihydroxyvitamin D', 'PTH', 'PTHrP'], 'Granuloma macrophages have 1-alpha-hydroxylase activity.'),
  Q(14, 'Pathology', 'Which mediator of inflammation causes pain?', 'Bradykinin', ['Histamine', 'Leukotriene B4', 'C5a'], 'Bradykinin (with PGE2) causes pain; it also increases permeability and vasodilation.'),
  Q(16, 'Pathology', 'A patient with scleroderma has anticentromere antibodies. Which form does she have?', 'Limited cutaneous systemic sclerosis (CREST)', ['Diffuse cutaneous systemic sclerosis', 'Morphea', 'Mixed connective tissue disease'], 'Anti-Scl-70 (topoisomerase I) goes with diffuse disease; anticentromere with limited (CREST).'),
  Q(19, 'Microbiology', 'A patient has fever, sore throat and cervical lymphadenopathy; his serum agglutinates sheep red cells. What does the blood smear show?', 'Atypical lymphocytes', ['Blast cells', 'Smudge cells', 'Schistocytes'], 'A positive heterophile (Monospot) test means infectious mononucleosis (EBV); the atypical cells are reactive CD8+ T cells.'),
  Q(20, 'Pathology', 'A patient has nodules over the distal interphalangeal joints (Heberden nodes). What would be found in the joint?', 'Osteophytes', ['Many white cells in the synovial fluid', 'Crystals in the synovial fluid', 'Pannus'], 'Heberden nodes are osteophytes of osteoarthritis, a noninflammatory cartilage disease.'),
  Q(21, 'Psychiatry', 'A woman with anorexia nervosa is at greatest risk of which of the following?', 'Osteopenia', ['Hyperthyroidism', 'Polycythemia', 'Hypercholesterolemia from fat intake'], 'Low estrogen and malnutrition cause bone loss.'),
  Q(22, 'Psychiatry', 'Treatment for a patient with bulimia nervosa and depressive symptoms?', 'Fluoxetine', ['Bupropion|it lowers the seizure threshold and is contraindicated in eating disorders', 'Lithium', 'Haloperidol'], 'SSRIs (fluoxetine) plus psychotherapy.'),
  Q(23, 'Biochemistry', 'A couple of normal height lost a child with a lethal FGFR3 mutation; their other child is normal. What explains it?', 'A new (de novo) mutation', ['Autosomal recessive inheritance', 'Incomplete penetrance in a parent', 'Uniparental disomy'], 'Most achondroplasia and thanatophoric dysplasia cases come from new mutations, often linked to older fathers.'),
  Q(25, 'Anatomy', 'An x-ray shows a midshaft humeral fracture. Which nerve is most likely injured?', 'Radial nerve', ['Axillary nerve', 'Median nerve', 'Ulnar nerve'], 'The radial nerve runs in the spiral groove.'),
  Q(27, 'Pathology', 'A man has 6 months of rapidly progressive memory loss, personality change and cognitive decline. What causes it?', 'A prion protein that has misfolded into beta-pleated sheets', ['Neurofibrillary tangles of tau', 'Lewy bodies', 'Multiple lacunar infarcts'], 'Creutzfeldt-Jakob disease causes rapid dementia, often with myoclonus.'),
  Q(29, 'Pharmacology', 'A boy has brief episodes of blank staring. Treatment?', 'Ethosuximide', ['Phenytoin', 'Carbamazepine', 'Gabapentin'], 'Ethosuximide (T-type calcium channel blocker) is first-line for absence seizures.'),
  Q(32, 'Anatomy', 'A patient has lost hearing of low frequencies. Which part of the cochlea is damaged?', 'The apex', ['The base', 'The round window', 'The oval window'], 'The apex (wide, flexible basilar membrane) detects low frequencies; the base detects high ones.'),
  Q(33, 'Anatomy', 'A girl has an accessory nipple below her breast. Where should you look for other accessory breast tissue?', 'Along the mammary ridge (milk line) from the axilla to the groin', ['On the back', 'On the face', 'Only in the opposite breast'], 'Polythelia occurs along the embryonic milk line.'),
  Q(34, 'Anatomy', 'In an oophorectomy, which ligament holding the ovarian vessels must be ligated?', 'Suspensory ligament of the ovary (infundibulopelvic ligament)', ['Round ligament', 'Ovarian ligament', 'Cardinal ligament'], 'The suspensory ligament carries the ovarian artery and vein.'),
  Q(36, 'Biochemistry', 'A patient with fat malabsorption has degeneration of the dorsal columns and spinocerebellar tracts, like subacute combined degeneration. Which vitamin is deficient?', 'Vitamin E', ['Vitamin B1', 'Vitamin B2', 'Vitamin C'], 'Vitamin E deficiency (fat malabsorption) mimics B12 deficiency without megaloblastic anemia.'),
  Q(38, 'Pathology', 'Autopsy of a patient with repeated brain infarctions shows scarring. Which cells form the scar?', 'Astrocytes', ['Fibroblasts', 'Microglia', 'Oligodendrocytes'], 'Reactive gliosis by astrocytes forms brain scars.'),
  Q(43, 'Physiology', 'Alpha waves on EEG are seen in which state?', 'Awake and relaxed with eyes closed', ['Stage N3 sleep', 'REM sleep', 'Awake with eyes open and alert'], 'Beta is alert, alpha relaxed with eyes closed, theta N1, sleep spindles and K complexes N2, delta N3.'),
  Q(46, 'Pharmacology', 'Which opioid is used to treat diarrhea?', 'Loperamide', ['Morphine', 'Fentanyl', 'Methadone'], 'Loperamide (and diphenoxylate) act on gut opioid receptors with little CNS penetration.'),
  Q(47, 'Pharmacology', 'Treatment for delirium tremens?', 'Benzodiazepines', ['Haloperidol alone', 'Naltrexone', 'Disulfiram'], 'Long-acting benzodiazepines (e.g., chlordiazepoxide, diazepam) treat alcohol withdrawal.'),
  Q(49, 'Psychiatry', 'A woman in her 50s facing surgery tomorrow begs her husband not to leave her alone. Defense mechanism?', 'Regression', ['Displacement', 'Projection', 'Sublimation'], 'Regression is a return to childlike behavior under stress.'),
  Q(50, 'Psychiatry', 'A homeless man has surgery; the next day he has agitation, tactile hallucinations and tremors. Which substance did he most likely use?', 'Alcohol', ['Cocaine', 'Heroin', 'Marijuana'], 'Alcohol withdrawal causes tremor and hallucinations (formication) in 12-48 hours, then possibly delirium tremens.'),
  Q(52, 'Pharmacology', 'Long-term treatment for panic disorder?', 'An SSRI', ['Propranolol', 'Buspirone alone as needed', 'Haloperidol'], 'SSRIs plus CBT; benzodiazepines only for short-term relief.'),
  Q(55, 'Pharmacology', 'A patient on an antipsychotic develops galactorrhea. Which drug is most likely?', 'Risperidone', ['Clozapine', 'Aripiprazole', 'Quetiapine'], 'Risperidone (and typicals) block D2 in the tuberoinfundibular pathway, raising prolactin.'),
  Q(57, 'Pathology', 'An adult has autosomal dominant polycystic kidney disease. Which condition is associated?', 'Berry aneurysms', ['Medullary sponge kidney', 'Congenital hepatic fibrosis', 'Renal cell carcinoma in childhood'], 'ADPKD is linked to berry aneurysms, mitral valve prolapse and liver cysts.'),
  Q(58, 'Physiology', 'How does hydronephrosis from ureteral obstruction change GFR?', 'GFR decreases because Bowman space pressure rises', ['GFR increases', 'GFR is unchanged', 'GFR decreases because plasma oncotic pressure falls'], 'Back pressure raises hydrostatic pressure in Bowman space, opposing filtration.'),
  Q(59, 'Pharmacology', 'A climber at high altitude hyperventilates. Which drug helps acclimatization?', 'Acetazolamide', ['Furosemide', 'Propranolol', 'Hydrochlorothiazide'], 'It causes bicarbonate loss, offsetting the respiratory alkalosis so ventilation can increase.'),
  Q(62, 'Pathology', 'A man in his 20s has flank pain radiating to the groin and hematuria; calcium is normal and urine pH is 5. Most likely stone?', 'Uric acid', ['Struvite', 'Calcium phosphate', 'Cystine'], 'Uric acid stones form in acidic urine and are radiolucent.'),
  Q(63, 'Anatomy', 'Kegel exercises for stress incontinence strengthen which muscle?', 'Levator ani (pubococcygeus)', ['Obturator internus', 'Detrusor', 'Piriformis'], 'The levator ani supports the bladder neck and urethra.'),
  Q(65, 'Pathology', 'Which parts of the nephron are most vulnerable in acute tubular necrosis?', 'Proximal tubule and thick ascending limb', ['Glomerulus', 'Collecting duct only', 'Distal convoluted tubule only'], 'They have the highest metabolic demand.'),
  Q(66, 'Pathology', 'A patient on penicillin has eosinophils in the urine. Which part of the kidney is affected?', 'The interstitium', ['The glomerulus', 'The renal artery', 'The collecting system'], 'Drug-induced acute interstitial nephritis.'),
  Q(67, 'Reproductive', 'A pregnant cocaine user has painful vaginal bleeding. Diagnosis?', 'Placental abruption', ['Placenta previa|its bleeding is painless', 'Vasa previa', 'Uterine rupture'], 'Cocaine vasoconstriction and hypertension cause abruption.'),
  Q(69, 'Reproductive', 'A boy has cryptorchidism. What is he at risk of later in life?', 'Testicular germ cell tumor and infertility', ['Prostate cancer', 'Hypospadias', 'Varicocele'], 'Undescended testes raise the risk of seminoma and infertility, even after orchiopexy.'),
  Q(71, 'Physiology', 'Which of the following decreases during exercise?', 'Mixed venous O2 content', ['Arterial PO2', 'Cardiac output', 'Pulmonary blood flow'], 'Muscles extract more oxygen; arterial PO2 stays normal.'),
  Q(74, 'Pathology', 'A patient has a restrictive pattern with low TLC and low DLCO. Which cause fits best?', 'Interstitial pneumonitis', ['Obesity|it restricts but leaves DLCO normal', 'Obstructive sleep apnea', 'Asthma'], 'Low DLCO points to disease of the lung tissue itself.'),
  Q(76, 'Pathology', 'A dyspneic patient has absent breath sounds, decreased fremitus and a trachea deviated away from the affected side. Diagnosis?', 'Tension pneumothorax', ['Atelectasis|the trachea moves toward it', 'Lobar consolidation', 'Pulmonary embolism'], 'Air under pressure pushes the mediastinum away; percussion is hyperresonant.'),
  Q(77, 'Pathology', 'A lung mass with high urine osmolality and low serum osmolality. Which tumor?', 'Small cell carcinoma', ['Squamous cell carcinoma', 'Adenocarcinoma', 'Carcinoid tumor'], 'Small cell carcinoma secretes ADH (SIADH).'),
  Q(79, 'Biochemistry', 'A Korean couple has alpha thalassemia in the family. How are the genes typically deleted in Asians?', 'Cis deletion (both genes on one chromosome)', ['Trans deletion', 'Point mutation of the beta gene', 'Gene duplication'], 'Cis deletions in Asians raise the risk of hydrops fetalis in offspring; trans deletions occur in Africans.'),
  Q(80, 'Biochemistry', 'A child has megaloblastic anemia not corrected by B12 or folate, orotic acid in the urine and normal ammonia. Deficient enzyme?', 'UMP synthase', ['Ornithine transcarbamylase|it raises ammonia', 'Thymidylate synthase', 'Dihydrofolate reductase'], 'Orotic aciduria; treated with uridine.'),
  Q(85, 'Pharmacology', 'A cancer patient develops peripheral neuropathy. Which drug is most likely?', 'Vincristine', ['Doxorubicin', 'Bleomycin', 'Methotrexate'], 'Vincristine (and taxanes, cisplatin) cause neuropathy.'),
  Q(87, 'Pathology', 'A patient with chronic hemolytic anemia has gallstones. Which type?', 'Black pigment stones', ['Cholesterol stones', 'Brown pigment stones', 'Mixed stones only'], 'Excess unconjugated bilirubin forms calcium bilirubinate stones.'),
  Q(88, 'Anatomy', 'Which statement about the accessory pancreatic duct is true?', 'It opens at the minor papilla, about 2 cm above the ampulla of Vater', ['It drains the uncinate process', 'It comes from the ventral pancreatic bud', 'It joins the common bile duct'], 'The accessory duct (Santorini) is from the dorsal bud.'),
  Q(89, 'Pathology', 'A patient has diabetes, bronze skin and hepatomegaly. What accumulates?', 'Iron (hemosiderin)', ['Copper', 'Glycogen', 'Bilirubin'], 'Hereditary hemochromatosis.'),
  Q(90, 'Anatomy', 'A TIPS procedure for variceal bleeding creates a shunt between what?', 'Portal vein and hepatic vein', ['Splenic vein and left renal vein', 'Portal vein and azygos vein', 'Cephalic vein and IVC'], 'Portal blood bypasses the liver into the hepatic vein and IVC.'),
  Q(91, 'Pathology', 'A young child has abdominal pain and bloody "currant jelly" stools. Diagnosis?', 'Intussusception', ['Midgut volvulus', 'Hirschsprung disease', 'Pyloric stenosis'], 'Often at the ileocecal junction with a lymphoid lead point.'),
  Q(92, 'Pathology', 'A child has painless rectal bleeding; a technetium scan is positive. What tissue does the lesion contain?', 'Ectopic gastric mucosa', ['Pancreatic adenoma', 'Hemangioma', 'Colonic polyp'], 'Meckel diverticulum.'),
  Q(94, 'Pharmacology', 'Gastric biopsy shows gastritis with curved organisms. Management?', 'PPI, clarithromycin and amoxicillin', ['Antacids only', 'Surgery', 'Steroids'], 'Triple therapy for H. pylori.'),
  Q(96, 'Anatomy', 'What forms the superficial inguinal ring?', 'External oblique aponeurosis', ['Transversalis fascia', 'Internal oblique', 'Transversus abdominis'], 'The deep ring is in the transversalis fascia.'),
  Q(99, 'Anatomy', 'Testicular lymph drains first to which nodes?', 'Para-aortic nodes', ['Superficial inguinal nodes', 'Internal iliac nodes', 'External iliac nodes'], 'The scrotum drains to superficial inguinal nodes.'),
  Q(100, 'Pathology', 'An infant has bilious vomiting and a double bubble sign. Diagnosis?', 'Duodenal atresia', ['Pyloric stenosis', 'Hirschsprung disease', 'Meconium ileus'], 'Associated with Down syndrome.'),
  Q(101, 'Pharmacology', 'A patient on antithyroid drugs develops sore throat and fever. Next step?', 'Stop the drug and check a CBC', ['Continue and give antibiotics', 'Increase the dose', 'Start levothyroxine'], 'Agranulocytosis is a risk with methimazole and PTU.'),
  Q(103, 'Endocrinology', 'Why are infants of diabetic mothers macrosomic?', 'Maternal glucose crosses the placenta and causes fetal hyperinsulinemia', ['Maternal insulin crosses the placenta', 'Maternal IGF-1 crosses', 'Fetal growth hormone excess'], 'Fetal insulin is an anabolic hormone.'),
  Q(106, 'Endocrinology', 'In SIADH, what are serum sodium, serum osmolality and urine osmolality?', 'Low, low, inappropriately high', ['High, high, low', 'Low, high, low', 'Normal, low, high'], 'Euvolemic hyponatremia.'),
  Q(108, 'Endocrinology', 'Hashimoto thyroiditis antibodies are against what?', 'Thyroid peroxidase', ['TSH receptor (stimulating)', 'Insulin', 'Acetylcholine receptor'], 'Anti-TPO and antithyroglobulin.'),
  Q(111, 'Endocrinology', 'In a severely obese child, which hormone may be deficient?', 'Leptin', ['Ghrelin', 'Insulin', 'Glucagon'], 'Leptin signals satiety.'),
  Q(112, 'Endocrinology', 'Insulin has its greatest effect on glucose uptake in which tissue?', 'Adipose tissue (and skeletal muscle)', ['Brain', 'Kidney', 'Red blood cells'], 'GLUT4 is insulin-dependent.'),
  Q(114, 'Pharmacology', 'A pregnant woman with hypertension is given a centrally acting drug. Mechanism?', 'Alpha-2 agonist (methyldopa)', ['ACE inhibition', 'Angiotensin receptor block', 'Aldosterone antagonist'], 'ACE inhibitors and ARBs are contraindicated in pregnancy.'),
  Q(117, 'Cardiology', 'A patient with Beck triad (hypotension, JVD, muffled heart sounds). What else is seen?', 'Pulsus paradoxus', ['Pulsus parvus et tardus', 'Water-hammer pulse', 'Pulsus alternans'], 'Cardiac tamponade.'),
  Q(118, 'Microbiology', 'Most common cause of endocarditis in IV drug users?', 'Staphylococcus aureus', ['Viridans streptococci', 'Enterococcus', 'Candida'], 'Often involves the tricuspid valve.'),
  Q(127, 'Pharmacology', 'A woman has persistent bleeding after delivery. First drug?', 'Oxytocin', ['Magnesium sulfate', 'Terbutaline', 'Nifedipine'], 'Uterine atony.'),
  Q(130, 'Pathology', 'In pemphigus vulgaris, antibodies target what?', 'Desmoglein 1 and 3', ['Hemidesmosomes', 'BP180', 'Type VII collagen'], 'Acantholysis.'),
  Q(131, 'Immunology', 'In leukocyte adhesion deficiency, what is absent at sites of injury?', 'Neutrophils', ['Macrophages', 'Lymphocytes', 'Platelets'], 'No pus.'),
  Q(132, 'Immunology', 'Hemolytic disease of the newborn is caused by which immunoglobulin?', 'IgG', ['IgM', 'IgA', 'IgE'], 'Crosses placenta.'),
  Q(134, 'Pharmacology', 'Amphotericin B acts on which part of the fungal cell?', 'Ergosterol in the cell membrane', ['Beta-glucan in the wall', 'Microtubules', 'Lanosterol demethylase'], 'Forms pores.'),
  Q(135, 'Pharmacology', 'Clostridioides difficile colitis after clindamycin. Treatment?', 'Oral vancomycin or fidaxomicin', ['IV vancomycin', 'Clindamycin', 'Loperamide'], 'Oral route needed.'),
  Q(140, 'Microbiology', 'How is Giardia diagnosed?', 'Cysts or trophozoites in stool, or stool antigen', ['Blood smear', 'Urine culture', 'Skin test'], 'Fatty diarrhea.'),
];
