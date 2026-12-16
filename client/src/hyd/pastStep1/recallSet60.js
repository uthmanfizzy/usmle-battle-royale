/**
 * Past Step 1 · Recall set 60 (undated): questions rebuilt from two short
 * English recall lists in a large recall compilation: one student's
 * numbered list of 55 recalls with many pictures, and a second student's
 * ("Angel") 7 extra recalls, numbered here from 101. The notes give no
 * exam date.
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


export const RECALL_SET_60 = [
  Q(2, 'Physiology', 'Where in the kidney is COX-2 constitutively expressed?', 'Macula densa and thick ascending limb (early distal tubule)', ['Proximal tubule', 'Collecting duct', 'Glomerular podocytes only'], 'Renal COX-2 drives renin release; NSAIDs blunt it.'),
  Q(3, 'Pharmacology', 'A painless penile ulcer (primary syphilis) in a patient allergic to penicillin. What is the treatment?', 'Doxycycline', ['Ceftriaxone', 'Vancomycin', 'Metronidazole'], 'Penicillin desensitization is needed only in pregnancy and neurosyphilis.'),
  Q(4, 'Microbiology', 'Which part of tetanus toxin cleaves its target?', 'Light chain', ['Heavy chain|binds and enters the neuron', 'B subunit', 'Lipid A'], 'The light chain is a protease that cleaves synaptobrevin.'),
  Q(6, 'Behavioral Science', 'A 16-year-old wants to keep her pregnancy; her mother wants her to have an abortion. What do you do?', 'Encourage discussion between them, respecting the girl\'s decision', ['Follow the mother\'s wishes', 'Get a court order', 'Refuse to see them'], 'Minors can make their own pregnancy decisions.'),
  Q(8, 'Cardiology', 'A 70-year-old woman with blood in the stool has a heart murmur. Which lesion?', 'Aortic stenosis', ['Mitral regurgitation', 'Mitral stenosis', 'VSD'], 'Heyde syndrome: angiodysplasia bleeding with acquired von Willebrand deficiency.'),
  Q(9, 'Microbiology', 'A sexually active man has knee pain and pain along tendon sheaths. What is the organism?', 'Neisseria gonorrhoeae', ['Staphylococcus aureus', 'Borrelia burgdorferi', 'Chlamydia'], 'Disseminated gonococcal infection: tenosynovitis, arthritis, dermatitis.'),
  Q(12, 'Pathology', 'A patient with primary sclerosing cholangitis develops cholangiocarcinoma. Overexpression of which cytokine drives it?', 'IL-6', ['IL-1', 'IL-2', 'TNF-α'], 'IL-6 signaling (STAT3) promotes cholangiocyte growth in chronic inflammation.'),
  Q(13, 'Microbiology', 'A cattle worker develops pneumonia. What is the organism?', 'Coxiella burnetii', ['Bacillus anthracis', 'Brucella', 'Leptospira'], 'Q fever from inhaled spores.'),
  Q(14, 'Endocrinology', 'Which hormone falls with aging in men?', 'Testosterone (and GH)', ['Insulin', 'FSH', 'LH'], 'Gonadotropins rise as testosterone falls.'),
  Q(15, 'Immunology', 'A boy has thrombocytopenia, eczema and infections. What is the immunoglobulin pattern?', 'IgM low, IgG normal, IgA and IgE high', ['All low', 'IgM high, others low', 'IgE low, others normal'], 'Wiskott-Aldrich syndrome.'),
  { ...Q(16, 'Physiology', 'On a ventilator trace, peak pressure rises but plateau pressure stays the same. What is the cause?', 'Increased airway resistance (bronchoconstriction)', ['Decreased lung compliance', 'Pleural effusion', 'Thickened diffusion barrier'], 'Peak minus plateau reflects airway resistance; plateau reflects compliance.'), img: IMG + 'x60-16.jpg', imgAlt: 'Airway pressure tracing with peak, inspiratory hold plateau and PEEP labeled' },
  { ...Q(17, 'Microbiology', 'A diabetic in ketoacidosis has a black necrotic nasal lesion. Biopsy is shown. What is the organism?', 'Mucor (Rhizopus)', ['Aspergillus|narrow septate hyphae at 45°', 'Candida', 'Cryptococcus'], 'Broad ribbon-like nonseptate hyphae branching at right angles.'), img: IMG + 'x60-17.jpg', imgAlt: 'Broad pink hyphae with wide-angle branching in tissue' },
  { ...Q(18, 'Microbiology', 'This kidney stone formed in a patient with recurrent UTIs. Which organism?', 'Proteus mirabilis', ['E. coli', 'Enterococcus', 'Staphylococcus saprophyticus'], 'Urease-producing bacteria make struvite staghorn calculi.'), img: IMG + 'x60-18.jpg', imgAlt: 'Opened kidney with a large branching stone filling the pelvis' },
  Q(20, 'Pharmacology', 'Which cytochrome metabolizes alcohol in chronic drinkers?', 'CYP2E1', ['CYP3A4', 'CYP2D6', 'CYP1A2'], 'The microsomal ethanol oxidizing system; also activates acetaminophen.'),
  Q(21, 'Pathology', 'Which vessels does polyarteritis nodosa spare?', 'Arterioles, capillaries and venules (and the lungs)', ['Medium-sized arteries', 'Renal arteries', 'Mesenteric arteries'], 'PAN affects medium arteries; involvement of small vessels suggests microscopic polyangiitis.'),
  Q(22, 'Pharmacology', 'What is the treatment for Kawasaki disease?', 'IVIG and aspirin', ['Steroids alone', 'Penicillin', 'Methotrexate'], 'Prevents coronary aneurysms.'),
  Q(23, 'Physiology', 'Which hormone causes right upper quadrant pain after a fatty meal?', 'CCK', ['Secretin', 'Gastrin', 'Motilin'], 'CCK contracts the gallbladder against a stone.'),
  Q(24, 'Anatomy', 'The tip of the coracoid process is avulsed. Which movement is weakened?', 'Flexion of the arm (and elbow)', ['Abduction of the arm', 'Lateral rotation', 'Extension of the arm'], 'Coracobrachialis and the short head of biceps attach there.'),
  Q(25, 'Anatomy', 'A patient has a psoas abscess on CT. Which movement causes pain?', 'Hip extension (stretching the psoas)', ['Hip flexion against no resistance', 'Knee flexion', 'Ankle dorsiflexion'], 'Psoas sign: pain on passive hip extension.'),
  { ...Q(29, 'Pathology', 'A man has been admitted many times for infections; his chest x-ray is shown. How do you confirm the diagnosis?', 'Nasal or bronchial mucosal biopsy for ciliary structure', ['Sweat chloride test', 'Nitroblue tetrazolium test', 'Serum IgA'], 'Dextrocardia with recurrent infections: Kartagener syndrome.'), img: IMG + 'x60-29.jpg', imgAlt: 'Chest x-ray with the heart on the right side' },
  Q(31, 'Biochemistry', 'A young man has had two MIs. Which amino acid metabolism defect is most likely?', 'Homocysteine (cystathionine synthase defect)', ['Phenylalanine', 'Tyrosine', 'Branched-chain amino acids'], 'Homocystinuria causes early atherosclerosis and thrombosis.'),
  Q(33, 'Physiology', 'How does aging change lung function?', 'TLC unchanged, FEV1 and FEV1/FVC fall', ['TLC rises, FEV1 rises', 'TLC falls, FEV1/FVC rises', 'All unchanged'], 'Lungs lose elastic recoil; residual volume rises.'),
  Q(34, 'Behavioral Science', 'A 30-year-old has acute low back pain with no red flags. What next?', 'Reassurance and activity, no imaging', ['X-ray of lumbar spine', 'ESR', 'MRI'], 'Imaging is only for red flags.'),
  { ...Q(35, 'Pathology', 'A 35-year-old with Down syndrome has memory loss; the brain shows this lesion. What is the normal job of the protein involved?', 'Promoting microtubule assembly and stability', ['Microtubule disassembly', 'Actin crosslinking', 'Synaptic vesicle release'], 'Neurofibrillary tangles are hyperphosphorylated tau; trisomy 21 also adds APP.'), img: IMG + 'x60-35.jpg', imgAlt: 'Neuron with a flame-shaped tangle in its cytoplasm' },
  Q(36, 'Psychiatry', 'Drugs do not relieve a patient\'s knee pain, so relaxation techniques are used. What is this?', 'Biofeedback (operant conditioning)', ['Classical conditioning', 'Flooding', 'Aversion therapy'], 'Feedback reinforces a physiological change.'),
  Q(38, 'Biochemistry', 'A patient has severe hypertension treated with nitroprusside and develops lactic acidosis. Which complex is inhibited?', 'Complex IV (cytochrome c oxidase) by cyanide', ['Complex I', 'Complex II', 'Complex III'], 'Nitroprusside releases cyanide. The student chose complex III.'),
  Q(40, 'Pharmacology', 'Which drug should be avoided in a patient with substance abuse?', 'Diazepam', ['Buspirone', 'SSRIs', 'Hydroxyzine'], 'Benzodiazepines are habit forming.'),
  Q(41, 'Microbiology', 'Three family members develop trouble speaking at the same time; two vomited. What is the cause?', 'Clostridium botulinum', ['Staphylococcus aureus', 'Bacillus cereus', 'Guillain-Barré syndrome'], 'Foodborne botulism with bulbar palsy.'),
  Q(42, 'Pharmacology', 'What advice do you give with a first dose of tamsulosin?', 'Take it at bedtime and lie down (first-dose hypotension)', ['Take it with food in the morning', 'Avoid potassium', 'Stop if urine darkens'], 'α1 blockade causes orthostatic hypotension.'),
  Q(43, 'Biochemistry', 'An ALA synthase defect is treated with what?', 'Vitamin B6', ['Hemin', 'Iron', 'B12'], 'X-linked sideroblastic anemia.'),
  Q(44, 'Immunology', 'Which complement fragment recruits and activates basophils?', 'C3a (anaphylatoxin)', ['C3b', 'C5b-9', 'C4b'], 'C3a and C5a trigger mast cell and basophil degranulation.'),
  Q(45, 'Pharmacology', 'What does digoxin do to the AV node and the T wave?', 'Increases AV nodal refractory period; T waves flatten or invert', ['Shortens AV refractory period; peaked T', 'No AV effect; tall T', 'Prolongs QT'], 'Vagal effect; scooped ST segments.'),
  Q(46, 'Pharmacology', 'A man has severe eye pain and a hard eye; treatment improves him within an hour. Which side effect fits acetazolamide?', 'Metabolic acidosis', ['Hyperkalemia', 'Metabolic alkalosis', 'Bronchospasm'], 'Acute angle-closure glaucoma; carbonic anhydrase inhibitors cause acidosis and paresthesias.'),
  Q(47, 'Pathology', 'Which site does Paget disease of bone most often involve?', 'Skull (calvarium)', ['Hands', 'Ribs', 'Mandible'], 'Also pelvis, spine and femur.'),
  Q(48, 'Pharmacology', 'An HIV patient has GI ulcers with amebic dysentery. What is the treatment?', 'Metronidazole', ['Ganciclovir', 'Fluconazole', 'Albendazole'], 'Entamoeba histolytica.'),
  Q(51, 'Pathology', 'A woman with PCOS is at greatest risk of what?', 'Endometrial cancer', ['Ovarian cancer', 'Cervical cancer', 'Breast cancer'], 'Unopposed estrogen.'),
  Q(52, 'Anatomy', 'Fifteen days after splenectomy a patient has fever and left shoulder pain. What kind of pain?', 'Referred pain', ['Neuropathic pain', 'Phantom pain', 'Radicular pain'], 'Subphrenic irritation is referred via the phrenic nerve (Kehr sign).'),
  Q(53, 'Pathology', 'A 50-year-old with long-standing diabetes has new severe dyspepsia. What is next?', 'Upper GI endoscopy', ['Metoclopramide', 'PPI trial', 'H. pylori breath test only'], 'New dyspepsia over 50 needs endoscopy.'),
  Q(55, 'Cardiology', 'Which heart sound fits patent ductus arteriosus?', 'Continuous machine-like murmur', ['Holosystolic murmur', 'Diastolic rumble', 'Fixed split S2'], 'Loudest at S2, left infraclavicular.'),
  Q(101, 'Pathology', 'A newborn is missing the 4th and 5th fingers of one hand. What is the cause?', 'Amniotic bands', ['Thalidomide', 'Holt-Oram syndrome', 'Poland syndrome'], 'A disruption from fibrous bands.'),
  Q(103, 'Pathology', 'Which enzyme is raised in biliary tract disease?', 'Alkaline phosphatase (with GGT)', ['AST', 'Amylase', 'LDH'], 'GGT confirms that the ALP comes from the liver.'),
  Q(104, 'Behavioral Science', 'A fellow resident has a problem affecting his patient care but says he is fine. What do you do?', 'Report him to the program director', ['Tell him to take some days off', 'Supervise him yourself', 'Tell no one'], 'Patient safety comes first.'),
  Q(106, 'Anatomy', 'A newborn\'s bowel protrudes to the right of the umbilicus with no sac. What is the diagnosis?', 'Gastroschisis', ['Omphalocele', 'Umbilical hernia', 'Meckel diverticulum'], 'Omphalocele is midline and covered by peritoneum.'),
  { ...Q(107, 'Pathology', 'A child has vomiting and neurologic signs; MRI is shown. What is the most likely tumor?', 'Pilocytic astrocytoma', ['Medulloblastoma', 'Ependymoma', 'Craniopharyngioma'], 'A cystic cerebellar mass with a mural nodule.'), img: IMG + 'x60-107.jpg', imgAlt: 'Sagittal MRI with a cystic posterior fossa mass with an enhancing nodule' },
];
