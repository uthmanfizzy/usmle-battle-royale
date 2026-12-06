/**
 * NBME 13 (Step 2 CK) — Block 2, questions 1–50.
 * Format: see nbme8Block1a.js. Explanations follow the form's own answer
 * key; `takeaway` is its educational objective.
 */
export const NBME13_BLOCK2 = [
  {
    id: '13-2-1',
    topic: 'Hematology',
    stem: 'A 67-year-old woman comes to the physician because of a 6-month history of generalized itching and facial reddening and flushing. She has hypertension and hyperlipidemia. Medications are benazepril and lovastatin. She does not smoke cigarettes or use illicit drugs. She drinks alcohol only on social occasions. Her temperature is 36.5°C (97.7°F), pulse is 80/min, respirations are 12/min, and blood pressure is 145/90 mm Hg. Examination of the face shows a ruddy complexion and no rash. The lungs are clear to auscultation. Cardiac examination shows no abnormalities. The spleen tip is palpated 4 cm below the left costal margin and is nontender. There is no hepatomegaly. Laboratory studies show:',
    labs: [
      ['Hemoglobin', '18 g/dL', 0],
      ['Hematocrit', '56%', 0],
      ['Mean corpuscular volume', '110 um?', 0],
      ['Leukocyte count', '12,000/mm³', 0],
      ['Platelet count', '550,000/mm³', 0],
      ['Serum creatinine', '1 mg/dL', 0],
    ],
    ask: 'Additional studies are most likely to show which of the following?',
    options: [
      {
        t: 'Decreased vitamin B12 (cobalamin) concentration',
        why: 'Decreased vitamin B42 (cobalamin) concentration results in megaloblastic anemia, which presents with erythrocyte macrocytosis and hypersegmented neutrophils.\nIt is more common in patients with alcohol use disorder, Roux-en-Y gastric bypass, Crohn disease, strict veganism, or malabsorptive disorders.\nWhile this patient\'s mean corpuscular volume is increased, she has erythrocytosis, not anemia.',
      },
      {
        t: 'Increased anticardiolipin-antibody concentration',
        why: 'Increased anticardiolipin-antibody concentration is found in antiphospholipid syndrome, an autoimmune condition characterized by unprovoked venous thromboembolism and recurrent pregnancy loss.\nIt may occur as a primary condition or secondary to autoimmune diseases such as systemic lupus erythematosus.\nAntiphospholipid syndrome can cause thrombocytopenia, not thrombocytosis as in this patient, and does not cause erythrocytosis.',
      },
      {
        t: 'Increased erythrocyte mass',
        why: 'Therapeutic phlebotomy results in decreased red blood cell mass and blood volume, which is) the best initial treatment for the patient\'s symptoms.',
      },
      {
        t: 'Increased erythropoietin concentration',
        why: 'Increased erythropoietin (EPO) concentration can result in secondary polycythemia.\nCommon causes include chronic obstructive pulmonary disease, obstructive sleep apnea, and cyanotic heart disease, as decreased peripheral tissue oxygenation stimulates increased secretion of EPO from the kidneys.\nPolycythemia vera is more likely in patients lacking these risk factors.\nMeasurement of serum EPO concentration and investigation for a JAK2 mutation can further help distinguish between primary and secondary disease.\nIn general, EPO promotes synthesis of red blood cells, whereas polycythemia vera results in increases in nearly all hematologic cell lines, allowing further clinical distinction.',
      },
      {
        t: 'Increased methemoglobin concentration',
        why: 'Increased methemoglobin concentration occurs when an abnormal fraction of hemoglobin exists in the ferric state, which has a decreased ability to deliver oxygen to peripheral tissue.\nManifestations include dyspnea, fatigue, lethargy, light-headedness, cyanosis, and in severe cases arrhythmia, seizures, and multisystem organ failure.\nMethemoglobinemia presentation is acute, not chronic as in this patient, and is not associated with erythrocytosis.\nTreatment involves reducing agents, such as methylene blue, which return iron to the ferrous state.',
      },
      {
        t: 'Prothrombin mutation',
        why: 'Prothrombin mutation, depending on gain-or-loss of function, may present with increased risk for venous thromboembolism.\nIt would not present with pruritus, plethora, erythrocytosis, or hyperviscosity syndrome as found in this patient.',
      },
    ],
    answer: 2,
    explain: [
      'Polycythemia vera is a chronic myeloproliferative disorder characterized by increased production of erythrocytes secondary to a JAK2 mutation.',
      'Leukocytosis and thrombocytosis can also occur.',
      'It presents with pruritus, especially after hot showers, secondary to increased mast cell production and degranulation.',
      'The marked increase in erythrocyte mass and hematocrit can lead to the development of hyperviscosity syndrome, which presents with blurred vision and central nervous system symptoms (eg, headaches) related to vascular congestion.',
      'Patients are at increased risk for venous thromboembolism.',
      'Additionally, patients can develop episodic severe, burning pain in the digits with red-blue discoloration secondary to blood clot formation in extremity vessels, referred to as erythromelalgia.',
      'Physical examination can show splenomegaly and congestion of vessels seen as plethora.',
      'Therapeutic phlebotomy results in decreased red blood cell mass and blood volume, which is) the best initial treatment for the patient\'s symptoms.',
    ],
    takeaway: 'Polycythemia vera is a chronic myeloproliferative disorder characterized by increased production of erythrocytes secondary to a JAK2 mutation. Manifestations include pruritus, hyperviscosity syndrome, venous thromboembolism, and erythromelalgia. Physical examination can show splenomegaly and plethora. Therapeutic phlebotomy is used to decrease red blood cell mass and blood volume.',
  },
  {
    id: '13-2-2',
    topic: 'Hematology / Pediatrics',
    stem: 'A 15-year-old boy is brought to the emergency department 1 hour after the onset of severe abdominal pain. During the past 2 months, he has had several 30- minute episodes of mild abdominal pain after eating fatty foods. There is a family history of anemia. On arrival, the pain is resolving. His temperature is 37°C (98.6°F), pulse is 90/min, and blood pressure is 120/70 mm Hg. The spleen tip is palpated 2 cm below the left costal margin. Laboratory studies show:',
    labs: [
      ['Hemoglobin', '10.2 g/dL', 0],
      ['Leukocyte count', '11,000/mm³', 0],
      ['Reticulocyte count', '12%', 0],
      ['Serum', '', 0],
      ['Bilirubin, total', '2 mg/dL', 1],
      ['Direct', '0.5 mg/dL', 1],
      ['Alkaline phosphatase', '50 U/L', 1],
      ['AST', '55 U/L', 1],
      ['ALT', '70 U/L', 1],
    ],
    stem2: 'A blood smear shows fragmented erythrocytes. Osmotic fragility testing is positive. Ultrasonography of the abdomen shows gallstones.',
    ask: 'Which of the following is the most appropriate next step in management?',
    options: [
      {
        t: 'CT scan of the abdomen',
        why: 'CT scan of the abdomen would not offer any additional information to assist in decision-making for this patient.\nThe patient has already undergone ultrasonography confirming gallstones, has, an enlarged spleen, evidence of hemolysis, and a positive osmotic fragility test.\nThis patient\'s constellation of findings is sufficient for the diagnosis of hereditary spherocytosis, for which treatment requires splenectomy and cholecystectomy.',
      },
      {
        t: 'Oral ciprofloxacin therapy for 1 week and follow-up examination in 2 weeks',
        why: 'Oral ciprofloxacin for 1 week and follow-up exam in 2 weeks would not be appropriate for this patient.\nThis regimen would address only infectious causes of the patient\'s symptoms, which are unlikely and not the hematologic origin.\nThe definitive treatment for hereditary spherocytosis is splenectomy.',
      },
      {
        t: 'Intravenous antibiotic therapy and endoscopic retrograde cholangiopancreatography',
        why: 'Intravenous antibiotic therapy and endoscopic retrograde cholangiopancreatography is the treatment for ascending cholangitis.\nPatients with ascending cholangitis present with right upper quadrant pain, fever, and jaundice.\nAscending cholangitis is caused generally by a blockage in the common bile duct (most often as a result of gallstones), leading to a predilection for infection proximal to the obstruction.\nThis patient does not present with these symptoms, and no evidence of choledocholithiasis is present on ultrasonography.',
      },
      {
        t: 'Intravenous antibiotic therapy and cholecystectomy',
        why: 'Intravenous antibiotic therapy and cholecystectomy is the treatment for acute cholecystitis, particularly if there is a concern for rupture.\nThis patient has evidence of gallstones and episodic pain that self-resolves, which is consistent with biliary colic.\nThis treatment option would not address the underlying cause of the patient\'s gallstone formation or his hemolysis.',
      },
      {
        t: 'Cholecystectomy and splenectomy',
        why: 'Cholecystectomy is indicated as is splenectomy to reduce the degree of premature erythrocyte consumption (extravascular hemolysis) and the risk for sequestration crises.',
      },
    ],
    answer: 4,
    explain: [
      'Hereditary spherocytosis is a disorder of erythrocyte membrane proteins that limits the ability of the cell to conform when passing through narrow capillary beds.',
      'This results in early removal of the erythrocytes by the spleen and resultant extravascular hemolysis, which causes normocytic, hemolytic anemia.',
      'Hereditary spherocytosis is the most common disorder of the erythrocyte membrane and is frequently seen in patients of European descent.',
      'Positive family history is generally present.',
      'Patients typically present with fatigue, weakness, and pallor, with associated splenomegaly and jaundice on physical examination.',
      'Patients are also prone to cholelithiasis, as seen in this patient, as a result of increased bilirubin gallstones.',
      'Laboratory studies generally show anemia and indirect hyperbilirubinemia along with abnormal results on osmotic fragility testing and eosin-5\'-maleimide analysis on flow cytometry.',
      'A blood smear shows rounded erythrocytes without central pallor.',
      'Splenic congestion and sequestration are hallmarks of moderate to severe disease.',
      'Cholecystectomy is indicated as is splenectomy to reduce the degree of premature erythrocyte consumption (extravascular hemolysis) and the risk for sequestration crises.',
    ],
    takeaway: 'Autosomal dominant mutations in ankyrin, spectrin, and band erythrocyte membrane proteins cause hereditary spherocytosis through loss of the normal connection between the inner membrane skeleton and the outer lipid bilayer. Clinical symptoms include jaundice, splenomegaly, and anemia. Patients are predisposed to bilirubin gallstones as a result of increased unconjugated bilirubin concentrations. Peripheral smear shows normocytic, normochromic anemia with the presence of spherocytes. Definitive treatment is splenectomy with cholecystectomy also indicated for this patient.',
  },
  {
    id: '13-2-3',
    topic: 'Obstetrics',
    stem: 'A 17-year-old primigravid patient at 38 weeks\' gestation is admitted to the hospital in labor. Contractions have occurred for 6 hours every 2 to 3 minutes. Her pregnancy has been uncomplicated. A fetal heart tracing is shown. The cervix is 2 cm dilated and 90% effaced; the vertex is at 0 station.',
    image: {
      src: '/nbme/13/s2q3.jpg',
      alt: 'Fetal heart rate and contraction tracing',
    },
    ask: 'Which of the following is most consistent with these heart tracing findings?',
    options: [
      {
        t: 'Acidemia',
        why: 'Prolonged hypoxia can lead to acidemia in the fetus and can be caused by uteroplacental insufficiency, uterine tetany, maternal hypotension or hypoxemia, and severe anemia.\nFetal hypoxia and consequent acidemia commonly cause recurrent late or variable decelerations associated with minimal or absent variability and fetal bradycardia or tachycardia.\nLate decelerations are defined as gradual decreases in the fetal heart rate that begin after the peak of uterine contractions.\nIn severe cases, a sinusoidal pattern may also develop in the fetal heart rate tracing.\nThis fetus has a normal heart rate with moderate variability, no decelerations, and spontaneous accelerations, making fetal hypoxia and resultant acidemia unlikely.',
      },
      {
        t: 'Hypoxia',
        why: 'Prolonged hypoxia can lead to acidemia in the fetus and can be caused by uteroplacental insufficiency, uterine tetany, maternal hypotension or hypoxemia, and severe anemia.\nFetal hypoxia and consequent acidemia commonly cause recurrent late or variable decelerations associated with minimal or absent variability and fetal bradycardia or tachycardia.\nLate decelerations are defined as gradual decreases in the fetal heart rate that begin after the peak of uterine contractions.\nIn severe cases, a sinusoidal pattern may also develop in the fetal heart rate tracing.\nThis fetus has a normal heart rate with moderate variability, no decelerations, and spontaneous accelerations, making fetal hypoxia and resultant acidemia unlikely.',
      },
      {
        t: 'Labor intolerance',
        why: 'Labor intolerance refers to a fetus\'s inability to tolerate normal labor and vaginal delivery.\nWhile numerous causes exist, including uteroplacental insufficiency, it typically results in a fetal heart rate tracing that is abnormal.\nCommonly, it includes minimal variability, absent accelerations, recurrent late or variable decelerations, prolonged decelerations, and fetal tachycardia or bradycardia.\nThese patients are typically managed with an urgent cesarean delivery.\nThey are typically benign and can be managed expectantly if there are no other concerning findings.\nHowever, this patient\'s fetal heart tracing shows none of these findings to suggest fetal intolerance of labor.',
      },
      {
        t: 'Umbilical cord compression',
        why: 'Umbilical cord compression results in decreased blood flow to the fetus, an increased peripheral systemic vascular resistance, and an autonomic response of fetal bradycardia.\nThis manifests as variable decelerations, which are defined as an abrupt decrease in heart rate of at least 15 bpm that last at least 15 seconds, but less than 2 minutes.\nIntermittent variable decelerations can also occur during the normal process of labor.',
      },
      {
        t: 'Normal labor',
        why: 'This patient\'s tracing, with a fetal heart rate of approximately 150 bpm, spontaneous accelerations, and appropriate variability is most consistent with **normal labor**.',
      },
    ],
    answer: 4,
    explain: [
      'A healthy fetal heart rate is between 110 and 160 beats per minute (bpm) with 6 to 25 bpm of variability and spontaneous accelerations.',
      'Intermittent early and variable decelerations can also occur during the normal process of labor.',
      'Early decelerations are defined as a gradual decrease in the heart rate that nadirs more than 30 seconds after the initiation of heart rate decline.',
      'The nadir of heart rate occurs at the same time as the peak of the uterine contraction.',
      'Early decelerations are typically caused by fetal head compression during normal uterine contractions.',
      'In contrast, variable decelerations are defined as an abrupt decrease in heart rate of at least 15 bpm that last at least 15 seconds, but less than 2 minutes.',
      'They do not show a specific relation to the uterine contraction tracing.',
      'They are caused by umbilical cord compression that results in decreased blood flow to the fetus, an increased peripheral systemic vascular resistance, and an autonomic response of fetal bradycardia.',
      'Short periods of minimal variability may also occur when the fetus is in a sleep cycle.',
      'This patient\'s tracing, with a fetal heart rate of approximately 150 bpm, spontaneous accelerations, and appropriate variability is most consistent with **normal labor**.',
    ],
    takeaway: 'Normal labor is associated with a fetal heart rate tracing that includes a fetal heart rate between 110 and 160 bpm with 6 to 25 bpm of variability, spontaneous accelerations, and intermittent early or variable decelerations. Early decelerations are caused by fetal head compression, whereas variable decelerations are more commonly caused by umbilical cord compression. Concerning findings on fetal heart rate tracing include minimal variability, absent accelerations, fetal tachycardia or bradycardia, recurrent variable or late decelerations, and prolonged decelerations. Late decelerations suggest uteroplacental insufficiency with the constellation of findings being indicative of ongoing fetal hypoxia and acidemia.',
  },
  {
    id: '13-2-4',
    topic: 'Psychiatry / Pediatrics',
    stem: 'A 3-year-old girl is brought to the office by her mother 2 days after she suddenly stopped talking. The mother says her daughter has not spoken since returning from a weekend visit at her father\'s house. Previously, she spoke in short sentences. The patient\'s parents are divorced, and her father has a new girlfriend who has a 4-year-old son. The patient has no history of serious illness and receives no medications. In the examination room, she looks at books and plays alone quietly. Vital signs are within normal limits. Physical examination shows no abnormalities. The patient looks in the direction of a dropped object that made a loud sound when it hit the ground. She nods or shakes her head in response to questions but does not answer open-ended questions.',
    ask: 'Which of the following is the most appropriate initial step in management?',
    options: [
      {
        t: 'CT scan of the head',
        why: 'CT scan of the head can assist in investigating structural causes of speech or cognitive changes (eg, stroke, tumor).\nHowever, the presence of nonverbal communication and absence of speech does not localize to a particular brain region (as opposed to expressive or receptive aphasia).\nA structural cause is less likely than a psychological cause for this patient\'s mutism.',
      },
      {
        t: 'Interviewing the patient\'s father',
        why: 'Management may include psychological support, and if the patient experiences severe and persistent symptoms that end up meeting criteria for post-traumatic stress disorder, antidepressant medication.',
      },
      {
        t: 'Psychological testing',
        why: 'Psychological testing refers to the measurement of psychological parameters (eg, depression, personality, cognition).\nPsychological measures can assist with diagnosis and symptom tracking.\nHowever, the physician should first finish gathering this patient\'s history of present illness, including third-party accounts.',
      },
      {
        t: 'Speech pathology evaluation',
        why: 'Speech pathology evaluation assesses expressive and receptive language disorders.\nThis patient appears to understand questions and can express herself nonverbally.\nHer mutism is less likely to represent a language disorder and more likely to constitute regression because of a stressor.',
      },
      {
        t: 'Reassurance that this is an age-appropriate phase',
        why: 'Reassurance that this is an age-appropriate phase is inappropriate as this patient had previously met speech milestones and talked regularly.\nHer mutism represents stressor-induced regression.',
      },
    ],
    answer: 1,
    explain: [
      'Given this patient\'s acute signs of regression and acute stress disorder, the physician should ascertain whether a stressful or traumatic event occurred during the patient\'s weekend visit with her father by interviewing the father.',
      'Regression refers to returning to a less psychologically developed state.',
      'Regression can manifest as tantrums, excessive dependency, excessive demands, loss of continence, and rarely, mutism (as seen in this patient).',
      'Risk factors for regression include underdeveloped coping skills, difficulty with emotion regulation, and stressful or traumatic events.',
      'Both adults and children are vulnerable to regression.',
      'Medical hospitalization is a stressor that commonly leads to regression, even in patients without personality disorders.',
      'Physical or sexual violence is a major stressor that can induce regression.',
      'Patients who have undergone such an event may demonstrate other symptoms of acute stress disorder, such as changes in arousal and reactivity (eg, being easily startled as seen in this patient), intrusive thoughts or memories, avoidance of reminders of trauma, and negative moods or thoughts.',
      'If child abuse is suspected, child protective services should be notified, as physicians are mandated reporters.',
      'Management may include psychological support, and if the patient experiences severe and persistent symptoms that end up meeting criteria for post-traumatic stress disorder, antidepressant medication.',
    ],
    takeaway: 'Patients subjected to stressful or traumatic events commonly regress. Regression can manifest as tantrums, excessive dependency, excessive demands, loss of continence, and rarely, mutism. As this patient demonstrates the combination of mutism and being easily startled, the physician should screen for the occurrence of a traumatic event by interviewing the patient\'s father.',
  },
  {
    id: '13-2-5',
    topic: 'Dermatology',
    stem: 'A 23-year-old man comes to the office because of a 4-week history of an itchy rash on his torso. He is otherwise asymptomatic. He has no history of serious illness and takes no medications. Vital signs are within normal limits. A photograph of the torso is shown. Cardiopulmonary and abdominal examinations show no abnormalities.',
    image: {
      src: '/nbme/13/s2q5.jpg',
      alt: 'Photograph of the torso',
    },
    ask: 'Which of the following is the most appropriate next step in management?',
    options: [
      {
        t: 'Coal tar therapy',
        why: 'Coal tar therapy is used for the treatment of psoriasis, especially involving the scalp.\nCoal tar preparations serve as keratolytic agents to remove adherent scale and may be used alongside other topical medications to improve their absorption.\nCoal tar preparations are not recommended for the treatment of pityriasis rosea.',
      },
      {
        t: 'Fluconazole therapy',
        why: 'Fluconazole therapy is used to treat both yeast and fungal infections.\nFluconazole and other "-azoles" inhibit 14a-demethylase in fungal organisms and prevent the conversion of lanosterol to ergosterol, which serves as an essential component of the fungal cell membrane.\nSerious adverse effects of fluconazole include hepatotoxicity, liver failure, and QT prolongation.\nWhile fluconazole may be used to treat mucocutaneous candidiasis and tinea infections, it is not used in the treatment of pityriasis rosea.',
      },
      {
        t: 'Methotrexate therapy',
        why: 'Methotrexate therapy is a steroid-sparing treatment for autoimmune and autoinflammatory conditions, such as psoriasis.\nMethotrexate inhibits the function of dihydrofolate reductase, preventing the production of thymidine required for DNA synthesis.\nMethotrexate is administered in weekly doses along with folate to prevent toxicity.\nCommon adverse effects of methotrexate include stomatitis, leukopenia, and hepatotoxicity.\nMethotrexate may be used in the treatment of autoinflammatory conditions including psoriasis, but it is not recommended for self-limited conditions such as pityriasis rosea.',
      },
      {
        t: 'Penicillin therapy',
        why: 'Penicillin therapy is used to treat secondary syphilis, which may present with a generalized rash involving the trunk, extremities, and characteristically the hands.\nSyphilis is caused by Treponema pallidum and classically begins as painless chancre in the genital area.\nA subset of patients will develop a disseminated rash, which may be associated with fevers, malaise, and flu-like symptoms approximately 3 to 10 weeks following the development of the chancre.\nFor syphilis, penicillin remains the first-line treatment; however, penicillin is not used in the treatment of pityriasis rosea.',
      },
      {
        t: 'Observation only',
        why: 'Pityriasis rosea self-resolves in 6 to 8 weeks without treatment, though topical corticosteroids may be used for symptomatic management of pruritus.',
      },
    ],
    answer: 4,
    explain: [
      'Observation is the recommended management for pityriasis rosea.',
      'Pityriasis rosea is a cutaneous eruption characterized by an acute onset of a pruritic patch, or "herald patch," followed by numerous smaller macules and patches.',
      'Pityriasis rosea commonly involves the trunk and proximal extremities.',
      'The individual patches of pityriasis rosea are ovoid, and their longitudinal axis is often lined up with the relaxed skin tension lines on the trunk.',
      'Lesions are typically scaly and have a rim of scale around the leading edge of any new lesion.',
      'In patients with pigmented skin types, pityriasis rosea may present with raised lesions and hyperpigmentation.',
      'Pityriasis rosea may occur following viral infection, such as human herpesvirus 6 or 7, though a cause is not always elucidated.',
      'Pityriasis rosea self-resolves in 6 to 8 weeks without treatment, though topical corticosteroids may be used for symptomatic management of pruritus.',
    ],
    takeaway: 'Pityriasis rosea is characterized by the acute onset of a pruritic patch followed by the development of innumerous smaller macules and patches. The individual patches of pityriasis rosea are ovoid and scaly with a rim of scale around the leading edge. Pityriasis rosea may occur following a viral illness and has been associated with human herpesvirus 6 or 7. Observation is the recommended management for pityriasis rosea. Patients should be reassured that the condition will self-resolve in 6 to 8 weeks without treatment.',
  },
  {
    id: '13-2-6',
    topic: 'Gynecology / Oncology',
    stem: 'An 82-year-old woman is brought to the physician by her daughter because she has not had a bowel movement for 2 weeks and has had loss of appetite for 3 days. There is no history of rectal bleeding or change in stool color or caliber. One year ago, test of the stool for occult blood was negative. Examination shows a large, exophytic, cauliflower-like lesion between the vagina and rectum. Digital rectal examination shows fecal impaction.',
    ask: 'A biopsy specimen of the lesion is most likely to show which of the following?',
    options: [
      {
        t: 'Ependymoma',
        why: 'Ependymoma refers to a tumor of the glial cells, most often in the brain or spinal cord.\nIntracranial ependymomas classically occur in children, whereas spinal ependymomas more classically occur in young to middle-aged adults.\nSymptoms are related to the tumor site and include headache and nausea secondary to increased intracranial pressure, focal neurologic deficits, seizures, and radiculopathies.\nAn ependymoma would not explain this patient\'s constipation nor her large, exophytic vulvar lesion.',
      },
      {
        t: 'Hyperplastic dystrophy',
        why: 'Hyperplastic dystrophy refers to chronic inflammatory changes of the vulva.\nThis can be caused by lichen sclerosus, dermatitis, or chronic irritation.\nPresenting symptoms differ based on the underlying cause of the dystrophy but may include erythema, skin thickening, color changes, pruritic or painful lesions, and dyspareunia.\nA large, cauliflower-like lesion is more likely to be caused by squamous cell carcinoma of the vulva than by hyperplastic dystrophy.',
      },
      {
        t: 'Lichen sclerosus',
        why: 'Lichen sclerosus occurs in patients who are postmenopausal with thinning and fibrosis of the skin of the genital and perianal areas.\nIt presents with pruritic white plaques, occasionally with ulcerations.\nWhile it carries an increased risk for squamous cell carcinoma of the vulva, it is a benign lesion.\nIt would not be expected to present with the large destructive mass seen in this patient.',
      },
      {
        t: 'Signet-ring cells',
        why: 'Signet-ring cells are most commonly shown in the histopathology of gastric and colorectal cancers, although they can rarely be seen in other types of cancer, such as bladder and thyroid.\nGastric cancer classically presents at an advanced stage with anorexia, weight loss, nausea, and abdominal pain.\nWhereas colorectal cancer most frequently causes changes in the stool caliber with occult gastrointestinal bleeding and consequent iron deficiency anemia.\nWhile colorectal cancer can cause a rectal mass, it is unlikely to be a large verrucous lesion such as that seen in this patient.\nAdditionally, this patient recently had a negative screen for fecal occult blood, making colorectal cancer an unlikely diagnosis.',
      },
      {
        t: 'Squamous cell carcinoma',
        why: 'In rare instances, such as that seen in this patient, **squamous cell carcinoma** of the vulva can present as verrucous carcinoma with a large, cauliflower-like growth that can be locally destructive.',
      },
    ],
    answer: 4,
    explain: [
      'This elderly patient is presenting with constipation in the setting of a large, exophytic vulvar mass, raising concern for vulvar carcinoma.',
      'The most frequent underlying histopathology of vulvar carcinoma is **squamous cell carcinoma**, and its incidence is greatest in patients between the ages of 55 and 85 years.',
      'Most commonly, it presents with a vulvar nodule, papule, or plaque that may be otherwise asymptomatic, although the lesion can also be pruritic and friable, leading to ulceration, bleeding, and pain.',
      'In rare instances, such as that seen in this patient, squamous cell carcinoma of the vulva can present as verrucous carcinoma with a large, cauliflower-like growth that can be locally destructive.',
      'In addition to the culprit lesion, a physical examination may disclose inguinal lymphadenopathy.',
      'Risk factors include infection with human papillomavirus, smoking, immunosuppression, chronic inflammation (eg, lichen sclerosus), and a history of cervical cancer.',
      'Diagnosis is made with a biopsy of the lesion.',
      'Further evaluation should include cervical cancer screening, as concurrent cervical carcinoma is common, and abdominopelvic imaging to determine the extent of the disease.',
      'Treatment includes surgical excision in addition to chemoradiation.',
    ],
    takeaway: 'Vulvar carcinoma presents most commonly with a lesion of the labia majora in patients aged 55 to 85 years. In most cases, the underlying histopathology is squamous cell carcinoma. While the lesion is most commonly a papule, nodule, or plaque, squamous cell carcinoma of the vulva can also present with a large, exophytic, cauliflower-like mass that can be locally destructive. Diagnosis is made with a biopsy of the lesion, and treatment may include surgical excision, chemotherapy, and radiation depending on the extent of the disease.',
  },
  {
    id: '13-2-7',
    topic: 'Ethics / Geriatrics',
    stem: 'An 80-year-old woman with hypertension and dementia, Alzheimer type, is brought to the emergency department by paramedics from the nursing care facility where she resides because of a 1-day history of vaginal bleeding. The patient is nonverbal. The staff member who accompanied the patient reports the patient fell 2 nights ago while moving from the shower chair to the bathtub. The bleeding was noted today while a nurse\'s aide changed the patient\'s absorbent pad this morning. Her medications are donepezil, amlodipine, and aspirin. She is 163 cm (5 ft 4 in) tall and weighs 48 kg (105 lb); BMI is 18 kg/m². Vital signs and oxygen saturation are within normal limits. Examination shows ecchymoses over the upper extremities and thighs; the ecchymoses are more severe on the right thigh than the left. Genitourinary examination shows ecchymoses over the labia majora and torn labia minora at the 7 o\'clock position with minimal bleeding. Her hemoglobin concentration is 12 g/dL and platelet count is 150,000/mm³%.',
    ask: 'Which of the following is the most likely explanation for these findings?',
    options: [
      {
        t: 'Elder abuse',
        why: 'Any suspected **elder abuse** should also be reported to local authorities.',
      },
      {
        t: 'Lichen sclerosus',
        why: 'Lichen sclerosus is thinning and fibrosis of the skin of the genital and perianal areas that occurs in postmenopausal patients.\nIt presents with pruritic white plaques, occasionally with ulcerations, and carries an increased risk for squamous cell carcinoma of the vulva.\nThis patient\'s multiple bruises and genital lacerations, rather than ulcerative plaques, are not consistent with lichen sclerosus.',
      },
      {
        t: 'Straddle injury',
        why: 'Straddle injury may cause bruising, edema, and ecchymosis of the inner thighs and perineum.\nWhile straddle injuries may occur during accidental falls, such an injury is unlikely in this patient with advanced dementia and would have to have occurred in a mechanically improbable manner to result in both bilateral bruising and a tear of the labia minora.\nThe clinician should be alert toa history that is not consistent with the patient\'s injuries, particularly when physical examination findings may suggest trauma or when bruising or other injuries are present in atypical locations.',
      },
      {
        t: 'Vaginal cancer',
        why: 'Vaginal cancer can present with raised, pruritic lesions of the vaginal wall or the vulva.\nSquamous cell carcinoma is the most common variety.\nPatients with squamous cell carcinoma would not show ecchymoses of the perineum or thighs or genital lacerations.',
      },
      {
        t: 'von Willebrand disease',
        why: 'von Willebrand disease is a bleeding disorder that is caused by a quantitative or qualitative abnormality of von Willebrand factor, which binds platelets and subendothelial collagen in primary hemostasis.\nImpaired platelet adherence leads to prolonged bleeding time.\nIt can present with epistaxis, gingival bleeding, petechiae, easy bruising, and menorrhagia.\nIt would not present with labial lacerations, which are present in this case.',
      },
    ],
    answer: 0,
    explain: [
      'This patient presents with ecchymoses, vaginal bleeding, and a genital laceration most likely secondary to mechanical trauma from a sexual assault.',
      '**Elder abuse**, neglect, and mistreatment is common.',
      'Skin tears, lacerations, and bruises in unusual locations suggest elder abuse.',
      'Sexual abuse may present with pain in the genital area, vaginal or rectal bleeding, and bruises or lacerations of the vulva or breasts.',
      'Elder abuse can exacerbate cognitive impairment in patients with dementia.',
      'Elderly patients and their caregivers should each be interviewed in cases of suspected abuse or neglect, generally separately.',
      'The clinician should remain nonjudgmental so that the facts of the case can be appropriately collected.',
      'Elderly patients in such cases should be protected with supervision to prevent unauthorized contact from potential perpetrators.',
      'Often, this includes an admission to the hospital with a protective hold.',
      'Physicians are mandated by many states to report abuse of vulnerable adults to protective service agencies.',
      'Any suspected elder abuse should also be reported to local authorities.',
    ],
    takeaway: 'Sexual abuse of elderly patients may present with pain in the genital area, vaginal or rectal bleeding, and lacerations or bruises of the vulva or breasts. Elder abuse, neglect, and mistreatment is common. Physicians are mandated by many states to report abuse of vulnerable adults to protective service agencies.',
  },
  {
    id: '13-2-8',
    topic: 'Cardiology / Vascular Surgery',
    stem: 'A 67-year-old man comes to the physician for a second measurement of his blood pressure. He had a blood pressure of 165/105 mm Hg in his right arm 9 days ago. He takes no medications. He has smoked two packs of cigarettes daily for 35 years. Today, his blood pressure is 160/100 mm Hg in the right arm and 105/65 mm Hg in the left arm. The remainder of the examination shows no abnormalities.',
    ask: 'Which of the following is the most likely cause of these blood pressure findings?',
    options: [
      {
        t: 'Coarctation of the aorta',
        why: 'Coarctation of the aorta refers to a narrowing of the aorta, and most commonly occurs just distal to the origin of the left subclavian artery.\nThis often presents in childhood with hypertension and a systolic murmur.\nBecause the coarctation is typically distal to the blood supply of the upper extremities, it is associated with weak lower extremity pulses and differentially lower blood pressure in the lower extremities compared with the upper extremities.\nThis patient has a blood pressure differential, but it is between the upper extremities, which would not be expected in a patient with coarctation.',
      },
      {
        t: 'Error during auscultation of blood pressure',
        why: 'Error during auscultation of blood pressure may occur because of inaccurate cuff size, improper cuff positioning, or user inexperience.\nIt is unlikely in this patient, as this is his second time in the office with similar blood pressure measurements.',
      },
      {
        t: 'Pheochromocytoma',
        why: 'Pheochromocytoma is a rare catecholamine-secreting tumor that typically presents with episodic headaches, diaphoresis, tachycardia, and severe hypertension.\nMeasurement of urine catecholamine concentration is performed as part of the diagnostic evaluation.\nWhile this patient does have elevated blood pressure, he does not exhibit the other characteristic and episodic findings often seen in patients with a pheochromocytoma.\nMoreover, an excess of catecholamines released in patients with a pheochromocytoma would not cause a blood pressure differential in the extremities as seen in this patient.',
      },
      {
        t: 'Subclavian artery atherosclerosis',
        why: '**Subclavian artery atherosclerosis** (SAA) is the most common cause of subclavian artery stenosis and is one form of peripheral arterial disease.',
      },
      {
        t: 'White-coat hypertension',
        why: 'White-coat hypertension is defined as a patient who has mean blood pressure below the threshold for diagnosis of hypertension when measured at home, but above the threshold for diagnosis of hypertension when taken in the office.\nPatients should take their blood pressure at home and keep a record to compare to blood pressure taken in the office.\nThis patient has a blood pressure differential in his arms, which would not be seen with white-coat hypertension.',
      },
    ],
    answer: 3,
    explain: [
      '**Subclavian artery atherosclerosis** (SAA) is the most common cause of subclavian artery stenosis and is one form of peripheral arterial disease.',
      'Common risk factors include age (typically age 60 years and above), diabetes mellitus, hyperlipidemia, hypertension, and smoking.',
      'Patients classically present with claudication to the affected extremity, pain at rest, and in severe cases, possible discoloration of distal extremities.',
      'One phenomenon, subclavian steal syndrome, presents in a minority of patients with SAA, occurring proximal to the origin of the ipsilateral vertebral artery.',
      'In subclavian steal syndrome, blood flows from the contralateral vertebral artery through the basilar artery, and then in a retrograde fashion down the ipsilateral vertebral artery and through the affected subclavian artery.',
      'Patients with subclavian steal syndrome may present with vertigo, ataxia, nystagmus, and syncope that occur with upper extremity exertion.',
      'Physical examination may show a pulse and blood pressure differential between the right and left upper extremities as well as a temperature differential.',
      'Duplex ultrasonography with color flow imaging or CT angiography is used to diagnose SAA.',
      'Treatment may involve endovascular techniques such as stenting and angioplasty or open techniques such as vascular bypass.',
    ],
    takeaway: 'Subclavian artery atherosclerosis is the most common cause of subclavian artery stenosis. Patients may present with upper extremity claudication, and physical examination may show a pulse and blood pressure differential between the upper extremities as well as a temperature differential. The diagnosis is confirmed with duplex ultrasonography or CT angiography.',
  },
  {
    id: '13-2-9',
    topic: 'Pediatrics / Emergency',
    stem: 'An 18-month-old boy from Afghanistan, who immigrated to the USA with his family 2 days ago, is brought to the emergency department by his mother because of a 6-hour history of fever and difficulty breathing. The mother says he previously was doing well. Medical history is unremarkable, and he has not had contact with anyone known to be ill. He receives no medications, and immunization status is unknown. He is sitting on his mother\'s lap, leaning forward, and drooling. He appears to be in significant respiratory distress. Vital signs are temperature 39.0°C (102.2°F), pulse 120/min, respirations 40/min, and blood pressure 80/50 mm Hg. Pulse oximetry on room air shows an oxygen saturation of 95%. Physical examination discloses stridor heard without auscultation.',
    ask: 'Which of the following is the most appropriate next step in management?',
    options: [
      {
        t: 'Bronchoscopy',
        why: 'Bronchoscopy is the direct visualization of the bronchi with a bronchoscope.\nThe bronchi are not involved in epiglottitis.\nAirway protection is the most important next step.',
      },
      {
        t: 'CT scan of the neck',
        why: 'CT scan of the neck would not offer much more information than a physical examination in the case of acute epiglottitis.\nGiven the patient\'s respiratory distress, a CT scan is not appropriate at this time and would unnecessarily delay intervention.\nThe risk for decompensation increases with time.\nThe most important next step for this patient is securing the airway.',
      },
      {
        t: 'Indirect laryngoscopy',
        why: 'Indirect laryngoscopy would permit potential visualization of the larynx and airway.\nWith the significant threat of airway compromise in this patient, direct laryngoscopy in the operating room for endotracheal intubation is more appropriate.',
      },
      {
        t: 'Lateral x-ray of the neck',
        why: 'Lateral x-ray of the neck may show a swollen epiglottis, which is symptomatic of epiglottitis.\nHowever, this patient is unstable and prompt airway protection is paramount.\nAdditional diagnostic testing would delay intervention.',
      },
      {
        t: 'Transfer of patient to the operating room',
        why: 'In the setting of epiglottitis, endotracheal intubation should take place in the operating room under direct visualization with a laryngoscope if the patient is stable enough to permit transfer out of the emergency department.',
      },
    ],
    answer: 4,
    explain: [
      'Epiglottitis refers to acute infection of the epiglottis.',
      'It was commonly caused by Haemophilus influenzae type b prior to widespread pediatric vaccination.',
      'Epiglottitis presents with fever, acute severe pharyngitis, dysphagia, pooling of oral secretions, drooling, and hoarseness.',
      'On lateral neck x-rays, it appears as a swollen and prominent lobule posterior to the tongue and superior to the trachea.',
      'Patients typically present in a toxic state and can exhibit rapid respiratory decompensation with the development of stridor and airway obstruction.',
      'First-line therapy is to emergently establish a protected airway through endotracheal intubation.',
      'In the setting of epiglottitis, endotracheal intubation should take place in the operating room under direct visualization with a laryngoscope if the patient is stable enough to permit transfer out of the emergency department.',
    ],
    takeaway: 'Epiglottitis is a severe, life-threatening infection and swelling of the epiglottis. A patient with epiglottitis will present with sudden onset of fever, pharyngitis, dysphagia, pooling of oral secretions, drooling, and hoarseness. Treatment involves emergent airway protection via endotracheal intubation in an operating room and administration of antibiotics.',
  },
  {
    id: '13-2-10',
    topic: 'Patient Safety / Pharmacology',
    stem: 'A 57-year-old man with pancreatic cancer is admitted to the hospital because of a 5-day history of moderate epigastric pain that has not responded to oral hydromorphone therapy. On admission, intravenous hydromorphone is begun. The nurse calls to report that 3 hours ago, she mistakenly administered 5 mg of hydromorphone instead of the prescribed 0.5 mg. The patient is sleeping comfortably and is easily aroused. His respirations are 12/min, and blood pressure is 120/78 mm Hg. Pulse oximetry on room air shows an oxygen saturation of 98%. Examination shows no other abnormalities.',
    ask: 'In addition to reporting the incident to the patient safety committee, which of the following is the most appropriate next step in management?',
    options: [
      {
        t: 'Administer naloxone and transfer the patient to the intensive care unit',
        why: 'Administer naloxone and transfer the patient to the intensive care unit and begin oxygen therapy and transfer the patient to a telemetry unit are unnecessary.\nNaloxone is a short-acting opioid antagonist used to reverse opioid overdose.\nPatients are commonly placed on oxygen and transferred to telemetry units in cases of medication overdose.\nHowever, this patient is not showing signs of opioid toxicity.',
      },
      {
        t: 'Apply a fentanyl patch',
        why: 'Apply a fentanyl patch is unnecessary.\nThe patient is resting comfortably and does not show signs that he is in pain.\nAs well, adding an additional opioid may increase the risk for opioid toxicity.',
      },
      {
        t: 'Begin oxygen therapy and transfer the patient to a telemetry unit',
        why: 'Administer naloxone and transfer the patient to the intensive care unit and begin oxygen therapy and transfer the patient to a telemetry unit are unnecessary.\nNaloxone is a short-acting opioid antagonist used to reverse opioid overdose.\nPatients are commonly placed on oxygen and transferred to telemetry units in cases of medication overdose.\nHowever, this patient is not showing signs of opioid toxicity.',
      },
      {
        t: 'Discontinue hydromorphone therapy for 24 hours',
        why: 'Discontinue hydromorphone therapy for 24 hours is unnecessary.\nThis patient is not currently showing signs of opioid toxicity.',
      },
      {
        t: 'No additional management is indicated at this time',
        why: 'No further medical management is necessary.',
      },
    ],
    answer: 4,
    explain: [
      'Hydromorphone is an opioid agonist with a short duration of action of 2 to 3 hours.',
      'If this patient were to experience opioid toxicity, he would have already shown signs.',
      'Opioid toxicity presents with sedation, respiratory depression, bradycardia, and hypotension.',
      'Instead, he is easily aroused and has vital signs within normal limits.',
      'No further medical management is necessary.',
    ],
    takeaway: 'If extra opioid medication is inadvertently administered, physicians should monitor for signs of opioid toxicity, including sedation, respiratory depression, bradycardia, and hypotension. If these do not occur within the duration of action of the medication, no further intervention is needed.',
  },
  {
    id: '13-2-11',
    topic: 'Immunology / Pediatrics',
    stem: 'A 16-month-old boy is brought to the physician by his mother for a follow-up examination. One month ago, he completed a course of antibiotic therapy for an ear infection. His mother reports he has a 2-day history of irritability, decreased appetite, and difficulty sleeping. He has been hospitalized for pneumonia twice during the past 9 months. He appears irritable. His temperature is 38.7°C (101.6°F), pulse is 96/min, respirations are 20/min, and blood pressure is 92/54 mm Hg. Skin examination shows no abnormalities. Examination of the right ear shows an erythematous, bulging tympanic membrane. Laboratory studies show a leukocyte count of 16,400/mm³ (74% segmented neutrophils, 17% lymphocytes, and 9% monocytes).',
    ask: 'Additional serum studies are most likely to show which of the following?',
    options: [
      {
        t: 'Complement C1q inhibitor deficiency',
        why: 'Complement C1q inhibitor deficiency causes hereditary angioedema.\nC1q inhibitor, also called C1 esterase inhibitor, normally inhibits the production of bradykinin, a potent vasodilator.\nDeficiency predisposes to random and recurrent episodes of angioedema of the face, extremities, oropharynx, and gastrointestinal tract due to increased concentrations of bradykinin.\nIt does not predispose to the recurrent infections seen in this patient.',
      },
      {
        t: 'Decreased B-lymphocyte concentration',
        why: '**Decreased B-lymphocyte concentration** is a feature of X-linked agammaglobulinemia, caused by defects in the Bruton tyrosine kinase (BTK) gene.',
      },
      {
        t: 'Increased IgM antibody concentration',
        why: 'Increased IgM antibody concentration and a paucity or absence of immunoglobulins from different classes are the hallmarks of hyper-lgM syndrome.\nThis is caused by an X-linked recessive defect in CD40 ligand on T-helper cells, a ligand that interacts with B lymphocytes to induce class switching of immunoglobulins.\nPatients present with severe pyogenic infections as well as infections with opportunistic organisms.\nB and T lymphocyte population concentrations are normal, unlike in this patient.\nMoreover, this patient\'s infectious history does not match the severity or type seen in hyper-IgM syndrome.',
      },
      {
        t: 'Increased polyclonal IgE concentration',
        why: 'Increased polyclonal IgE concentration defines hyper-IgE syndrome, caused by a defect in the JAK-STAT signaling pathway that leads to impaired Th17 cell differentiation and neutrophil chemotaxis.\nThis patient lacks the eczema, cutaneous cold (noninflamed) abscesses, and eosinophilia associated with this disease.\nAdditionally, recurrent bacterial infections of the ears and respiratory tract are not consistent with hyper-IgE syndrome.',
      },
      {
        t: 'Increased T-lymphocyte concentration',
        why: 'Increased T-lymphocyte concentration is associated with some autoimmune conditions as well as lymphoproliferative conditions such as lymphoma or mononucleosis.\nIt does not specifically predispose to recurrent bacterial infections as seen in this patient.\nMoreover, this patient does not show signs of a lymphoproliferative condition such as lymphocytosis or lymphadenopathy.',
      },
    ],
    answer: 1,
    explain: [
      '**Decreased B-lymphocyte concentration** is a feature of X-linked agammaglobulinemia, caused by defects in the Bruton tyrosine kinase (BTK) gene.',
      'BTK is necessary for all stages of B lymphocyte development and proliferation, and a deficiency of this enzyme results in failed B lymphocyte development.',
      'As B lymphocytes are responsible for secreting immunoglobulins once they differentiate into plasma cells, a defect in B lymphocyte maturation leads to a dearth of plasma cells and low immunoglobulin concentrations of every class, including IgM, IgG, IgE, and IgA.',
      'Patients present with recurrent bacterial infections due to impaired humoral immunity, especially after the first 6 months of life when maternal IgG concentrations wane.',
      'Treatment is with intravenous immunoglobulin (IVIG) concentrates and receipt of all available immunizations other than live vaccines, which are contraindicated in this population.',
      'This patient has evidence of a recurrent bacterial ear infection and should receive antibiotic therapy in addition to IVIG.',
    ],
    takeaway: 'Patients with X-linked agammaglobulinemia have mutations in the Bruton tyrosine kinase (BTK) gene, which encodes a tyrosine kinase essential for all stages of B lymphocyte development and proliferation. They present with recurrent bacterial infections, especially after the first 6 months of life, and low or absent concentrations of all immunoglobulin subclasses. Treatment is with intravenous immunoglobulin concentrates.',
  },
  {
    id: '13-2-12',
    topic: 'Infectious Disease / Gastroenterology',
    stem: 'A 27-year-old man comes to the physician because of a 3-day history of fever and bloody diarrhea; episodes of diarrhea are preceded by abdominal pain. He has had no weight loss or rash. He takes no medications. His temperature is 37.8°C (100°F), pulse is 88/min, and blood pressure is 124/72 mm Hg. Abdominal examination shows diffuse tenderness with no rebound or guarding; bowel sounds are increased. Rectal examination shows no abnormalities; there is no blood or stool in the rectal vault.',
    ask: 'Which of the following is the most likely causal organism?',
    options: [
      {
        t: 'Adenovirus',
        why: 'Adenovirus commonly causes febrile illness in children and infants.\nIn the adult population, adenovirus can present with upper respiratory symptoms, watery diarrhea, and conjunctivitis.\nTransmission occurs through aerosol droplets or from a fecal-oral route.\nOutbreaks may occur in crowded settings such as swimming pools, college dormitories, and among military recruits.\nIn this patient, adenovirus is unlikely to be the causal organism as it is unlikely to cause bloody diarrhea.',
      },
      {
        t: 'Campylobacter jejuni',
        why: '**Campylobacter jejuni** is a gram-negative, non-spore-forming, oxidase positive, comma-shaped bacterium that is among the most common causes of food poisoning both in the United States and globally.',
      },
      {
        t: 'Giardia lamblia',
        why: 'Giardia lamblia is a flagellated, parasitic organism that causes giardiasis.\nIt presents with persistent diarrhea that is foul-smelling and oily, along with abdominal pain, bloating, cramping, and weight loss because of small bowel parasitic overgrowth and resultant malabsorption of fats and carbohydrates.\nIt is commonly acquired by ingestion of contaminated water, typically in rural areas or wilderness.\nIt is unlikely to be the causal organism in this case as G. lamblia does not generally cause bloody diarrhea.\nAdditionally, this patient does not have common risk factors such as recent travel, hiking, camping, or ingestion of unfiltered water.',
      },
      {
        t: 'Norwalk virus',
        why: 'Norwalk virus, also known as norovirus, is a small nonenveloped ribonucleic acid virus.\nIt is a common cause of gastroenteritis worldwide.\nNorovirus is stable in the environment, with transmission occurring through food sources, fecal-oral route, or airborne droplets.\nOutbreaks have occurred in settings such as restaurants, cruise ships, and from contaminated water sources.\nNorwalk virus does not commonly cause bloody diarrhea.',
      },
      {
        t: 'Toxigenic Escherichia coli',
        why: 'Toxigenic Escherichia coli is associated with self-limited watery diarrhea with possible nausea.\nIndividuals are often exposed to this strain of E. coli in resource-poor settings with limited ability to sanitize the water supply.\nEnterohemorrhagic and enteroinvasive strains of E. coli are known to cause bloody diarrhea; however, toxigenic E. coli more often causes watery diarrhea.\nBecause this patient is presenting with bloody diarrhea, C. jejuni is the most likely causal organism.',
      },
    ],
    answer: 1,
    explain: [
      '**Campylobacter jejuni** is a gram-negative, non-spore-forming, oxidase positive, comma-shaped bacterium that is among the most common causes of food poisoning both in the United States and globally.',
      'Infection is transmitted via the fecal-oral route or from contact with infected animals or poorly cooked meats.',
      'Infection with C. jejuni results in gastroenteritis and presents with fever, crampy abdominal pain, and diarrhea, which may be loose or bloody.',
      'Symptoms are typically self-limiting and resolve over a period of approximately 1 week.',
      'Extraintestinal complications of C. jejuni infection include reactive arthritis in patients with HLA-B27 and Guillain-Barré syndrome.',
      'Most patients only need supportive treatment and do not require antibiotics.',
      'Antibiotics may be necessary in patients with severe or protracted symptoms, immunocompromised states, or pregnancy.',
      'C. jejuni is the most likely causal organism in this case due to the presence of bloody diarrhea and fever.',
    ],
    takeaway: 'Campylobacter jejuni is among the most common causes of food poisoning both in the United States and globally. Infection is transmitted via the fecal-oral route or from contact with infected animals or poorly cooked meats. Infection with C. jejuni results in gastroenteritis and presents with fever, abdominal pain, and often bloody diarrhea. Extraintestinal complications of C. jejuni infection include reactive arthritis in patients with HLA-B27 and Guillain-Barré syndrome. Most patients only require supportive care.',
  },
  {
    id: '13-2-13',
    topic: 'Surgery / Trauma',
    stem: 'A 15-year-old boy is brought to the emergency department after football practice because of a 45-minute history of bright red blood in his urine. He has no history of serious illness and receives no medications. His pulse is 115/min, and blood pressure is 119/73 mm Hg; other vital signs are within normal limits. Examination shows no ecchymoses, suprapubic tenderness, or abdominal distention; there is moderate tenderness to palpation of the left flank.',
    ask: 'Which of the following is the most appropriate next step in diagnosis?',
    options: [
      {
        t: 'Measurement of prothrombin time and partial thromboplastin time',
        why: 'Measurement of prothrombin time and partial thromboplastin time is useful for patients with coagulation disorders such as disseminated intravascular coagulation (DIC).\nDIC presents with bleeding, thrombocytopenia, increased prothrombin and partial thromboplastin times, decreased plasma fibrinogen concentration, and increased D-dimer and fibrin split product concentration.\nIt can be caused by trauma, severe sepsis, and occasionally malignancy, among other causes.\nThis patient does not have other signs of bleeding or coagulopathy, making DIC unlikely.',
      },
      {
        t: 'Measurement of serum C3 and C4 concentrations',
        why: 'Measurement of serum C3 and C4 concentrations is useful in the diagnosis of glomerulonephritis.\nPostinfectious glomerulonephritis is a nephritic syndrome presenting with urinary RBCs and RBC casts, which typically occurs 2 to 6 weeks after infection with group A β-hemolytic streptococci.\nResults of laboratory studies show low serum C3 and C4 concentrations, and positive antistreptolysin O and anti-DNase titers.\nA streptozyme test measures antibodies to group A streptococcal antigens such as antistreptolysin O and anti-DNase.\nThis patient has gross hematuria, not microscopic hematuria.\nIn addition, this patient has hematuria in the setting of blunt trauma, making kidney injury more likely.',
      },
      {
        t: 'Streptozyme test',
        why: 'Measurement of serum C3 and C4 concentrations is useful in the diagnosis of glomerulonephritis.\nPostinfectious glomerulonephritis is a nephritic syndrome presenting with urinary RBCs and RBC casts, which typically occurs 2 to 6 weeks after infection with group A β-hemolytic streptococci.\nResults of laboratory studies show low serum C3 and C4 concentrations, and positive antistreptolysin O and anti-DNase titers.\nA streptozyme test measures antibodies to group A streptococcal antigens such as antistreptolysin O and anti-DNase.\nThis patient has gross hematuria, not microscopic hematuria.\nIn addition, this patient has hematuria in the setting of blunt trauma, making kidney injury more likely.',
      },
      {
        t: 'Urine culture',
        why: 'Urine culture would be helpful for a patient with a urinary tract infection, which typically presents with dysuria, urinary frequency, and urinary urgency.\nPatients can have flank pain, nausea, vomiting, and fever if the infection has ascended to the kidneys, causing pyelonephritis.\nThis patient does not have other signs of urinary tract infection, making a urine culture unlikely to be helpful.',
      },
      {
        t: 'Abdominal CT scan',
        why: 'An **abdominal CT scan** is most likely to confirm the diagnosis of kidney laceration, hematoma, or other traumatic kidney injury in this patient.',
      },
    ],
    answer: 4,
    explain: [
      'An **abdominal CT scan** is most likely to confirm the diagnosis of kidney laceration, hematoma, or other traumatic kidney injury in this patient.',
      'Football practice places the patient at risk for blunt abdominal and flank or retroperitoneal trauma.',
      'This patient likely sustained trauma to the flank leading to blunt kidney injury.',
      'Given its retroperitoneal location, isolated kidney injury may not cause abdominal pain, tenderness, or peritonitis on examination.',
      'Kidney injury commonly presents with gross hematuria and is diagnosed with CT scan of the abdomen with intravenous contrast.',
      'Minor injuries such as contusions, small lacerations, or small hematomas may heal without intervention.',
      'Larger injuries, injuries with active extravasation, injuries with devascularization or direct large vessel injury, injuries with intraperitoneal extension, or injuries with urinary obstruction may require surgical or procedural intervention to promote healing or limit morbidity or complications.',
    ],
    takeaway: 'Blunt traumatic kidney injury commonly presents with gross hematuria and is diagnosed with CT scan of the abdomen with intravenous contrast.',
  },
  {
    id: '13-2-14',
    topic: 'Oncology / Hematology',
    stem: 'A 67-year-old man with squamous cell carcinoma of the lung comes to the office for follow-up examination 10 days after receiving his first dose of chemotherapy with carboplatin and etoposide followed by radiation therapy. He had nausea and vomiting for 2 to 3 days following the treatment. He now feels weak but well overall. Vital signs are within normal limits. Examination shows no new abnormalities. Results of laboratory studies are shown:',
    labs: [
      ['Before Treatment After Treatment', '', 0],
      ['Hematocrit (%)', '39 32', 1],
      ['Leukocyte count (/mm³)', '4900 300', 1],
      ['Segmented neutrophils (%)', '50 20', 1],
      ['Eosinophils (%)', '2 0', 1],
      ['Lymphocytes (%)', '45 75', 1],
      ['Monocytes (%)', '3 5', 1],
      ['Platelet count (/mm³)', '178,000 34,000', 1],
    ],
    ask: 'Which of the following is the most appropriate next step in management of this patient\'s pancytopenia?',
    options: [
      {
        t: 'Measurement of serum vitamin B12 (cobalamin) and folate concentrations',
        why: 'Measurement of serum vitamin B42 (cobalamin) and folate concentrations is indicated to determine the cause of megaloblastic anemia.\nVitamin B42 deficiency is also associated with increased methylmalonic acid concentrations and can present with glossitis or neurologic manifestations (eg, subacute combined degeneration).\nVitamin B12 and folate deficiencies are not associated with profound leukopenia or thrombocytopenia.',
      },
      {
        t: 'Administration of ceftazidime',
        why: 'Administration of ceftazidime, a third-generation cephalosporin, can be used to treat infections with aerobic gram-negative pathogens.\nThis patient is afebrile and does not show any signs of infection.',
      },
      {
        t: 'Administration of granulocyte colony-stimulating factor',
        why: 'The risk for spontaneous infection substantially increases when the neutrophil count drops below 500/mmé. Management involves immediate withdrawal of the implicated medication, treatment of any underlying infection, and **administration of granulocyte colony-stimulating factor** (G-CSF), which is associated with quicker recovery and shorter duration of hospitalization.',
      },
      {
        t: 'Transfusion of leukocytes',
        why: 'Transfusion of leukocytes is very rarely used to treat severe, refractory infections in leukopenic patients.\nData on safety and efficacy are limited.\nThis patient does not show any signs of infection, and stimulation of production of his own granulocytes with G-CSF is the most appropriate next step.',
      },
      {
        t: 'Transfusion of packed red blood cells',
        why: 'Transfusion of packed red blood cells is usually indicated when the hemoglobin concentration drops below 7 g/dL, which correlates with a hematocrit of approximately 21%.\nThis patient\'s hematocrit of 32% indicates that his hemoglobin is above the transfusion threshold.',
      },
      {
        t: 'Transfusion of platelets',
        why: 'Transfusion of platelets is indicated in patients with platelets less than 50,000/mm in the setting of major bleeding or surgery, or in stable, nonbleeding patients with platelets less than 10,000/mm³. This patient\'s platelet count of 34,000/mm\' is above the transfusion threshold for nonbleeding patients.',
      },
      {
        t: 'Bone marrow biopsy',
        why: 'Bone marrow biopsy is used in the evaluation of hematologic disorders and malignancies such as multiple myeloma, aplastic anemia, acute myeloid leukemia, and acute lymphoblastic leukemia.\nDevelopment of pancytopenia 10 days after receiving cytotoxic chemotherapy is most likely to be chemotherapy-induced myelosuppression, and treatment of his severe neutropenia is the most appropriate next step.',
      },
    ],
    answer: 2,
    explain: [
      'Myelosuppression is an adverse effect of several cytotoxic chemotherapeutic agents, including topoisomerase inhibitors such as etoposide and irinotecan, as well as doxorubicin, daunorubicin, cyclophosphamide, paclitaxel, and hydroxyurea, among others.',
      'A number of nonchemotherapeutic agents such as trimethoprim-sulfamethoxazole, antithyroid drugs such as methimazole, antipsychotic agents such as clozapine, and some antiarrhythmic medications are also commonly implicated.',
      'Presentation can include a variety of cytopenias, including neutropenia, agranulocytosis, anemia, and thrombocytopenia.',
      'While patients are often asymptomatic, they may present with severe infections and sepsis as a result of neutropenia.',
      'Neutropenia is defined by an absolute neutrophil count (which includes band forms) of less than 1500/mm³. Agranulocytosis indicates neutrophil counts of less than 100/mm³. This patient\'s neutrophil count of roughly 60/mm³ (20% of 300 leukocytes/mm³) is consistent with this diagnosis.',
      'The risk for spontaneous infection substantially increases when the neutrophil count drops below 500/mmé. Management involves immediate withdrawal of the implicated medication, treatment of any underlying infection, and **administration of granulocyte colony-stimulating factor** (G-CSF), which is associated with quicker recovery and shorter duration of hospitalization.',
    ],
    takeaway: 'Myelosuppression is an adverse effect of several cytotoxic chemotherapeutic agents that can put patients at risk for life-threatening infections. Neutropenia is defined by an absolute neutrophil count (which includes band forms) of less than 1500/mm³. Agranulocytosis indicates neutrophil counts of less than 100/mm³, Management involves immediate withdrawal of the implicated medication, treatment of any underlying infection, and administration of granulocyte colony-stimulating factor.',
  },
  {
    id: '13-2-15',
    topic: 'Musculoskeletal / Neurology',
    stem: 'A 47-year-old man comes to the office because of a 6-month history of aching, burning pain in both legs. Initially, he had pain only after he walked for one-half mile, but now the pain occurs after he walks one-half block and resolves only after he rests for at least 1 minute. He says his symptoms interfere with his job as a construction worker on a large work site. He is able to ride an exercise bicycle without pain. He has hypertension, type 2 diabetes mellitus, and hypercholesterolemia. His medications are lisinopril, metformin, and atorvastatin. Two years ago, he underwent orchiectomy and retroperitoneal radiation therapy for testicular cancer. His blood pressure is 130/70 mm Hg; other vital signs are within normal limits. Examination shows absence of the left testis. Ankle brachial indices are 0.9 in both feet. Deep tendon reflexes are moderately decreased at the ankles. Sensation to pinprick is decreased over the feet. The remainder of the examination shows no abnormalities. An MRI of the lumbosacral spine shows narrowing of the spinal canal secondary to congenital stenosis and superimposed degenerative changes.',
    ask: 'Which of the following is the most appropriate next step in management?',
    options: [
      {
        t: 'Epidural administration of dexamethasone',
        why: 'Epidural administration of dexamethasone has not been shown to improve pain and disability outcomes in patients with lumbar spinal stenosis.\nIt is therefore not a commonly used treatment.\nLumbar laminectomy is more likely to relieve this patient\'s symptoms.',
      },
      {
        t: 'Ibuprofen therapy and bed rest',
        why: 'Ibuprofen therapy and bed rest is unlikely to lead to symptom improvement in this patient.\nThough ibuprofen is commonly helpful, bed rest can lead to worsening symptoms.\nPhysical therapy with goals of muscular stabilization and correction of posture is more likely than bed rest to relieve radiculopathy pain from lumbar spinal stenosis.\nFor patients with severe and progressive symptoms, laminectomy may be recommended.',
      },
      {
        t: 'Lumbar laminectomy',
        why: 'Conservative management is more common for stable radiculopathy symptoms.',
      },
      {
        t: 'Somatosensory evoked potentials',
        why: 'Somatosensory evoked potentials refer to electrical signals that result from sensory stimulation.\nSomatosensory evoked potentials are used to localize central nervous system, peripheral nervous system, and neuromuscular junction lesions.\nThis patient\'s problem has been localized already, so somatosensory evoked potentials are not necessary.',
      },
      {
        t: 'Venous Doppler ultrasonography of the lower extremities',
        why: 'Venous doppler ultrasonography of the lower extremities evaluates blood flow in the lower extremity veins.\nIt assesses for deep venous thrombosis.\nDeep venous thrombosis can be associated with lower extremity pain and swelling.\nHowever, symptoms are typically unilateral and unrelated to exercise.',
      },
    ],
    answer: 2,
    explain: [
      'Lumbar spinal stenosis refers to the narrowing of the lumbar spinal canal, which results in compression of the lumbar nerve roots or spinal cord.',
      'Patients may present with symptoms of radiculopathy, including back pain that radiates to the buttocks and legs, leg numbness, paresthesia, and/or weakness.',
      'Hip extension increases pressure on the nerve roots, while flexion of the hips (eg, when riding a mechanical bicycle) relieves pressure.',
      'Consequently, patients may demonstrate neurogenic claudication, in which extension of the hips (eg, standing or walking downhill) leads to symptoms.',
      'The most common cause of lumbar spinal stenosis is degenerative joint disease and osteophytosis, which often occurs with advanced age or occupations involving manual labor, as in this patient.',
      'The diagnosis is confirmed by MRI.',
      'Treatment involves nonsteroidal anti-inflammatory drugs, physical therapy, and surgery.',
      'In patients with severe and progressive symptoms and clear stenosis on imaging as the cause of lumbar radiculopathy, laminectomy, or removal of the vertebral laminae to decrease pressure on nerve roots, is an appropriate next step in management.',
      'Conservative management is more common for stable radiculopathy symptoms.',
    ],
    takeaway: 'Lower extremity pain that is exacerbated by extension of the hip and spinal column and relieved by flexion is suggestive of neurogenic claudication resulting from spinal stenosis. Treatment involves nonsteroidal anti-inflammatory drugs, physical therapy, and potentially lumbar laminectomy if symptoms are severe and/or progressive. Conservative management is more common for stable radiculopathy symptoms.',
  },
  {
    id: '13-2-16',
    topic: 'Obstetrics / Preventive Medicine',
    stem: 'A 23-year-old woman with epilepsy comes to the clinic because she and her husband would like to conceive during the next year. She began having generalized tonic-clonic seizures and absence seizures at the age of 11 years and has been taking valproic acid and ethosuximide twice daily since the age of 14 years. Her most recent seizure was 2 years ago; at that time, her dosage of valproic acid was increased. Her symptoms have been well controlled since then. She has no other history of serious illness and takes no other medications. She and her husband use condoms consistently. Examination shows no abnormalities.',
    ask: 'Without prophylaxis, which of the following anticonvulsant-mediated adverse effects is most likely to develop?',
    options: [
      {
        t: 'Fetal cleft lip and palate',
        why: 'Fetal cleft lip and palate refers to a malformation of the lip and palate, such that the two lateral edges do not meet in the middle.\nIt is a common birth defect that impairs a newborn\'s ability to feed appropriately.\nFetal cleft lip and palate can occur as a result of maternal exposure to a number of teratogens, including antiepileptic medications.\nPhenytoin, topiramate, and valproic acid are associated with its development.\nHowever, especially without additional folic acid supplementation, valproic acid is more associated with neural tube defects than with cleft lip and palate.',
      },
      {
        t: 'Fetal cognitive development delay',
        why: 'Fetal cognitive development delay can occur with a variety of maternal exposures, including substance use (eg, alcohol use disorder), medications (eg, antiepileptic medications), and infections, as well as with multiple genetic conditions.\nWhile it can occur with maternal exposure to valproic acid, it is less likely to occur than neural tube defects, especially in the absence of folic acid supplementation.',
      },
      {
        t: 'Fetal neural tube defect',
        why: 'However, to prevent **fetal neural tube defect**s, she would require more folic acid supplementation than would be prescribed for a pregnant patient not using medications that affect folic acid metabolism.',
      },
      {
        t: 'Maternal polycystic ovarian syndrome',
        why: 'Maternal polycystic ovarian syndrome is typically idiopathic and does not develop in response to a medication exposure.\nPolycystic ovary syndrome (PCOS) presents with chronic anovulation, signs of androgen excess, obesity, insulin resistance, and polycystic ovaries shown on ultrasonography.\nLaboratory studies will show increased concentrations of luteinizing hormone and testosterone.\nThis patient has no signs or symptoms to suggest PCOS.',
      },
      {
        t: 'Maternal Stevens-Johnson syndrome',
        why: 'Maternal Stevens-Johnson syndrome is a severe desquamating and necrosing skin reaction to certain maternal exposures, such as medications and infections.\nCommonly cited medications in the antiepileptic drug class include phenytoin, carbamazepine, and lamotrigine.\nWhile any medication can cause Stevens-Johnson syndrome, it is less commonly associated with valproic acid or ethosuximide.',
      },
    ],
    answer: 2,
    explain: [
      'Maternal valproic acid use, especially without the use of folic acid supplementation, is associated with **fetal neural tube defect**s.',
      'Prepregnancy visits allow a healthcare provider to optimize a patient\'s chances to have a successful pregnancy and healthy child.',
      'The purposes of these visits should be to identify risks to the mother or fetus and to intervene as possible to reduce these risks.',
      'Typical assessments include evaluating medical conditions (eg, epilepsy, obesity, diabetes, hypertension), exposure to teratogens (eg, medications), social behaviors (eg, substance use), genetic conditions or family history, and immunization records.',
      'Laboratory studies commonly include rubella and varicella serology to ensure immunity, as well as sexually transmitted infection screening in patients at high risk (eg, multiple sexual partners, no barrier protection).',
      'Finally, interventions include folic acid supplementation, medication changes as needed, abstinence from substance use, optimization of medical conditions, and required vaccinations.',
      'Folic acid supplementation in pregnancy is critical, as a deficiency can cause fetal neural tube defects such as spina bifida.',
      'This risk is increased by medications that affect folic acid metabolism, such as valproic acid.',
      'Because this patient\'s seizures are well controlled with her current regimen, it is reasonable for her to consider continuing the medication.',
      'However, to prevent fetal neural tube defects, she would require more folic acid supplementation than would be prescribed for a pregnant patient not using medications that affect folic acid metabolism.',
    ],
    takeaway: 'Prepregnancy visits allow a patient to optimize the chances of having a successful pregnancy with a healthy child. Three important aspects of these visits include assessing current medical conditions, minimizing teratogenic medications, and prescribing folic acid to prevent the development of fetal neural tube defects. Valproic acid, an antiepileptic medication, interacts with folate metabolism and causes an increased risk for folate deficiency and consequent neural tube defects. To prevent fetal neural tube defects, patients taking medications that affect folic acid metabolism require more folic acid supplementation than would be prescribed for a pregnant patient not using these medications.',
  },
  {
    id: '13-2-17',
    topic: 'Endocrinology',
    stem: 'A 25-year-old woman comes to the physician because of a 3-day history of low-grade fever, sore throat, generalized muscle aches, and fatigue. She also has had moderate neck pain radiating to her jaw and ears during this period. She has no history of serious illness and takes no medications. She is alert and in no distress. Her temperature is 38.2°C (100.8°F), pulse is 110/min, respirations are 16/min, and blood pressure is 120/80 mm Hg. The thyroid gland is diffusely tender and slightly enlarged. Examination of the head, ears, eyes, nose, and oropharynx shows no abnormalities. Serum studies show a thyroid-stimulating hormone concentration of 0.5 wU/mL and a thyroxine (T,) concentration of 16 g/dL. A \'3\'l thyroid scan shows decreased uptake.',
    ask: 'Which of the following is the most appropriate next step in management?',
    options: [
      {
        t: 'Ibuprofen therapy',
        why: 'Subacute (de Quervain) thyroiditis should be suspected in patients with an enlarged, tender thyroid, history of recent viral illness, and/or increased thyroxine concentrations with decreased thyroid-stimulating hormone concentrations, as is seen in this patient.',
      },
      {
        t: 'Methimazole therapy',
        why: 'Methimazole therapy and propylthiouracil therapy are thioamide medications used to control hyperthyroidism.\nThe mechanisms of these medications inhibit thyroid peroxidase, thus decreasing the iodination of tyrosine as well as the coupling of iodotyrosyl and iodothyronyl.\nThese therapies are not generally utilized in the treatment of subacute (de Quervain) thyroiditis.',
      },
      {
        t: 'Propylthiouracil therapy',
        why: 'Methimazole therapy and propylthiouracil therapy are thioamide medications used to control hyperthyroidism.\nThe mechanisms of these medications inhibit thyroid peroxidase, thus decreasing the iodination of tyrosine as well as the coupling of iodotyrosyl and iodothyronyl.\nThese therapies are not generally utilized in the treatment of subacute (de Quervain) thyroiditis.',
      },
      {
        t: 'Radioiodine therapy',
        why: 'Radioiodine therapy and thyroidectomy are permanent solutions for patients with hyperthyroidism and typically those patients with hyperthyroidism of malignant origins or Graves disease.\nRadioiodine therapy involves the uptake of radioactive iodine into the thyroid gland, thus destroying it and its function.\nThyroidectomy is the complete surgical removal of the thyroid gland itself.\nIn a transient condition like subacute (de Quervain) thyroiditis, these management steps would be premature.\nHypothyroidism is also a more common long-term consequence of thyroiditis, not hyperthyroidism.',
      },
      {
        t: 'Thyroxine replacement therapy',
        why: 'Thyroxine replacement therapy is used in patients with hypothyroidism.\nWhile this patient may develop chronic hypothyroidism, subacute (de Quervain) thyroiditis requires reevaluation weeks to months after onset to determine the need for this kind of long-term therapy.\nThis patient has an increased concentration of thyroxine, so additional supplementation would not be appropriate.',
      },
      {
        t: 'Thyroidectomy',
        why: 'Radioiodine therapy and thyroidectomy are permanent solutions for patients with hyperthyroidism and typically those patients with hyperthyroidism of malignant origins or Graves disease.\nRadioiodine therapy involves the uptake of radioactive iodine into the thyroid gland, thus destroying it and its function.\nThyroidectomy is the complete surgical removal of the thyroid gland itself.\nIn a transient condition like subacute (de Quervain) thyroiditis, these management steps would be premature.\nHypothyroidism is also a more common long-term consequence of thyroiditis, not hyperthyroidism.',
      },
    ],
    answer: 0,
    explain: [
      'Subacute (de Quervain) thyroiditis, also known as subacute granulomatous thyroiditis, is a rare form of thyroiditis characterized by inflammation of the thyroid gland and the presence of granulomas.',
      'Treatment typically includes nonsteroidal anti-inflammatory drugs, such as ibuprofen, and corticosteroids to reduce inflammation and pain.',
      'This condition is typically preceded by a viral infection, such as an upper respiratory infection, and is more common in women.',
      'Symptoms usually include pain and tenderness in the thyroid area, fever, fatigue, and a swollen thyroid gland, along with symptoms of hyperthyroidism (eg, anxiety, tremors, weight loss, diarrhea, menstrual irregularities, hot flashes, tachycardia, hypertension, and sweating).',
      'Subacute (de Quervain) thyroiditis is usually self-limiting, and the thyroid gland typically returns to normal function within a few weeks or months.',
      'However, in some cases, the patient may experience temporary or permanent hypothyroidism following the initial period of inflammation and generally transient hyperthyroid symptoms.',
      'Subacute (de Quervain) thyroiditis should be suspected in patients with an enlarged, tender thyroid, history of recent viral illness, and/or increased thyroxine concentrations with decreased thyroid-stimulating hormone concentrations, as is seen in this patient.',
    ],
    takeaway: 'Subacute (de Quervain) thyroiditis, also known as subacute granulomatous thyroiditis, is a rare form of thyroiditis that is characterized by inflammation of the thyroid gland and the presence of granulomas. This condition is often preceded by viral illness. Physical examination will disclose an enlarged, tender thyroid. Laboratory testing will show decreased thyroid-stimulating hormone and increased thyroxine concentrations. The appropriate treatment includes nonsteroidal anti-inflammatory drugs, such as ibuprofen, and glucocorticoids. Patients should be monitored for the development of hypothyroidism in the period following illness.',
  },
  {
    id: '13-2-18',
    topic: 'Pediatrics / Infectious Disease',
    stem: 'Apreviously healthy 4-month-old girl is brought to the emergency department because of a 2-day history of fever. She has been feeding poorly and has vomited four times during the past 24 hours. She has not had diarrhea. Immunizations were up-to-date at the age of 2 months. On arrival, she appears somnolent and is irritable. She is at the 50th percentile for length and head circumference and the 25th percentile for weight. Her temperature is 39.6°C (103.3°F), pulse is 180/min, and respirations are 42/min. Examination shows a full anterior fontanel. The remainder of the examination shows no abnormalities. A lumbar puncture is performed. A Gram stain of the cerebrospinal fluid is shown.',
    image: {
      src: '/nbme/13/s2q18.jpg',
      alt: 'Gram stain of the cerebrospinal fluid',
    },
    ask: 'Which of the following is the most likely causal organism?',
    options: [
      {
        t: 'Escherichia coli',
        why: 'Escherichia coli, Listeria monocytogenes, and Streptococcus agalactiae (group B) are common causes of neonatal meningitis.\nThey are less common causes of meningitis outside of the neonatal period.\nEscherichia coli is a gram-negative (red-colored on gram staining) bacillus.\nListeria monocytogenes is a gram-positive bacillus.\nStreptococcus agalactiae (group B), which colonizes the vaginal tract and is thus transmissible during delivery, is a gram-positive coccus.',
      },
      {
        t: 'Haemophilus influenzae type',
        why: 'Haemophilus influenzae type b is a facultatively anaerobic bacterium that used to be one of the most common causes of epiglottitis prior to widespread immunization protocols.\nIt can also result in a variety of infections in nonimmunized infants and children, such as pneumonia and meningitis.\nIt is a gram-negative coccobacillus bacterium, not gram-positive as on the CSF sample of this patient.',
      },
      {
        t: 'Listeria monocytogenes',
        why: 'Escherichia coli, Listeria monocytogenes, and Streptococcus agalactiae (group B) are common causes of neonatal meningitis.\nThey are less common causes of meningitis outside of the neonatal period.\nEscherichia coli is a gram-negative (red-colored on gram staining) bacillus.\nListeria monocytogenes is a gram-positive bacillus.\nStreptococcus agalactiae (group B), which colonizes the vaginal tract and is thus transmissible during delivery, is a gram-positive coccus.',
      },
      {
        t: 'Neisseria meningitidis',
        why: 'Neisseria meningitidis is common pathogen causing meningitis in children outside of the newborn period.\nIt is especially common in teenage and adult patients living in communal settings.\nHowever, it is a gram-negative diplococcus.',
      },
      {
        t: 'Streptococcus agalactiae (group',
        why: 'Escherichia coli, Listeria monocytogenes, and Streptococcus agalactiae (group B) are common causes of neonatal meningitis.\nThey are less common causes of meningitis outside of the neonatal period.\nEscherichia coli is a gram-negative (red-colored on gram staining) bacillus.\nListeria monocytogenes is a gram-positive bacillus.\nStreptococcus agalactiae (group B), which colonizes the vaginal tract and is thus transmissible during delivery, is a gram-positive coccus.',
      },
      {
        t: 'Streptococcus pneumoniae',
        why: '**Streptococcus pneumoniae** is the most common bacterial pathogen beyond the newborn period.',
      },
    ],
    answer: 5,
    explain: [
      'Bacterial meningitis presents with fever, headache, nuchal rigidity, and altered mental status, typically following a prodrome of upper respiratory tract infection symptoms.',
      'In infants, nuchal rigidity is less common.',
      'Physical examination may show a present Kernig or Brudzinski sign, indicative of meningeal irritation, and can also show focal neurologic symptoms or signs of increased intracranial pressure, which includes a bulging anterior fontanelle in infants.',
      'Petechiae may be present.',
      'Laboratory studies will show leukocytosis, and coagulation studies can show signs of disseminated intravascular coagulopathy with thrombocytopenia, decreased fibrinogen, and increased D-dimer, depending on the specific pathogen.',
      'Cerebrospinal fluid (CSF) evaluation is the most appropriate initial diagnostic step and will show an increased opening pressure, increased white blood cell count with prominent neutrophils, increased protein concentration, and decreased glucose concentration.',
      'Culture of the CSF is used to diagnose the specific bacterial cause and to distinguish between viral and fungal meningitides or alternative diagnoses.',
      '**Streptococcus pneumoniae** is the most common bacterial pathogen beyond the newborn period.',
      'It appears on CSF culture as an extracellular, gram-positive (purple on gram staining), lancet-shaped coccus.',
      'Treatment involves immediate antibiotic therapy (eg, vancomycin and a third-generation cephalosporin) and glucocorticoids.',
    ],
    takeaway: 'Streptococcus pneumoniae, a gram-positive diplococcus, is the most common causative pathogen of bacterial meningitis outside of the newborn period. Bacterial meningitis presents with fever, altered mental status, headache, meningeal signs such as neck stiffness (though less common in infants), and signs of increased intracranial pressure (eg, bulging anterior fontanelle). Treatment involves immediate antibiotic therapy (eg, vancomycin and a third-generation cephalosporin) and glucocorticoids.',
  },
  {
    id: '13-2-19',
    topic: 'Pulmonology',
    stem: 'A 63-year-old man who has chronic obstructive pulmonary disease (COPD) returns to the office for a follow-up visit. His COPD has progressed during the past 3 years. He smoked cigarettes for 48 years but quit 1 year ago; he continues to have chronic cough, dyspnea on exertion, and episodes of wheezing. He says he often sleeps in his recliner so that his snoring and coughing will not bother his wife. Current medications include inhaled albuterol, budesonide, and ipratropium for the past 2 months. He received a pneumococcal polysaccharide vaccine, 23-valent, 2 years ago. He is a retired postal worker and is frustrated because he is no longer able to walk from the car to the poker room at the local community center to play cards with his friends. Today, pulse is 90/min and regular, and blood pressure is 130/78 mm Hg. He appears large and has a barrel-shaped chest. Breath sounds are decreased, and scattered wheezes are heard. No gallops or murmurs are heard on cardiac examination. Leukocyte count is 12,000/mm and hemoglobin concentration is 14 g/dL. After the patient receives nebulized albuterol, pulse oximetry on room air shows an oxygen saturation of 86%.',
    ask: 'Which of the following is the most important factor in this patient\'s history and physical examination in determining his prognosis?',
    options: [
      {
        t: 'Barrel chest',
        why: 'Barrel chest, decreased breath sounds, failure of inhaled corticosteroid therapy, and snoring offer insight into the presence, severity, or chronicity of a patient\'s COPD, but have little prognostic value.\nFailure of inhaled corticosteroid therapy can be viewed as a prognosticator for poor outcome.\nHowever, the patient\'s progressive dyspnea on exertion despite inhaled β-adrenergic agonists and antimuscarinics provides more insight into the future progression of this patient\'s disease.\nSnoring is not necessarily a primary feature of COPD.\nIt may exist as benign snoring or the result of an upper airway obstruction (eg, obstructive sleep apnea), both of which can exist independent of the presence of COPD.',
      },
      {
        t: 'Decreased breath sounds',
        why: 'Barrel chest, decreased breath sounds, failure of inhaled corticosteroid therapy, and snoring offer insight into the presence, severity, or chronicity of a patient\'s COPD, but have little prognostic value.\nFailure of inhaled corticosteroid therapy can be viewed as a prognosticator for poor outcome.\nHowever, the patient\'s progressive dyspnea on exertion despite inhaled β-adrenergic agonists and antimuscarinics provides more insight into the future progression of this patient\'s disease.\nSnoring is not necessarily a primary feature of COPD.\nIt may exist as benign snoring or the result of an upper airway obstruction (eg, obstructive sleep apnea), both of which can exist independent of the presence of COPD.',
      },
      {
        t: 'Failure of inhaled corticosteroid therapy',
        why: 'Barrel chest, decreased breath sounds, failure of inhaled corticosteroid therapy, and snoring offer insight into the presence, severity, or chronicity of a patient\'s COPD, but have little prognostic value.\nFailure of inhaled corticosteroid therapy can be viewed as a prognosticator for poor outcome.\nHowever, the patient\'s progressive dyspnea on exertion despite inhaled β-adrenergic agonists and antimuscarinics provides more insight into the future progression of this patient\'s disease.\nSnoring is not necessarily a primary feature of COPD.\nIt may exist as benign snoring or the result of an upper airway obstruction (eg, obstructive sleep apnea), both of which can exist independent of the presence of COPD.',
      },
      {
        t: 'Progressive dyspnea on exertion',
        why: 'In this case, the patient\'s symptomatic shortness of breath on exertion is an indicator of progressive organ failure and failure of the organ to respond to an appropriate physiologic demand.',
      },
      {
        t: 'Snoring',
        why: 'Barrel chest, decreased breath sounds, failure of inhaled corticosteroid therapy, and snoring offer insight into the presence, severity, or chronicity of a patient\'s COPD, but have little prognostic value.\nFailure of inhaled corticosteroid therapy can be viewed as a prognosticator for poor outcome.\nHowever, the patient\'s progressive dyspnea on exertion despite inhaled β-adrenergic agonists and antimuscarinics provides more insight into the future progression of this patient\'s disease.\nSnoring is not necessarily a primary feature of COPD.\nIt may exist as benign snoring or the result of an upper airway obstruction (eg, obstructive sleep apnea), both of which can exist independent of the presence of COPD.',
      },
    ],
    answer: 3,
    explain: [
      'Chronic obstructive pulmonary disease (COPD) is a disease characterized by decreased lung function from a combination of chronic bronchitis and/or emphysema, resulting in airflow obstruction on expiration.',
      'Breath sounds are decreased because of reduced airflow and a prolonged expiratory phase as the pathologically narrowed airways are further compressed by positive intrathoracic pressure during expiration.',
      'Heart sounds may be distant secondary to emphysematous lung changes (eg, sound is transmitted poorly through air relative to normal lung tissue).',
      'Pulmonary abnormalities can be evaluated by pulmonary function testing, which includes spirometry, full-body plethysmography, single-breath diffusing capacity, arterial blood gas analysis, and pulse oximetry.',
      'Spirometry is the most useful in diagnosing obstructive lung disease, which is defined by a decrease in the ratio of the volume of air forcefully expelled in the first second of expiration to the total volume of air expelled during the expiratory phase (FEV1/FVC).',
      'The severity of obstruction is graded by the amount of FEV1 reduction compared to predicted values.',
      'Treatment is focused on smoking cessation and supplemental oxygen to decrease mortality.',
      'Symptoms are managed with inhaled short-acting β-adrenergic agonists, long-acting β-adrenergic agonists, muscarinic antagonists (eg, ipratropium), and glucocorticoids.',
      'This patient\'s continued worsening dyspnea on exertion despite appropriate medical therapies is the most important factor for determining his prognosis.',
      'Prognosis in COPD depends on the functional ability of the lung to serve its purpose as an organ (ie, gas exchange) in times of rest or activity.',
      'In this case, the patient\'s symptomatic shortness of breath on exertion is an indicator of progressive organ failure and failure of the organ to respond to an appropriate physiologic demand.',
    ],
    takeaway: 'Chronic obstructive pulmonary disease is a lung disease characterized by airflow obstruction. Chronic symptoms are improved with the use of inhaled long-acting β-adrenergic agonists, muscarinic antagonists, and glucocorticoids. Progressive dyspnea on exertion despite adequate medical therapy indicates a poor prognosis.',
  },
  {
    id: '13-2-20',
    topic: 'Musculoskeletal / Endocrinology',
    stem: 'A 52-year-old woman with type 2 diabetes mellitus is admitted to the hospital because of a 3-week history of persistent pain, edema, and erythema of the left foot. She has not sustained trauma to the foot. She has no history of foot ulcers or wounds. Her medications are insulin and aspirin. Vital signs are within normal limits. Examination of the left foot shows diffuse edema, erythema, and warmth; there is no tenderness to palpation. The dorsalis pedis and posterior tibial pulses are 2+ bilaterally. Sensation to touch and pinprick is decreased in a stocking distribution bilaterally. The remainder of the examination shows no abnormalities. Laboratory studies show:',
    labs: [
      ['Hematocrit', '38%', 0],
      ['Leukocyte count', '10,500/mm³ with a normal differential', 0],
      ['Erythrocyte sedimentation rate', '40 mm/h', 0],
      ['Serum uric acid', '8 mg/dL', 0],
    ],
    stem2: 'Antibiotic therapy is begun. Three days later, examination findings are unchanged. A repeat leukocyte count is within the reference range. Blood cultures obtained before administration of antibiotic therapy show no growth. An x-ray of the left foot is shown.',
    image: {
      src: '/nbme/13/s2q20.jpg',
      alt: 'X-ray of the left foot',
    },
    ask: 'Which of the following is the most likely diagnosis?',
    options: [
      {
        t: 'Advanced osteoarthritis and collapse',
        why: 'Advanced osteoarthritis and collapse and joint destruction secondary to advanced gouty arthropathy are unlikely causes of this patient\'s symptoms.\nRadiologic findings are inconsistent with these diagnoses given the 3-week history of symptoms, lack of history of trauma or arthropathy, and lack of tenderness to palpation on examination.\nOsteoarthritis presents with progressive joint pain and stiffness that worsens with increased use.\nThe knee is the most commonly affected joint followed by the hip, hand, and spine.\nRisk factors for osteoarthritis include age, obesity, trauma, genetics, and high-impact activities.\nGouty arthropathy is a progressive disease that presents with erythema, warmth, and tenderness to palpation as a result of uric acid crystal deposition within a joint.\nThough slightly elevated, this patient\'s uric acid concentration is within reference ranges.\nGout most commonly affects the great toe, knees, and ankles.',
      },
      {
        t: 'Deep compartment abscess',
        why: 'Deep compartment abscess, osteomyelitis, and septic arthritis are appropriate differential considerations for a patient with diabetes and signs including foot pain, erythema, and swelling.\nWith these pathologies, the patient would generally be febrile, have leukocytosis, and possibly develop sepsis depending on the severity and duration of infection.\nThese signs are not present in this patient, nor did this patient improve with 3 days of antibiotic therapy.',
      },
      {
        t: 'Joint destruction secondary to advanced gouty arthropathy',
        why: 'Advanced osteoarthritis and collapse and joint destruction secondary to advanced gouty arthropathy are unlikely causes of this patient\'s symptoms.\nRadiologic findings are inconsistent with these diagnoses given the 3-week history of symptoms, lack of history of trauma or arthropathy, and lack of tenderness to palpation on examination.\nOsteoarthritis presents with progressive joint pain and stiffness that worsens with increased use.\nThe knee is the most commonly affected joint followed by the hip, hand, and spine.\nRisk factors for osteoarthritis include age, obesity, trauma, genetics, and high-impact activities.\nGouty arthropathy is a progressive disease that presents with erythema, warmth, and tenderness to palpation as a result of uric acid crystal deposition within a joint.\nThough slightly elevated, this patient\'s uric acid concentration is within reference ranges.\nGout most commonly affects the great toe, knees, and ankles.',
      },
      {
        t: 'Neuropathic arthropathy (Charcot joint)',
        why: 'Given this patient\'s history of insulin use, stocking-like sensory loss, and lack of evidence of infection, neuropathic arthropathy is the most likely diagnosis.',
      },
      {
        t: 'Osteomyelitis',
        why: 'Deep compartment abscess, osteomyelitis, and septic arthritis are appropriate differential considerations for a patient with diabetes and signs including foot pain, erythema, and swelling.\nWith these pathologies, the patient would generally be febrile, have leukocytosis, and possibly develop sepsis depending on the severity and duration of infection.\nThese signs are not present in this patient, nor did this patient improve with 3 days of antibiotic therapy.',
      },
      {
        t: 'Septic arthritis',
        why: 'Deep compartment abscess, osteomyelitis, and septic arthritis are appropriate differential considerations for a patient with diabetes and signs including foot pain, erythema, and swelling.\nWith these pathologies, the patient would generally be febrile, have leukocytosis, and possibly develop sepsis depending on the severity and duration of infection.\nThese signs are not present in this patient, nor did this patient improve with 3 days of antibiotic therapy.',
      },
    ],
    answer: 3,
    explain: [
      'Neuropathic arthropathy, also known as Charcot joint, is a progressive degenerative condition that affects the bones, joints, and soft tissues of the foot and ankle.',
      'It is caused by damage to the nerves in the feet, leading to decreased sensation and loss of protective reflexes This results in increased weight bearing and trauma to the affected area.',
      'Over time, joint deformities, fractures, and dislocations can occur.',
      'Risk factors for neuropathic arthropathy include diabetes, peripheral neuropathy, and neurologic conditions that affect sensation in the feet.',
      'It is more common in individuals with a history of trauma or operation of the foot and ankle.',
      'Treatment for neuropathic arthropathy typically involves offloading weight from the affected area through use of a cast or a removable boot.',
      'Physical therapy and orthotic devices may be used to support the affected area and prevent further damage.',
      'In severe cases, operative repair may be required to correct joint deformities and stabilize the affected area.',
      'Complications of neuropathic arthropathy can include chronic pain, joint deformities, and an increased risk of foot and ankle infections.',
      'Amputation may be required in severe cases.',
      'Given this patient\'s history of insulin use, stocking-like sensory loss, and lack of evidence of infection, neuropathic arthropathy is the most likely diagnosis.',
    ],
    takeaway: 'Neuropathic arthropathy, also known as Charcot joint, is a degenerative condition that affects the bones and joints in the foot and ankle, commonly in patients with diabetes. This condition can lead to pain, swelling, and eventual collapse of joints resulting in deformity and chronic pain. Complications of neuropathic arthropathy can include chronic pain, joint deformities, and an increased risk of foot and ankle infections.',
  },
  {
    id: '13-2-21',
    topic: 'Hematology / Oncology',
    stem: 'A 67-year-old woman comes to the physician because of a 5-day history of progressive shortness of breath with walking and climbing stairs. She has had fatigue for the past 2 weeks. She has not had any other symptoms. She has chronic obstructive pulmonary disease. Current medications include inhaled albuterol and ipratropium and oral prednisone. She smoked two packs of cigarettes daily for 40 years but stopped 5 years ago. Her pulse is 100/min, respirations are 24/min, and blood pressure is 110/70 mm Hg. Pulse oximetry on room air shows an oxygen saturation of 93%. Examination shows pale conjunctivae. Breath sounds are decreased bilaterally. Heart sounds are distant. The spleen tip is palpated 5 cm below the left costal margin. The remainder of the examination shows no abnormalities. Laboratory studies show:',
    labs: [
      ['Hemoglobin', '7.2 g/dL', 0],
      ['Hematocrit', '28%', 0],
      ['Leukocyte count', '104,000/mm³', 0],
      ['Segmented neutrophils', '69%', 0],
      ['Lymphocytes', '15%', 0],
      ['Metamyelocytes', '12%', 0],
      ['Myelocytes', '3%', 0],
      ['Blasts', '1%', 0],
      ['Platelet count', '93,000/mm³', 0],
    ],
    ask: 'Which of the following is the most likely explanation for these findings?',
    options: [
      {
        t: 'Acute myelogenous leukemia',
        why: 'Acute myelogenous leukemia, a malignancy of cells of the myeloid lineage, presents with malaise, fever, diffuse lymphadenopathy, and weight loss with thrombocytopenia, anemia, and leukocytosis.\nPeripheral blood smear shows peripheral myeloblasts, occasionally with Auer rods.\nThese blasts can lead to leukostasis and end-organ damage, manifesting as pulmonary or neurologic complications.\nThis patient\'s dyspnea is more likely secondary to anemia, and her mild, subacute presentation is more consistent with CML.',
      },
      {
        t: 'Chronic lymphocytic leukemia',
        why: 'Chronic lymphocytic leukemia is a malignancy of mature, differentiated B lymphocytes.\nPatients are often asymptomatic, though diffuse, nontender lymphadenopathy is common.\nLaboratory studies show lymphocytosis, which is not seen in this patient.\nPeripheral blood smear shows lymphocytes with large blue nuclei and scant cytoplasm, many of which may appear ruptured (known as smudge cells).\nTreatment with ibrutinib is initiated if patients have profound cytopenia or disabling symptoms such as malaise and bulky lymphadenopathy.',
      },
      {
        t: 'Chronic myelogenous leukemia',
        why: 'This patient most likely has **chronic myelogenous leukemia** (CML), which commonly presents as an incidental laboratory finding in asymptomatic patients.',
      },
      {
        t: 'Leukemoid reaction',
        why: 'Leukemoid reaction is a response to stress or infection that results in a significant rise in peripheral circulating leukocytes; however, the leukocytosis is generally not as severe as that found in CML.\nThese leukocytes are mature, functional, polyclonal, and show increased leukocyte alkaline phosphatase activity.\nIt improves with treatment of the cause.\nThis patient lacks a history of a stressor, and her profound leukocytosis is more consistent with CML.',
      },
      {
        t: 'Non-Hodgkin lymphoma',
        why: 'Non-Hodgkin lymphoma is a solid lymphoid tissue neoplasm.\nPatients typically present with B symptoms of fever, weight loss, or night sweats, as well as painless lymphadenopathy.\nThis patient is relatively asymptomatic.\nWhile non-Hodgkin lymphoma can progress into a leukemic phase, this would be characterized by lymphocytosis, not granulocytosis, as seen in this patient.',
      },
      {
        t: 'Prednisone-induced leukocytosis',
        why: 'Prednisone-induced leukocytosis is caused by increased release of neutrophils from bone marrow, demargination from vessel walls, and reduced migration into tissues.\nThe degree of leukocytosis is not as severe as that found in CML.\nMoreover, the significant thrombocytopenia and anemia in this patient are not consistent with prednisone-induced leukocytosis.',
      },
    ],
    answer: 2,
    explain: [
      'This patient most likely has **chronic myelogenous leukemia** (CML), which commonly presents as an incidental laboratory finding in asymptomatic patients.',
      'In the chronic phase, patients may also present with fatigue, night sweats, weight loss, splenomegaly, and fever.',
      'CML is defined by the Philadelphia chromosome (translocation between chromosomes 9 and 22).',
      'Typical laboratory findings in CML include hyperleukocytosis, which is present in this case, with an increase in nearly all the myeloid cell lines.',
      'Peripheral blood smear will show a diverse array of immature and partially mature cells of the granulocytic lineage with basophilia.',
      'Leukostasis, a condition in which hyperleukocytosis leads to end-organ damage from occlusion of capillaries by malignant, non-distensible cells, is uncommon in CML because malignant cells are well-differentiated and pliable.',
      'This contrasts with conditions such as acute myeloid leukemia and acute lymphocytic leukemia, in which circulating blasts, which are large and not particularly pliable, easily lodge in capillaries to cause pulmonary and neurologic complications.',
      'Treatment of CML is primarily with tyrosine kinase inhibitors such as imatinib or dasatinib and routine laboratory monitoring.',
      'Such medications are effective and often result in complete molecular response (ie, remission) within several months of initiation.',
    ],
    takeaway: 'Chronic myelogenous leukemia is a common myeloproliferative disorder encountered in older adults, caused by the reciprocal translocation between chromosomes 9 and 22 known as the Philadelphia chromosome. In the chronic phase, patients present with nonspecific symptoms and laboratory studies showing proliferation of myeloid cell lines and their precursors.',
  },
  {
    id: '13-2-22',
    topic: 'Cardiology',
    stem: 'A 57-year-old woman comes to the physician because of substernal chest discomfort since awakening 3 hours ago. She has not had injury or heavy exertion. She ate a greasy meal for dinner last night. She has not had any other symptoms. She has fibromyalgia, hyperlipidemia, and major depressive disorder. Current medications include ibuprofen, atorvastatin, and fluoxetine. She has never smoked and rarely drinks alcohol. She is in mild distress. Her pulse is 80/min and regular. Examination shows mild tenderness to palpation of the chest wall. Serum studies show:',
    labs: [
      ['Na+', '143 mEq/L', 0],
      ['K⁺', '4.3 mEq/L', 0],
      ['Cl⁻', '102 mEq/L', 0],
      ['HCO₃⁻;-', '28 mEq/L', 0],
      ['Urea nitrogen', '18 mg/dL', 0],
      ['Creatinine', '1.2 mg/dL', 0],
      ['Creatine kinase', '87 U/L', 0],
      ['Troponin', '0.1 ng/mL (Ns0.04)', 0],
    ],
    stem2: 'An ECG shows a normal sinus rhythm and 1- to 2-mm ST-segment depression in leads V, through.',
    ask: 'Which of the following is the most likely explanation for these findings?',
    options: [
      {
        t: 'Acute coronary syndrome',
        why: 'This patient with substernal chest pain, increased troponin, and ST-segment depressions in leads V3 through Vs has a presentation consistent with **acute coronary syndrome** (ACS).',
      },
      {
        t: 'Acute muscular strain',
        why: 'Acute muscular strain may present with chest pain that is exacerbated with movement of the upper body and may be reproducible with palpation.\nPatients often have an inciting event (eg, heavy lifting) that leads to the symptoms, which this patient lacks.\nShortness of breath, increased troponin, and ECG changes would not be seen in cases of acute muscular strain.',
      },
      {
        t: 'Esophageal spasm',
        why: 'Esophageal spasm is a condition in which the muscular layer of the esophagus is overactive.\nThese spasms cause severe dysphagia and chest pain often when swallowing.\nThe presence of increased troponin and ST-segment depression on the ECG contraindicate this diagnosis.',
      },
      {
        t: 'Panic attack',
        why: 'Panic attack may present with chest pain, dyspnea, tachycardia, hyperventilation, and episodic perioral numbness.\nPatients may feel significant anxiety during an episode.\nECG and troponin concentrations would be normal in a patient with a panic attack.',
      },
      {
        t: 'Pericarditis',
        why: 'Pericarditis is inflammation of the pericardium.\nPatients often present with sharp chest pain exacerbated while supine and alleviated when sitting forward.\nECG may show diffuse ST-segment elevations with PR interval depressions.\nTreatment may include a combination of nonsteroidal anti-inflammatory drugs (NSAIDs), corticosteroids, and colchicine.\nBecause the myocardium is not involved in pericarditis, troponin should not be increased, as seen in this patient.',
      },
    ],
    answer: 0,
    explain: [
      'This patient with substernal chest pain, increased troponin, and ST-segment depressions in leads V3 through Vs has a presentation consistent with **acute coronary syndrome** (ACS).',
      'ACS encompasses a spectrum of disease, including unstable angina, non-ST-elevation myocardial infarction (NSTEMI), and ST-elevation myocardial infarction (STEMI).',
      'ACS classically presents with acute-onset chest pain, often radiating to the neck, jaw, or arm, along with shortness of breath, nausea, and light-headedness.',
      'Risk factors include a history of smoking, diabetes mellitus, hypertension, hyperlipidemia, and obesity.',
      'If the infarction results in left ventricular dysfunction, patients may experience cardiogenic pulmonary edema resulting in shortness of breath, tachypnea, hypoxia, audible crackles, and an S3 or Sq gallop.',
      'Diagnosis is made using clinical history, analysis of cardiac biomarkers (increased in both STEMI and NSTEMI, but normal in unstable angina) and an ECG that may show ST-segment elevation or depression, inverted T-waves, or Q-waves in a particular vascular distribution of the heart.',
      'Treatment requires the use of antiplatelet agents (eg, aspirin, clopidogrel) plus anticoagulants (eg, heparin), pain control, and revascularization through angioplasty, thrombolysis, or coronary artery bypass grafting.',
      'Complications include papillary muscle rupture with subsequent mitral regurgitation, dysrhythmias, cardiogenic shock, pulmonary edema, ventricular wall rupture, and postinfarction pericarditis.',
    ],
    takeaway: 'Acute coronary syndrome (ACS) encompasses a spectrum of disease, including unstable angina, non-ST-elevation myocardial infarction (NSTEMI), and ST-elevation myocardial infarction (STEMI). ACS classically presents with acute-onset chest pain, often radiating to the neck, jaw, or arm, along with shortness of breath, nausea, and light-headedness. Troponin concentration and ECG should be obtained early in the evaluation of ACS.',
  },
  {
    id: '13-2-23',
    topic: 'Infectious Disease / Rheumatology',
    stem: 'A 27-year-old woman, gravida 2, para 1, at 18 weeks\' gestation comes to the physician for a routine prenatal visit. Her 5-year-old son recently received the diagnosis of erythema infectiosum (fifth disease). Examination shows no abnormalities.',
    ask: 'Which of the following is the most appropriate next step in management?',
    options: [
      {
        t: 'Genetic counseling',
        why: 'Genetic counseling is often used in prepregnancy planning or in response to abnormal screening results or exposures during pregnancy.\nThe counselors can help patients and families assess their risk for having a child with a genetic condition, as well as explain the results of screening tests and the likely outcomes for the fetus.\nWhile this patient may benefit from genetic counseling if she was infected with parvovirus, it should first be determined whether or not she was with measurement of serum-specific IgG and IgM concentrations.',
      },
      {
        t: 'Kleihauer-Betke test',
        why: 'Kleihauer-Betke test is used to quantify the amount of fetal blood to which the maternal circulation has been exposed in order to determine the adequacy of Rh₀(D) immune globulin dosing.\nIt is frequently used when an Rh(D)-negative mother gives birth to an Rh(D)-positive child.\nThis patient has not been exposed to fetal blood, which occurs during delivery, invasive tests such as amniocentesis, and episodes of fetomaternal bleeding, making this test unnecessary at this time.',
      },
      {
        t: 'Liver function tests',
        why: 'Liver function tests are not warranted in this patient.\nWhile hepatic damage and consequent transaminitis can occur in response to a variety of infections, parvovirus is not typically associated with increased liver function tests.',
      },
      {
        t: 'Measurement of maternal serum α-fetoprotein concentration',
        why: 'Measurement of maternal serum α-fetoprotein concentration is used during routine maternal screening for fetal anomalies.\nIt is decreased in Down syndrome and increased in abdominal wall defects (eg, gastroschisis, omphalocele) and neural tube defects (eg, anencephaly, spina bifida).\nParvovirus is not associated with these abnormalities, and changes in maternal serum α-fetoprotein concentration would thus be unexpected.',
      },
      {
        t: 'Measurement of serum-specific IgG and IgM concentrations',
        why: 'This pregnant patient has been exposed to parvovirus via her 5-year-old son, and because symptoms are mild and may go unnoticed, determining whether she has been infected through **measurement of serum-specific IgG and IgM concentrations** is the most appropriate next step in management.',
      },
      {
        t: 'Serial measurement of serum β-hCG concentrations',
        why: 'Serial measurement of serum β-hCG concentrations is often used in the evaluation of ectopic pregnancy or in screening for the development of gestational trophoblastic disease after a molar pregnancy.\nSerum β-hCG concentrations would be unaffected by a maternal infection with parvovirus unless it led to fetal death.',
      },
      {
        t: 'Viral culture of amniotic fluid',
        why: 'Viral culture of amniotic fluid could potentially diagnose a parvovirus infection in this patient.\nIt may also be used in the diagnosis of other peripartum maternal infections, such as cytomegalovirus, herpes simplex, or rubella.\nHowever, a viral culture of the amniotic fluid would require amniocentesis, an invasive procedure that can cause risks to the mother and fetus.\nTherefore, it would be more appropriate to use serum-specific antibodies to make the diagnosis, as they are a noninvasive confirmatory test.',
      },
      {
        t: 'Delivery',
        why: 'Delivery would be inappropriate.\nThis patient is at 18 weeks\' gestation, which is before the age of viability, and as such, delivery would lead to fetal demise.\nDelivery should not be recommended, especially without confirming the diagnosis of maternal parvovirus infection with serum-specific antibodies.',
      },
    ],
    answer: 4,
    explain: [
      'Human parvovirus B19 (erythema infectiosum), in the context of an acquired infection while pregnant, is typically a mild viral syndrome that may include a rash, fever, chills, headache, myalgias, arthralgias, nausea, vomiting, abdominal cramping, diarrhea, or mild respiratory symptoms.',
      'The rash seen in adult human parvovirus B19 infection is variable in distribution, less likely to demonstrate the characteristic red cheek appearance seen in children, and may not be present at all.',
      'It is generally self-resolving and seldom carries a significant burden of morbidity in otherwise healthy people.',
      'There may be consequences of maternal human parvovirus B19 infections for the developing fetus, however, especially if the infection is acquired in the second or third trimester.',
      'Human parvovirus B19 has a tropism for bone marrow and infects erythroid progenitor cells, which can cause fetal anemia.',
      'Fetal anemia may present as fetal tachycardia, high-output heart failure, hydrops fetalis, and death.',
      'Parvovirus is also a potential cause of fetal myocarditis.',
      'This pregnant patient has been exposed to parvovirus via her 5-year-old son, and because symptoms are mild and may go unnoticed, determining whether she has been infected through **measurement of serum-specific IgG and IgM concentrations** is the most appropriate next step in management.',
      'Increased concentration of IgG in the absence of IgM indicates a previous infection, while increased concentrations of both indicate a current or recent infection.',
      'Determining whether or not this patient has been infected will help guide further management of her pregnancy, including the need for additionall testing or sonography.',
    ],
    takeaway: 'Human parvovirus B19 presents in an adult as a mild viral syndrome that may include a rash, fever, chills, headache, myalgias, arthralgias, nausea, vomiting, abdominal cramping, diarrhea, or mild respiratory symptoms. In pregnant patients, it can cause hydrops fetalis of the fetus secondary to fetal anemia and high-output cardiac failure, especially when the infection occurs in the second or third trimester. Confirmation of the diagnosis can be made with measurement of serum-specific IgG and IgM concentrations. Increased concentration of IgG in the absence of IgM indicates a previous infection, while increased concentrations of both indicate a current or recent infection.',
  },
  {
    id: '13-2-24',
    topic: 'Ethics',
    stem: 'A 17-year-old girl comes to the office for contraceptive counseling. She requests a specific brand-name oral contraceptive because she heard from her friends that it works well and also helps control acne. The physician informs her that this particular drug has a higher co-payment and there are similar oral contraceptives that would provide the same benefits. The patient refuses any other oral contraceptive, and she says that she has a good job and can afford the more expensive one.',
    ask: 'Which of the following is the most appropriate response by the physician?',
    options: [
      {
        t: 'Discuss other medications to treat the patient\'s acne',
        why: 'Discuss other medications to treat the patient\'s acne, offer the patient a schedule of depot medroxyprogesterone acetate injections.',
      },
      {
        t: 'Offer the patient a schedule of depot medroxyprogesterone acetate injections instead',
        why: 'instead, and tell the patient that the physician is required to practice cost-effective medicine and the drug she is requesting cannot be prescribed are too strongly favoring beneficence at the expense of patient autonomy.\nThe patient has expressed a clear preference.\nShe has an ethical right to make choices about her body, even if the physician disagrees.\nAs well, it is outside of the physician\'s scope of practice to dictate the patient\'s spending habits.',
      },
      {
        t: 'Prescribe the oral contraceptive the patient requested',
        why: 'As such, the physician should prescribe the oral contraceptive that the patient requested.',
      },
      {
        t: 'Tell the patient not to believe drug company advertisements',
        why: 'Tell the patient not to believe drug company advertisements is not relevant to the current situation.\nThe patient is opting for a certain oral contraceptive because of her friend\'s recommendation, not because of drug company advertisements.\nFurther, she has expressed a clear preference, and the physician should honor her autonomy.',
      },
      {
        t: 'Tell the patient that the physician is required to practice cost-effective medicine and the drug she is requesting cannot be prescribed',
        why: 'instead, and tell the patient that the physician is required to practice cost-effective medicine and the drug she is requesting cannot be prescribed are too strongly favoring beneficence at the expense of patient autonomy.\nThe patient has expressed a clear preference.\nShe has an ethical right to make choices about her body, even if the physician disagrees.\nAs well, it is outside of the physician\'s scope of practice to dictate the patient\'s spending habits.',
      },
    ],
    answer: 2,
    explain: [
      'This physician is facing a conflict between the ethical principles of autonomy and beneficence.',
      'The physician believes it would be beneficial to this patient to use an oral contraceptive that is both effective and cost-effective as opposed to one that is effective but not cost-effective.',
      'However, the principle of autonomy posits that capacitated patients have the right to make their own decisions regarding their health care, even if the physician disagrees with the decision.',
      'As such, the physician should prescribe the oral contraceptive that the patient requested.',
      'The exception to this ethical guideline is when the patient asks for an intervention that is likely to directly harm their health or bodily integrity without providing significant benefit (eg, prescribing a benzodiazepine for a patient with an active substance use disorder, performing a medically unnecessary surgery).',
      'In the case of this exception, the physician may invoke their duty to "do no harm," or nonmaleficence, and decline the patient\'s request.',
    ],
    takeaway: 'Patients have an ethical right to make autonomous health decisions, even if the physician disagrees with the decision. The exception to this guideline is when the patient asks for an intervention that is likely to directly harm their health without providing significant benefit. In the case of this exception, the physician may invoke their duty to "do no harm," or nonmaleficence, and decline the patient\'s request.',
  },
  {
    id: '13-2-25',
    topic: 'Ophthalmology',
    stem: 'A 21-year-old woman comes to the physician because of a 1-day history of redness and itchiness of her right eye. When she awoke this morning, she had mild crusting over her eyelashes. She has not had fever, dry mouth, muscle aches, or rash. She has no allergies or history of serious illness. She takes no medications. She works in a preschool. Vital signs are within normal limits. Examination shows moderate, diffuse injection of the right conjunctiva.',
    ask: 'Which of the following is the most appropriate pharmacotherapy?',
    options: [
      {
        t: 'Cyclosporine',
        why: 'Cyclosporine is a topical calcineurin inhibitor that is used to treat dry eye syndrome that is refractory to first-line treatment with topical lubricants.\nCyclosporine leads to decreased T-lymphocyte activation on the ocular surface, resulting in reduced ocular surface inflammation and improved tear production and tear film stability.\nDry eye syndrome is typically bilateral and chronic.\nPatients usually present with complaints of dryness, blurry vision, burning or stinging sensations, or foreign body sensation.\nThis patient\'s presentation of an acute, unilateral red eye is more consistent with viral conjunctivitis.',
      },
      {
        t: 'Gentamicin',
        why: 'Gentamicin is an aminoglycoside antibiotic that is used to treat bacterial conjunctivitis.\nBacterial conjunctivitis typically presents with acute, unilateral eye redness, purulent discharge, tearing, photophobia, and bulbar and palpebral conjunctival injection with an associated papillary reaction.\nViral conjunctivitis is much more common than bacterial conjunctivitis.\nWhile bacterial and viral conjunctivitis appear similar, the presence of itching in this case is more consistent with viral conjunctivitis.',
      },
      {
        t: 'Hydrocortisone',
        why: 'Hydrocortisone is a topical corticosteroid that is available as an ointment or cream for the treatment of allergic conjunctivitis.\nThis patient\'s history of work in a preschool, crusting, and acute onset of symptoms are more consistent with a viral cause.\nThe use of topical steroids may prolong symptoms in the setting of viral conjunctivitis.\nTopical corticosteroids are also associated with increased side effects making them less suitable for an otherwise benign condition.',
      },
      {
        t: 'Olopatadine',
        why: 'Olopatadine is a topical mast cell stabilizer and H1-receptor antagonist that is useful for the treatment of allergic conjunctivitis.\nWhile allergic conjunctivitis may present with eye redness and itching, symptoms are typically subacute or seasonal and often bilateral.\nMild conjunctival hyperemia, watery discharge, and papillary reactions are typically present.\nThe acute nature of the presentation, symptoms, and exposure at preschool make viral conjunctivitis more likely in this case.',
      },
      {
        t: 'No pharmacotherapy is indicated',
        why: 'For this patient, **no pharmacotherapy is indicated** at this time.',
      },
    ],
    answer: 4,
    explain: [
      'Viral conjunctivitis presents with bilateral or sequentially bilateral follicular conjunctivitis, tearing, blurry vision, watery discharge, and irritation.',
      'Symptoms typically begin in one eye prior to spreading to the contralateral eye.',
      'Adenoviruses are most commonly implicated in the pathogenesis of viral conjunctivitis, allhough most patients do not require conjunctival swabs for confirmation.',
      'The infection is commonly acquired through direct contact from contaminated surfaces.',
      'Patients in certain environments, such as preschools or medical settings, are at particularly high risk.',
      'Patients may also note a coincident or recent upper respiratory tract infection and may have symptoms of fever, rhinorrhea, and preauricular or submandibular lymphadenopathy.',
      'Most patients improve with conservative management, including lubricating eye drops and cool compresses.',
      'For this patient, **no pharmacotherapy is indicated** at this time.',
      'Viral conjunctivitis is highly contagious, and patients should be counseled to stay home from work or school and to wash their hands frequently.',
    ],
    takeaway: 'Viral conjunctivitis presents with bilateral or sequentially bilateral follicular conjunctivitis, tearing, blurry vision, watery discharge, and irritation. Symptoms typically begin in one eye prior to spreading to the contralateral eye. Adenovirus transmitted by direct contact with contaminated surfaces is the most common cause. Most patients improve with conservative management, including lubricating eye drops and cool compresses. For this patient, no pharmacotherapy is indicated at this time.',
  },
  {
    id: '13-2-26',
    topic: 'Gastroenterology / Surgery',
    stem: 'A 32-year-old woman is brought to the emergency department because of a 24-hour history of increasingly severe lower abdominal pain. She has been unable to eat anything for 12 hours because of nausea. She has been taking sulfasalazine for ulcerative colitis for 6 months. Her temperature is 38.2°C (100.8°F). Examination shows a distended, tympanitic abdomen. There is tenderness to palpation of the lower quadrants. Bowel sounds are decreased. An x-ray of the abdomen shows a dilated colon and gas in the bowel wall.',
    ask: 'Which of the following is the most appropriate next step in management?',
    options: [
      {
        t: 'Observation with the patient receiving nothing orally',
        why: 'Observation with the patient receiving nothing orally would not be appropriate.\nThis patient has severe symptoms, including fever and bowel wall gas, which is suggestive of bowel wall necrosis.\nObservation may be appropriate in cases of equivocal symptoms of appendicitis, small-bowel obstruction, or ileus.\nToxic megacolon and signs of bowel wall necrosis are surgical emergencies requiring an exploratory laparotomy and possible colectomy.',
      },
      {
        t: 'Barium enema',
        why: 'Barium enema has no role in the diagnosis of toxic megacolon or ulcerative colitis; rather, it is used to evaluate the lumen of the large bowel to assist in the diagnosis of colonic neoplasms, strictures, fistulas, or postsurgical complications.\nAdditionally, x-ray shows bowel wall gas, which is suggestive of bowel wall necrosis and impending or current bowel wall perforation.\nBarium leakage into the abdominal cavity can cause severe corrosive peritonitis leading to acute hypovolemic shock, as well as chronic complications of fibrosis, scarring, and adhesions.\nThus, barium administration is contraindicated when there is suspected risk for bowel wall perforation.',
      },
      {
        t: 'Ultrasonography of the pelvis',
        why: 'Ultrasonography of the pelvis is used to diagnose pelvic and ovarian disorders, such as ovarian torsion, ovarian cysts, and ectopic pregnancy.\nIt is not used to diagnose intestinal disorders in adults.\nIt would be unlikely to be helpful for this patient shown to have a dilated colon and bowel wall gas.',
      },
      {
        t: 'MRI of the abdomen',
        why: 'MRI of the abdomen offers high-contrast resolution detail of soft tissue structures within the abdomen.\nIt can be used for the evaluation of a variety of intra-abdominal pathologies.\nMR enterography techniques can be used to investigate sites of active or chronic bowel inflammation, such as with inflammatory bowel disease and ulcerative colitis.\nHowever, this patient already has a diagnosis of ulcerative colitis and a severe complication of toxic megacolon with signs of bowel wall necrosis.\nAn MRI would be time-intensive and should not delay this patient\'s definitive diagnosis and treatment with an exploratory laparotomy.',
      },
      {
        t: 'Exploratory laparotomy',
        why: 'In severe cases, an **exploratory laparotomy** and partial or total colectomy may be required, especially in cases of toxic megacolon.',
      },
    ],
    answer: 4,
    explain: [
      'Ulcerative colitis is a type of inflammatory bowel disease that results in inflammation and ulceration of the colonic mucosa and submucosa, typically beginning in the rectum and advancing proximally in a continuous distribution.',
      'Symptoms include chronic abdominal pain, weight loss, bloody diarrhea, abdominal bloating, and tenesmus.',
      'Imaging typically shows loss of haustral markings.',
      'Diagnosis of ulcerative colitis is confirmed by colonoscopy and biopsy, which shows characteristic crypt abscesses.',
      'Potential complications of ulcerative colitis are fulminant colitis, toxic megacolon, and perforation.',
      'This patient likely has toxic megacolon, which is a constellation of fever, tachycardia, hypotension, leukocytosis, enlarged and dilated bowel, and impaired colonic motility.',
      'Treatment of ulcerative colitis includes immunomodulators, biologics, and corticosteroids.',
      'In severe cases, an **exploratory laparotomy** and partial or total colectomy may be required, especially in cases of toxic megacolon.',
    ],
    takeaway: 'Toxic megacolon can be a severe complication of ulcerative colitis. It typically presents with fever, tachycardia, hypotension, enlarged and dilated bowel, and impaired colonic motility. Exploratory laparotomy and partial or total colectomy may be required in severe cases.',
  },
  {
    id: '13-2-27',
    topic: 'Nutrition',
    stem: 'A 36-year-old woman comes to the office because of a 2-month history of a mildly painful rash around her mouth and vagina, decreased sense of taste, and hair loss. Six months ago, she underwent uncomplicated Roux-en-Y gastric bypass because of obesity. Since that time, she has had a 27-kg (60-lb) weight loss. She has type 2 diabetes mellitus and hypertension. Her medications are metformin and amlodipine. She takes a multivitamin inconsistently. She is 160 cm (5 ft 3 in) tall and weighs 95 kg (210 lb); BMI is 37 kg/m². Her pulse is 86/min, and blood pressure is 130/80 mm Hg. Examination shows an erythematous, scaling rash in the perioral and perianal areas. There is diffuse thinning of the hair over the scalp. Cardiopulmonary examination shows no abnormalities. The abdomen is obese, and there is diffuse, mild tenderness to palpation. Bowel sounds are normal.',
    ask: 'Supplementation with which of the following is most likely to have prevented this patient\'s condition?',
    options: [
      {
        t: 'Copper',
        why: 'Copper supplementation is useful for the treatment of copper deficiency.\nCopper deficiency is rare and typically occurs following gastric bypass.\nSigns and symptoms include myelopathy, microcytic anemia, neutropenia, and peripheral or optic neuropathy.\nThis patient\'s absence of focal neurologic symptoms or peripheral neuropathy, as well as the presence of dermatitis and alopecia, suggests an alternate diagnosis.',
      },
      {
        t: 'Iron',
        why: 'lron supplementation is useful for the treatment of iron deficiency.\nIron deficiency is extremely common and typically occurs because of insufficient dietary intake or chronic blood loss.\nIron deficiency presents with signs and symptoms of microcytic anemia, including weakness, fatigue, dizziness, or pallor, as well as pica.\nWhile paronychia and brittle hair may occur, dermatitis (as in this case) and hypogeusia are atypical.',
      },
      {
        t: 'Vitamin',
        why: 'Vitamin A supplementation is useful for the treatment of vitamin A deficiency.\nVitamin A deficiency may also occur in the setting of intestinal malabsorption or dietary insufficiency, which is a leading cause of irreversible childhood blindness.\nThe predominant signs and symptoms are ophthalmic and include xerophthalmia (severe ocular surface dryness caused by vitamin A deficiency), nyctalopia (night blindness), and pigmentary retinopathy.\nPatients may also present with immune dysfunction.\nThis patient\'s lack of ophthalmic symptoms and her dermatologic findings suggest an alternate diagnosis.',
      },
      {
        t: 'Vitamin B12 (cyanocobalamin)',
        why: 'Vitamin B42 (cyanocobalamin) supplementation is useful for the treatment of vitamin B;2 deficiency, which can also occur in the setting of gastric bypass and other causes of intestinal malabsorption, in particular, pernicious anemia.\nSigns and symptoms include impaired gait, an abnormal Romberg test, glossitis, oral ulcers, angular cheilitis, diarrhea or constipation, and macrocytic anemia.\nParesthesia and reduced proprioception may also occur as a result of subacute combined degeneration of the dorsal and lateral columns of the spinal cord.\nThe absence of neurologic symptoms in this patient suggests zinc deficiency rather than vitamin B42 deficiency.',
      },
      {
        t: 'Zinc',
        why: 'Treatment is with oral **zinc** supplementation.',
      },
    ],
    answer: 4,
    explain: [
      'This patient\'s symptoms of dermatitis, alopecia, and taste disturbance are suggestive of **zinc** deficiency.',
      'Zinc is an important cofactor for numerous metalloenzymes throughout the body.',
      'Acquired zinc deficiency is rare but may occur in the setting of Roux-en-Y gastric bypass, as in this case.',
      'Zinc deficiency typically presents with signs and symptoms including disturbances of taste and smell (hyposmia or hypogeusia), neuropsychiatric disturbances, dermatitis, brittle hair, alopecia, paronychia, delayed wound healing, and immune dysfunction.',
      'The dermatitis is often scaly and erythematous and may present with angular cheilitis or anogenital lesions.',
      'The diagnosis is confirmed with serum testing of zinc concentration.',
      'Serum testing is also useful for excluding other vitamin deficiencies that are frequently concomitant in the setting of gastric bypass (particularly vitamin B12 [thiamine], vitamin B42 [cobalamin], vitamin A, and iron).',
      'Treatment is with oral zinc supplementation.',
    ],
    takeaway: 'Zinc deficiency presents with disturbances of taste and smell, neuropsychiatric disturbances, dermatitis, brittle hair, alopecia, paronychia, delayed wound healing, and immune dysfunction. Zinc deficiency may occur as a result of intestinal malabsorption, such as following Roux-en-Y gastric bypass. The diagnosis is confirmed with serum testing of zinc concentration. Treatment is with oral zinc supplementation.',
  },
  {
    id: '13-2-28',
    topic: 'Psychiatry',
    stem: 'A 32-year-old man comes to the office because of episodes of the sensation of a racing heart, sweating, difficulty breathing and swallowing, and the fear that he is dying. His symptoms began when he started a new job 4 weeks ago. He has had four episodes during the past 2 weeks. He says these episodes are similar to episodes he had 10 years ago. He has a history of alcohol use disorder but has been abstinent for 2 years. He has no other history of serious illness and takes no medications. His father and paternal grandfather had alcohol use disorder. The patient is calm and cooperative. Pulse is 74/min, respirations are 16/min, and blood pressure is 116/72 mm Hg. Physical examination shows no abnormalities. On mental status examination, he is engaging and says he has not felt depressed. His affect is reactive, and his thought process is goal directed. Serum studies show a thyroid-stimulating hormone concentration of 3 yU/mL and thyroxine (T,) concentration of 5 g/dL.',
    ask: 'Which of the following is the most appropriate pharmacotherapy?',
    options: [
      {
        t: 'Bupropion',
        why: 'Bupropion is an antidepressant medication that increases synaptic dopamine and norepinephrine.\nIt is a second- or third-line choice for major depressive disorder.\nHowever, dopamine and norepinephrine can have stimulating effects that increase anxiety in some patients, so it is less commonly used for anxiety disorders.',
      },
      {
        t: 'Buspirone',
        why: 'Buspirone is a serotonin modulator utilized as a second-line pharmacotherapy to treat generalized anxiety disorder.\nIt is not appropriate for panic disorder treatment.\nThis patient has not had the pervasive worrying characteristic of generalized anxiety disorder.\nInstead, he shows episodic anxiety with sympathetic hyperarousal, most consistent with panic disorder.',
      },
      {
        t: 'Propylthiouracil',
        why: 'Propylthiouracil is an antithyroid therapy used in the treatment of hyperthyroidism.\nWhile hyperthyroidism can cause anxiety, it is typically constant rather than episodic and is associated with tachycardia and skin and hair changes on physical examination.\nAlso, this patient\'s thyroid-stimulating hormone concentration is within reference ranges.',
      },
      {
        t: 'Sertraline',
        why: 'Treatment typically includes cognitive behavioral therapy and long-term selective serotonin reuptake inhibitors (eg, **sertraline**).',
      },
      {
        t: 'Triazolam',
        why: 'Triazolam is a short-acting benzodiazepine.\nBenzodiazepines are sometimes used to acutely decrease anxiety while awaiting the effect of selective serotonin reuptake inhibitors.\nHowever, this patient has a personal history and family history of alcohol use disorder, so the addiction potential of benzodiazepines is too high for this to be an appropriate pharmacotherapy for this patient.',
      },
    ],
    answer: 3,
    explain: [
      'Panic disorder features panic attacks that occur unexpectedly and are associated with worry about future panic attacks and avoiding panic attack triggers.',
      'This patient is likely experiencing recurrent panic attacks consistent with panic disorder.',
      'Panic attacks feature acute fear or anxiety that peaks within minutes and is associated with four additional physical symptoms or associated mental states.',
      'These additional symptoms may include heart palpitations or tachycardia, shortness of breath, chest pain, dizziness, the sensation of choking, gastrointestinal distress, paresthesia, sweating, chills, trembling, derealization, the fear of dying, and/or the fear of losing control.',
      'Treatment typically includes cognitive behavioral therapy and long-term selective serotonin reuptake inhibitors (eg, **sertraline**).',
      'Short-term benzodiazepines are also prescribed to decrease anxiety while waiting the few weeks that it typically takes for antidepressant medication to work.',
      'However, benzodiazepines are relatively contraindicated in patients with a personal or family history of addiction.',
    ],
    takeaway: 'Panic disorder is characterized by recurrent panic attacks that are unexpected and associated with worry about future panic attacks or avoidance of panic attack triggers. Treatment of panic disorder typically includes long-term selective serotonin reuptake inhibitors (eg, sertraline) and/or cognitive behavioral therapy. It may also include short-term benzodiazepines. However, benzodiazepines are relatively contraindicated in patients with a personal history or family history of addiction.',
  },
  {
    id: '13-2-29',
    topic: 'Neurology / Vascular',
    stem: 'A 42-year-old woman is brought to the emergency department 30 minutes after the sudden onset of left-sided weakness and a moderate headache while exercising at the gym. She reports that the weakness occurred almost immediately after the sudden onset of pain in her right jaw that radiated to the right temple. She has no history of serious illness and takes no medications. She is awake and alert. Her temperature is 37°C (98.6°F), pulse is 90/min, and blood pressure is 150/90 mm Hg. Examination shows left homonymous hemianopia. The right pupil is 2 mm, and the left is 4 mm. Both pupils are reactive to light. There is partial ptosis of the right eye and drooping of the left lower aspect of the face. Muscle strength is 5/5 in the right extremities and 4/5 in the left extremities. Deep tendon reflexes are 2+ in the right extremities and 3+ in the left extremities. Babinski sign is absent on the right and present on the left.',
    ask: 'Which of the following is the most likely diagnosis?',
    options: [
      {
        t: 'Cardioembolic stroke',
        why: 'Cardioembolic stroke occurs when a piece of an intracardiac thrombus breaks off and embolizes to one of the cerebral arteries.\nCommon risk factors include atrial fibrillation or atrial flutter, ventricular aneurysms, and/or mechanical valves.\nPatient presentation depends on the vascular territory affected, and may include hemisensory deficits, hemiparesis, ataxia, visual deficits, dysarthria, vertigo, nystagmus, and/or cranial nerve deficits.\nWhile this patient does have evidence of cerebral ischemia, she does not have any known risk factors for development of a cardiac thrombus, and her jaw pain and headache are not consistent with a cardioembolic stroke.',
      },
      {
        t: 'Carotid artery dissection',
        why: '**Carotid artery dissection** is usually precipitated by a minor traumatic or mechanical event (eg, exercise, cervical manipulation, coughing, weightlifting).',
      },
      {
        t: 'Hypertensive hemorrhage',
        why: 'Hypertensive hemorrhage may occur in the setting of long-standing uncontrolled hypertension or in the setting of an acute hypertensive emergency.\nThis is typically caused by hemorrhage from small penetrating arteries in the pons, midbrain, thalamus, putamen, caudate, or cerebellum.\nPatients can present with headache, vomiting, confusion, altered mental status, stupor, or coma.\nFocal neurologic deficits depend on the site of the intracerebral hemorrhage and can include hemiparesis, hemisensory symptoms, gaze palsy, dysarthria, aphasia, or if in the cerebellum, ataxia, vomiting, and disequilibrium.\nThis patient does not have risk factors for a hypertensive hemorrhage, and her jaw and temporal pain would be unusual for a patient with this diagnosis.',
      },
      {
        t: 'Subarachnoid hemorrhage',
        why: 'Subarachnoid hemorrhage most commonly occurs secondary to trauma or a ruptured intracranial aneurysm in a nontraumatic setting.\nPatients typically present with an acute, severe headache often described as the worst headache of their life, along with neck stiffness, photophobia, and possible stupor or coma in severe cases.\nAlthough this patient did have an acute-onset headache, her headache is not severe, and her neurologic deficits are more consistent with a focal area of ischemia rather than the more nonspecific symptoms associated with a bleed.',
      },
      {
        t: 'Vertebrobasilar infarct',
        why: 'Vertebrobasilar infarct occurs with impairment of flow to the posterior cerebral circulation and may present with vertigo, light-headedness, disequilibrium, ataxia, and nystagmus (resulting from transiently decreased blood supply to the vestibular nuclei).\nThis patient does not have the typical symptoms caused by ischemia to the posterior circulation, and her headache and jaw pain would be unusual in this setting.',
      },
    ],
    answer: 1,
    explain: [
      'This patient with sudden-onset jaw pain, headache, and neurologic deficits that began while exercising has a presentation consistent with **carotid artery dissection**.',
      'Carotid artery dissection is a common cause of stroke in patients in their fourth to fifth decades and may be associated with an underlying connective tissue disorder, such as fibromuscular dysplasia or Ehlers Danlos syndrome.',
      'Carotid artery dissection is usually precipitated by a minor traumatic or mechanical event (eg, exercise, cervical manipulation, coughing, weightlifting).',
      'This trauma leads to hematoma formation between arterial wall layers, followed by dissection through the layers, and luminal stenosis or occlusion, which ultimately produces the neurologic deficits caused by impaired cerebral perfusion.',
      'Patients frequently present with ipsilateral head, neck, or face pain, thought to be the result of nociceptor activation secondary to vascular distention.',
      'Other common symptoms include Horner syndrome, cranial neuropathies, and symptoms consistent with ischemia to the anterior or middle cerebral artery distribution.',
      'Diagnosis is made with CT or MR angiography.',
      'Treatment is like that of patients with ischemic stroke and may include administration of antiplatelet agents, alteplase, mechanical thrombectomy, and/or endovascular stenting.',
    ],
    takeaway: 'Carotid artery dissection is usually precipitated by a minor traumatic or mechanical event, such as exercise or vigorous coughing. Patients may present with headache, jaw, or face pain, with associated focal neurologic deficits. Diagnosis is made with CT or MR angiography.',
  },
  {
    id: '13-2-30',
    topic: 'Infectious Disease / STI',
    stem: 'A previously healthy 18-year-old primigravid woman at 22 weeks\' gestation comes to the physician because of a genital lesion for 2 days. She is sexually active with multiple partners, but she has no history of sexually transmitted diseases. Examination shows a 1.5-cm, painless, superficial ulcer on the left labium majus. There is nontender, firm inguinal lymphadenopathy. Serologic testing 8 weeks ago was negative for syphilis, Neisseria gonorrhoeae, and Chlamydia trachomatis.',
    ask: 'Which of the following is the most appropriate pharmacotherapy?',
    options: [
      {
        t: 'Acyclovir',
        why: 'Acyclovir is the first-line treatment of genital herpes simplex.\nGenital herpes is most commonly caused by herpesvirus 2 and is characterized by painful vesicles in the genital area (eg, vulva, vagina, cervix, perineum).\nInfection typically begins with the formation of a rash with vesicles, which lyse and progress to shallow, painful ulcers with an erythematous border.\nThis patient\'s lesion is a single, shallow, painless ulcer, making herpes simplex unlikely.',
      },
      {
        t: 'Azithromycin',
        why: 'Azithromycin is an antibiotic treatment for Chlamydia trachomatis, a sexually transmitted infection that classically presents with urethritis, dysuria, and urethral or vaginal discharge.\nHowever, its subtypes L1, L2, and L3 can cause lymphogranuloma venereum, which presents with a small, painless genital ulcer that self-resolves but later progresses to severe inguinal lymphadenopathy, anorectal manifestations, and systemic symptoms.\nLymphogranuloma venereum is more common in men who have sex with men and in patients in low- and middle-income countries, whereas syphilis is a common cause of genital ulcers in high-income countries.\nAdditionally, this patient recently tested negative for C. trachomatis, making treatment with azithromycin inappropriate.',
      },
      {
        t: 'Benzathine penicillin',
        why: 'Treatment consists of **benzathine penicillin** G, making this the most appropriate pharmacotherapy for this patient.',
      },
      {
        t: 'Ceftriaxone',
        why: 'Ceftriaxone is the treatment of choice for Neisseria gonorrhoeae infection, which is a gram-negative diplococcus that can present with cervicitis, pelvic inflammatory disease, Fitz-Hugh—Curtis syndrome, disseminated gonorrhea, septic arthritis, or urethritis.\nWhen causing vaginitis, N. gonorrhoeae classically presents with mucopurulent discharge and pruritus, although patients may be asymptomatic.\nThis patient has no abnormal vaginal discharge, and gonorrhea would not be expected to cause a painless genital ulcer.\nThus, treatment with ceftriaxone is not the most appropriate pharmacotherapy.',
      },
      {
        t: 'Tetracycline',
        why: 'Tetracycline is an infrequently used antibiotic.\nHowever, doxycycline, in the tetracyclines class of antibiotics, along with a cephalosporin is used in the treatment of pelvic inflammatory disease.\nThis condition presents with purulent cervical discharge, uterine and adnexal tenderness, and systemic symptoms, such as fever.\nDoxycycline can also be used to treat syphilis in nonpregnant patients that are allergic to penicillin.\nTetracyclines are not recommended in pregnant patients, as they are associated with tooth and bone malformations in children.',
      },
    ],
    answer: 2,
    explain: [
      'A variety of sexually transmitted infections may cause the formation of a nontender genital ulcer.',
      'These include syphilitic chancre caused by Treponema pallidum, lymphogranuloma venereum caused by Chlamydia trachomatis subtypes L1, L2, and L3, and granuloma inguinale caused by Klebsiella granulomatis. |n contrast, genital herpes and chancroid, caused by herpesvirus 2 and Haemophilus ducreyi, respectively, are both characterized by painful genital ulcers.',
      'Primary syphilis causes a shallow chancre with a clean base that may be associated with inguinal lymphadenopathy, which makes it the most likely diagnosis in this patient with multiple sexual partners.',
      'Untreated syphilis develops in multiple stages with varying symptoms, including primary with a painless chancre as described, secondary with fever, lymphadenopathy, and condylomata lata, and tertiary with neurosyphilis, tabes dorsalis, aortitis, and gummas.',
      'Serologic testing for syphilis is first performed with a nontreponemal test, such as a venereal disease research laboratory (VDRL) test or rapid plasma reagin (RPR).',
      'During the early phases of primary syphilis, VDRL test and RPR may be negative, as in this case.',
      'If there is ongoing clinical concern, the RPR should be repeated.',
      'These tests are typically performed as a screening test, and if positive, should be followed up with a treponemal test, such as the fluorescent treponemal antibody absorption (FTA-ABS) test.',
      'Infection in pregnant patients can lead to neonatal abnormalities, such as hepatomegaly, rhinitis, maculopapular rash, epitrochlear lymphadenopathy, and chorioretinitis, and thus, pregnant patients should be treated for syphilis expeditiously.',
      'Treatment consists of **benzathine penicillin** G, making this the most appropriate pharmacotherapy for this patient.',
    ],
    takeaway: 'Nontender genital ulcers may be caused by Treponema pallidum (primary syphilitic chancre), Chlamydia trachomatis subtypes L1, L2, and L3 (lymphogranuloma venereum), and Klebsiella granulomatis (granuloma inguinale). A primary syphilitic chancre is a shallow ulcer with a clean base that may be associated with inguinal lymphadenopathy. Serologic testing may be negative early in the course of the infection. Treatment consists of benzathine penicillin G, which should be administered expeditiously in pregnant patients given the risk for adverse outcomes in the neonate.',
  },
  {
    id: '13-2-31',
    topic: 'Infectious Disease',
    stem: 'A 9-month-old boy is brought to the office by his parents for a well-child examination in late autumn. He was born at 34 weeks\' gestation via spontaneous vaginal delivery to a 24-year-old woman, gravida 2, para 2, following an uncomplicated pregnancy. Medical history is noncontributory, and he receives no medications. His growth and development have been appropriate for age, and required vaccinations are up-to-date as of his last well-child visit. The patient is 72 cm (28.5 in; 50th percentile) long and weighs 10 kg (22 lb; 75th percentile). Vital signs are within normal limits. Physical examination discloses no abnormalities.',
    ask: 'Which of the following is the most appropriate condition to vaccinate against at this time?',
    options: [
      {
        t: 'Hepatitis',
        why: 'Hepatitis A vaccination is not indicated in this 9-month-old patient.\nHepatitis A vaccination is a two-shot series scheduled to be given in children who are at least 1 year old.\nInfluenza vaccine is more appropriate currently.',
      },
      {
        t: 'Influenza',
        why: '**Influenza** vaccination is recommended annually for all patients, including children, above the age of 6 months.',
      },
      {
        t: 'Meningococcus',
        why: 'Meningococcus vaccination is not indicated in this patient at this time.\nThe meningococcal vaccination series is given in two parts, with the first dose administered around age 11 to 12 and the second at age 16.\nThe vaccine can be given in patients as young as 2 months if significant risk factors are present necessitating this early administration.\nThese risk factors, including anatomic or functional asplenia, sickle cell disease, HIV infection, persistent complement deficiency, or use of a complement inhibitor medication such as eculizumab, are not present in this patient.',
      },
      {
        t: 'Respiratory syncytial virus',
        why: 'Respiratory syncytial virus (RSV) does not currently have an approved vaccine.\nHowever, palivizumab is a medication that can be given for protection in high-risk populations.\nProtection against RSV is given in patients who are born prematurely and are less than 6 months old at the start of the typical RSV season, or patients with a chronic lung condition (such as bronchopulmonary dysplasia) that has needed medical treatment in the last 6 months and who are less than 24 months old.\nThis patient does not meet these criteria.',
      },
      {
        t: 'Rotavirus',
        why: 'Rotavirus vaccination is not indicated at this time for this patient.\nPatients are given rotavirus vaccination at age 2 months and 4 months.\nThis patient is up-to-date with all routine vaccines for his age, making this answer incorrect.',
      },
    ],
    answer: 1,
    explain: [
      '**Influenza** virus is an orthomyxovirus transmitted via respiratory droplets.',
      'Symptoms include high fever, chills, myalgias, malaise, headaches, nausea, and vomiting.',
      'Pneumonia may develop.',
      'Influenza types A and B are responsible for seasonal pandemics.',
      'In young children, this can be particularly dangerous given their lack of protective antibodies.',
      'Complications of influenza infection include secondary bacterial infection of the respiratory tract and myocarditis.',
      'Influenza vaccination is recommended annually for all patients, including children, above the age of 6 months.',
    ],
    takeaway: 'Influenza is a seasonal viral infection that can cause fever, chills, myalgia, headaches, and potentially severe pneumonia. Annual vaccination is recommended for all patients above the age of 6 months.',
  },
  {
    id: '13-2-32',
    topic: 'Oncology / Musculoskeletal',
    stem: 'A 17-year-old girl comes to the office because of a 2-month history of increasingly severe pain below her left knee at rest and with exertion. She now has moderate difficulty walking because of the pain. She has no history of trauma or serious illness. She takes no medications. On examination, she is unable to bear her full weight on the left lower extremity. There is warmth and tenderness over the anterolateral aspect of the left proximal tibia. Peripheral pulses are 2+. There is no evidence of instability of the ligaments of the left knee. The remainder of the examination, including neurologic examination, shows no abnormalities. X-ray of the left knee is shown.',
    image: {
      src: '/nbme/13/s2q32.jpg',
      alt: 'X-ray of the left knee',
    },
    ask: 'Which of the following is the most appropriate next step in management?',
    options: [
      {
        t: 'Arthroscopy of the knee',
        why: 'Arthroscopy of the knee is a minimally invasive surgical procedure often used in cases of ligament or meniscal injuries and osteochondral fractures.\nIn this example, the patient does not have a history of trauma or evidence of ligamentous laxity on physical examination.\nMRI of the knee is the most appropriate next step because of cortical irregularities and periosteal reaction identified on this patient\'s x-ray.',
      },
      {
        t: 'Blood culture',
        why: 'Blood cultures are routinely collected in patients presenting with sepsis to identify the presence of bacteria in the bloodstream.\nIn this example, the patient presents with warmth and swelling of the knee but does not have signs of systemic illness, such as fever, tachycardia, or tachypnea.\nBecause the patient\'s x-ray findings are consistent with osteosarcoma, MRI of the knee is the most appropriate next step.\nIn cases of septic arthritis, blood cultures would be reasonable, however, joint aspiration and synovial fluid culture would be a more appropriate microbiological test.',
      },
      {
        t: 'Intra-articular injection of a corticosteroid',
        why: 'Intra-articular injection of a corticosteroid is a common procedure performed for osteoarthritis.\nPrior to injection with a corticosteroid, evaluation needs to be completed to confirm the patient\'s pain is stemming from degenerative changes rather than ligamentous or meniscal injury, septic arthritis, or a malignant condition, as seen in this patient.\nSurgical resection is likely if the patient is found to have osteosarcoma on subsequent imaging studies.\nIntra-articular injection of a corticosteroid is contraindicated within 3-6 months of surgery to the affected joint as it increases the risk of postsurgical infection.\nAdditionally, osteoarthritis would be rare in an otherwise healthy teenage patient.',
      },
      {
        t: 'MRI of the knee',
        why: 'Treatment typically includes surgical resection combined with chemotherapy.',
      },
      {
        t: 'Total knee replacement',
        why: 'Total knee replacement is a surgical option for patients with end-stage degenerative changes of the knee stemming from conditions such as osteoarthritis, rheumatoid arthritis, posttraumatic joint disease, or osteonecrosis.\nThis patient\'s imaging studies are consistent with osteosarcoma rather than degenerative knee disease.\nTypical findings on x-ray indicating degenerative changes include joint space narrowing, subchondral cysts, sclerosis, and osteophytes.\nAfter an MRI of the knee, this patient will likely require surgical resection of the tumor rather than total knee replacement.',
      },
    ],
    answer: 3,
    explain: [
      'Osteosarcoma is the most common primary osseous malignancy in pediatric patients.',
      'It is characterized by cells with enlarged nuclei and a disorganized tissue structure that show areas of osteoid production (ie, mineralized collagen that provides the structure of bone).',
      'This malignancy is locally destructive to bone and can erode through the cortex.',
      'This results in a periosteal reaction with elevation of the periosteum along with irregular, ragged borders and areas of disorganized osteogenesis as seen in this patient\'s x-ray.',
      'Osteosarcoma typically occurs in long bones, often involving the tibia or femur.',
      'The initial presentation generally includes pain and swelling, as seen in this patient, and in some cases could also include a fragility fracture.',
      'Osteosarcoma has a high mortality rate and high rate of metastasis to the lungs, even when a patient undergoes adequate surgical resection.',
      'In situations when initial staging does not detect metastatic disease, individual or small groups of cells may have already metastasized yet remain below the threshold of detection.',
      'Diagnosis involves imaging studies and tissue sampling.',
      'In this case, the initial x-rays should be followed by an MRI for high-resolution delineation of the lesion itself and to facilitate a surgical approach for resection or biopsy.',
      'Treatment typically includes surgical resection combined with chemotherapy.',
    ],
    takeaway: 'Osteosarcoma is the most common primary osseous malignancy in pediatric patients. Imaging studies are likely to show local bone destruction with erosion through the cortex. This results in a periosteal reaction with elevation of the periosteum, along with irregular, ragged borders, and areas of disorganized osteogenesis. Once identified on x-ray, an MRI of the knee is the most appropriate next step for better delineation of the lesion and to facilitate a surgical approach for resection or biopsy. Treatment typically includes surgical resection combined with chemotherapy.',
  },
  {
    id: '13-2-33',
    topic: 'Gastroenterology / Infectious Disease',
    stem: 'A 62-year-old woman is brought to the emergency department because of a 1-day history of severe abdominal pain. Two weeks ago, she began taking amoxicillin-clavulanate for a respiratory tract infection. One week later, she had fever, bloody diarrhea, and mild abdominal cramps. She discontinued the amoxicillin-clavulanate, and began taking over-the-counter omeprazole and loperamide for relief of the symptoms. Her symptoms have worsened, and she now rates her abdominal pain as a 9 on a 10-point scale. She has a 6-year history of type 2 diabetes mellitus controlled with diet. She was not taking any medications prior to the amoxicillin-clavulanate. She appears acutely ill. She is 165 cm (5 ft 5 in) tall and weighs 104 kg (230 lb); BMI is 38 kg/m². Her temperature is 38.6°C (101.5°F), pulse is 110/min, respirations are 14/min, and blood pressure is 112/76 mm Hg. Abdominal examination shows distention and diffuse tenderness to palpation and voluntary guarding. The remainder of the examination shows no abnormalities. Her leukocyte count is 28,000/mm%. Test of the stool for Clostridium difficile toxin A is positive. An abdominal x-ray is shown.',
    image: {
      src: '/nbme/13/s2q33.jpg',
      alt: 'Abdominal x-ray',
    },
    ask: 'Which of the following is the most likely cause of this patient\'s condition?',
    options: [
      {
        t: 'Diabetic neuropathy',
        why: 'Diabetic neuropathy can lead to gastroparesis.\nWhile gastroparesis can also cause nausea and vomiting, emesis is usually nonbilious.\nGastroparesis does not typically cause diarrhea or have the appearance of a dilated colon on abdominal x-rays.',
      },
      {
        t: 'Discontinuation of amoxicillin-clavulanate',
        why: 'Use of, not discontinuation of, amoxicillin-clavulanate is more likely a cause of this patient\'s C. difficile infection.\nAn important step in management of C. difficile infection is discontinuation of any offending agents.\nIn this patient\'s case, discontinuation of amoxicillin-clavulanate was necessary.',
      },
      {
        t: 'Obesity',
        why: 'Obesity can contribute to gastrointestinal diseases such as nonalcoholic fatty liver disease and cholelithiasis; however, it does not directly cause C. difficile infection.\nThis patient does not have signs of cholelithiasis, which would cause postprandial right upper quadrant pain.',
      },
      {
        t: 'Use of loperamide',
        why: 'The **use of loperamide** can slow colonic motility and clearance of fecal matter, causing prolonged exposure to C. difficile toxin and increasing the risk for severe infection or toxic megacolon.',
      },
      {
        t: 'Use of omeprazole',
        why: 'Use of omeprazole does not directly cause C. difficile infection.\nRather, the most common cause of C. difficile infection is use of antibiotics.\nOmeprazole does not slow colonic motility like loperamide.',
      },
    ],
    answer: 3,
    explain: [
      'Clostridium difficile infection is an opportunistic and often hospital-acquired infection that commonly occurs after the use of antibiotics, due to the loss of native colonic microbiota.',
      'This derangement in native microbiota presents an opportunity for the competition-free proliferation of C. difficile, which produces toxins that result in dysfunction of the brush border and a subsequent secretory diarrhea.',
      'C. difficile infections are associated with the presence of pseudomembranes that appear as patchy regions of white mucosa on colonoscopy.',
      'The severity of C. difficile colitis can vary, ranging from watery diarrhea and abdominal pain without constitutional symptoms in mild cases to toxic megacolon, colonic ischemia, and severe sepsis in fulminant cases.',
      'This patient has toxic megacolon, a constellation of high fevers, tachycardia, leukocytosis, enlarged and dilated bowel seen on abdominal x-ray, and impaired colonic motility.',
      'Loperamide is an opioid-receptor agonist that acts in the large intestine to decrease colonic muscle activity.',
      'The **use of loperamide** can slow colonic motility and clearance of fecal matter, causing prolonged exposure to C. difficile toxin and increasing the risk for severe infection or toxic megacolon.',
      'Treatment of C. difficile colitis includes discontinuation of any offending agents, use of oral or rectal vancomycin, intravenous or oral metronidazole, fidaxomicin, or colectomy depending on the severity of the patient\'s presentation.',
    ],
    takeaway: 'Clostridium difficile colitis is an opportunistic infection that most commonly occurs after the use of antibiotics due to the effect on the patient\'s colonic microbiota. It typically presents with abdominal pain and severe watery diarrhea with the risk for severe complications with the concomitant use of loperamide, such as fulminant colitis and toxic megacolon. Treatment includes oral or rectal vancomycin, intravenous or oral metronidazole, fidaxomicin, or colectomy depending on the severity of the patient\'s presentation.',
  },
  {
    id: '13-2-34',
    topic: 'Biostatistics',
    stem: 'Arandomized clinical trial is conducted to assess the risks and benefits of surgery compared with pharmacotherapy for the treatment of symptomatic high-grade carotid artery stenosis. A total of 3000 patients are randomly assigned to undergo surgery or receive pharmacotherapy. After excluding the 98 patients who died during surgery, the investigators found that surgery is associated with a 48% reduction in stroke.',
    ask: 'Which of the following raises the most concern regarding the validity of this conclusion?',
    options: [
      {
        t: 'Lack of use of an intention-to-treat analysis',
        why: 'Excluding these patients from analysis greatly increases the likelihood that an erroneous conclusion will be reached regarding the effectiveness of the procedure under study.',
      },
      {
        t: 'Low prevalence of carotid artery stenosis',
        why: 'The prevalence of a condition can have an effect on certain statistical measures, particularly on positive predictive value, which correlates directly with prevalence.\nPositive predictive value is defined as true positives / (true positives + false positives) and is decreased when the prevalence of a disease or condition under study is rare.\nThe prevalence of carotid artery stenosis has no bearing on the ability of the study in question to detect a difference in treatment outcomes among two groups of patients who have carotid artery stenosis.',
      },
      {
        t: 'Low statistical power',
        why: 'Statistical power is the ability of the study to detect a difference between groups if one exists.\nPower may be influenced by various factors, including baseline incidence of the outcome under study, population variance, the magnitude of the treatment effect, and the likelihood of type I and type II errors.\nOne of the most common causes of low statistical power is small sample size.\nThe study in this example has a large sample size of 3000 patients, which is likely adequate for detecting a difference if one exists.',
      },
      {
        t: 'Misclassification of stroke',
        why: 'The incorrect designation or definition of patient characteristics or outcomes can lead to misclassification bias.\nFor example, patients may be incorrectly classified as having high-grade carotid stenosis when their carotid stenosis is not actually as severe, or patients with transient ischemic attack may be classified as having a stroke.\nMost clinical studies employ rigorous definitional criteria to avoid this form of bias.\nThe example scenario does not provide any specific evidence that misclassification has occurred.\nIn contrast, the exclusion of patients who died during surgery provides clear evidence of a methodologic issue relating to lack of ITT analysis.',
      },
      {
        t: 'Observation bias',
        why: 'Observation bias occurs due to discrepancies between what is observed or recorded by the investigator and what is actually present.\nThis form of bias can occur due to investigator expectations or hopes regarding the treatment under study.\nBlinding mechanisms, use of placebos, and analysis of inter-observer variability can help to reduce observation bias.\nWhile observation bias may occur in a study where a new treatment is being evaluated, the most obvious issue with the example scenario is exclusion of some patients from analysis due to lack of ITT analysis.',
      },
    ],
    answer: 0,
    explain: [
      'The most obvious and potentially concerning issue with the study design is the lack of intention-to-treat (ITT) analysis.',
      'ITT analysis is a method of statistical analysis in which all subjects who are randomized within a study are included for analysis in the treatment group to which they were originally randomized, regardless of what treatment they eventually received.',
      'This differs from per-protocol analysis, in which subjects are analyzed according to the treatment actually received.',
      'In general, excluding randomized subjects from analysis introduces bias and decreases the prognostic benefits of randomization.',
      'ITT analysis is useful for preserving the integrity of randomization and for limiting the effects of certain forms of bias, particularly attrition bias, that may result from patients who did not receive treatment, received the wrong treatment, stopped treatment early, or dropped out from the study.',
      'In the example scenario, patients who die during surgery are excluded from analysis.',
      'Excluding these patients from analysis greatly increases the likelihood that an erroneous conclusion will be reached regarding the effectiveness of the procedure under study.',
    ],
    takeaway: 'Intention-to-treat (ITT) analysis is a method of statistical analysis in which all subjects who are randomized within a study are included for analysis in the treatment group to which they were originally randomized, regardless of what treatment they eventually received. In general, excluding randomized subjects from analysis introduces bias and decreases the prognostic benefits of randomization. ITT analysis is useful for preserving the integrity of randomization and for limiting the effects of certain forms of bias, particularly attrition bias.',
  },
  {
    id: '13-2-35',
    topic: 'Emergency Medicine',
    stem: 'A 25-year-old man is being observed in the emergency department after he was evacuated from a mountainous area while backpacking alone during a snowstorm. The wilderness search team found him 2 days after he lost his way. The patient was wearing wet clothing, and he was cold, confused, and hallucinating. Initial vital signs were pulse 40/min, respirations 8/min, and blood pressure 80/50 mm Hg. Inclement weather delayed helicopter access for 6 hours. Field treatment included removal of wet clothing, warming with layers of dry clothing and sleeping bags, and later administration of warm liquids. On arrival at the emergency department, the patient was alert, fully oriented, and shivering. Vital signs were core temperature 36.1°C (97.0°F), pulse 68/min, respirations 14/min, and blood pressure 100/70 mm Hg. The patient\'s feet were cold to the touch and mildly erythematous from ankle to midfoot. There were mixed erythematous and pale areas distally, as well as mild edema. There were several small blisters filled with bloody fluid over the proximal toes. Sensation was poor in both feet. No gangrene was present. The patient\'s feet were immersed in water with a temperature of 42.0°C to 44.0°C. Now, 6 hours later the patient reports severe pain in his feet. The feet are hyperemic to midfoot, with numbness to the ankles. Distally, his feet are pale and have more dark blebs. The patient is worried about his feet and asks what will happen.',
    ask: 'At this time it is most appropriate to tell him which of the following?',
    options: [
      {
        t: 'Further improvement will be rapid with full recovery expected',
        why: 'Further improvement will be rapid with full recovery expected and good recovery is likely, but a better determination cannot be made for 2 to 3 days are unlikely.\nThe patient\'s presentation is suggestive of vascular occlusion, as physical examination showed distal pallor and purpura.\nBased on this clinical presentation, subsequent tissue necrosis is likely.',
      },
      {
        t: 'Good recovery is likely but a better determination cannot be made for 2 to 3 days',
        why: 'Further improvement will be rapid with full recovery expected and good recovery is likely, but a better determination cannot be made for 2 to 3 days are unlikely.\nThe patient\'s presentation is suggestive of vascular occlusion, as physical examination showed distal pallor and purpura.\nBased on this clinical presentation, subsequent tissue necrosis is likely.',
      },
      {
        t: 'He is likely to require amputation of both feet',
        why: 'He is likely to require amputation of both feet cannot yet be determined.\nPositive prognostic indicators include restoration of blood flow to the midfoot and hyperemia at sites where blood flow has been restored.\nWhile this patient may develop wounds secondary to vascular occlusion at the affected sites, need for subsequent bilateral amputation cannot be determined at this time.',
      },
      {
        t: 'He will not require amputation but will have numbness for several weeks',
        why: 'He will not require amputation but will have numbness for several weeks cannot be determined.\nBased on this patient\'s presentation, it is uncertain if he will require delayed amputation.\nExamination and imaging may determine tissue viability in the subsequent weeks to months.\nAdditionally, numbness may occur with microvascular damage and edema but will require continued clinical monitoring.',
      },
      {
        t: 'His injury is severe but the extent of tissue loss cannot be determined',
        why: 'For patients with tissue necrosis, debridement or delayed amputation may be required.',
      },
    ],
    answer: 4,
    explain: [
      'This patient\'s injury is severe, but the extent of tissue loss cannot be determined in this case of frostbite.',
      'Frostbite is the result of skin and soft tissue exposure to severe, cold temperatures.',
      'Over time, vasoconstriction occurs in the affected skin leading to decreased blood flow to the areas of involvement.',
      'As the temperature of the skin drops, hyperviscous blood forms microthrombi and microvascular injury occurs.',
      'Sites at highest risk for frostbite include the ears, nose, mouth, and distal extremities.',
      'In extreme temperatures, frostbite may occur within minutes to hours.',
      'Predisposing risk factors include peripheral vascular disease, smoking history, and Raynaud phenomenon.',
      'Frostbite injury may cause irreversible injury at sites of microvascular thrombosis and reversible injury at sites where there is stasis but not occlusion of blood flow.',
      'Management includes removal of patients from cold exposure and rewarming of the affected tissue.',
      'Patients may require adequate pain control during rewarming.',
      'Extent of frostbite injury may take hours to days to fully assess.',
      'Local wound care to prevent soft tissue infection is recommended for patients who develop frostbite.',
      'For patients with tissue necrosis, debridement or delayed amputation may be required.',
    ],
    takeaway: 'Frostbite is caused by cold injury and is associated with vasoconstriction of affected tissues, vascular stasis, and the development of microthrombi. Common sites of frostbite include the ears, nose, mouth, and distal extremities. Initial strategies in the management of frostbite include elimination of cold exposure and rewarming of the affected tissues. Clinical monitoring of affected areas and imaging may be used to assess tissue viability. Local wound care to prevent secondary infection, tissue debridement, or delayed amputation may be necessary in the management of frostbite.',
  },
  {
    id: '13-2-36',
    topic: 'Cardiology / Infectious Disease',
    stem: 'A 37-year-old woman comes to the emergency department because of fever and shortness of breath for 4 days. She has a history of intravenous drug use. Her temperature is 39°C (102.2°F), and blood pressure is 160/60 mm Hg. Examination shows splinter hemorrhages under several fingernails. A grade 2/6, high-pitched, decrescendo diastolic murmur is heard at the third left intercostal space.',
    ask: 'Which of the following is the most likely cause of these findings?',
    options: [
      {
        t: 'Aortic insufficiency',
        why: 'This patient has an early diastolic decrescendo murmur best heard at the third intercostal space that is characteristic of **aortic insufficiency**.',
      },
      {
        t: 'Aortic stenosis',
        why: 'Aortic stenosis presents with a crescendo-decrescendo systolic murmur, best heard at the upper right sternal border and radiates to the carotid arteries.\nAortic stenosis classically occurs secondary to age-related fibrotic and calcific changes of the valve, but it can occur earlier in life in cases of bicuspid aortic valve or chronic rheumatic disease.',
      },
      {
        t: 'Atrial septal defect',
        why: 'Atrial septal defect results in a left-to-right shunt with abnormal flow of blood from the left atrium to the right atrium.\nThis increased stroke volume of the right ventricle results in delayed closure of the pulmonic valve, which presents as a fixed, split Sp, and low-grade physiologic ejection murmur on cardiac auscultation.',
      },
      {
        t: 'Coarctation of the aorta',
        why: 'Coarctation of the aorta often presents in childhood with hypertension in an upper extremity and a systolic murmur.\nIt is associated with weak pulses and relatively decreased blood pressure in the) lower extremities.',
      },
      {
        t: 'Mitral insufficiency',
        why: 'Mitral insufficiency typically presents with a holosystolic murmur best heard in the left fourth or fifth intercostal space along the midclavicular line with radiation to the left axilla.\nIt is often associated with mitral valve prolapse, endocarditis, acute rheumatic fever, and prior myocardial infarction.',
      },
      {
        t: 'Mitral stenosis',
        why: 'Mitral stenosis is classically heard as an opening snap followed by a diastolic rumble, which is loudest over the cardiac apex, and radiates to the axilla.\nIf severe enough, it can result in left atrial enlargement, cardiogenic pulmonary edema, and arrhythmias such as atrial fibrillation and flutter.\nA history of rheumatic fever is the most common cause.',
      },
      {
        t: 'Pulmonic stenosis',
        why: 'Pulmonic stenosis presents with a systolic murmur best heard in the second left intercostal region, which is also often crescendo-decrescendo, though quieter and with less radiation to the lower neck because of the lower pressure in the pulmonary circulation.\nThis is typically seen in the setting of Tetralogy of Fallot.',
      },
    ],
    answer: 0,
    explain: [
      'This patient with fever, dyspnea, a new cardiac murmur, and history of intravenous drug use has a presentation consistent with bacterial endocarditis.',
      'Bacterial endocarditis refers to acute or subacute bacterial infection of the cardiac valvular endocardium, most commonly from infection with Staphylococcus aureus (acute) and/or viridans group Streptococcal species (subacute).',
      'It can present with an array of symptoms, most commonly fever, new cardiac murmur, anemia, glomerulonephritis, Roth spots, Osler nodes, and splinter hemorrhages in the nail beds and conjunctiva.',
      'Risk factors for infection include prior valvular damage (eg, rheumatic heart disease), intravenous drug use, immunosuppression, prosthetic cardiac valves, and congenital heart disease.',
      'Intravenous drug use is a risk factor for infective endocarditis and valvular dysfunction caused by nonsterile injection of material into the venous system.',
      'Though left-sided infective endocarditis is generally more common, the tricuspid valve is most involved in the setting of intravenous drug use.',
      'This patient has an early diastolic decrescendo murmur best heard at the third intercostal space that is characteristic of **aortic insufficiency**.',
    ],
    takeaway: 'Intravenous drug use is a risk factor for bacterial endocarditis. Patients classically present with fever, dyspnea, and a new murmur. Aortic insufficiency presents with a decrescendo diastolic murmur best heard at the third intercostal space on the right.',
  },
  {
    id: '13-2-37',
    topic: 'Biostatistics',
    stem: 'Ameta-analysis is conducted of five randomized, blinded, placebo-controlled clinical trials to assess the effectiveness of prophylactic antibiotic use prior to IUD insertion. The number of participants in each trial ranges from 22 to 58. Trials V and W use oral doxycycline. Trials X, Y, and Z use oral clindamycin. The outcome of all trials is the development of postprocedural infection. The results are shown in the graph.',
    image: {
      src: '/nbme/13/s2q37.jpg',
      alt: 'Forest plot: relative risk of infection by trial',
    },
    ask: 'On the basis of these data, which of the following is the most accurate conclusion regarding prophylactic antibiotic use prior to |UD insertion?',
    options: [
      {
        t: 'Clindamycin is more effective than doxycycline for decreasing the risk for postprocedural infection',
        why: 'The forest plot provided could allow such a conclusion to be drawn if the confidence intervals for trials X, Y, and Z (which used clindamycin) did not overlap with those of trials V and W (which used doxycycline).\nHowever, all the trials have overlapping confidence intervals, suggesting that their outcomes were not significantly different from each other.\nDoxycycline being more effective than clindamycin for decreasing the risk for postprocedural infection is incorrect for the same reason.',
      },
      {
        t: 'Doxycycline is more effective than clindamycin for decreasing the risk for postprocedural infection',
        why: 'The forest plot provided could allow such a conclusion to be drawn if the confidence intervals for trials X, Y, and Z (which used clindamycin) did not overlap with those of trials V and W (which used doxycycline).\nHowever, all the trials have overlapping confidence intervals, suggesting that their outcomes were not significantly different from each other.\nDoxycycline being more effective than clindamycin for decreasing the risk for postprocedural infection is incorrect for the same reason.',
      },
      {
        t: 'Itis associated with a statistically significant decreased risk for postprocedural infection',
        why: 'While a trend toward decreased risk for postprocedural infection was observed, with most of the trials resulting in a relative risk less than 1.00, the confidence interval of the meta-analysis overlaps the line of null effect, suggesting that this result was not statistically significant and may have occurred due to random chance.',
      },
      {
        t: 'It results in the same risk for postprocedural infection as placebo',
        why: 'It results in the same risk for postprocedural infection as placebo is not an accurate interpretation of the results.\nWhen the confidence interval crosses the line of null effect, it implies that there is no statistically significant difference as a result of the studied intervention and that the true result may lie anywhere within the confidence interval, including an increased, decreased, or identical relative risk.\nWhile it is possible that the relative risk is identical, the inclusion of the null line within the confidence interval does not confirm that this is the case.',
      },
      {
        t: 'The observed difference between drug and placebo may be due to random chance',
        why: 'In this example, the meta-analysis observed results that trended toward a reduced risk for postprocedural infection; however, this result was not statistically significant and therefore may have occurred due to random chance.',
      },
    ],
    answer: 4,
    explain: [
      'While randomized controlled trials form the gold standard of medical research and generate more powerful evidence than other forms of observational or descriptive studies, they remain susceptible to error.',
      'A common form of error results from limitations in the number of study participants, which in turn limits statistical power, the ability of the study to detect a difference between groups if one exists.',
      'When the power of a study is increased, the incidence of a type Il error decreases.',
      'A type II error occurs when a study shows no difference between the null and alternative hypotheses, when in fact, a difference exists.',
      'The type II error rate is calculated by subtracting the power from 100%.',
      'A meta-analysis is a form of study in which statistical analysis is performed to combine the results of multiple studies addressing the same question.',
      'Meta-analysis is useful for overcoming limitations of the constituent studies within the meta-analysis.',
      'By pooling the results of multiple studies, meta-analyses reduce the risk for type II error due to the smaller sample sizes within each constituent randomized controlled trial.',
      'However, meta-analyses are susceptible to their own errors, primarily related to inclusion criteria, statistical methods, and the errors of constituent studies.',
      'The meta-analysis in this example provides a forest plot, which is a commonly used method of summarizing the results of multiple studies in a single graphical representation.',
      'The diamond shapes in the diagram represent measures of the effect observed in each individual study, bounded by confidence intervals represented as horizontal lines.',
      'The vertical line in the center of the plot represents the line of null effect.',
      'When the confidence interval crosses or includes the line of null effect, it implies that the observed result was not statistically significant and may include the null value.',
      'In this example, the meta-analysis observed results that trended toward a reduced risk for postprocedural infection; however, this result was not statistically significant and therefore may have occurred due to random chance.',
    ],
    takeaway: 'A meta-analysis is a form of study in which statistical analysis is performed to combine the results of multiple studies addressing the same question. Meta-analysis is useful for overcoming limitations of the constituent studies within the meta-analysis. By pooling the results of multiple studies, meta-analyses reduce the risk for type II error due to the smaller sample sizes within each constituent randomized controlled trial. The vertical line in the center of a forest plot represents the line of null effect. When the confidence interval crosses or includes the line of null effect, it implies that the observed result was not statistically significant and may include the null value; therefore, any observed effect may have occurred due to random chance.',
  },
  {
    id: '13-2-38',
    topic: 'Patient Safety',
    stem: 'An 82-year-old woman is disoriented 6 hours after undergoing a total abdominal hysterectomy and bilateral salpingo-oophorectomy under general anesthesia for endometrial cancer. She was placed on patient-controlled analgesia with hydromorphone postoperatively. Nine years ago, she underwent lumpectomy and axillary dissection followed by radiation therapy for stage I breast cancer. Other medical history includes hypothyroidism, hypertension, and hypercholesterolemia. Her pulse is 72/min, respirations are 7/min, and blood pressure is 127/62 mm Hg. During the examination, the patient stops breathing. The physician calls the rapid response (Code Blue) team. Intravenous administration of naloxone is begun; the patient\'s condition improves, and her respirations increase to 22/min.',
    ask: 'Which of the following is the most appropriate course of action by the hospital staff?',
    options: [
      {
        t: 'Advise the risk-management committee to prepare for possible litigation',
        why: 'Advise the risk-management committee to prepare for possible litigation would be premature.\nThe patient-centered step of determining the cause of the adverse event is the most urgent task at hand.\nInvolving the risk-management committee should occur later.\nFurther, it is unlikely that this patient will pursue a lawsuit, especially if any medical error is disclosed to the patient, since permanent injury to the patient is unlikely.',
      },
      {
        t: 'Conduct a root cause analysis of this event',
        why: 'To determine the factors contributing to the adverse event, the physician should conduct a root cause analysis (RCA) of the event.',
      },
      {
        t: 'Evaluate the nursing staff\'s knowledge of patient-controlled analgesia',
        why: 'Evaluate the nursing staff\'s knowledge of patient-controlled analgesia and review the attending surgeon\'s use of patient-controlled analgesia presume error on the part of an individual.\nHowever, the root cause of this patient\'s opioid toxicity has not yet been identified.\nPer the principles of RCA, systems-level causes (eg, lack of standardized opioid administration procedures) are the root of most adverse events.\nAs such, educational interventions targeted at individuals are less likely to help.',
      },
      {
        t: 'Require physicians to review use of pain medications by patients during prior hospitalizations',
        why: 'Require physicians to review use of pain medications by patients during prior hospitalizations presumes that a patient-level factor (eg, abuse of opioid medication) caused the adverse event.\nHowever, the root cause has not yet been identified.\nPer the principles of RCA, systems-level causes (eg, lack of standardized opioid administration procedures) rather than individual-level causes are the root of most adverse events.',
      },
      {
        t: 'Review the attending surgeon\'s use of patient-controlled analgesia',
        why: 'Evaluate the nursing staff\'s knowledge of patient-controlled analgesia and review the attending surgeon\'s use of patient-controlled analgesia presume error on the part of an individual.\nHowever, the root cause of this patient\'s opioid toxicity has not yet been identified.\nPer the principles of RCA, systems-level causes (eg, lack of standardized opioid administration procedures) are the root of most adverse events.\nAs such, educational interventions targeted at individuals are less likely to help.',
      },
    ],
    answer: 1,
    explain: [
      'This patient appears to have received too much hydromorphone, but the underlying cause of this adverse event is unclear.',
      'To determine the factors contributing to the adverse event, the physician should conduct a root cause analysis (RCA) of the event.',
      'RCA involves determining the core systems-level issue(s) that leads to the chain reaction of events that culminate in the adverse event.',
      'There are several RCA strategies, including creating a timeline, surveying the controls in place that may have failed, and completing a risk tree analysis where the impact of each event is considered.',
      'Regardless of strategy, a typical RCA involves assembling a multidisciplinary team and meeting with this team regularly for a period.',
      'This team works to define and analyze the problem to design a set of corrective actions based on the analysis.',
    ],
    takeaway: 'Root cause analysis (RCA) involves determining the core systems-level issue(s) that leads to an adverse event. There are several RCA strategies, including creating a timeline, surveying the controls in place that may have failed, and completing a risk tree analysis where the impact of each event is considered. Rather than presuming the cause of an adverse event, RCA involves assembling a multidisciplinary team to define and analyze the problem and design a set of corrective actions based on the analysis.',
  },
  {
    id: '13-2-39',
    topic: 'Gastroenterology / Oncology',
    stem: 'A 57-year-old woman comes to the physician because of a 3-month history of a nonproductive cough and intermittent flushing of her face and neck. The flushing occurs three times daily and lasts approximately 30 minutes; it is not associated with eating or drinking. Ten years ago, she underwent a cholecystectomy for cholelithiasis. She takes no medications. Her last menstrual period was 5 years ago. She does not smoke or drink alcohol. Her temperature is 36.9°C (98.4°F), pulse is 92/min, respirations are 12/min, and blood pressure is 100/60 mm Hg. Examination shows no abnormalities. An x-ray of the chest shows a 3-cm mass in the left upper lobe.',
    ask: 'An increased serum concentration of which of the following substances is most likely to contribute to this patient\'s symptoms?',
    options: [
      {
        t: 'ADH (vasopressin)',
        why: 'ADH (vasopressin) is not generally associated with flushing episodes.\nIncreased ADH concentration presents with hyponatremia in the setting of syndrome of inappropriate antidiuretic hormone (SIADH) secretion.\nIt is known to occur in the setting of paraneoplastic lung cancer.',
      },
      {
        t: 'Cortisol',
        why: 'Cortisol and norepinephrine can cause episodes of flushing.\nHowever, the patient would also likely have increased blood pressure and pulse, which are not present.\nCortisol may be increased in Cushing syndrome, which also presents with truncal obesity and hyperglycemia.\nExcess norepinephrine may be secreted in pheochromocytoma, a rare adrenal tumor, which more often presents with episodic tachycardia, hypertension, anxiety, and diaphoresis.',
      },
      {
        t: 'Follicle-stimulating hormone',
        why: 'Follicle-stimulating hormone (FSH) is a peptide hormone that is not known to be increased in carcinoid syndrome.\nThe concentration of FSH may be increased or decreased depending on the underlying pathologic state.\nA middle-aged patient with episodic flushing may be assumed to have menopausal symptoms.\nFlushing in menopause is generally in the context of hot flashes and most often occurs at specific times of the day.\nHowever, this patient also has a lung mass, which could not be attributed to a reproductive hormone abnormality.\nFSH concentration may be increased in menopausal patients as a result of diminished ovarian reserve and reduced negative feedback from estrogen and progesterone.',
      },
      {
        t: 'Histamine',
        why: 'However, other substances may include **histamine**, bradykinin, prostaglandins, substance P, and chromogranin, which can also contribute to symptoms.',
      },
      {
        t: 'Norepinephrine',
        why: 'Cortisol and norepinephrine can cause episodes of flushing.\nHowever, the patient would also likely have increased blood pressure and pulse, which are not present.\nCortisol may be increased in Cushing syndrome, which also presents with truncal obesity and hyperglycemia.\nExcess norepinephrine may be secreted in pheochromocytoma, a rare adrenal tumor, which more often presents with episodic tachycardia, hypertension, anxiety, and diaphoresis.',
      },
      {
        t: 'Parathyroid hormone',
        why: 'Parathyroid hormone (PTH) and thyroid-stimulating hormone (TSH) are not known to be secreted by carcinoid tumors and are not the reason for this patient\'s flushing episodes.\nDeviations in PTH may be associated with dysregulation of calcium or vitamin D (abnormalities do not generally present with flushing).\nTSH concentration may be increased or decreased depending on the patient\'s thyroid function.\nHyperthyroidism can present with flushing, sweating, and tachycardia, though the patient\'s lung mass is consistent with carcinoid syndrome.',
      },
      {
        t: 'Thyroid-stimulating hormone',
        why: 'Parathyroid hormone (PTH) and thyroid-stimulating hormone (TSH) are not known to be secreted by carcinoid tumors and are not the reason for this patient\'s flushing episodes.\nDeviations in PTH may be associated with dysregulation of calcium or vitamin D (abnormalities do not generally present with flushing).\nTSH concentration may be increased or decreased depending on the patient\'s thyroid function.\nHyperthyroidism can present with flushing, sweating, and tachycardia, though the patient\'s lung mass is consistent with carcinoid syndrome.',
      },
    ],
    answer: 3,
    explain: [
      'Carcinoid tumors are benign, slow-growing neuroendocrine tumors that can occur in various parts of the body, most commonly in the gastrointestinal tract, particularly the appendix.',
      'These tumors can produce hormones and vasoactive substances that are released into the bloodstream, causing symptoms of flushing, diarrhea, and shortness of breath.',
      'The substance most commonly produced by carcinoid tumors is serotonin.',
      'However, other substances may include **histamine**, bradykinin, prostaglandins, substance P, and chromogranin, which can also contribute to symptoms.',
      'Typical patient presentation includes episodic flushing, diarrhea, and occasionally, shortness of breath.',
      'However, most carcinoid tumors are not identified until they are metastatic.',
      'Gastrointestinal carcinoid tumors must metastasize beyond the liver to produce symptoms, as symptoms are negated when serotonin is broken down by the liver.',
      'However, in this patient\'s case where the tumor is in the lung (either a primary tumor or potentially a metastasis), symptoms are present.',
      'Diagnostic studies typically include urinary 5-hydroxyindoleacetic acid (5-HIAA) concentration measurement, which will generally be increased.',
      'Treatment options depend on the location and size of the tumor, whether it has metastasized, and the overall health of the patient.',
      'Typical treatment options include surgery, radiation therapy, and chemotherapy.',
    ],
    takeaway: 'Carcinoid tumors are neuroendocrine tumors commonly found in the gastrointestinal tract that secrete substances including serotonin, histamine, bradykinin, prostaglandins, substance P, and chromogranin. Common symptoms are flushing, diarrhea, shortness of breath, and abdominal pain. Treatment for carcinoid tumors typically includes surgery, radiation, or chemotherapy.',
  },
  {
    id: '13-2-40',
    topic: 'Gastroenterology',
    stem: 'A 72-year-old man comes to the physician because of a 4-year history of nonproductive chronic cough. The cough primarily occurs during eating or drinking; he has frequently coughed up undigested food and pills. He has not had nausea or vomiting or the sensation of food stuck in his throat. He has required admission to the hospital twice during the past 2 years for treatment of aspiration pneumonia. He has arthritis and hypercholesterolemia. His only medication is lovastatin. He does not smoke cigarettes or drink alcohol. Vital signs are within normal limits. During the examination, he is coughing continuously. Examination shows no abnormalities except for a grade 2/6 systolic murmur.',
    ask: 'Which of the following is the most likely diagnosis?',
    options: [
      {
        t: 'Carcinoma of the esophagus',
        why: 'Carcinoma of the esophagus typically presents with progressive dysphagia.\nPatients typically have a history of weight loss with worsening dysphagia that initially begins with solids and eventually progresses to include liquids as the mass enlarges.\nThis patient does not have clear risk factors for esophageal carcinoma, making pharyngoesophageal diverticulum more likely.',
      },
      {
        t: 'Gastroesophageal reflux disease',
        why: 'Gastroesophageal reflux disease, or GERD, is a common condition that presents with epigastric or chest discomfort, often in association with the consumption of a large meal or trigger food such as an acidic beverage, fatty food, coffee, chocolate, or tomato.\nIt is often worse with supine positioning.\nPatients with GERD typically do not have regurgitation of undigested food on presentation, making pharyngoesophageal diverticulum more likely.',
      },
      {
        t: 'Lower esophageal (Schatzki) ring',
        why: 'Lower esophageal (Schatzki) ring is a circumferential band of tissue that partially occludes the esophageal lumen and will appear as a thin, ringed defect ona barium esophagogram.\nPatients typically present with intermittent dysphagia to solids.\nRegurgitation of undigested food is uncommon in cases of lower esophageal ring, making pharyngoesophageal diverticulum more likely.',
      },
      {
        t: 'Pharyngoesophageal (Zenker) diverticulum',
        why: 'This patient is presenting with a 4-year history of symptoms with frequent coughing up of undigested food and pills, making pharyngoesophageal diverticulum the most likely diagnosis.',
      },
      {
        t: 'Transfer dysphagia',
        why: 'Transfer dysphagia, also known as oropharyngeal dysphagia, is difficulty with the initiation of swallowing.\nPresentation typically includes coughing, choking, drooling, or regurgitation during the act of swallowing.\nBecause this patient is presenting with a cough that frequently produces undigested food, pharyngoesophageal diverticulum is the most likely cause of these symptoms.',
      },
    ],
    answer: 3,
    explain: [
      'A **pharyngoesophageal (Zenker) diverticulum** occurs because of an uncoordinated swallowing mechanism, which results in muscle spasms of the cricopharyngeus, leading to the formation of a pulsion diverticula as the wall of the hypopharynx and superior esophagus weakens.',
      'The diverticulum may be asymptomatic or may present initially with transient oropharyngeal dysphagia.',
      'When the diverticulum becomes larger, food, medications, or sputum may collect and result in halitosis, regurgitation of the diverticulum contents, or development of a neck mass.',
      'Diagnosis is typically made with a barium swallow examination, which shows barium collection within the diverticulum.',
      'The definitive treatment for a pharyngoesophageal diverticulum is surgery.',
      'This patient is presenting with a 4-year history of symptoms with frequent coughing up of undigested food and pills, making pharyngoesophageal diverticulum the most likely diagnosis.',
    ],
    takeaway: 'A pharyngoesophageal (Zenker) diverticulum occurs because of an uncoordinated swallowing mechanism, which results in muscle spasms of the cricopharyngeus. This leads to the formation of a pulsion diverticula as the wall of the hypopharynx and superior esophagus weakens. Patients may be initially asymptomatic or may present with dysphagia, including symptoms of halitosis, regurgitation of undigested food or pills, or the appearance of a neck mass. Diagnosis is made with barium swallow, which will show a collection of contrast within the diverticulum. A symptomatic pharyngoesophageal diverticulum is definitively treated with surgery.',
  },
  {
    id: '13-2-41',
    topic: 'Infectious Disease / HIV',
    stem: 'A 32-year-old woman comes to the physician for a follow-up examination to discuss test results regarding HIV infection. Laboratory studies 1 week ago.',
    labs: [
      ['showed:', '', 0],
      ['HIV antibody test', 'positive', 1],
      ['HIV Western blot assay', 'positive', 1],
      ['CD4+ T-lymphocyte count', '250/mm³ (Normal2500)', 1],
      ['Plasma HIV RNA viral load', '40,000 copies/mL', 1],
    ],
    stem2: 'The patient feels well and is asymptomatic. She is sexually active with multiple male partners; they use condoms inconsistently. Vital signs are within normal limits. Examination shows scattered enlarged lymph nodes in the neck and groin area.',
    ask: 'The most appropriate next step is prophylaxis against which of the following organisms?',
    options: [
      {
        t: 'Cytomegalovirus',
        why: 'Cytomegalovirus, or CMV, prophylaxis is rarely indicated in patients with HIV infection, even in AIDS, though it is a known opportunistic infection at CD4+ counts less than 50/mm³. CMV prophylaxis is not indicated in this patient with a CD4+ count of 250/mm°.',
      },
      {
        t: 'Mycobacterium avium complex',
        why: 'Mycobacterium avium complex is a nontuberculous, gram-positive, acid-fast bacillus that can cause severe disease in patients with AIDS.\nSymptoms may be nonspecific with fever, night sweats, fatigue, and weight loss, or with focal lymphadenitis.\nThe risk for infection is inversely related to CD4+ count, and prophylaxis with azithromycin is indicated when the CD4+ count is less than 50/mm*.',
      },
      {
        t: 'Pneumocystis jiroveci',
        why: 'Pneumocystis jirovecii is an opportunistic, yeast-like fungal organism that can cause pneumonia in immunocompromised patients, particularly those with HIV infection and CD4+ counts below 200/mm³. Trimethoprim-sulfamethoxazole (TMP-SMX) is the first-line agent for prophylaxis in susceptible patients; however, this patient\'s CD4+ count is above 200/mm³.',
      },
      {
        t: 'Streptococcus pneumoniae',
        why: 'Patients with newly diagnosed HIV infection should receive prophylaxis against various strains of **Streptococcus pneumoniae** with both the 23-valent pneumococcal vaccine (PPSV23) and the pneumococcal conjugate vaccine (PCV13).',
      },
      {
        t: 'Toxoplasma gondii',
        why: 'Toxoplasma gondii is a spirochete that can reactivate in susceptible hosts.\nProphylaxis with TMP-SMX is only indicated in patients with positive antibodies (indicating prior exposure and potential latent infection) and CD4+ counts less than 100/mm³.',
      },
    ],
    answer: 3,
    explain: [
      'Patients with newly diagnosed HIV infection should receive prophylaxis against various strains of **Streptococcus pneumoniae** with both the 23-valent pneumococcal vaccine (PPSV23) and the pneumococcal conjugate vaccine (PCV13).',
      'The PCV13 vaccine is typically given first, followed by the PPSV23 vaccine.',
      'The physician should also recommend yearly influenza vaccination and hepatitis B virus surface antibody testing for this patient.',
    ],
    takeaway: 'Patients with newly diagnosed HIV infection should receive prophylaxis against Streptococcus pneumoniae with both pneumococcal vaccines.',
  },
  {
    id: '13-2-42',
    topic: 'Psychiatry',
    stem: 'A 72-year-old woman with hypertension comes to the office because of a 1-day history of episodes of shaking of her arms and legs. She has no other history of serious illness. Her only medication is hydrochlorothiazide. Her pulse is 74/min, and blood pressure is 128/82 mm Hg. Physical examination shows rhythmic, rapid, coarse shaking of all extremities, which the patient is able to suppress when asked to do so by the physician. There is no cogwheel rigidity, bradykinesia, or masked facies. Mental status examination shows a worried mood and constricted affect. She recalls two of three objects after 5 minutes.',
    ask: 'Which of the following is the most likely clinical course for this patient\'s illness?',
    options: [
      {
        t: 'Development of a cerebral infarction',
        why: 'Development of a cerebral infarction is typically caused by thromboembolism or blood vessel rupture.\nCerebral infarctions manifest as a neurologic deficit related to the affected part of the brain.\nHypertension is a risk factor.\nHowever, this patient\'s generalized tremor cannot be traced to damage to a localized part of the brain.',
      },
      {
        t: 'Development of a seizure disorder',
        why: 'Development of a seizure disorder is unlikely in this patient.\nGeneralized shaking, or tonic-clonic activity, is correlated with diffuse electrical activity across the brain, which typically causes decreased consciousness.\nHowever, this patient maintains awareness during her shaking movements and can consciously suppress the symptoms, which is inconsistent with epileptic activity.',
      },
      {
        t: 'Progression to dementia, Alzheimer type',
        why: 'Progression to dementia, Alzheimer type presents with progressive cognitive decline that starts with short-term memory loss and impairment of visuospatial abilities and culminates in the inability to perform basic activities of daily living.\nThis patient\'s short-term recall deficit is not clinically significant.\nAdditionally, generalized shaking is inconsistent with dementia, Alzheimer type.',
      },
      {
        t: 'Progression to Parkinson disease',
        why: 'Progression to Parkinson disease typically presents with muscle rigidity, bradykinesia, resting tremor, and postural instability, along with dementia late in the disease course.\nThe tremor observed in this patient is an intention tremor rather than a resting tremor, and physical examination does not disclose any other signs of Parkinson disease.',
      },
      {
        t: 'Resolution of symptoms within the next few weeks',
        why: 'Most patients\' symptoms resolve within a few weeks.',
      },
    ],
    answer: 4,
    explain: [
      'Conversion disorder involves neurologic symptoms, such as sensory, motor, or cognitive dysfunction, that are not fully explained by objective findings on physical examination or imaging studies.',
      'This patient\'s suppressible tremor is inconsistent with structural neurologic damage.',
      'Her difficulty with short-term recall is consistent with normal aging or anxiety.',
      'Though the symptoms disrupt daily life, patients with conversion disorder may or may not be preoccupied with their symptoms.',
      'Conversion disorder is postulated to represent the subconscious conversion of intolerable emotional distress into physical symptoms, supported by this patient\'s worried mood.',
      'Psychiatric comorbidities such as depression are common but not present in all patients.',
      'Physicians should conduct a thorough history and physical examination and obtain laboratory and imaging studies to evaluate for medical or neurologic disease that may explain or partially explain the symptoms.',
      'Treatment of conversion disorder involves education about the diagnosis, physical therapy, and cognitive-behavioral therapy.',
      'Prognosis is good.',
      'Most patients\' symptoms resolve within a few weeks.',
    ],
    takeaway: 'Conversion disorder involves neurologic symptoms, such as sensory or motor dysfunction, that are not fully explained by objective findings on physical examination or imaging studies. Suppressibility of movements is a physical examination feature that supports a functional neurologic disorder diagnosis. Most patients\' symptoms resolve within a few weeks.',
  },
  {
    id: '13-2-43',
    topic: 'Urology / Geriatrics',
    stem: 'A 68-year-old woman, gravida 2, para 2, comes to the clinic because of a 3-week history of progressive loss of urine control. She says that when she has the urge to void, she sometimes has urine loss before she reaches the bathroom. She now wears absorbent pads daily. She has hypertension well controlled with hydrochlorothiazide and enalapril and osteoarthritis treated with naproxen. Vital signs are within normal limits. Physical examination, including pelvic examination, shows no abnormalities.',
    ask: 'Which of the following is the most appropriate next step in management?',
    options: [
      {
        t: 'Addition of vaginal estradiol to the medication regimen',
        why: 'Addition of vaginal estradiol to the medication regimen could be an appropriate choice in the setting of incontinence caused by stress or urge in a menopausal or hypoestrogenemic patient.\nIt could jointly be used to treat vaginal atrophy or dryness.\nThis patient\'s pelvic examination shows no evidence of atrophy or dryness, nor common findings of pelvic floor weakness such as cystocele.',
      },
      {
        t: 'Initiation of oxybutynin',
        why: 'Oxybutynin is an antimuscarinic medication used to treat urge incontinence from an overactive bladder and detrusor instability.\nWhile this patient does have signs of urge incontinence, she requires further workup with urinalysis to evaluate whether there is a secondary cause of urge incontinence.\nOxybutynin can be initiated in patients with known neurologic disorders causing urge incontinence or idiopathic urge incontinence.',
      },
      {
        t: 'Placement of a pessary',
        why: 'Placement of a pessary is used in the treatment of stress incontinence.\nStress urinary incontinence presents with the leakage of urine with increased intraabdominal pressure.\nThis condition is most common in multigravid patients due to weakness of the pelvic floor muscles and the subsequent loss of proximal support of the urethra.\nThis causes inferior displacement of the vesicourethral junction and hypermobility of the urethra with abdominal pressure.\nThis patient\'s urinary leakage is not related to increased intraabdominal pressure, making stress incontinence less likely.',
      },
      {
        t: 'Renal ultrasonography',
        why: 'Renal ultrasonography is useful for detecting abnormalities of the kidneys and ureters, such as with urinary tract obstruction, nephrolithiasis, or overflow incontinence.\nOverflow incontinence can be caused by underactive or flaccid detrusor muscles or bladder outlet obstruction.\nThe resulting urinary retention is evidenced by an increased post-void residual bladder volume.\nThis leads to hydroureter and hydronephrosis, which can be evaluated with kidney ultrasonography.\nThis patient\'s symptoms are more consistent with urge, not overflow, incontinence.\nWhile kidney ultrasonography can be helpful in evaluation of a patient with recurrent urinary tract infections, this patient should first get a urinalysis.',
      },
      {
        t: 'Switching from hydrochlorothiazide to amlodipine',
        why: 'Switching from hydrochlorothiazide to amlodipine would not be appropriate, as hydrochlorothiazide is not likely causing acute urinary changes and may worsen blood pressure control in this patient.\nHydrochlorothiazide and other thiazide diuretics (eg, chlorthalidone) inhibit sodium-chloride reabsorption in the distal convoluted tubule by inhibiting the action of the sodium-chloride cotransporter channel.\nThey are first-line therapies for the treatment of hypertension.\nThis patient\'s hypertension is well-controlled with hydrochlorothiazide and there have been no changes to her pharmacotherapy regimen, so it is not likely causing acute urinary symptoms.',
      },
      {
        t: 'Urinalysis',
        why: 'For this patient, **urinalysis** is the most appropriate next step.',
      },
    ],
    answer: 5,
    explain: [
      'Urge incontinence most commonly occurs because of detrusor hyperreflexia or overactivity.',
      'It typically presents with the urge to urinate followed by the leakage of a variable amount of urine.',
      'Physical examination and laboratory studies will show no abnormalities.',
      'Post-void urinary bladder residual volumes will also be normal.',
      'It is most commonly associated with neurologic disorders (eg, multiple sclerosis, spinal stenosis, spinal cord injuries) but may also be idiopathic.',
      'Treatment of idiopathic urge incontinence includes strengthening the pelvic floor, weight loss, minimizing caffeine and alcoholic beverage intake, bladder training or timed voiding, and antimuscarinic agents (eg, oxybutynin).',
      'When evaluating urinary incontinence, however, it is important to rule out an associated urinary tract infection or other pathology, especially when the urinary incontinence is new in onset.',
      'For this patient, **urinalysis** is the most appropriate next step.',
      'Microscopic hematuria in cases of urge incontinence could, for example, be a sign of bladder malignancy.',
      'Pyuria could indicate urge incontinence from a urinary tract infection.',
    ],
    takeaway: 'Urge incontinence presents with urinary urgency and leakage of variable amounts of urine often because of detrusor hyperreflexia or overactivity, most commonly in the setting of neurologic disorders, although it can be idiopathic. Urinalysis is necessary in the diagnosis of urge incontinence to evaluate for a secondary cause, such as infection or malignancy.',
  },
  {
    id: '13-2-44',
    topic: 'Gynecology',
    stem: 'A 49-year-old woman comes to the physician because she has not had a menstrual period for 9 months. She has not had vaginal dryness or hot flashes. She has no history of serious illness or abnormal Pap smears. She has had a levonorgestrel IUD in place for 4 years. Her last visit to a physician was 3 years ago. She is 152 cm (5 ft) tall and weighs 54 kg (120 lb); BMI is 23 kg/m². Her blood pressure is 145/95 mm Hg. Physical examination shows no other abnormalities. On pelvic examination, the IUD string cannot be seen at the cervical os.',
    ask: 'Which of the following is the most appropriate next step in management?',
    options: [
      {
        t: 'Measurement of serum follicle-stimulating hormone concentration',
        why: 'Measurement of serum follicle-stimulating hormone concentration can be used as a confirmatory test for menopause, although menopause is frequently diagnosed clinically.\nThe concentration of follicle-stimulating hormone increases in menopause as the absence of ovarian estrogen production prevents the normal negative feedback mechanism from controlling its secretion.\nMenopause commonly presents with vaginal atrophy, hot flashes, and night sweats—symptoms that this patient does not have.\nWhile she is at an appropriate age to develop menopause, it is important to first rule out pregnancy before evaluating for menopause.',
      },
      {
        t: 'Pelvic CT scan to localize the IUD',
        why: 'Pelvic CT scan to localize the IUD is not the most appropriate next step in the management of this patient.\nWhile a CT scan would be able to localize whether the IUD is still in the uterine cavity or displaced into the abdomen, IUD placement is initially evaluated by transvaginal ultrasonography.\nAdditionally, it would be important to rule out pregnancy prior to completing a CT scan in this patient.\nIf she were pregnant, the radiation associated with the CT scan could be harmful to the fetus.',
      },
      {
        t: 'Reassurance only',
        why: 'Reassurance only would be inappropriate.\nWith 9 months of amenorrhea in the absence of reliable contraception, this patient is at increased risk for unplanned pregnancy.\nFailure to identify a pregnancy would prevent the patient from receiving appropriate prenatal care and put her at increased risk for peripartum complications.\nThus, a urine pregnancy test is the most appropriate next step in the management of this patient.\nA benign examination in a patient with a normal BMI and amenorrhea for 9 months would be unlikely.\nSigns of pregnancy would be expected unless it were newly present.\nNevertheless, a urine pregnancy test is the best first step.',
      },
      {
        t: 'Switching to an oral contraceptive',
        why: 'Switching to an oral contraceptive may be warranted after the initial evaluation.\nPrior to switching to an oral contraceptive, pregnancy should first be ruled out with a urine pregnancy test.\nShe should then have the location of her |UD determined with transvaginal ultrasonography, or if she is not pregnant, a CT scan of the pelvis.\nIf the IUD is still in the uterine cavity, switching to an oral contraceptive would not be necessary as the IUD would still be effective in preventing pregnancy.',
      },
      {
        t: 'Urine pregnancy test',
        why: 'The first step in the evaluation of a premenopausal or perimenopausal patient who presents with amenorrhea is a **urine pregnancy test**.',
      },
    ],
    answer: 4,
    explain: [
      'The most appropriate next step in the management of this patient presenting with amenorrhea and a possibly displaced IUD is a **urine pregnancy test**.',
      'Amenorrhea may be caused by pregnancy, menopause or premature ovarian failure, abnormalities or immaturity of the hypothalamic-pituitary-ovarian axis, inadequate nutrition, chromosomal abnormalities, and thyroid disorders.',
      'The first step in the evaluation of a premenopausal or perimenopausal patient who presents with amenorrhea is a urine pregnancy test.',
      'The other consideration in the diagnosis of this patient\'s amenorrhea is the onset of menopause given her age.',
      'Menopause is characterized by the lack of ovarian estrogen production, resulting in manifestations such as vaginal atrophy, hot flashes, and night sweats.',
      'Sleep disturbances and mood changes may also be present.',
      'However, pregnancy must be ruled out before making the clinical diagnosis of menopause, especially in this patient with unclear evidence of reliable contraception.',
    ],
    takeaway: 'Amenorrhea has a variety of causes, including pregnancy and menopause. The first and most important step in the evaluation of a premenopausal or perimenopausal patient presenting with amenorrhea is a urine pregnancy test, especially in the absence of reliable contraception. Menopause refers to the cessation of menses due to the depletion of ovarian follicles and is often associated with hot flashes, night sweats, mood changes, sleep disturbances, and vaginal atrophy. If amenorrhea is the only presenting symptom, diagnoses other than menopause should be thoroughly evaluated.',
  },
  {
    id: '13-2-45',
    topic: 'Neurology',
    stem: 'A 19-year-old man, who is a college freshman, comes to the student health center because of a 2-year history of intermittent headaches that have been occurring more frequently during the past 6 months and recently have caused him to miss several days of class. He says the headaches affect either the left or right side of his head, and begin with "sparkling lights" in his peripheral vision and sensitivity to light and sound. The headaches often are brought on by strong odors, hunger, and alcohol consumption. The headaches also are associated with nausea. The patient says he often tries to "sleep them off." The headaches previously occurred once every few months, but now he has as many as four headaches monthly. Acetaminophen has provided no relief. He has no history of serious illness and takes no other medications. Vital signs are within normal limits. Neurologic examination discloses no abnormalities.',
    ask: 'Daily use of which of the following medications is most appropriate to recommend to prevent or decrease the frequency of this patient\'s headaches?',
    options: [
      {
        t: 'Dihydroergotamine',
        why: 'Dihydroergotamine and sumatriptan act as serotonin agonists on the intracranial vasculature.\nThese are primarily used in the treatment of acute migraine symptoms.\nWhen used chronically, ergot medications may increase the frequency of migraine headaches.',
      },
      {
        t: 'Metoclopramide',
        why: 'Metoclopramide is a dopamine-2 receptor antagonist and muscarinic receptor agonist used to treat nausea and gastroparesis.\nIts dopamine-2 receptor antagonism can lead to parkinsonism and tardive dyskinesia.\nIt has no role in migraine management.',
      },
      {
        t: 'Oxycodone',
        why: 'Oxycodone is an opioid receptor agonist most commonly used for acute musculoskeletal or visceral pain.\nIt is not used in migraine treatment.\nIf overused, opioid agonists can lead to medication overuse headaches.',
      },
      {
        t: 'Propranolol',
        why: 'This includes β-adrenergic blocking drugs such as **propranolol** or metoprolol, antidepressants (eg, tricyclic antidepressants or serotonin-norepinephrine reuptake inhibitors), and anticonvulsants (eg, topiramate or valproate).',
      },
      {
        t: 'Sumatriptan',
        why: 'Dihydroergotamine and sumatriptan act as serotonin agonists on the intracranial vasculature.\nThese are primarily used in the treatment of acute migraine symptoms.\nWhen used chronically, ergot medications may increase the frequency of migraine headaches.',
      },
    ],
    answer: 3,
    explain: [
      'Migraine is a common condition that presents with recurrent primary headaches.',
      'Migraines are typically severe, unilateral, throbbing, and associated with nausea, vomiting, photophobia, and phonophobia.',
      'The pain is usually located behind or adjacent to the eye.',
      'Some patients additionally experience an aura before or during the headache, which may present with visual or sensory symptoms, such as transient vision loss followed by the perception of scintillating shapes or lines and/or paresthesia.',
      'Migraine triggers include stress, menstruation, weather changes, fasting, strong odors, and alcohol.',
      'Migraines are postulated to arise from deficient serotonin inhibition of descending pain pathways.',
      'Acute migraine treatment includes triptans (eg, serotonin 1B/1D agonists) and/or nonsteroidal anti-inflammatory drugs.',
      'For patients with disabling or frequent migraines, prophylactic treatment to reduce the frequency of migraine headaches is also recommended.',
      'This includes β-adrenergic blocking drugs such as **propranolol** or metoprolol, antidepressants (eg, tricyclic antidepressants or serotonin-norepinephrine reuptake inhibitors), and anticonvulsants (eg, topiramate or valproate).',
    ],
    takeaway: 'Migraines are typically unilateral and pulsating headaches that are associated with nausea, vomiting, photophobia, and phonophobia, and may also present with visual or sensory auras. In patients with severe or recurrent migraines, β-adrenergic blocking drugs such as propranolol, antidepressants, and anticonvulsants are commonly used to reduce the frequency of future migraine headaches. Nonsteroidal anti-inflammatory drugs and triptans are commonly used to abort acute migraine headaches.',
  },
  {
    id: '13-2-46',
    topic: 'Surgery / Trauma',
    stem: 'Apreviously healthy 9-year-old boy is brought to the emergency department because of acute pain and swelling around the right elbow since sliding into home plate during a baseball game 30 minutes ago. On arrival, his arm is splinted in newspaper and wrapped with duct tape. He is in acute distress. Examination of the right upper extremity shows edema and severe tenderness around the elbow. There is a distal right humeral deformity. Radial pulses are decreased on the right. X-rays of the right upper extremity show a transverse fracture of the right distal humeral metaphysis with posterior displacement of the distal fragment.',
    ask: 'This patient is at greatest risk for which of the following sequelae?',
    options: [
      {
        t: 'Acute osteomyelitis',
        why: 'Acute osteomyelitis is an infection of bone and bone marrow.\nOsteomyelitis typically presents acutely, subacutely, or chronically from direct inoculation or hematogenous spread.\nPatients characteristically have pain, difficulty bearing weight, and overlying erythema.\nThis patient is presenting after an acute trauma without description of an open or dirty wound.\nBecause a decreased radial pulse is disclosed, brachial artery injury is the most likely sequela.',
      },
      {
        t: 'Brachial artery injury',
        why: 'In this patient, a **brachial artery injury** is the most likely sequela because of the finding of a decreased radial pulse.',
      },
      {
        t: 'Fracture nonunion',
        why: 'Fracture nonunion is caused by incomplete bone repair after operative or nonoperative treatment.\nRisks for nonunion include unstable fracture patterns, infection, open fracture, or metabolic/endocrine abnormalities.\nBecause this patient has decreased radial pulse, the most likely sequela is brachial artery injury.',
      },
      {
        t: 'Growth plate injury',
        why: 'Growth plate injury can occur when a fracture affects the physis.\nThe physis is found between the metaphysis and epiphysis in pediatric patients.\nInjury to the growth plate can result in limb length discrepancies.\nFor this patient, imaging studies show a transverse fracture through the metaphysis which is proximal to the growth plate making a growth plate injury less likely.',
      },
      {
        t: 'Ulnar nerve entrapment',
        why: 'Ulnar nerve entrapment can occur with fractures affecting the medial epicondyle.\nSymptoms of ulnar nerve entrapment include weakness in many of the intrinsic hand muscles as well as numbness and tingling of the ring finger and small finger.\nBecause of the location of the fracture in this patient and the findings of decreased radial pulse, brachial artery injury is the most likely sequela of the fracture.',
      },
    ],
    answer: 1,
    explain: [
      'In the acute evaluation of extremity fracture, it is important to evaluate for signs of neurovascular compromise distal to the site of injury.',
      'The major structures adjacent to the distal humerus include the ulnar nerve posteriorly near the medial epicondyle, the brachial artery and median nerve in the midline anteriorly, and the radial nerve anterior to the lateral epicondyle.',
      'In a midline transverse fracture of the distal humeral metaphysis, as seen in this patient, the brachial artery and median nerve are at highest risk for compromise.',
      'The brachial artery bifurcates into the radial and ulnar arteries just distal to the elbow joint.',
      'In this patient, a **brachial artery injury** is the most likely sequela because of the finding of a decreased radial pulse.',
      'If signs of neurovascular compromise are observed, emergent reduction and operative fixation is indicated followed by a period of 6 to 8 weeks of immobilization to allow for fracture healing.',
    ],
    takeaway: 'In acute fractures of the extremity, it is important to evaluate for neurovascular compromise distal to the injury. Symptoms include decreased peripheral pulses, numbness, tingling, or weakness. The major structures adjacent to the distal humerus include the ulnar nerve posteriorly near the medial epicondyle, the brachial artery, the median nerve in the midline anteriorly, and the radial nerve anterior to the lateral epicondyle. In this patient, a brachial artery injury is the most likely sequela because of the finding of a decreased radial pulse. When neurovascular compromise is suspected, emergent surgical evaluation is indicated.',
  },
  {
    id: '13-2-47',
    topic: 'Gynecology / Endocrinology',
    stem: 'A 17-year-old girl is brought to the physician by her mother because she is concerned that her daughter has never had a menstrual period. The mother reports that her own menarche occurred at the age of 13 years. The patient has no history of serious illness and takes no medications. She is in the 11th grade, receives grades of A\'s and B\'s, and sings in the school choir. She has never been sexually active. She is 173 cm (5 ft 8 in) tall and weighs 66 kg (145 lb); BMI is 22 kg/m². Her blood pressure is 100/60 mm Hg. Breast development is sexual maturity rating (SMR) stage 5, and pubic hair development is SMR stage 2. Examination of the external genitalia shows no abnormalities. Insertion of a speculum into the vagina is difficult. The cervix cannot be visualized or palpated. The uterus is not palpable. Karyotype analysis shows a 46,XY chromosome.',
    ask: 'Which of the following is the most appropriate next step in management?',
    options: [
      {
        t: 'DNA hybridization of Y chromosome',
        why: 'DNA hybridization of Y chromosome is a process by which a Y-chromosome specific probe can be used to identify the presence of a Y chromosome on a DNA sample, allowing for confirmation of sex.\nIn this patient with amenorrhea, rudimentary vagina, no uterus or cervix, and a karyotype showing a 46,XY chromosome, this testing would be unnecessary as the diagnosis of androgen insensitivity syndrome is already confirmed.\nFor this same reason, measurement of serum testosterone concentration is unnecessary.\nTestosterone may be present in the serum but this knowledge would not change an established diagnosis.',
      },
      {
        t: 'Measurement of serum testosterone concentration',
        why: 'DNA hybridization of Y chromosome is a process by which a Y-chromosome specific probe can be used to identify the presence of a Y chromosome on a DNA sample, allowing for confirmation of sex.\nIn this patient with amenorrhea, rudimentary vagina, no uterus or cervix, and a karyotype showing a 46,XY chromosome, this testing would be unnecessary as the diagnosis of androgen insensitivity syndrome is already confirmed.\nFor this same reason, measurement of serum testosterone concentration is unnecessary.\nTestosterone may be present in the serum but this knowledge would not change an established diagnosis.',
      },
      {
        t: 'Hormone therapy',
        why: 'Hormone therapy may be an appropriate intervention in a patient with androgen insensitivity syndrome.\nHowever, given the increased risk of testicular cancer, gonadectomy is a more appropriate next step in management.\nHormone therapy could be considered in the long-term management of this patient depending on the patient\'s gender identity and desired anatomical gender presentation.',
      },
      {
        t: 'Gonadectomy',
        why: 'For this reason, the next best step in management of this patient is **gonadectomy**.',
      },
      {
        t: 'Neovaginostomy',
        why: 'Neovaginostomy may be an appropriate intervention in a patient with androgen insensitivity syndrome, however, much like hormone therapy, the risk of testicular cancer must first be addressed.\nGonadectomy is a more appropriate next step for this patient.\nNeovaginostomy may be an appropriate intervention depending on the.',
      },
    ],
    answer: 3,
    explain: [
      'Androgen insensitivity syndrome is caused by a defect in the androgen receptor complex resulting in a genetically 46,XY male patient developing a female phenotype.',
      'Testes are present and produce testosterone normally, but the absence of a functioning androgen receptor prevents hormone binding and thereby prevents development of male sexual characteristics.',
      'Patients present with female external genitalia, scant pubic and axillary hair, absent uterus and fallopian tubes, and a rudimentary vagina.',
      'Patients demonstrate increased concentrations of testosterone, estrogen, and luteinizing hormone.',
      'Menses will not occur as a result of the lack of cycled progesterone and estrogen, and the absence of a functional uterus with endometrial lining.',
      'The testes of these patients cannot functionally produce sperm, and patients are at high risk for developing testicular malignancy.',
      'For this reason, the next best step in management of this patient is **gonadectomy**.',
    ],
    takeaway: 'Androgen insensitivity syndrome is caused by a defect in the androgen receptor and results in patients with 46,XY chromosomes developing phenotypically female characteristics. Given the significantly increased risk of testicular cancer, gonadectomy should be pursued in patients between age 12 and 18 years at the onset of puberty or at the time of diagnosis if older than this range.',
  },
  {
    id: '13-2-48',
    topic: 'Ethics',
    stem: 'A 90-year-old woman, who lives alone, is brought to the emergency department after her family found her lying on the floor of her home. She did not have loss of consciousness. She has hypertension and type 2 diabetes mellitus. On arrival, her pulse is 60/min, respirations are 14/min, and blood pressure is 110/60 mm Hg. Examination shows an open fracture of the tibia. Antibiotic therapy is recommended with irrigation, debridement, and surgical stabilization of the tibia with an intramedullary nail. The patient insists that she will allow irrigation, debridement, and antibiotics but refuses the surgical stabilization and requests discharge to home as soon as possible. Her family provides documentation that the patient has appointed her son as her durable power of attorney.',
    ask: 'Which of the following is the most appropriate next step in management?',
    options: [
      {
        t: 'Assess the patient\'s decision-making capacity',
        why: 'Patients\' global decision-making ability is referred to as competence and is determined by courts, not physicians.',
      },
      {
        t: 'Discuss the situation with the patient\'s son',
        why: 'Discuss the situation with the patient\'s son would be premature.\nFirst, the physician should assess the patient\'s decisional capacity.\nIf she lacks capacity, then the physician should discuss the situation with the patient\'s son.',
      },
      {
        t: 'Petition the court to appoint a guardian',
        why: 'Petition the court to appoint a guardian would be premature and inappropriate for a patient with a durable power of attorney.\nGuardians are typically assigned only if a patient is permanently incapacitated and does not have a surrogate decision maker, such as a durable power of attorney or next of kin.\nThe physician has not yet determined the patient\'s decisional capacity, and she has a durable power of attorney.',
      },
      {
        t: 'Proceed with the recommended treatment, including surgical stabilization',
        why: 'Proceed with the recommended treatment, including surgical stabilization would violate the patient\'s autonomy.\nFirst, the physician should assess the patient\'s decisional capacity.\nIf she lacks capacity, the physician should discuss the situation with the patient\'s son rather than proceeding with the recommended treatment.',
      },
      {
        t: 'Stabilize the fracture with cast immobilization to abide by the patient\'s wishes',
        why: 'Stabilize the fracture with cast immobilization to abide by the patient\'s wishes would be premature.\nFirst, the physician should assess the patient\'s decisional capacity.\nIf she possesses decisional capacity, then the physician should abide by her wishes.',
      },
    ],
    answer: 0,
    explain: [
      'Elderly or cognitively impaired patients should not be assumed to lack decisional capacity regarding their care on the basis of age or cognitive ability alone.',
      'To meet the criteria for decisional capacity, the patient must express a consistent choice, demonstrate an understanding of the risks and benefits of the choice, demonstrate an understanding of the significance of the choice for their personal circumstances, and be able to reason through the options.',
      'Therefore, to assess this patient\'s decisional capacity, the physician should discuss the patient\'s preferences for care of her fracture and assess the four decisional capacity criteria specific to this decision.',
      'If she possesses decisional capacity, her wishes should be respected.',
      'If she does not possess decisional capacity, then the decision should be deferred to her durable power of attorney.',
      'Decisional capacity is specific to each decision as physicians cannot feasibly assess patients\' understanding of every decision.',
      'Patients\' global decision-making ability is referred to as competence and is determined by courts, not physicians.',
    ],
    takeaway: 'To meet the criteria for decisional capacity, the patient must express a consistent choice, demonstrate an understanding of the risks and benefits of the choice, demonstrate an understanding of the significance of the choice, and be able to reason through the options. Regardless of a patient\'s age or cognitive ability, the physician should assess the patient\'s decisional capacity for each specific care decision.',
  },
  {
    id: '13-2-49',
    topic: 'Cardiology / Nephrology',
    stem: 'A 21-year-old man comes to the physician for an examination prior to employment. He feels well. He has no history of serious illness and takes no medications. He is in his first year of law school and sleeps 4 to 5 hours nightly; he reports feeling stressed frequently because of the demanding course load. He has smoked one pack of cigarettes daily for 2 years and drinks one beer daily. He is 178 cm (5 ft 10 in) tall and weighs 91 kg (200 lb); BMI is 29 kg/m². His pulse is 80/min, and blood pressure is 140/100 mm Hg. Examination shows no abnormalities. Serum electrolyte concentrations are within the reference ranges. Urinalysis shows no abnormalities.',
    ask: 'In addition to a subsequent blood pressure measurement, which of the following is the most appropriate next step in diagnosis?',
    options: [
      {
        t: 'Measurement of serum aldosterone:renin ratio',
        why: 'Measurement of serum aldosterone:renin ratio is done as a part of the investigation for hyperaldosteronism, which is a cause of secondary hypertension.\nExcess aldosterone production from an adrenal adenoma or bilateral adrenal hyperplasia causes hypertension from salt and water retention, along with hypokalemia and metabolic alkalosis.\nDiagnosis is made by measuring serum renin and aldosterone, which shows abnormally high aldosterone and undetectable renin concentrations.\nThis patient has normal serum electrolytes, making hyperaldosteronism unlikely.',
      },
      {
        t: 'Doppler ultrasonography of renal arteries',
        why: 'Doppler ultrasonography of renal arteries and renal arteriography can both be used to evaluate for evidence of renal artery stenosis.\nRenal artery stenosis is a cause of secondary hypertension due to excessive production of renin and angiotensin.\nIt most commonly results from atherosclerosis in older patients and may be caused by fibromuscular dysplasia in younger patients.\nHypertension in renal artery stenosis tends to be resistant to treatment and multiple antihypertensive agents are needed.\nPatients often have an abdominal bruit on physical examination, which is not seen in this patient.',
      },
      {
        t: 'Renal CT scan',
        why: 'Renal CT scan is not routinely used in the evaluation of secondary hypertension.\nIn patients with renal artery stenosis, renal CT scan may show atrophic kidneys.\nRenal CT scans can be used if evaluating for pyelonephritis or renal parenchymal abscess, but these patients would be expected to present with fever, flank pain, and dysuria, none of which this patient has.',
      },
      {
        t: 'Renal arteriography',
        why: 'Doppler ultrasonography of renal arteries and renal arteriography can both be used to evaluate for evidence of renal artery stenosis.\nRenal artery stenosis is a cause of secondary hypertension due to excessive production of renin and angiotensin.\nIt most commonly results from atherosclerosis in older patients and may be caused by fibromuscular dysplasia in younger patients.\nHypertension in renal artery stenosis tends to be resistant to treatment and multiple antihypertensive agents are needed.\nPatients often have an abdominal bruit on physical examination, which is not seen in this patient.',
      },
      {
        t: 'No additional diagnostic studies are indicated at this time',
        why: 'If hypertension is confirmed, additional testing should be done to evaluate for end-organ damage, and appropriate treatment (eg, lifestyle modification, antihypertensive agents) should be discussed with a primary care provider.',
      },
    ],
    answer: 4,
    explain: [
      'This patient has mildly elevated blood pressure and several risk factors for hypertension that may be consistent with primary hypertension.',
      'Importantly, one isolated elevated blood pressure reading in an asymptomatic patient does not indicate the patient has hypertension.',
      'These elevated pressures need to be confirmed with both in-office and at-home measurements, or with serial in-office measurements over a period of weeks to months.',
      'The primary factors determining blood pressure are renin-angiotensin-aldosterone system, sympathetic nervous system, and plasma blood volume.',
      'Although the exact pathogenesis of primary hypertension is unclear, there are several risk factors thought to contribute, including advancing age, obesity, sedentary lifestyle, smoking, genetic factors, high-sodium diet, excessive alcoholic beverage consumption, and insufficient sleep.',
      'Left untreated, hypertension can lead to many detrimental long-term effects, including heart failure, ischemic and hemorrhagic stroke, and chronic kidney disease.',
      'If hypertension is confirmed, additional testing should be done to evaluate for end-organ damage, and appropriate treatment (eg, lifestyle modification, antihypertensive agents) should be discussed with a primary care provider.',
    ],
    takeaway: 'Risk factors for primary hypertension include advancing age, obesity, sedentary lifestyle, smoking, and excessive alcoholic beverage consumption. Left untreated, hypertension can lead to many detrimental long-term effects, including heart failure, ischemic and hemorrhagic stroke, and chronic kidney disease. One isolated elevated blood pressure reading in an asymptomatic patient does not indicate the patient has hypertension. These elevated pressures need to be confirmed with both in-office and at-home measurements, or with serial in-office measurements over a period of weeks to months prior to a diagnosis.',
  },
  {
    id: '13-2-50',
    topic: 'Surgery / Trauma',
    stem: 'An 18-year-old man is brought to the emergency department 25 minutes after being involved in a motor vehicle collision. He was the unrestrained driver. He has shortness of breath and moderate left-sided chest pain. His temperature is 37.5°C (99.5°F), pulse is 110/min, respirations are 24/min, and blood pressure is 110/60 mm Hg. Examination of the chest shows numerous abrasions and tenderness on the left. Breath sounds are decreased on the left. Heart sounds are normal. Abdominal examination shows no abnormalities. Pulse oximetry on 40% oxygen by face mask shows an oxygen saturation of 92%. An x-ray of the chest shows a left pleural effusion.',
    ask: 'Which of the following is the most appropriate next step in management?',
    options: [
      {
        t: 'Ultrasonography of the left hemithorax',
        why: 'Ultrasonography of the left hemithorax can be beneficial in the initial workup of a patient with a similar presentation to assess fluid accumulation.\nUltrasonography can also be used to guide interventions such as thoracentesis.\nHowever, this patient has already received appropriate imaging via chest x-ray, which shows fluid in the left hemithorax, making ultrasonography unnecessary at this time.',
      },
      {
        t: 'CT scan of the chest',
        why: 'CT scan of the chest is another reasonable diagnostic study in the assessment of this patient.\nCT scan of the chest would help to characterize the patient\'s injuries further and more specifically than a chest x-ray.\nHowever, given the patient\'s tachypnea, tachycardia, and increasing oxygen requirements, intervention with tube thoracostomy to prevent further decompensation is most appropriate at this time.',
      },
      {
        t: 'Video-assisted thoracoscopy',
        why: 'Video-assisted thoracoscopy is not appropriate for the initial management of this patient with a hemothorax.\nImmediate intervention with tube thoracostomy is most appropriate.\nIf greater than 1000-1500 mL of blood is drained with initial insertion of chest tube or greater than 200 mL/hr for at least 4 hours, the patient is defined as having a massive hemothorax.\nIn that case, a video-assisted thoracoscopy or thoracotomy would be indicated for assessment of the location of bleeding and control to establish hemostasis.',
      },
      {
        t: 'Thoracentesis',
        why: 'Thoracentesis is not a sufficient treatment modality for this patient at this time.\nIn this case, thoracentesis would have more diagnostic value than therapeutic value because of the presumably rapid accumulation of blood within the pleural space.\nTube thoracostomy is more appropriate to remove a larger quantity of blood and can be left in place to trend and monitor ongoing bleeding while the lung, pleura, or injured vessels/structures heal.',
      },
      {
        t: 'Tube thoracostomy',
        why: 'Given this patient\'s tachycardia, tachypnea, and increasing oxygen requirements, **tube thoracostomy** is the most appropriate next step at this time.',
      },
    ],
    answer: 4,
    explain: [
      'Chest pain, shortness of breath, and tachypnea after a blunt traumatic injury raises concern for rib fracture, pulmonary contusion, pneumothorax, cardiac or pericardial injury, great vessel injury, and/or hemothorax.',
      'Rib fractures can be complicated by injury of the adjacent visceral or parietal pleura or blood vessels, allowing air or blood to collect in between the visceral and parietal pleura.',
      'Hemothorax results from blood accumulating within the pleural space, often from trauma to the pulmonary, bronchial, or intercostal vessels in the setting of rib fractures, blunt, or penetrating trauma.',
      'It presents with chest pain, shortness of breath, dullness to percussion, and diminished breath sounds on the affected side.',
      'If massive, hemodynamic instability may occur.',
      'Indicators of massive hemothorax include hemodynamic instability, when greater than 1000-1500 mL of blood is drained with initial insertion of chest tube, or if greater than 200 mL/hr of blood drains for at least 4 hours.',
      'Pulmonary injuries are typically treated supportively with oxygen supplementation and pain control to reduce complications of atelectasis and pneumonia.',
      'In the presence of an associated pneumothorax or hemothorax, **tube thoracostomy** may be necessary to promote lung expansion, exclude significant hemorrhage, and prevent residual pneumothorax, empyema, fibrothorax, or fistula.',
      'Short-term complications of hemothorax include empyema, atelectasis, superimposed infection, and/or hemorrhagic shock.',
      'Given this patient\'s tachycardia, tachypnea, and increasing oxygen requirements, tube thoracostomy is the most appropriate next step at this time.',
    ],
    takeaway: 'Hemothorax results from blood accumulating within the pleural space and can appear on x-ray as fluid accumulation along the diaphragm with blunting of the costophrenic angle or on CT scan as hyperdense material surrounding the lung between the visceral and parietal pleura. In a patient with tachycardia, tachypnea, and increasing oxygen requirements, immediate tube thoracostomy is indicated. Complications of hemothorax include empyema, atelectasis, fibrothorax, superimposed infection, and/or hemorrhagic shock.',
  },
];
