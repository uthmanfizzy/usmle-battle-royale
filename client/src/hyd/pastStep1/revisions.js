// Keys use the original paper and zero-based row, never the shuffled position.
// Every replacement preserves the keyed concept and choice index.
const edits = {
  's1-x150-31': { answer: 'HPV-independent squamous carcinoma via differentiated VIN' },
  's1-x151-20': { answer: 'Cortical breach with soft tissue extension' },
  's1-x151-31': { answer: 'Chronic heart failure with an EF of 32%' },
  's1-x152-16': { answer: 'SOX10 and Melan-A' },
  's1-x153-6': { answer: 'Both no effect and a modest odds increase fit the data' },
  's1-x154-16': { answer: 'Longer mineralization lag time' },
  's1-x155-34': { answer: 'Destructive stromal invasion by tumor nests' },
  's1-x155-36': { answer: 'Pain fibers run in Lissauer’s tract before synapsing and crossing' },
  's1-x156-15': { answer: 'Motor and vocal tics can occur separately over a course longer than a year' },
  's1-x156-27': { answer: 'Outbursts are planned to force debt repayment' },
  's1-x156-32': { answer: 'Differentiating myeloid cells trigger inflammatory capillary leak' },
  's1-x157-8': { answer: 'The rough ER lumen' },
  's1-x157-20': { answer: 'Lister’s tubercle' },
  's1-x157-29': { o: ['33.3%', '40.0%', '50.0%', '25.0%'] },
  's1-x158-1': { answer: 'Reduced postganglionic parasympathetic ACh release' },
  's1-x158-37': { answer: '“What do you enjoy about drinking and miss because of it?”' },
  's1-x22-129': {
    q: 'Which second-trimester maternal serum quad screen pattern suggests trisomy 21?',
    o: ['↓ AFP, ↓ estriol, ↑ hCG, ↑ inhibin A', '↑ AFP, ↓ estriol, ↑ hCG, ↓ inhibin A', '↓ AFP, ↑ estriol, ↓ hCG, ↑ inhibin A', '↓ AFP, ↓ estriol, ↓ hCG, ↓ inhibin A'],
    why: 'In trisomy 21, AFP and unconjugated estriol tend to be lower while hCG and inhibin A tend to be higher. A low hCG level with low AFP and estriol instead suggests trisomy 18. Screening estimates risk and cannot establish a diagnosis.',
  },
  's1-x03-125': {
    q: 'One parent is heterozygous for a pathogenic ADPKD variant and the other does not carry it. Before any testing, what is the chance a child inherits the variant?',
    answer: '50%',
    why: 'Only one of the affected parent’s two copies carries the variant. Each child independently inherits one of those copies, giving a one-half probability. The result describes inheritance rather than the age when cysts become visible.',
  },
  's1-x94-37': {
    q: 'Which property describes how well a study’s results apply to a different patient population?',
    answer: 'External validity',
    why: 'External validity concerns generalization beyond the study sample. Precision describes the uncertainty in an estimate, while reliability concerns repeatability. A very precise finding in a narrow sample can still generalize poorly.',
  },
  's1-x63-119': {
    q: 'Which pharyngeal pouch gives rise to both the thymus and the inferior parathyroid glands?',
    answer: 'Third',
    why: 'The thymus arises from the ventral wing of the third pouch and the inferior parathyroids from its dorsal wing. Their shared descent carries these glands below the superior parathyroids. The superior pair originates in the fourth pouch.',
  },
  's1-x89-32': {
    q: 'Which molecule does retroviral reverse transcriptase synthesize directly from an RNA template?',
    answer: 'cDNA',
    why: 'Reverse transcriptase reads viral RNA to synthesize complementary DNA. A second DNA strand is then made to form double-stranded viral DNA. Integrase acts later to insert that DNA into the host genome.',
  },
  's1-x80-19': {
    answer: 'Heart',
    why: 'An adherent pharyngeal pseudomembrane suggests diphtheria. Circulating toxin inhibits protein synthesis in distant tissues, including cardiac muscle. The resulting myocarditis can cause arrhythmia and pump failure even after the airway is secured.',
  },
  's1-x05-114': {
    q: 'Loss of which cells impairs lower esophageal sphincter relaxation in primary achalasia?',
    o: ['Inhibitory myenteric neurons', 'Esophageal smooth muscle cells', 'Gastric acid-producing cells', 'Excitatory myenteric neurons'],
    why: 'Inhibitory neurons release nitric oxide and VIP to relax the lower esophageal sphincter during swallowing. Losing that signal leaves excitatory tone relatively unopposed. Food then collects above a sphincter that fails to relax normally.',
  },
  's1-x23-44': {
    q: 'As pulmonary interstitial edema develops, what happens to juxtacapillary receptor firing and lung compliance?',
    o: ['Firing rises, compliance falls', 'Firing rises, compliance rises', 'Firing falls, compliance rises', 'Firing falls, compliance falls'],
    why: 'Fluid collecting near pulmonary capillaries stimulates juxtacapillary receptors and promotes rapid, shallow breathing. Edematous lungs also require more pressure for the same increase in volume. That change represents decreased compliance.',
  },
  's1-x21-81': {
    q: 'Immediately after hemorrhage reduces carotid sinus stretch, what happens to heart rate and peripheral vascular resistance through the baroreflex?',
    o: ['Rate rises, resistance rises', 'Rate falls, resistance rises', 'Rate rises, resistance falls', 'Rate falls, resistance falls'],
    why: 'Reduced stretch lowers baroreceptor firing. The resulting increase in sympathetic output and withdrawal of vagal tone accelerate the heart. Sympathetic constriction of resistance vessels raises peripheral resistance and helps defend arterial pressure.',
  },
  's1-x17-183': {
    q: 'Which delivery complication is particularly associated with fetal macrosomia in gestational diabetes?',
    o: ['Shoulder dystocia', 'Cord prolapse', 'Vasa previa rupture', 'Placenta previa'],
    why: 'Maternal glucose crosses the placenta and stimulates fetal insulin secretion. Increased fetal growth can make the shoulders difficult to deliver after the head emerges. Traction during delivery can injure the brachial plexus.',
  },
  's1-x05-125': {
    q: 'A newborn has a flat blue-gray patch over the sacrum consistent with congenital dermal melanocytosis. Which cells account for its color?',
    o: ['Dermal melanocytes', 'Extravasated red cells', 'Dilated capillaries', 'Epidermal keratinocytes'],
    why: 'Some melanocytes remain in the dermis during development. Pigment at this depth gives the patch its blue-gray appearance. Unlike bruising, the color comes from melanin rather than extravasated blood.',
  },
  's1-x17-92': {
    q: 'Which change in vaginal flora is typical of bacterial vaginosis?',
    o: ['Loss of lactobacilli with anaerobic overgrowth', 'Expansion of lactobacilli with yeast overgrowth', 'Loss of anaerobes with lactobacillus expansion', 'Isolated yeast growth with stable bacterial flora'],
    why: 'Lactobacilli normally help maintain an acidic vaginal environment. Their decline allows a mixed population of anaerobes to expand as the pH rises. Bacteria coating epithelial cells produce the characteristic clue cells.',
  },
  's1-x16-57': {
    q: 'Which expression gives stroke volume by the Fick principle?',
    o: ['VO₂ ÷ (CaO₂ − CvO₂) ÷ HR', 'VO₂ ÷ (CaO₂ + CvO₂) ÷ HR', 'VO₂ ÷ (CaO₂ − CvO₂) × HR', 'VO₂ × (CaO₂ − CvO₂) ÷ HR'],
    why: 'Oxygen consumption equals cardiac output times the arterial–venous oxygen content difference. Divide consumption by that difference to get flow per minute. Dividing again by beats per minute gives volume per beat.',
  },
  's1-x17-309': {
    q: 'In which order does vitamin D synthesis from cutaneous 7-dehydrocholesterol proceed to calcitriol?',
    o: ['Skin → liver → kidney', 'Kidney → liver → skin', 'Skin → kidney → liver', 'Liver → skin → kidney'],
    why: 'Ultraviolet light initiates vitamin D3 formation in skin. The liver adds a hydroxyl group at carbon 25. Renal 1α-hydroxylase then forms active 1,25-dihydroxyvitamin D.',
  },
  's1-x17-310': {
    q: 'Which pair of pleural fluid to serum ratios meets Light’s criteria for an exudate on both measures?',
    o: ['Protein 0.6, LDH 0.7', 'Protein 0.4, LDH 0.7', 'Protein 0.6, LDH 0.5', 'Protein 0.4, LDH 0.5'],
    why: 'The protein ratio must exceed 0.5 and the LDH ratio must exceed 0.6 to satisfy both ratio criteria. In practice, a single positive Light criterion suffices for classification as an exudate. This question asks specifically for both ratios to be positive.',
  },
  's1-x18-82': {
    q: 'Using arterial CO₂ as an estimate of alveolar CO₂ and mixed expired CO₂ as PECO₂, which equation estimates dead space volume?',
    o: ['VT × (PaCO₂ − PECO₂) / PaCO₂', 'VT × (PaCO₂ − PECO₂) / PECO₂', 'VT × (PaCO₂ + PECO₂) / PaCO₂', 'VT × (PECO₂ − PaCO₂) / PECO₂'],
    why: 'Gas from dead space dilutes expired carbon dioxide. The fractional decrease from arterial to mixed expired CO₂ estimates the dead space fraction in the Enghoff modification of the Bohr equation. Multiplication by tidal volume converts the fraction to a volume.',
  },
  's1-x21-45': {
    q: 'Which expression gives the usual serum anion gap when potassium is omitted?',
    o: ['Na − (Cl + HCO₃)', 'Na + (Cl − HCO₃)', 'Cl − (Na + HCO₃)', 'Na − (Cl − HCO₃)'],
    why: 'Sodium is the main measured cation. Subtract both measured anions, chloride and bicarbonate, to estimate the net contribution of unmeasured ions. Reversing the bicarbonate sign incorrectly adds it to sodium.',
  },
  's1-x109-18': {
    q: 'If VT is tidal volume, VD is dead space volume and f is respiratory rate, which expression gives alveolar ventilation?',
    o: ['(VT − VD) × f', '(VT + VD) × f', '(VT − VD) ÷ f', '(VT + VD) ÷ f'],
    why: 'Only the portion of each breath outside the dead space participates in alveolar gas exchange. Subtract dead space volume from tidal volume, then multiply by breaths per minute. Using the whole tidal volume would give minute ventilation.',
  },
  's1-x119-55': {
    q: 'Which expression converts renal plasma flow to renal blood flow when hematocrit is given as a fraction?',
    o: ['RPF / (1 − Hct)', 'RPF × (1 − Hct)', 'RPF / (1 + Hct)', 'RPF × (1 + Hct)'],
    why: 'Hematocrit is the red cell fraction, so plasma represents 1 minus hematocrit. Renal plasma flow equals renal blood flow times that fraction. Dividing by the plasma fraction recovers the larger whole-blood flow.',
  },
  's1-x134-11': {
    q: 'For a harmful exposure with relative risk RR, which fraction of risk among the exposed is attributable to the exposure?',
    o: ['(RR − 1) / RR', '(RR + 1) / RR', 'RR / (RR − 1)', 'RR / (RR + 1)'],
    why: 'Subtract baseline risk from exposed risk to get excess risk. Divide by exposed risk to obtain the attributable fraction among the exposed. Dividing numerator and denominator by baseline risk gives (RR − 1) / RR.',
  },
  's1-x19-61': {
    q: 'Which drug has been shown to prolong survival in amyotrophic lateral sclerosis?',
    o: ['Riluzole', 'Baclofen', 'Levodopa', 'Donepezil'],
    why: 'Riluzole modestly extends survival in ALS. Baclofen can relieve spasticity in the same patients, but symptom relief is a different outcome. Levodopa and donepezil are used for Parkinson disease and Alzheimer disease, respectively.',
  },
  's1-x22-145': {
    q: 'A septic patient begins bleeding from several IV sites. Which pattern of PT, aPTT, platelets, fibrinogen and D-dimer best fits rapidly evolving disseminated intravascular coagulation?',
    o: [
      'Both prolonged, low platelets, low fibrinogen, high D-dimer',
      'Both normal, low platelets, normal fibrinogen, normal D-dimer',
      'Only PT prolonged, normal platelets, high fibrinogen, low D-dimer',
      'Only aPTT prolonged, normal platelets, normal fibrinogen, low D-dimer',
    ],
    why: 'Widespread clot formation consumes platelets, fibrinogen and other clotting factors. This prolongs both clotting times and can cause bleeding despite active thrombosis. Breakdown of cross-linked fibrin raises D-dimer. Isolated platelet loss would not explain the prolonged clotting times.',
  },
  's1-x19-41': {
    q: 'A patient develops progressive dyspnea and a restrictive pattern on spirometry after bleomycin therapy. Which adverse effect best explains these findings?',
    why: 'Bleomycin can injure the lung and cause pneumonitis that progresses to fibrosis. Scarred lungs expand poorly, reducing lung volumes. Cardiomyopathy can also cause breathlessness but does not directly scar the lung interstitium.',
  },
  's1-x90-69': {
    q: 'After traumatic splenectomy, which group of vaccine targets is especially important because splenic clearance of encapsulated bacteria is impaired?',
    o: ['Pneumococcus, meningococcus and Hib', 'Influenza, measles and rubella', 'Hepatitis A, hepatitis B and HPV', 'Varicella, mumps and rotavirus'],
    why: 'The spleen helps remove antibody-coated bacteria from blood. Without it, encapsulated bacteria can rapidly cause invasive infection. Pneumococcus, meningococcus and Haemophilus influenzae type b share this risk. The other groups contain viral targets.',
  },
  's1-x17-56': {
    q: 'Which step in the HIV life cycle is directly impaired by protease inhibitors?',
    o: ['Virion maturation', 'Genome integration', 'Envelope fusion', 'Reverse transcription'],
    why: 'HIV protease cleaves viral polyproteins into functional components as virions mature. Blocking cleavage leaves immature, poorly infectious particles. Integration and reverse transcription depend on different viral enzymes.',
  },
  's1-x51-167': {
    q: 'A child has acanthocytes, steatorrhea, ataxia and absent chylomicrons due to abetalipoproteinemia. Which protein is defective?',
    o: ['MTP', 'LDL receptor', 'ApoC-II', 'LPL'],
    why: 'Microsomal triglyceride transfer protein loads lipids onto apoB during lipoprotein assembly. Loss of MTP impairs chylomicron export and absorption of fat-soluble vitamins. In contrast, loss of LPL or its cofactor apoC-II impairs clearance of particles already in circulation.',
  },
  's1-x156-39': {
    o: ['Median unchanged, mean may rise or fall', 'Median rises, mean must also increase', 'Median unchanged, mean must stay fixed', 'Median falls, mean must also decrease'],
  },
  's1-x149-8': { answer: 'Review her drugs and coverage and ask to coordinate care with her prescribers' },
  's1-x149-31': { answer: 'Offer antibiotics and retain the resuscitation order' },
  's1-x149-35': { answer: '“I’m sorry. This isn’t your fault. Do you feel safe going home?”' },
  's1-x150-37': {
    o: [
      '“I’m sorry. We can’t tell whether she felt any pain at all, even when she first arrived.”',
      '“I’m sorry. You can be sure she felt no pain from the time she arrived until she died.”',
      '“I’m sorry. We treated her pain when she arrived. I can’t say what she felt once unconscious.”',
      '“I’m sorry. Going over her last hours is unlikely to help you now that she has died.”',
    ],
  },
  's1-x151-7': { answer: 'Discuss the scan now and ask how he wants future updates' },
  's1-x151-14': { answer: 'Explain privacy and its limits, then offer time alone with her' },
  's1-x152-35': { answer: '“How did the marks appear, and what care have you tried at home?”' },
  's1-x152-39': { answer: 'Face the patient and use short, direct questions one at a time' },
  's1-x154-4': { answer: 'Ask privately via the interpreter whom the patient wants present' },
  's1-x155-1': {
    o: ['Discuss substance use, testing and confidentiality limits privately with the teen',
      'Include the test in the blood draw without discussing it with the teen',
      'Decline to discuss substance use with either the parent or the adolescent',
      'Assure the parent that every detail of the interview will be shared'],
  },
  's1-x156-17': {
    o: ['“I can confirm she was here, but the reason for the visit is private.”',
      '“I can take a message but can’t confirm visits without permission.”',
      '“She asked us to keep the details of her recent appointment private.”',
      '“I can tell you the date if you can confirm her date of birth.”'],
  },
  's1-x158-27': {
    o: ['“I’m sorry. The X-ray confirms a broken collarbone. Let’s discuss care and what remains unclear.”',
      '“I’m sorry. The fracture shows that a cesarean delivery would have prevented this injury.”',
      '“I’m sorry. We should finish reviewing the delivery before discussing the X-ray findings with you.”',
      '“I’m sorry. These fractures usually heal well, so we can leave the cause out of our discussion.”'],
  },
};

export function revise(key, row) {
  const edit = edits[key];
  if (!edit) return row;
  const { answer, ...fields } = edit;
  if (answer) fields.o = row.o.map((option, i) => i === row.a ? answer : option);
  return { ...row, ...fields };
}
