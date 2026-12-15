/**
 * Internal Medicine CMS Form 5: 50 questions in one block.
 * Explanations follow the form's own answer key, option by option. Lab
 * tables and the seven pictures were checked against the pages.
 */
export default [
  {
    "id": "s1",
    "name": "Block 1",
    "questions": [
      {
        "id": "cms-im5-1",
        "topic": "Immunology / Pulmonology",
        "stem": "A 32-year-old woman comes to the office for a follow-up examination. Six weeks ago, she was diagnosed with sinusitis and began a 10-day course of amoxicillin-clavulanate therapy. She has occasional nonproductive cough; she otherwise feels well. During the past 6 years, she has had eight episodes of sinusitis treated with amoxicillin, amoxicillin-clavulanate, and azithromycin. One episode required a 1-month course of amoxicillin therapy. The patient also has had two episodes of bacterial pneumonia during the past 3 years that resolved with moxifloxacin therapy. She currently takes no medications. Her maternal uncle died of pneumonia at the age of 28 years. The patient is 163 cm (5 ft 4 in) tall and weighs 64 kg (140 lb); BMI is 24 kg/m² Vital signs are within normal limits. Scattered rhonchi are heard over the right lower lung base. The remainder of the examination shows no abnormalities. Results of a complete blood count, liver and kidney function testing, and HIV antibody serologic testing are within the reference ranges. A CT scan of the paranasal sinuses shows mucosal thickening of the maxillary, sphenoid, and ethmoid sinuses. A CT scan of the chest shows bronchial thickening and dilation of the bronchi in the lower lobe of the right lung.",
        "ask": "Which of the following is the most appropriate next step in diagnosis?",
        "options": [
          {
            "t": "Bone marrow biopsy",
            "why": "Bone marrow biopsies (Choice A) are an invasive form of diagnostic evaluation, necessary if a primary bone marrow pathology is expected such as lymphoproliferative disorders or otherwise unexplained cytopenias."
          },
          {
            "t": "Bronchoalveolar lavage",
            "why": "Bronchoalveolar lavage (Choice B) is recommended to definitively identify the infectious organism present in the setting of severe and/or persistent pneumonia."
          },
          {
            "t": "Open lung biopsy",
            "why": "Open lung biopsy (Choice C) may be indicated for a variety of clinical scenarios (eg, interstitial lung disease, pulmonary nodule/mass), but is not necessary for the diagnosis of an immunodeficiency."
          },
          {
            "t": "Quantitative serum immunoglobulin testing",
            "why": "Recurrent infections, as seen in this patient, raise concern for an underlying primary immunodeficiency."
          },
          {
            "t": "Sputum culture for acid-fast bacilli",
            "why": "Sputum culture for acid-fast bacilli (Choice E) most commonly is used to evaluate for a mycobacterial infection."
          }
        ],
        "answer": 3,
        "explain": [
          "Recurrent infections, as seen in this patient, raise concern for an underlying primary immunodeficiency.",
          "Primary immunodeficiencies may result from abnormalities of acquired immunity (B-cell, T-cell), innate immunity, or combined dysfunction.",
          "Specifically, a decreased, absent, or aberrant production of immunoglobulin by B-cells can result in recurrent sinopulmonary infections, leading to multiple recurrent sinus infections and pneumonia, which this patient demonstrates.",
          "These recurrent pulmonary infections can lead to the development of bronchiectasis over time.",
          "For further differentiation of the patient's primary immunodeficiency, quantitative immunoglobulin testing should be performed to delineate the patient's immunologic pathophysiology.",
          "B-cell disorders include such diseases as X-linked agammaglobulinemia, selective IgA deficiency, and common variable immunodeficiency.",
          "Given the patient's age and presentation, common variable immunodeficiency is the most likely etiology since it typically presents in early adulthood and characteristically leads to increased sinopulmonary infections."
        ],
        "takeaway": "Recurrent sinusitis + pneumonias + bronchiectasis → quantitative serum immunoglobulins (think CVID).",
        "concept": "**Recurrent sinopulmonary infections.** Repeated sinusitis, pneumonia and bronchiectasis point to an antibody deficiency; measure IgG, IgA and IgM first."
      },
      {
        "id": "cms-im5-2",
        "topic": "Nephrology / Emergency Medicine",
        "stem": "An unconscious 37-year-old woman is brought to the emergency department after being found in an abandoned house. On arrival, her temperature is 36°C (96.8°F), pulse is 100/min, respirations are 24/min, and blood pressure is 100/70 mm Hg. She is unresponsive to painful stimuli. The remainder of the examination shows no abnormalities. Her serum creatinine concentration is 3 mg/dL, and blood alcohol concentration is 200 mg/dL. The remainder of the toxicology screening is negative. Urinalysis shows pigmented casts.",
        "ask": "Serum studies are most likely to show which of the following?",
        "options": [
          {
            "t": "Decreased phosphorus concentration",
            "why": "Decreased phosphorus concentration (Choice A) would not be expected in the setting of rhabdomyolysis, as it is an intracellular ion that is often released into serum in such cases."
          },
          {
            "t": "Decreased sodium concentration",
            "why": "Sodium (Choice B) is generally regulated by the pituitary gland and renin-angiotensin-aldosterone system, neither of which are immediately affected in rhabdomyolysis."
          },
          {
            "t": "Increased bicarbonate concentration",
            "why": "Acidosis can occur in the setting of prolonged immobilization, rhabdomyolysis, and lactic acidosis, for which the bicarbonate level would be expected to fall because of its active role in buffering the serum pH (Choice C)."
          },
          {
            "t": "Increased calcium concentration",
            "why": "Calcium levels often fall in the setting of rhabdomyolysis due to dystrophic calcium deposition (Choice D)."
          },
          {
            "t": "Increased creatine kinase activity",
            "why": "Rhabdomyolysis is the result of infectious, ischemic, or traumatic skeletal muscle cell lysis, with release of intracellular contents into the extracellular, vascular, and lymphatic spaces."
          }
        ],
        "answer": 4,
        "explain": [
          "Rhabdomyolysis is the result of infectious, ischemic, or traumatic skeletal muscle cell lysis, with release of intracellular contents into the extracellular, vascular, and lymphatic spaces.",
          "The patient was found down, likely in a state of prolonged immobilization following intoxication, which can result in traumatic necrosis of large muscle groups, often the gluteus maximus and erector spinae groups in patients who were supine.",
          "Myoglobin is released into the blood, which is nephrotoxic and can lead to pigmented casts in the urine.",
          "This can result in acute kidney injury from tubular necrosis.",
          "Creatine kinase is an enzyme found primarily in muscle, which is released in states of myocyte destruction or turnover and serves as an accurate surrogate marker for myocyte injury as is seen in this patient with rhabdomyolysis."
        ],
        "takeaway": "Found down + pigmented casts + AKI → rhabdomyolysis → high CK (and high K⁺/phosphate, low Ca²⁺).",
        "concept": "**Rhabdomyolysis.** Lying immobile after intoxication crushes muscle; myoglobin causes pigmented casts and acute kidney injury, and creatine kinase rises."
      },
      {
        "id": "cms-im5-3",
        "topic": "Endocrinology / Musculoskeletal",
        "stem": "A 62-year-old woman comes to the physician because she is concerned about her risk for osteoporosis. She has hypertension and deep venous thrombosis. Current medications include metoprolol and warfarin. There is no personal or family history of fractures. She does not smoke or drink alcohol. Her blood pressure is 132/82 mm Hg. Examination shows no abnormalities. A DEXA scan shows findings consistent with osteoporosis.",
        "ask": "In addition to calcium and vitamin D supplementation, which of the following is the most appropriate pharmacotherapy?",
        "options": [
          {
            "t": "Alendronate",
            "why": "Osteoporosis is a metabolic bone disease characterized by diffusely low bone density."
          },
          {
            "t": "Calcitonin",
            "why": "Calcitonin (Choice B) is a native hormone which inhibits osteoclast activity and reabsorption of calcium within the renal tubules. It is rarely used for the treatment of osteoporosis given its cost and side effect profile, but can be used in the setting of severe, symptomatic hypercalcemia."
          },
          {
            "t": "Estrogen",
            "why": "Estrogen (Choice C) does result in positive bony remodeling, which would in theory lead to increased bone mineral density, although administration of estrogen results in a significantly increased risk for the development of life-threatening venous thrombosis."
          },
          {
            "t": "Isoflavone",
            "why": "Isoflavones (Choice D) are postulated to improve postmenopausal symptoms and delay osteoporosis, although there is currently insufficient data on their effectiveness and safety."
          },
          {
            "t": "Raloxifene",
            "why": "Raloxifene (Choice E) is a selective estrogen receptor modulator, which acts as an agonist for positive bony remodeling from increased osteoblast activity. It is useful in the prevention of osteoporosis, but due to off-target effects is generally third line following bisphosphonates."
          }
        ],
        "answer": 0,
        "explain": [
          "Osteoporosis is a metabolic bone disease characterized by diffusely low bone density.",
          "Evaluation for osteoporosis occurs through performance of a DEXA scan and is defined as a bone mineral density less than 2.5 standard deviations compared to a young, normal population (T-score).",
          "The most common risk factors for the development of osteoporosis are age, smoking, chronic inflammatory disease, corticosteroid use, and estrogen-depleting conditions in women.",
          "Osteoporosis is often asymptomatic but increases the risk for fractures, most commonly involving the hip, vertebrae, and distal radius.",
          "Calcium and vitamin D supplementation are the first line for treatment and prevention of osteoporosis.",
          "Reduction of active osteoporotic risk factors should also be pursued.",
          "Weight-bearing exercises are recommended to slow deterioration of bone mineral density.",
          "Bisphosphonates (eg, alendronate) inhibit osteoclast activity.",
          "They are utilized once an individual is diagnosed with osteoporosis to reduce further loss of bone mineral density."
        ],
        "takeaway": "Osteoporosis → alendronate first; avoid estrogen/raloxifene with a history of DVT.",
        "concept": "**Treating osteoporosis.** Oral bisphosphonates are first-line; raloxifene and estrogen raise clot risk, which matters with prior DVT."
      },
      {
        "id": "cms-im5-4",
        "topic": "Infectious Disease / Musculoskeletal",
        "stem": "A 57-year-old homeless man is admitted to the hospital because of a 5-day history of moderate neck pain and fever. He has HIV infection and hepatitis C. He takes no medications. He uses intravenous heroin three times weekly. He does not smoke cigarettes and drinks alcohol occasionally. His temperature is 39.5°C (103.1°F), pulse is 110/min, respirations are 22/min, and blood pressure is 112/70 mm Hg. Pulse oximetry on room air shows an oxygen saturation of 96%. There is no photophobia. The lungs are clear to auscultation. Cardiac examination shows a regular rhythm; a grade 2/6 holosystolic murmur is heard best at the apex. The neck is tender over the lower cervical spine with no warmth or erythema. Neurologic examination shows no focal findings. His CD4+ T-lymphocyte count is 400/mm³ (Normal<!:500), and HIV viral load is 75,000 copies/mL. A chest x-ray shows no abnormalities. An x-ray of the cervical spine shows destructive changes in C5 and C6 and collapse of the intervening disc space.",
        "ask": "Which of the following is the most likely mechanism of this patient's neck pain?",
        "options": [
          {
            "t": "Contiguous spread of organism from adjacent soft-tissue process",
            "why": "Contiguous spread of an organism from an adjacent soft tissue infection (Choice A) is the most common modality for the development of osteomyelitis in adults, although this patient did not have a prior soft tissue infection."
          },
          {
            "t": "Direct inoculation of the soft tissues of the neck",
            "why": "Direct inoculation (Choice B) occurs in the setting of penetrating trauma or surgery, neither of which this patient demonstrates."
          },
          {
            "t": "Granulomatous inflammation",
            "why": "Granulomatous inflammation (Choice C) may occur in the setting of various inflammatory and infectious processes, with vertebral tuberculosis (Pott's disease) a possible explanation for discitis-osteomyelitis, although this patient is an intravenous drug user with possible infective endocarditis, making hematogenous seeding more probable."
          },
          {
            "t": "Hematogenous dissemination of distant infection",
            "why": "Discitis-osteomyelitis refers to an acute infection of a vertebral disc and the adjacent vertebral bodies, most commonly secondary to S. aureus."
          },
          {
            "t": "Reactivation of latent organism",
            "why": "Reactivation of a latent organism (Choice E) may refer to any number of various infectious processes (eg, reactivation tuberculosis, herpes simplex viruses), although this patient's discitis-osteomyelitis is related to intravenous drug use and possible infective endocarditis with subsequent hematogenous seeding."
          }
        ],
        "answer": 3,
        "explain": [
          "Discitis-osteomyelitis refers to an acute infection of a vertebral disc and the adjacent vertebral bodies, most commonly secondary to S. aureus.",
          "In adults, it most commonly occurs from direct spread from an adjacent soft tissue infection and less likely from hematogenous seeding of bacteria to that site.",
          "In children and intravenous drug users, hematogenous seeding is more common given the propensity for bacteremia and distant seeding of the bacteria to the involved site.",
          "In intravenous drug users, S. aureus and Pseudomonas are the two most common pathogens.",
          "On imaging, discitis-osteomyelitis can present with destructive changes of the vertebral bone with collapse of the disc space.",
          "Given the patient has a systolic murmur and fever in the setting of intravenous drug use, there is the potential he may have infective endocarditis, which would serve as a source of hematogenous bacterial seeding to the vertebral column."
        ],
        "takeaway": "IV drug use + fever + spine pain → hematogenous vertebral osteomyelitis/discitis.",
        "concept": "**Vertebral osteomyelitis in IV drug use.** Injecting drugs seeds bacteria (usually S. aureus) into the blood, which lodge in the disc and vertebrae."
      },
      {
        "id": "cms-im5-5",
        "topic": "Neurology / Preventive Medicine",
        "stem": "A 67-year-old man comes to the physician for a routine health maintenance examination. He has no history of serious illness. Both of his parents died of cerebral infarction in their 70s. He smokes one-half pack of cigarettes daily and drinks one 6-oz glass of wine daily. He takes no medications. He is 178 cm (5 ft 10 in) tall and weighs 91 kg (200 lb); BMI is 29 kg/m². His temperature is 37°C (98.6°F), pulse is 78/min, and blood pressure is 170/95 mm Hg. The lungs are clear to auscultation. On cardiac examination, an S4 is heard at the cardiac apex. There are no murmurs. No bruits are heard over the neck. Neurologic examination shows no abnormalities. Serum studies obtained after fasting show a glucose concentration of 140 mg/dL and cholesterol concentration of 250 mg/dL.",
        "ask": "Which of the following measures is most likely to decrease this patient's risk for cerebral infarction?",
        "options": [
          {
            "t": "Cessation of smoking",
            "why": "While smoking cessation (Choice A), decreased alcohol intake (Choice B), low-fat diet (Choice C), and hypoglycemic therapy (Choice E) may decrease the risk of cerebral infarction in this patient, they are less significant on this patient's risk for stroke when compared with appropriate antihypertensive management."
          },
          {
            "t": "Decreasing alcohol intake to 12 ounces weekly",
            "why": "While smoking cessation (Choice A), decreased alcohol intake (Choice B), low-fat diet (Choice C), and hypoglycemic therapy (Choice E) may decrease the risk of cerebral infarction in this patient, they are less significant on this patient's risk for stroke when compared with appropriate antihypertensive management."
          },
          {
            "t": "A low-fat diet",
            "why": "While smoking cessation (Choice A), decreased alcohol intake (Choice B), low-fat diet (Choice C), and hypoglycemic therapy (Choice E) may decrease the risk of cerebral infarction in this patient, they are less significant on this patient's risk for stroke when compared with appropriate antihypertensive management."
          },
          {
            "t": "Antihypertensive therapy",
            "why": "There are a number of modifiable risk factors that lead to an increased risk for cerebral infarction."
          },
          {
            "t": "Hypoglycemic therapy",
            "why": "While smoking cessation (Choice A), decreased alcohol intake (Choice B), low-fat diet (Choice C), and hypoglycemic therapy (Choice E) may decrease the risk of cerebral infarction in this patient, they are less significant on this patient's risk for stroke when compared with appropriate antihypertensive management."
          }
        ],
        "answer": 3,
        "explain": [
          "There are a number of modifiable risk factors that lead to an increased risk for cerebral infarction.",
          "Among these, hypertension remains the largest risk factor because of its consequent ability to result in vascular remodeling and progression of atherosclerotic disease.",
          "While ideal blood pressure targets remain controversial, a blood pressure of >140/90 has been shown to significantly increase a patient's risk of stroke.",
          "Additionally, the patient in the vignette demonstrates consequences of chronic hypertension including an S 4 heart sound, possibly indicating left ventricular hypertrophy and a resultant stiff ventricular wall.",
          "Given the patient's elevated blood pressure and its known relationship with significantly increased risk of stroke, the patient would most benefit from appropriate antihypertensive therapy to decrease his future risk of cerebral infarction."
        ],
        "takeaway": "Best stroke prevention in a hypertensive patient → control the blood pressure.",
        "concept": "**Preventing stroke.** Hypertension is the biggest modifiable risk factor for cerebral infarction."
      },
      {
        "id": "cms-im5-6",
        "topic": "Infectious Disease / Dermatology",
        "stem": "A 57-year-old man comes to the physician because of a 3-day history of a painful rash on his right index finger, low-grade fever, and swollen lymph nodes in his right armpit. There is no family history of serious illness. He drinks one alcoholic beverage daily. He does not smoke. He works as a dentist. His temperature is 37.9°C (100.2°F), pulse is 70/min, respirations are 12/min, and blood pressure is 130/84 mm Hg. A photograph of the right index finger is shown. There is right axillary lymphadenopathy.",
        "image": {
          "src": "/cms/im5/q6.webp",
          "alt": "Index finger with grouped vesicles and pustules on a red, swollen base over the fingertip"
        },
        "ask": "Which of the following is the most appropriate next step in management?",
        "options": [
          {
            "t": "Topical erythromycin",
            "why": "Topical erythromycin (Choice A) is an antibiotic ointment typically used for the treatment of acne vulgaris."
          },
          {
            "t": "Topical hydrocortisone therapy",
            "why": "Topical hydrocortisone therapy (Choice B) can be utilized for a variety of inflammatory skin conditions (eg, eczema) but would not be effective in the setting of an acute HSV skin infection."
          },
          {
            "t": "Oral acyclovir",
            "why": "Herpetic whitlow represents an acute viral infection of the finger by herpes simplex virus (HSV 1 or 2)."
          },
          {
            "t": "Oral dicloxacillin",
            "why": "Oral dicloxacillin (Choice D) is a penicillinase-resistant penicillin used clinically to treat methicillin- sensitive S. aureus infections."
          },
          {
            "t": "Oral prednisolone therapy",
            "why": "Oral prednisolone therapy (Choice E) is a glucocorticoid regimen used in a variety of systemic inflammatory conditions (eg, severe persistent asthma) but would be ineffective against an acute HSV skin infection."
          },
          {
            "t": "Incision and drainage",
            "why": "Incision and drainage (Choice F) is utilized for treatment of organized abscesses to release pus and debris from the abscess. The patient demonstrates vesicles along the index finger secondary to HSV infection but does not have a clinically significant abscess of the finger, such as a felon, requiring incision and drainage. r,"
          }
        ],
        "answer": 2,
        "explain": [
          "Herpetic whitlow represents an acute viral infection of the finger by herpes simplex virus (HSV 1 or 2).",
          "It typically results in pain and erythema with non-purulent vesicle formation.",
          "This is classically seen in dentists due to oral- cutaneous inoculation.",
          "There can be reactive lymphadenopathy of the adjacent upper extremity and axilla.",
          "This acute infection is best treated with acyclovir, a guanosine analog which preferentially inhibits DNA polymerase for HSV and varicella zoster virus."
        ],
        "takeaway": "Painful vesicles on a fingertip in a dentist → herpetic whitlow → oral acyclovir, no incision and drainage.",
        "concept": "**Herpetic whitlow.** HSV infection of the finger (common in dental and health workers) gives painful grouped vesicles; treat with an oral antiviral, never incise."
      },
      {
        "id": "cms-im5-7",
        "topic": "Neurology",
        "stem": "A 52-year-old woman is brought to the emergency department by her husband because she says that she is having \"the worst headache of my life.\" It began abruptly while she was eating dinner 2 hours ago. She has a history of hypertension treated with diuretics. She is lying quietly with her eyes closed. She has difficulty talking and concentrating because of the pain, but is fully oriented. Her blood pressure is 180/98 mm Hg. Examination shows moderate nuchal rigidity. Cranial nerves, reflexes, and sensory examination are normal. Examination of cerebrospinal fluid shows an opening pressure of 170 mm Hp, erythrocyte count of 86,000/mm³, and leukocyte count of 5/mm³.",
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Arterial hypertension",
            "why": "Hypertensive urgency or emergency (Choice A) can present with a headache, but hemorrhagic cerebrospinal fluid makes a subarachnoid hemorrhage from a ruptured aneurysm a more likely diagnosis."
          },
          {
            "t": "Epidural hematoma",
            "why": "Epidural hematoma and subdural hematoma (Choices B and G) typically occur in the setting of trauma. They often cause headache and can present with signs of acute elevations in intracranial pressure due to an expanding lesion compressing the brain."
          },
          {
            "t": "Idiopathic intracranial hypertension",
            "why": "Idiopathic intracranial hypertension (Choice C) presents most commonly in younger, overweight females taking vitamin A, oral contraceptives, or danazol. It is usually associated with a holocephalic headache and blurry vision."
          },
          {
            "t": "Meningitis",
            "why": "Meningitis (Choice D) classically presents with an acute headache, fever, photophobia, and neck stiffness, with variable etiologies from bacterial, viral, or fungal sources. Leukocytes would be elevated on cerebrospinal fluid analysis."
          },
          {
            "t": "Migraine",
            "why": "Migraine headaches (Choice E) characteristically recur over time and may present with a pulsatile, unilateral, or bilateral headache with associated photophobia or phonophobia. They are often triggered by foods, medications, noises, menses, or illness."
          },
          {
            "t": "Ruptured congenital aneurysm",
            "why": "Nontraumatic subarachnoid hemorrhage most often presents from a ruptured intracranial aneurysm in the setting of hypertension."
          },
          {
            "t": "Subdural hematoma",
            "why": "Epidural hematoma and subdural hematoma (Choices B and G) typically occur in the setting of trauma. They often cause headache and can present with signs of acute elevations in intracranial pressure due to an expanding lesion compressing the brain."
          }
        ],
        "answer": 5,
        "explain": [
          "Nontraumatic subarachnoid hemorrhage most often presents from a ruptured intracranial aneurysm in the setting of hypertension.",
          "These are often \"berry\" aneurysms in the Circle of Willis, and typically occur with a \"thunderclap\" worst-headache-of-life, neck stiffness, and photophobia.",
          "The aneurysm rupture may have been precipitated by an event increasing her mean arterial pressure, which would increase stress on the aneurysmal vascular wall.",
          "Lumbar puncture demonstrates a significant number of red blood cells, which are typical in the setting of subarachnoid hemorrhage.",
          "A CT scan of the head without contrast is typically obtained in the acute setting to confirm the presence of subarachnoid blood, and if confirmed, further angiographic imaging of the head is necessary to identify the presence of an aneurysm."
        ],
        "takeaway": "Thunderclap headache + nuchal rigidity + bloody CSF → ruptured (congenital berry) aneurysm.",
        "concept": "**Subarachnoid hemorrhage.** Thunderclap \"worst headache of my life\" with neck stiffness and many red cells in the CSF is a ruptured berry aneurysm until proven otherwise."
      },
      {
        "id": "cms-im5-8",
        "topic": "Cardiology / Vascular",
        "stem": "A 47-year-old woman comes to the physician because of a 3-year history of progressive swelling of her left calf. Ten years ago, she had a thrombus in her left leg and was treated with anticoagulants for 4 months. She currently takes no medications. Her pulse is 70/min, and blood pressure is 115/70 mm Hg. Examination shows mild edema and prominent varicose veins of the distal left lower extremity. There is an 8-cm area of hyperpigmentation over the left ankle. Examination of the right lower extremity shows no abnormalities. Peripheral pulses are normal. Ultrasonography of the lower extremities shows no abnormalities.",
        "ask": "Which of the following is the most likely cause of this patient's edema?",
        "options": [
          {
            "t": "Cellulitis",
            "why": "Cellulitis (Choice A) is characterized by inflammation in the skin and demonstrates erythema, induration, warmth, and edema. Most commonly, it is acute and results from a bacterial infection of the skin."
          },
          {
            "t": "Obstruction of the iliac vein",
            "why": "Obstruction of the iliac vein (Choice B) would present with edema of the entire left lower extremity as opposed to the calf in isolation. Further, the patient's ultrasound was normal, without evidence of an obstruction. On duplex ultrasound, the iliac vessels would not necessarily be visualized, although doppler venous waveforms can suggest a proximal obstruction if present."
          },
          {
            "t": "Obstruction of lymph channels",
            "why": "Obstruction of lymph channels (Choice C) results in nonpitting edema of the affected extremity, though would be less likely given the patient's anatomically correlated history of a deep venous thrombosis and lack of infectious (eg, filariasis), surgical, malignant, or traumatic history to explain injury to the lymphatic system."
          },
          {
            "t": "Saphenous vein reflux",
            "why": "Saphenous vein reflux (Choice D) could explain lower extremity edema and varicose vein development; however, it is a superficial vein and this patient has no known history of thrombosis or structural damage to it."
          },
          {
            "t": "Valvular insufficiency of deep veins",
            "why": "Valvular insufficiency is a common complication of deep venous thrombosis."
          }
        ],
        "answer": 4,
        "explain": [
          "Valvular insufficiency is a common complication of deep venous thrombosis.",
          "As a thrombus occludes the cross-sectional area of a deep vein, the valves, which originate from the walls of the veins, become involved in the thrombus either through compression against the wall of the vessel or through incorporation into the thrombus during propagation.",
          "When the thrombus resolves, the residual valve may be dysfunctional from damage to the leaflets, annulus, or diameter of the native vessel.",
          "This prevents the valve from functioning effectively and results in retrograde venous flow secondary to gravity.",
          "Inadequate venous drainage of the lower extremities can result in varicose veins, chronic edema, and stasis dermatitis."
        ],
        "takeaway": "Old DVT + chronic leg swelling and stasis changes → deep-vein valvular insufficiency.",
        "concept": "**Post-thrombotic syndrome.** A past DVT scars the deep-vein valves; years later venous reflux causes swelling, varicose veins and stasis skin changes."
      },
      {
        "id": "cms-im5-9",
        "topic": "Infectious Disease / ENT",
        "stem": "A 62-year-old man comes to the physician because of a 2-week history of severe left ear pain. At the onset of pain, he flushed his ear with water; the pain has become increasingly severe since then. He has no history of ear problems. He has a 30-year history of type 1 diabetes mellitus poorly controlled with insulin. Examination shows moist debris and edema of the left ear canal. Granulation tissue is seen on the floor of the ear canal. Laboratory studies show:",
        "labs": [
          [
            "Leukocyte count",
            "18,000/mm³",
            0
          ],
          [
            "Segmented neutrophils",
            "78%",
            1
          ],
          [
            "Lymphocytes",
            "22%",
            1
          ],
          [
            "Erythrocyte sedimentation rate",
            "100 mm/h",
            0
          ],
          [
            "Serum glucose",
            "450 mg/dL",
            0
          ]
        ],
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Acute mastoiditis",
            "why": "Acute mastoiditis (Choice A) presents with erythema and tenderness posterior to the ear, over the mastoid bone. It often results as a complication from otitis media."
          },
          {
            "t": "Acute otitis media",
            "why": "Acute otitis media (Choice B) classically occurs in children, often from viral or bacterial pathogens. It presents with ear pain, often with fever, and with an erythematous tympanic membrane with retrotympanic pus or middle ear effusion."
          },
          {
            "t": "Angiocentric T-cell lymphoma",
            "why": "Angiocentric T-cell lymphoma (Choice C) is a rare cutaneous malignancy often involving natural killer cells, and typically presents as single or multiple plaques/nodules, which can sometimes ulcerate."
          },
          {
            "t": "Chronic otitis media with effusion",
            "why": "Chronic otitis media with effusion (Choice D) presents with chronic middle ear pain and a retrotympanic effusion, a feature not seen on this patient's exam."
          },
          {
            "t": "Fungal otitis externa",
            "why": "Fungal otitis externa (Choice E) would present similarly to this patient's exam but would be less likely than a bacterial cause; it may be more likely subacute and indolent."
          },
          {
            "t": "Necrotizing otitis externa",
            "why": "Necrotizing otitis externa refers to infection of the external ear canal typically from Pseudomonas or Enterobacteriaceae, which both thrive in moist environments."
          }
        ],
        "answer": 5,
        "explain": [
          "Necrotizing otitis externa refers to infection of the external ear canal typically from Pseudomonas or Enterobacteriaceae, which both thrive in moist environments.",
          "It is frequently seen in patients with poorly controlled diabetes and immunocompromised states.",
          "Classically, it presents with external ear pain exacerbated with movement of the tragus or pinna, purulent discharge, and an edematous/erythematous external ear canal often containing granulation tissue.",
          "When the infection is severe and has infiltrated outside the external ear canal causing extensive tissue destruction, it is termed necrotizing (or malignant) otitis externa, which requires treatment with intravenous antibiotics.",
          "Otitis externa is not always necrotizing.",
          "The non-necrotizing variant is commonly known as \"swimmer's ear,\" and presents with mild external ear pain, watery discharge, swelling, and erythema of the external acoustic meatus.",
          "Treatment of non-necrotizing otitis externa consists of adequately cleaning the ear, acidifying the canal, and administering fluoroquinolone (ciprofloxacin or ofloxacin) ear drops."
        ],
        "takeaway": "Diabetic + severe ear pain + granulation tissue in the canal + high ESR → necrotizing otitis externa.",
        "concept": "**Necrotizing (malignant) otitis externa.** Pseudomonas invades the ear canal and skull base in older people with diabetes; look for granulation tissue on the canal floor."
      },
      {
        "id": "cms-im5-10",
        "topic": "Endocrinology / Nephrology",
        "stem": "A previously healthy 57-year-old woman is admitted to the hospital for evaluation of a 3-week history of increasing fatigue, constipation, urinary frequency, and increased thirst. She appears lethargic. Her pulse is 116/min, and blood pressure is 150/70 mm Hg. Examination shows dry mucous membranes. Serum studies show a calcium concentration of 15.2 mg/dL, phosphorus concentration of 2.1 mg/dL, and parathyroid hormone concentration of 800 pg/mL.",
        "ask": "Which of the following is the most likely explanation for this patient's polyuria and volume depletion?",
        "options": [
          {
            "t": "Allergic interstitial nephritis",
            "why": "Allergic interstitial nephritis (Choice A) results in pyuria (predominantly eosinophils) and azotemia often related to the use of certain classes of medications such as diuretics, penicillins, proton pump inhibitors, nonsteroidal anti-inflammatory drugs, and sulfonamides."
          },
          {
            "t": "Central diabetes insipidus",
            "why": "Central diabetes insipidus (Choice B) results in polyuria and volume depletion secondary to insufficient production of ADH from a brain injury or lesion."
          },
          {
            "t": "Chronic pyelonephritis",
            "why": "Chronic pyelonephritis (Choice C) often occurs in patients prone to recurrent episodes of acute pyelonephritis, with risk factors such as chronic obstructing renal stones or vesicoureteral reflux."
          },
          {
            "t": "Glycosuria",
            "why": "Glycosuria (Choice D) refers to glucose in the urine, often in patients with hyperglycemia secondary to diabetes mellitus."
          },
          {
            "t": "Hypertensive nephropathy",
            "why": "Hypertensive nephropathy (Choice E) is a common cause of chronic renal failure, resulting from glomerular damage from chronic hypertension."
          },
          {
            "t": "Nephrogenic diabetes insipidus",
            "why": "Primary hyperparathyroidism results in hypercalcemia and hypophosphatemia secondary to the aberrant increased production of parathyroid hormone (PTH)."
          }
        ],
        "answer": 5,
        "explain": [
          "Primary hyperparathyroidism results in hypercalcemia and hypophosphatemia secondary to the aberrant increased production of parathyroid hormone (PTH).",
          "The most common cause of primary hyperparathyroidism is a parathyroid adenoma, with parathyroid hyperplasia and carcinoma additional possibilities.",
          "Common symptoms of primary hyperparathyroidism are secondary to the patient's resultant hypercalcemia and include recurrent nephrolithiasis, bone pain from osseous resorption, polyuria, dehydration, constipation, and psychiatric disturbances.",
          "Polyuria and associated volume depletion are secondary to the direct effects of hypercalcemia on the kidney, which results in renal resistance and lack of response to anti-diuretic hormone (ADH), known as nephrogenic diabetes insipidus.",
          "The resistance to ADH results in insufficient aquaporin expression in the collecting tubules of renal nephrons, leading to increased urine volume, which manifests clinically as polyuria and volume depletion."
        ],
        "takeaway": "Severe hypercalcemia (here from primary hyperparathyroidism) → nephrogenic DI → polyuria and volume depletion.",
        "concept": "**Hypercalcemia and polyuria.** Very high calcium stops the kidney from concentrating urine (nephrogenic diabetes insipidus), causing polyuria and dehydration."
      },
      {
        "id": "cms-im5-11",
        "topic": "Nephrology",
        "stem": "A 67-year-old man with type 2 diabetes mellitus is admitted to the hospital because of a 1-day history of fever and severe abdominal pain. His only medication is glyburide. His temperature is 39°C (102.2°F). Abdominal examination shows moderate left lower quadrant tenderness with guarding but no rebound. His serum creatinine concentration is 1.4 mg/dL. Urinalysis shows no abnormalities.",
        "ask": "This patient should receive which of the following prior to a CT scan of the abdomen with intravenous contrast?",
        "options": [
          {
            "t": "Atrial natriuretic peptide",
            "why": "Atrial natriuretic peptide (Choice A) may promote diuresis though has not been shown to prevent CIN."
          },
          {
            "t": "Dopamine",
            "why": "Dopamine (Choice B) is considered a nephroprotective inotrope. At low concentrations, it can theoretically increase renal blood flow. It does not have a role in preventing CIN."
          },
          {
            "t": "Furosemide",
            "why": "Furosemide (Choice C) is a loop diuretic, which would result in increased urine production. Loop diuretics had been shown to reduce the risk of CIN when used in conjunction with matched intravenous fluid hydration. Loop diuretics should not be used as a sole preventative measure for CIN as the diuretic may result in hemodynamically significant hypovolemia which could worsen any contrast-associated acute kidney injury."
          },
          {
            "t": "Mannitol",
            "why": "Mannitol (Choice D) is an osmotic diuretic most commonly used to lower intracranial and intraocular pressure in acute elevations. Forced diuresis with mannitol is not currently recommended for the prevention of CIN."
          },
          {
            "t": "0.9% Saline",
            "why": "Contrast-induced nephropathy (CIN) results from the toxic effect of intravenous contrast on the tubular cells of the kidney and may result in impaired renal function."
          }
        ],
        "answer": 4,
        "explain": [
          "Contrast-induced nephropathy (CIN) results from the toxic effect of intravenous contrast on the tubular cells of the kidney and may result in impaired renal function.",
          "This patient presents with a fever and abdominal pain and will require a contrast-enhanced CT scan to further assess the etiology.",
          "His creatinine is elevated, which may place him at a higher risk for the development of CIN.",
          "To prevent or decrease the patient's risk of CIN, he should receive an intravenous 0.9% saline infusion.",
          "Intravenous isotonic fluid administration assists in promoting renal excretion and reducing nephrotoxic effects of iodinated contrast."
        ],
        "takeaway": "Diabetic/CKD patient needing IV contrast → hydrate with 0.9% saline.",
        "concept": "**Preventing contrast nephropathy.** Intravenous isotonic saline before and after contrast is the proven protection in high-risk patients."
      },
      {
        "id": "cms-im5-12",
        "topic": "Nephrology / Endocrinology",
        "stem": "A 62-year-old woman comes to the physician for a follow-up examination. She has chronic renal failure secondary to glomerulonephritis. She has received hemodialysis three times weekly for 2 years. She is on a waiting list for a renal transplant. Examination shows no abnormalities. Her serum calcium concentration is 8.2 mg/dL.",
        "ask": "Which of the following is the most likely underlying mechanism of this patient's hypocalcemia?",
        "options": [
          {
            "t": "Decreased absorption due to decreased serum 1,25-dihydroxycholecalciferol concentration",
            "why": "Active vitamin D (1,25-dihydroxycholecalciferol) is synthesized through cutaneous, hepatic, and renal routes, with the final conversion of 25-hydroxycholecalciferol to active 1,25-dihydroxycholecalciferol in the kidney via 1-alpha hydroxylase."
          },
          {
            "t": "Decreased absorption due to decreased serum magnesium concentration",
            "why": "Magnesium (Choice B) is commonly coabsorbed in the small intestine, notably facilitating absorption of potassium. It does not have a prominent role in the absorption of calcium in patients with renal failure."
          },
          {
            "t": "Decreased absorption due to increased serum ionized calcium concentration",
            "why": "Patients with secondary hyperparathyroidism and renal failure are most commonly hypocalcemic, including both bound and free ionized calcium (Choice C)."
          },
          {
            "t": "Increased calcium binding by phosphate in the small bowel",
            "why": "Patients with renal failure typically develop an elevated serum phosphate because of impaired renal excretion of phosphate from tubular dysfunction (Choice D), which does not necessarily relate to increased intraluminal phosphate in the gastrointestinal tract."
          },
          {
            "t": "Increased suppression of parathyroid hormone due to increased serum ionized phosphorus concentration",
            "why": "Serum parathyroid hormone in renal failure is characteristically elevated by hypocalcemia and hyperphosphatemia (Choice E)."
          }
        ],
        "answer": 0,
        "explain": [
          "Active vitamin D (1,25-dihydroxycholecalciferol) is synthesized through cutaneous, hepatic, and renal routes, with the final conversion of 25-hydroxycholecalciferol to active 1,25-dihydroxycholecalciferol in the kidney via 1-alpha hydroxylase.",
          "Patients with chronic kidney disease have diminished capacity for native vitamin D synthesis because of underlying renal parenchymal damage.",
          "The decreased production of active vitamin D results in impaired gastrointestinal uptake of dietary calcium, leading to hypocalcemia.",
          "This, in turn, leads to elevations in parathyroid hormone and secondary hyperparathyroidism."
        ],
        "takeaway": "CKD + low calcium → reduced calcitriol → less gut calcium absorption.",
        "concept": "**Calcium in chronic kidney disease.** Failing kidneys make less 1,25-dihydroxyvitamin D, so the gut absorbs less calcium."
      },
      {
        "id": "cms-im5-13",
        "topic": "Nephrology / Gastroenterology",
        "stem": "A 47-year-old man with alcoholism is transferred from the hospital to a drug rehabilitation facility. On arrival, examination shows hyperreflexia and a tremor in both hands when they are outstretched. His serum calcium concentration is 8.1 mg/dL.",
        "ask": "Which of the following is the most likely additional serum electrolyte abnormality in this patient?",
        "options": [
          {
            "t": "Hypochloremia",
            "why": "Hypochloremia (Choice A) infrequently occurs in isolation, and when present, is usually associated with imbalances in sodium, acid-base, or volume status. Most patients do not have symptoms of hypochloremia independent of the presenting condition, such as dehydration from diarrhea, vomiting, or central nervous system symptoms associated with concomitant hyponatremia."
          },
          {
            "t": "Hypokalemia",
            "why": "Hypokalemia (Choice B), while often occurring in alcoholism, presents commonly with cardiac conduction abnormalities, such as acquired long-QT syndrome or dysrhythmias, but does not typically present with peripheral neurologic deficits."
          },
          {
            "t": "Hypomagnesemia",
            "why": "Patients with alcohol use disorder often develop multiple vitamin, mineral, and electrolyte deficiencies due to malnutrition from lower dietary intake and the concomitant diuretic effect of alcohol, leading to excessive urinary losses."
          },
          {
            "t": "Hyponatremia",
            "why": "Hyponatremia (Choice D) is often asymptomatic if chronic and slowly developing, although when acute, it is associated with central nervous system symptoms such as headache, nausea, vomiting, confusion, delirium, weakness, seizures, and coma."
          },
          {
            "t": "Hypophosphatemia",
            "why": "Hypophosphatemia (Choice E) can occur in the setting of nutritional deficiency, especially anorexia nervosa or bulimia. Symptoms result from depletion of adenosine triphosphate and include muscle weakness, cardiorespiratory depression, and neurologic depression such as seizure or coma."
          }
        ],
        "answer": 2,
        "explain": [
          "Patients with alcohol use disorder often develop multiple vitamin, mineral, and electrolyte deficiencies due to malnutrition from lower dietary intake and the concomitant diuretic effect of alcohol, leading to excessive urinary losses.",
          "This patient's examination demonstrates neurologic symptoms, including hyperreflexia and tremor in the setting of alcoholism.",
          "Magnesium deficiency is common in patients with alcoholism and often presents with hyperreflexia and tremor.",
          "Additional symptoms of magnesium deficiency can include seizures, muscle spasms, and dysrhythmias (eg, Torsades de Pointes)."
        ],
        "takeaway": "Alcohol use + tremor/hyperreflexia + low calcium → check (and replace) magnesium.",
        "concept": "**Hypomagnesemia in alcohol use.** Low magnesium causes tremor, hyperreflexia and a low calcium that will not correct until magnesium is replaced."
      },
      {
        "id": "cms-im5-14",
        "topic": "Infectious Disease / Nephrology",
        "stem": "A previously healthy 22-year-old woman comes to the physician because of a 2-day history of frequent pain with urination and episodes of loss of urine. She has no history of similar symptoms, and she has not had pelvic pain or change in bowel function. Menses occur at regular intervals and last 4 days; her last menstrual period was 10 days ago. Vital signs are within normal limits. Abdominal examination shows no abnormalities. The external genitalia, vagina, and cervix appear normal. There is no cervical motion or uterine tenderness, but the bladder is tender to palpation.",
        "ask": "Which of the following is the most appropriate next step in management?",
        "options": [
          {
            "t": "Nitrofurantoin therapy",
            "why": "Urinary tract infections (UTIs) affect women more frequently than men and may present with lower and/or upper urinary tract symptoms."
          },
          {
            "t": "Oxybutynin therapy",
            "why": "Oxybutynin (Choice B) is an anti-muscarinic medication used to treat urge incontinence from an overactive bladder and detrusor instability."
          },
          {
            "t": "Intermittent self-catheterization",
            "why": "Intermittent self-catheterization (Choice C) is utilized for the treatment of overflow incontinence from incomplete emptying secondary to detrusor underactivity or bladder outlet obstruction. Catheterization increases the risk of urinary tract infection, although intermittent self- catheterization imparts less risk than an indwelling Foley or suprapubic catheter."
          },
          {
            "t": "Sacral nerve stimulation",
            "why": "Sacral nerve stimulation (Choice D) is used for the treatment of bladder and bowel incontinence. The S2-S4 nerve roots are modulated to allow for improved voiding, as these play a crucial role in the autonomic regulation of micturition."
          },
          {
            "t": "Midurethral sling procedure",
            "why": "The midurethral sling procedure (Choice E) is used to treat stress incontinence and entails a surgical procedure utilizing synthetic mesh to support the urethra."
          }
        ],
        "answer": 0,
        "explain": [
          "Urinary tract infections (UTIs) affect women more frequently than men and may present with lower and/or upper urinary tract symptoms.",
          "Lower urinary tract symptoms include increased urinary frequency, urgency, suprapubic pain, and dysuria.",
          "Upper urinary tract symptoms include flank pain, costophrenic angle tenderness, and systemic signs/symptoms such as fevers and rigors.",
          "Diagnosis of a lower urinary tract infection should be made based on clinical symptoms and supported by increased leukocyte esterase and nitrites on urinalysis along with growth of culprit organisms on urine culture.",
          "Uncomplicated UTIs should be treated with nitrofurantoin, trimethoprim-sulfamethoxazole, cephalexin, or a fluoroquinolone depending on local sensitivity and resistance patterns.",
          "Criteria for a complicated UTI, which would require longer courses of antibiotics, include male gender, urinary obstruction, renal transplant, recent urinary tract instrumentation, or the presence of a urinary catheter."
        ],
        "takeaway": "Uncomplicated cystitis in a healthy woman → nitrofurantoin.",
        "concept": "**Uncomplicated cystitis.** A healthy young woman with dysuria and frequency gets a short course of nitrofurantoin (or TMP-SMX/fosfomycin)."
      },
      {
        "id": "cms-im5-15",
        "topic": "Hematology",
        "stem": "A 27-year-old woman comes to the physician because of a 1-year history of fatigue. She first noted her fatigue after the birth of her second child; pregnancy and delivery were uncomplicated. During both pregnancies, she was told she had anemia. Examination shows no abnormalities. Laboratory studies show:",
        "labs": [
          [
            "Hemoglobin",
            "11.6 g/dL",
            0
          ],
          [
            "Mean corpuscular volume",
            "66 µm³",
            0
          ],
          [
            "Reticulocyte count",
            "0.3%",
            0
          ],
          [
            "Hemoglobin electrophoresis",
            "",
            0
          ],
          [
            "Hemoglobin A₂",
            "5% (N=2%–4%)",
            1
          ],
          [
            "Hemoglobin F",
            "2% (N=0%–2%)",
            1
          ]
        ],
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Autoimmune hemolytic anemia",
            "why": "Autoimmune hemolytic anemia (Choice A) and sickle cell disease (Choice D) most often present with a normocytic anemia and would not be expected to present with an abnormal fraction of hemoglobin A₂."
          },
          {
            "t": "Iron deficiency anemia",
            "why": "Iron deficiency anemia (Choice B), lead poisoning (Choice C), and sideroblastic anemia (Choice E) result in impaired synthesis of heme and/or hemoglobin, and present with a normocytic (early) or microcytic (later) anemia. However, hemoglobin electrophoresis would be normal in these cases."
          },
          {
            "t": "Lead poisoning",
            "why": "Iron deficiency anemia (Choice B), lead poisoning (Choice C), and sideroblastic anemia (Choice E) result in impaired synthesis of heme and/or hemoglobin, and present with a normocytic (early) or microcytic (later) anemia. However, hemoglobin electrophoresis would be normal in these cases."
          },
          {
            "t": "Sickle cell disease",
            "why": "Autoimmune hemolytic anemia (Choice A) and sickle cell disease (Choice D) most often present with a normocytic anemia and would not be expected to present with an abnormal fraction of hemoglobin A₂."
          },
          {
            "t": "Sideroblastic anemia",
            "why": "Iron deficiency anemia (Choice B), lead poisoning (Choice C), and sideroblastic anemia (Choice E) result in impaired synthesis of heme and/or hemoglobin, and present with a normocytic (early) or microcytic (later) anemia. However, hemoglobin electrophoresis would be normal in these cases."
          },
          {
            "t": "β-Thalassemia trait",
            "why": "Anemia can be subdivided on the basis of mean corpuscular volume (MCV) into microcytic, normocytic, or macrocytic categories, and then on the basis of the etiology for red blood cell loss (eg, underproduction, sequestration, extracorporeal loss, or early destruction or lysis of cells)."
          }
        ],
        "answer": 5,
        "explain": [
          "Anemia can be subdivided on the basis of mean corpuscular volume (MCV) into microcytic, normocytic, or macrocytic categories, and then on the basis of the etiology for red blood cell loss (eg, underproduction, sequestration, extracorporeal loss, or early destruction or lysis of cells).",
          "This patient demonstrates a microcytic anemia (MCV < 80 µm³), common etiologies of which include iron deficiency, anemia of chronic disease, thalassemia, and sideroblastic anemia.",
          "Her fraction of hemoglobin A₂. is abnormally elevated, suggestive of an impairment in heme synthesis and diagnostic of beta-thalassemia trait."
        ],
        "takeaway": "MCV very low for the degree of anemia + high HbA₂ → β-thalassemia trait (do not give iron).",
        "concept": "**Microcytosis without iron deficiency.** A very low MCV with mild anemia and a raised hemoglobin A₂ means β-thalassemia trait."
      },
      {
        "id": "cms-im5-16",
        "topic": "Endocrinology",
        "stem": "A 27-year-old nulligravid woman comes to the physician because of a 4-month history of irregular menses. During this time, she has regular 28-day intervals. She also reports increased hair growth over the face, chest, and lower abdomen. She has no history of serious illness and takes no medications. Her blood pressure is 120/60 mm Hg. Physical examination shows coarse hair over the upper lip, chin, and abdomen. Abdominal and pelvic examinations show no abnormalities. Her serum dehydroepiandrosterone sulfate concentration is 75 µg/mL (N=0.5-5.4). An overnight dexamethasone suppression test shows no suppression of cortisol.",
        "ask": "Which of the following is the most appropriate next step in management?",
        "options": [
          {
            "t": "Measurement of fasting serum cortisol concentration",
            "why": "Fasting serum cortisol concentration (Choice A) would be inaccurate for the evaluation and diagnosis of Cushing syndrome."
          },
          {
            "t": "Measurement of serum potassium concentration",
            "why": "Serum potassium concentration (Choice B) is variable in the setting of Cushing syndrome and may be within normal limits or mildly decreased. This is secondary to cortisol's mild affinity for mineralocorticoid receptors (eg, aldosterone) in the kidney, resulting in increased excretion of potassium in the urine."
          },
          {
            "t": "Ultrasonography of the pelvis",
            "why": "The patient's irregular menses are explained by excessive cortisol and DHEA-S from Cushing syndrome, which does not require ultrasound of the pelvis for further investigation (Choice C), as the etiology is likely secondary to an adrenal process in this instance."
          },
          {
            "t": "CT scan of the abdomen",
            "why": "Cushing syndrome is characterized by excess production of cortisol."
          },
          {
            "t": "MRI of the brain",
            "why": "MRI of the brain (Choice E) is useful for evaluation of intracranial pathology, including pituitary adenomas. Given the patient's elevated DHEA-S, the etiology for the patient's elevated cortisol is likely within the adrenal gland, not the pituitary gland."
          }
        ],
        "answer": 3,
        "explain": [
          "Cushing syndrome is characterized by excess production of cortisol.",
          "This results in symptoms such as oligomenorrhea, hirsutism, weight gain, skin changes, osteoporosis, and hyperglycemia.",
          "Non-suppression of cortisol on overnight dexamethasone suppression test is diagnostic of Cushing syndrome.",
          "There are multiple potential etiologies of Cushing syndrome, including pituitary adenoma, adrenal tumor, or ectopic paraneoplastic ACTH secretion (eg, small-cell lung cancer).",
          "Along with the increased production of cortisol, Cushing syndrome from an adrenal etiology can also result in increased concentrations of dehydroepiandrosterone sulfate (DHEA-S) produced within the zona reticularis of the adrenal cortex.",
          "Elevated DHEA-S can also occur in the setting of adrenocortical carcinoma and adrenal hyperplasia.",
          "Given the increased DHEA-S, the likely etiology is localized to the adrenal gland.",
          "To further assess the patient's pathologic production of cortisol, a CT scan of the abdomen would be the next best step in management to investigate the presence of a functional adrenal nodule or hyperplasia."
        ],
        "takeaway": "Hirsutism + non-suppressed cortisol + very high DHEA-S → adrenal source → CT of the abdomen.",
        "concept": "**Cortisol and androgen excess together.** Cortisol that does not suppress with dexamethasone plus a very high DHEA-S points to an adrenal tumor, so image the adrenals."
      },
      {
        "id": "cms-im5-17",
        "topic": "Oncology / Endocrinology",
        "stem": "A 62-year-old man comes to the physician because of a 2-month history of increasing fatigue, weakness, malaise, and darkening of his skin. During this period, he has had a 9-kg (20-lb) weight loss. He now has difficulty rising from a chair or climbing stairs. He has smoked one pack of cigarettes daily for 40 years. He appears cachectic. His blood pressure is 160/98 mm Hg while sitting. Examination shows hyperpigmentation of the skin and proximal muscle wasting and mild pitting edema at the ankles. His hemoglobin concentration is 11.5 g/dL, serum potassium concentration is 3.0 mEq/L, and serum glucose concentration is 130 mg/dL.",
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Adrenal insufficiency",
            "why": "Adrenal insufficiency (Choice A) presents with hypotension, hypothermia, hypoglycemia, weakness, and variable metabolic and acid-base derangements, depending on the level (primary vs. secondary) of the lesion."
          },
          {
            "t": "Bronchial carcinoid",
            "why": "Bronchial carcinoid (Choice B) is a less likely cause of pulmonary malignancy as compared with small-cell carcinoma and presents with syndromes related to neurotransmitter excess such as flushing, nausea, vomiting, and diarrhea."
          },
          {
            "t": "Hemochromatosis",
            "why": "Hemochromatosis (Choice C) results in excessive iron levels and presents with hepatic, cardiac, and renal failure in addition to hyperpigmentation."
          },
          {
            "t": "Hyperthyroidism",
            "why": "Hyperthyroidism (Choice D) can present with weight loss, hair loss, tachycardia, tachypnea, diarrhea, diaphoresis, and muscle wasting and weakness, however it is not as likely a cause as lung cancer in a cachectic patient who smoked one pack of cigarettes daily for 40 years."
          },
          {
            "t": "Small cell carcinoma of the lung",
            "why": "The combination of the patient's history of smoking, weight loss, fatigue, weakness, and cachexia is suggestive of an underlying malignancy."
          }
        ],
        "answer": 4,
        "explain": [
          "The combination of the patient's history of smoking, weight loss, fatigue, weakness, and cachexia is suggestive of an underlying malignancy.",
          "Small-cell carcinoma of the lung is associated with multiple paraneoplastic endocrine, neurologic, dermatologic, and musculoskeletal syndromes.",
          "This patient has developed paraneoplastic Cushing syndrome, marked by proximal muscle wasting, hyperpigmentation, hypertension, edema, elevated blood glucose, and hypokalemia due to an elevation in adrenocorticotropic hormone (ACTH) leading to chronic adrenal hyperstimulation and unregulated, overproduction of cortisol.",
          "In small-cell lung cancer, the ACTH is typically released ectopically from the malignancy itself."
        ],
        "takeaway": "Heavy smoker + weight loss + hyperpigmentation + hypokalemia + hypertension → small cell lung cancer making ACTH.",
        "concept": "**Ectopic ACTH.** Small cell lung cancer can make ACTH, giving hyperpigmentation, weakness, hypertension, edema and low potassium in a smoker who is wasting away."
      },
      {
        "id": "cms-im5-18",
        "topic": "Gastroenterology",
        "stem": "A 57-year-old woman comes to the physician because of fatigue over the past 6 months. She has had a decreased appetite and a 4.5-kg (10-lb) weight loss over the past year. She has not had nausea or vomiting, abdominal pain, changes in bowel movements, diarrhea, or blood in the stool. She has a 2-year history of pruritus. She has hypertension treated with hydrochlorothiazide. She has no known allergies. Her mother has Graves disease, her sister has systemic lupus erythematosus, and a paternal uncle has hemochromatosis. Her pulse is 80/min and regular, respirations are 14/min, and blood pressure is 120/85 mm Hg. Examination shows excoriations over the upper and lower extremities and trunk with no lesions. There are xanthomas around the eyelids. Abdominal examination shows a liver span of 12 cm; there are no palpable masses or tenderness. Laboratory studies show:",
        "labs": [
          [
            "Hemoglobin",
            "12.5 g/dL",
            0
          ],
          [
            "Leukocyte count",
            "3500/mm³",
            0
          ],
          [
            "Platelet count",
            "100,000/mm³",
            0
          ],
          [
            "Serum",
            "",
            0
          ],
          [
            "Cholesterol",
            "350 mg/dL",
            1
          ],
          [
            "Total bilirubin",
            "2.2 mg/dL",
            1
          ],
          [
            "Alkaline phosphatase",
            "450 U/L",
            1
          ],
          [
            "AST",
            "30 U/L",
            1
          ],
          [
            "ALT",
            "35 U/L",
            1
          ]
        ],
        "stem2": "Ultrasonography of the abdomen shows hepatomegaly and no evidence of a biliary obstruction. There is a large gallstone in the gallbladder and mild splenomegaly.",
        "ask": "Which of the following is most likely to suggest the diagnosis?",
        "options": [
          {
            "t": "Serum antimitochondrial antibody assays",
            "why": "Primary biliary cirrhosis is an autoimmune disease of the biliary tree resulting in destruction of intrahepatic bile ducts."
          },
          {
            "t": "Serum antinuclear antibody assay",
            "why": "Serum antinuclear antibody assay (Choice B) is elevated in many autoimmune and inflammatory diseases. It is classically a sensitive test for systemic lupus erythematosus."
          },
          {
            "t": "Serum hepatitis B surface antigen and antibody and core antibody assays",
            "why": "Serum hepatitis B surface antigen assay (Choice C) is used to identify active acute or chronic hepatitis B infection, which, if acute, classically presents with nausea, vomiting, anorexia, hepatomegaly, and jaundice, with elevated transaminase levels."
          },
          {
            "t": "Oral cholecystography",
            "why": "Oral cholecystography (Choice D) and HIDA scan (Choice E) are used to evaluate the gallbladder, which, when inflamed or obstructed, presents with right upper quadrant pain, nausea, vomiting, anorexia, or diarrhea."
          },
          {
            "t": "HIDA scan",
            "why": "Oral cholecystography (Choice D) and HIDA scan (Choice E) are used to evaluate the gallbladder, which, when inflamed or obstructed, presents with right upper quadrant pain, nausea, vomiting, anorexia, or diarrhea."
          },
          {
            "t": "No further testing indicated",
            "why": "This patient is symptomatic with multiple biliary laboratory abnormalities (eg, bilirubin and alkaline phosphatase), and, therefore, further diagnostic steps are required to guide therapy (Choice F)."
          }
        ],
        "answer": 0,
        "explain": [
          "Primary biliary cirrhosis is an autoimmune disease of the biliary tree resulting in destruction of intrahepatic bile ducts.",
          "It often affects middle-aged women.",
          "Because of disordered biliary excretion, it classically presents with jaundice, pruritus, hypercholesterolemia, elevated alkaline phosphatase, and fat-soluble vitamin deficiencies.",
          "It is associated with a positive serum antimitochondrial antibody, although biopsy is needed for definitive diagnosis.",
          "Ursodeoxycholic acid is the first-line therapy, improving biliary excretion, but liver transplantation may be necessary in progressive, severe disease."
        ],
        "takeaway": "Itch + xanthomas + cholestatic LFTs in a woman, no obstruction → antimitochondrial antibody.",
        "concept": "**Primary biliary cholangitis.** A middle-aged woman with itching, xanthomas, high cholesterol and a high alkaline phosphatase needs an antimitochondrial antibody test."
      },
      {
        "id": "cms-im5-19",
        "topic": "Nephrology",
        "stem": "A 25-year-old man comes to the physician 1 day after noticing pink-tinged urine. Two days ago, he had an upper respiratory tract infection with a nonproductive, hacking cough; his symptoms are now resolved. He has not had pain, fever, or chills. He has no history of serious illness. Current medications include over-the-counter cough syrup. He does not smoke, drink alcohol, or use illicit drugs. His temperature is 37.1°C (98.?°F), pulse is 72/min, respirations are 12/min, and blood pressure is 114/68 mm Hg. Examination shows no abnormalities. Urinalysis shows a pH of 5.5, 4+ blood, and greater than 50 RBC/hpf. His serum creatinine concentration is 1.1 mg/dL, and serum complement concentration is within the reference range. Ultrasonography of the kidneys and bladder shows no abnormalities.",
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Cystitis",
            "why": "Cystitis (Choice A) refers to inflammation of the urinary bladder, which most commonly is secondary to an acute bacterial urinary tract infection. A typical infectious cystitis presents with increased urinary white blood cells, with elevated leukocyte esterase and possibly elevated nitrites depending on the infectious organism. It does not typically follow an upper respiratory infection, and hematuria may be variably present."
          },
          {
            "t": "IgA nephropathy",
            "why": "IgA nephropathy (Berger disease) is a type of nephritic syndrome resulting in episodic gross hematuria often following an upper respiratory or gastrointestinal infection."
          },
          {
            "t": "Nongonococcal urethritis",
            "why": "Nongonococcal urethritis (Choice C) is typically secondary to infection from Chlamydia trachomatis and presents with characteristic findings on gram stain of numerous neutrophils but no bacteria (sterile pyuria)."
          },
          {
            "t": "Postinfectious glomerulonephritis",
            "why": "Postinfectious glomerulonephritis (Choice D) is a nephritic syndrome presenting with urinary RBCs and RBC casts, which typically occurs 2-6 weeks after infection with group A beta-hemolytic streptococci. On laboratory examination, it demonstrates low serum C3 levels, and positive anti-streptolysin O and anti-DNase titers."
          },
          {
            "t": "Renal cell carcinoma",
            "why": "Renal cell carcinoma (Choice E) is an adenocarcinoma of tubular epithelial cells. Patients may present with gross hematuria (without RBC casts), flank pain, and possible palpable flank mass. Diagnosis of renal cell carcinoma typically occurs with contrast-enhanced CT or MRI and is confirmed by biopsy at the time of nephrectomy."
          }
        ],
        "answer": 1,
        "explain": [
          "IgA nephropathy (Berger disease) is a type of nephritic syndrome resulting in episodic gross hematuria often following an upper respiratory or gastrointestinal infection.",
          "On urinalysis, there will be a significant quantity of red blood cells (RBCs) and the possibility for RBC cast formation.",
          "Serum complement levels, including C3, are typically normal, which differentiates IgA nephropathy from postinfectious glomerulonephritis, which results in low serum C3 complement.",
          "Additionally, anti-streptolysin O and anti-DNase titers will be negative in IgA nephropathy."
        ],
        "takeaway": "Hematuria 1–2 days after a sore throat → IgA nephropathy (post-streptococcal GN takes 2–3 weeks).",
        "concept": "**IgA nephropathy.** Visible hematuria a day or two after an upper respiratory infection (synpharyngitic) is IgA nephropathy."
      },
      {
        "id": "cms-im5-20",
        "topic": "Ethics / Palliative Care",
        "stem": "An 82-year-old man with metastatic lung cancer is brought to the emergency department by his children because he has been unresponsive for the past 24 hours. His family reports that he has become increasingly sleepy and confused over the past 2 weeks. His lung cancer was diagnosed 3 years ago and initially treated with palliative radiation therapy to his chest and right femur. Nine months ago, he and his oncologist agreed to discontinue treatment. He has had a 16-kg (35-lb) weight loss over the past 9 months. He has lived in his son's house for the past 6 months and has received palliative care only. The patient has an advance directive indicating that he does not want lifesaving treatment, and the son has stated that his father recently confirmed these wishes verbally. His daughter, who lives out of state, disagrees with the plan to provide palliative care at home only and is concerned about her father's weight loss. After a family meeting, both siblings now request that the physician switch to an aggressive treatment plan. The patient appears cachectic but well groomed. He responds to painful stimuli only. He is 173 cm (5 ft 8 in) tall and weighs 52 kg (115 lb); BMI is 18 kg/m² His temperature is 37.8°C (100°F), pulse is 122/min, respirations are 34/min and shallow, and blood pressure is 85/50 mm Hg. Serum studies show:",
        "labs": [
          [
            "Na⁺",
            "142 mEq/L",
            0
          ],
          [
            "Ca²⁺",
            "13.2 mg/dL",
            0
          ],
          [
            "Creatinine",
            "2.8 mg/dL",
            0
          ],
          [
            "Albumin",
            "3 g/dL",
            0
          ]
        ],
        "ask": "Which of the following is the most appropriate next step?",
        "options": [
          {
            "t": "Contact the hospital attorney",
            "why": "Contacting the hospital attorney (Choice A) or ethics committee (Choice B) is unnecessary. The patient's wishes are clearly stated in his advance directive, and there is no evidence that the patient's wishes for himself have changed since the time of drafting and execution."
          },
          {
            "t": "Contact the hospital ethics committee",
            "why": "Contacting the hospital attorney (Choice A) or ethics committee (Choice B) is unnecessary. The patient's wishes are clearly stated in his advance directive, and there is no evidence that the patient's wishes for himself have changed since the time of drafting and execution."
          },
          {
            "t": "Follow the advance directive",
            "why": "Advance directives are formal specifications of a patient's wishes, created and executed during a time of decision-making capacity."
          },
          {
            "t": "Perform lifesaving measures until the family issues can be resolved",
            "why": "The patient has clearly stated that he does not want lifesaving measures (Choice D), and he and his oncology team had also agreed that aggressive care (Choice E) would be futile given the extent and aggressive nature of his malignancy."
          },
          {
            "t": "Begin aggressive treatment",
            "why": "The patient has clearly stated that he does not want lifesaving measures (Choice D), and he and his oncology team had also agreed that aggressive care (Choice E) would be futile given the extent and aggressive nature of his malignancy."
          }
        ],
        "answer": 2,
        "explain": [
          "Advance directives are formal specifications of a patient's wishes, created and executed during a time of decision-making capacity.",
          "They are enacted when the patient loses capacity to communicate preferences about healthcare wishes.",
          "Often, these documents govern end-of-life care, and are commonly used in cases of terminal illness, with late-stage malignancy a very common time of use.",
          "Advance directives should reflect a patient's wishes as expressed during periods of stable values and preferences, and the medicolegal strength of an advance directive is greater when family members or persons who know the patient corroborate the document's accurate reflection of long-standing and stable wishes.",
          "In this case, this patient had an advance directive written and prepared for use in such a case, and his son, who lives locally and seems to know the patient and his preferences, corroborates what his father would have wanted.",
          "Following the advance directive is the most appropriate course of action, while showing compassion and empathy to the family."
        ],
        "takeaway": "Patient lacks capacity + valid advance directive → follow it, even if family disagrees.",
        "concept": "**Advance directives.** A valid advance directive, recently confirmed by the patient, outranks the family's later wishes."
      },
      {
        "id": "cms-im5-21",
        "topic": "Pulmonology / Endocrinology",
        "stem": "A 42-year-old African American woman comes to the physician because of a 4-week history of cough and fatigue. She has long-standing hypertension well controlled with atenolol. Her blood pressure is 138/82 mm Hg. The lungs are clear to auscultation. Serum studies show:",
        "labs": [
          [
            "Ca²⁺",
            "11.8 mg/dL",
            0
          ],
          [
            "Phosphorus",
            "3.4 mg/dL",
            0
          ],
          [
            "Globulin",
            "4.8 g/dL",
            0
          ],
          [
            "Parathyroid hormone, intact",
            "7 pg/mL (N=10–65)",
            0
          ],
          [
            "Parathyroid hormone-related protein",
            "1.0 pmol/L (N<1.3)",
            0
          ]
        ],
        "stem2": "An x-ray of the chest shows several nodules throughout both lung fields.",
        "ask": "Which of the following is the most appropriate next step in management?",
        "options": [
          {
            "t": "Calcitriol therapy",
            "why": "Calcitriol (Choice A) refers to the active form of 1,25-dihydroxy-vitamin D3, which would worsen this patient's hypercalcemia."
          },
          {
            "t": "Divalproex sodium therapy",
            "why": "Divalproex sodium (Choice B) is used in the treatment of seizures, migraine headaches, and psychiatric disturbances such as bipolar disorder."
          },
          {
            "t": "Gallium nitrate therapy",
            "why": "Gallium nitrate (Choice C) treats symptomatic cancer-associated hypercalcemia through inhibition of osteoclast activity."
          },
          {
            "t": "Glucocorticoid therapy",
            "why": "Sarcoidosis is an immune-mediated systemic disease resulting in formation of noncaseating granulomas in a variety of involved organs."
          },
          {
            "t": "Plicamycin therapy",
            "why": "Plicamycin (Choice E) inhibits RNA synthesis, serving as an anti-neoplastic antibiotic, and is rarely used for the treatment of hypercalcemia."
          },
          {
            "t": "Dialysis",
            "why": "Dialysis (Choice F) is utilized for the removal of excess solutes, toxins, and/or water from patients in emergent settings of acute renal failure or chronic end-stage renal disease. Dialysis may be indicated in cases of severe hypercalcemia, where native renal clearance mechanisms will be insufficient or inappropriately slow."
          },
          {
            "t": "Parathyroidectomy",
            "why": "Parathyroidectomy (Choice G) is indicated for the treatment of hypercalcemia caused by primary hyperparathyroidism."
          }
        ],
        "answer": 3,
        "explain": [
          "Sarcoidosis is an immune-mediated systemic disease resulting in formation of noncaseating granulomas in a variety of involved organs.",
          "It is most common in African American females and is often asymptomatic except for lymphadenopathy, with radiographs potentially demonstrating bilateral hilar lymphadenopathy and reticulonodular opacities of bilateral lungs.",
          "Granulomatous inflammation can result in autonomous production of 1-alpha-hydroxylase, which converts 25-hydroxy-vitamin D3 to the active form 1,25- dihydroxy-vitamin D3.",
          "This granulomatous expression of the enzyme results in an increased production of active vitamin D3, which leads to increased intestinal absorption of calcium, resulting in hypercalcemia.",
          "This vitamin D3- dependent hypercalcemia results in physiologic suppression of parathyroid hormone.",
          "Glucocorticoids are the first- line therapy for sarcoidosis, which are utilized to suppress the granulomatous inflammation characteristic of the disease."
        ],
        "takeaway": "Hypercalcemia + low PTH + normal PTHrP + lung nodules in a Black woman → sarcoidosis → glucocorticoids.",
        "concept": "**Hypercalcemia of sarcoidosis.** Granulomas make calcitriol, so calcium rises while PTH and PTHrP are low; glucocorticoids treat it."
      },
      {
        "id": "cms-im5-22",
        "topic": "Cardiology",
        "stem": "A 55-year-old man comes to the physician because of shortness of breath on exertion over the past 2 weeks. His last examination was 38 years ago. He has smoked one pack of cigarettes daily for 30 years. His temperature is 36.7°C (98°F), pulse is 72/min, respirations are 16/min, and blood pressure is 180/100 mm Hg. Jugular venous pressure is not increased. Crackles are heard at both lung bases. Cardiac examination shows an S4 gallop. Pulses are symmetric without bruits. There is no peripheral edema. His fasting serum glucose concentration is 130 mg/dL, and fasting serum cholesterol concentration is 270 mg/dL. An x-ray of the chest shows mild cardiomegaly and Kerley B lines. An ECG shows left ventricular hypertrophy. Echocardiography shows a thickened left ventricle and an ejection fraction of 40% without segmental wall abnormalities.",
        "ask": "Which of the following is most likely to have prevented the echocardiographic findings?",
        "options": [
          {
            "t": "Adequate control of blood pressure",
            "why": "Hypertension is a common cause of chronic systolic and diastolic left-sided heart failure and is considered a modifiable risk factor."
          },
          {
            "t": "Adequate control of serum glucose concentrations",
            "why": "Adequate control of serum glucose (Choice B) reduces the risk of microvascular complications of diabetes mellitus, such as retinopathy, nephropathy, and neuropathy. Evidence for tight glucose control as a means of significantly reducing macrovascular complications from diabetes mellitus is less clear."
          },
          {
            "t": "β-Adrenergic agonist inhaler therapy",
            "why": "Beta-adrenergic agonist therapy (Choice C) is the appropriate treatment for obstructive lung disease such as chronic obstructive pulmonary disease or moderate persistent asthma."
          },
          {
            "t": "Low-cholesterol diet",
            "why": "Low-cholesterol diet (Choice D) would assist in the treatment of hypercholesterolemia, a modifiable risk factor, reducing the likelihood of atherosclerotic cardiovascular disease. This would reduce his risk for coronary artery disease, with a less direct impact on his risk for developing chronic heart failure."
          },
          {
            "t": "Smoking cessation",
            "why": "Smoking cessation (Choice E) is a modifiable risk factor in the reduction of cardiovascular and pulmonary disease, although uncontrolled hypertension imparts greater relative risk in this case."
          }
        ],
        "answer": 0,
        "explain": [
          "Hypertension is a common cause of chronic systolic and diastolic left-sided heart failure and is considered a modifiable risk factor.",
          "This patient's history, signs, symptoms, and exam findings are consistent with chronic left-sided heart failure.",
          "Given the lack of an elevated jugular venous pulse, it is unlikely the patient has developed right-sided heart failure.",
          "On echocardiography, the patient has a reduced ejection fraction, indicative of systolic heart failure.",
          "On physical exam, there is an S4 gallop with evidence of left ventricular hypertrophy on electrocardiogram, which indicates diastolic heart failure.",
          "Additionally, his chest x-ray demonstrates evidence of pulmonary edema (eg, Kerley B lines), a consequence of left-sided heart failure.",
          "Adequate control of blood pressure decreases afterload and reduces the degree of cardiac myocyte hypertrophy, which decreases the risk of developing heart failure."
        ],
        "takeaway": "Untreated hypertension + left heart failure → control blood pressure.",
        "concept": "**Hypertensive heart failure.** Long-standing untreated hypertension causes left-sided heart failure; controlling blood pressure is the key treatment."
      },
      {
        "id": "cms-im5-23",
        "topic": "Cardiology",
        "stem": "A 42-year-old man is brought to the emergency department 30 minutes after the onset of severe chest pressure and nausea. He has no history of serious illness and takes no medications. He has smoked three packs of cigarettes daily for 20 years. He is employed as a truck driver and has a sedentary lifestyle. He appears anxious and diaphoretic. He is 180 cm (5 ft 11 in) tall and weighs 107 kg (235 lb); BMI is 33 kg/m². His pulse is 44/min and regular, and blood pressure is 160/94 mm Hg. Cardiopulmonary examination shows no abnormalities. Peripheral pulses are normal. An ECG is shown.",
        "image": {
          "src": "/cms/im5/q23.webp",
          "alt": "12-lead ECG with a lead V1 rhythm strip: regular P waves march through at a faster rate than the slow, regular QRS complexes, with no fixed P-R relationship; ST elevation in leads II, III and aVF"
        },
        "ask": "Which of the following is the most likely cardiac rhythm?",
        "options": [
          {
            "t": "Complete heart block",
            "why": "Complete heart block is characterized on an ECG by complete dissociation of P waves from the QRS complex."
          },
          {
            "t": "First-degree atrioventricular block",
            "why": "First-degree atrioventricular block (Choice B) results in a prolonged P-R interval, defined as greater than 200 milliseconds. While this ECG shows some PR intervals greater than 200 milliseconds, the absence of a consistent P-QRS relationship indicates complete heart block."
          },
          {
            "t": "Mobitz type I (Wenckebach type) block",
            "why": "Mobitz type I (Wenckebach type) block (Choice C) is diagnosed when the PR interval progressively lengthens, resulting in a non-conducted beat and resultant absence of the corresponding QRS. Following a short pause, the cycle begins again, resulting in a phenomenon on ECG known as \"grouped beating.\""
          },
          {
            "t": "Mobitz type II block",
            "why": "Mobitz type II block (Choice D) is seen as a consistent P-R interval; however, a number of normal beats are followed by a dropped QRS (a non-conducted P wave). This occurs in a discrete ratio, often three-to-two or two-to-one."
          },
          {
            "t": "Sinus bradycardia",
            "why": "Sinus bradycardia (Choice E) is characterized by a one-to-one ratio of P to QRS, with a ventricular rate less than 60 beats per minute."
          }
        ],
        "answer": 0,
        "explain": [
          "Complete heart block is characterized on an ECG by complete dissociation of P waves from the QRS complex.",
          "This ECG shows an inferior ST-elevation myocardial infarction.",
          "The inferior wall of the heart and the atrioventricular (AV) node often share a common blood supply from the right coronary artery (RCA).",
          "When the RCA is blocked, infarction of both the inferior wall and the AV node can occur, which can lead to an AV block with a junctional escape rhythm.",
          "In normal sinus rhythm, there is a one-to-one relationship between the P wave and QRS complex, which is not seen in the setting of complete heart block.",
          "In fact, there is no relationship between the P and QRS frequencies, with each maintaining its own unique, separate rate per minute.",
          "This ECG shows an escape rhythm; the R-R interval is constant and the QRS complex is narrow suggesting a pacer focus located in the common bundle or just distal to the AV node within the His-Purkinje system."
        ],
        "takeaway": "P waves marching through a slow regular QRS rhythm, no fixed P-R → third-degree (complete) heart block.",
        "concept": "**Complete heart block.** P waves and QRS complexes beat independently; an inferior MI can cause it through ischemia of the AV node."
      },
      {
        "id": "cms-im5-24",
        "topic": "Neurology",
        "stem": "A previously healthy 25-year-old graduate student comes to the physician because of numbness of her left leg, stiffness of her right leg, and urinary urgency. Examination shows increased tone and deep tendon reflexes in the right lower extremity. Babinski sign is present on the right. Sensation to pinprick is decreased over the left lower extremity and below the level of T9 on the left. Sensation to vibration and proprioception is intact. Gait testing shows stiffness and circumduction of the right lower extremity.",
        "ask": "This patient is most likely to have a lesion at which of the following locations?",
        "options": [
          {
            "t": "Brain stem",
            "why": "Lesions within the brain stem (Choice A) typically result in ipsilateral loss of cranial nerve function (variable depending on the location within the brain stem) and contralateral loss of long-tract spinal cord function (ie, CST, ALS, or DC-ML). For example, a lesion within the lateral medulla results in Wallenberg syndrome, manifesting with ipsilateral loss of sensation to the face and contralateral body, along with additional cranial nerve symptomatology such as dysphagia, hoarseness, and decreased gag reflex."
          },
          {
            "t": "Cerebral hemispheres",
            "why": "A lesion within the cerebral hemisphere (Choice B) would result in a contralateral focal neurologic deficit dependent on the location of the lesion. Lesions within the cerebral hemisphere do not result in bilateral asymmetric neurologic exam findings."
          },
          {
            "t": "Peripheral nerves",
            "why": "Peripheral nerve lesions (Choice C) result in symptoms (lower motoneuron weakness, paresthesias, and numbness) within a specific dermatome or peripheral nerve distribution (eg, radial nerve)."
          },
          {
            "t": "Spinal cord",
            "why": "A lesion within the spinal cord can result in injury to a single or multiple spinal cord tracts."
          },
          {
            "t": "No lesion (conversion reaction)",
            "why": "Conversion reaction (Choice E), also referred to as functional neurologic symptom disorder, can result in loss of motor or sensory function that cannot be explained by a physical illness or injury. Patients are often aware of the symptoms but indifferent about their significance (\"/a belle indifference')."
          }
        ],
        "answer": 3,
        "explain": [
          "A lesion within the spinal cord can result in injury to a single or multiple spinal cord tracts.",
          "This can lead to asymmetric physical exam findings depending on the location of the lesion.",
          "Fine touch (pinprick) and temperature are transmitted by the anterolateral spinothalamic (ALS) tract.",
          "Motor function is carried along the lateral corticospinal tract (CST).",
          "Sensation of vibration and proprioception are transmitted along the dorsal columns-medial lemniscus pathway (DC-ML).",
          "A lesion located within the anterior and lateral fascicles of the spinal cord white matter would result in injury to the ALS tract and lateral CST.",
          "This would result in contralateral loss of fine touch and temperature perception since the primary sensory neuron for the ALS tract decussates within the spinal cord along the ventral white commissure, followed by ascent within the anterolateral tract of the spinal cord.",
          "Additionally, there would be findings of ipsilateral motor weakness as motor decussation occurs in the brain stem.",
          "With injury to the lateral CST, the patient would manifest upper motoneuron exam findings such as spasticity, hyperreflexia, and Babinski sign."
        ],
        "takeaway": "Ipsilateral UMN weakness + dorsal column loss, contralateral pain/temp loss → hemisection of the spinal cord.",
        "concept": "**Brown-Séquard pattern.** Weakness and lost vibration/position on one side with lost pain/temperature on the other side localizes the lesion to the spinal cord."
      },
      {
        "id": "cms-im5-25",
        "topic": "Nephrology",
        "stem": "A 38-year-old African American man with accelerated hypertension is admitted to the hospital. His blood pressure is 230/130 mm Hg and he has grade Ill retinopathy. Serum creatinine concentration is 3.7 mg/dL. Antihypertensive therapy is begun. Twenty-four hours later he develops oliguria, and 5 days later his serum creatinine concentration increases to 6.8 mg/dL. He has substernal chest pain and a pericardial friction rub.",
        "ask": "Which of the following is the most likely underlying cause of the pericardial disease?",
        "options": [
          {
            "t": "Collagen vascular disease",
            "why": "Collagen vascular disease (Choice A) relates to systemic genetic and autoimmune connective tissue diseases such as Alport syndrome, systemic sclerosis, systemic lupus erythematosus, Marfan syndrome, or Ehlers Danlos syndrome. All of these conditions would be expected to present with a different constellation of symptoms, some of which have the potential for acute renal failure, but typically this is superimposed on the chronic disease state."
          },
          {
            "t": "Pyogenic infection",
            "why": "Pericarditis related to an infection is common, although this patient demonstrates neither signs of infection nor preceding history (eg, fever, viral prodrome) making pyogenic infection (Choice B), tuberculosis (Choice C), and viral infection (Choice E) unlikely, especially given the temporal relation of the patient's accelerated hypertension to renal failure and pericarditis."
          },
          {
            "t": "Tuberculosis",
            "why": "Pericarditis related to an infection is common, although this patient demonstrates neither signs of infection nor preceding history (eg, fever, viral prodrome) making pyogenic infection (Choice B), tuberculosis (Choice C), and viral infection (Choice E) unlikely, especially given the temporal relation of the patient's accelerated hypertension to renal failure and pericarditis."
          },
          {
            "t": "Uremia",
            "why": "Uremia can present with nausea, asterixis, encephalopathy, platelet dysfunction, and pericarditis."
          },
          {
            "t": "Viral infection",
            "why": "Pericarditis related to an infection is common, although this patient demonstrates neither signs of infection nor preceding history (eg, fever, viral prodrome) making pyogenic infection (Choice B), tuberculosis (Choice C), and viral infection (Choice E) unlikely, especially given the temporal relation of the patient's accelerated hypertension to renal failure and pericarditis."
          }
        ],
        "answer": 3,
        "explain": [
          "Uremia can present with nausea, asterixis, encephalopathy, platelet dysfunction, and pericarditis.",
          "This patient's presentation is consistent with uremic pericarditis in the setting of acute renal failure, as a result of uncontrolled hypertension.",
          "Accelerated hypertension (now known as hypertensive emergency) is defined as an abrupt, significant increase in blood pressure resulting in end-organ damage.",
          "The brain, retina, heart, vasculature, and kidneys are commonly affected, in this case reflected by vision changes in the setting of acute hypertension.",
          "Acutely increased blood pressure can result in end-organ damage to the kidney secondary to glomerular and arteriolar injury, which can sometimes be worsened by abrupt antihypertensive therapy.",
          "If severe enough, oliguria with an associated rise in serum creatinine and blood urea nitrogen can result, leading to symptoms and signs of uremia."
        ],
        "takeaway": "Accelerated hypertension + renal failure + asterixis/pericarditis → uremia (dialysis indication).",
        "concept": "**Uremia.** Kidney failure causes nausea, asterixis, confusion, pericarditis and bleeding from platelet dysfunction."
      },
      {
        "id": "cms-im5-26",
        "topic": "Pulmonology",
        "stem": "A 37-year-old woman comes to the physician for a routine follow-up examination. She has mild, intermittent asthma treated with an albuterol inhaler as needed. During the past 3 weeks, she has had three to four weekly episodes of shortness of breath and wheezing that resolve with use of the inhaler. She has never required intubation for asthma. She is otherwise asymptomatic. She has no other history of serious illness and takes no other medications. There are no known sick contacts. Her temperature is 36.?°C (98°F), pulse is 88/min, respirations are 16/min, and blood pressure is 118/64 mm Hg. Wheezes are heard bilaterally. An x-ray of the chest shows no abnormalities.",
        "ask": "Which of the following is the most appropriate next step in pharmacotherapy?",
        "options": [
          {
            "t": "Increase the dosage of albuterol to four times daily",
            "why": "Albuterol inhalers (Choice A) act as stand-alone treatment for intermittent asthma to assist in shortening symptomatic exacerbations. While albuterol plays a role in the management of all types of asthma, her asthma is mild persistent and requires the addition of a steroid."
          },
          {
            "t": "Add fluticasone",
            "why": "Asthma is characterized by reversible obstruction of the bronchi secondary to hyperreactivity and airway inflammation."
          },
          {
            "t": "Add salmeterol",
            "why": "Salmeterol (Choice C) is a long-acting beta-2 agonist, used in treatment of moderate persistent asthma, working in conjunction with low-dose inhaled corticosteroids."
          },
          {
            "t": "Add theophylline",
            "why": "Theophylline (Choice D) results in bronchodilation through the inhibition of phosphodiesterase. It has a narrow therapeutic window, resulting in significant cardiotoxicity and neurotoxicity. It is a late and/or last-line treatment."
          },
          {
            "t": "Add tiotropium",
            "why": "Tiotropium (Choice E) is a long-acting anti-muscarinic agent resulting in bronchodilation, which is indicated for use in patients with chronic obstructive pulmonary disease."
          }
        ],
        "answer": 1,
        "explain": [
          "Asthma is characterized by reversible obstruction of the bronchi secondary to hyperreactivity and airway inflammation.",
          "Patients present with episodes of wheezing, dry cough, and dyspnea.",
          "On physical examination, wheezes are heard, and there is sometimes a component of prolonged expiration relative to inspiration.",
          "Chest radiographs are typically normal.",
          "Pulmonary function tests may be normal between symptomatic exacerbations but during such episodes demonstrate an obstructive pattern with increased residual volume and total lung capacity.",
          "The severity of asthma is graded based on frequency of day- and night-time symptomatic episodes.",
          "Intermittent asthma is characterized as symptoms occurring ≤2 days per week and S2 nights per month and requires as- needed short-acting bronchodilators for symptomatic relief.",
          "Individuals with mild persistent asthma (such as this patient) exhibit symptoms >2 days per week or >2 nights per month, which requires the addition of daily low-dose inhaled corticosteroids (eg, fluticasone).",
          "Moderate persistent asthma is treated with the addition of long-acting inhaled beta-2 agonists (eg, salmeterol) to the regimen of low-dose inhaled corticosteroids and as-needed short- acting bronchodilator.",
          "Severe persistent asthma is treated with the addition of high-dose corticosteroids to the regimen."
        ],
        "takeaway": "Mild persistent asthma on albuterol alone → add an inhaled corticosteroid (fluticasone).",
        "concept": "**Stepping up asthma treatment.** Persistent symptoms despite a rescue inhaler call for a daily inhaled corticosteroid."
      },
      {
        "id": "cms-im5-27",
        "topic": "Hematology",
        "stem": "During transfusion of a second unit of crossmatched packed red blood cells for lower gastrointestinal bleeding, a 67-year-old woman has the onset of fever and chills. Six months ago, she had gastrointestinal bleeding and had no complications after transfusion of 3 units of crossmatched packed red blood cells. She appears anxious. Her temperature is 39.2°C (102.6°F), pulse is 105/min, respirations are 14/min, and blood pressure is 135/75 mm Hg. Examination of the skin shows no abnormalities. The lungs are clear to auscultation. Serum studies of a post-transfusion sample show no free hemoglobin. A direct antiglobulin (Coombs) test is negative. The ABO blood groups of the patient and donor are verified, and a second crossmatch reconfirms compatibility.",
        "ask": "In addition to intravenous administration of crystalloid solution, which of the following is the most appropriate pharmacotherapy?",
        "options": [
          {
            "t": "Acetaminophen",
            "why": "Acute febrile transfusion reactions occur during the administration of blood transfusions secondary to preformed cytokines in the transfused blood."
          },
          {
            "t": "Dantrolene",
            "why": "Dantrolene (Choice B) is commonly used to treat malignant hyperthermia, which is characterized by rigidity, hyperthermia, and autonomic instability, often due to anesthetic medications or nitrates."
          },
          {
            "t": "Epinephrine",
            "why": "Epinephrine (Choice C) is used to treat anaphylactic transfusion reactions which would be characterized by tachycardia, wheezing, hypotension, angioedema, itching, urticaria, nausea, vomiting, or diarrhea."
          },
          {
            "t": "Penicillin",
            "why": "Penicillin (Choice D) is an antibiotic used to treat various gram-positive and spirochete infections. In the setting of a fever occurring during a transfusion, the time course is likely too abrupt to reflect a new infection, even if acquired from the blood."
          },
          {
            "t": "Prednisone",
            "why": "Prednisone (Choice E) is used to treat multiple inflammatory, atopic, infectious, and autoimmune conditions. It has no specific role in managing an acute febrile transfusion reaction."
          }
        ],
        "answer": 0,
        "explain": [
          "Acute febrile transfusion reactions occur during the administration of blood transfusions secondary to preformed cytokines in the transfused blood.",
          "This reaction is not related to inaccurate cross- matching or administration of an incorrect blood type to the patient.",
          "It is treated with acetaminophen plus fluids to blunt the hypothalamic response to cytokines.",
          "In contrast, hemolytic transfusion reactions would present with a positive Coombs test and free hemoglobin in serum."
        ],
        "takeaway": "Fever during transfusion, no hemolysis or instability → febrile nonhemolytic reaction → acetaminophen.",
        "concept": "**Febrile nonhemolytic transfusion reaction.** Fever and chills without hemolysis come from cytokines and donor white cells; stop the unit and give an antipyretic."
      },
      {
        "id": "cms-im5-28",
        "topic": "Endocrinology",
        "stem": "A 27-year-old woman comes to the physician because of a 3-month history of fatigue, heat intolerance, generalized anxiety, and intermittent palpitations; she has had a 6.8-kg (15-lb) weight loss during this period. Her only medication is an oral contraceptive. Her pulse is 104/min, respirations are 12/min, and blood pressure is 112/78 mm Hg. Examination shows a 2-cm, discrete, firm nodule in the left lobe of the thyroid gland. There is no cervical adenopathy. Her serum thyroid-stimulating hormone concentration is less than 0.3 µU/mL.",
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Graves disease",
            "why": "Graves disease (Choice A) results from the inappropriate production of thyroid-stimulating antibodies. The parenchyma of the gland is diffusely stimulated via this antibody, which has a trophic effect and results in global, as opposed to focal, enlargement of the gland."
          },
          {
            "t": "Medullary carcinoma of the thyroid gland",
            "why": "Medullary (Choice B) and papillary carcinoma (Choice C) of the thyroid result in palpable nodules, however, would typically be nonfunctional, resulting in a euthyroid state or hypothyroidism depending on the size of the lesion."
          },
          {
            "t": "Papillary carcinoma of the thyroid gland",
            "why": "Medullary (Choice B) and papillary carcinoma (Choice C) of the thyroid result in palpable nodules, however, would typically be nonfunctional, resulting in a euthyroid state or hypothyroidism depending on the size of the lesion."
          },
          {
            "t": "Riedel thyroiditis",
            "why": "Riedel thyroiditis (Choice D) is characterized by chronic, invasive fibrosis of the thyroid. It can transiently present with symptoms of hyperthyroidism early in the disease but more often presents with chronic hypothyroidism as gland parenchyma becomes replaced by nonfunctional stroma."
          },
          {
            "t": "Toxic adenoma of the thyroid gland",
            "why": "Hyperthyroidism is characterized by symptoms and signs, including but not limited to heat intolerance, generalized anxiety, palpitations, weight loss, hair loss, sweating, diarrhea, amenorrhea or oligomenorrhea, and tachycardia."
          },
          {
            "t": "Toxic multinodular goiter",
            "why": "Toxic multinodular goiter (Choice F) presents with symptoms of hyperthyroidism and multiple palpable nodules as opposed to a single nodule."
          }
        ],
        "answer": 4,
        "explain": [
          "Hyperthyroidism is characterized by symptoms and signs, including but not limited to heat intolerance, generalized anxiety, palpitations, weight loss, hair loss, sweating, diarrhea, amenorrhea or oligomenorrhea, and tachycardia.",
          "On physical examination, there is often a discrete, single palpable thyroid nodule, multiple nodules, or diffuse enlargement of the gland depending on the etiology.",
          "This patient has a low TSH, confirming the presence of primary hyperthyroidism, and the presence of a nodule on exam in this setting is strongly suggestive of a solitary, hyperfunctioning toxic adenoma."
        ],
        "takeaway": "Hyperthyroidism + single nodule taking up all the tracer → toxic adenoma.",
        "concept": "**Toxic adenoma.** A single hot nodule makes thyroid hormone on its own and suppresses the rest of the gland."
      },
      {
        "id": "cms-im5-29",
        "topic": "Gastroenterology / Oncology",
        "stem": "An 87-year-old woman comes to the physician because of a 2-week history of constant, increasing abdominal pain. The pain is not related to eating. She has had generalized itching for the past week. She underwent a cholecystectomy for gallstones at the age of 63 years. She is 168 cm (5 ft 6 in) tall and weighs 79 kg (175 lb); BMI is 28 kg/m². Her temperature is 37°C (98.6°F), pulse is 76/min, and blood pressure is 142/82 mm Hg. Examination shows excoriations on both upper extremities. Abdominal examination shows mild epigastric tenderness. Results of a complete blood count are within the reference range. Serum studies show:",
        "labs": [
          [
            "Total bilirubin",
            "1.9 mg/dL",
            0
          ],
          [
            "Alkaline phosphatase",
            "305 U/L",
            0
          ],
          [
            "AST",
            "34 U/L",
            0
          ],
          [
            "ALT",
            "42 U/L",
            0
          ],
          [
            "Amylase",
            "56 U/L",
            0
          ]
        ],
        "stem2": "Abdominal ultrasonography shows dilation of the common bile duct and pancreatic duct. The pancreas is poorly visualized because of overlying bowel gas.",
        "ask": "Which of the following is the most likely cause of these findings?",
        "options": [
          {
            "t": "Choledocholithiasis",
            "why": "Choledocholithiasis (Choice A) presents with acute right upper quadrant and epigastric pain, nausea, and vomiting, often following a fatty meal in a patient with either known gallstones or risk factors for them. This patient had a cholecystectomy and while post-cholecystectomy syndromes including ductal stones are possible, they are less likely."
          },
          {
            "t": "Pancreatic adenocarcinoma",
            "why": "Pancreatic adenocarcinoma most commonly occurs in the pancreatic head."
          },
          {
            "t": "Primary biliary cirrhosis",
            "why": "Primary biliary cirrhosis (Choice C) results in destruction of intrahepatic bile ducts and classically presents in middle-aged females. It is characterized by jaundice, pruritus, anorexia, and elevated alkaline phosphatase."
          },
          {
            "t": "Sclerosing cholangitis",
            "why": "Sclerosing cholangitis (Choice D) presents either primarily or in patients with a history of ulcerative colitis. It presents as inflammation and chronic fibrosis of the biliary tree resulting in a beaded appearance to the biliary tree with multifocal strictures. Symptoms of sclerosing cholangitis include anorexia, nausea, vomiting, and malabsorption."
          },
          {
            "t": "Sphincter of Oddi dysfunction",
            "why": "Sphincter of Oddi dysfunction (Choice E) would result in dilated biliary and pancreatic ducts on imaging; however, this would be transient and not necessarily accompanied by an elevation in alkaline phosphatase or additional symptoms such as pain and itching."
          }
        ],
        "answer": 1,
        "explain": [
          "Pancreatic adenocarcinoma most commonly occurs in the pancreatic head.",
          "It is often initially characterized by nonspecific vague abdominal discomfort or weight loss.",
          "As the pancreatic mass increases in size, it can lead to the obstruction and dilation of both the common bile duct and main pancreatic duct, referred to as a double-duct sign on ultrasound.",
          "This can result in painless jaundice and/or pancreatitis from obstruction of these ducts.",
          "If the pancreatic adenocarcinoma continues to spread and results in infiltration of surrounding abdominal viscera and/or encasement of adjacent neurovascular structures, this can manifest with severe abdominal pain.",
          "The nonspecific nature of pancreatic adenocarcinoma's early symptoms creates a diagnostic dilemma, as many benign conditions present similarly.",
          "It is frequently asymptomatic until it creates an obstruction, gastrointestinal dysfunction, perineural or vascular encasement/invasion, or metastatic disease."
        ],
        "takeaway": "Older adult + itch + dilated CBD and pancreatic duct → pancreatic adenocarcinoma.",
        "concept": "**Pancreatic head cancer.** Painful jaundice and itch with a dilated bile duct and pancreatic duct (\"double duct sign\") in an older adult means pancreatic adenocarcinoma."
      },
      {
        "id": "cms-im5-30",
        "topic": "Pulmonology",
        "stem": "A 42-year-old woman comes to the office because of a 3-month history of progressive shortness of breath, cough, and intermittent wheezing. Her cough usually is nonproductive but occasionally has produced white sputum. She is otherwise asymptomatic. Nine months ago, she was intubated and mechanically ventilated for 2 weeks for management of Guillain-Barre syndrome. Her only medication is a daily multivitamin. She has smoked one pack of cigarettes daily for 20 years. She smokes marijuana two times monthly. She does not drink alcohol. Vital signs are within normal limits. Pulse oximetry on room air shows an oxygen saturation of 97%. High-pitched, end-expiratory wheezes are heard in the anterior aspect of the lungs. No crackles are heard. The remainder of the examination shows no abnormalities.",
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Asthma",
            "why": "The patient has a recent history of prolonged intubation, with no reported prior history of asthma (Choice A). Her high-pitched, end-expiratory wheezes and other symptoms are likely secondary to tracheomalacia and its associated expiratory collapse."
          },
          {
            "t": "Guillain-Barre syndrome",
            "why": "Guillain-Barre syndrome (Choice B) is typically self- limited and affects the lungs through diaphragmatic paralysis, not through an obstructive airway mechanism as seen in this patient."
          },
          {
            "t": "Hypersensitivity pneumonitis",
            "why": "Hypersensitivity pneumonitis (Choice C) results in shortness of breath, cough, and fever after exposure to a specific antigen."
          },
          {
            "t": "Paradoxic vocal cord motion",
            "why": "Paradoxic vocal cord motion (Choice D) occurs when the vocal cords close during breathing, resulting in an obstructed airway. There are many causes of paradoxic vocal cord motion, including exercise, coughing, and acid reflux."
          },
          {
            "t": "Tracheomalacia",
            "why": "Tracheomalacia refers to softening and deterioration of the tracheal cartilage, which results in excessive end-expiratory collapse due to atrophy and/or reduction of the tracheal elastic fibers and decreased integrity of tracheal cartilage."
          }
        ],
        "answer": 4,
        "explain": [
          "Tracheomalacia refers to softening and deterioration of the tracheal cartilage, which results in excessive end-expiratory collapse due to atrophy and/or reduction of the tracheal elastic fibers and decreased integrity of tracheal cartilage.",
          "In adults, this most commonly occurs after prolonged intubation with an endotracheal tube, which results in damage to the tracheal cartilage directly, and can increase the risk of tracheomalacia.",
          "Clinically, this presents with shortness of breath, nonproductive cough, and expiratory stridor.",
          "It can also sound like wheezing on lung auscultation."
        ],
        "takeaway": "Months after long intubation: new wheeze and dyspnea → tracheomalacia (or tracheal stenosis).",
        "concept": "**Tracheomalacia after intubation.** Prolonged intubation can weaken the tracheal cartilage, so the airway collapses on expiration, causing cough and wheeze."
      },
      {
        "id": "cms-im5-31",
        "topic": "Nephrology / Cardiology",
        "stem": "A 47-year-old woman with hypertension comes to the physician for a follow-up examination. One month ago, her blood pressure was 200/120 mm Hg, and daily treatment with an oral ACE inhibitor was started. Examination at that visit showed no other abnormalities, and results of serum electrolyte concentrations and renal function studies were within the reference range. Her blood pressure today is 170/90 mm Hg. Examination shows no other abnormalities. Her serum creatinine concentration is 2.5 mg/dL.",
        "ask": "Which of the following is the most appropriate next step in management?",
        "options": [
          {
            "t": "Measurement of plasma renin activity",
            "why": "Measurement of plasma renin activity or urine catecholamine concentration (Choices A and B) would be indicated if symptoms suggestive of secondary hypertension due to elevations in the renin-angiotensin-aldosterone system or due to a pheochromocytoma, respectively, were present."
          },
          {
            "t": "Measurement of urine catecholamine concentration",
            "why": "Measurement of plasma renin activity or urine catecholamine concentration (Choices A and B) would be indicated if symptoms suggestive of secondary hypertension due to elevations in the renin-angiotensin-aldosterone system or due to a pheochromocytoma, respectively, were present."
          },
          {
            "t": "Addition of thiazide diuretic therapy to the current regimen",
            "why": "A second medication may be necessary to control this patient's hypertension (Choice C), but a renovascular cause of hypertension must be addressed before determining the appropriate medication regimen."
          },
          {
            "t": "Increase in the dose of ACE inhibitor",
            "why": "Increasing the dose of ACE inhibitor (Choice D) is inappropriate at this time since it would likely worsen renal function in the setting of renal artery stenosis."
          },
          {
            "t": "MR angiography of the renal arteries",
            "why": "This patient presents with a significant rise in creatinine following initiation of an ACE inhibitor for hypertension management."
          }
        ],
        "answer": 4,
        "explain": [
          "This patient presents with a significant rise in creatinine following initiation of an ACE inhibitor for hypertension management.",
          "ACE inhibitors reduce angiotensin II production, which can lead to a significant reduction in renal blood flow if an existing renal artery stenosis is present.",
          "This reduction in blood flow to the kidneys, if bilateral, can result in a prerenal acute kidney injury, which manifests as a rise in creatinine following administration of the ACE inhibitor.",
          "To diagnose the patient's probable renal artery stenosis, CT or MR angiography can outline the renal artery anatomy to guide therapy."
        ],
        "takeaway": "Severe hypertension + creatinine jump on an ACE inhibitor → image the renal arteries.",
        "concept": "**Renovascular hypertension.** A big rise in creatinine after starting an ACE inhibitor suggests renal artery stenosis."
      },
      {
        "id": "cms-im5-32",
        "topic": "Dermatology / Oncology",
        "stem": "An otherwise healthy 41-year-old woman comes to the physician because of a lesion on the calf for 2 months. A photograph of the lesion is shown.",
        "image": {
          "src": "/cms/im5/q32.webp",
          "alt": "Skin of the calf with an irregular, asymmetric lesion of mixed pink, brown and blue-black colour, with a separate dark satellite spot"
        },
        "ask": "Which of the following is the most appropriate next step in management?",
        "options": [
          {
            "t": "Topical corticosteroid therapy",
            "why": "Corticosteroid therapy (Choice A) would be appropriate if this lesion were inflammatory or atopic (eg, eczema)."
          },
          {
            "t": "Oral dicloxacillin therapy",
            "why": "Antibiotic therapy (Choice B) would be appropriate for an infectious lesion (eg, cellulitis, erysipelas). This lesion is more likely malignant given its concerning features, and these therapies would delay definitive diagnosis and treatment, increasing the risk for distant and lymph node metastases."
          },
          {
            "t": "Cryotherapy with liquid nitrogen",
            "why": "Cryotherapy (Choice C) with liquid nitrogen is indicated for premalignant lesions, such as actinic keratosis, or hyperkeratotic lesions, such as condylomas (warts)."
          },
          {
            "t": "Punch biopsy",
            "why": "Punch biopsy (Choice D) would provide diagnostic information but would not be therapeutic, since a portion of the lesion is left behind, and negative margins would not be confirmed."
          },
          {
            "t": "Surgical excision",
            "why": "A nevus of the skin is more likely to be a malignancy such as melanoma when it demonstrates asymmetry, irregular borders, uneven coloring, diameter ≥6 mm, and rapid evolution."
          },
          {
            "t": "No treatment indicated",
            "why": "This lesion shows several concerning features for an aggressive malignancy, which must be diagnosed and treated (Choice F)."
          }
        ],
        "answer": 4,
        "explain": [
          "A nevus of the skin is more likely to be a malignancy such as melanoma when it demonstrates asymmetry, irregular borders, uneven coloring, diameter ≥6 mm, and rapid evolution.",
          "Appropriate management of a potentially malignant dermatologic lesion consists of excision with negative margins, which is both diagnostic and therapeutic.",
          "This is performed either through minimally invasive surgery such as Mohs, or through a wider traditional surgical excision."
        ],
        "takeaway": "ABCDE features → full excision with margins, not a punch or shave.",
        "concept": "**Suspected melanoma.** An asymmetric, irregular, multicolored lesion should be removed whole (excisional biopsy) so it can be staged."
      },
      {
        "id": "cms-im5-33",
        "topic": "Urology / Geriatrics",
        "stem": "A 77-year-old man with dementia, Alzheimer type, is brought to the physician because of a 1-week history of urinary incontinence. He has had frequent loss of small amounts of urine, especially at night. Abdominal examination shows tenderness and a 10-cm tender suprapubic mass. He can void spontaneously and has a poor urinary stream. Urinalysis shows 4 WBC/hpf and 1+ bacteria.",
        "ask": "Which of the following is the most appropriate next step in management of this patient?",
        "options": [
          {
            "t": "Observation",
            "why": "Observation (Choice A) is inappropriate as this patient presents with a bladder outlet obstruction that must be managed to prevent further complications."
          },
          {
            "t": "X-rays of the abdomen",
            "why": "X-rays of the abdomen (Choice B), and CT scan of the abdomen and pelvis (Choice C) may provide diagnostic information but would not play a role in the immediate management of bladder outlet obstruction from BPH. The urinalysis indicates the presence of bacteriuria, but the patient's symptoms are from BPH and bladder obstruction and are not typical for a urinary tract infection."
          },
          {
            "t": "CT scan of the abdomen and pelvis",
            "why": "X-rays of the abdomen (Choice B), and CT scan of the abdomen and pelvis (Choice C) may provide diagnostic information but would not play a role in the immediate management of bladder outlet obstruction from BPH. The urinalysis indicates the presence of bacteriuria, but the patient's symptoms are from BPH and bladder obstruction and are not typical for a urinary tract infection."
          },
          {
            "t": "Antibiotic therapy",
            "why": "Asymptomatic bacteriuria should not be treated with antibiotic therapy (Choice D) unless the patient is pregnant, or the patient's urinary tract has recently been manipulated for a urologic procedure."
          },
          {
            "t": "Catheterization of the bladder",
            "why": "Urinary retention, nighttime overflow incontinence, and a weak urinary stream are characteristic of benign prostatic hyperplasia (BPH) in older men, which can lead to bladder outlet obstruction."
          }
        ],
        "answer": 4,
        "explain": [
          "Urinary retention, nighttime overflow incontinence, and a weak urinary stream are characteristic of benign prostatic hyperplasia (BPH) in older men, which can lead to bladder outlet obstruction.",
          "The best next step to relieve a bladder outlet obstruction involves catheterization to decompress the urinary bladder and prevent acute complications of prolonged bladder outlet obstruction such as bladder rupture, urothelial cell atrophy or necrosis, hydroureter, hydronephrosis, postrenal azotemia, and/or renal failure."
        ],
        "takeaway": "Older man + dribbling + palpable bladder → catheterize the bladder.",
        "concept": "**Overflow incontinence.** Dribbling with a large tender bladder in an older man means retention from outlet obstruction; drain it with a catheter first."
      },
      {
        "id": "cms-im5-34",
        "topic": "Nephrology",
        "stem": "A 57-year-old man comes to the physician for a routine examination. He feels well. He has rheumatoid arthritis, type 2 diabetes mellitus, hypertension, and hyperlipidemia. Current medications include methotrexate, metformin, lisinopril, simvastatin, and 81-mg aspirin. He drinks one to two glasses of wine each evening. His temperature is 37.2°C (98.9°F), pulse is 88/min, respirations are 16/min, and blood pressure is 138/78 mm Hg. Examination shows an abdominal bruit. Laboratory studies show:",
        "labs": [
          [
            "Serum",
            "",
            0
          ],
          [
            "Na⁺",
            "142 mEq/L",
            1
          ],
          [
            "K⁺",
            "3.5 mEq/L",
            1
          ],
          [
            "Cl⁻",
            "120 mEq/L",
            1
          ],
          [
            "HCO₃⁻",
            "10 mEq/L",
            1
          ],
          [
            "Urea nitrogen",
            "22 mg/dL",
            1
          ],
          [
            "Glucose",
            "134 mg/dL",
            1
          ],
          [
            "Creatinine",
            "1.2 mg/dL",
            1
          ],
          [
            "Urine pH",
            "6.5",
            0
          ]
        ],
        "ask": "Which of the following is the most likely explanation for these findings?",
        "options": [
          {
            "t": "Alcohol use",
            "why": "Alcohol use (Choice A) does not independently alter acid-base pathology outside of extremes such as alcoholic ketoacidosis or consumption of volatile alcohols that are metabolized to organic acids such as methanol and ethylene glycol."
          },
          {
            "t": "Diabetic ketoacidosis",
            "why": "Diabetic ketoacidosis (Choice B) typically occurs in patients with type 1 diabetes mellitus as a result of increased insulin requirements during times of physiologic stress (eg, infection) or insulin nonadherence. Diabetic ketoacidosis results in a metabolic acidosis with an increased anion gap."
          },
          {
            "t": "Lactate production",
            "why": "Increased lactate production (Choice C) can result from any hypoperfusion state, deficiency in the TCA cycle, impaired oxidative phosphorylation, or from vitamin deficiencies (eg, thiamine), and is associated with an increased anion gap metabolic acidosis."
          },
          {
            "t": "Renal tubular acidosis",
            "why": "Renal tubular acidosis (RTA) results in a hyperchloremic, non-anion gap metabolic acidosis from dysregulation of the renal tubules."
          },
          {
            "t": "Salicylate intoxication",
            "why": "Salicylate intoxication (Choice E) initially results in the development of respiratory alkalosis from hyperventilation with a delayed anion gap metabolic acidosis."
          }
        ],
        "answer": 3,
        "explain": [
          "Renal tubular acidosis (RTA) results in a hyperchloremic, non-anion gap metabolic acidosis from dysregulation of the renal tubules.",
          "There are three types of RTA, varying in etiology and pathophysiology, but all resulting in a non-anion gap metabolic acidosis.",
          "This patient demonstrates a low bicarbonate level, with a normal anion gap of 12, consistent with a non-anion gap acidosis.",
          "Distal RTA (type 1) results from a defect in renal secretion of H⁺, which results in the lack of generation of HCO3-, ultimately leading to a metabolic acidosis.",
          "It is characterized by a urine pH >5.5.",
          "The most common causes of type 1 RTA include analgesic nephropathy, congenital obstructive urinary tract anomalies, drugs (eg, amphotericin), and autoimmune diseases resulting in hypergammaglobulinemia (eg, rheumatoid arthritis, Sjogren)."
        ],
        "takeaway": "Non-anion-gap acidosis + inappropriately high urine pH → renal tubular acidosis.",
        "concept": "**Normal anion gap acidosis.** A hyperchloremic acidosis with a urine pH above 5.5 means the kidney cannot acidify urine: distal renal tubular acidosis."
      },
      {
        "id": "cms-im5-35",
        "topic": "Infectious Disease / Gastroenterology",
        "stem": "A 37-year-old man comes to the physician because of difficulty swallowing for 6 days. He says that food becomes stuck in his throat. Over the past 2 weeks, he has had low-grade fever and fatigue. He has had an 11 -kg (25-lb) weight loss over the past year. He has smoked one pack of cigarettes daily for 20 years. He uses intravenous heroin. His temperature is 37.5°C (99.5°F), pulse is 100/min, and blood pressure is 110/78 mm Hg. Examination shows anterior and posterior cervical lymphadenopathy. There are thick white plaques over the buccal mucosa and soft palate. The lungs are clear to auscultation.",
        "ask": "Which of the following is the most likely cause of this patient's dysphagia?",
        "options": [
          {
            "t": "Bacterial endocarditis",
            "why": "Bacterial endocarditis (Choice A) presents classically with fevers, a new heart murmur, evidence of disseminated infection such as septic emboli, and vascular/immunologic phenomena such as Janeway lesions, Osler nodes, Roth spots, and splinter hemorrhages."
          },
          {
            "t": "Esophageal cancer with nodal metastases",
            "why": "Esophageal cancer with nodal metastases (Choice B) could explain the patient's dysphagia, weight loss, and vague systemic symptoms, however, would not classically present with white oropharyngeal plaques, but rather esophageal narrowing with irregular borders from an infiltrative neoplastic mass."
          },
          {
            "t": "HIV infection with candidal esophagitis",
            "why": "Dysphagia has many structural, malignant, neurologic, infectious, and inflammatory causes."
          },
          {
            "t": "Oral cancer with nodal metastases",
            "why": "Oral cancer with nodal metastases (Choice D) could present with a white oral plaque (eg, squamous cell carcinoma); however, this would typically be a solitary plaque as opposed to multiple, thick plaques."
          },
          {
            "t": "Tertiary syphilis",
            "why": "Tertiary syphilis (Choice E) would not be expected to present with multiple white oral plaques; it classically presents with neurologic symptoms, gummas, and aortitis."
          }
        ],
        "answer": 2,
        "explain": [
          "Dysphagia has many structural, malignant, neurologic, infectious, and inflammatory causes.",
          "In the setting of weight loss, fatigue, low-grade fever, and intravenous drug abuse, the white oropharyngeal plaques are consistent with esophagitis from Candida species as a cause of dysphagia, a common opportunistic infection in an immunocompromised host such as a person with HIV.",
          "The patient's cervical lymphadenopathy is likely reactive to the adjacent esophageal infectious process.",
          "Herpes simplex virus and cytomegalovirus are also common infectious etiologies of esophagitis in this population, but these typically present with esophageal ulcers."
        ],
        "takeaway": "Young adult with thrush + painful swallowing → think HIV, Candida esophagitis.",
        "concept": "**Odynophagia in HIV.** Weight loss and painful swallowing with oral thrush suggests HIV with candidal esophagitis."
      },
      {
        "id": "cms-im5-36",
        "topic": "Pulmonology",
        "stem": "A 27-year-old woman is brought to the emergency department because of a 6-hour history of shortness of breath and nonproductive cough. She has had similar episodes, which typically last 18 hours, two to three times weekly during the past 3 months. She is asymptomatic when she runs outside for 45 minutes, five times weekly. She has not had chest pain. She has no history of serious illness, and her only medication is an oral contraceptive. She does not smoke cigarettes. She smokes marijuana once monthly. She moved to a new apartment building 4 months ago and she often uses the communal pool and hot tub. She appears to be in mild respiratory distress. Her temperature is 37.9°C (100.2°F), pulse is 115/min, respirations are 26/min, and blood pressure is 110/60 mm Hg. Pulse oximetry on room air shows an oxygen saturation of 93%. She is not using accessory muscles of respiration. Diffuse, fine crackles are heard prominently at the lung bases; no wheezes are heard. The remainder of the examination shows no abnormalities.",
        "ask": "Which of the following is the most likely cause of this patient's symptoms?",
        "options": [
          {
            "t": "Type of contraceptive use",
            "why": "Contraceptives (Choice A), if primarily estrogen based, may increase the risk of deep venous thrombosis and pulmonary embolism. Pulmonary embolism typically presents with acute-onset chest pain and shortness of breath and would less likely be episodic as in this patient."
          },
          {
            "t": "Hot tub use",
            "why": "Hypersensitivity pneumonitis represents a mixed type III and IV hypersensitivity reaction to various environmental antigens."
          },
          {
            "t": "Illicit drug use",
            "why": "Illicit drug use (Choice C) may result in various degrees of shortness of breath depending on the agent and mode of use. Marijuana, when smoked, can result in tracheobronchial inflammation and/or pneumonitis, although she only smokes once monthly, which does not correlate with the frequency of her symptoms."
          },
          {
            "t": "Swimming pool use",
            "why": "Swimming pool use (Choice D) is not directly associated with hypersensitivity pneumonitis, though could be associated with a chemical pneumonitis from chlorine."
          },
          {
            "t": "Type of exercise",
            "why": "The type of exercise (Choice E) may have an impact on a patient's asthma symptoms, although would not play a role in hypersensitivity pneumonitis."
          }
        ],
        "answer": 1,
        "explain": [
          "Hypersensitivity pneumonitis represents a mixed type III and IV hypersensitivity reaction to various environmental antigens.",
          "This typically results in episodic dyspnea, fever, and cough which starts a few hours after the exposure to the antigen.",
          "Classically, this occurs in farmers and individuals exposed to bird droppings.",
          "It can also occur secondary to the use of hot tubs and resultant antigen exposure, as seen in this patient.",
          "Similarly, her symptoms may also represent a chemical pneumonitis or bronchitis from inhaled chlorine.",
          "Treatment requires avoidance of the specific inciting antigen.",
          "If chronic exposure occurs, this can result in alveolar thickening, noncaseating granuloma formation, and possible upper lobe predominant pulmonary fibrosis."
        ],
        "takeaway": "Episodic dyspnea/cough linked to a place, normal between attacks → hypersensitivity pneumonitis; find the exposure.",
        "concept": "**Hypersensitivity pneumonitis.** Repeated episodes of cough, dyspnea and fever hours after an exposure (here hot tub mycobacteria) that clear away from it."
      },
      {
        "id": "cms-im5-37",
        "topic": "Infectious Disease / Pulmonology",
        "stem": "A 32-year-old homeless man is admitted to the hospital and placed in respiratory isolation because of a 2-week history of fever, chills, and cough productive of blood-tinged sputum. He also has had shortness of breath after walking approximately 100 feet. He has had a 13.6-kg (30-lb) weight loss during the past 6 months. He takes no prescription medications but has a history of intravenous drug use. He is 168 cm (5 ft 6 in) tall and weighs 45 kg (100 lb); BMI is 16 kg/m². His temperature is 38.4°C (101.1°F), pulse is 102/min, respirations are 24/min, and blood pressure is 102/68 mm Hg. He is using accessory muscles of respiration. Pulse oximetry on room air shows an oxygen saturation of 90%. Examination shows shotty cervical lymphadenopathy. There is bilateral wasting of the temporal and supraclavicular muscles. Diffuse crackles are heard throughout both lung fields. His leukocyte count is 11,500/mm³ (70% segmented neutrophils, 1% eosinophils, 1% basophils, 25% lymphocytes, and 3% monocytes). A PPD skin test is negative. A chest x-ray is shown.",
        "image": {
          "src": "/cms/im5/q37.webp",
          "alt": "Chest x-ray: patchy consolidation with cavitation in the right upper lobe and scattered nodular opacities in both lungs"
        },
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Aspiration pneumonia",
            "why": "Aspiration pneumonia (Choice A) occurs in patients at risk for aspiration (eg, elderly, stroke, dementia). It commonly presents with cough and fever following an aspiration episode, with consolidation most commonly occurring in the dependent portions of the right middle or lower lobes."
          },
          {
            "t": "Bronchiectasis",
            "why": "Bronchiectasis (Choice B) refers to chronic dilation of the bronchi and/or bronchioles as a result of chronic necrotizing infection, most commonly related to chronic bronchial obstruction, cystic fibrosis, Kartagener syndrome, and allergic bronchopulmonary aspergillosis."
          },
          {
            "t": "Sarcoidosis",
            "why": "Sarcoidosis (Choice C) is a chronic non-caseating granulomatous systemic inflammatory condition, which most commonly affects the hilar lymph nodes and lungs. Pulmonary sarcoidosis can result in coarse reticular pulmonary opacities, which may progress to a restrictive lung disease from interstitial fibrosis, although acute fever and hemoptysis would be rare."
          },
          {
            "t": "Septic pulmonary embolism",
            "why": "Septic pulmonary emboli (Choice D) typically occur in the setting of endocarditis (eg, tricuspid valve) or infected sources of thromboemboli (eg, Lemierre syndrome)."
          },
          {
            "t": "Tuberculosis",
            "why": "Pulmonary tuberculosis can present in various stages."
          },
          {
            "t": "Wegener granulomatosis",
            "why": "Wegener granulomatosis (Choice F) can result in multifocal cavitary pulmonary nodules, but typically also occurs in the setting of upper respiratory tract symptoms (eg, perforated nasal septum, chronic sinusitis) and glomerulonephritis (eg, hematuria)."
          }
        ],
        "answer": 4,
        "explain": [
          "Pulmonary tuberculosis can present in various stages.",
          "Primary tuberculosis results from an initial exposure to Mycobacterium tuberculosis, leading to the development of hilar lymphadenopathy and a Ghon focus (Ghon complex).",
          "Reactivation tuberculosis (secondary) typically results in apical pulmonary opacity with fibrocaseous cavitary lesions.",
          "This may present clinically with prolonged fever, night sweats, weight loss (including skeletal muscle wasting), and hemoptysis.",
          "A PPD skin test can be negative in the setting of tuberculosis infection if the patient is immunocompromised.",
          "Reactivation tuberculosis requires combination anti-microbial treatment including rifampin, isoniazid, pyrazinamide, and ethambutol, along with initial respiratory isolation."
        ],
        "takeaway": "Upper-lobe infiltrate + weight loss + hemoptysis → TB, even with a negative PPD.",
        "concept": "**Pulmonary tuberculosis.** Fever, weight loss and bloody sputum with an upper-lobe infiltrate in a homeless injection drug user; a negative PPD does not rule it out with HIV or wasting."
      },
      {
        "id": "cms-im5-38",
        "topic": "Musculoskeletal",
        "stem": "A 47-year-old woman comes to the physician for a health maintenance examination. She has mild hyperparathyroidism that does not require treatment. She takes no medications. She does not exercise or eat meat or dairy products. She is 163 cm (5 ft 4 in) tall and weighs 104 kg (230 lb); BMI is 40 kg/m². Examination shows no abnormalities.",
        "ask": "Which of the following is the strongest predisposing factor for osteoarthritis in this patient during the next 10 years?",
        "options": [
          {
            "t": "Calcium deficiency",
            "why": "Calcium deficiency (Choice A), hyperparathyroidism (Choice B), and Vitamin D deficiency (Choice E) increase the risk for osteoporosis secondary to demineralization. Hypocalcemia has been shown to be associated with knee osteoarthritis, although less than obesity. Vitamin D deficiency can result in clinically significant hypocalcemia. Vitamin D deficiency as an independent cause of osteoarthritis has not been clearly established but may contribute to articular cartilage degeneration. Hyperparathyroidism can lead to the development of calcium pyrophosphate deposition disease (pseudogout) with the development of chondrocalcinosis but is not related to noninflammatory osteoarthritis."
          },
          {
            "t": "Hyperparathyroidism",
            "why": "Calcium deficiency (Choice A), hyperparathyroidism (Choice B), and Vitamin D deficiency (Choice E) increase the risk for osteoporosis secondary to demineralization. Hypocalcemia has been shown to be associated with knee osteoarthritis, although less than obesity. Vitamin D deficiency can result in clinically significant hypocalcemia. Vitamin D deficiency as an independent cause of osteoarthritis has not been clearly established but may contribute to articular cartilage degeneration. Hyperparathyroidism can lead to the development of calcium pyrophosphate deposition disease (pseudogout) with the development of chondrocalcinosis but is not related to noninflammatory osteoarthritis."
          },
          {
            "t": "Lack of exercise",
            "why": "A lack of exercise (Choice C) does not directly increase the risk of osteoarthritis, although this may be a surrogate marker of a patient's general daily activities and risk for developing excess weight."
          },
          {
            "t": "Obesity",
            "why": "Osteoarthritis is a noninflammatory arthropathy secondary to deterioration of articular cartilage, often related to multifactorial etiologies with an interplay of systemic and local factors."
          },
          {
            "t": "Vitamin D deficiency",
            "why": "Calcium deficiency (Choice A), hyperparathyroidism (Choice B), and Vitamin D deficiency (Choice E) increase the risk for osteoporosis secondary to demineralization. Hypocalcemia has been shown to be associated with knee osteoarthritis, although less than obesity. Vitamin D deficiency can result in clinically significant hypocalcemia. Vitamin D deficiency as an independent cause of osteoarthritis has not been clearly established but may contribute to articular cartilage degeneration. Hyperparathyroidism can lead to the development of calcium pyrophosphate deposition disease (pseudogout) with the development of chondrocalcinosis but is not related to noninflammatory osteoarthritis."
          }
        ],
        "answer": 3,
        "explain": [
          "Osteoarthritis is a noninflammatory arthropathy secondary to deterioration of articular cartilage, often related to multifactorial etiologies with an interplay of systemic and local factors.",
          "Obesity is one of the most common risk factors for the development of osteoarthritis.",
          "Excess weight results in consistent, increased daily joint stress and degradation of the articular cartilage.",
          "Further, humoral factors from adipose cells plus leptin system derangements cause alterations in metabolism of articular cartilage.",
          "These factors result in an increased rate of degradation."
        ],
        "takeaway": "Risk factor for osteoarthritis → obesity (and age).",
        "concept": "**Osteoarthritis risk.** Obesity is the strongest modifiable risk factor, especially for the knees."
      },
      {
        "id": "cms-im5-39",
        "topic": "Infectious Disease / Urology",
        "stem": "A 47-year-old man is admitted to the hospital for treatment of alcoholic pancreatitis. He is currently receiving intravenous 0.9% saline, intravenous morphine, oral lorazepam for alcohol withdrawal, and multiple vitamins. He has no known allergies. He has smoked one pack of cigarettes daily for 25 years. He drinks one fifth of vodka daily. He frequently has sexual intercourse with prostitutes. On examination, he is diaphoretic. His temperature is 37.4°C (99.3°F), pulse is 88/min, respirations are 18/min, and blood pressure is 150/84 mm Hg. Examination shows no lymphadenopathy. The abdomen is distended with epigastric tenderness. A photograph of the genitalia is shown. There is a lesion under the prepuce. The lesions over the penile shaft are tender, but the lesion over the glans penis is nontender. Serum rapid plasma reagin is negative.",
        "image": {
          "src": "/cms/im5/q39.webp",
          "alt": "Genitalia: a clean-based, painless ulcer on the glans penis, with tender, crusted lesions on the penile shaft"
        },
        "ask": "Which of the following is the most appropriate pharmacotherapy for the lesion on this patient's glans penis?",
        "options": [
          {
            "t": "Acyclovir",
            "why": "Acyclovir (Choice A) is a guanosine analog used for the treatment of herpes simplex virus or varicella zoster virus."
          },
          {
            "t": "Azithromycin",
            "why": "Azithromycin (Choice B) is a macrolide antibiotic commonly used for atypical pneumonia, chlamydia! sexually transmitted infections, and Bordetel/a pertussis infection."
          },
          {
            "t": "Ciprofloxacin",
            "why": "Ciprofloxacin (Choice C) is a fluoroquinolone used for treatment of urinary and gastrointestinal tract infections from gram-negative rods."
          },
          {
            "t": "Doxycycline",
            "why": "Doxycycline (Choice D) is a tetracycline antibiotic effective against a number of gram-negative and gram-positive bacteria, including methicillin-resistant S. aureus, Borrelia, Rickettsia, and Chlamydia."
          },
          {
            "t": "Penicillin",
            "why": "Syphilis is a sexually transmitted disease from the spirochete Treponema pallidum that can present in multiple stages."
          }
        ],
        "answer": 4,
        "explain": [
          "Syphilis is a sexually transmitted disease from the spirochete Treponema pallidum that can present in multiple stages.",
          "Primarily syphilis presents with a painless chancre (ulcer) of the genitalia.",
          "There are typically no systemic signs or symptoms of syphilis infection at this stage.",
          "Rapid plasma reagin can be falsely negative in the primary stage of syphilis.",
          "Dark-field microscopy of fluid from the chancre is the most sensitive test for diagnosis of primary syphilis.",
          "The treatment for primary syphilis is a single benzathine Penicillin G intramuscular injection."
        ],
        "takeaway": "Painless genital ulcer → syphilis → penicillin (RPR can be negative early).",
        "concept": "**Primary syphilis.** A painless, clean-based ulcer on the glans is a chancre; a negative RPR early on does not exclude it. Treat with penicillin."
      },
      {
        "id": "cms-im5-40",
        "topic": "Emergency Medicine",
        "stem": "A 77-year-old man with alcoholism is brought to the emergency department after his landlord found him unconscious in his apartment on a hot summer day. No history is available. On arrival, he is obtunded but is responsive to painful stimuli. His temperature is 40°C (104°F), pulse is 120/min, respirations are 20/min, and blood pressure is 90/60 mm Hg. Examination shows warm, dry skin and dry mucous membranes. The pupils are equally round and reactive to light; ocular movements are intact. The neck is supple. No evidence of trauma is noted. Neurologic examination shows no focal findings. Laboratory studies show:",
        "labs": [
          [
            "Hematocrit",
            "33%",
            0
          ],
          [
            "Leukocyte count",
            "13,500/mm³",
            0
          ],
          [
            "Platelet count",
            "75,000/mm³",
            0
          ],
          [
            "Prothrombin time",
            "13 sec",
            0
          ],
          [
            "Partial thromboplastin time",
            "50 sec",
            0
          ],
          [
            "Serum",
            "",
            0
          ],
          [
            "Na⁺",
            "149 mEq/L",
            1
          ],
          [
            "Cl⁻",
            "110 mEq/L",
            1
          ],
          [
            "K⁺",
            "5.4 mEq/L",
            1
          ],
          [
            "HCO₃⁻",
            "20 mEq/L",
            1
          ],
          [
            "Urea nitrogen",
            "60 mg/dL",
            1
          ],
          [
            "Glucose",
            "50 mg/dL",
            1
          ],
          [
            "Creatinine",
            "3.5 mg/dL",
            1
          ],
          [
            "Bilirubin (total)",
            "4 mg/dL",
            1
          ],
          [
            "AST",
            "150 U/L",
            1
          ],
          [
            "Creatine kinase",
            "550 U/L",
            1
          ],
          [
            "Blood alcohol",
            "0 mg/dL",
            0
          ],
          [
            "Urinalysis",
            "",
            0
          ],
          [
            "Blood",
            "2+",
            1
          ],
          [
            "Protein",
            "1+",
            1
          ],
          [
            "WBC",
            "1–2/hpf",
            1
          ],
          [
            "RBC",
            "1–2/hpf",
            1
          ],
          [
            "Casts",
            "few granular",
            1
          ]
        ],
        "stem2": "An x-ray of the chest and CT scan of the head show no abnormalities.",
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Delirium tremens",
            "why": "Delirium tremens (Choice A) occurs 48-72 hours following cessation of alcohol use in a patient with alcoholism and is characterized by delirium, hallucinations, and autonomic instability."
          },
          {
            "t": "Heat stroke",
            "why": "Heat stroke is characterized by hyperthermia, altered mental status or neurologic deficits, and variable physical signs and symptoms depending on severity."
          },
          {
            "t": "Neuroleptic malignant syndrome",
            "why": "Neuroleptic malignant syndrome (Choice C) occurs secondary to certain classes of medications, such as antipsychotics, and is characterized by hyperthermia, muscle rigidity, and autonomic instability."
          },
          {
            "t": "Subarachnoid hemorrhage",
            "why": "Subarachnoid hemorrhage (Choice D) typically presents with an acute-onset, severe headache, and is shown on imaging as hyperdense material (blood) within the subarachnoid space."
          },
          {
            "t": "Thyroid storm",
            "why": "Thyroid storm (Choice E) presents with hyperthermia, tachycardia, tachypnea, hypertension, diaphoresis, agitation, tremor, nausea, diarrhea, and weight loss, and may progress to high-output heart failure, obtundation, seizure, or coma. It typically occurs in a patient with a known diagnosis of hyperthyroidism following a secondary insult such as infection or physiologic stress from surgery or trauma."
          },
          {
            "t": "Wernicke-Korsakoff syndrome",
            "why": "Wernicke-Korsakoff syndrome (Choice F) occurs secondary to thiamine deficiency and is characterized by neurologic symptoms, including confusion, nystagmus, ophthalmoplegia, and ataxia, followed by dementia and psychosis."
          }
        ],
        "answer": 1,
        "explain": [
          "Heat stroke is characterized by hyperthermia, altered mental status or neurologic deficits, and variable physical signs and symptoms depending on severity.",
          "In this case, this patient was found down, in a hot apartment, presumably from the combined effects of alcohol intoxication and subsequent overheating from the environment.",
          "His exam shows tachycardia, hypotension, and warm, flushed skin.",
          "His workup reveals hypernatremia, hyperchloremia, hyperkalemia, elevated creatinine, elevated blood urea nitrogen, and elevated creatine kinase.",
          "This constellation of findings reflects hyperthermia, severe hypovolemia, rhabdomyolysis, and acute renal failure."
        ],
        "takeaway": "Hot day + temperature 40 °C + confusion + organ injury → heat stroke → rapid cooling.",
        "concept": "**Heat stroke.** Core temperature ≥40 °C with altered mental status after heat exposure, often with dry skin, rhabdomyolysis, liver injury and DIC."
      },
      {
        "id": "cms-im5-41",
        "topic": "Infectious Disease / Dermatology",
        "stem": "A 32-year-old man comes to the emergency department because of swelling of his left hand and redness of his left forearm, wrist, and hand after being involved in a grease fire while working at a restaurant yesterday. After emptying the fryers, a small amount of grease splattered and left small burns on his arms. He does not take any medications. He has a history of \"abnormal liver tests\" and condylomata acuminata. He has had multiple sexual partners during the past 10 years and does not use condoms. His temperature is 38.8°C (101.9°F), pulse is 112/min, respirations are 14/min, and blood pressure is 138/68 mm Hg. A photograph of the left upper extremity is shown. There is no crepitus or fluctuance. Cardiopulmonary examination shows no abnormalities. Laboratory studies show a leukocyte count of 18,000/mm3 with a left shift. X-rays of the left hand show diffuse soft-tissue edema.",
        "image": {
          "src": "/cms/im5/q41.webp",
          "alt": "Left forearm and hand: a red, swollen hand with a pen-marked border at the wrist and a red streak running up the forearm"
        },
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Brown recluse spider bite",
            "why": "Brown recluse spider bites (Choice A) are associated with dermatonecrosis due to cytotoxic venom. Systemic illness is possible, more common in children, elderly, and chronically ill individuals, which can manifest with fever, rashes, and myalgias, and rarely, disseminated intravascular coagulation and end-organ damage."
          },
          {
            "t": "Disseminated gonococcal infection",
            "why": "Disseminated gonococcal infection (Choice B) presents with pustular skin lesions, migratory polyarthralgia, and tenosynovitis."
          },
          {
            "t": "Erysipelas",
            "why": "Erysipelas (Choice C) results from infection of the upper dermis and superficial lymphatics, most commonly from S. pyogenes, and on exam appears as a well-defined region of raised induration and erythema."
          },
          {
            "t": "Fasciitis",
            "why": "Fasciitis (Choice D) refers to infection spreading along a deep fascial plane, most commonly from mixed flora (anaerobic and aerobic bacteria). It typically presents with acute onset of pain, which progresses to anesthesia, at a site of prior trauma or surgery. Evidence of gas production (crepitus), bullae, and severe pain out of proportion to the physical exam are indications of a necrotizing infection."
          },
          {
            "t": "Gout",
            "why": "Gout (Choice E) refers to monosodium urate crystals resulting in inflammatory monoarticular arthritis, classically the first metatarsophalangeal joint. Joint fluid analysis shows needle-shaped, negatively birefringent crystals, with the possibility for erosive changes of underlying cortical bone."
          },
          {
            "t": "Lymphangitis",
            "why": "Lymphangitis refers to inflammation or infection of the lymphatic channels, which often occurs secondary to an infectious source at a location distal to the lymphatic channel, in this case correlating with the location of the patient's burns."
          },
          {
            "t": "Sporotrichosis",
            "why": "Sporotrichosis (Choice G) results from infection by Sporothrix schenckii, a fungus, which grows within the rosettes of conidia plants and is typically introduced through traumatic breakage of the skin (eg, thorn). This results in a local pustule and ulcer formation, with an ascending lymphangitis. The patient's injury was not secondary to injury from vegetation, limiting the likelihood of sporotrichosis as the causative agent for the lymphangitis."
          }
        ],
        "answer": 5,
        "explain": [
          "Lymphangitis refers to inflammation or infection of the lymphatic channels, which often occurs secondary to an infectious source at a location distal to the lymphatic channel, in this case correlating with the location of the patient's burns.",
          "The most common cause of lymphangitis is Streptococcus pyogenes (Group A), with Sporothrix schenckii representing the most common fungal lymphangitis.",
          "Clinically, it presents with erythema in a linear, longitudinal band appearance, which correlates with the associated lymphatic drainage channel.",
          "There is also typically painful lymphadenopathy along the associated lymphatic drainage channel.",
          "This can result in pain and swelling with the possibility for high fevers."
        ],
        "takeaway": "Wound + red streak up the limb + fever → lymphangitis.",
        "concept": "**Lymphangitis.** A red streak running up the arm from a skin break is infection spreading along lymph channels, usually streptococcal."
      },
      {
        "id": "cms-im5-42",
        "topic": "Endocrinology / Cardiology",
        "stem": "A 52-year-old woman comes to the physician for a routine health maintenance examination. She feels well. She has a 3-year history of type 2 diabetes mellitus and hypertension. Current medications include metformin and lisinopril. Her pulse is 68/min, and blood pressure is 116/74 mm Hg. Examination shows no abnormalities. Laboratory studies show a hemoglobin A1c of 6.4%, serum creatinine concentration of 0.7 mg/dL, and serum LDL-cholesterol concentration of 112 mg/dL.",
        "ask": "Which of the following is the most appropriate next step in pharmacotherapy?",
        "options": [
          {
            "t": "Add rosiglitazone to her current regimen",
            "why": "Rosiglitazone (Choice A) is an oral hypoglycemic drug which binds to PPAR-gamma nuclear transcription factor to increase insulin sensitivity."
          },
          {
            "t": "Add simvastatin to her current regimen",
            "why": "Simvastatin is a lipid-lowering agent that primarily reduces LDL in patients with hypercholesterolemia through the inhibition of hydroxymethylglutaryl-CoA reductase."
          },
          {
            "t": "Increase the dosage of lisinopril",
            "why": "Lisinopril (Choice C) inhibits angiotensin converting enzyme, which can be utilized for hypertension management, prevention of diabetic nephropathy, and to decrease mortality in the setting of heart failure management."
          },
          {
            "t": "Increase the dosage of metformin",
            "why": "Metformin (Choice D) is an oral biguanide hypoglycemic agent that serves as the first-line oral treatment for type 2 diabetes mellitus. Neither oral hypoglycemic medication is indicated in this patient with appropriate HbA1c values."
          },
          {
            "t": "No change in therapy is indicated",
            "why": "This patient's LDL level is currently suboptimal, requiring initiation of simvastatin (Choice E)."
          }
        ],
        "answer": 1,
        "explain": [
          "Simvastatin is a lipid-lowering agent that primarily reduces LDL in patients with hypercholesterolemia through the inhibition of hydroxymethylglutaryl-CoA reductase.",
          "While recommendations for lipid levels vary by recommending organization, general recommendations for individuals with diabetes mellitus center around a target LDL <100 mg/dL, HDL >40 mg/dL, and triglycerides <150 mg/dL.",
          "Patients with diabetes mellitus exhibit a higher incidence of cardiovascular disease, with increased morbidity and mortality secondary to macrovascular complications such as myocardial infarction, peripheral arterial disease, and stroke.",
          "It is critical to implement lipid-lowering agents to achieve target ranges for lipoprotein levels.",
          "Treatment of LDL cholesterol levels is considered the first priority for pharmacologic therapy.",
          "Statins are the first-line treatment medication for the improvement of dyslipidemia in the setting of diabetes mellitus."
        ],
        "takeaway": "Diabetes, age 40–75 → start a statin.",
        "concept": "**Statins in diabetes.** Adults 40–75 with diabetes should take a statin whatever their LDL."
      },
      {
        "id": "cms-im5-43",
        "topic": "Hematology",
        "stem": "A previously healthy 72-year-old man is brought to the emergency department because of a 1-day history of episodic memory loss, dizziness, and double vision and a 2-hour history of burning pain in his left great toe. During the past 2 months, he has had a moderate itching sensation over his legs. On arrival, he is conscious and oriented to person, place, and time. His temperature is 37.4°C (99.3°F), pulse is 75/min and regular, and blood pressure is 170/80 mm Hg. Examination shows bluish-red discoloration of the left great toe. There is no pain on movement of the toe. On cardiac examination, no murmurs or gallops are heard. The spleen tip is palpated 3 cm below the left costal margin. Neurologic examination shows no focal findings. Laboratory studies show:",
        "labs": [
          [
            "Hemoglobin",
            "18.5 g/dL",
            0
          ],
          [
            "Hematocrit",
            "62%",
            0
          ],
          [
            "Leukocyte count",
            "13,000/mm³",
            0
          ],
          [
            "Platelet count",
            "420,000/mm³",
            0
          ],
          [
            "Serum",
            "",
            0
          ],
          [
            "Urea nitrogen",
            "22 mg/dL",
            1
          ],
          [
            "Creatinine",
            "1.2 mg/dL",
            1
          ],
          [
            "Ferritin",
            "14 ng/mL",
            1
          ],
          [
            "Uric acid",
            "12.9 mg/dL",
            1
          ]
        ],
        "ask": "Which of the following interventions will most rapidly correct this patient's visual and memory disturbances?",
        "options": [
          {
            "t": "Aspirin therapy",
            "why": "Aspirin (Choice A) irreversibly inhibits cyclooxygenase enzymes 1 and 2 resulting in decreased platelet aggregation but has no effect on red blood cell mass and blood volume."
          },
          {
            "t": "Heparin therapy",
            "why": "Heparin (Choice B) inhibits various clotting factors including thrombin and factor Xa after binding to antithrombin III, resulting in immediate anticoagulation, although not affecting red blood cell mass or concentration."
          },
          {
            "t": "Hydroxyurea therapy",
            "why": "Hydroxyurea (Choice C) inhibits ribonucleotide reductase and is used primarily for the treatment of sickle cell disease."
          },
          {
            "t": "Infusion of 0.9% saline",
            "why": "Infusion of 0.9% saline (Choice D) would result in decreased red blood cell concentration (hematocrit), although would further increase blood volume."
          },
          {
            "t": "Phlebotomy",
            "why": "Polycythemia vera is a chronic myeloproliferative disorder resulting in disordered, increased production of red blood cells, white blood cells, and platelets secondary to a JAK2 mutation."
          }
        ],
        "answer": 4,
        "explain": [
          "Polycythemia vera is a chronic myeloproliferative disorder resulting in disordered, increased production of red blood cells, white blood cells, and platelets secondary to a JAK2 mutation.",
          "It often presents with increased pruritus, especially after hot showers secondary to increased mast cell production.",
          "Additionally, it can result in episodic severe, burning pain with red-blue discoloration secondary to blood clot formation in extremity vessels, referred to as erythromelalgia.",
          "The marked increase in red blood cell production and hematocrit can lead to the development of hyperviscosity syndrome, which presents with blurred vision and central nervous system symptoms related to vascular congestion.",
          "Therapeutic phlebotomy results in decreased red blood cell mass and blood volume, which would be the best initial treatment for reversal of the patient's symptoms."
        ],
        "takeaway": "Polycythemia vera with symptoms → phlebotomy (plus aspirin ± hydroxyurea).",
        "concept": "**Polycythemia vera.** Raised red cell mass with symptoms of hyperviscosity is treated first with phlebotomy to bring the hematocrit below 45%."
      },
      {
        "id": "cms-im5-44",
        "topic": "Gastroenterology",
        "stem": "A previously healthy 27-year-old woman comes to the physician because of a 3-month history of low-grade fever, fatigue, and intermittent diarrhea. She has had one episode of blood in her stool and a 4.5-kg (10-lb) weight loss during this time. She takes no medications. Her father has hypertension, and her older sister has irritable bowel syndrome. The patient does not smoke. She drinks one to two glasses of wine monthly. Her temperature is 37.3°C (99.2°F), pulse is 88/min, respirations are 20/min, and blood pressure is 102/60 mm Hg. Abdominal examination shows diffuse tenderness and no rebound; bowel sounds are increased. Rectal examination shows normal sphincter tone. Test of the stool for occult blood is positive.",
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Celiac disease",
            "why": "Celiac disease (Choice A) is a gluten-sensitive enteropathy resulting from autoimmune-mediated intolerance of gliadin. This results in inflammatory damage to the small bowel mucosa that primarily affects the distal duodenum and/or proximal jejunum, which leads to decreased mucosal absorption."
          },
          {
            "t": "Crohn disease",
            "why": "Inflammatory bowel disease comprises both Crohn disease and ulcerative colitis."
          },
          {
            "t": "Cytomegalovirus colitis",
            "why": "Cytomegalovirus colitis (Choice C) occurs in patients with immunodeficiency, most commonly AIDS, and typically presents with abdominal pain, diarrhea, rectal bleeding, and fever, often superimposed on the patient's primary condition."
          },
          {
            "t": "Giardiasis",
            "why": "Giardiasis (Choice D) presents with foul-smelling, fatty diarrhea and bloating, typically in campers who ingest cysts from standing freshwater."
          },
          {
            "t": "Irritable bowel syndrome",
            "why": "Irritable bowel syndrome (Choice E) presents with recurrent abdominal pain, which improves with defecation, along with a change in frequency and consistency of stool."
          }
        ],
        "answer": 1,
        "explain": [
          "Inflammatory bowel disease comprises both Crohn disease and ulcerative colitis.",
          "Crohn disease is characterized by transmural inflammation that can involve any portion of the gastrointestinal tract, manifesting with skip lesions.",
          "It particularly involves the terminal ileum and typically spares the rectum.",
          "Clinically, it can present with chronic abdominal pain, low-grade fever, weight loss, and watery or bloody diarrhea.",
          "Physical exam findings of Crohn disease include perianal fissures/fistulas, abdominal tenderness, and possible positive fecal occult blood, although bloody stools are not required for the diagnosis.",
          "Colonoscopy can demonstrate aphthous or linear ulcers with luminal strictures, inflammatory lesions, and a cobblestone mucosa.",
          "Biopsy is required for definitive diagnosis."
        ],
        "takeaway": "Young adult + chronic diarrhea + weight loss + fever → inflammatory bowel disease (Crohn).",
        "concept": "**Crohn disease.** Months of fever, diarrhea, weight loss and occasional blood in a young adult suggests Crohn disease."
      },
      {
        "id": "cms-im5-45",
        "topic": "Dermatology",
        "stem": "A 37-year-old woman comes to the physician because of a 3-week history of a rash over her left wrist. She first noticed the rash after she started wearing a new watch, but the rash has not resolved since she stopped wearing the watch 3 days ago. She has a 2-year history of hypertension treated with atenolol. She is wearing perfume today. Examination of the left wrist shows erythematous papules. There are several nevi over the chest and abdomen. The skin is diffusely dry and flakes easily.",
        "ask": "Which of the following is the most likely cause of this patient's symptoms?",
        "options": [
          {
            "t": "Adverse effect of atenolol",
            "why": "Atenolol (Choice A) is a beta-1 selective antagonist, used in the management of hypertension and supraventricular dysrhythmias. Side effects of atenolol include bradycardia and atrioventricular block."
          },
          {
            "t": "Allergic reaction to perfume",
            "why": "While perfume (Choice B) can result in a type IV hypersensitivity reaction, the patient's rash is located specifically at the site of the new watch, which likely contains a component of nickel. Her rash does not appear to demonstrate the appropriate location or timeline to be presumed secondary to the perfume."
          },
          {
            "t": "Dry skin",
            "why": "As well, given the temporal and spatial relationship to the wearing of a new watch, along with erythematous papules, this is unlikely to represent a patch of dry skin (Choice C)."
          },
          {
            "t": "Exposure to nickel",
            "why": "Contact dermatitis is a type IV T cell-mediated hypersensitivity reaction following exposure to an allergen, which results in the development of a pruritic, erythematous, and papular rash."
          },
          {
            "t": "Impaired T-lymphocyte response",
            "why": "Contact dermatitis occurs secondary to a type IV hypersensitivity reaction, which is T-cell dependent, not secondary to an impaired T-lymphocyte response (Choice E)."
          }
        ],
        "answer": 3,
        "explain": [
          "Contact dermatitis is a type IV T cell-mediated hypersensitivity reaction following exposure to an allergen, which results in the development of a pruritic, erythematous, and papular rash.",
          "It is characteristically distributed along the location of clothing, perfume, plant contact, or nickel jewelry contact.",
          "The rashes are often described as linear or angular in shape.",
          "In some cases, the rash can spread from the point of initial contact through transfer of the allergen by hand contact.",
          "Frequent allergens resulting in contact dermatitis are nickel, topical antibiotics, and poison ivy or oak.",
          "Diagnosis for the specific causative allergen can be made through patch testing, with first-line treatments being topical corticosteroids and avoidance of the culprit allergen."
        ],
        "takeaway": "Rash under a watch/buckle/jewelry → nickel contact dermatitis.",
        "concept": "**Allergic contact dermatitis.** An itchy rash exactly where a metal watch sat is nickel allergy, a type IV reaction that can last weeks."
      },
      {
        "id": "cms-im5-46",
        "topic": "Surgery",
        "stem": "A 67-year-old man comes to the emergency department because of a 3-month history of a mass in his right groin that intermittently appears and disappears spontaneously; over the past 3 hours, the mass has become increasingly painful, and he has not been able to make it disappear. He also has had a decreased urinary stream and terminal dribbling with urination. He has smoked one pack of cigarettes daily for 45 years. He has a daily nonproductive morning cough. Abdominal examination shows no distention or tenderness. There is a nonreducible right groin mass; the testes are normal.",
        "ask": "Which of the following is the most appropriate next step in management?",
        "options": [
          {
            "t": "CT scan of the abdomen with contrast",
            "why": "CT scan of the abdomen with contrast (Choice A) would provide additional diagnostic information; however, the diagnosis can be made clinically with reasonable confidence on the basis of the history and physical exam alone. Imaging would delay definitive therapy without adding pertinent information to the clinical picture or advancing the course of therapy."
          },
          {
            "t": "Fine-needle aspiration biopsy",
            "why": "Fine-needle aspiration biopsy (Choice B) would be an appropriate answer if the mass was consistent with lymphadenopathy; however, lymphadenopathy would not explain the previous three months of symptoms."
          },
          {
            "t": "Cystoscopy and urodynamic studies",
            "why": "Cystoscopy and urodynamic studies (Choice C) may be necessary to evaluate this patient's urinary symptoms, but he requires treatment for his acutely urgent presentation related to his inguinal hernia, not his nonurgent urinary issues."
          },
          {
            "t": "Incision and drainage",
            "why": "Incision and drainage (Choice D) would be appropriate therapy for an abscess; however, his presentation is suggestive of an incarcerated hernia as opposed to an abscess, which would present with erythema, fluctuance, and symptoms of local or systemic infection."
          },
          {
            "t": "Immediate groin exploration",
            "why": "Inguinal hernias can be subdivided into reducible, incarcerated, and strangulated categories."
          }
        ],
        "answer": 4,
        "explain": [
          "Inguinal hernias can be subdivided into reducible, incarcerated, and strangulated categories.",
          "The contents of a reducible hernia easily return to their native position with gentle pressure, or with resolution of a triggering maneuver such as a Valsalva.",
          "The contents of incarcerated hernias become trapped within the hernia defect, and in spite of counterpressure, will not return to their native position.",
          "If this type of hernia contains bowel, an obstruction can result.",
          "Strangulated hernias occur when the herniated contents lose their blood supply, with the potential for necrosis or perforation.",
          "This patient presents with three months of symptoms suggestive of an inguinal hernia that was previously reducible, which explains its spontaneous appearance and disappearance.",
          "Now, he presents with three hours of increasing pain with inability to reduce the hernia, which indicates the hernia is incarcerated or strangulated.",
          "If a hernia cannot be manually reduced, surgical reduction is required in the setting of acute symptoms to prevent life-threatening complications."
        ],
        "takeaway": "Painful, irreducible groin hernia → immediate surgical exploration.",
        "concept": "**Incarcerated inguinal hernia.** A hernia that has become painful and will not reduce risks strangulation and needs surgery now."
      },
      {
        "id": "cms-im5-47",
        "topic": "Gastroenterology / Toxicology",
        "stem": "A 42-year-old woman comes to the physician 2 hours after the onset of headache and light-headedness. Her symptoms began approximately 10 minutes after she ate mahimahi (dolphinfish), reheated rice, a lettuce salad, an unrefrigerated cream puff, and unwashed raspberries. She appears slightly flushed.",
        "ask": "Which of the following is most likely to have prevented her symptoms?",
        "options": [
          {
            "t": "Not eating the mahimahi",
            "why": "Scombroid poisoning results from ingestion of accumulated histamine, produced by bacteria from the high histidine content of dark meat fish."
          },
          {
            "t": "Refrigerating the cream puff",
            "why": "Refrigerating the cream puff (Choice B) might reduce the likelihood of S. aureus toxin-mediated diarrhea, but this would not fully or accurately explain the patient's symptoms."
          },
          {
            "t": "Thoroughly reheating the rice",
            "why": "Reheated rice syndrome (Choice C) is occasionally seen due to infection from B. cereus, though typically presents with symptoms such as nausea, vomiting, and diarrhea."
          },
          {
            "t": "Washing the lettuce",
            "why": "Unwashed leafy greens (Choice D) or berries (Choice E) could expose the patient to bacteria, fungi, viruses, or chemical contaminants, all of which would present with primarily gastrointestinal symptoms."
          },
          {
            "t": "Washing the raspberries",
            "why": "Unwashed leafy greens (Choice D) or berries (Choice E) could expose the patient to bacteria, fungi, viruses, or chemical contaminants, all of which would present with primarily gastrointestinal symptoms."
          }
        ],
        "answer": 0,
        "explain": [
          "Scombroid poisoning results from ingestion of accumulated histamine, produced by bacteria from the high histidine content of dark meat fish.",
          "When ingested, the histamine triggers a reaction variably presenting with flushing, urticaria, wheezing, itchiness, blurry vision, abdominal cramping, diarrhea, and headache.",
          "In severe cases, it can present similarly to anaphylaxis.",
          "In this case, the mahimahi may have been improperly stored, leading to the accumulation of the histamine."
        ],
        "takeaway": "Flushing/headache minutes after eating fish → scombroid (histamine) → antihistamines.",
        "concept": "**Scombroid poisoning.** Spoiled dark-meat fish (tuna, mahimahi) carries histamine, causing flushing and headache within minutes."
      },
      {
        "id": "cms-im5-48",
        "topic": "Pulmonology / Critical Care",
        "stem": "Twenty-four hours after nearly drowning, a 24-year-old man in the intensive care unit has not regained consciousness. He was resuscitated at the scene and was intubated and mechanically ventilated en route to the emergency department. In the emergency department, his PO₂ was 80 mm Hg on an FIO₂ of 30%. An x-ray of the chest showed no abnormalities. Now, his temperature is 37.2°C (99°F), pulse is 90/min, and blood pressure is 121/60 mm Hg. His respirations are 14/min on the ventilator. Examination shows no edema. Coarse airway sounds are heard on auscultation; there are no crackles. Heart sounds are distant with no gallops. Laboratory studies show:",
        "labs": [
          [
            "Leukocyte count",
            "8500/mm³",
            0
          ],
          [
            "Segmented neutrophils",
            "80%",
            1
          ],
          [
            "Lymphocytes",
            "20%",
            1
          ],
          [
            "Serum creatinine",
            "1.2 mg/dL",
            0
          ],
          [
            "Arterial blood gas (FIO₂ 100%, PEEP 20 cm H₂O)",
            "",
            0
          ],
          [
            "pH",
            "7.42",
            1
          ],
          [
            "PCO₂",
            "38 mm Hg",
            1
          ],
          [
            "PO₂",
            "60 mm Hg",
            1
          ]
        ],
        "stem2": "An x-ray of the chest is shown.",
        "image": {
          "src": "/cms/im5/q48.webp",
          "alt": "Portable chest x-ray: diffuse, bilateral fluffy opacities through both lungs with a normal-sized heart; endotracheal tube and lines in place"
        },
        "ask": "Which of the following is the most likely cause of this patient's current x-ray findings?",
        "options": [
          {
            "t": "Acute respiratory distress syndrome",
            "why": "Acute respiratory distress syndrome occurs in response to many etiologies, most commonly infectious, inflammatory, and traumatic."
          },
          {
            "t": "Bronchiolitis obliterans",
            "why": "Bronchiolitis obliterans (Choice B) is characterized by chronic inflammation in the bronchioles and, in some cases, alveoli, which leads to deposition of connective tissue and can show an obstructive lung disease pattern on spirometry."
          },
          {
            "t": "Congestive heart failure",
            "why": "Congestive heart failure (Choice C) results from increased filling pressures or impaired forward flow in the heart. This increases hydrostatic pressure in the pulmonary venous circulation, resulting in transudation of fluid from the pulmonary capillaries into the alveolar space, impairing gas exchange. It is not the most likely etiology in a previously healthy young person without cardiomegaly on chest x-ray and a more likely explanation related to recent drowning."
          },
          {
            "t": "Diffuse interstitial pneumonia",
            "why": "Diffuse interstitial pneumonia (Choice D) commonly presents with infectious or inflammatory symptoms such as fever and cough productive of sputum, along with infiltrates on chest x-ray. This patient is afebrile and had a normal chest x-ray on arrival that became abnormal during the hospital course, suggesting that prior to presentation he had been healthy."
          },
          {
            "t": "Idiopathic interstitial fibrosis",
            "why": "Idiopathic interstitial fibrosis (Choice E), also known as idiopathic pulmonary fibrosis, is a restrictive lung disease that often presents in older smokers, resulting in chronic and progressive shortness of breath."
          }
        ],
        "answer": 0,
        "explain": [
          "Acute respiratory distress syndrome occurs in response to many etiologies, most commonly infectious, inflammatory, and traumatic.",
          "The syndrome results from the effect of cytokines on the pulmonary parenchyma from direct or indirect lung injury.",
          "This results in endothelial injury with exudative fluid extending into the alveolar space, resulting in diffuse alveolar damage and noncardiogenic pulmonary edema.",
          "On chest radiographs, this is characterized by diffuse reticular and airspace opacification.",
          "In the case of drowning, aspirated fluid causes local inflammation in the lung, along with the dilution of surfactant, leading to impaired compliance and airspace infiltration.",
          "This can result in persistent hypoxia despite rising positive end-expiratory pressure and increased fraction of inspired oxygen."
        ],
        "takeaway": "Lung injury + bilateral infiltrates + PO₂/FIO₂ < 300 without heart failure → ARDS.",
        "concept": "**ARDS after near-drowning.** Bilateral infiltrates with severe hypoxemia (low PO₂/FIO₂ ratio) and no heart failure develop within a day of the injury."
      },
      {
        "id": "cms-im5-49",
        "topic": "Pulmonology / Trauma",
        "stem": "A 37-year-old man is brought to the emergency department 2 hours after he was involved in a motor vehicle collision in which he was the unrestrained driver of a car without an air bag. He has smoked two packs of cigarettes daily for 15 years. On arrival, he has severe chest pain that is most severe on inspiration. He is 173 cm (5 ft 8 in) tall and weighs 113 kg (250 lb); BMI is 38 kg/m². His pulse is 130/min, respirations are 28/min, and blood pressure is 130/80 mm Hg. Examination shows an ecchymosis over the anterior chest; there is no evidence of fractures. The lungs are clear to auscultation. An x-ray of the chest shows interstitial infiltrates of the lungs bilaterally.",
        "ask": "Which of the following is the most likely cause of this patient's respiratory symptoms?",
        "options": [
          {
            "t": "Fat embolism",
            "why": "Fat embolism (Choice A) typically occurs following a long-bone fracture with resultant fever, tachycardia, tachypnea, hypoxia, petechiae, and conjunctiva! hemorrhage."
          },
          {
            "t": "Flail chest",
            "why": "Flail chest (Choice B) generally results when two or more adjacent ribs are fractured at two or more locations, which results in paradoxical movement of that particular segment of the chest wall."
          },
          {
            "t": "Pulmonary contusion",
            "why": "Pulmonary contusions may occur after blunt or penetrating trauma to the chest."
          },
          {
            "t": "Pulmonary edema",
            "why": "Pulmonary edema (Choice D) often occurs secondary to a hypervolemic state (eg, heart failure, renal failure, cirrhosis) or inflammatory state (eg, pneumonia, acute respiratory distress syndrome) and can present with tachypnea, tachycardia, hypoxia, cough, respiratory distress, and interstitial and/or alveolar opacities."
          },
          {
            "t": "Pulmonary thromboembolism",
            "why": "Pulmonary thromboembolism (Choice E) presents with tachycardia, tachypnea, and pleuritic chest pain, and is unlikely to be related to trauma acutely, though can result from prolonged immobilization following trauma if a thrombus develops and embolizes."
          }
        ],
        "answer": 2,
        "explain": [
          "Pulmonary contusions may occur after blunt or penetrating trauma to the chest.",
          "They often underlie the region of trauma to the chest wall and result from damage to capillaries with associated leakage of intravascular and extravascular fluid into the pulmonary interstitium and alveolar airspaces, respectively.",
          "This can result in hypoxia if it involves and compromises a large enough region of the lung.",
          "On chest radiographs, pulmonary contusions appear as interstitial infiltrates and/or patchy alveolar opacities.",
          "The extent and distribution depend on the mechanism, location, and force of trauma to the chest wall.",
          "Management of pulmonary contusions is supportive with control of pain, pulmonary toilet, lung expansion, and maintenance of adequate ventilation/oxygenation of the patient."
        ],
        "takeaway": "Blunt chest trauma + hypoxemia + patchy opacity → pulmonary contusion.",
        "concept": "**Pulmonary contusion.** Blunt chest trauma bruises the lung, causing hypoxemia and patchy opacities under the injured chest wall within hours."
      },
      {
        "id": "cms-im5-50",
        "topic": "Pulmonology / Rheumatology",
        "stem": "A 27-year-old woman with systemic sclerosis (scleroderma) comes to the physician because of a 4-month history of progressive shortness of breath. Examination shows decreased lung expansion, neck vein distention, and a parasternal heave; diffuse inspiratory crackles are heard on auscultation. She has 3+ pedal edema bilaterally.",
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Angioedema",
            "why": "Angioedema (Choice A) refers to the rapid development of swelling beneath the skin or mucosa related to histamine and/or bradykinin release in the setting of an allergic exposure, use of an ACE inhibitor, or from C1 esterase inhibitor deficiency."
          },
          {
            "t": "Superior vena cava obstruction",
            "why": "Superior vena cava obstruction (Choice B) occurs from obstruction of venous drainage from the head and bilateral upper extremities, often related to an underlying malignancy and associated mass effect, or from thrombosis from an indwelling catheter."
          },
          {
            "t": "Biventricular heart failure",
            "why": "Biventricular heart failure (Choice C) refers to heart failure of both the left and right ventricles. Left heart failure presents with symptoms such as paroxysmal nocturnal dyspnea, orthopnea, and pulmonary edema, which are not seen in this patient."
          },
          {
            "t": "Cirrhosis of the liver",
            "why": "Cirrhosis of the liver (Choice D) occurs secondary to many etiologies, the most common being alcoholic and non- alcoholic fatty liver disease. Cirrhosis presents with ascites, anasarca, jaundice, elevated transaminases, low albumin, and impaired hepatic synthetic function."
          },
          {
            "t": "Cor pulmonale",
            "why": "Cor pulmonale refers to isolated right heart failure secondary to chronic pulmonary pathology with increased pulmonary vascular resistance and right-sided heart pressures."
          },
          {
            "t": "Idiopathic membranous nephropathy",
            "why": "Idiopathic membranous nephropathy (Choice F) is the most common cause of primary nephrotic syndrome and results from many etiologies (eg, non-steroidal anti- inflammatory drug use, hepatitis viruses, systemic lupus erythematosus) and typically presents with massive proteinuria, edema, hyperlipidemia, and a hypercoagulable state."
          },
          {
            "t": "Lymphedema",
            "why": "Lymphedema (Choice G) refers to swelling secondary to abnormal lymphatic drainage of a region, often secondary to surgery, radiation, or invasive parasitiasis."
          },
          {
            "t": "Myxedema",
            "why": "Myxedema (Choice H) refers to facial and periorbital swelling in the setting of hypothyroidism. Pretibial myxedema may be seen in Graves disease."
          },
          {
            "t": "Venous insufficiency",
            "why": "Venous insufficiency (Choice I) often occurs secondary to a history of deep venous thrombosis; it can lead to stasis dermatitis and cutaneous ulcers of the affected extremity."
          }
        ],
        "answer": 4,
        "explain": [
          "Cor pulmonale refers to isolated right heart failure secondary to chronic pulmonary pathology with increased pulmonary vascular resistance and right-sided heart pressures.",
          "This patient has a history of systemic sclerosis (scleroderma), with decreased lung expansion and inspiratory crackles on examination, indicating the presence of underlying interstitial lung disease (ILD) and a restrictive pulmonary pathophysiology.",
          "Chronic ILD is a risk factor for the development of pulmonary hypertension.",
          "Right heart failure presents with venous congestion, seen as jugular venous distention, peripheral edema, and hepatomegaly with or without ascites.",
          "The patient exhibits all of these symptoms, making cor pulmonale secondary to ILD the most likely clinical scenario."
        ],
        "takeaway": "Scleroderma + raised JVP + parasternal heave + edema → cor pulmonale.",
        "concept": "**Pulmonary hypertension in scleroderma.** Lung disease and pulmonary hypertension strain the right ventricle, giving raised neck veins, a parasternal heave and edema."
      }
    ]
  }
];
