/**
 * Past Step 1 · Recall set 77: the English part (items 180-219) of a long recall list whose earlier items are in Arabic, from a large recall compilation. Where the student was unsure or wrong, the standard answer is used.
 *
 * Each recall was rebuilt into a short question: the correct answer plus
 * three wrong choices, with a short explanation. Recalls with no clear answer
 * and repeats were left out; answers follow standard Step 1 teaching.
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

export const RECALL_SET_77 = [
  Q(1, 'Biochemistry', 'In the most common cystic fibrosis mutation (ΔF508), what goes wrong with the CFTR protein?', 'It misfolds and is degraded instead of reaching the membrane', ['It is never transcribed', 'It reaches the membrane but cannot bind ATP', 'It is secreted into the lumen'], 'ΔF508 causes misfolding, ER retention and proteasomal degradation.'),
  Q(2, 'Biochemistry', 'A floppy newborn\'s mother has an expressionless face and cannot release her grip after a handshake. Mechanism of the disease?', 'Trinucleotide (CTG) repeat expansion', ['Point mutation in dystrophin', 'Mitochondrial deletion', 'Imprinting defect'], 'Myotonic dystrophy; maternal transmission causes anticipation and congenital hypotonia.'),
  Q(3, 'Anatomy', 'After an upper respiratory infection, a child has a painful midline neck swelling that moves with swallowing. Origin?', 'Thyroglossal duct cyst', ['Branchial cleft cyst', 'Cystic hygroma', 'Dermoid of the lateral neck'], 'Midline = thyroglossal; lateral, anterior to the SCM = branchial cleft.'),
  Q(4, 'Endocrinology', 'Compared with a woman of normal weight, an obese woman typically has:', 'Higher fasting insulin', ['Lower leptin', 'Higher adiponectin', 'Lower estrogen from fat'], 'Obesity causes insulin resistance with compensatory hyperinsulinemia.'),
  Q(5, 'Pharmacology', 'Which immunosuppressant acts by inhibiting mTOR?', 'Sirolimus', ['Tacrolimus', 'Cyclosporine', 'Mycophenolate'], 'Sirolimus binds FKBP and blocks mTOR, stopping IL-2-driven T-cell proliferation.'),
  Q(6, 'Pathology', 'Many cancer cells escape apoptosis by overexpressing which protein?', 'Bcl-2', ['Bax', 'Caspase-3', 'Cytochrome c'], 'Bcl-2 keeps the mitochondrial membrane closed, blocking intrinsic apoptosis.'),
  Q(7, 'Pathology', 'A patient has sinusitis, lung nodules and glomerulonephritis. Lung biopsy shows:', 'Necrotizing granulomatous vasculitis', ['Linear IgG on alveolar basement membrane', 'Eosinophil-rich granulomas with asthma', 'Caseating granulomas with acid-fast bacilli'], 'Granulomatosis with polyangiitis (Wegener), c-ANCA (PR3).'),
  Q(8, 'Pathology', 'Subacute combined degeneration with hypersegmented neutrophils on the smear. Which deficiency?', 'Vitamin B12', ['Vitamin E', 'Folate', 'Copper'], 'B12 deficiency gives megaloblastic anemia plus dorsal column and corticospinal damage; folate deficiency spares the nerves.'),
  Q(9, 'Pathology', 'A child has dark pigmented spots on the lips and buccal mucosa and rectal bleeding, with a family history. The polyps are:', 'Hamartomatous polyps (Peutz-Jeghers)', ['Tubular adenomas', 'Hyperplastic polyps', 'Inflammatory pseudopolyps'], 'Peutz-Jeghers: mucocutaneous pigmentation plus GI hamartomas, with raised risk of several cancers.'),
  Q(10, 'Immunology', 'LPS and flagellin are recognized by macrophages through which receptors?', 'Toll-like receptors', ['Fc receptors', 'Complement receptor 1', 'MHC class II'], 'TLR4 binds LPS and TLR5 binds flagellin, triggering innate activation.'),
  Q(11, 'Pharmacology', 'Enterococcal endocarditis after GI instrumentation is treated with amoxicillin. What is added for synergy?', 'Gentamicin', ['Erythromycin', 'Neomycin', 'Tetracycline'], 'A cell-wall agent plus an aminoglycoside is synergistic against enterococci.'),
  Q(12, 'Immunology', 'TNF-α signaling mainly works by activating which transcription factor?', 'NF-κB', ['STAT4', 'NFAT', 'p53'], 'TNF receptor signaling activates NF-κB, driving inflammatory gene transcription.'),
  Q(13, 'Psychiatry', 'Told he has colon cancer, a patient becomes angry at his doctor, reminded of how his mother scolded him about his bowel habits. Mechanism?', 'Transference', ['Acting out', 'Displacement', 'Projection'], 'Transference: feelings about a past figure are redirected onto the physician.'),
  Q(14, 'Reproductive', 'A 35-year-old woman has hot flashes; her son has intellectual disability, large ears and macroorchidism. Her likely genotype?', 'FMR1 premutation carrier', ['Full FMR1 mutation', 'Turner mosaicism', 'BRCA1 mutation'], 'Fragile X premutation carriers can have premature ovarian insufficiency.'),
  Q(15, 'Pathology', 'Histology of a ruptured appendix shows:', 'Neutrophils infiltrating the wall and serosa', ['Granulomas', 'Lymphocytes only', 'Eosinophils with Charcot-Leyden crystals'], 'Acute appendicitis is acute (neutrophilic) inflammation extending to the serosa.'),
  Q(16, 'Immunology', 'Five months after a kidney transplant, a patient who misses immunosuppressant doses has rising creatinine. The main effector cell?', 'CD8+ cytotoxic T cells', ['NK cells', 'Eosinophils', 'Preformed antibodies'], 'Acute cellular rejection is T-cell mediated (tubulitis, interstitial lymphocytes).'),
  Q(17, 'Pathology', 'An elderly patient has high ferritin, high serum iron and low TIBC. Biopsy of the liver would show:', 'Hemosiderin deposits', ['Mallory bodies', 'Councilman bodies', 'Ground-glass hepatocytes'], 'Iron overload (hemochromatosis) deposits hemosiderin in parenchymal cells.'),
  Q(18, 'Behavioral Science', 'Exercise and hip fracture in the elderly: RR 1.2 (95% CI 1.1-1.8), p < 0.05. Conclusion?', 'Exercise is associated with an increased risk of hip fracture', ['Exercise decreases the risk', 'No association', 'Cannot conclude anything from a CI'], 'The CI excludes 1 and RR > 1, so the increased risk is significant.'),
  Q(19, 'Behavioral Science', 'Recording whether each subject has HIV (yes/no) uses which scale?', 'Nominal', ['Ordinal', 'Interval', 'Ratio'], 'Categories with no order are nominal.'),
  Q(20, 'Biochemistry', 'Acetylating histone H3 increases transcription because:', 'Chromatin becomes less tightly packed', ['DNA becomes methylated', 'Histones bind DNA more tightly', 'Ribosomes bind histones'], 'Acetylation neutralizes lysine charges, relaxing chromatin (euchromatin).'),
  Q(21, 'Pathology', 'Which finding indicates reversible cell injury?', 'Cellular swelling with increased heat-shock proteins', ['Nuclear fragmentation (karyorrhexis)', 'Plasma membrane rupture', 'Mitochondrial amorphous densities'], 'Swelling, blebbing and stress proteins are reversible; nuclear changes and membrane damage are irreversible.'),
  Q(22, 'Physiology', 'A woman and her brother have recurrent hexagonal kidney stones. Underlying defect?', 'Defective tubular reabsorption of dibasic amino acids', ['Excess oxalate absorption', 'Urease-producing infection', 'High purine turnover'], 'Cystinuria: impaired reabsorption of cystine, ornithine, lysine and arginine.'),
  Q(23, 'Microbiology', 'Chocolate agar supplies Haemophilus influenzae with:', 'Hematin (factor X) and NAD (factor V)', ['Cysteine and iron', 'Charcoal and yeast extract', 'Tellurite'], 'Lysed blood releases X and V factors.'),
  Q(24, 'Microbiology', 'A young woman has migratory arthritis and a purulent knee aspirate with gram-negative diplococci. Transmission?', 'Sexual contact', ['Respiratory droplets', 'Fecal-oral', 'Tick bite'], 'Disseminated gonococcal infection.'),
  Q(25, 'Microbiology', 'Back from Kenya, a woman develops malaria despite chloroquine prophylaxis. Most likely reason?', 'Chloroquine-resistant P falciparum', ['Interaction with her oral contraceptive', 'Coinfection with Babesia', 'Chloroquine works only on liver stages'], 'P falciparum in East Africa is widely chloroquine resistant.'),
  Q(26, 'Immunology', 'An HIV patient with CD4 250/mm³ asks for the inactivated flu vaccine. Best response?', 'Give it; response is better at higher CD4 counts but it is still recommended', ['It is contraindicated in HIV', 'It works only in summer', 'Give the live intranasal vaccine instead'], 'Inactivated vaccines are safe in HIV; immunogenicity is better with CD4 > 200-500.'),
  Q(27, 'Immunology', 'Antibodies against graft antigens cause damage in rejection. Which hypersensitivity type?', 'Type II', ['Type I', 'Type III', 'Type IV'], 'Antibody binding to fixed tissue antigens is type II.'),
  Q(28, 'Microbiology', 'A resected mitral valve shows fibrosis and fused leaflets. Underlying cause?', 'Streptococcus pyogenes (rheumatic fever)', ['Staphylococcus aureus', 'Viridans streptococci', 'Borrelia burgdorferi'], 'Chronic rheumatic heart disease causes commissural fusion and mitral stenosis.'),
  Q(29, 'Endocrinology', 'Small cell lung cancer secreting ACTH causes what adrenal change?', 'Bilateral adrenal hyperplasia', ['Unilateral adrenal adenoma', 'Adrenal atrophy', 'Adrenal hemorrhage'], 'Ectopic ACTH stimulates both adrenals.'),
  Q(30, 'Anatomy', 'Median nerve numbness in the hand plus weak forearm pronation and wrist flexion. Site of compression?', 'Median nerve above the elbow (e.g. supracondylar)', ['Median nerve in the carpal tunnel', 'Radial nerve', 'Diabetic polyneuropathy'], 'Carpal tunnel spares forearm muscles; weakness proximally means a proximal lesion.'),
  Q(31, 'Pathology', 'Biopsy shows villous atrophy and crypt hyperplasia. The patient must avoid:', 'Wheat (gluten)', ['Lactose', 'Iron', 'Vitamin C'], 'Celiac disease: gluten-free diet.'),
  Q(32, 'Anatomy', 'Which structure guides testicular descent?', 'Gubernaculum', ['Processus vaginalis', 'Tunica albuginea', 'Cremaster muscle'], 'The gubernaculum anchors the testis to the scrotum; failure gives cryptorchidism.'),
  Q(33, 'Immunology', 'Anti-RhD immunoglobulin given to an Rh-negative mother targets:', 'Fetal RhD-positive red cells in her circulation', ['Maternal red cells', 'Fetal B cells', 'Maternal anti-D IgG'], 'It clears fetal cells before the mother makes her own anti-D.'),
  Q(34, 'Pathology', 'Asymptomatic patient: small IgA M-spike, marrow plasma cells < 10%, no anemia, renal or bone disease. Diagnosis?', 'MGUS', ['Multiple myeloma', 'Waldenström macroglobulinemia', 'Amyloidosis'], 'MGUS lacks end-organ damage (CRAB).'),
  Q(35, 'Pathology', 'CSF finding consistent with multiple sclerosis:', 'Oligoclonal IgG bands', ['Albuminocytologic dissociation', 'Low glucose with neutrophils', 'Xanthochromia'], 'Intrathecal IgG synthesis.'),
  Q(36, 'Pharmacology', 'Dextromethorphan blocks the same receptor as:', 'Ketamine (NMDA)', ['Morphine (μ)', 'Diphenhydramine (H1)', 'Baclofen (GABA-B)'], 'Both are NMDA antagonists.'),
  Q(37, 'Reproductive', 'Menopause results from:', 'Depletion of ovarian follicles', ['Pituitary failure', 'Falling FSH', 'Rising inhibin'], 'Follicle depletion lowers estrogen and inhibin, so FSH rises.'),
  Q(38, 'Biochemistry', 'A young athlete has exercise-induced cramps and dark urine; venous lactate does not rise on ischemic exercise. Diagnosis?', 'McArdle disease', ['Von Gierke disease', 'Pyruvate dehydrogenase deficiency', 'MCAD deficiency'], 'Muscle glycogen phosphorylase deficiency: no glycogen breakdown, so no lactate.'),
  Q(39, 'Psychiatry', 'A man becomes depressed two months after an MI. Best statement?', 'Untreated depression raises his mortality', ['Antidepressants are contraindicated for 6 months', 'It is PTSD and needs no treatment', 'Depression does not affect cardiac outcome'], 'Post-MI depression worsens prognosis; SSRIs (e.g. sertraline) are safe.'),
];
