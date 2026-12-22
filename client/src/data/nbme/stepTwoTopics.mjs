// Step 2 clinical topics supplement the shared concept cards. Patterns are
// applied to the teaching point and keyed answer, never the distractors.
const topics = [
  ['Stroke and TIA', 'Nervous system & special senses', 'Medicine', /stroke|transient ischemic attack|cerebral infarct(?:ion)?|tia/, 'Which initial brain study rapidly checks for hemorrhage in suspected acute stroke?', 'Noncontrast head CT'],
  ['Migraine', 'Nervous system & special senses', 'Medicine', /migraines?/, 'Which primary headache often causes unilateral pulsating pain with nausea and photophobia?', 'Migraine'],
  ['Seizure disorders', 'Nervous system & special senses', 'Medicine', /seizures?|epilepsy|status epilepticus/, 'What drug class is first-line for ongoing convulsive status epilepticus?', 'Benzodiazepines'],
  ['Dementia', 'Nervous system & special senses', 'Medicine', /dementia|major neurocognitive disorder/, 'What distinguishes major from mild neurocognitive disorder?', 'Loss of independence in daily activities due to cognitive decline'],
  ['Meningitis', 'Nervous system & special senses', 'Microbiology', /meningitis/, 'What CSF pattern suggests bacterial meningitis?', 'High neutrophils and protein with low glucose', 'Central nervous system infections'],
  ['Guillain–Barré syndrome', 'Nervous system & special senses', 'Medicine', /guillain barr[eé]|acute inflammatory demyelinating/, 'Ascending weakness and areflexia after diarrhea suggest which syndrome?', 'Guillain–Barré syndrome'],
  ['Generalized anxiety disorder', 'Behavioral health', 'Psychiatry', /generalized anxiety disorder/, 'How long must excessive worry about multiple areas persist for generalized anxiety disorder?', 'At least six months, more days than not'],
  ['Post-traumatic stress disorder', 'Behavioral health', 'Psychiatry', /post ?traumatic stress|ptsd/, 'How long must trauma-related symptoms persist to meet the duration criterion for PTSD?', 'More than one month'],
  ['Obsessive-compulsive disorder', 'Behavioral health', 'Psychiatry', /obsessive compulsive disorder|ocd/, 'Which behavioral intervention is used for obsessive-compulsive disorder?', 'Exposure and response prevention'],
  ['Adjustment disorder', 'Behavioral health', 'Psychiatry', /adjustment disorder/, 'When do adjustment disorder symptoms begin relative to a stressor?', 'Within three months of its onset'],
  ['Suicide risk', 'Behavioral health', 'Psychiatry', /suicid(?:e|al|ality)/, 'Which historical finding is a major predictor of a future suicide attempt?', 'A prior suicide attempt'],
  ['Alcohol use disorder', 'Behavioral health', 'Psychiatry', /alcohol (?:abuse|dependence|use disorder)|alcoholism/, 'Which opioid antagonist can reduce heavy drinking in alcohol use disorder?', 'Naltrexone'],
  ['Hypertension', 'Cardiovascular', 'Medicine', /hypertensive (?:emergency|urgency)|(?:essential |arterial |primary |secondary |systemic )?hypertension/, 'What distinguishes a hypertensive emergency from severe asymptomatic hypertension?', 'Acute target organ injury'],
  ['Coronary artery disease', 'Cardiovascular', 'Medicine', /angina|coronary artery disease|acute coronary syndrome|ischemic heart disease/, 'What pattern of chest discomfort suggests stable angina?', 'Predictable exertional discomfort relieved by rest or nitroglycerin'],
  ['Peripheral arterial disease', 'Cardiovascular', 'Medicine', /peripheral arter(?:y|ial) disease|claudication|aortoiliac occlu(?:sion|sive disease)/, 'Which resting bedside index helps diagnose lower extremity arterial disease?', 'Ankle-brachial index'],
  ['Pneumonia', 'Respiratory', 'Microbiology', /pneumonia/, 'Which radiographic finding supports pneumonia in a patient with fever and productive cough?', 'A new pulmonary infiltrate', 'Respiratory infections'],
  ['Pneumothorax', 'Respiratory', 'Surgery', /pneumothorax/, 'Hypotension and absent breath sounds on one side after trauma suggest which emergency?', 'Tension pneumothorax'],
  ['Obstructive sleep apnea', 'Respiratory', 'Medicine', /obstructive sleep apnea|osa/, 'Which sleep disorder causes snoring, witnessed pauses in breathing and daytime sleepiness?', 'Obstructive sleep apnea'],
  ['Acute kidney injury', 'Renal & urinary', 'Medicine', /acute (?:kidney injury|renal failure)|prerenal azotemia/, 'Which urine sediment finding suggests acute tubular injury?', 'Muddy brown granular casts'],
  ['Urinary incontinence', 'Renal & urinary', 'Medicine', /(?:stress|urge|urinary|overflow) incontinence/, 'What type of incontinence causes leakage with coughing or sneezing?', 'Stress incontinence'],
  ['Adrenal insufficiency', 'Endocrine', 'Medicine', /adrenal (?:insufficiency|crisis)|addisons? disease/, 'Why can primary adrenal insufficiency cause hyperkalemia?', 'Aldosterone deficiency reduces renal potassium excretion'],
  ['Contraception', 'Reproductive & breast', 'Obstetrics & gynecology', /contracepti(?:ve|ves|on)|intrauterine device/, 'Which contraceptive component is contraindicated in migraine with aura?', 'Estrogen in combined hormonal contraception'],
  ['Pelvic inflammatory disease', 'Reproductive & breast', 'Obstetrics & gynecology', /pelvic inflammatory disease|tubo ovarian abscess/, 'Which long-term pregnancy complication can result from tubal scarring after PID?', 'Ectopic pregnancy'],
  ['Preterm labor', 'Reproductive & breast', 'Obstetrics & gynecology', /preterm (?:labor|delivery|birth)|pprom/, 'What distinguishes true preterm labor from isolated contractions before 37 weeks?', 'Regular contractions with cervical change'],
  ['Postpartum hemorrhage', 'Reproductive & breast', 'Obstetrics & gynecology', /postpartum hemorrhage|uterine atony/, 'Heavy bleeding with a boggy uterus immediately after delivery suggests what cause?', 'Uterine atony'],
  ['Pregnancy loss', 'Reproductive & breast', 'Obstetrics & gynecology', /(?:spontaneous|threatened|missed|incomplete|inevitable) abortion|miscarriage|early pregnancy loss/, 'First-trimester bleeding with a closed cervix and viable intrauterine pregnancy suggests what?', 'Threatened abortion'],
  ['Uterine leiomyoma', 'Reproductive & breast', 'Obstetrics & gynecology', /leiomyomas?|uterine fibroids?/, 'Heavy menses with a firm, irregularly enlarged uterus suggest what?', 'Uterine leiomyomas'],
  ['Ovarian torsion', 'Reproductive & breast', 'Obstetrics & gynecology', /(?:ovarian|adnexal) torsion/, 'Sudden unilateral pelvic pain with vomiting and an ovarian mass raises concern for what?', 'Ovarian torsion'],
  ['Menopause', 'Reproductive & breast', 'Obstetrics & gynecology', /menopause|menopausal symptoms|hot flashes/, 'How does FSH change after natural menopause?', 'It rises as ovarian negative feedback declines'],
  ['Bowel obstruction', 'Gastrointestinal & liver', 'Surgery', /(?:bowel|intestinal|colonic) obstruction|volvulus/, 'What is a common cause of small bowel obstruction after abdominal surgery?', 'Postoperative adhesions'],
  ['Diverticular disease', 'Gastrointestinal & liver', 'Surgery', /diverticulitis|diverticulosis|diverticular (?:disease|bleeding)/, 'Left lower quadrant pain, fever and pericolic fat stranding suggest what?', 'Acute diverticulitis'],
  ['Irritable bowel syndrome', 'Gastrointestinal & liver', 'Medicine', /irritable bowel syndrome|ibs/, 'What symptom accompanies a change in stool frequency or form in IBS?', 'Recurrent abdominal pain'],
  ['Gastrointestinal bleeding', 'Gastrointestinal & liver', 'Medicine', /(?:gi|gastrointestinal) (?:bleed|bleeding|hemorrhage)|hematemesis|melena/, 'What location does melena most commonly suggest?', 'An upper gastrointestinal source'],
  ['Constipation', 'Gastrointestinal & liver', 'Medicine', /constipation|fecal impaction/, 'Which commonly used osmotic laxative retains water in the stool?', 'Polyethylene glycol'],
  ['Acute otitis media', 'Nervous system & special senses', 'Pediatrics', /otitis media/, 'Which otoscopic feature strongly supports acute otitis media?', 'A bulging tympanic membrane'],
  ['Child maltreatment', null, 'Pediatrics', /child abuse|nonaccidental (?:trauma|injury)|abusive head trauma/, 'What is the reporting threshold for suspected child abuse in the US?', 'Reasonable suspicion is sufficient to report'],
  ['Septic arthritis', 'Musculoskeletal', 'Medicine', /septic arthritis|infectious arthritis/, 'What procedure obtains synovial fluid for culture in suspected septic arthritis?', 'Arthrocentesis'],
  ['Osteomyelitis', 'Musculoskeletal', 'Microbiology', /osteomyelitis/, 'Which organism most commonly causes hematogenous osteomyelitis?', 'Staphylococcus aureus', 'Bone and joint infections'],
  ['Cellulitis', 'Skin', 'Microbiology', /cellulitis/, 'Which organisms commonly cause nonpurulent cellulitis?', 'Beta-hemolytic streptococci', 'Skin infections'],
  ['Anaphylaxis', 'Immune system', 'Immunology', /anaphylaxis|anaphylactic (?:shock|reaction)/, 'What is the first-line medication for anaphylaxis?', 'Intramuscular epinephrine in the lateral thigh'],
  ['Sepsis', null, 'Medicine', /sepsis|septic shock/, 'Which vasopressor is first-line for adults in septic shock?', 'Norepinephrine'],
  ['Vaccination', 'Immune system', 'Preventive medicine', /vaccin(?:e|es|ation)|immunization/, 'Which vaccine type is generally avoided during pregnancy?', 'Live attenuated vaccines'],
];

export const clinicalRules = topics.map(([name, , , pattern]) => [name, new RegExp('\\b(?:' + pattern.source + ')\\b', 'i')]);
export const clinicalReview = Object.fromEntries(topics.map(([name, system, subject, , question, answer, microbiology]) =>
  [name, { system, subject, question, answer, microbiology }]));

// Shared matching rules that first reached the repetition threshold in Step 2.
const moreCards = [
  ['Mitral stenosis', 'Cardiovascular', 'Medicine', 'An opening snap followed by a low-pitched apical diastolic rumble suggests which lesion?', 'Mitral stenosis'],
  ['Tetralogy of Fallot', 'Cardiovascular', 'Pediatrics', 'Why does squatting improve a hypercyanotic spell in tetralogy of Fallot?', 'Increased systemic vascular resistance decreases right-to-left shunting'],
  ['Autism spectrum disorder', 'Behavioral health', 'Pediatrics', 'What two core domains are affected in autism spectrum disorder?', 'Social communication and interaction, plus restricted or repetitive behavior'],
  ['Clostridioides difficile', 'Gastrointestinal & liver', 'Microbiology', 'Which toxin-producing organism can cause watery diarrhea and pseudomembranes after antibiotics?', 'Clostridioides difficile', 'GI infections'],
  ['Pneumocystis pneumonia', 'Respiratory', 'Microbiology', 'Advanced HIV, dry cough, hypoxemia and bilateral ground-glass opacities suggest which opportunistic infection?', 'Pneumocystis jirovecii pneumonia', 'Respiratory infections'],
  ['Polycythemia vera', 'Blood & lymphatic', 'Medicine', 'Which mutation is associated with erythrocytosis, low erythropoietin and itching after a warm shower?', 'JAK2 mutation'],
  ['Hirschsprung disease', 'Gastrointestinal & liver', 'Pediatrics', 'What rectal biopsy finding confirms Hirschsprung disease?', 'Absence of enteric ganglion cells'],
  ['Aspergillus infections', 'Respiratory', 'Microbiology', 'Which mold typically has septate hyphae branching at acute angles?', 'Aspergillus', 'Respiratory infections'],
  ['Sjögren syndrome', 'Immune system', 'Medicine', 'Which autoantibodies are associated with dry eyes and dry mouth in Sjögren syndrome?', 'Anti-SSA (Ro) and anti-SSB (La)'],
  ['Alzheimer disease', 'Nervous system & special senses', 'Medicine', 'Which memory deficit is typical early in Alzheimer disease?', 'Difficulty learning and retaining new episodic information'],
  ['Lead poisoning', 'Blood & lymphatic', 'Pediatrics', 'Which blood test confirms an elevated capillary lead screening result?', 'Venous blood lead level'],
  ['Organophosphate poisoning', 'Nervous system & special senses', 'Pharmacology', 'Which antidotes treat organophosphate poisoning with bronchorrhea and fasciculations?', 'Atropine and pralidoxime'],
  ['Radial nerve injury', 'Nervous system & special senses', 'Anatomy & embryology', 'Wrist drop after a midshaft humeral fracture suggests injury to which nerve?', 'Radial nerve'],
  ['Pneumoconioses', 'Respiratory', 'Medicine', 'Which occupational lung disease increases susceptibility to tuberculosis after cutting stone?', 'Silicosis'],
  ['Bias in research', null, 'Biostatistics & epidemiology', 'What bias occurs when cases remember past exposures more readily than controls?', 'Recall bias'],
  ['Thyroid neoplasms', 'Endocrine', 'Medicine', 'Which thyroid malignancy arises from C cells and produces calcitonin?', 'Medullary thyroid carcinoma'],
  ['Confidentiality', null, 'Behavioral science & ethics', 'How should a physician respond when relatives request results from a competent adult without permission?', 'Ask the patient for permission before sharing confidential information'],
  ['Mycoplasma pneumoniae', 'Respiratory', 'Microbiology', 'Why are beta-lactams ineffective against Mycoplasma pneumoniae?', 'It lacks a cell wall', 'Respiratory infections'],
  ['Surrogate decision-making', null, 'Behavioral science & ethics', 'Which standard guides a surrogate who knows what the patient would have chosen?', 'Substituted judgment'],
  ['Medical error disclosure', null, 'Behavioral science & ethics', 'What should a physician communicate after an error causes harm?', 'Disclose the known facts promptly, apologize and explain the plan to address the harm'],
  ['α₁-antitrypsin deficiency', 'Respiratory', 'Medicine', 'Early lower-lobe panacinar emphysema with liver disease suggests which deficiency?', 'Alpha-1 antitrypsin deficiency'],
  ['Horner syndrome', 'Nervous system & special senses', 'Medicine', 'Which autonomic pathway is disrupted in ipsilateral ptosis and miosis?', 'Oculosympathetic pathway'],
];
for (const [name, system, subject, question, answer, microbiology] of moreCards) {
  clinicalReview[name] = { system, subject, question, answer, microbiology };
}
