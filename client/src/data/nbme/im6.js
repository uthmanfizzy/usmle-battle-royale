/**
 * Internal Medicine CMS Form 6: 50 questions in one block.
 * Explanations follow the form's own answer key (the highlighted option on
 * each answer page), split option by option. Item 30 has no answer page in
 * the source, so its key and explanation are written to current guidelines.
 * Lab tables and the seven pictures were checked against the pages.
 */
export default [
  {
    "id": "s1",
    "name": "Block 1",
    "questions": [
      {
        "id": "cms-im6-1",
        "topic": "Dermatology / Oncology",
        "stem": "A 67-year-old white man comes to the physician because his wife is concerned about a freckle on the back of his neck. He says he has had the freckle for many years, but he has noticed that it has grown during the past 6 months. His brother died of liver cancer at the age of 50 years. Examination shows a 3-cm lesion at the base of the skull. A photograph of the lesion is shown. The remainder of the examination shows no abnormalities.",
        "image": {
          "src": "/cms/im6/q1.webp",
          "alt": "Skin at the back of the neck: an irregular, unevenly pigmented light-to-dark brown patch with blurred borders"
        },
        "ask": "Which of the following is the most appropriate next step in management?",
        "options": [
          {
            "t": "Follow-up examination in 6 months",
            "why": "Given the danger of melanoma, watching or applying topical therapy is also inappropriate."
          },
          {
            "t": "Topical application of retinoic acid",
            "why": "Given the danger of melanoma, watching or applying topical therapy is also inappropriate."
          },
          {
            "t": "Full-thickness biopsy",
            "why": "For melanoma, any biopsy technique other than a full-thickness biopsy is inappropriate, as depth of the lesion is important to determine."
          },
          {
            "t": "Shave biopsy",
            "why": "For melanoma, any biopsy technique other than a full-thickness biopsy is inappropriate, as depth of the lesion is important to determine."
          },
          {
            "t": "Cryoablation",
            "why": "For melanoma, any biopsy technique other than a full-thickness biopsy is inappropriate, as depth of the lesion is important to determine."
          }
        ],
        "answer": 2,
        "explain": [
          "This patient has a long-standing, benign skin lesion that has grown significantly in size on a sun-exposed area during a relatively short time.",
          "The patient photograph shows an irregular lesion with different colors which makes this highly suggestive of melanoma.",
          "For melanoma, any biopsy technique other than a full-thickness biopsy is inappropriate, as depth of the lesion is important to determine."
        ],
        "takeaway": "Changing, irregular pigmented lesion → full-thickness (excisional) biopsy, never shave or freeze it.",
        "concept": "**Biopsying a possible melanoma.** A long-standing spot that grows and has irregular colour needs a full-thickness biopsy so its depth (Breslow thickness) can be measured."
      },
      {
        "id": "cms-im6-2",
        "topic": "Infectious Disease",
        "stem": "A 24-year-old woman has had intermittent fever, malaise, and a generalized rash for 2 weeks. Her temperature is 37.2°C (99°F), pulse is 80/min, respirations are 14/min, and blood pressure is 124/76 mm Hg. There is a generalized erythematous maculopapular rash over the palms and soles. She has patchy alopecia of the scalp and eyebrows. Hematocrit is 36%, and leukocyte count is 9000/mm³ (70% segmented neutrophils and 30% lymphocytes). She is given intravenous aqueous penicillin G. Two hours later, she has severe chills, headache, tachycardia, flushing, and hyperventilation. Her temperature is 39.4°C (103°F), and blood pressure is 90/60 mm Hg.",
        "ask": "Which of the following is the most likely cause of her acute condition?",
        "options": [
          {
            "t": "Chronic meningococcemia",
            "why": "Chronic meningococcemia is a possibility but not the cause of the effects noted after penicillin injection; the same applies for Rocky Mountain spotted fever."
          },
          {
            "t": "Jarisch-Herxheimer reaction",
            "why": "However, the worsening of the condition after penicillin points strongly to the presence of a Jarisch-Herxheimer reaction. This is caused by direct injury to bacteria and results in the release of endotoxin and causes signs of sepsis. Patients are typically at risk of shock, but this is typically self-limiting."
          },
          {
            "t": "Rocky Mountain spotted fever",
            "why": "Chronic meningococcemia is a possibility but not the cause of the effects noted after penicillin injection; the same applies for Rocky Mountain spotted fever."
          },
          {
            "t": "Systemic lupus erythematosus",
            "why": "Systemic lupus would not have this effect following a penicillin injection."
          },
          {
            "t": "Toxic shock syndrome",
            "why": "There is no clinical evidence to suggest this is toxic shock syndrome, which may initially present as a similar diffuse erythematous macular rash that includes involvement of the palms and soles, but it typically progresses to desquamation of the palms and soles one to two weeks later and is often accompanied by multiorgan system involvement."
          }
        ],
        "answer": 1,
        "explain": [
          "This patient received penicillin for treatment of a subacute infection that is consistent with tick-borne illnesses such as Rocky Mountain spotted fever.",
          "However, the worsening of the condition after penicillin points strongly to the presence of a Jarisch-Herxheimer reaction.",
          "This is caused by direct injury to bacteria and results in the release of endotoxin and causes signs of sepsis.",
          "Patients are typically at risk of shock, but this is typically self-limiting."
        ],
        "takeaway": "Hours after penicillin for syphilis: fever, chills, hypotension → Jarisch-Herxheimer reaction (self-limited, supportive care).",
        "concept": "**Jarisch-Herxheimer reaction.** Fever, rigors, flushing and low blood pressure within hours of treating secondary syphilis (rash on palms and soles, patchy alopecia) come from released bacterial products."
      },
      {
        "id": "cms-im6-3",
        "topic": "Endocrinology / Surgery",
        "stem": "A 53-year-old man notices a lump in his neck. Examination shows a hard 2-cm nodule in the lower left pole of the thyroid gland. Needle biopsy shows papillary carcinoma, and he undergoes total thyroidectomy. Five days later, he reports facial numbness and tingling, muscle pain, and hoarseness. Physical examination shows laryngeal stridor and a positive Chvostek sign.",
        "ask": "Which of the following is the most appropriate management?",
        "options": [
          {
            "t": "Hydration with 0.9% isotonic saline intravenously",
            "why": "Administration of 0.9% isotonic saline followed by diuresis would be appropriate in the management of hypercalcemia but would not be appropriate in this patient."
          },
          {
            "t": "Administration of calcium gluconate intravenousl)l",
            "why": "Immediate treatment with intravenous calcium gluconate is warranted."
          },
          {
            "t": "Administration of glucocorticoids",
            "why": "Corticosteroids may induce tetany in hypoparathyroid patients and would be inappropriate at this time."
          },
          {
            "t": "Administration of 50,000 U of vitamin D",
            "why": "High dose vitamin D is often used in the chronic management of hypoparathyroidism but is not indicated in this emergency situation."
          },
          {
            "t": "Endotracheal intubation",
            "why": "While the patient has evidence of stridor, he does not yet show signs of respiratory compromise, and treatment of the hypocalcemia should abate the laryngospasm, making endotracheal intubation at this time inappropriate."
          }
        ],
        "answer": 1,
        "explain": [
          "The patient is exhibiting signs of severe hypocalcemia, due to acute hypoparathyroidism, a known complication of thyroidectomy.",
          "Immediate treatment with intravenous calcium gluconate is warranted."
        ],
        "takeaway": "Post-thyroidectomy stridor + Chvostek sign → IV calcium gluconate.",
        "concept": "**Hypocalcemia after thyroidectomy.** Damage to the parathyroids causes tingling, Chvostek sign and laryngospasm; give intravenous calcium gluconate at once."
      },
      {
        "id": "cms-im6-4",
        "topic": "Gastroenterology / Pharmacology",
        "stem": "A 77-year-old man comes to the physician because of a 3-month history of intermittent mild abdominal pain. He also has had rectal pain with bowel movements and occasionally notices traces of red blood in his stool. He has type 2 diabetes mellitus, benign prostatic hyperplasia, and hypertension. Current medications include insulin, tamsulosin, lisinopril, and hydrochlorothiazide; verapamil was added 4 months ago. A colonoscopy performed 1 year ago showed no abnormalities. He is not in distress. His blood pressure is 108/72 mm Hg. Examination shows moist mucous membranes. The abdomen is slightly distended and nontender. The prostate is enlarged, and there is an external hemorrhoid. Rectal examination shows hard stool in the rectal vault. Sensation to light touch and vibration is intact over the distal lower extremities. An x-ray of the abdomen shows multiple air-fluid levels and stool throughout the bowel.",
        "ask": "Which of the following is the most likely cause of this patient's current symptoms?",
        "options": [
          {
            "t": "Adverse effect of verapamil",
            "why": "Dose-dependent constipation is a well-known side effect of verapamil and can be seen in up to 25% of patients, and given the timing of his symptoms after verapamil was started, it is the most likely cause."
          },
          {
            "t": "Colon cancer",
            "why": "While colon cancer can cause abdominal discomfort, constipation, and hematochezia, a normal colonoscopy just one year ago makes this much less likely."
          },
          {
            "t": "Dehydration",
            "why": "The presence of moist mucus membranes makes dehydration leading to constipation much less likely as well."
          },
          {
            "t": "Diabetic neuropathy of the colon",
            "why": "Diabetic neuropathy can lead to motility dysfunction in the GI tract but is more commonly associated with gastroesophageal reflux, gastroparesis, and chronic diarrhea; this is also more likely amongst type 1 diabetics vs. type 2 diabetics."
          },
          {
            "t": "Metastatic prostate cancer",
            "why": "The most common symptom at presentation of metastatic prostate cancer is bone pain; among other symptoms at presentation, urinary symptoms such as hematuria, inability to void or incontinence are much more likely than constipation."
          }
        ],
        "answer": 0,
        "explain": [
          "With a presentation of abdominal pain, pain with bowel movements, intermittent hematochezia, and external hemorrhoids, constipation is the most likely cause of the patient's symptoms.",
          "Dose-dependent constipation is a well-known side effect of verapamil and can be seen in up to 25% of patients, and given the timing of his symptoms after verapamil was started, it is the most likely cause."
        ],
        "takeaway": "New constipation after starting verapamil, normal colonoscopy → adverse effect of verapamil.",
        "concept": "**Drug-induced constipation.** Verapamil commonly causes constipation, which can lead to hemorrhoids and painful defecation."
      },
      {
        "id": "cms-im6-5",
        "topic": "Neurology / Infectious Disease",
        "stem": "A 52-year-old woman with hypertension and type 2 diabetes mellitus is admitted to the hospital because of a 2-day history of increasing confusion. She is left-hand dominant. Her medications are lisinopril and metformin. On admission, she is awake and alert. Her temperature is 38.3°C (101°F), pulse is 100/min, and blood pressure is 130/70 mm Hg. On examination, muscle strength is 5/5 bilaterally. Sensation to light touch and pinprick is intact. Coordination is normal. She cannot recall a name and address after 5 minutes. A T2-weighted MRI of the brain is shown.",
        "image": {
          "src": "/cms/im6/q5.webp",
          "alt": "Axial T2-weighted MRI of the brain: high signal and swelling in the medial temporal lobe"
        },
        "ask": "Which of the following is the most appropriate pharmacotherapy?",
        "options": [
          {
            "t": "Acyclovir",
            "why": "MRI shows hyperattenuation in the temporal lobe, making herpes simplex encephalitis the most likely diagnosis and thus acyclovir the best option."
          },
          {
            "t": "Ceftriaxone",
            "why": "Ceftriaxone would treat meningococcal meningitis which is less likely but might be an appropriate empiric therapy before the MRI."
          },
          {
            "t": "Dexamethasone",
            "why": "Dexamethasone would be appropriate for bacterial meningitis."
          },
          {
            "t": "Low-molecular-weight heparin",
            "why": "There is no indication to provide heparin."
          },
          {
            "t": "Mannitol",
            "why": "There is no suggestion of brain edema, so mannitol is not necessary."
          },
          {
            "t": "Pyrimethamine-sulfadiazine",
            "why": "Pyrimethamine-sulfadiazine is used to treat toxoplasmosis which may cause these symptoms but is more likely in patients that are immunocompromised which this patient is not."
          }
        ],
        "answer": 0,
        "explain": [
          "This patient is a 52-year-old woman who comes to the office because of encephalopathy but no other neurologic findings on examination.",
          "She is febrile.",
          "Meningitis and encephalitis are a concern.",
          "MRI shows hyperattenuation in the temporal lobe, making herpes simplex encephalitis the most likely diagnosis and thus acyclovir the best option."
        ],
        "takeaway": "Fever + confusion + temporal lobe lesion → herpes simplex encephalitis → IV acyclovir.",
        "concept": "**HSV encephalitis.** Fever, confusion and memory loss with temporal lobe signal change on MRI; start intravenous acyclovir straight away."
      },
      {
        "id": "cms-im6-6",
        "topic": "Pulmonology",
        "stem": "A previously healthy 52-year-old man comes to the physician because of a 6-month history of cough productive of white sputum. He has had no chest pain. He has smoked one pack of cigarettes daily for 25 years. His pulse is 80/min and regular, respirations are 18/min, and blood pressure is 136/86 mm Hg. Breath sounds are decreased throughout with a prolonged expiratory phase. Cardiac examination shows no abnormalities. Spirometry shows an FEV₁:FVC ratio of 0.65.",
        "ask": "Which of the following is the most likely explanation for these findings?",
        "options": [
          {
            "t": "Alveolar destruction and fibrosis",
            "why": "The pathophysiology of emphysema is predominately that of alveolar destruction and fibrosis."
          },
          {
            "t": "Diffuse infiltrative disease of the lung parenchyma",
            "why": "A diffuse infiltrative parenchymal lung disease such as idiopathic pulmonary fibrosis or diffuse thickening of the pleura would most likely lead to a restrictive pattern on spirometry, with decreased FEV₁ and FVC, with a FEV₁:FVC ratio> 0.7."
          },
          {
            "t": "Diffuse thickening of the pleura",
            "why": "A diffuse infiltrative parenchymal lung disease such as idiopathic pulmonary fibrosis or diffuse thickening of the pleura would most likely lead to a restrictive pattern on spirometry, with decreased FEV₁ and FVC, with a FEV₁:FVC ratio> 0.7."
          },
          {
            "t": "Histamine-mediated bronchospasm and edema",
            "why": "Histamine-mediated bronchospasm and edema is more likely to present as episodes of dyspnea and may be worsened by exercise or by certain triggers; cough may be present but is typically more common at night or in early morning."
          },
          {
            "t": "Mass effect in peripheral lung parenchyma",
            "why": "A lung mass in the peripheral parenchyma of the lung is not likely to cause changes in spirometry; chronic cough may indeed be a symptom of lung mass but is more common with more central masses that affect the larger airways."
          }
        ],
        "answer": 0,
        "explain": [
          "With chronic cough over 6 months, significant smoking history, and physical exam suggestive of hyperinflation and expiratory obstruction, the patient's history and exam are strongly suggestive of chronic obstructive pulmonary disease/emphysema.",
          "The FEV₁:FVC ratio of less than 0.7 essentially confirms the diagnosis.",
          "The pathophysiology of emphysema is predominately that of alveolar destruction and fibrosis."
        ],
        "takeaway": "Smoker + FEV₁:FVC < 0.7 → COPD/emphysema = alveolar wall destruction.",
        "concept": "**Emphysema.** A long-time smoker with cough, hyperinflation and FEV₁:FVC below 0.7 has COPD, driven by destruction of alveolar walls."
      },
      {
        "id": "cms-im6-7",
        "topic": "Urology / Trauma",
        "stem": "A previously healthy 22-year-old man is brought to the emergency department 1 hour after he was hit in his right flank by a hockey stick. He reports no blood in his urine. He rates his pain as a 6 on a 10-point scale. His pulse is 100/min, and blood pressure is 140/90 mm Hg. Examination shows moderate tenderness to palpation over the right flank. His hematocrit is 42%. Urinalysis shows no abnormalities.",
        "ask": "Which of the following is the most appropriate next step in diagnosis?",
        "options": [
          {
            "t": "Diagnostic laparoscopy",
            "why": "He is not showing any signs of hemodynamic instability or active bleeding, so urgent surgical intervention is not warranted."
          },
          {
            "t": "Renal arteriography",
            "why": "Renal arteriography may be warranted in the setting of ongoing bleeding from renal trauma to allow for angioembolization; in the absence of hematuria, it is not warranted here."
          },
          {
            "t": "Retrograde urethrography",
            "why": "Retrograde urethrography would be indicated in the setting of suspected urethral injury in the setting of trauma to the penis, scrotum, perineum, or pelvis, which is not the case here."
          },
          {
            "t": "Spiral CT scan of the abdomen",
            "why": "If hematuria were present, evaluation with CT scan of the abdomen would be warranted."
          },
          {
            "t": "No further testing is indicated",
            "why": "In the absence of hematuria on urinalysis, the likelihood of renal trauma is low, and no further imaging or evaluation is required."
          }
        ],
        "answer": 4,
        "explain": [
          "The patient presents with blunt trauma to the flank which may result in renal traumatic injury.",
          "In the absence of hematuria on urinalysis, the likelihood of renal trauma is low, and no further imaging or evaluation is required."
        ],
        "takeaway": "Stable patient, blunt flank trauma, no hematuria → no further testing.",
        "concept": "**Blunt flank trauma without hematuria.** A stable adult with no blood in the urine (gross or microscopic) has a very low chance of significant kidney injury and needs no imaging."
      },
      {
        "id": "cms-im6-8",
        "topic": "Hematology",
        "stem": "A 24-year-old woman, gravida 1, para 1, comes to the physician because of a 3-month history of fatigue. Menses occur at regular intervals with no excessive bleeding. She takes no medications or vitamin supplements. Examination shows no abnormalities except for pale conjunctivae. Her hemoglobin concentration is 9 g/dL. A blood smear is shown.",
        "image": {
          "src": "/cms/im6/q8.webp",
          "alt": "Blood smear: small, pale red cells with enlarged central pallor (hypochromic, microcytic) and a few pencil cells"
        },
        "ask": "This patient most likely has a deficiency of which of the following?",
        "options": [
          {
            "t": "Folic acid",
            "why": "Niacin and B6 would not likely lead to anemia, and folate and B1 deficiencies have macrocytosis."
          },
          {
            "t": "Iron",
            "why": "A premenopausal woman with anemia who has regular menses and no other history of nutritional deficiencies would most likely have iron deficiency anemia caused from blood loss. Blood smear shows hypochromia and supports this diagnosis."
          },
          {
            "t": "Niacin",
            "why": "Niacin and B6 would not likely lead to anemia, and folate and B1 deficiencies have macrocytosis."
          },
          {
            "t": "Vitamin B1 (thiamine)",
            "why": "Niacin and B6 would not likely lead to anemia, and folate and B1 deficiencies have macrocytosis."
          },
          {
            "t": "Vitamin B6",
            "why": "Niacin and B6 would not likely lead to anemia, and folate and B1 deficiencies have macrocytosis."
          }
        ],
        "answer": 1,
        "explain": [
          "A premenopausal woman with anemia who has regular menses and no other history of nutritional deficiencies would most likely have iron deficiency anemia caused from blood loss.",
          "Blood smear shows hypochromia and supports this diagnosis."
        ],
        "takeaway": "Hypochromic microcytic smear in a young woman → iron deficiency.",
        "concept": "**Iron deficiency anemia.** Small, pale red cells in a young woman after pregnancy point to iron deficiency."
      },
      {
        "id": "cms-im6-9",
        "topic": "Cardiology / Vascular",
        "stem": "A 62-year-old woman comes to the physician 8 days after she had loss of consciousness while combing her hair. She says she felt light-headed before she passed out. During the past 3 months, she has had two similar episodes and has noticed that her left arm tires easily. She is left-handed. She has hypertension treated with hydrochlorothiazide and atenolol. She has smoked one pack of cigarettes daily for 40 years. Her pulse is 76/min and regular, and blood pressure is 148/92 mm Hg in the right arm. Heart sounds are normal. The radial and brachial pulses are absent on the left and present on the right. Pedal pulses are decreased bilaterally. Muscle strength and sensation are normal.",
        "ask": "Which of the following is the most likely cause of this patient's symptoms?",
        "options": [
          {
            "t": "Coarctation of the aorta",
            "why": "Coarctation of the aorta and a cervical rib could cause the vascular symptoms of weakened pulses in the left arm, but typically would not lead to syncope and occur much earlier in life."
          },
          {
            "t": "Left cervical rib",
            "why": "Coarctation of the aorta and a cervical rib could cause the vascular symptoms of weakened pulses in the left arm, but typically would not lead to syncope and occur much earlier in life."
          },
          {
            "t": "Raynaud disease",
            "why": "Raynaud disease is vasoocclusion of the small vessels and often has red, blue, and white skin discoloration, which is absent in this patient."
          },
          {
            "t": "Subclavian steal syndrome",
            "why": "The \"steal\" comes from retrograde vertebral artery flow to aid blood flow to the affected arm, which leads to a loss of consciousness."
          },
          {
            "t": "Thromboangiitis obliterans",
            "why": "Thromboangiitis obliterans is certainly possible in this patient, but this disease affects medium to small vessels and the distribution of symptoms in this patient clearly are in large vessels."
          },
          {
            "t": "Transient ischemic attack",
            "why": "A transient ischemic attack could explain the syncope, particularly in the vertebrobasilar system, but would not cause the peripheral symptoms."
          }
        ],
        "answer": 3,
        "explain": [
          "This patient has subclavian steal syndrome, which is a proximal stenosis of the subclavian artery.",
          "Physical examination shows there is absent left-sided pulses, hypertension, a history of smoking (cardiovascular risk factors), and weakened leg pulses which is the likely presence of peripheral vascular disease and together support the diagnosis.",
          "The \"steal\" comes from retrograde vertebral artery flow to aid blood flow to the affected arm, which leads to a loss of consciousness."
        ],
        "takeaway": "Syncope with arm use + weak pulse on one side → subclavian steal syndrome.",
        "concept": "**Subclavian steal.** Narrowing of the subclavian artery before the vertebral branch reverses vertebral flow when the arm is used, causing syncope; look for weak pulses and lower blood pressure in that arm."
      },
      {
        "id": "cms-im6-10",
        "topic": "Cardiology / Nephrology",
        "stem": "A 62-year-old woman comes to the physician for a follow-up examination. Her blood pressure was 140/90 mm Hg 3 months ago and 138/92 mm Hg 6 months ago. She has a 5-year history of type 2 diabetes mellitus well controlled with metformin. Her only other medication is aspirin. She has tried to limit her sodium intake to 2 g daily and reports moderate success. Her pulse is 80/min, and blood pressure is 145/85 mm Hg. Funduscopic examination shows no abnormalities. An S4 is heard. Urinalysis shows:",
        "labs": [
          [
            "Glucose",
            "negative",
            0
          ],
          [
            "Protein",
            "1+",
            0
          ],
          [
            "RBC",
            "none",
            0
          ],
          [
            "WBC",
            "none",
            0
          ]
        ],
        "stem2": "An ECG shows no abnormalities.",
        "ask": "Which of the following is the most appropriate next step in management?",
        "options": [
          {
            "t": "Schedule a follow-up visit in 3 months",
            "why": "Scheduling a follow-up examination or reducing the patient's sodium intake is incorrect because this patient meets the indications for treatment."
          },
          {
            "t": "Decrease her sodium intake to 1 g daily",
            "why": "Scheduling a follow-up examination or reducing the patient's sodium intake is incorrect because this patient meets the indications for treatment."
          },
          {
            "t": "Begin hydrochlorothiazide therapy",
            "why": "While hydrochlorothiazide and metoprolol would improve her blood pressure, they do not have the same renal effects."
          },
          {
            "t": "Begin lisinopril therapy",
            "why": "Proteinuria was present and, of the available options, lisinopril is the most evidence-based drug to delay the onset of kidney disease in patients with type 2 diabetes mellitus and hypertension."
          },
          {
            "t": "Begin metoprolol therapy",
            "why": "While hydrochlorothiazide and metoprolol would improve her blood pressure, they do not have the same renal effects."
          }
        ],
        "answer": 3,
        "explain": [
          "The patient is a 62-year-old woman who has had two consecutive measurements of elevated blood pressure and a diagnosis of hypertension.",
          "Proteinuria was present and, of the available options, lisinopril is the most evidence-based drug to delay the onset of kidney disease in patients with type 2 diabetes mellitus and hypertension."
        ],
        "takeaway": "Diabetic with raised BP + proteinuria → start an ACE inhibitor (lisinopril).",
        "concept": "**Hypertension in diabetes with proteinuria.** An ACE inhibitor (or ARB) lowers blood pressure and protects the kidneys."
      },
      {
        "id": "cms-im6-11",
        "topic": "Urology / Infectious Disease",
        "stem": "A 35-year-old man has had recurrent episodes of dysuria and pelvic pain over the past 2 years. He is sexually active. Examination shows a tender prostate. Urinalysis shows 2-5 WBC/hpf. A urine culture is negative.",
        "ask": "Which of the following is the most likely cause?",
        "options": [
          {
            "t": "Chancroid",
            "why": "Chancroid is caused by Haemophilus ducreyi and causes painful genital ulcerations and does not cause symptoms of dysuria and urethritis."
          },
          {
            "t": "Chlamydia trachomatis",
            "why": "While the most common etiologic agents are gram negative rods such as E. coli, a negative urine culture should prompt evaluation for Chlamydia trachomatis in sexually active men."
          },
          {
            "t": "Herpes simplex",
            "why": "While primary infection with herpes simplex virus can cause dysuria, chronic, recurrent herpes simplex typically presents with small vesicular and ulcerative genital lesions."
          },
          {
            "t": "Syphilis",
            "why": "Syphilis, caused by Treponema pallidum, is associated with an ulcerative lesion (chancre) in early infection, which may progress to secondary and tertiary syphilis in chronic infection, which may present with systemic involvement of the cardiovascular or nervous systems."
          },
          {
            "t": "Trichomonas vaginalis",
            "why": "Trichomonas vaginalis, while a rare cause of urethritis in men, can be identified in a high proportion of male sexual partners of infected women, though the infection is typically asymptomatic and self-limited."
          }
        ],
        "answer": 1,
        "explain": [
          "In this patient, the presentation of recurrent dysuria and tender prostate on exam is consistent with chronic prostatitis.",
          "While the most common etiologic agents are gram negative rods such as E. coli, a negative urine culture should prompt evaluation for Chlamydia trachomatis in sexually active men."
        ],
        "takeaway": "Recurrent dysuria + tender prostate + negative urine culture in a sexually active man → Chlamydia.",
        "concept": "**Prostatitis with a negative culture.** In a sexually active young man, think Chlamydia trachomatis."
      },
      {
        "id": "cms-im6-12",
        "topic": "Neurology",
        "stem": "A 32-year-old man comes to the physician because of a 4-week history of moderate numbness and weakness of his left hand. There is no history of trauma to the hand. He has hypertension treated with enalapril and type 1 diabetes mellitus treated with insulin. He is 173 cm (5 ft 8 in) tall and weighs 63 kg (140 lb); BMI is 21 kg/m² His temperature is 37°C (98.6°F), pulse is 84/min, respirations are 16/min, and blood pressure is 146/88 mm Hg. Examination shows atrophy of the hypothenar muscles. The middle, ring, and small fingers are held in flexion; there is weakness of abduction of the small finger. The patient cannot prevent paper from being pulled through his fingers. All other intrinsic hand muscles are normal. Deep tendon reflexes are 1+ at the left brachioradialis, biceps, and triceps muscles. Sensation to pinprick is decreased over the palmar aspect of the left ring and small fingers and the hypothenar region of the hand. The remainder of the examination shows no other abnormalities.",
        "ask": "Which of the following is the most likely cause of these findings?",
        "options": [
          {
            "t": "Cervical syringomyelia",
            "why": "Syringomyelia might cause similar symptoms but would typically affect both hands and cause deficits to temperature sensation."
          },
          {
            "t": "C8 nerve root compression",
            "why": "C8 nerve root compression and lesions on the lower trunk and medial cord of the brachial plexus would not cause this constellation of symptoms."
          },
          {
            "t": "Lesion of the lower trunk of the brachial plexus",
            "why": "C8 nerve root compression and lesions on the lower trunk and medial cord of the brachial plexus would not cause this constellation of symptoms."
          },
          {
            "t": "Lesion of the medial cord of the brachial plexus",
            "why": "C8 nerve root compression and lesions on the lower trunk and medial cord of the brachial plexus would not cause this constellation of symptoms."
          },
          {
            "t": "Ulnar nerve compression",
            "why": "This is most likely caused by neuropathy from the ulnar nerve."
          }
        ],
        "answer": 4,
        "explain": [
          "This patient comes to the office because of weakness and muscle atrophy of the medial aspect of his left hand.",
          "This is most likely caused by neuropathy from the ulnar nerve."
        ],
        "takeaway": "One-sided medial hand numbness + intrinsic weakness → ulnar nerve compression.",
        "concept": "**Ulnar neuropathy.** Numbness and weakness of the medial hand with wasting of the small hand muscles in one hand point to ulnar nerve compression."
      },
      {
        "id": "cms-im6-13",
        "topic": "Cardiology",
        "stem": "A 77-year-old woman comes to the physician because of a 3-week history of light-headedness. She states that she feels as if she is going to pass out when she gets out of bed in the morning. She has not had chest pain, shortness of breath, or palpitations. She has hypertension and hypothyroidism. Current medications include hydrochlorothiazide, enalapril, and levothyroxine. She appears fatigued. She is 183 cm (6 ft) tall and weighs 86 kg (190 lb); BMI is 26 kg/m² Her temperature is 37.2°C (99°F), pulse is 64/min and irregularly irregular, respirations are 16/min, and blood pressure is 150/90 mm Hg while supine and 135/85 mm Hg while standing. Examination shows dry skin. The thyroid gland is symmetrically enlarged, nodular, and nontender. Jugular venous pulsations are present 3 cm above the sternal angle and decrease by 2 cm with inspiration. The lungs are clear to auscultation. A grade 1/6 systolic murmur is heard best at the left sternal border without radiation. There is trace pitting edema of the ankles. Neurologic examination shows no focal findings. Results of a complete blood count are within the reference range. Her serum potassium concentration is 3.4 mEq/L, and serum thyroid-stimulating hormone concentration is 1.5 µU/mL. An ECG shows atrial fibrillation with a ventricular rate of 64/min and is otherwise unchanged from an ECG 1 year ago.",
        "ask": "Which of the following is the most appropriate next step to determine the cause of this patient's light-headedness?",
        "options": [
          {
            "t": "Measurement of serum free thyroxine concentration",
            "why": "None of the other listed diagnostic studies would disclose that diagnosis."
          },
          {
            "t": "Serial measurements of serum creatine kinase activity",
            "why": "None of the other listed diagnostic studies would disclose that diagnosis."
          },
          {
            "t": "Thyrotropin-releasing hormone stimulation test",
            "why": "None of the other listed diagnostic studies would disclose that diagnosis."
          },
          {
            "t": "Ambulatory ECG monitoring",
            "why": "An ambulatory ECG is needed to confirm bradycardia when she has her current symptoms, and the treatment would ultimately be a pacemaker."
          },
          {
            "t": "Exercise stress test",
            "why": "None of the other listed diagnostic studies would disclose that diagnosis."
          }
        ],
        "answer": 3,
        "explain": [
          "This is a patient with symptoms of near-syncope.",
          "She has symptoms perhaps of hypothyroidism but the presence of jugular venous distention and peripheral edema may also support heart failure.",
          "However, since the patient has a known tachyarrhythmia, atrial fibrillation, and a slow pulse there is most likely atrioventricular dissociation which would be caused by sick sinus syndrome.",
          "Her serum thyroid-stimulating hormone concentration is within reference ranges.",
          "Although sick sinus syndrome can be associated with severe hypothyroidism, her current treatment suggests she may be undertreated but not to the point of likely causing the heart block.",
          "An ambulatory ECG is needed to confirm bradycardia when she has her current symptoms, and the treatment would ultimately be a pacemaker."
        ],
        "takeaway": "Near-syncope + slow AF off nodal blockers → ambulatory ECG (Holter) monitoring.",
        "concept": "**Slow atrial fibrillation and near-fainting.** A slow ventricular rate in atrial fibrillation without rate-slowing drugs suggests conduction disease (sick sinus syndrome); record the rhythm with ambulatory monitoring."
      },
      {
        "id": "cms-im6-14",
        "topic": "Nephrology",
        "stem": "A 52-year-old woman has decreased urine output 6 hours after admission to the hospital for treatment of a 3-day history of nausea and vomiting. She has type 2 diabetes mellitus and peripheral neuropathy. Her outpatient medications were glipizide, atorvastatin, lisinopril, and 81-mg aspirin; all medications were held on admission. Her blood pressure was 82/40 mm Hg on admission. After beginning intravenous administration of fluids, her blood pressure increased to 110/70 mm Hg. On examination now, the abdomen is soft, and there is diffuse mild tenderness with no guarding or rebound. Bowel sounds are decreased. There is decreased sensation to light touch over the feet. Laboratory studies show:",
        "labs": [
          [
            "",
            "On admission → Now",
            0
          ],
          [
            "Fingerstick blood glucose",
            "4+ → 4+",
            0
          ],
          [
            "Serum",
            "",
            0
          ],
          [
            "Urea nitrogen (mg/dL)",
            "38 → 54",
            1
          ],
          [
            "Creatinine (mg/dL)",
            "1.8 → 2.6",
            1
          ],
          [
            "Urine",
            "",
            0
          ],
          [
            "Specific gravity",
            "1.028 → 1.011",
            1
          ],
          [
            "RBC (/hpf)",
            "0–2 → 0–2",
            1
          ],
          [
            "Casts",
            "none → coarse granular",
            1
          ]
        ],
        "ask": "Which of the following is the most likely explanation for this patient's decreased urine output?",
        "options": [
          {
            "t": "Acute glomerulonephritis",
            "why": "Acute glomerulonephritis is typically present with hematuria in the absence of a urinary tract infection; proteinuria may also be present."
          },
          {
            "t": "Acute interstitial nephritis",
            "why": "Acute interstitial nephritis typically presents with eosinophiluria, and urine sediment typically shows white cells, red cells, and white cell casts."
          },
          {
            "t": "Acute tubular necrosis",
            "why": "The patient presented with hypotension and acute renal failure, which has since worsened and has developed coarse granular casts, suggesting acute tubular necrosis as a cause of her acute renal failure."
          },
          {
            "t": "Bilateral hydronephrosis",
            "why": "Bilateral hydronephrosis would typically present with hematuria or pyuria depending on cause of obstruction."
          },
          {
            "t": "Rhabdomyolysis",
            "why": "Rhabdomyolysis will typically present with dark red to brown urine, with elevated levels of urine myoglobin, and may have a small amount of RBC per high power field; casts are not typically seen."
          }
        ],
        "answer": 2,
        "explain": [
          "ATN is amongst the most common causes of AKI and is commonly due to hypotension.",
          "The fact that the patient's AKI did not improve with fluid resuscitation suggests ATN as the cause as opposed to prerenal azotemia.",
          "The patient presented with hypotension and acute renal failure, which has since worsened and has developed coarse granular casts, suggesting acute tubular necrosis as a cause of her acute renal failure."
        ],
        "takeaway": "Hypotension → rising creatinine despite fluids + coarse granular casts → acute tubular necrosis.",
        "concept": "**Acute tubular necrosis.** Kidney failure that worsens despite fluids after a period of low blood pressure, with dilute urine and muddy brown granular casts, is ATN."
      },
      {
        "id": "cms-im6-15",
        "topic": "Gastroenterology",
        "stem": "A 42-year-old man with alcoholism is admitted to the hospital 12 hours after the onset of severe epigastric pain that radiates to the back. He has had several episodes of vomiting. His temperature is 38.5°C (101.3°F), pulse is 102/min, respirations are 20/min, and blood pressure is 110/70 mm Hg. There is tenderness to palpation in the epigastrium and right upper quadrant of the abdomen; there are no signs of peritonitis. Bowel sounds are decreased. After 2 days, laboratory studies show:",
        "labs": [
          [
            "Hemoglobin",
            "13 g/dL",
            0
          ],
          [
            "Mean corpuscular volume",
            "102 µm³",
            0
          ],
          [
            "Leukocyte count",
            "12,000/mm³",
            0
          ],
          [
            "Segmented neutrophils",
            "76%",
            1
          ],
          [
            "Bands",
            "4%",
            1
          ],
          [
            "Lymphocytes",
            "20%",
            1
          ],
          [
            "Serum",
            "",
            0
          ],
          [
            "Ca²⁺",
            "6 mg/dL",
            1
          ],
          [
            "Urea nitrogen",
            "20 mg/dL",
            1
          ],
          [
            "Creatinine",
            "1.4 mg/dL",
            1
          ],
          [
            "Albumin",
            "3.5 g/dL",
            1
          ],
          [
            "Amylase",
            "500 U/L",
            1
          ]
        ],
        "stem2": "His serum electrolyte concentrations are within the reference range.",
        "ask": "Which of the laboratory findings in this patient is associated with the worst prognosis?",
        "options": [
          {
            "t": "Leukocyte count",
            "why": "An elevated leukocyte count> 16,000/mm3at admission is associated with higher mortality according to Ranson's criteria; however, an only mildly elevated leukocyte count at 48h is not associated with increased mortality."
          },
          {
            "t": "Mean corpuscular volume",
            "why": "While a fall in hematocrit > 10% at 48h is associated with increased mortality, a slightly increased mean corpuscular volume is not."
          },
          {
            "t": "Serum albumin concentration",
            "why": "While some recent studies have shown that hypoalbuminemia in pancreatitis is associated with organ failure and death in severe hypoalbuminemia, the mildly decreased serum albumin in this patient is well above the cutoff points that have been identified."
          },
          {
            "t": "Serum amylase activity",
            "why": "While elevated amylase activity can be helpful in the diagnosis of pancreatitis, elevated levels at 48 hours after admission have not been identified as an independent risk factor for mortality."
          },
          {
            "t": "Serum calcium concentration",
            "why": "Of the clinical factors present in this patient, hypocalcemia at 48 hours is the greatest predictor of mortality in this patient."
          }
        ],
        "answer": 4,
        "explain": [
          "The patient's presentation is strongly suggestive of acute pancreatitis given his history of alcoholism and epigastric pain radiating to the back.",
          "Several scoring systems can help to predict severity of acute pancreatitis, Ranson's criteria being one of the earliest and most commonly used.",
          "It is based off of 11 factors that are measured, 5 at admission and 6 at 48 hours, each of which are assigned a point value of 1 if present.",
          "Of the clinical factors present in this patient, hypocalcemia at 48 hours is the greatest predictor of mortality in this patient."
        ],
        "takeaway": "Pancreatitis: low calcium at 48 h is a poor prognostic sign (amylase level is not).",
        "concept": "**Prognosis in acute pancreatitis.** In Ranson's criteria, a calcium below 8 mg/dL at 48 hours marks severe disease."
      },
      {
        "id": "cms-im6-16",
        "topic": "Pulmonology / Immunology",
        "stem": "A 32-year-old woman comes to the emergency department because of fever and cough with increasing production of purulent sputum for 24 hours. She has had asthma since childhood that is characterized by episodes of coughing and wheezing. Treatment with inhaled corticosteroids was begun 8 months ago. She has been hospitalized twice over the past 2 months for low-grade fever, increased sputum production, and a poorly resolving infiltrate in the left lower lobe; sputum cultures at that time grew normal flora and Aspergillus fumigatus. She is in moderate respiratory distress. Her temperature is 38°C (100.4°F), pulse is 95/min, respirations are 22/min, and blood pressure is 110/68 mm Hg. Diffuse expiratory wheezes and crackles are heard at the left lung base. Cardiac examination shows a normal S 1 and S2 with no murmurs.",
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Allergic bronchopulmonary aspergillosis",
            "why": "The presence of Aspergillus fumigatus on sputum culture, combined with uncontrolled asthma despite treatment with inhaled corticosteroids, and a fixed infiltrate on chest x-ray, makes allergic bronchopulmonary aspergillosis (ABPA) the most likely diagnosis in this situation."
          },
          {
            "t": "α1-Antitrypsin deficiency",
            "why": "α1-Antitrypsin deficiency typically presents with emphysema and can also cause chronic liver disease, neither of which are present in this patient."
          },
          {
            "t": "Cystic fibrosis",
            "why": "Cystic fibrosis may present with chronic, recurrent respiratory infections or symptoms of malabsorption; as this patient's symptoms are more subacute, cystic fibrosis is much less likely."
          },
          {
            "t": "Pertussis",
            "why": "Pertussis typically presents as a chronic cough (without fever) after an initial 1-2 week period of mild cough, fever, malaise, and increased sputum production; radiographic infiltrates are not common, except in the case of secondary pneumonia."
          },
          {
            "t": "Wegener granulomatosis",
            "why": "Wegener granulomatosis (granulomatosis with polyangiitis) may present with cough, pulmonary infiltrates, hemoptysis, and may be associated with renal involvement; a positive sputum culture makes the diagnosis of a vasculitic lung disease, such as Wegener, unlikely."
          }
        ],
        "answer": 0,
        "explain": [
          "A positive skin test against aspergillus antigen and elevated IgE levels would be seen on lab testing.",
          "Bronchiectasis is commonly seen on CT scan.",
          "The presence of Aspergillus fumigatus on sputum culture, combined with uncontrolled asthma despite treatment with inhaled corticosteroids, and a fixed infiltrate on chest x-ray, makes allergic bronchopulmonary aspergillosis (ABPA) the most likely diagnosis in this situation."
        ],
        "takeaway": "Asthma that keeps flaring + infiltrates + Aspergillus → ABPA.",
        "concept": "**Allergic bronchopulmonary aspergillosis.** Poorly controlled asthma with fleeting infiltrates, eosinophilia, high IgE and Aspergillus in sputum."
      },
      {
        "id": "cms-im6-17",
        "topic": "Pulmonology",
        "stem": "A previously healthy 37-year-old woman comes to the physician because of a 2-year history of progressive shortness of breath. During this period, she also has had intermittent nonproductive cough and wheezing, especially when she has colds during the winter. She has not had night sweats. She takes no medications. She has smoked one-half pack of cigarettes daily for 9 years. She is employed as a landscape architect. Her 60-year-old father has had emphysema since his early 40s. The patient appears well. Her pulse is 80/min, respirations are 16/min, and blood pressure is 120/80 mm Hg. The lungs are clear to auscultation. Breath sounds are mildly decreased at the lung bases. The remainder of the examination shows no abnormalities. Pulse oximetry on room air shows an oxygen saturation of 97%. Spirometry shows an FEV₁ of 45% of predicted. X-rays of the chest are shown.",
        "image": {
          "src": "/cms/im6/q17.webp",
          "alt": "PA and lateral chest x-rays: hyperinflated lungs with flattened diaphragms, lucent lower zones with sparse vessels, and a large retrosternal air space"
        },
        "ask": "Which of the following is the most likely mechanism of this patient's lung injury?",
        "options": [
          {
            "t": "Chronic exposure to environmental allergens",
            "why": "Chronic exposure to environmental allergens may lead to chronic hypersensitivity pneumonitis, which would typically lead to bilateral ground glass and reticular infiltrates with centrilobular nodules on imaging."
          },
          {
            "t": "Chronic infection with Aspergillus fumigatus",
            "why": "Chronic infection with Aspergillus fumigatus can be seen in patients with chronic lung disease, such as in ABPA in patients with asthma, and is characterized by transient pulmonary infiltrates and bronchiectasis. Lung cavities may also be infected with aspergillus and are classically associated with cavities with air fluid levels or dense fungal balls."
          },
          {
            "t": "Chronic infection with respiratory syncytial virus",
            "why": "In immunocompetent patients, respiratory syncytial virus can cause subacute/chronic cough, but symptoms typically subside after 8 weeks."
          },
          {
            "t": "Chronic irritation and inflammation from cigarette smoking",
            "why": "Chronic irritation from cigarette smoking is likely to cause chronic cough and dyspnea but typically does not cause changes in spirometry until development of COPD/emphysema and irreversible damage has occurred."
          },
          {
            "t": "Defective chloride secretion from respiratory epithelium",
            "why": "Cystic fibrosis, which is caused by defective chloride secretion from respiratory epithelium, may present with chronic, recurrent respiratory infections or symptoms of malabsorption; bronchiectasis and mucus impaction are hallmark findings on imaging."
          },
          {
            "t": "Insufficient inhibition of neutrophil elastase",
            "why": "Deficiency in alpha-1 antitrypsin leads to unopposed proteolytic activity due to insufficient inhibition of neutrophil elastase."
          }
        ],
        "answer": 5,
        "explain": [
          "The patient's chronic dyspnea with bouts of exacerbation, along with a family history of early emphysema, and markedly reduced FEV₁ on spirometry, indicates the patient most likely has emphysema secondary to alpha-1 antitrypsin deficiency.",
          "Deficiency in alpha-1 antitrypsin leads to unopposed proteolytic activity due to insufficient inhibition of neutrophil elastase."
        ],
        "takeaway": "Young basal emphysema + family history → α1-antitrypsin deficiency (unopposed elastase).",
        "concept": "**α1-Antitrypsin deficiency.** Emphysema at a young age with little smoking, worst at the lung bases, and a family history of early emphysema; neutrophil elastase goes unchecked."
      },
      {
        "id": "cms-im6-18",
        "topic": "Hematology / Oncology",
        "stem": "A 62-year-old man comes to the physician because of moderate right leg pain for 2 days. He has metastatic non-small cell carcinoma of the lung and completed palliative chemotherapy 3 weeks ago. He takes no other medications. His temperature is 37°C (98.6°F), pulse is 90/min, respirations are 22/min, and blood pressure is 146/80 mm Hg. Cardiopulmonary examination shows no abnormalities. Laboratory studies show:",
        "labs": [
          [
            "Hemoglobin",
            "13 g/dL",
            0
          ],
          [
            "Platelet count",
            "367,000/mm³",
            0
          ],
          [
            "Prothrombin time",
            "12 sec (INR=1)",
            0
          ],
          [
            "Partial thromboplastin time",
            "28 sec",
            0
          ],
          [
            "Serum creatinine",
            "1.1 mg/dL",
            0
          ]
        ],
        "stem2": "Venous duplex ultrasonography of the right lower extremity shows thrombosis in the common femoral vein.",
        "ask": "Which of the following is the most appropriate next step in management?",
        "options": [
          {
            "t": "Oral administration of aspirin",
            "why": "Aspirin is not sufficient treatment for a deep venous thrombosis."
          },
          {
            "t": "Oral administration of warfarin",
            "why": "Warfarin therapy is a reasonable choice for deep venous thrombosis not related to malignancy but has a delayed onset of effect and may inhibit protein C and S before inhibiting clotting factors. If warfarin is used there must be a bridge with heparin or LMWH."
          },
          {
            "t": "Subcutaneous administration of enoxaparin",
            "why": "Low-molecular weight heparin (LMWH) such as enoxaparin is the treatment of choice to both prevent and treat a deep venous thrombosis in malignancy."
          },
          {
            "t": "CT angiography of the chest",
            "why": "CT angiography in the absence of respiratory symptoms or respiratory failure is not warranted because detection of a pulmonary embolus would not alter management."
          },
          {
            "t": "Placement of an inferior vena cava filter",
            "why": "An inferior vena cava filter would not treat the deep venous thrombosis and has not been shown to alter outcomes for patients with malignancy and thrombus."
          }
        ],
        "answer": 2,
        "explain": [
          "This is a patient with a metastatic malignancy which presents with acute leg pain.",
          "Deep venous thrombosis stands out as the most likely diagnosis and the femoral ultrasonography confirms the presence of a deep venous thrombosis.",
          "Low-molecular weight heparin (LMWH) such as enoxaparin is the treatment of choice to both prevent and treat a deep venous thrombosis in malignancy."
        ],
        "takeaway": "Cancer + new DVT → enoxaparin (LMWH).",
        "concept": "**DVT with cancer.** Low-molecular-weight heparin (or a direct oral anticoagulant) is the treatment of choice for cancer-associated clots."
      },
      {
        "id": "cms-im6-19",
        "topic": "Dermatology / Surgery",
        "stem": "A moderately obese 35-year-old woman has a 4-year history of recurrent abscesses in both axillae. These are progressively more frequent and severe. The episodes are interfering with her ability to work. She has type 2 diabetes mellitus that is fairly well controlled by diet and the use of oral hypoglycemic agents.",
        "ask": "Which of the following is the most appropriate management?",
        "options": [
          {
            "t": "Institution of insulin therapy to improve glucose control",
            "why": "In this case, the patient's type 2 diabetes mellitus is well-controlled so insulin therapy is not needed and likely poor glycemic control would not substantially alter her risk for infection."
          },
          {
            "t": "Long-term administration of antibiotics",
            "why": "Long-term administration of antibiotics would not alter her clinical course and have side effects."
          },
          {
            "t": "Surgical excision of apocrine tissue",
            "why": "Silver sulfadiazine would not have an effect on her symptoms, and daily washing may have a benefit but given her symptoms and disease burden surgical excision would be the treatment of choice."
          },
          {
            "t": "Topical application of silver sulfadiazine",
            "why": "Silver sulfadiazine would not have an effect on her symptoms, and daily washing may have a benefit but given her symptoms and disease burden surgical excision would be the treatment of choice."
          },
          {
            "t": "Washing three times daily with pHisoHex and water",
            "why": "Silver sulfadiazine would not have an effect on her symptoms, and daily washing may have a benefit but given her symptoms and disease burden surgical excision would be the treatment of choice."
          }
        ],
        "answer": 2,
        "explain": [
          "This patient likely has hidradenitis suppurativa, an inflammatory condition of apocrine tissue.",
          "This patient's disease pattern demonstrates progressive symptoms and exacerbations that are affecting her quality of life.",
          "Silver sulfadiazine would not have an effect on her symptoms, and daily washing may have a benefit but given her symptoms and disease burden surgical excision would be the treatment of choice."
        ],
        "takeaway": "Severe recurrent axillary hidradenitis → surgical excision.",
        "concept": "**Hidradenitis suppurativa.** Recurrent, scarring abscesses of the armpits that keep worsening despite antibiotics need surgical removal of the affected apocrine tissue."
      },
      {
        "id": "cms-im6-20",
        "topic": "Cardiology",
        "stem": "A 23-year-old woman comes to the emergency department 2 hours after the sudden onset of sharp anterior chest pain. She says that the pain is worse with inspiration and when she is supine and is relieved somewhat when she sits up. She took two acetaminophen tablets 1 hour ago, but they have not relieved the pain. She has no history of similar symptoms or serious illness. She takes no other medications. Her temperature is 37.8°C (100°F), pulse is 100/min and regular, respirations are 16/min, and blood pressure is 114/76 mm Hg. A two-component friction rub is heard at the apex. The remainder of the examination shows no abnormalities. An ECG is shown.",
        "image": {
          "src": "/cms/im6/q20.webp",
          "alt": "12-lead ECG: sinus rhythm with diffuse concave ST elevation across most limb and precordial leads"
        },
        "ask": "Which of the following is the most appropriate initial step in pharmacotherapy?",
        "options": [
          {
            "t": "Oral ibuprofen",
            "why": "In the setting of acute pericarditis, non-steroidal anti-inflammatory drugs (NSAIDs), such as ibuprofen, are the initial treatment of choice, usually in conjunction with colchicine."
          },
          {
            "t": "Oral prednisone",
            "why": "Prednisone may be used for recalcitrant pericarditis or for pericarditis caused by an autoimmune disease, but not for this case as an initial therapy, unless a contraindication for NSAID therapy was present."
          },
          {
            "t": "Sublingual nitroglycerin",
            "why": "Heparin, nitroglycerin, and morphine would be treatments for myocardial infarction and so are not necessary."
          },
          {
            "t": "Intravenous heparin",
            "why": "Heparin, nitroglycerin, and morphine would be treatments for myocardial infarction and so are not necessary."
          },
          {
            "t": "Intravenous morphine",
            "why": "Heparin, nitroglycerin, and morphine would be treatments for myocardial infarction and so are not necessary."
          }
        ],
        "answer": 0,
        "explain": [
          "This patient is a 23-year-old woman who has sudden, sharp chest pain with positional relief and a friction rub.",
          "An ECG shows diffuse concave ST elevations which make pericarditis the most likely diagnosis.",
          "A myocardial infarction is not likely based on the lack of risk factors, physical examination, and morphology of the ECG.",
          "In the setting of acute pericarditis, non-steroidal anti-inflammatory drugs (NSAIDs), such as ibuprofen, are the initial treatment of choice, usually in conjunction with colchicine."
        ],
        "takeaway": "Pleuritic, positional chest pain + rub + diffuse ST elevation → NSAID such as ibuprofen.",
        "concept": "**Acute pericarditis.** Sharp chest pain relieved by leaning forward, a friction rub and diffuse ST elevation; treat with an NSAID (plus colchicine)."
      },
      {
        "id": "cms-im6-21",
        "topic": "Oncology / Endocrinology",
        "stem": "A 77-year-old woman with osteoporosis and hypertension is admitted to the hospital because of progressive confusion during the past 5 days. Her husband reports that she has had constipation for the past week and abdominal pain for the past 3 days. She had right breast cancer treated with lumpectomy and radiation therapy 2 years ago. Medications are alendronate, hydrochlorothiazide, and a calcium supplement containing vitamin D. She is alert. Her temperature is 36.4°C (97.5°F), pulse is 78/min, respirations are 20/min, and blood pressure is 156/82 mm Hg. Pulmonary examination shows no abnormalities. Abdominal examination shows mild distention and tenderness throughout; there is no guarding or rebound. Rectal examination shows hard brown stool. Neurologic examination shows no focal findings. On mental status examination, she appears anxious and is not oriented to person, place, or time. Her serum calcium concentration is 14.8 mg/dL, and serum albumin concentration is 3 g/dL. A CT scan of the head without contrast shows multiple skull metastases.",
        "ask": "Which of the following is the strongest contributing factor for this patient's hypercalcemia?",
        "options": [
          {
            "t": "Alendronate therapy",
            "why": "Alendronate is a bisphosphonate which surpasses bone resorption, thereby decreasing serum calcium levels and is used for treatment of hypercalcemia."
          },
          {
            "t": "Constipation",
            "why": "Her constipation is likely a consequence of her hypercalcemia as opposed to a cause of it."
          },
          {
            "t": "Hydrochlorothiazide therapy",
            "why": "While thiazide diuretics increase calcium reabsorption in the kidney and may lead to hypercalcemia, though this is typically mild in nature, elevation in serum calcium greater than 12 mg/dL should raise suspicion of thiazides exacerbating an underlying cause of hypercalcemia, such as hyperparathyroidism or malignancy."
          },
          {
            "t": "Overuse of calcium supplement",
            "why": "High calcium intake by itself rarely causes hypercalcemia except in milk-alkali syndrome from excessive use of calcium carbonate or the absence of underlying chronic kidney disease. In the setting, excessive vitamin D intake can lead to hypercalcemia by increasing calcium absorption and bone resorption; however, this is also less common than hypercalcemia of malignancy."
          },
          {
            "t": "Postradiation bronchogenic carcinoma",
            "why": "Post-radiation bronchogenic carcinoma is exceedingly rare."
          },
          {
            "t": "Recurrence of breast cancer",
            "why": "Multiple bone metastases to the skull in this patient point further towards malignancy being the cause of her hypercalcemia, and the most likely source being recurrence of her previous breast cancer."
          }
        ],
        "answer": 5,
        "explain": [
          "The patient has clinical manifestations of hypercalcemia with altered mental status and constipation, confirmed by elevated serum calcium.",
          "Of etiologies of hypercalcemia, malignancy is the most common, with breast cancer being the most common malignancy in the US.",
          "Multiple bone metastases to the skull in this patient point further towards malignancy being the cause of her hypercalcemia, and the most likely source being recurrence of her previous breast cancer."
        ],
        "takeaway": "Past breast cancer + hypercalcemia + bone lesions → recurrence (bone metastases).",
        "concept": "**Hypercalcemia of malignancy.** Hypercalcemia with lytic skull lesions after breast cancer means the cancer has come back in bone."
      },
      {
        "id": "cms-im6-22",
        "topic": "Gastroenterology / Emergency Medicine",
        "stem": "A 26-year-old man is brought to the emergency department after vomiting bright red blood twice in the past hour. He appears robust and comfortable. His pulse is 116/min, and blood pressure is 100/80 mm Hg while supine. There is mild epigastric tenderness. Test of the stool for occult blood is negative. Hematocrit is 40%.",
        "ask": "Which of the following is the most appropriate next step in management?",
        "options": [
          {
            "t": "Discharge him with instructions to return if the pain or vomiting recurs",
            "why": "Discharging the patient without appropriate evaluation would not be appropriate."
          },
          {
            "t": "Repeat the hematocrit",
            "why": "A repeat hematocrit is not likely to change significantly at this time and would not change management."
          },
          {
            "t": "Measurement of serum amylase activity",
            "why": "Measurement of serum amylase would be helpful in the evaluation of pancreatitis; however, it would not be the next best step."
          },
          {
            "t": "Intravenous administration of 0.9% saline",
            "why": "Volume resuscitation is the most appropriate next step with 0.9% saline."
          },
          {
            "t": "Surgical consultation",
            "why": "While surgical consultation may in fact be required in the course of treatment of this patient, volume resuscitation would take priority at this time."
          }
        ],
        "answer": 3,
        "explain": [
          "In the setting of significant hematemesis and tachycardia, the patient is in class 2 hypovolemic/hemorrhagic shock, with a likely blood loss of 15-30% of their circulating volume.",
          "Volume resuscitation is the most appropriate next step with 0.9% saline."
        ],
        "takeaway": "Hematemesis + tachycardia → IV 0.9% saline (hematocrit lags behind).",
        "concept": "**Upper GI bleeding.** A fast pulse after vomiting blood means real blood loss even if the hematocrit is still normal; start intravenous fluids first."
      },
      {
        "id": "cms-im6-23",
        "topic": "Nephrology",
        "stem": "A 55-year-old woman comes to the emergency department because of fever, nausea, vomiting, diarrhea, and decreased urine output over the past 48 hours. She has an 8-year history of type 2 diabetes mellitus treated with glipizide. She has no history of renal disease. Her temperature is 39°C (102.2°F), and respirations are 24/min. While supine, her pulse is 106/min, and blood pressure is 116/70 mm Hg. While sitting, her pulse is 120/min, and blood pressure is 88/58 mm Hg. She appears acutely ill and slightly lethargic. Examination shows decreased skin turgor, dry mucous membranes, and flat neck veins. There is mild, generalized abdominal tenderness without guarding or rebound tenderness. Laboratory studies show:",
        "labs": [
          [
            "Leukocyte count",
            "15,000/mm³",
            0
          ],
          [
            "Serum",
            "",
            0
          ],
          [
            "Na⁺",
            "146 mEq/L",
            1
          ],
          [
            "Cl⁻",
            "100 mEq/L",
            1
          ],
          [
            "K⁺",
            "2.9 mEq/L",
            1
          ],
          [
            "HCO₃⁻",
            "28 mEq/L",
            1
          ],
          [
            "Urea nitrogen",
            "72 mg/dL",
            1
          ],
          [
            "Glucose",
            "254 mg/dL",
            1
          ],
          [
            "Creatinine",
            "3.4 mg/dL",
            1
          ],
          [
            "Urine",
            "",
            0
          ],
          [
            "Na⁺",
            "8 mEq/L",
            1
          ],
          [
            "pH",
            "5.0",
            1
          ],
          [
            "Specific gravity",
            "1.028",
            1
          ],
          [
            "Glucose",
            "2+",
            1
          ],
          [
            "Ketones",
            "trace",
            1
          ]
        ],
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Acute interstitial nephritis",
            "why": "Acute interstitial nephritis is usually seen in the context of initiation of a new medication and is usually associated with eosinophils in the urine, which is not the case in this scenario."
          },
          {
            "t": "Acute tubular necrosis",
            "why": "Acute tubular necrosis can arise from a multitude of different clinical scenarios (most commonly ischemia from surgery, trauma, or sepsis), and its diagnosis is reserved until both prerenal and postrenal causes of acute kidney injury are ruled out."
          },
          {
            "t": "Obstructive uropathy",
            "why": "In the absence of physical signs and symptoms of urinary retention or hydronephrosis (readily seen on bedside renal ultrasound), obstructive uropathy is much less likely."
          },
          {
            "t": "Postinfectious glomerulonephritis",
            "why": "Postinfectious glomerulonephritis typically presents about 2 weeks after streptococcal throat infection or other bacterial or viral infections and is usually associated with significant proteinuria."
          },
          {
            "t": "Prerenal azotemia",
            "why": "With this clinical presentation, prerenal azotemia, one of the most common etiologies of acute kidney injury, is the most likely diagnosis."
          }
        ],
        "answer": 4,
        "explain": [
          "This patient has decreased urine output and increased blood urea nitrogen and creatinine, indicative of acute kidney injury.",
          "Her exam shows signs of dehydration with dry mucosa, decreased skin turgor, and intravascular volume depletion, evidenced by her orthostatic hypotension and tachycardia.",
          "If available, a urine creatinine would allow for the calculation of the fractional excretion of sodium, which, given the low urine sodium level, is likely to be quite low.",
          "With this clinical presentation, prerenal azotemia, one of the most common etiologies of acute kidney injury, is the most likely diagnosis."
        ],
        "takeaway": "Volume depletion + BUN:Cr > 20 + urine Na < 20 → prerenal azotemia.",
        "concept": "**Prerenal azotemia.** Vomiting and diarrhea with orthostatic hypotension, a BUN:creatinine ratio above 20 and a very low urine sodium mean the kidneys are underperfused."
      },
      {
        "id": "cms-im6-24",
        "topic": "Hematology / Oncology",
        "stem": "A 62-year-old woman has had progressively severe midback pain over the past month. She has been fatigued and less mentally alert for 3 weeks. Her temperature is 37°C (98.6°F), pulse is 82/min, respirations are 14/min, and blood pressure is 140/80 mm Hg. The remainder of the examination shows no abnormalities except for impaired cognitive function. Laboratory studies show:",
        "labs": [
          [
            "Hemoglobin",
            "8 g/dL",
            0
          ],
          [
            "Hematocrit",
            "24%",
            0
          ],
          [
            "Leukocyte count",
            "12,500/mm³",
            0
          ],
          [
            "Serum",
            "",
            0
          ],
          [
            "Ca²⁺",
            "12.4 mg/dL",
            1
          ],
          [
            "Urea nitrogen",
            "35 mg/dL",
            1
          ],
          [
            "Creatinine",
            "2.4 mg/dL",
            1
          ]
        ],
        "stem2": "Serum electrolyte concentrations are within normal limits. An x-ray of the chest shows no abnormalities. A lateral x-ray of the skull is shown.",
        "image": {
          "src": "/cms/im6/q24.webp",
          "alt": "Lateral x-ray of the skull: many small, round, punched-out lucent lesions throughout the vault"
        },
        "ask": "Which of the following is the most appropriate next step in evaluation?",
        "options": [
          {
            "t": "Serum protein electrophoresis",
            "why": "The elevated calcium concentration supports this diagnosis and the lytic lesion seen on the x-ray of the skull adds further support. The next step in diagnosis would be to measure a urine and serum protein electrophoresis, ideally with immunofixation."
          },
          {
            "t": "Mammography",
            "why": "Mammography would be reasonable as a routine study but not to diagnose myeloma."
          },
          {
            "t": "Bone scan",
            "why": "Bone scan is not typically done but could be considered if there is concern for marrow uptake or lytic lesions not seen on a skeletal survey but is not typically done."
          },
          {
            "t": "CT scan of the head",
            "why": "CT scan is not necessary as the lytic lesion is seen on x-ray."
          },
          {
            "t": "Renal biopsy",
            "why": "A renal biopsy would not be the first diagnostic study to consider in a patient with this presentation, but could be considered if electrophoresis is within normal limits and there is still renal failure without a clear cause."
          }
        ],
        "answer": 0,
        "explain": [
          "This patient is a 62-year-old woman with progressive mid back pain, anemia, and elevated serum creatinine concentration (indicating renal failure) which is a classic triad for multiple myeloma.",
          "The elevated calcium concentration supports this diagnosis and the lytic lesion seen on the x-ray of the skull adds further support.",
          "The next step in diagnosis would be to measure a urine and serum protein electrophoresis, ideally with immunofixation."
        ],
        "takeaway": "Bone pain + anemia + high calcium + renal failure + lytic lesions → serum protein electrophoresis.",
        "concept": "**Multiple myeloma.** Back pain, anemia, hypercalcemia, kidney failure and punched-out skull lesions; confirm with serum protein electrophoresis."
      },
      {
        "id": "cms-im6-25",
        "topic": "Cardiology",
        "stem": "Two days after a myocardial infarction, a previously asymptomatic 60-year-old woman develops pulmonary edema. A grade 4/6 systolic murmur is heard at the apex. Oxygen saturation in the right atrium and pulmonary artery is 65%, and pulmonary artery diastolic pressure is 35 mm Hg.",
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Ruptured interventricular septum",
            "why": "A ruptured interventricular septum might produce similar symptoms, but oxygenated blood from the left ventricle would enter the right and would make the oxygen saturation higher."
          },
          {
            "t": "Ruptured left ventricular free wall",
            "why": "A ruptured left ventricular free wall would cause shock but not likely pulmonary edema and right-sided pressures would likely be lower."
          },
          {
            "t": "Ruptured papillary muscle",
            "why": "Within 2-3 days after a myocardial infarction, the risk for papillary muscle rupture is the highest, making an acute rupture with the mitral valve the most likely answer."
          },
          {
            "t": "Ruptured pulmonary valve",
            "why": "A ruptured pulmonary valve would cause a diastolic murmur and would not lead to elevated pulmonary artery pressures."
          },
          {
            "t": "Torn chordae tendineae of the tricuspid valve",
            "why": "A ruptured tricuspid valve would typically be heard on the sternal border compared to the apex and also would tend to have elevated vena caval pressure and lower pulmonary artery pressure."
          }
        ],
        "answer": 2,
        "explain": [
          "This patient has symptoms consistent with mitral valve regurgitation with decompensation - a loud systolic murmur at the apex, pulmonary edema, lower oxygen saturation in the right circulation, and an elevated pulmonary artery pressure.",
          "Within 2-3 days after a myocardial infarction, the risk for papillary muscle rupture is the highest, making an acute rupture with the mitral valve the most likely answer."
        ],
        "takeaway": "Days after MI: acute pulmonary edema + new apical murmur → ruptured papillary muscle.",
        "concept": "**Papillary muscle rupture.** A few days after an MI, sudden pulmonary edema with a loud apical systolic murmur means acute mitral regurgitation."
      },
      {
        "id": "cms-im6-26",
        "topic": "Nephrology",
        "stem": "A 32-year-old man is brought to the emergency department 30 minutes after he was found unconscious on the floor of his apartment next to an open bottle of barbiturates. On arrival, his pulse is 118/min, respirations are 6/min, and blood pressure is 98/64 mm Hg. He is intubated and mechanically ventilated. Examination shows diffuse movement to painful stimuli. Laboratory studies show:",
        "labs": [
          [
            "Serum",
            "",
            0
          ],
          [
            "Na⁺",
            "140 mEq/L",
            1
          ],
          [
            "Cl⁻",
            "106 mEq/L",
            1
          ],
          [
            "K⁺",
            "6.1 mEq/L",
            1
          ],
          [
            "HCO₃⁻",
            "14 mEq/L",
            1
          ],
          [
            "Urea nitrogen",
            "27 mg/dL",
            1
          ],
          [
            "Creatinine",
            "5.7 mg/dL",
            1
          ],
          [
            "Creatine kinase",
            "10,000 U/L",
            1
          ],
          [
            "Urine",
            "",
            0
          ],
          [
            "pH",
            "6",
            1
          ],
          [
            "Specific gravity",
            "1.010",
            1
          ],
          [
            "Blood",
            "positive",
            1
          ],
          [
            "Glucose",
            "negative",
            1
          ],
          [
            "Protein",
            "trace",
            1
          ],
          [
            "RBC",
            "3–4/hpf",
            1
          ],
          [
            "WBC",
            "0–2/hpf",
            1
          ],
          [
            "Pigmented granular casts",
            "4–5/lpf",
            1
          ]
        ],
        "ask": "Which of the following is the most likely cause of this patient's renal failure?",
        "options": [
          {
            "t": "Acute glomerulonephritis",
            "why": "Glomerulonephritis would have evidence of nephritis with either erythrocytes or erythrocyte casts in the urine which is not present."
          },
          {
            "t": "Acute interstitial nephritis",
            "why": "Acute interstitial nephritis is typically an allergic reaction to a drug, which is possible in this case, but would be manifested by leukocytes, leukocyte casts, and eosinophils present on urinalysis."
          },
          {
            "t": "Bladder outlet obstruction",
            "why": "Bladder obstruction would typically have more azotemia and would be improved by removing the obstruction by placing a catheter, if possible. There is no evidence to suggest obstruction in this vignette, however."
          },
          {
            "t": "Cholesterol embolization",
            "why": "Cholesterol emboli are usually released from atherosclerotic plaques during an invasive procedure such as angioplasty and are typically diagnosed by biopsy. This would be unlikely given the vignette."
          },
          {
            "t": "Rhabdomyolysis",
            "why": "This all suggests rhabdomyolysis, a breakdown of muscle and is characterized by a high serum potassium concentration and myoglobin present in urine (which activates the blood assay in a urine dipstick, but results in a negative erythrocyte count in urinalysis)."
          }
        ],
        "answer": 4,
        "explain": [
          "This is a patient who was found unconscious for an unknown amount of time with anion gap acidosis, high serum potassium concentration, and a moderately elevated creatine kinase concentration.",
          "The results of a urine dipstick show blood but results of urinalysis showed erythrocyte count was within reference ranges.",
          "This all suggests rhabdomyolysis, a breakdown of muscle and is characterized by a high serum potassium concentration and myoglobin present in urine (which activates the blood assay in a urine dipstick, but results in a negative erythrocyte count in urinalysis)."
        ],
        "takeaway": "Found down + CK 10,000 + dipstick blood with few RBCs → rhabdomyolysis.",
        "concept": "**Rhabdomyolysis.** Lying unconscious crushes muscle; very high CK, high potassium, and urine positive for blood but with few red cells (myoglobin)."
      },
      {
        "id": "cms-im6-27",
        "topic": "Endocrinology",
        "stem": "A 37-year-old woman comes to the physician because she has been amenorrheic for 3 months. She has also had increased facial hair growth and multiple episodes of acne over the past year; she has had a 27-kg (60-lb) weight gain during this time despite no change in appetite. Menses had occurred at regular intervals until 1 year ago, when they became increasingly irregular. She is not sexually active. She is 163 cm (5 ft 4 in) tall and weighs 95 kg (210 lb); BMI is 36 kg/m² Her blood pressure is 160/100 mm Hg. Examination shows truncal obesity with pink striae. The remainder of the examination shows no abnormalities. Urine β-hCG test is negative.",
        "ask": "Measurement of which of the following is the most appropriate next step in diagnosis?",
        "options": [
          {
            "t": "Serum dehydroepiandrosterone sulfate concentration",
            "why": "This clinical picture also raises concern for hyperandrogenism, which may be a sign of an androgen-secreting tumor which would lead to elevated serum dehydroepiandrosterone sulfate concentration; however, this condition is more common in postmenopausal females."
          },
          {
            "t": "Serum estradiol concentration",
            "why": "Measurement of estradiol and progesterone would be warranted in the evaluation of amenorrhea; however, the clinical features of hypercortisolism makes Cushing syndrome more likely and these would not be the first line of testing."
          },
          {
            "t": "Serum progesterone concentration",
            "why": "Measurement of estradiol and progesterone would be warranted in the evaluation of amenorrhea; however, the clinical features of hypercortisolism makes Cushing syndrome more likely and these would not be the first line of testing."
          },
          {
            "t": "Urine catecholamine concentration",
            "why": "Urine catecholamines are elevated in pheochromocytoma, which commonly presents with hypertension, but is not associated with amenorrhea, weight gain, or hirsutism."
          },
          {
            "t": "Urine free cortisol concentration in a 24-hour specimen",
            "why": "First-line testing for Cushing syndrome should include measurement of a 24-hour urine free cortisol concentration."
          }
        ],
        "answer": 4,
        "explain": [
          "The patient has secondary amenorrhea and pregnancy has been ruled out.",
          "The fairly recent onset and fast progression of weight gain and hirsutism, along with violaceous striae in the absence of exogenous corticosteroids should raise suspicion for Cushing syndrome.",
          "First-line testing for Cushing syndrome should include measurement of a 24-hour urine free cortisol concentration."
        ],
        "takeaway": "Suspected Cushing syndrome → 24-hour urine free cortisol.",
        "concept": "**Screening for Cushing syndrome.** Amenorrhea, hirsutism, weight gain and purple striae: start with a 24-hour urine free cortisol (or late-night salivary cortisol or dexamethasone test)."
      },
      {
        "id": "cms-im6-28",
        "topic": "Musculoskeletal / Infectious Disease",
        "stem": "A 67-year-old man with type 2 diabetes mellitus comes to the physician because of a 2-day history of increasing pain and redness of his left knee. Ten days ago, he spent several hours on his knees waxing a floor. His knee has been somewhat swollen and painful since then. His temperature is 38.1°C (100.6°F), pulse is 88/min, and blood pressure is 120/85 mm Hg. The anterior aspect of the knee overlying the patella is erythematous, and there is fluctuance in this area. There is no effusion. Range of motion of the knee is full, and any movement of the knee produces minor discomfort.",
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Deep venous thrombosis",
            "why": "Deep venous thrombosis would show edema distal to where the clot would be."
          },
          {
            "t": "Gout",
            "why": "The range of motion of the knee is intact which makes inflammatory bursitis of the pes anserinus unlikely and also making gout and septic arthritis even less likely."
          },
          {
            "t": "Inflamed Baker cyst",
            "why": "A Baker cyst is located in the popliteal fossa, and Osgood-Schlatter disease (osteochondritis of the tibial tubercle) typically presents in adolescents or young adults as an anterior knee pain that increases gradually over time and is typically not associated with swelling or erythema."
          },
          {
            "t": "Inflammatory bursitis of the pes anserinus",
            "why": "The range of motion of the knee is intact, which makes inflammatory bursitis of the pes anserinus unlikely; pes anserine bursitis also causes pain on the inner side of the knee below the joint, not redness over the kneecap."
          },
          {
            "t": "Osgood-Schlatter disease",
            "why": "A Baker cyst is located in the popliteal fossa, and Osgood-Schlatter disease (osteochondritis of the tibial tubercle) typically presents in adolescents or young adults as an anterior knee pain that increases gradually over time and is typically not associated with swelling or erythema."
          },
          {
            "t": "Prepatellar septic bursitis",
            "why": "This suggests patellar septic bursitis, common for those on their knees for some time, and the fever suggests infection."
          },
          {
            "t": "Septic arthritis of the knee",
            "why": "The range of motion of the knee is intact which makes inflammatory bursitis of the pes anserinus unlikely and also making gout and septic arthritis even less likely."
          }
        ],
        "answer": 5,
        "explain": [
          "This patient is a 67-year-old man with type 2 diabetes mellitus who comes to the office because of redness over the anterior knee after working on his hands and knees 10 days ago.",
          "He also has a fever, and his joint examination discloses good range of motion but is tender and red on the anterior (patellar) aspect.",
          "This suggests patellar septic bursitis, common for those on their knees for some time, and the fever suggests infection."
        ],
        "takeaway": "Red swelling over the kneecap + fever + full knee motion → septic prepatellar bursitis.",
        "concept": "**Septic prepatellar bursitis.** Kneeling leads to a red, swollen, tender area in front of the kneecap, with fever but a preserved joint range of motion."
      },
      {
        "id": "cms-im6-29",
        "topic": "Dermatology / Immunology",
        "stem": "A previously healthy 24-year-old woman comes to the physician because of an itchy rash on her face, arms, and hands for 2 days. She notes that the rash appeared 2 days after working in her garden. Examination shows urticarial and vesicular lesions over the face, upper extremities, and hands.",
        "ask": "Which of the following is the most likely pathologic process of this patient's rash?",
        "options": [
          {
            "t": "Chemotaxis of eosinophils caused by direct antibody reaction with plant sap",
            "why": "The sap does not cause photosensitivity or direct injury, and chemotaxis and IgG antibody mediated destruction would be Type I and Type II hypersensitivity reactions."
          },
          {
            "t": "Destruction of adhesion among epidermal cells caused by circulating IgG autoantibodies directed against the cell surface of keratinocytes",
            "why": "The sap does not cause photosensitivity or direct injury, and chemotaxis and IgG antibody mediated destruction would be Type I and Type II hypersensitivity reactions."
          },
          {
            "t": "Inflammation caused by release of cytokines by effector and memory T lymphocytes",
            "why": "This dermatitis is a Type IV hypersensitivity reaction to the toxin, which is a cell-mediated hypersensitivity, caused by helper T lymphocytes."
          },
          {
            "t": "Photosensitivity of the epidermis caused by plant sap",
            "why": "The sap does not cause photosensitivity or direct injury, and chemotaxis and IgG antibody mediated destruction would be Type I and Type II hypersensitivity reactions."
          },
          {
            "t": "Squamous epithelial cell damage caused by plant sap",
            "why": "The sap does not cause photosensitivity or direct injury, and chemotaxis and IgG antibody mediated destruction would be Type I and Type II hypersensitivity reactions."
          }
        ],
        "answer": 2,
        "explain": [
          "This patient has contact dermatitis that is most likely caused by a plant toxin such as poison ivy.",
          "This dermatitis is a Type IV hypersensitivity reaction to the toxin, which is a cell-mediated hypersensitivity, caused by helper T lymphocytes."
        ],
        "takeaway": "Itchy vesicles 2 days after gardening → type IV (T cell) hypersensitivity.",
        "concept": "**Poison ivy dermatitis.** Allergic contact dermatitis is a type IV (delayed, T cell-mediated) reaction appearing 1–2 days after contact."
      },
      {
        "id": "cms-im6-30",
        "topic": "Endocrinology / Nephrology",
        "stem": "A 57-year-old man comes to the physician because of a 3-month history of mild shortness of breath with exertion and episodes of nausea and muscle pain. He received the diagnosis of type 2 diabetes mellitus 8 years ago. Current medications include glyburide and metformin. He is 180 cm (5 ft 11 in) tall and weighs 118 kg (260 lb); BMI is 36 kg/m². His blood pressure is 165/90 mm Hg. The remainder of the examination shows no abnormalities. Laboratory studies show:",
        "labs": [
          [
            "Hemoglobin A1c",
            "9.2%",
            0
          ],
          [
            "Serum",
            "",
            0
          ],
          [
            "Urea nitrogen",
            "43 mg/dL",
            1
          ],
          [
            "Glucose, fasting",
            "287 mg/dL",
            1
          ],
          [
            "Creatinine",
            "2.8 mg/dL",
            1
          ],
          [
            "Total bilirubin",
            "0.8 mg/dL",
            1
          ],
          [
            "AST",
            "18 U/L",
            1
          ],
          [
            "ALT",
            "20 U/L",
            1
          ]
        ],
        "ask": "Which of the following is the most appropriate change to this patient's drug regimen?",
        "options": [
          {
            "t": "Add intermediate-acting insulin",
            "why": "Adding insulin is reasonable for control, but leaving metformin and glyburide in place keeps the risks of lactic acidosis and hypoglycemia in a patient whose kidneys cannot clear them."
          },
          {
            "t": "Add rosiglitazone",
            "why": "Rosiglitazone causes fluid retention and can worsen heart failure, and adding it leaves metformin and glyburide, both unsafe with his kidney function, in place."
          },
          {
            "t": "Discontinue glyburide and increase the dosage of metformin",
            "why": "Metformin is the drug that must stop with an eGFR below 30; raising its dose increases the risk of lactic acidosis."
          },
          {
            "t": "Discontinue metformin and increase the dosage of glyburide",
            "why": "Stopping metformin is right, but glyburide accumulates in kidney failure and causes prolonged hypoglycemia, so its dose should not be increased."
          },
          {
            "t": "Increase the dosage of glyburide and metformin",
            "why": "Increasing both drugs worsens both dangers: lactic acidosis from metformin and hypoglycemia from glyburide."
          },
          {
            "t": "Switch from glyburide and metformin to intermediate-acting insulin",
            "why": "Both drugs should stop. **Insulin** is safe at any level of kidney function and can be titrated to bring the A1c down, so switching to intermediate-acting insulin is the best change."
          }
        ],
        "answer": 5,
        "explain": [
          "The source has no official explanation for this question; this one follows current guidelines.",
          "His diabetes is poorly controlled (hemoglobin A1c 9.2%), and a creatinine of 2.8 mg/dL in a 57-year-old man means an eGFR of roughly 25 mL/min, well below 30.",
          "**Metformin is contraindicated** at that level of kidney function because it builds up and can cause lactic acidosis; his nausea, muscle aches and exertional dyspnea may be early signs of it.",
          "**Glyburide** is cleared by the kidney and has active metabolites, so in kidney disease it causes prolonged, severe hypoglycemia.",
          "Both drugs should stop. **Insulin** is safe at any level of kidney function and can be titrated to bring the A1c down, so switching to intermediate-acting insulin is the best change."
        ],
        "takeaway": "Type 2 diabetes + creatinine 2.8 on metformin and glyburide → switch to insulin.",
        "concept": "**Diabetes drugs in kidney disease.** With an eGFR below 30, stop metformin (lactic acidosis) and glyburide (prolonged hypoglycemia); insulin is safe."
      },
      {
        "id": "cms-im6-31",
        "topic": "Cardiology",
        "stem": "A 62-year-old man comes to the physician because of a 3-week history of progressive fatigue and shortness of breath with exertion. His temperature is 37°C (98.6°F), pulse is 56/min, respirations are 16/min, and blood pressure is 150/92 mm Hg. Bilateral basilar crackles are heard on auscultation. Cardiac examination shows a laterally displaced point of maximal impulse. Echocardiography shows left ventricular dilation and an ejection fraction of 32%.",
        "ask": "In addition to furosemide, which of the following is the most appropriate pharmacotherapy?",
        "options": [
          {
            "t": "Clonidine",
            "why": "Clonidine has no role in HFrEF treatment except in severe cases of uncontrolled hypertension."
          },
          {
            "t": "Diltiazem",
            "why": "Diltiazem is a negative inotropic and is contraindicated in HFrEF."
          },
          {
            "t": "Lisinopril",
            "why": "Lisinopril is the best option."
          },
          {
            "t": "Metoprolol",
            "why": "ACE inhibitors and select β-adrenergic blockers (metoprolol succinate, carvedilol, and nebivolol) are first-line agents of choice for patients with heart failure, although β-adrenergic blockers should not be given to patients who are newly diagnosed and in acute failure like this patient."
          },
          {
            "t": "Nifedipine",
            "why": "Nifedipine would be appropriate to treat blood pressure or heart failure with preserved ejection fraction (HFpEF) but is not an evidence-based measure to treat HFrEF."
          },
          {
            "t": "Spironolactone",
            "why": "Spironolactone can be given in patients without renal failure who are in New York Heart Association class Ill or class IV cardiac failure on maximal ACE inhibitor and β-adrenergic blocker therapy."
          }
        ],
        "answer": 2,
        "explain": [
          "This is a patient with systolic heart failure or heart failure with reduced ejection fraction (HFrEF).",
          "Lisinopril is the best option."
        ],
        "takeaway": "New HFrEF on furosemide → add an ACE inhibitor (lisinopril).",
        "concept": "**Heart failure with reduced ejection fraction.** ACE inhibitors lower mortality and are first-line; avoid non-dihydropyridine calcium channel blockers such as diltiazem."
      },
      {
        "id": "cms-im6-32",
        "topic": "Infectious Disease / Preventive Medicine",
        "stem": "An asymptomatic 32-year-old woman with HIV infection comes to the physician as a new patient. Her last visit to a physician was 14 months ago. She takes no medications. Examination shows hairy leukoplakia and cervical adenopathy. Her CD4+ T-lymphocyte count is 180/mm³ (normal ≥500), and plasma HIV viral load is 20,000 copies/mL.",
        "ask": "In addition to antiretroviral therapy, which of the following is the most appropriate next step in management?",
        "options": [
          {
            "t": "Mammography and Pap smear",
            "why": "A 32-year-old woman with no other risk factors or any family history of early cancer would need their routine pap screening, but mammography is not necessary."
          },
          {
            "t": "Mammography, Pap smear, and Pneumocystis jiroveci (formerly P. carinii) prophylaxis",
            "why": "A 32-year-old woman with no other risk factors or any family history of early cancer would need their routine pap screening, but mammography is not necessary."
          },
          {
            "t": "Pap smear and P. jiroveci prophylaxis",
            "why": "Given this patient's CD4+ T-lymphocyte count is 180/mm³, prophylaxis for Pneumocystis jirovecii is warranted."
          },
          {
            "t": "P. jiroveci and Mycobacterium avium complex prophylaxis",
            "why": "Additionally, patients with HIV and AIDS must be screened and treated as the general population."
          },
          {
            "t": "P. jiroveci prophylaxis only",
            "why": "Additionally, patients with HIV and AIDS must be screened and treated as the general population."
          }
        ],
        "answer": 2,
        "explain": [
          "This patient is a 32-year-old woman with AIDS which is defined as having a CD4+ T-lymphocyte count that is less than 200/mm³ Prophylaxis for opportunistic infections such as pneumocystis and mycobacterium avium- intracellulare infection should occur for certain CD4+ T-lymphocyte count thresholds (<200/mm³ for Pneumocystis jirovecii prophylaxis and <50/mm³ for mycobacterium avium-intracellulare infection).",
          "Given this patient's CD4+ T-lymphocyte count is 180/mm³, prophylaxis for Pneumocystis jirovecii is warranted."
        ],
        "takeaway": "HIV with CD4 < 200 → Pneumocystis prophylaxis, plus routine cervical screening.",
        "concept": "**Prophylaxis in HIV.** A CD4 count below 200/mm³ calls for Pneumocystis prophylaxis (TMP-SMX); MAC prophylaxis is no longer routine. Women with HIV also need regular Pap smears."
      },
      {
        "id": "cms-im6-33",
        "topic": "Neurology",
        "stem": "A 37-year-old woman with type 1 diabetes mellitus and anxiety disorder comes to the physician because of a 6-month history of progressive numbness of her hands that has recently extended to her forearms. During the past 2 months, she has burned her fingers numerous times while cooking; she did not know that she had burned herself until she saw the development of blisters. She has no other neurologic symptoms. Her only medication is insulin. Cranial nerves are intact. Muscle strength is 5/5 in the upper and lower extremities. Deep tendon reflexes are 3+ bilaterally. Babinski sign is absent. Sensation to pinprick and temperature is absent over the hands and upper extremities extending to the neck and posterior scalp but is intact over the trunk and lower extremities. Proprioception and sensation to vibration are normal throughout.",
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Brachial plexopathy",
            "why": "Brachial plexopathy and diabetic polyneuropathy would not have these symptoms and would likely affect vibratory sensation which is intact in this patient."
          },
          {
            "t": "Cervical stenosis",
            "why": "Cervical stenosis is possible, but would not likely affect temperature sensation, and is often accompanied by weakness that is not present in this patient."
          },
          {
            "t": "Conversion disorder",
            "why": "The presence of hyperreflexia indicates that there are upper motor symptoms and would not likely be conversion disorder."
          },
          {
            "t": "Diabetic polyneuropathy",
            "why": "Brachial plexopathy and diabetic polyneuropathy would not have these symptoms and would likely affect vibratory sensation which is intact in this patient."
          },
          {
            "t": "Syringomyelia",
            "why": "Syringomyelia can lead to the loss of sensation and the loss of heat or cold sensation particularly in the hands."
          }
        ],
        "answer": 4,
        "explain": [
          "This patient has the diagnosis syringomyelia which is a cyst that occurs in the spinal cord.",
          "Syringomyelia can lead to the loss of sensation and the loss of heat or cold sensation particularly in the hands."
        ],
        "takeaway": "Loss of pain/temperature in the hands, vibration intact → syringomyelia.",
        "concept": "**Syringomyelia.** A cavity in the cervical cord damages crossing pain and temperature fibres, giving \"cape\" loss of temperature sensation in the hands with preserved vibration and position sense."
      },
      {
        "id": "cms-im6-34",
        "topic": "Pulmonology",
        "stem": "A 62-year-old man with severe obstructive pulmonary disease has chronic disabling dyspnea. His pulse is 90/min, respirations are 30/min, and blood pressure is 150/85 mm Hg. He is plethoric, and jugular veins are distended. Breath sounds are distant, and the second component of S2 is accentuated. His FEV₁ is 0.5 L. An x-ray of the chest shows prominent pulmonary arteries.",
        "ask": "The pulmonary hypertension in this patient is most likely the result of which of the following?",
        "options": [
          {
            "t": "Decreased cardiac output",
            "why": "While decreased cardiac output can lead to pulmonary hypertension secondary to left sided heart failure, this is not the most likely mechanism of pulmonary hypertension in this patient."
          },
          {
            "t": "Decreased expiratory flow rate",
            "why": "Severity of hypercarbia in patients with COPD has not been associated with development of pulmonary hypertension, nor has severity of obstruction or elevated residual volume."
          },
          {
            "t": "Increased residual volume",
            "why": "Severity of hypercarbia in patients with COPD has not been associated with development of pulmonary hypertension, nor has severity of obstruction or elevated residual volume."
          },
          {
            "t": "Severity of hypercarbia",
            "why": "Severity of hypercarbia in patients with COPD has not been associated with development of pulmonary hypertension, nor has severity of obstruction or elevated residual volume."
          },
          {
            "t": "Severity of hypoxemia",
            "why": "There is direct correlation of severity of hypoxia and development of pulmonary hypertension."
          }
        ],
        "answer": 4,
        "explain": [
          "Hypoxemia is the primary mechanism for development of pulmonary hypertension due to chronic obstructive pulmonary disease, due to the potent vasoconstriction induced by hypoxia.",
          "Chronic hypoxia leads to vascular remodeling, leading to chronically elevated pulmonary vascular resistance and pulmonary hypertension.",
          "There is direct correlation of severity of hypoxia and development of pulmonary hypertension."
        ],
        "takeaway": "COPD + pulmonary hypertension → caused by hypoxemia (oxygen therapy helps).",
        "concept": "**Pulmonary hypertension in COPD.** Chronic hypoxemia constricts the pulmonary arteries and remodels them; the degree of hypoxemia drives it."
      },
      {
        "id": "cms-im6-35",
        "topic": "Nephrology",
        "stem": "A 57-year-old man comes to the emergency department because of a painful, cold right leg for 4 hours. He has hypertension, type 2 diabetes mellitus, and hyperlipidemia. Medications include metformin, triamterene-hydrochlorothiazide, and atorvastatin. He has smoked one pack of cigarettes daily for 40 years. His blood pressure is 140/90 mm Hg. Pulses are decreased in the right lower extremity. His serum creatinine concentration is 1.5 mg/dL. Angiography of the right lower extremity shows occlusion of the common femoral artery. Twenty-four hours later, his serum creatinine concentration increases to 3.6 mg/dL.",
        "ask": "Which of the following measures prior to his angiography is most likely to have prevented this patient's worsening azotemia?",
        "options": [
          {
            "t": "Discontinuation of metformin",
            "why": "Acute CIN leading to worsening renal failure and further impaired clearance may further exacerbate this; however, metformin use alone has not been associated with increased risk of CIN, so discontinuation of metformin would not likely decrease incidence of CIN itself but would limit its complications."
          },
          {
            "t": "Hydration",
            "why": "Multiple studies have looked at pre-treatment with intravenous fluids to reduce the risk of CIN, with similar results with both sodium bicarbonate and normal saline."
          },
          {
            "t": "Pretreatment with mannitol",
            "why": "Mannitol when studied with or without the use of diuretics has not been shown to decrease the risk of CIN; diuretics, in fact, may be deleterious."
          },
          {
            "t": "Pretreatment with prednisone and diphenhydramine",
            "why": "Pretreatment with prednisone and diphenhydramine would be appropriate to prevent an allergic response to intravenous contrast but has no role in preventing CIN."
          },
          {
            "t": "There are no known preventive measures",
            "why": "Multiple studies have looked at pre-treatment with intravenous fluids to reduce the risk of CIN, with similar results with both sodium bicarbonate and normal saline."
          }
        ],
        "answer": 1,
        "explain": [
          "Contrast induced nephropathy (CIN) is defined as an acute kidney injury developing shortly after exposure to intravenous contrast.",
          "Patients with CKD are at significantly higher risk of developing CIN.",
          "Treatment with N-acetylcysteine has also been studied but has not been shown to reduce risk.",
          "Metformin clearance is impaired in the setting of CKD, which may lead to lactic acidosis which has significantly increased risk of mortality.",
          "Multiple studies have looked at pre-treatment with intravenous fluids to reduce the risk of CIN, with similar results with both sodium bicarbonate and normal saline."
        ],
        "takeaway": "CKD + contrast study → IV hydration beforehand.",
        "concept": "**Preventing contrast nephropathy.** Intravenous fluids before and after contrast are the proven protection in chronic kidney disease."
      },
      {
        "id": "cms-im6-36",
        "topic": "Rheumatology",
        "stem": "A 62-year-old woman comes to the physician because of increasingly severe pain of the fingers over the past 6 months. She has a 6-year history of cold sensitivity of the hands. On cold exposure, her fingers become initially pale and then turn blue; there is redness with recovery. She has a 3-year history of gastroesophageal reflux disease. Examination shows tightening of the skin of the fingers, with erythema, scaling, and telangiectasias. Dry crepitant crackles are heard at both lung bases. X-rays of the hands show loss of tufts of some distal phalanges and scattered soft tissue calcifications.",
        "ask": "Serum antinuclear antibody testing is most likely to show which of the following?",
        "options": [
          {
            "t": "Negative findings",
            "why": "It is not likely that serologies would be negative in this patient."
          },
          {
            "t": "Positive findings for anticentromere antibody",
            "why": "Serology in this patient will typically show positive anticentromere antibody; antinuclear antibody (ANA) is also typically positive; and anti-Scl-70 antibody is usually positive in patients with diffuse cutaneous systemic sclerosis."
          },
          {
            "t": "Positive findings for antineutrophil cytoplasmic antibody and negative findings for antinuclear antibody",
            "why": "Antineutrophil cytoplasmic antibody may be elevated in patients with vasculitis, granulomatosis with polyangiitis, microscopic polyangiitis, or eosinophilic granulomatosis with polyangiitis."
          },
          {
            "t": "Positive findings for antiribonuclear protein antibody",
            "why": "Antiribonuclear protein antibody is typically positive in patients with mixed connective tissue disease, with overlap of symptoms of lupus, systemic sclerosis, Sjogren syndrome, polymyositis, and dermatomyositis; patients typically present with fatigue, low grade fevers, myalgias, and arthralgias. Given that the patient has symptoms more consistent with systemic sclerosis alone, RNP is not likely to be elevated at this time."
          },
          {
            "t": "Positive findings for double-stranded DNA",
            "why": "Anti-double stranded DNA antibodies are typically positive in systemic lupus erythematosus, which typically presents with fatigue, fevers, arthritis, and a typical erythematous rash in malar distribution or \"butterfly rash.\" Photosensitivity is also common."
          }
        ],
        "answer": 1,
        "explain": [
          "The patient has symptoms of systemic sclerosis, particularly Raynaud's phenomenon, sclerodactyly, and telangiectasis, and likely systemic sclerosis.",
          "Serology in this patient will typically show positive anticentromere antibody; antinuclear antibody (ANA) is also typically positive; and anti-Scl-70 antibody is usually positive in patients with diffuse cutaneous systemic sclerosis."
        ],
        "takeaway": "Raynaud + sclerodactyly + telangiectasia + calcinosis → anticentromere antibody.",
        "concept": "**Limited scleroderma (CREST).** Raynaud phenomenon, sclerodactyly, telangiectasias and calcinosis go with the anticentromere antibody."
      },
      {
        "id": "cms-im6-37",
        "topic": "Cardiology / Perioperative Medicine",
        "stem": "A 62-year-old man comes to the physician for a preoperative evaluation. He is scheduled to undergo partial colectomy in 5 days because of recurrent diverticulitis. He can carry groceries up two flights of stairs without stopping. He has no history of chest pain or heart disease. Two months ago, his serum total cholesterol concentration was 162 mg/dL. He takes no medications. He is adopted and has no information about his family history. He smoked one-half pack of cigarettes daily for 30 years but stopped 3 years ago. He is 175 cm (5 ft 9 in) tall and weighs 93 kg (205 lb); BMI is 30 kg/m² His pulse is 78/min and regular, and blood pressure is 138/84 mm Hg. The lungs are clear to auscultation. S1 and S2 are normal. A grade 2/6 holosystolic murmur is heard at the apex with radiation toward the left axilla. The abdomen is soft. An ECG shows a normal sinus rhythm and left bundle branch block. Echocardiography shows mitral valve thickening with mild regurgitation.",
        "ask": "Which of the following diagnostic tests is indicated prior to the operation?",
        "options": [
          {
            "t": "Exercise stress test",
            "why": "The patient has a good exercise tolerance (manifested by walking two flights of stairs without breathlessness) and has a number of cardiovascular risk factors. He has a grade 2/6 systolic murmur."
          },
          {
            "t": "24-Hour ambulatory ECG monitoring",
            "why": "Ambulatory ECG monitoring looks for intermittent arrhythmias in patients with palpitations or syncope; he has neither, and a soft 2/6 murmur with mild mitral regurgitation does not call for it."
          },
          {
            "t": "Electron beam (ultrafast) CT scan",
            "why": "None of the diagnostic studies listed would change immediate management prior to surgery and would not require further testing."
          },
          {
            "t": "Coronary angiography",
            "why": "None of the diagnostic studies listed would change immediate management prior to surgery and would not require further testing."
          },
          {
            "t": "No further tests are indicated",
            "why": "None of the diagnostic studies listed would change immediate management prior to surgery and would not require further testing."
          }
        ],
        "answer": 4,
        "explain": [
          "The patient is a man with obesity undergoing an elective surgery.",
          "Preoperative evaluations are to risk stratify prior to undergoing an operation and detect problems that may override the need for surgery.",
          "None of the diagnostic studies listed would change immediate management prior to surgery and would not require further testing."
        ],
        "takeaway": "Good functional capacity (≥4 METs), no cardiac symptoms → no further testing before surgery.",
        "concept": "**Preoperative cardiac testing.** A patient who can climb two flights of stairs without symptoms needs no stress test before intermediate-risk surgery."
      },
      {
        "id": "cms-im6-38",
        "topic": "Musculoskeletal / Preventive Medicine",
        "stem": "A 52-year-old woman comes for a routine health maintenance examination. She feels well. Over the past 6 months, menses have occurred at irregular 2- to 3-month intervals. She takes no medications. She has smoked one pack of cigarettes daily for 30 years and drinks alcohol socially. Her father has hypertension, and her mother has osteoarthritis of the knees and is scheduled for bilateral knee replacements. The patient is 157 cm (5 ft 2 in) tall and weighs 72 kg (160 lb); BMI is 29 kg/m². Her pulse is 80/min and regular and blood pressure is 115/70 mm Hg. Range of motion of all joints is full and does not produce pain. She is concerned about her risk for arthritis.",
        "ask": "Which of the following is most likely to decrease this patient's risk for osteoarthritis?",
        "options": [
          {
            "t": "Begin a swimming program 30 minutes daily three times weekly",
            "why": "Neither walking nor swimming provide that."
          },
          {
            "t": "Begin a walking program 30 minutes daily three times weekly",
            "why": "Neither walking nor swimming provide that."
          },
          {
            "t": "Smoking cessation",
            "why": "Smoking is a risk factor, but quitting at this stage in a patient at the onset of menopause would have less of an effect and is more of an impact for bone mineral density."
          },
          {
            "t": "Weight loss",
            "why": "Of all options listed, weight loss is the best modality to reduce stress on the joints. Exercise, particularly load-bearing exercise with weights, is also a good prevention strategy."
          },
          {
            "t": "Estrogen replacement therapy",
            "why": "There is no data that estrogen prevents osteoarthritis as well."
          },
          {
            "t": "Nonsteroidal anti-inflammatory drug therapy",
            "why": "Nonsteroidal anti-inflammatory drugs treat osteoarthritic pain but do not prevent it."
          },
          {
            "t": "No preventive measures available",
            "why": "Preventive measures do exist: losing weight lowers the load on the knees and hips and is the most effective way to reduce the risk of osteoarthritis."
          }
        ],
        "answer": 3,
        "explain": [
          "Osteoarthritis is the manifestation of stress on joints over a long period of time.",
          "Of all options listed, weight loss is the best modality to reduce stress on the joints.",
          "Exercise, particularly load-bearing exercise with weights, is also a good prevention strategy."
        ],
        "takeaway": "Overweight adult wanting to prevent osteoarthritis → weight loss.",
        "concept": "**Preventing osteoarthritis.** Losing weight reduces the load on knees and hips and is the most effective preventive step."
      },
      {
        "id": "cms-im6-39",
        "topic": "Pulmonology / Infectious Disease",
        "stem": "A 42-year-old man comes to the emergency department because of the recent onset of shortness of breath. He has smoked two packs of cigarettes daily for 25 years. He is emaciated and in moderate respiratory distress. There is dullness to percussion and egophony at the right lung base. He has a leukocyte count of 18,200/mm³ (60% neutrophils, 17% band forms, 20% lymphocytes, and 3% monocytes). An x-ray of the chest shows a right lower lobe infiltrate with a pleural effusion. Thoracentesis shows purulent, foul-smelling fluid.",
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Anaerobic empyema",
            "why": "Anaerobic empyema is the correct answer in this scenario."
          },
          {
            "t": "Chylothorax",
            "why": "Chylothorax typically yields a milky fluid on thoracentesis and is usually associated with trauma or tumors of the mediastinum, neither of which are present in this patient."
          },
          {
            "t": "Malignant effusion",
            "why": "Malignant effusions typically present with slowly progressive shortness of breath, and are typically serous or serosanguinous on thoracentesis."
          },
          {
            "t": "Pneumococcal empyema",
            "why": "While pneumococcal empyema is one of the most common causes of community-acquired pneumonia, the foul-smelling nature of the fluid, combined with the location of the pneumonia in the right lower lobe make aspiration pneumonia from an anaerobic organism more likely."
          },
          {
            "t": "Tuberculous empyema",
            "why": "Tuberculous empyema is uncommon, especially in absence of risk factors for tuberculosis, and is usually seen when a cavitary lesion (typically located in the upper lobes) ruptures into the pleural space, causing a hydropneumothorax."
          }
        ],
        "answer": 0,
        "explain": [
          "The acute onset of shortness of breath, accompanying right lower lobe infiltrate and leukocytosis make an infectious etiology of his pleural effusion more likely.",
          "The presence of purulent fluid is diagnostic of empyema.",
          "Anaerobic empyema is the correct answer in this scenario."
        ],
        "takeaway": "Putrid pleural pus + aspiration-type pneumonia → anaerobic empyema.",
        "concept": "**Anaerobic empyema.** Foul-smelling pus in the pleural space after a lower-lobe pneumonia in someone at risk of aspiration is anaerobic."
      },
      {
        "id": "cms-im6-40",
        "topic": "Endocrinology / Nephrology",
        "stem": "A 62-year-old man is admitted to the hospital for treatment of pneumonia. He has a 3-day history of fever, cough productive of greenish sputum, and mild shortness of breath. He has type 2 diabetes mellitus and coronary artery disease. Current medications include 81-mg aspirin, atenolol, isosorbide, glipizide, metformin, and rosiglitazone. He appears ill and has mild shortness of breath. His temperature is 39°C (102.2°F), pulse is 110/min and regular, respirations are 24/min, and blood pressure is 195/64 mm Hg. Moist crackles are heard at the left lung base. Laboratory studies show:",
        "labs": [
          [
            "Leukocyte count",
            "16,700/mm³",
            0
          ],
          [
            "Segmented neutrophils",
            "90%",
            1
          ],
          [
            "Bands",
            "2%",
            1
          ],
          [
            "Lymphocytes",
            "8%",
            1
          ],
          [
            "Serum",
            "",
            0
          ],
          [
            "Na⁺",
            "137 mEq/L",
            1
          ],
          [
            "K⁺",
            "4.8 mEq/L",
            1
          ],
          [
            "Cl⁻",
            "97 mEq/L",
            1
          ],
          [
            "HCO₃⁻",
            "20 mEq/L",
            1
          ],
          [
            "Glucose",
            "180 mg/dL",
            1
          ],
          [
            "Creatinine",
            "1.5 mg/dL",
            1
          ],
          [
            "AST",
            "18 U/L",
            1
          ],
          [
            "ALT",
            "12 U/L",
            1
          ]
        ],
        "stem2": "An x-ray of the chest confirms left lower lobe pneumonia.",
        "ask": "Immediate discontinuation of which of the following is the most appropriate next step?",
        "options": [
          {
            "t": "Aspirin",
            "why": "There is not an acute indication to discontinue aspirin at this time."
          },
          {
            "t": "Atenolol",
            "why": "Given that the patient is hypertensive, it would be inappropriate to discontinue atenolol or isosorbide at this time; in fact, he may require more antihypertensive therapy in this setting."
          },
          {
            "t": "Glipizide",
            "why": "Glipizide and rosiglitazone may be continued at this time for blood glucose control; however, his blood sugars should be monitored closely to ensure the patient doesn't develop significant hypoglycemia and rosiglitazone is no longer indicated for patients with type 2 diabetes mellitus because of cardiovascular risk."
          },
          {
            "t": "Isosorbide",
            "why": "Given that the patient is hypertensive, it would be inappropriate to discontinue atenolol or isosorbide at this time; in fact, he may require more antihypertensive therapy in this setting."
          },
          {
            "t": "Metformin",
            "why": "Therefore, metformin should be discontinued at this time."
          },
          {
            "t": "Rosiglitazone",
            "why": "Glipizide and rosiglitazone may be continued at this time for blood glucose control; however, his blood sugars should be monitored closely to ensure the patient doesn't develop significant hypoglycemia and rosiglitazone is no longer indicated for patients with type 2 diabetes mellitus because of cardiovascular risk."
          }
        ],
        "answer": 4,
        "explain": [
          "The patient has pneumonia with elevated creatinine indicating acute kidney injury.",
          "Metformin is mostly excreted by the kidney, and, in the setting of renal impairment, will accumulate increasing the risk of potentially fatal lactic acidosis.",
          "Therefore, metformin should be discontinued at this time."
        ],
        "takeaway": "Pneumonia + rising creatinine + low bicarbonate on metformin → stop metformin.",
        "concept": "**Metformin in acute illness.** Stop metformin in sepsis, hypoxia or acute kidney injury, which raise the risk of lactic acidosis."
      },
      {
        "id": "cms-im6-41",
        "topic": "Musculoskeletal",
        "stem": "A 72-year-old woman comes to the physician because of a 6-day history of increasingly severe left hip pain. She now has difficulty walking because of the pain. She has temporal arteritis and hypertension. Her medications are prednisone and enalapril. Vital signs are within normal limits. Internal and external range of motion of the left hip is limited by pain. The remainder of the examination shows no abnormalities. An x-ray of the left hip shows no abnormalities. An MRI of the hips is shown.",
        "image": {
          "src": "/cms/im6/q41.webp",
          "alt": "Coronal T1-weighted MRI of both hips: an area of abnormal low signal in the left femoral head; the right femoral head is normal"
        },
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Avascular necrosis",
            "why": "She has lucency in the femoral head on the left compared to right, making avascular necrosis the most likely diagnosis."
          },
          {
            "t": "Hip fracture",
            "why": "This is a patient on prednisone with hip pain; x-rays show no finding, making hip fracture and osteoarthritis unlikely."
          },
          {
            "t": "Iliotibial band syndrome",
            "why": "Iliotibial band syndrome would have lateral leg pain, likely after physical overuse and is less likely, and trochanteric bursitis would have tenderness along the greater trochanter. Both of these might be seen on MRI but are usually diagnosed clinically by examination and would not show the MRI findings seen in this patient."
          },
          {
            "t": "Osteoarthritis",
            "why": "This is a patient on prednisone with hip pain; x-rays show no finding, making hip fracture and osteoarthritis unlikely."
          },
          {
            "t": "Trochanteric bursitis",
            "why": "Iliotibial band syndrome would have lateral leg pain, likely after physical overuse and is less likely, and trochanteric bursitis would have tenderness along the greater trochanter. Both of these might be seen on MRI but are usually diagnosed clinically by examination and would not show the MRI findings seen in this patient."
          }
        ],
        "answer": 0,
        "explain": [
          "She has lucency in the femoral head on the left compared to right, making avascular necrosis the most likely diagnosis."
        ],
        "takeaway": "Steroids + hip pain + normal x-ray → avascular necrosis (MRI is most sensitive).",
        "concept": "**Avascular necrosis of the hip.** Long-term steroid use with new hip pain and a normal x-ray; MRI shows the early necrosis."
      },
      {
        "id": "cms-im6-42",
        "topic": "Biostatistics",
        "stem": "A study is conducted to compare a new stool test with mucosal biopsy for diagnosing Helicobacter pylori infection. A total of 400 patients with suspected H. pylori infection are enrolled. Patients are screened using both methods. Results show that of the 100 patients who tested positive for H. pylori infection on biopsy, 80 also tested positive using the new stool test; 120 patients who tested negative for H. pylori infection on biopsy tested positive using the new stool test.",
        "ask": "Which of the following represents the sensitivity of the new stool test for H. pylori infection in this study?",
        "options": [
          {
            "t": "10%",
            "why": "10% does not come from any correct calculation with these numbers."
          },
          {
            "t": "20%",
            "why": "20% is the false-negative rate (20 ÷ 100), which is 1 minus the sensitivity."
          },
          {
            "t": "40%",
            "why": "40% is the share of all positive stool tests that are true positives (80 ÷ 200), which is the positive predictive value, not the sensitivity."
          },
          {
            "t": "60%",
            "why": "60% is the share of all positive stool tests that are false positives (120 ÷ 200)."
          },
          {
            "t": "80%",
            "why": "The 120 biopsy-negative patients with a positive stool test are false positives; they lower the specificity and the positive predictive value, not the sensitivity."
          }
        ],
        "answer": 4,
        "explain": [
          "Sensitivity is the share of people who have the disease whose test is positive: true positives ÷ (true positives + false negatives).",
          "Biopsy is the reference standard here: 100 patients have H. pylori on biopsy, and 80 of them have a positive stool test (true positives), so 20 are false negatives.",
          "Sensitivity = 80 ÷ (80 + 20) = **80%**.",
          "The 120 biopsy-negative patients with a positive stool test are false positives; they lower the specificity and the positive predictive value, not the sensitivity."
        ],
        "takeaway": "Sensitivity = TP ÷ (TP + FN); here 80 ÷ 100 = 80%.",
        "concept": "**Sensitivity.** True positives ÷ everyone who has the disease (true positives + false negatives)."
      },
      {
        "id": "cms-im6-43",
        "topic": "ENT / Infectious Disease",
        "stem": "A 47-year-old woman comes to the physician because of a 2-day history of soreness in the back of her throat and pain on swallowing. She has had recurrent episodes of tonsillitis during the past 2 years. Examination shows massive edema of the soft palate and enlarged tonsils with a purulent discharge from the right tonsil.",
        "ask": "Without treatment, this patient is at increased risk for which of the following?",
        "options": [
          {
            "t": "Airway compromise",
            "why": "Without appropriate treatment, which may include either incision and drainage or needle aspiration, progressive swelling may lead to airway compromise."
          },
          {
            "t": "Brain abscess",
            "why": "Other complications of peritonsillar abscess include aspiration pneumonitis, lung abscess, hemorrhage due to septic necrosis into the carotid sheath, extension of infection into deep neck tissue or posterior mediastinum, and poststreptococcal sequelae such as rheumatic fever or glomerulonephritis."
          },
          {
            "t": "Necrosis of the tonsils",
            "why": "Other complications of peritonsillar abscess include aspiration pneumonitis, lung abscess, hemorrhage due to septic necrosis into the carotid sheath, extension of infection into deep neck tissue or posterior mediastinum, and poststreptococcal sequelae such as rheumatic fever or glomerulonephritis."
          },
          {
            "t": "Paralysis of the facial nerve",
            "why": "Other complications of peritonsillar abscess include aspiration pneumonitis, lung abscess, hemorrhage due to septic necrosis into the carotid sheath, extension of infection into deep neck tissue or posterior mediastinum, and poststreptococcal sequelae such as rheumatic fever or glomerulonephritis."
          },
          {
            "t": "Rupture of the tympanic membrane",
            "why": "Other complications of peritonsillar abscess include aspiration pneumonitis, lung abscess, hemorrhage due to septic necrosis into the carotid sheath, extension of infection into deep neck tissue or posterior mediastinum, and poststreptococcal sequelae such as rheumatic fever or glomerulonephritis."
          }
        ],
        "answer": 0,
        "explain": [
          "The patient's history of recurrent tonsillitis, along with edema of the soft palate and unilateral purulent discharge raises concern for peritonsillar abscess.",
          "The most common causative organism is Group A streptococcus.",
          "Without appropriate treatment, which may include either incision and drainage or needle aspiration, progressive swelling may lead to airway compromise."
        ],
        "takeaway": "Peritonsillar abscess untreated → risk of airway compromise.",
        "concept": "**Peritonsillar abscess.** Severe one-sided throat pain, trismus, a bulging soft palate and uvular deviation; untreated it can block the airway."
      },
      {
        "id": "cms-im6-44",
        "topic": "Infectious Disease / Occupational Health",
        "stem": "A previously healthy 27-year-old intern comes to the emergency department 5 minutes after she was stuck in the left middle finger by a 20-gauge needle used on a 22-year-old patient with AIDS. The patient is currently being treated with zidovudine (AZT), indinavir, and lamivudine (3TC); his current plasma HIV viral load is undetectable. The patient's serum studies 2 days ago showed:",
        "labs": [
          [
            "Total bilirubin",
            "0.8 mg/dL",
            0
          ],
          [
            "AST",
            "100 U/L",
            0
          ],
          [
            "ALT",
            "80 U/L",
            0
          ],
          [
            "Hepatitis B surface antibody",
            "positive",
            0
          ],
          [
            "Hepatitis B surface antigen",
            "negative",
            0
          ]
        ],
        "stem2": "The intern had completed hepatitis B immunizations 10 months ago. Examination shows a needle puncture wound.",
        "ask": "In addition to chemoprophylaxis for HIV exposure, which of the following is the most appropriate intervention for this intern?",
        "options": [
          {
            "t": "Washing the area of involvement",
            "why": "In the setting of a needle stick injury, the first priority should be to clean the affected area with soap and water."
          },
          {
            "t": "Administering hyperimmune hepatitis B immune globulin",
            "why": "As the patient is hepatitis B surface antigen negative, no post-exposure prophylaxis for hepatitis B is required; this would also be the case if the patient has a documented anti-HBs level > 10mIU/mL after completion of Hepatitis B vaccination."
          },
          {
            "t": "Administering immune globulin",
            "why": "As the patient is hepatitis B surface antigen negative, no post-exposure prophylaxis for hepatitis B is required; this would also be the case if the patient has a documented anti-HBs level > 10mIU/mL after completion of Hepatitis B vaccination."
          },
          {
            "t": "Administering interferon alfa",
            "why": "Interferon alfa may be indicated for the treatment of acute hepatitis C after needle stick injury but is not indicated for prophylaxis."
          },
          {
            "t": "No intervention is required",
            "why": "In the setting of a needle stick injury, the first priority should be to clean the affected area with soap and water."
          }
        ],
        "answer": 0,
        "explain": [
          "This should be followed by seeking medical treatment; each healthcare facility has a needle stick injury protocol that should be followed, and recommendations are available through the CDC.",
          "In the setting of a needle stick injury, the first priority should be to clean the affected area with soap and water."
        ],
        "takeaway": "Needlestick → wash the site with soap and water, then HIV PEP if indicated.",
        "concept": "**Needlestick injury.** Wash the wound first. A vaccinated worker with protective antibodies, exposed to a source negative for HBsAg, needs no hepatitis B prophylaxis."
      },
      {
        "id": "cms-im6-45",
        "topic": "Cardiology / Preventive Medicine",
        "stem": "A 72-year-old man comes to the physician for a routine examination. He has a 1-year history of hypertension controlled by a thiazide diuretic. He smokes one pack of cigarettes and drinks 3 ounces of alcohol daily. He has gained 6 kg (13 lb) since his last visit 1 year ago. He is 178 cm (5 ft 10 in) tall and now weighs 88 kg (195 lb); BMI is 28 kg/m² His blood pressure is 156/88 mm Hg. His serum LDL-cholesterol concentration is 150 mg/dL, and serum HDL-cholesterol concentration is 50 mg/dL.",
        "ask": "Which of the following is the greatest risk factor for coronary artery disease in this patient?",
        "options": [
          {
            "t": "Alcohol consumption",
            "why": "Excess alcohol consumption may lead to blood pressure elevations and thus may also be a risk."
          },
          {
            "t": "Blood pressure",
            "why": "Although blood pressure and obesity contribute to the risk for heart disease, the patient's history of cigarette smoking is far and away the biggest risk factor for cardiovascular disease."
          },
          {
            "t": "Cigarette smoking",
            "why": "Although blood pressure and obesity contribute to the risk for heart disease, the patient's history of cigarette smoking is far and away the biggest risk factor for cardiovascular disease."
          },
          {
            "t": "Use of a thiazide diuretic",
            "why": "Hydrochlorothiazide is used to treat blood pressure and has been shown to reduce cardiovascular disease risk."
          },
          {
            "t": "Weight",
            "why": "Although blood pressure and obesity contribute to the risk for heart disease, the patient's history of cigarette smoking is far and away the biggest risk factor for cardiovascular disease."
          }
        ],
        "answer": 2,
        "explain": [
          "This patient is a 72-year-old man with multiple risk factors for heart disease.",
          "Although blood pressure and obesity contribute to the risk for heart disease, the patient's history of cigarette smoking is far and away the biggest risk factor for cardiovascular disease."
        ],
        "takeaway": "Smoker with treated hypertension → smoking is the greatest coronary risk factor.",
        "concept": "**Coronary risk factors.** Of his risk factors, active cigarette smoking adds the most risk and is the most worth changing."
      },
      {
        "id": "cms-im6-46",
        "topic": "Hematology",
        "stem": "A 24-year-old woman, gravida 2, para 2, comes to the emergency department because of an uncontrollable nosebleed for 6 hours. This is her fourth nosebleed over the past 2 weeks. Each of the previous nosebleeds stopped within approximately 2 hours. Her menses occur at regular 28-day intervals, but she did have heavier than usual bleeding during her last two menstrual periods. She takes no medications. She has no history of bleeding problems, including during an uncomplicated appendectomy at the age of 10 years and during delivery of her two children. There is no family history of bleeding problems. Examination shows scattered petechiae over the trunk and upper and lower extremities. There is fresh and clotted blood in the nares with continued oozing of blood. Her hemoglobin concentration is 9.8 g/dL, leukocyte count is 9000/mm³ with a normal differential, and platelet count is 20,000/mm³. Examination of bone marrow aspirate shows megakaryocytes.",
        "ask": "Which of the following is the most appropriate next step in management?",
        "options": [
          {
            "t": "Corticosteroid therapy",
            "why": "An initial first step for treatment is steroid therapy."
          },
          {
            "t": "Methotrexate therapy",
            "why": "Methotrexate therapy has not been shown to have an effect on ITP."
          },
          {
            "t": "Splenic artery embolization",
            "why": "Interventions on the spleen are reserved for severe cases that persist despite medical treatment and have relapses. This patient has a new diagnosis and thus deserves a course of steroids to see effect."
          },
          {
            "t": "Splenic irradiation",
            "why": "Interventions on the spleen are reserved for severe cases that persist despite medical treatment and have relapses. This patient has a new diagnosis and thus deserves a course of steroids to see effect."
          },
          {
            "t": "Splenectomy",
            "why": "Interventions on the spleen are reserved for severe cases that persist despite medical treatment and have relapses. This patient has a new diagnosis and thus deserves a course of steroids to see effect."
          }
        ],
        "answer": 0,
        "explain": [
          "This patient has mucocutaneous bleeding and low platelet count with increased megakaryocytes concentration on bone marrow biopsy.",
          "These symptoms are fairly pathognomonic for idiopathic thrombocytopenia (ITP).",
          "This is thought to be mediated by antibodies to platelets.",
          "An initial first step for treatment is steroid therapy."
        ],
        "takeaway": "ITP with bleeding → corticosteroids first; splenectomy only if it persists.",
        "concept": "**Immune thrombocytopenia.** Isolated low platelets with plenty of megakaryocytes in the marrow; first-line treatment is glucocorticoids."
      },
      {
        "id": "cms-im6-47",
        "topic": "Pulmonology / Geriatrics",
        "stem": "A 77-year-old man is brought by his wife for a follow-up examination 3 weeks after an episode of right middle lobe pneumonia. The pneumonia is improving with antibiotic therapy. Three months ago, he had a similar episode. His wife says that he swallows his food well, but he has had a slight increase in his chronic cough after meals. He has multi-infarct (vascular) dementia. He smoked two packs of cigarettes daily for 40 years, but he quit 15 years ago. He has never had chronic obstructive pulmonary disease. Rhonchi are heard over the right midlung field on auscultation; the diaphragm has poor excursion. His speech is mildly dysarthric. His Mini-Mental State Examination score is 20/30.",
        "ask": "Which of the following is the most appropriate next step in management?",
        "options": [
          {
            "t": "Recommendation of a full liquid diet with liquid supplements",
            "why": "Until results of a swallowing study are available, dietary recommendations should not be made, as it will significantly influence choice of diet."
          },
          {
            "t": "Swallowing study",
            "why": "Recurrent episodes of pneumonia, along with history of increase in cough after meals, should significantly increase suspicion for chronic aspiration secondary to dysphagia and warrants further evaluation with swallowing study."
          },
          {
            "t": "CT scan of the chest",
            "why": "While a CT scan of the chest may be appropriate to ensure resolution of his pneumonia, the timing of this study is more typically done in the 6-8 week range after initial imaging, in order to give ample time for the acute process to resolve."
          },
          {
            "t": "Bronchoscopy",
            "why": "In the absence of concern for central airway obstruction leading to post-obstructive pneumonia and the fact that the patient is improving on current therapy, a bronchoscopy is not necessary at this time."
          },
          {
            "t": "Inhaled bronchodilator therapy",
            "why": "In the absence of bronchospasm, bronchodilators are not likely to lead to significant benefit in this patient."
          }
        ],
        "answer": 1,
        "explain": [
          "Recurrent episodes of pneumonia, along with history of increase in cough after meals, should significantly increase suspicion for chronic aspiration secondary to dysphagia and warrants further evaluation with swallowing study."
        ],
        "takeaway": "Recurrent pneumonia + cough with meals → swallowing study.",
        "concept": "**Aspiration from swallowing problems.** Repeated pneumonias and coughing after meals in an older adult with dementia call for a swallowing study."
      },
      {
        "id": "cms-im6-48",
        "topic": "Hematology",
        "stem": "A healthy 39-year-old man of German descent comes for a routine examination. He had a cholecystectomy at the age of 25 years. He has had several episodes of mild jaundice over the past 10 years that resolved spontaneously. He appears healthy. Examination shows no abnormalities except for splenomegaly. His hematocrit is 39%, mean corpuscular hemoglobin concentration is 36% Hb/cell, and mean corpuscular volume is 80 µm³. Direct antiglobulin (Coombs) test is negative. A blood smear shows erythrocytes with loss of central pallor.",
        "ask": "Which of the following is the most likely cause of this patient's anemia?",
        "options": [
          {
            "t": "Abnormal red blood cell membrane",
            "why": "Given the patient's northern European descent, hereditary spherocytosis is the most likely diagnosis and is caused by alteration in genes related to membrane proteins."
          },
          {
            "t": "Autoimmune hemolytic anemia",
            "why": "There is no evidence of any autoimmune disease, and the negative result of the Coombs test makes autoimmune conditions unlikely."
          },
          {
            "t": "Congenital dihydrofolate reductase deficiency",
            "why": "The patient is in his 30s and takes no supplemental folic acid so a history of congenital dihydrofolate reductase deficiency is not likely."
          },
          {
            "t": "Decreased erythropoietin concentration",
            "why": "There is no evidence of decreased erythropoietin concentration, and the patient has no known risk factors such as chronic kidney disease."
          },
          {
            "t": "Folic acid deficiency",
            "why": "There is no reason to think the patient is deficient in folate or vitamin B12 (cobalamin) because there is no evidence of macrocytosis."
          },
          {
            "t": "Globin chain mutation",
            "why": "Globin chain mutations would result in smaller cells, typically a more profound anemia and auto-splenectomy at this age (rather than splenomegaly)."
          },
          {
            "t": "Glucose 6-phosphate dehydrogenase deficiency",
            "why": "Glucose 6-phosphate dehydrogenase deficiency is unlikely in patients of northern European descent and would manifest after taking a substance known to stress the oxidative-reduction system (such as sulfa antibiotics)."
          },
          {
            "t": "Lead poisoning",
            "why": "Lead poisoning is not likely given the information in the vignette, and while pyruvate kinase deficiency certainly fits the clinical picture, it usually is more problematic in childhood and requires transfusions if the phenotype is significant. Neither has been included in the vignette, making spherocytosis more likely."
          },
          {
            "t": "Pyruvate kinase deficiency",
            "why": "Lead poisoning is not likely given the information in the vignette, and while pyruvate kinase deficiency certainly fits the clinical picture, it usually is more problematic in childhood and requires transfusions if the phenotype is significant. Neither has been included in the vignette, making spherocytosis more likely."
          },
          {
            "t": "Vitamin B12 (cobalamin) deficiency",
            "why": "There is no reason to think the patient is deficient in folate or vitamin B12 (cobalamin) because there is no evidence of macrocytosis."
          }
        ],
        "answer": 0,
        "explain": [
          "This is a patient with mild anemia with symptoms of intermittent hemolysis that are manifested by bouts of jaundice.",
          "Given the patient's northern European descent, hereditary spherocytosis is the most likely diagnosis and is caused by alteration in genes related to membrane proteins."
        ],
        "takeaway": "Spherocytes + early gallstones + family/ethnic history → abnormal red cell membrane.",
        "concept": "**Hereditary spherocytosis.** Northern European ancestry, early gallstones, episodes of jaundice and spherocytes on the smear; a red cell membrane (spectrin/ankyrin) defect."
      },
      {
        "id": "cms-im6-49",
        "topic": "Nephrology",
        "stem": "A 47-year-old man comes to the physician because of a 1-month history of progressive swelling of both legs and generalized weakness. He says he now has some difficulty performing his usual activities. Last year, he received the diagnosis of hepatitis B and C. He has a long-standing history of intravenous drug use. He refused treatment for hepatitis C and currently takes no medications. He is not in acute distress. He is 183 cm (6 ft) tall and weighs 55 kg (121 lb); BMI is 16 kg/m². His temperature is 37°C (98.6°F), pulse is 70/min, respirations are 12/min, and blood pressure is 160/99 mm Hg. Cardiopulmonary examination shows no abnormalities. The abdomen is nontender. There is no hepatomegaly. Muscle strength is normal. Laboratory studies show:",
        "labs": [
          [
            "Hemoglobin",
            "10 g/dL",
            0
          ],
          [
            "Leukocyte count",
            "9000/mm³",
            0
          ],
          [
            "Platelet count",
            "260,000/mm³",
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
            "2.1 mg/dL",
            1
          ],
          [
            "Albumin",
            "3.8 g/dL",
            1
          ],
          [
            "Total bilirubin",
            "0.6 mg/dL",
            1
          ],
          [
            "AST",
            "70 U/L",
            1
          ],
          [
            "ALT",
            "60 U/L",
            1
          ],
          [
            "Urine",
            "",
            0
          ],
          [
            "Blood",
            "3+",
            1
          ],
          [
            "Protein",
            "4+",
            1
          ]
        ],
        "stem2": "Microscopic examination of urine shows numerous RBCs, which are mostly acanthocytes with irregular membrane protrusions.",
        "ask": "Which of the following is the most appropriate next step in diagnosis?",
        "options": [
          {
            "t": "Second set of laboratory studies in 1 month",
            "why": "Given the severity of his symptoms and elevated creatinine, a delay in diagnosis with repeat labs at a later time is inappropriate, as the disease is likely to continue to worsen."
          },
          {
            "t": "Urine protein electrophoresis",
            "why": "Urine protein electrophoresis is useful in the evaluation of monoclonal gammopathy, in diseases such as multiple myeloma or amyloidosis, but would not have a role in the evaluation of this patient."
          },
          {
            "t": "Urine culture",
            "why": "The patient does not show signs or symptoms of urinary tract infection, therefore urine culture is not appropriate at this time."
          },
          {
            "t": "Cystoscopy",
            "why": "While cystoscopy may be warranted in the evaluation of microscopic hematuria, it should be reserved for patients after infection and renal causes have been ruled out; given that the patient has symptoms of a glomerular cause of his microscopic hematuria with proteinuria and elevated creatinine, renal evaluation with kidney biopsy is more appropriate at this time."
          },
          {
            "t": "Renal biopsy",
            "why": "Given his elevated creatinine and hematuria, a renal biopsy is warranted at this time."
          }
        ],
        "answer": 4,
        "explain": [
          "The patient has untreated hepatitis C and now symptoms of nephrotic syndrome with significant edema and marked proteinuria and hematuria with acanthocytosis, most commonly seen in glomerulonephritis.",
          "Hepatitis C can lead to significant renal disease, such as membranoproliferative glomerulonephritis, membranous nephropathy, mixed cryoglobulinemia syndrome, and polyarteritis nodosa.",
          "Given his elevated creatinine and hematuria, a renal biopsy is warranted at this time."
        ],
        "takeaway": "Dysmorphic RBCs + proteinuria + rising creatinine → renal biopsy.",
        "concept": "**Glomerulonephritis with hepatitis C.** Hematuria with dysmorphic red cells (acanthocytes), heavy proteinuria and a rising creatinine need a kidney biopsy."
      },
      {
        "id": "cms-im6-50",
        "topic": "Gastroenterology / Nephrology",
        "stem": "A 37-year-old man comes to the emergency department because of vomiting for the past 3 days. He says that he cannot hold down liquids or solids. For the past month, he has had early satiety and has not been eating as much as he usually does. He has a 2-year history of peptic ulcer disease, diagnosed by upper endoscopy. Infection with Helicobacter pylori was successfully treated with clarithromycin, amoxicillin, omeprazole, and bismuth subsalicylate therapy. Since then, he has had intermittent epigastric pain for which he takes cimetidine when he remembers to do so. He appears ill and anxious. His temperature is 37°C(98.6°F), pulse is 100/min, respirations are 14/min, and blood pressure is 110/60 mm Hg. Physical examination shows dry mucous membranes and a flat, soft, nontender abdomen.",
        "ask": "Which of the following sets of laboratory abnormalities is most likely in this patient?",
        "options": [
          {
            "t": "K⁺ increased, Cl⁻ increased, pH decreased",
            "why": "Volume depletion (dry mucosa) and metabolic alkalosis lead to increased potassium excretion in the kidneys and resultant hypokalemia."
          },
          {
            "t": "K⁺ decreased, Cl⁻ decreased, pH decreased",
            "why": "Volume depletion (dry mucosa) and metabolic alkalosis lead to increased potassium excretion in the kidneys and resultant hypokalemia."
          },
          {
            "t": "K⁺ increased, Cl⁻ decreased, pH increased",
            "why": "Volume depletion (dry mucosa) and metabolic alkalosis lead to increased potassium excretion in the kidneys and resultant hypokalemia."
          },
          {
            "t": "K⁺ decreased, Cl⁻ decreased, pH increased",
            "why": "Volume depletion (dry mucosa) and metabolic alkalosis lead to increased potassium excretion in the kidneys and resultant hypokalemia."
          },
          {
            "t": "K⁺ decreased, Cl⁻ increased, pH increased",
            "why": "Volume depletion (dry mucosa) and metabolic alkalosis lead to increased potassium excretion in the kidneys and resultant hypokalemia."
          }
        ],
        "answer": 3,
        "explain": [
          "The patient's symptoms are strongly suggestive of gastric outlet obstruction (GOO), a known complication of peptic ulcer disease, though this has decreased significantly in the modern era of treatment of H. pylori; malignancy is now a much more common cause of GOO.",
          "Regardless of etiology of GOO, recurrent vomiting will lead to increased losses of hydrochloric acid from stomach contents, leading to both an increase in serum pH, as well as decrease in serum chloride.",
          "Volume depletion (dry mucosa) and metabolic alkalosis lead to increased potassium excretion in the kidneys and resultant hypokalemia."
        ],
        "takeaway": "Persistent vomiting → low K⁺, low Cl⁻, high pH.",
        "concept": "**Vomiting from gastric outlet obstruction.** Losing stomach acid causes a hypochloremic, hypokalemic metabolic alkalosis."
      }
    ]
  }
];
