/**
 * Family Medicine CMS Form 2: 50 questions in one block.
 * Stems, answer key and explanations follow the form's own answer pages,
 * split option by option; the concept box is the official educational
 * objective (question 16 has none in the source, so it uses the closing
 * line of the official explanation). Questions 44 and 45 share one vignette.
 * Lab tables and images were checked against the question pages.
 * Topics and take-home lines were written for this app.
 */
export default [
  {
    "id": "s1",
    "name": "Block 1",
    "questions": [
      {
        "id": "cms-fm2-1",
        "topic": "Gastroenterology / Irritable bowel syndrome",
        "stem": "A 67-year-old woman comes to the physician because of a 1-month history of diffuse abdominal cramps and worsening constipation. Her last bowel movement was 4 days ago, and the stool was hard. She has a long-standing history of constipation. She typically has one bowel movement every other day, but this pattern varies from two bowel movements daily to one bowel movement weekly. She has stopped using a laxative because of diarrhea resulting in fecal incontinence. Colonoscopy 3 years ago showed no abnormalities. She has major depressive disorder with anxiety treated with sertraline and lorazepam. She does not appear to be in distress. Her temperature is 37.2°C (99°F), pulse is 88/min, respirations are 18/min, and blood pressure is 152/84 mm Hg. The abdomen is soft, nondistended, and nontender. Bowel sounds are decreased. Rectal examination shows no masses or stool; test of the stool for occult blood is negative.",
        "ask": "Which of the following is the most appropriate next step in management?",
        "options": [
          {
            "t": "X-rays of the abdomen",
            "why": "X-rays of the abdomen (Choice A) can show increased stool burden in patients with constipation but would not change management. X-rays are poorly sensitive and nonspecific for bowel pathology and would not be appropriate in this patient."
          },
          {
            "t": "CT scan of the abdomen and pelvis",
            "why": "CT scan of the abdomen and pelvis (Choice B) would be appropriate in patients with acute abdominal pain and an abdominal examination concerning for intra-abdominal pathology, such as in patients with fever, vomiting, focal abdominal tenderness, rigidity, rebound tenderness, or peritonitis. It would be less helpful in a patient with chronic abdominal pain and a benign abdominal examination."
          },
          {
            "t": "Discontinuation of lorazepam",
            "why": "Discontinuation of lorazepam (Choice C) or sertraline (Choice D) may be harmful in this patient, as IBS has been associated with stress and anxiety."
          },
          {
            "t": "Discontinuation of sertraline",
            "why": "Discontinuation of lorazepam (Choice C) or sertraline (Choice D) may be harmful in this patient, as IBS has been associated with stress and anxiety."
          },
          {
            "t": "Trial of acidophilus",
            "why": "Trial of acidophilus (Choice E), a probiotic, can be helpful in patients with IBS. However, in this patient with constipation, dietary changes with increased fiber intake is the appropriate first step to take."
          },
          {
            "t": "Trial of fiber supplementation",
            "why": "Irritable bowel syndrome (IBS) is diagnosed using the Rome-IV criteria, which includes the presence of abdominal pain at least once weekly that is associated with (generally relieved by) defecation, along with a change in stool appearance, or stool frequency (at least two of three is required). IBS is further subdivided into IBS with constipation (IBS-C), with diarrhea (IBS-D), or mixed (IBS-M)."
          },
          {
            "t": "Colonoscopy",
            "why": "Colonoscopy (Choice G) would be unrevealing in this patient, as she had a normal colonoscopy 3 years ago, and it is unlikely to show new pathology that would be causing this patient's constipation. The patient does not have any signs suggestive of underlying organic pathology such as occult blood or melena, nocturnal diarrhea, worsening abdominal pain, weight loss, or a family history of inflammatory bowel disease or colon cancer."
          }
        ],
        "answer": 5,
        "explain": [
          "Irritable bowel syndrome (IBS) is diagnosed using the Rome-IV criteria, which includes the presence of abdominal pain at least once weekly that is associated with (generally relieved by) defecation, along with a change in stool appearance, or stool frequency (at least two of three is required).",
          "IBS is further subdivided into IBS with constipation (IBS-C), with diarrhea (IBS-D), or mixed (IBS-M).",
          "IBS often presents with intermittent abdominal pain that is relieved by bowel movements and associated alterations in bowel habits with intermittent episodes of diarrhea and/or constipation.",
          "Stress management may improve bowel habits in patients with IBS, which is often associated with concomitant anxiety.",
          "In this patient, fiber supplementation may help with constipation and improve regularity of bowel movements.",
          "Features that are suggestive of underlying organic pathology rather than IBS include the presence of occult blood or melena, nocturnal diarrhea, worsening abdominal pain, weight loss, or a family history of inflammatory bowel disease or colon cancer."
        ],
        "takeaway": "Chronic constipation with cramps and no alarm features → IBS; start fiber, not imaging.",
        "concept": "**Educational objective.** Irritable bowel syndrome (IBS) is characterized by abdominal pain and a change in stool appearance or stool frequency. In patients with IBS and constipation, dietary changes such as hydration and fiber supplementation are the first steps in management."
      },
      {
        "id": "cms-fm2-2",
        "topic": "Biostatistics / Sensitivity",
        "stem": "A previously healthy 4-year-old girl is brought to the physician because of a sore throat and temperatures to 38.8°C (101.8°F) over the past 24 hours. She attends preschool, and several other students have similar symptoms. She appears ill. Examination shows erythema of the tonsils with exudate. The remainder of the examination shows no abnormalities. A rapid streptococcal antigen test is negative, but throat cultures grow Streptococcus pyogenes (group A).",
        "ask": "Which of the following characteristics of the rapid streptococcal antigen test best explains these results?",
        "options": [
          {
            "t": "Low likelihood ratio",
            "why": "Likelihood ratios are ratios of either the true positive rate to false positive rate or false negative rate to true negative rate. In this case, the test's low sensitivity, not its low likelihood ratio (Choice A), best explains the results."
          },
          {
            "t": "Low negative predictive value",
            "why": "Low negative predictive value (Choice B) indicates a low probability that a patient with a negative test result truly does not have the disease. In this case, because the patient's true disease status is known rather than just predicted, negative predictive value is not applicable."
          },
          {
            "t": "Low positive predictive value",
            "why": "Since this patient's rapid streptococcal antigen test was negative, a low positive predictive value (Choice C) is not applicable in this case. Positive predictive value is the likelihood that a person has a disease, given a positive test. A positive predictive value is of greater importance in confirmatory testing."
          },
          {
            "t": "Low sensitivity",
            "why": "The rapid streptococcal antigen test results in this case of streptococcal pharyngitis are best explained by a low sensitivity of the test. Sensitivity is the ability of a test to detect a disease if it is present."
          },
          {
            "t": "Low specificity",
            "why": "Low specificity (Choice E) describes a test that is subject to false-positive errors, meaning that a positive test does not have a high likelihood of disease. This is not the case here, as the rapid streptococcal antigen test gave a false negative, not a false positive. High specificity is required in order to confirm a diagnosis. An example of a high-specificity test for streptococcal pharyngitis would be a throat culture."
          }
        ],
        "answer": 3,
        "explain": [
          "The rapid streptococcal antigen test results in this case of streptococcal pharyngitis are best explained by a low sensitivity of the test.",
          "Sensitivity is the ability of a test to detect a disease if it is present.",
          "A test is described as sensitive if it has a high likelihood of disease detection and therefore a low likelihood of a false negative.",
          "A test with poor sensitivity, if negative, does not provide strong evidence or confidence that the patient does not have the disease.",
          "In contrast, a highly sensitive test allows the clinician and the patient to be confident that a negative test means that the patient is disease free.",
          "In the case described, the rapid streptococcal antigen test demonstrates a low sensitivity and is of limited use to the physician for ruling out a streptococcal infection.",
          "However, the test is still useful because, if positive, it will prevent a more expensive and involved test from being required."
        ],
        "takeaway": "Negative rapid strep test but positive culture → the rapid test has low sensitivity.",
        "concept": "**Educational objective.** High-sensitivity tests are required for effective disease screening. High-specificity tests are necessary for confirmation of the disease. Negative and positive predictive values are functions of sensitivity, specificity, and the pretest probability of the disease."
      },
      {
        "id": "cms-fm2-3",
        "topic": "Rheumatology / Pseudogout",
        "stem": "A 42-year-old woman comes to the physician because of a 1-day history of severe pain, swelling, and warmth in her left knee. Her pain is moderately relieved with ibuprofen use. She notes that she awoke with the pain 1 day after she did an aerobic kickboxing workout. Her temperature is 37.2°C (99°F), pulse is 86/min, and blood pressure is 120/70 mm Hg. The upper aspect of the left knee is erythematous and warm to the touch with an effusion. Range of motion is limited by pain. The remainder of the examination shows no abnormalities.",
        "ask": "Which of the following is the most appropriate next step in management?",
        "options": [
          {
            "t": "Reassurance",
            "why": "Reassurance (Choice A) alone will lead to a prolonged period of pain and joint disability. Arthrocentesis is necessary as it assists in alleviating symptoms, excluding alternate diagnoses, and establishing the diagnosis of pseudogout."
          },
          {
            "t": "Application of a knee brace and ice and elevation",
            "why": "Application of a knee brace and ice and elevation (Choice B) are useful supportive measures, but they are less effective at reducing pain in pseudogout than arthrocentesis; they also do not facilitate diagnosis or exclusion of alternate diagnoses. This would be an appropriate initial treatment in knee sprain, ligamentous or meniscal injury, or traumatic hemarthrosis."
          },
          {
            "t": "MRI of the knees",
            "why": "MRI of the knees (Choice C) is less sensitive for the detection of crystals within the joint space than plain film x-rays and is not commonly used for the diagnosis of pseudogout. MRI would be an appropriate study if a meniscal tear were suspected."
          },
          {
            "t": "Intravenous antibiotic therapy",
            "why": "Intravenous antibiotic therapy (Choice D) is appropriate for the treatment of septic arthritis. Septic arthritis is less likely in this patient as it typically presents with a fever."
          },
          {
            "t": "Arthrocentesis",
            "why": "Pseudogout results from calcium pyrophosphate crystalline deposition within the joint space and may manifest acutely following trauma, surgery, or extreme exertion. Crystalline deposition provokes an inflammatory response, leading to the classic presentation of joint pain, erythema, effusion, calor, and a reduced range of motion."
          }
        ],
        "answer": 4,
        "explain": [
          "Pseudogout results from calcium pyrophosphate crystalline deposition within the joint space and may manifest acutely following trauma, surgery, or extreme exertion.",
          "Crystalline deposition provokes an inflammatory response, leading to the classic presentation of joint pain, erythema, effusion, calor, and a reduced range of motion.",
          "Pseudogout most commonly affects the knee.",
          "Arthrocentesis is both therapeutic and diagnostic, as it allows for the sampling of synovial fluid that may show the presence of calcium pyrophosphate crystals and an increased concentration of leukocytes.",
          "Additionally, arthrocentesis is necessary to rule out the presence of septic arthritis or hemarthrosis given the patient's presentation of monoarticular erythema and swelling.",
          "These competing diagnoses cannot be excluded on point-in-time clinical features alone.",
          "Plain film x-rays may show chondrocalcinosis and degenerative joint changes.",
          "First-line medical management includes nonsteroidal anti-inflammatory drugs and colchicine."
        ],
        "takeaway": "Acute hot, swollen knee → arthrocentesis to find crystals and exclude septic arthritis.",
        "concept": "**Educational objective.** Pseudogout results from calcium pyrophosphate crystalline deposition within the joint space and may manifest acutely following trauma, surgery, or extreme exertion. Crystalline deposition provokes an inflammatory response, leading to the classic presentation of joint pain, erythema, effusion, calor, and reduced range of motion. Arthrocentesis and synovial fluid analysis show intraarticular calcium pyrophosphate crystals."
      },
      {
        "id": "cms-fm2-4",
        "topic": "Adolescent health / Smoking counseling",
        "stem": "A healthy 14-year-old girl is brought for a routine health maintenance examination. On questioning, she says that she has been sexually active with her boyfriend of 6 months. She says that they use condoms consistently and she takes an oral contraceptive. She has smoked one pack of cigarettes weekly for 1 year and drinks beer and wine occasionally at weekend parties. Physical examination shows no abnormalities.",
        "ask": "Which of the following is the most appropriate next step in management?",
        "options": [
          {
            "t": "Inform her about the long-term health consequences of smoking",
            "why": "Opening a discussion on smoking by informing her about the long-term health consequences (Choice A) may cause the patient to become defensive or annoyed. This will be less effective in creating a partnership between the physician and patient. Teenagers may be less motivated by long-term consequences than those that affect their immediate lives; discussing the impact on appearance, friends, relationship partners, and school may be more impactful, though this is situationally dependent."
          },
          {
            "t": "Inquire about her attitudes toward smoking and health",
            "why": "The most appropriate next step in the management of this patient is to open a discussion about her use of cigarettes and alcohol by inquiring about her attitudes toward smoking and health. By starting the discussion with an open-ended question, the physician will gain insight into the patient's motivation for smoking and the patient's overall understanding of the impact of smoking on her health."
          },
          {
            "t": "Schedule a meeting to speak to her parents about her smoking",
            "why": "Scheduling a meeting to speak to her parents about her smoking (Choice C) is not appropriate as the physician is obligated to protect the patient's confidentiality, even though she is an adolescent. Exceptions to adolescent confidentiality are permitted in situations of child abuse, suicidality, homicidal ideation, mental health care, and, in some cases, when a patient consents to an abortion. Confidentiality laws vary by state, and physicians should be familiar with local statutes. Discussing the patient's smoking habits with her parents before discussing it with the patient is not appropriate."
          },
          {
            "t": "Prescribe a nicotine patch for smoking cessation",
            "why": "Prescribing a nicotine patch (Choice D) or prescribing sustained-release bupropion for smoking cessation (Choice E) may be warranted after discussing the health risks of smoking and determining whether the patient is motivated to change. Prescribing smoking cessation aids prior to a discussion on the patient's readiness to change is not likely to be effective."
          },
          {
            "t": "Prescribe sustained-release bupropion for smoking cessation",
            "why": "Prescribing a nicotine patch (Choice D) or prescribing sustained-release bupropion for smoking cessation (Choice E) may be warranted after discussing the health risks of smoking and determining whether the patient is motivated to change. Prescribing smoking cessation aids prior to a discussion on the patient's readiness to change is not likely to be effective."
          }
        ],
        "answer": 1,
        "explain": [
          "The most appropriate next step in the management of this patient is to open a discussion about her use of cigarettes and alcohol by inquiring about her attitudes toward smoking and health.",
          "By starting the discussion with an open-ended question, the physician will gain insight into the patient's motivation for smoking and the patient's overall understanding of the impact of smoking on her health.",
          "This will allow the physician to direct the conversation further in a way that is most likely to garner change in this adolescent.",
          "The physician should be direct and clear in explaining the risks of smoking without making the patient feel guilty or defensive.",
          "Motivational interviewing, a technique in which the physician determines the patient's willingness and motivation to change, may also be a helpful strategy."
        ],
        "takeaway": "Open counseling with an open-ended question about the teen's own attitudes.",
        "concept": "**Educational objective.** Physicians should start discussions with patients with open-ended questions, which will allow the physician to gain insight into the patient's mindset and understanding of the impact of behaviors on health."
      },
      {
        "id": "cms-fm2-5",
        "topic": "Screening / Thyroid cancer",
        "stem": "A healthy 52-year-old woman comes to the physician because she is concerned about her risk for developing thyroid cancer. Her father was just diagnosed with papillary carcinoma of the thyroid gland. She takes no medications. Examination shows no abnormalities.",
        "ask": "Which of the following is the most appropriate screening test for this patient?",
        "options": [
          {
            "t": "Palpation of the thyroid gland",
            "why": "The most appropriate initial screening for thyroid cancer includes a thorough history and a physical examination directed toward the identification of palpable thyroid nodules, regional lymphadenopathy, or vocal hoarseness. Following a physical examination, evaluation of the serum concentration of thyroid-stimulating hormone (TSH) may disclose a normal or increased TSH concentration in the setting of a nonfunctioning nodule."
          },
          {
            "t": "Measurement of serum thyroid antibodies",
            "why": "Measurement of serum thyroid antibodies (Choice B) is useful for the diagnosis of autoimmune thyroiditis (eg, Hashimoto disease). Thyroid cancers do not typically result in the generation of antithyroid antibodies."
          },
          {
            "t": "¹²³I scintigraphy of the thyroid gland",
            "why": "1231scintigraphy of the thyroid gland (Choice C) is useful for the evaluation of thyroid nodules in the setting of a suppressed TSH or multiple nodules to assess for functionality of nodules. It is less appropriate as a screening test, as it exposes the patient to radiation."
          },
          {
            "t": "Ultrasonography of the thyroid gland",
            "why": "Ultrasonography of the thyroid gland (Choice D) is a highly useful test for the evaluation of thyroid nodules but should not be performed prior to a physical examination. If nodules are detected on examination, ultrasonography is an appropriate next step to gauge echogenicity, location, size, and characteristics prior to biopsy."
          },
          {
            "t": "CT scan of the thyroid gland",
            "why": "CT scan of the thyroid gland (Choice E) may detect nodules incidentally but is not an optimal imaging modality for the evaluation of thyroid nodules, which are better evaluated with ultrasonography."
          }
        ],
        "answer": 0,
        "explain": [
          "The most appropriate initial screening for thyroid cancer includes a thorough history and a physical examination directed toward the identification of palpable thyroid nodules, regional lymphadenopathy, or vocal hoarseness.",
          "Following a physical examination, evaluation of the serum concentration of thyroid-stimulating hormone (TSH) may disclose a normal or increased TSH concentration in the setting of a nonfunctioning nodule.",
          "Hyperfunctioning nodules are rarely malignant and may be detected via a decreased TSH concentration or with radioactive scintigraphy.",
          "Large or nonfunctional nodules may require a biopsy with fine-needle aspiration."
        ],
        "takeaway": "Family history of thyroid cancer → screen by palpating the thyroid, not by imaging.",
        "concept": "**Educational objective.** The most appropriate initial screening for thyroid cancer includes a thorough history and a physical examination directed towards the identification of palpable thyroid nodules, regional lymphadenopathy, or vocal hoarseness."
      },
      {
        "id": "cms-fm2-6",
        "topic": "Pulmonology / Cough-variant asthma",
        "stem": "A 19-year-old college student comes to the physician because of a 3-month history of cough that occurs only in midafternoon and evening and is not associated with any other symptoms. The cough seems to be somewhat worse in cold weather but does not wake her from sleep or prevent her from performing routine activities. She has no personal or family history of medical disease. She has never been hospitalized. Examination and an x-ray of the chest show no abnormalities.",
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Asthma",
            "why": "Asthma, particularly cough variant asthma, is the most likely diagnosis in this patient. Asthma often presents with episodic wheezing and shortness of breath with or without a cough, but it can also present with an isolated cough."
          },
          {
            "t": "Cocaine use",
            "why": "Cocaine use (Choice B) does not generally cause a cough. Chronic use can result in nasal congestion and erosions of the nasal septum, but cough is not frequently encountered apart from cases of smoked cocaine which is a less common form of use."
          },
          {
            "t": "Granulomatosis with polyangiitis",
            "why": "Granulomatosis with polyangiitis (Choice C) is a pulmonary-renal syndrome and presents with cough with scant hemoptysis and kidney dysfunction (nephritic syndrome). Concomitant nasal congestion is also frequently seen."
          },
          {
            "t": "Sarcoidosis",
            "why": "Sarcoidosis (Choice D) may present with a cough. Chest radiographs commonly demonstrate bilateral hilar adenopathy with or without upper-lobe predominant coarse interstitial infiltrates, which are absent in this case."
          },
          {
            "t": "Tuberculosis",
            "why": "Tuberculosis (Choice E) is an unlikely diagnosis given her normal chest x-ray. Additionally, she has no explicit risk factors of disease such as immigration from an endemic country or exposure to the homeless or prison population."
          },
          {
            "t": "Vocal cord polyp",
            "why": "Vocal cord polyp (Choice F) is more likely to cause voice hoarseness, not a chronic cough."
          }
        ],
        "answer": 0,
        "explain": [
          "Asthma, particularly cough variant asthma, is the most likely diagnosis in this patient.",
          "Asthma often presents with episodic wheezing and shortness of breath with or without a cough, but it can also present with an isolated cough.",
          "Patients should be assessed for other atopic symptoms such as allergic rhinitis or eczema as these conditions commonly occur in conjunction with asthma.",
          "Other causes of chronic cough include gastroesophageal reflux disease and rhinosinusitis.",
          "Patients in whom asthma is suspected should undergo spirometry with measurement of the one-second forced-expiratory volume (FEV1) and the forced vital capacity (FVC).",
          "As asthma is a reversible and episodic condition, spirometry is frequently normal unless the patient is exhibiting symptoms at or around the time of spirometry.",
          "Therefore, most patients undergo a methacholine challenge test.",
          "Methacholine is a potent stimulator of bronchoconstriction, and as asthma is defined by airway hyperreactivity, patients with asthma tend to experience bronchospasm at lower doses of methacholine than patients without asthma.",
          "An improvement in FEV1 by at least 12% and 200 ml with bronchodilators is diagnostic of asthma.",
          "Treatment depends on the severity but may include short acting bronchodilators and/or inhaled corticosteroids."
        ],
        "takeaway": "Chronic isolated cough, worse in cold air, with a normal x-ray → cough-variant asthma.",
        "concept": "**Educational objective.** Asthma may present with an isolated cough in the absence of wheezing or shortness of breath. Diagnosis is made by bronchial provocation with methacholine followed by a response to bronchodilators. Patients with mild intermittent asthma may be treated with short-acting bronchodilators, but patients with moderate or severe disease often require further treatment with inhaled corticosteroids and/or long-acting bronchodilators."
      },
      {
        "id": "cms-fm2-7",
        "topic": "Neurology / Alzheimer dementia",
        "stem": "An 82-year-old man is brought to the physician by his daughter because of a 6-month history of memory problems and strange behavior. He lives alone. His daughter says that four times during this period, she found him wandering around his apartment naked in the middle of the day. She took his car and car keys 2 months ago to prevent him from driving because he repeatedly became lost while driving home from the grocery store. He has a history of head injury at the age of 14 years. He has hypercholesterolemia and hypertension. Current medications include simvastatin and diltiazem. His paternal grandmother had dementia, Alzheimer type. The patient has an eighth-grade education. Vital signs are within normal limits. Physical examination shows a slow but normal gait. On mental status examination, he describes his mood as \"okay.\" He appears mildly irritated at having an appointment but is friendly. His Mini-Mental State Examination score is 22/30.",
        "ask": "Which of the following is the most appropriate next step in pharmacotherapy?",
        "options": [
          {
            "t": "Decrease the dosage of diltiazem",
            "why": "Decreasing the dosage of diltiazem (Choice A) is not recommended. Diltiazem is a calcium channel blocker that is useful for the management of tachyarrhythmia, hypertension, and angina. It has not been shown to worsen cognitive dysfunction in patients with dementia."
          },
          {
            "t": "Decrease the dosage of simvastatin",
            "why": "Decreasing the dosage of simvastatin (Choice B) is not recommended for this patient. Statins have not been shown to worsen cognitive function in patients with dementia, and there is limited evidence that they may be beneficial in managing dementia, Alzheimer type."
          },
          {
            "t": "Add clopidogrel to the current regimen",
            "why": "The addition of clopidogrel (Choice C) is not indicated. Clopidogrel is an antiplatelet medication that is useful for secondary prophylaxis in patients with coronary artery disease and peripheral artery disease. It does not play a role in the management of dementia, Alzheimer type, and it may increase the risk for bleeding."
          },
          {
            "t": "Add donepezil to the current regimen",
            "why": "Dementia, Alzheimer type, is associated with decreased cerebral cholinergic signaling. Treatment with cholinesterase inhibitors, such as donepezil or rivastigmine, is helpful for improving cholinergic signaling and results in symptomatic benefits including improved cognition and reduced neuropsychiatric symptoms."
          },
          {
            "t": "Add selegiline to the current regimen",
            "why": "The addition of selegiline (Choice E), a monoamine oxidase inhibitor, is not recommended for this patient. There is some evidence that selegiline may delay the progression of cognitive decline in dementia, Alzheimer type; however, this benefit is small, and the use of selegiline is associated with significant adverse effects, including hypertensive crisis and serotonin syndrome."
          },
          {
            "t": "Add sertraline to the current regimen",
            "why": "The addition of sertraline (Choice F), a selective serotonin reuptake inhibitor (SSRI), is not indicated for this patient. While many patients with dementia develop symptoms of depression, this patient does not display these symptoms. SSRIs have not shown direct benefits for altering the progression of dementia, Alzheimer type. If this patient had pseudodementia from major depression, an SSRI would be appropriate."
          }
        ],
        "answer": 3,
        "explain": [
          "Dementia, Alzheimer type, is associated with decreased cerebral cholinergic signaling.",
          "Treatment with cholinesterase inhibitors, such as donepezil or rivastigmine, is helpful for improving cholinergic signaling and results in symptomatic benefits including improved cognition and reduced neuropsychiatric symptoms.",
          "Cholinesterase inhibitors do not result in neuroprotection and do not alter the underlying disease course of dementia, Alzheimer type.",
          "Cholinesterase inhibitors enhance vagal tone and are contraindicated in patients with atrioventricular block or sinus bradycardia caused by an increased risk for syncope.",
          "They are often used in conjunction with N-methyl-D-aspartate (NMDA) receptor antagonists, such as memantine, which does result in neuroprotective effects by limiting glutamate-induced excitotoxicity."
        ],
        "takeaway": "Progressive memory loss and disorientation in an older adult → add a cholinesterase inhibitor (donepezil).",
        "concept": "**Educational objective.** Cholinesterase inhibitors, such as donepezil or rivastigmine, improve cholinergic signaling in patients with dementia, Alzheimer type, and use of these medications can result in symptomatic improvement including improved cognition and decreased neuropsychiatric symptoms. Cholinesterase inhibitors are often used in conjunction with N-methyl-D-aspartate (NMDA) receptor antagonists such as memantine."
      },
      {
        "id": "cms-fm2-8",
        "topic": "Musculoskeletal / Ankle sprain",
        "stem": "A 23-year-old woman comes to the physician because of moderate pain and swelling of her right ankle after twisting it yesterday. She has no history of serious illness and takes no medications. Vital signs are within normal limits. Examination shows moderate edema of the lateral aspect of the right ankle, an ecchymosis below the lateral malleolus, and tenderness to palpation of the anterior aspect of the lateral malleolus. The posterior aspects of the lateral and medial malleoli are nontender. Neurovascular function of the ankle is intact. The patient can bear weight as she walks across the room but has been using a set of crutches.",
        "ask": "In addition to recommending 2-day ice pack application to the injury, which of the following is the most appropriate next step in management?",
        "options": [
          {
            "t": "Stress x-rays of the ankle to assess ligament integrity",
            "why": "Stress x-rays of the ankle to assess ligament integrity (Choice A) allow for the evaluation of the ankle mortise to ensure it remains congruent with and without weight-bearing stress application. The patient is able to bear weight while walking, indicating her ankle joint and associated supportive ligaments are likely intact."
          },
          {
            "t": "X-rays of the ankle to rule out fracture",
            "why": "X-rays of the ankle to rule out fracture (Choice B) are not required in this patient with pain only at the anterior aspect of the lateral malleolus and the ability to walk across the room."
          },
          {
            "t": "Use of a soft protective brace and early range of motion exercises",
            "why": "Use of a soft protective brace and early range of motion exercises is the most appropriate next step in management for this patient who most likely has an ankle sprain. Twisting injuries of the ankle are common and more frequently result from inversion injuries to the lateral ankle."
          },
          {
            "t": "Splinting the ankle and referral to an orthopaedist",
            "why": "Splinting the ankle and referral to an orthopaedist (Choice D) would be appropriate if there was suspicion for a fracture, but splinting is unlikely to help ankle sprains and will make it more difficult to mobilize the ankle early."
          }
        ],
        "answer": 2,
        "explain": [
          "Use of a soft protective brace and early range of motion exercises is the most appropriate next step in management for this patient who most likely has an ankle sprain.",
          "Twisting injuries of the ankle are common and more frequently result from inversion injuries to the lateral ankle.",
          "The most important step in evaluation of ankle injuries is to determine if the patient requires imaging to rule out a clinically significant fracture.",
          "This can be done in the office setting by applying the Ottawa ankle rules.",
          "If there is pain in the malleolar region as in this patient, an ankle x-ray is only required if there is pain with palpation of the posterior edge or the tip of the medial or lateral malleolus or if the patient is unable to bear weight for more than four steps (two with each foot).",
          "Additionally, if there is midfoot pain with tenderness at the base of the fifth metatarsal or the navicular bone, then imaging is warranted.",
          "This patient has anterior pain of the lateral malleolus and is able to walk by herself; thus, she does not require imaging and should instead receive a soft protective brace to stabilize the ankle followed by early movement when able."
        ],
        "takeaway": "Ankle sprain that passes the Ottawa rules → soft brace and early motion; no x-ray.",
        "concept": "**Educational objective.** The Ottawa ankle rules can be used to assess whether or not a patient with an ankle injury requires imaging. X-rays are not required if the patient is able to walk at least four steps unassisted and does not have pain over the posterior edge or the tip of either the lateral or medial malleolus or over the base of the fifth metatarsal or navicular bone. Appropriate treatment involves the use of a soft brace and early mobilization."
      },
      {
        "id": "cms-fm2-9",
        "topic": "Obstetrics / Intimate partner violence",
        "stem": "A previously healthy 27-year-old woman, gravida 2, para 1, at 26 weeks' gestation comes to the physician for a routine prenatal visit. Her temperature is 36.7°C (98°F), pulse is 82/min, respirations are 20/min, and blood pressure is 120/70 mm Hg. Physical examination shows no abnormalities except for ecchymoses in various stages of healing over the forearms and lower abdomen. The fundal height is 27 cm. The cervix is long and closed, and the uterus is nontender and firm. Fetal heart tones are normal. Her hemoglobin concentration is 12 g/dL, platelet count is 280,000/mm³, and bleeding time is 6 minutes.",
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Domestic abuse",
            "why": "Domestic abuse is the most likely explanation for her distribution of bruising. Domestic abuse should always be considered in patients with a suspicious pattern of bruising and/or explanations for the mechanism of injury that do not match the physical examination findings."
          },
          {
            "t": "HELLP syndrome",
            "why": "HELLP syndrome (Choice B) presents with evidence of hemolysis, increased liver enzymes, and low platelets. This patient has a normal hemoglobin for pregnancy, and her platelet count is within the reference ranges."
          },
          {
            "t": "Immune thrombocytopenic purpura",
            "why": "Immune thrombocytopenic purpura (Choice C) requires the presence of thrombocytopenia, which this patient does not demonstrate."
          },
          {
            "t": "Preeclampsia",
            "why": "Preeclampsia (Choice D) presents with hypertension and proteinuria. This patient's blood pressure is within normal limits."
          },
          {
            "t": "von Willebrand disease",
            "why": "Von Willebrand disease (Choice E) is a bleeding disorder in which patients are deficient in von Willebrand factor, which is a necessary component for platelet aggregation and clot formation. Patients typically present with mucocutaneous bleeding and mild thrombocytopenia with a prolonged partial thromboplastin time."
          }
        ],
        "answer": 0,
        "explain": [
          "Domestic abuse is the most likely explanation for her distribution of bruising.",
          "Domestic abuse should always be considered in patients with a suspicious pattern of bruising and/or explanations for the mechanism of injury that do not match the physical examination findings.",
          "Areas of bruising that are particularly worrying include the lower abdomen, posterior rib cage, and head.",
          "The forearms may also become bruised while employing defensive movements to prevent injury to the face or torso during an attack.",
          "All patients with such physical examination findings should be asked in a tactful and nonthreatening manner if they feel safe at home.",
          "If possible, all patients should be assessed alone to prevent intimidation that may occur when the abusing partner is present.",
          "If patients express that they are being abused, it is the provider's role to assess whether or not they are prepared to act.",
          "Often, patients are not yet willing or able to leave a violent relationship and understanding this requires empathy on the part of the provider.",
          "However, all patients should receive assistance with devising a safety plan, which includes identifying a place to flee if necessary, signaling to children or neighbors who can call for help, and preparing an emergency kit stored outside of the home with necessary items that might be required if the patient should need to flee.",
          "Written materials such as pamphlets should generally be avoided as these can be discovered by the abuser.",
          "Many states require mandatory reporting for the abuse of children, the elderly, and disabled persons, but requirements for reporting the abuse of adults varies by state."
        ],
        "takeaway": "Bruises of different ages on forearms and abdomen with normal clotting in pregnancy → domestic abuse.",
        "concept": "**Educational objective.** Domestic abuse should be suspected in patients who present with a suspicious distribution of bruises on the lower abdomen, back, or forearms. Bruises on the shins are not typically suspicious. Pregnant women, children, and the elderly are at a particularly high risk for abuse, although anyone may be a victim. Patients who do not wish to report their abuser should be encouraged to develop a safety plan should the need to flee arise."
      },
      {
        "id": "cms-fm2-10",
        "topic": "Geriatrics / Depression",
        "stem": "An 82-year-old woman comes to the physician because of difficulty sleeping at night for 6 months. She says she watches television or listens to talk radio at night because she cannot sleep. She has daytime fatigue and takes frequent naps. Her husband died 3 years ago, and she lost her pet dog of 11 years 8 months ago. She has had a 5.4-kg (12-lb) weight loss since her last examination 6 months ago. She is 173 cm (5 ft 8 in) tall and weighs 59 kg (130 lb); BMI is 20 kg/m². Her temperature is 37.5°C (99.5°F), pulse is 86/min, respirations are 10/min, and blood pressure is 150/84 mm Hg. She appears disheveled and has cracked, chapped lips. Physical examination shows no abnormalities. On mental status examination, her eye contact is poor. She answers questions with delayed, short responses and has difficulty finding the right words. She describes her activities during the past few days vaguely after being asked for specific details. When asked to draw the face of a clock and indicate 1:30 on the drawing, she requires 5 minutes to complete the clock face. She must be reminded that she was told to indicate 1:30, which she then proceeds to do correctly. She can recall two of three objects after 5 minutes.",
        "ask": "Which of the following is the most appropriate next step in management?",
        "options": [
          {
            "t": "Emphasize the importance of good sleep hygiene",
            "why": "While good sleep hygiene (Choice A) can prevent daytime fatigue and reduce the need for daytime naps, this patient also presents with weight loss, psychomotor retardation, and energy changes consistent with a major depressive episode."
          },
          {
            "t": "Recommend grief counseling",
            "why": "Recommending grief counseling (Choice B) would be appropriate for patients experiencing a grief reaction. Uncomplicated grief can"
          },
          {
            "t": "Suggest she get a new household pet",
            "why": "Suggest that she get a new household pet (Choice C) would not be helpful in this patient with major depressive disorder. A new household pet may be an overwhelming responsibility, and the physician must address her major depressive symptoms acutely."
          },
          {
            "t": "Begin donepezil therapy",
            "why": "Donepezil (Choice D) is a cholinesterase inhibitor that noncompetitively and reversibly inhibits acetylcholinesterase activity, increasing the amount of synaptic acetylcholine available for neurotransmission. It is used in the management of dementia, Alzheimer type, and may slow the rate of cognitive decline and modestly improve functionality. Although this patient presents with cognitive decline, this is associated with her mood disorder."
          },
          {
            "t": "Begin sertraline therapy",
            "why": "This elderly patient who presents with difficulty sleeping, weight loss, and behavioral and cognitive changes is likely experiencing a major depressive episode. Major depressive disorder requires the presence of at least five of nine criteria (according to the DSM-5) for at least 2 weeks without an organic cause or symptoms diagnostic of other mood or psychotic disorders."
          }
        ],
        "answer": 4,
        "explain": [
          "This elderly patient who presents with difficulty sleeping, weight loss, and behavioral and cognitive changes is likely experiencing a major depressive episode.",
          "Major depressive disorder requires the presence of at least five of nine criteria (according to the DSM-5) for at least 2 weeks without an organic cause or symptoms diagnostic of other mood or psychotic disorders.",
          "The symptoms (criteria) include sadness or anhedonia (at least one of which must be present), plus feelings of guilt, energy changes, difficulty concentrating, appetite or activity changes, psychomotor retardation, sleep disturbances, and suicidality.",
          "Treatment for major depressive disorder involves influencing the action of neurotransmitters along with therapy.",
          "Some medications used include selective serotonin reuptake inhibitors (SSRIs), such as sertraline, whereas others block both serotonin and norepinephrine reuptake (eg, serotonin-norepinephrine reuptake inhibitors and tricyclic antidepressants)."
        ],
        "takeaway": "Insomnia, weight loss and slowed thinking after losses in an older adult → treat depression (sertraline).",
        "concept": "**Educational objective.** Major depressive disorder features depressed mood, decreased energy, psychomotor retardation, anhedonia, sleep disturbances, appetite disturbances, guilt, poor concentration, and/or suicidal ideation, and can cause cognitive decline in elderly patients. Treatment for major depressive disorder involves SSRIs, such as sertraline."
      },
      {
        "id": "cms-fm2-11",
        "topic": "Adolescent psychiatry / Depression",
        "stem": "A 16-year-old girl is brought to the physician by her parents because she has become increasingly withdrawn during the past 5 months. She quit the swim team and no longer enjoys spending time with friends. Her parents report that she was previously an honor roll student, but her grades have dropped to Cs. When questioned about her behavior, she states that she is tired and her stomach hurts. She sleeps 10 to 12 hours each night and takes a nap after school most days. She has had a 5.4-kg (12-lb) weight loss during this time that she attributes to decreased appetite. She reports that she is not concerned about her weight loss and is not intentionally dieting. She often has nausea after eating. She says she is not depressed or upset about anything, but she becomes tearful when discussing her physical symptoms saying, \"Maybe I have mono or something. I am just so tired.\" She has not had fever, sore throat, cough, or diarrhea. Menses occur at regular 28-day intervals. Her last menstrual period was 1 week ago. She reports that she drank alcohol once at a party. She does not use illicit drugs. She has been sexually active with one male partner for the past 6 months, and they usually use condoms. She appears tired. She is 165 cm (5 ft 5 in) tall and weighs 55 kg (122 lb); BMI is 20 kg/m². Her temperature is 37.2°C (98.9°F), pulse is 92/min, respirations are 15/min, and blood pressure is 108/70 mm Hg. Examination shows no lymphadenopathy. Abdominal examination shows no abnormalities. Her hematocrit is 39%, and leukocyte count is 7000/mm³",
        "ask": "Which of the following is the most appropriate next step in management?",
        "options": [
          {
            "t": "Assessment for suicide risk",
            "why": "This adolescent patient who presents with sleeping dysfunction, weight loss, decreased energy, and loss of interest in activities is likely experiencing major depressive disorder. Major depressive disorder requires the presence of at least five of nine criteria (according to the DSM-5) for at least 2 weeks without an organic cause or symptoms diagnostic of other mood or psychotic disorders."
          },
          {
            "t": "Serologic testing for Epstein-Barr virus",
            "why": "Serologic testing for Epstein-Barr virus (Choice B) is not indicated. Although infectious mononucleosis can cause generalized fatigue, it usually presents with other signs and symptoms such as pharyngitis, fever, and lymphadenopathy."
          },
          {
            "t": "Thyroid function tests",
            "why": "Thyroid function tests (Choice C) would be indicated in the diagnosis of hyperthyroidism or hypothyroidism. Hypothyroidism can cause fatigue and decreased energy levels, but it would also present with other associated symptoms such as cold intolerance, menorrhagia, hair loss, weight gain, or constipation."
          },
          {
            "t": "Urine pregnancy test",
            "why": "Urine pregnancy test (Choice D) is a necessary test prior to prescribing any medications, especially if the medication has teratogenic effects. The patient's last menstrual period was 1 week ago, making it unlikely she is pregnant. The most appropriate next step in the evaluation of this patient with major depressive disorder is evaluating for suicide risk."
          },
          {
            "t": "Endoscopy",
            "why": "Endoscopy (Choice E) can be helpful in the diagnosis of weight loss and failure to thrive to assess for underlying malignant, inflammatory, or structural causes. However, this patient's weight loss is caused by decreased appetite in the setting of major depressive disorder, and endoscopy would not be appropriate."
          }
        ],
        "answer": 0,
        "explain": [
          "This adolescent patient who presents with sleeping dysfunction, weight loss, decreased energy, and loss of interest in activities is likely experiencing major depressive disorder.",
          "Major depressive disorder requires the presence of at least five of nine criteria (according to the DSM-5) for at least 2 weeks without an organic cause or symptoms diagnostic of other mood or psychotic disorders.",
          "The symptoms (criteria) include sadness or anhedonia (at least one of which must be present), plus feelings of guilt, energy changes, difficulty concentrating, appetite or activity changes, psychomotor retardation, sleep disturbances, or suicidality.",
          "All patients with major depressive disorder should be assessed for suicide risk, as depression increases the risk for suicidality.",
          "Risk factors for suicide include male sex, young adult age or elderly age, depression, alcohol or drug use, lack of support, prior suicide attempts, and an organized plan or stated future intent.",
          "Treatment for major depressive disorder involves influencing the action of neurotransmitters along with therapy.",
          "Some medications used include selective serotonin reuptake inhibitors (SSRIs) such as sertraline, whereas others block both serotonin and norepinephrine reuptake (eg, serotonin-norepinephrine reuptake inhibitors and tricyclic antidepressants).",
          "Suicide is the greatest immediate risk in depressed patients; any patient at moderate or high risk requires immediate medical and psychiatric intervention and potentially hospitalization."
        ],
        "takeaway": "Withdrawn teen with anhedonia, fatigue and weight loss → assess suicide risk first.",
        "concept": "**Educational objective.** Characteristics of major depressive disorder include sadness or anhedonia (at least one of which must be present), plus feelings of guilt, energy changes, difficulty concentrating, appetite or activity changes, psychomotor retardation, sleep disturbances, and suicidality. All patients with major depressive disorder should be assessed for suicide risk, as depression increases the risk for suicidality."
      },
      {
        "id": "cms-fm2-12",
        "topic": "Rheumatology / Polymyalgia rheumatica",
        "stem": "A 77-year-old man comes to the physician because of a 4-week history of moderately severe aching and morning stiffness in his shoulders and hips. He has difficulty getting out of bed in the morning and reaching over his head because of the pain. During this period, he has had low-grade fever and generalized fatigue. Examination shows decreased range of motion of the shoulders and hips. There is no joint or muscle tenderness. His erythrocyte sedimentation rate is 70 mm/h.",
        "ask": "Which of the following is the most appropriate next step in management?",
        "options": [
          {
            "t": "Allopurinol therapy",
            "why": "Allopurinol (Choice A) decreases the production of uric acid by inhibiting xanthine oxidase and is commonly used as preventative therapy for gout. Gout more commonly affects the first metatarsophalangeal joint, not the shoulder and hip girdles."
          },
          {
            "t": "Amitriptyline therapy",
            "why": "Amitriptyline (Choice B) is a tricyclic antidepressant that is useful for the treatment of fibromyalgia. Fibromyalgia may be distinguished from PMR by the presence of normal inflammatory markers. Generally, patients with fibromyalgia also have pain in locations distant from the proximal limb girdles."
          },
          {
            "t": "Colchicine therapy",
            "why": "Colchicine (Choice C) is used to treat inflammatory arthritis and is classically used in the treatment of gout. It inhibits microtubule formation, thereby preventing white blood cell translocation into the joint, which limits joint space inflammation and associated arthropathy."
          },
          {
            "t": "Cyclophosphamide therapy",
            "why": "Cyclophosphamide (Choice D) is an alkylating agent that is useful for the management of severe cases of a variety of rheumatic conditions, including systemic lupus erythematosus, rheumatoid arthritis, and granulomatosis with polyangiitis. It has significant adverse effects (eg, hemorrhagic cystitis and myelosuppression) and is rarely required to treat PMR. It is generally a later-line choice because of its adverse effects in many conditions."
          },
          {
            "t": "Ibuprofen therapy",
            "why": "Ibuprofen (Choice E) is a nonsteroidal anti-inflammatory drug. It is not generally effective for the treatment of PMR, though it may provide some mild symptomatic relief."
          },
          {
            "t": "Methotrexate therapy",
            "why": "Methotrexate (Choice F) is an antimetabolite that is useful for the treatment of rheumatoid arthritis. In contrast with rheumatoid arthritis, PMR typically lacks joint erosions nor does it involve the interphalangeal joints."
          },
          {
            "t": "Prednisone therapy",
            "why": "Polymyalgia rheumatica (PMR) is an inflammatory, rheumatic disorder that occurs in elderly, often female, patients and is characterized by stiffness and aching of the proximal muscles and joints of the neck, shoulders, torso, and hips, which is more prominent in the morning. Patients often also display signs and symptoms of systemic inflammation, including fever, chills, malaise, fatigue, and increased serum concentration of C-reactive protein and increased erythrocyte sedimentation rate."
          },
          {
            "t": "Plasmapheresis",
            "why": "Plasmapheresis (Choice H) is useful for the treatment of a variety of autoantibody-mediated diseases, such as myasthenia gravis, Goodpasture syndrome, and neuromyelitis optica. While its pathophysiology remains incompletely understood, PMR is not a primarily autoantibody-mediated illness, and plasmapheresis is not useful for its treatment."
          }
        ],
        "answer": 6,
        "explain": [
          "Polymyalgia rheumatica (PMR) is an inflammatory, rheumatic disorder that occurs in elderly, often female, patients and is characterized by stiffness and aching of the proximal muscles and joints of the neck, shoulders, torso, and hips, which is more prominent in the morning.",
          "Patients often also display signs and symptoms of systemic inflammation, including fever, chills, malaise, fatigue, and increased serum concentration of C-reactive protein and increased erythrocyte sedimentation rate.",
          "Patients with PMR are at an increased risk for developing giant cell arteritis, which often coexists with PMR.",
          "Patients should undergo a thorough examination to exclude the presence of giant cell arteritis and should be counseled about its symptoms, such as headache, jaw claudication, temporal tenderness, and amaurosis fugax.",
          "The initial treatment of PMR includes oral corticosteroids, such as prednisone, which is often required for a prolonged course (usually 1 or 2 years)."
        ],
        "takeaway": "Older adult with shoulder and hip stiffness and a high ESR → low-dose prednisone.",
        "concept": "**Educational objective.** Polymyalgia rheumatica is an inflammatory, rheumatic disorder that occurs in elderly, often female, patients; it is characterized by stiffness and aching of the proximal muscles and joints of the neck, shoulders, torso, and hips, as well as fever, chills, malaise, fatigue, and increased serum concentrations of C-reactive protein and erythrocyte sedimentation rate. Patients with polymyalgia rheumatica are at an increased risk for developing giant cell arteritis. Treatment typically requires a prolonged course of corticosteroids (eg, prednisone)."
      },
      {
        "id": "cms-fm2-13",
        "topic": "Ethics / Vaccine hesitancy",
        "stem": "A 56-year-old woman comes to the physician for a routine examination in October. She has type 2 diabetes mellitus well-controlled with metformin. Vital signs are within normal limits. Examination shows no abnormalities. The patient says that she does not want to get the influenza vaccine this year because she knows people who have \"come down with the flu because of the shot.\"",
        "ask": "Which of the following is the most appropriate physician response?",
        "options": [
          {
            "t": "\"As your physician, you should trust my recommendation. Please take the influenza vaccine.\"",
            "why": "Asking the patient to trust the physician's recommendation solely due to being a physician (Choice A) is paternalistic and does not build rapport with the patient. The patient should be willing to trust the physician's recommendation because they know the physician has their best interests at heart, not just because of their position."
          },
          {
            "t": "\"If you are not going to accept the vaccine, I'd like you sign a waiver of liability form.\"",
            "why": "The physician should not become defensive or bring up legal concerns (Choice B) over a patient's decision without first discussing the matter further with the patient. For example, the physician should understand how strongly the patient holds this belief and how she came to this conclusion before declaring the patient's decision final."
          },
          {
            "t": "\"Influenza can cause pneumonia and death, and type 2 diabetes mellitus puts you at risk. How will your family feel if anything happens",
            "why": "Using intimidation or guilt to coerce a patient into receiving treatment, such as asking them how their family would feel if anything were to happen if they contracted influenza (Choice C), is not appropriate. Rather, the role of the physician is to explain treatment options and their respective risks and benefits to the patient in order to help them make an informed decision."
          },
          {
            "t": "\"Patients who are incubating the influenza virus when they receive the vaccine mistakenly attribute their symptoms to the vaccine. You should get the vaccine.\"",
            "why": "The physician should respond to this patient by addressing her concern in an accurate, yet polite and nonjudgmental way followed by a concise recommendation. In this case, \"patients who are incubating the influenza virus when they receive the vaccine mistakenly attribute their symptoms to the vaccine."
          },
          {
            "t": "\"Why people still believe this myth I'll never know because scientific studies have proven that it is impossible for patients to get the flu from the vaccine.\"",
            "why": "Responding with emotion and frustration (Choice E) is not a productive method of communication between a physician and patient. The likely outcome of this approach will be that the patient leaves the office holding even more strongly onto her views and will be even less likely to receive the vaccination. Furthermore, the patient may not ask the physician questions in the future and instead turn to less reliable sources of information."
          }
        ],
        "answer": 3,
        "explain": [
          "The physician should respond to this patient by addressing her concern in an accurate, yet polite and nonjudgmental way followed by a concise recommendation.",
          "In this case, \"patients who are incubating the influenza virus when they receive the vaccine mistakenly attribute their symptoms to the vaccine.",
          "You should get the vaccine\" is the most appropriate response.",
          "When responding to patients' questions, the physician should answer accurately and without bias.",
          "The physician's response should foster an environment in which the patient feels comfortable asking future questions.",
          "In this case, the physician's response should also conclude with a clear, unambiguous recommendation for the patient."
        ],
        "takeaway": "Correct a false belief politely and with facts, then still recommend the vaccine.",
        "concept": "**Educational objective.** When confronted with a patient who holds an incorrect belief, physicians should respond accurately, yet politely, and in a nonjudgmental way. Responding with intimidation, emotion, or defensiveness will not likely induce the patient to change their opinion."
      },
      {
        "id": "cms-fm2-14",
        "topic": "Geriatrics / Falls",
        "stem": "An 82-year-old woman comes to the physician because of a 6-month history of frequent falls. Prior to each fall, she had a feeling of imbalance when walking or turning. She has never lost consciousness during these episodes. She has a 5-year history of stable coronary artery disease and a 10-year history of osteoarthritis of the knees. Current medications include 81-mg aspirin and lovastatin. She resides in an assisted living facility and has a bathroom with fixtures for elderly residents. Her pulse is 80/min, respirations are 14/min, and blood pressure is 140/85 mm Hg with no orthostatic changes. On examination, she has difficulty rising from her chair. Her gait while using her cane is slow with instability on turns. Muscle strength is 4/5 in the lower extremities.",
        "ask": "Which of the following is the most appropriate next step in management?",
        "options": [
          {
            "t": "Prescription for a powered wheelchair",
            "why": "Prescription for a powered wheelchair (Choice A) is not necessary at this time. The patient has no indication for a wheelchair and sitting in a wheelchair rather than walking will cause even more rapid muscle atrophy."
          },
          {
            "t": "24-Hour ambulatory ECG monitoring",
            "why": "24-Hour ambulatory ECG monitoring (Choice B) and duplex ultrasonography of the carotid arteries (Choice C) may be indicated as part of a cardiac or neurologic evaluation, respectively, if the patient fell because of a loss of consciousness or transient ischemic attack. However, the events surrounding this patient's falls indicate they are more likely caused by muscle deconditioning and impaired balance."
          },
          {
            "t": "Duplex ultrasonography of the carotid arteries",
            "why": "24-Hour ambulatory ECG monitoring (Choice B) and duplex ultrasonography of the carotid arteries (Choice C) may be indicated as part of a cardiac or neurologic evaluation, respectively, if the patient fell because of a loss of consciousness or transient ischemic attack. However, the events surrounding this patient's falls indicate they are more likely caused by muscle deconditioning and impaired balance."
          },
          {
            "t": "Physical therapy",
            "why": "This patient is demonstrating physical changes of normal aging, including decreased muscle strength and balance, which are leading to her frequent falls. The most appropriate remedy for this declining function is physical therapy, which will strengthen the patient and improve her coordination and balance."
          },
          {
            "t": "Meclizine therapy",
            "why": "Meclizine therapy (Choice E) is used in the treatment of vertigo. While episodes of vertigo can cause patients to fall, these are accompanied by feelings of dizziness or room spinning, which this patient does not endorse."
          }
        ],
        "answer": 3,
        "explain": [
          "This patient is demonstrating physical changes of normal aging, including decreased muscle strength and balance, which are leading to her frequent falls.",
          "The most appropriate remedy for this declining function is physical therapy, which will strengthen the patient and improve her coordination and balance.",
          "Other risk factors for mechanical falls that should be evaluated in elderly patients include declining vision, cognitive impairment, medication adverse effects, arthritis, and orthostatic hypotension, though none appear to be present in this case.",
          "When evaluating a patient after a fall, it is important to understand the events leading up to the fall, including the patient's activities at the time, whether prodromal symptoms such as dizziness were present, and whether the patient lost consciousness.",
          "If the patient lost consciousness, then underlying cardiac disease, orthostatic hypotension, and neurologic disease should be investigated.",
          "The physician can also use objective measurements to complete a global assessment of the patient's risk, including a test in which the patient is timed when asked to rise from a standard armchair, walk across the room, turn around, and sit back down.",
          "The patient's performance and time to complete the task can help the physician risk stratify patients for their likelihood of falls."
        ],
        "takeaway": "Falls from weakness and poor balance without syncope → physical therapy.",
        "concept": "**Educational objective.** Features of normal aging, including decreased muscle strength and balance, put elderly patients at risk for mechanical falls. Loss of consciousness at the time of a fall should prompt cardiac and neurologic evaluation. Physical therapy can be used to improve balance and strengthen muscles in elderly patients to decrease fall risk."
      },
      {
        "id": "cms-fm2-15",
        "topic": "Psychiatry / Panic disorder",
        "stem": "A 32-year-old woman is brought to the emergency department by her husband because of the onset of shortness of breath, profuse sweating, and chest discomfort while at a concert 30 minutes ago. She had a similar episode 1 month ago while at her daughter's school play. She has felt anxious since that time and is concerned that she is going crazy. She has monitored her pulse during the past month, and it has ranged between 70-80/min. Examination shows a pulse of 110/min and blood pressure of 140/76 mm Hg. An opening systolic click is heard over the left fourth intercostal space.",
        "ask": "Which of the following is the most likely cause of her symptoms?",
        "options": [
          {
            "t": "Generalized anxiety disorder",
            "why": "Generalized anxiety disorder (Choice A) features excessive and persistent worrying that may be associated with sympathetic hyperactivity. Panic attacks may occur in generalized anxiety disorder, though anxiety symptoms are typically more constant and persistent compared to the episodic course of panic disorder."
          },
          {
            "t": "Hyperthyroidism",
            "why": "Hyperthyroidism (Choice B) can present with anxiety but is also associated with other characteristic symptoms and signs including but not limited to heat intolerance, palpitations, weight loss, hair loss, sweating, diarrhea, amenorrhea or oligomenorrhea, and tachycardia. On physical examination, there is often a discrete, single, palpable thyroid nodule, multiple nodules, or diffuse enlargement of the gland depending on the cause."
          },
          {
            "t": "Mitral valve prolapse",
            "why": "Mitral valve prolapse (Choice C) frequently results in mitral regurgitation, which presents with a holosystolic murmur best heard in the left fourth or fifth intercostal space along the midclavicular line and radiates to the left axilla. It can present with shortness of breath caused by pulmonary edema but would not be episodic as in this patient. The patient is more likely experiencing panic attacks as part of panic disorder. There are theorized associations between mitral valve prolapse and panic disorder; however, this patient's symptoms are better attributed to panic disorder than a structural heart disease."
          },
          {
            "t": "Panic disorder",
            "why": "Panic disorder features panic attacks that occur unexpectedly and are associated with changes in behavior to avoid panic attack triggers. This patient is likely experiencing recurrent panic attacks consistent with panic disorder."
          },
          {
            "t": "Paroxysmal atrial tachycardia",
            "why": "Paroxysmal atrial tachycardia (Choice E) can manifest with acute symptoms of lightheadedness, pallor, diaphoresis, and syncope, but would more likely be accompanied by palpitations. Paroxysmal atrial tachycardia may be caused by structural defects in the His- Purkinje system, such as in Wolff-Parkinson-White syndrome, or may be provoked by alcohol, nicotine, caffeine, or psychological stress."
          }
        ],
        "answer": 3,
        "explain": [
          "Panic disorder features panic attacks that occur unexpectedly and are associated with changes in behavior to avoid panic attack triggers.",
          "This patient is likely experiencing recurrent panic attacks consistent with panic disorder.",
          "Panic attacks feature acute fear or anxiety that peaks within minutes and is associated with four additional physical symptoms or mental states.",
          "These additional symptoms may include heart palpitations or tachycardia, shortness of breath, chest pain, dizziness, the sensation of choking, gastrointestinal distress, paresthesias, sweating, chills, trembling, derealization, the fear of dying, and/or the fear of losing control.",
          "Panic disorder is a relatively common psychiatric disorder characterized by recurrent panic attacks that are unexpected and associated with worry about future panic attacks or avoidance of panic attack triggers.",
          "Treatment typically includes psychotherapy, long-term selective serotonin reuptake inhibitors, and short-term benzodiazepines."
        ],
        "takeaway": "Recurrent sudden attacks of chest discomfort, sweating and fear of going crazy → panic disorder.",
        "concept": "**Educational objective.** Panic attacks feature acute fear or anxiety that peaks within minutes and is associated with symptoms of sympathetic hyperactivity such as tachycardia, heart palpitations, sweating, and trembling, along with shortness of breath, chest pain, dizziness, gastrointestinal distress, and paresthesias. Panic disorder is characterized by recurrent panic attacks that are unexpected and associated with worry about future panic attacks or avoidance of panic attack triggers."
      },
      {
        "id": "cms-fm2-16",
        "topic": "Prevention / Stroke risk factors",
        "stem": "A 42-year-old man comes to the physician for a routine follow-up examination. He feels well. He has a 2-year history of mild hypertension treated with sodium restriction and a reduced-calorie diet. He has had a 2-kg (4.4-lb) weight loss as a result of the diet. His father sustained a cerebral infarction at the age of 55 years, and the patient is concerned about his own risk for cerebral infarction. He does not smoke cigarettes and drinks two glasses of wine each night with dinner. He is an accountant and does not exercise regularly. He is 178 cm (5 ft 10 in) tall and weighs 123 kg (272 lb); BMI is 39 kg/m². His blood pressure is 160/98 mm Hg. Examination shows no other abnormalities. Serum lipid studies show a total cholesterol concentration of 228 mg/dL, an HDL-cholesterol concentration of 45 mg/dL, and an LDL-cholesterol concentration of 148 mg/dL.",
        "ask": "Which of the following is the strongest predisposing factor for cerebral infarction in this patient?",
        "options": [
          {
            "t": "Alcohol consumption",
            "why": "Alcohol consumption (Choice A) can act as a risk factor for stroke when consumed in large amounts. However, small amounts of alcohol are associated with a decreased risk for stroke."
          },
          {
            "t": "Family history",
            "why": "Family history, hypercholesterolemia, and sedentary lifestyle (Choices B, C, and F) are associated with an increased risk for stroke. However, hypertension is a stronger predisposing risk factor."
          },
          {
            "t": "Hypercholesterolemia",
            "why": "Family history, hypercholesterolemia, and sedentary lifestyle (Choices B, C, and F) are associated with an increased risk for stroke. However, hypertension is a stronger predisposing risk factor."
          },
          {
            "t": "Hypertension",
            "why": "A cerebral infarction occurs because of ischemic or hemorrhagic loss of blood supply to the brain. The majority (approximately 80%) are ischemic events caused by thromboembolic disease."
          },
          {
            "t": "Obesity",
            "why": "Obesity (Choice E) alone is not necessarily an independent risk factor for the development of stroke. However, it is often associated with hypertension, dyslipidemia, lack of physical activity, and diabetes mellitus, all of which are risk factors for cerebral infarction."
          },
          {
            "t": "Sedentary lifestyle",
            "why": "Family history, hypercholesterolemia, and sedentary lifestyle (Choices B, C, and F) are associated with an increased risk for stroke. However, hypertension is a stronger predisposing risk factor."
          }
        ],
        "answer": 3,
        "explain": [
          "A cerebral infarction occurs because of ischemic or hemorrhagic loss of blood supply to the brain.",
          "The majority (approximately 80%) are ischemic events caused by thromboembolic disease.",
          "A cerebral infarction classically presents with focal neurologic deficits depending on the area of the brain affected, such as aphasia, facial droop, and hemiparesis.",
          "Unmodifiable risk factors for stroke include advanced age, African American race, biologic sex, and family history.",
          "However, there are numerous modifiable risk factors, such as hypertension, lack of physical activity, hyperlipidemia, smoking, and diabetes mellitus.",
          "Of these, hypertension is the single most important risk factor for cerebral infarction."
        ],
        "takeaway": "Hypertension is the strongest modifiable risk factor for stroke.",
        "concept": "**Educational objective.** Of these, hypertension is the single most important risk factor for cerebral infarction."
      },
      {
        "id": "cms-fm2-17",
        "topic": "Neurology / Carpal tunnel syndrome",
        "stem": "A 47-year-old woman comes to the physician because of a 6-month history of mild hand pain that occurs primarily over the palmar surfaces. The pain is associated with numbness and tingling, especially over her thumbs and middle and index fingers. Her symptoms are exacerbated by prolonged typing at work and sometimes awaken her from sleep. She has not had any difficulty writing by longhand or grasping small objects. She has type 2 diabetes mellitus well controlled with diet. She takes no medications. Vital signs are within normal limits. Tapping the palmar aspect of the wrist produces pain and tingling in both hands. The remainder of the examination shows no abnormalities.",
        "ask": "Which of the following is the most appropriate next step in management?",
        "options": [
          {
            "t": "Use of wrist splints",
            "why": "Carpal tunnel syndrome results from compression of the median nerve within the carpal tunnel and presents with signs and symptoms including pain, weakness, paresthesia of the first three digits, and positive provocative test maneuvers such as the Tinel! or Phalen tests. Patients with mild symptoms can be treated conservatively with wrist splinting."
          },
          {
            "t": "Oral nonsteroidal anti-inflammatory drug therapy",
            "why": "Oral nonsteroidal anti-inflammatory drug therapy (Choice B) has not been shown to be effective for the treatment of carpal tunnel syndrome."
          },
          {
            "t": "Corticosteroid injections",
            "why": "Corticosteroid injections (Choice C) are a reasonable option for the treatment of mild carpal tunnel syndrome but are invasive and associated with greater risks when compared to wrist splinting. For patients with persistent symptoms, corticosteroid injections may be an appropriate interval therapeutic option prior to surgery."
          },
          {
            "t": "Endoscopic decompression of the median nerve",
            "why": "Endoscopic decompression of the median nerve (Choice D) or open decompression of the median nerve (Choice E) may be indicated for patients with persistent or severe symptoms, or weakness in the distribution of the median nerve. Both endoscopic and open techniques are similarly effective for the treatment of carpal tunnel syndrome and have similar rates of complications. They are not yet appropriate in this patient with mild symptoms prior to a trial of less invasive therapy."
          },
          {
            "t": "Open decompression of the median nerve",
            "why": "Endoscopic decompression of the median nerve (Choice D) or open decompression of the median nerve (Choice E) may be indicated for patients with persistent or severe symptoms, or weakness in the distribution of the median nerve. Both endoscopic and open techniques are similarly effective for the treatment of carpal tunnel syndrome and have similar rates of complications. They are not yet appropriate in this patient with mild symptoms prior to a trial of less invasive therapy."
          }
        ],
        "answer": 0,
        "explain": [
          "Carpal tunnel syndrome results from compression of the median nerve within the carpal tunnel and presents with signs and symptoms including pain, weakness, paresthesia of the first three digits, and positive provocative test maneuvers such as the Tinel! or Phalen tests.",
          "Patients with mild symptoms can be treated conservatively with wrist splinting.",
          "Wrist splints are typically worn at night but may also be used during the day.",
          "Splinting reduces the range of motion of the wrist and limits activities that increase pressure within the carpal tunnel.",
          "Patients who have persistent or severe symptoms or muscular weakness may require surgical decompression."
        ],
        "takeaway": "Mild carpal tunnel syndrome → start with wrist splints.",
        "concept": "**Educational objective.** Carpal tunnel syndrome results from compression of the median nerve within the carpal tunnel and presents with signs and symptoms including pain, weakness, paresthesia of the first three digits, and positive provocative test maneuvers such as the Tinel or Phalen tests. The initial management for patients with mild symptoms includes wrist splinting."
      },
      {
        "id": "cms-fm2-18",
        "topic": "Rheumatology / Fibromyalgia",
        "stem": "A 52-year-old woman comes to the physician because of a 14-month history of generalized muscle pain and difficulty sleeping. The pain is most severe during periods of stress but is always present to some degree. She feels exhausted after awakening in the morning despite 8 to 9 hours of sleep nightly. Vital signs are within normal limits. Examination shows no abnormalities except for 12 areas of muscle point tenderness.",
        "ask": "In addition to recommending an aerobic exercise program, which of the following is the most appropriate treatment for this patient?",
        "options": [
          {
            "t": "Amantadine therapy",
            "why": "Amantadine therapy (Choice A) can be used in the treatment of Parkinson disease, although it is often occasionally used to treat fatigue associated with multiple sclerosis. It is not used in the treatment of fibromyalgia."
          },
          {
            "t": "Antidepressant therapy",
            "why": "Fibromyalgia is a common cause of fatigue and generalized muscle pain. It is believed to be caused by central sensitization of the pain response, although some providers consider it a psychosomatic illness."
          },
          {
            "t": "Benzodiazepine therapy",
            "why": "Benzodiazepine therapy (Choice C) is used in the treatment of anxiety disorder and seizure disorder. While fibromyalgia is commonly associated with anxiety, benzodiazepines are not recommended in the treatment of fibromyalgia."
          },
          {
            "t": "Glucocorticoid therapy",
            "why": "Glucocorticoid therapy (Choice D) can be used in a variety of inflammatory, autoimmune, and allergic conditions. However, fibromyalgia is not associated with inflammation on physical examination, and thus, glucocorticoids play no role in its treatment. It may be confused with polymyalgia rheumatica, for which steroids may be an appropriate choice."
          },
          {
            "t": "Opiate analgesic therapy",
            "why": "Opiate analgesic therapy (Choice E) is used in the acute treatment of severe pain and the long-term treatment of chronic pain, such as cancer-related pain. It would be inappropriate to start this patient on opiates, which carry a high risk for the development of substance use disorder, prior to trying alternative therapies such as exercise and antidepressant therapy."
          },
          {
            "t": "Psychostimulant therapy",
            "why": "Psychostimulant therapy (Choice F) can be used in the treatment of attention-deficit/hyperactivity disorder and narcolepsy to improve symptoms. However, it plays no role in the treatment of fibromyalgia."
          }
        ],
        "answer": 1,
        "explain": [
          "Fibromyalgia is a common cause of fatigue and generalized muscle pain.",
          "It is believed to be caused by central sensitization of the pain response, although some providers consider it a psychosomatic illness.",
          "It commonly presents in women between the ages of 20 and 55 years with at least 3 months of fatigue, headache, musculoskeletal pain, and sleep and cognitive disturbances.",
          "Concurrent depression and anxiety are common, and symptoms are often worsened during times of stress.",
          "Physical examination will disclose muscle point tenderness and occasionally minor neuropathies.",
          "Previous diagnostic criteria required the identification of at least 11 of 18 predefined tender points, although this criterion is no longer used clinically.",
          "Results of laboratory studies, including C-reactive protein and erythrocyte sedimentation rate, are unremarkable in fibromyalgia.",
          "Initial treatment for fibromyalgia includes patient education, an aerobic exercise regimen, and antidepressants (eg, tricyclic antidepressants or selective serotonin reuptake inhibitors)."
        ],
        "takeaway": "Widespread pain, unrefreshing sleep and tender points → aerobic exercise plus an antidepressant.",
        "concept": "**Educational objective.** Fibromyalgia is a chronic syndrome of fatigue, headache, musculoskeletal pain, and sleep and cognitive disturbances that most frequently occurs in women between the ages of 20 and 55 years. Physical examination will disclose multiple points of tenderness, and treatment includes patient education, aerobic exercise, and antidepressants (eg, tricyclic antidepressants or selective serotonin reuptake inhibitors)."
      },
      {
        "id": "cms-fm2-19",
        "topic": "Dermatology / Eczema herpeticum",
        "stem": "An 18-year-old woman comes to the physician because of a pruritic facial rash for 2 days. The rash began around the lips and then spread to the cheeks. She is sexually active and uses an oral contraceptive. She has a history of asthma treated with a β-adrenergic agonist inhaler. There is a family history of extrinsic asthma. She has had a chronic rash on her extremities for 13 years; a photograph is shown. The uninvolved skin is chronically dry and scaling. Examination shows a vesicular facial rash and eczematous lichenified plaques on the cheeks, neck, and flexor surfaces of the extremities.",
        "ask": "Which of the following is the most likely diagnosis?",
        "image": {
          "src": "/cms/fm2/q19.webp",
          "alt": "Both arms with ill-defined red, scaly, lichenified eczematous patches in the flexural creases"
        },
        "options": [
          {
            "t": "Atopic dermatitis with eczema herpeticum",
            "why": "This patient's history and physical examination findings are most consistent with atopic dermatitis with eczema herpeticum. A background of atopic dermatitis is suggested by the patient's chronic and pruritic rash on the extremities, personal and family history of asthma, and the eczematous plaques seen in the photograph."
          },
          {
            "t": "Chronic contact dermatitis with superinfection",
            "why": "Chronic contact dermatitis with superinfection (Choice B) is less likely than HSV superinfection of atopic dermatitis. Patients with atopic dermatitis have a systemically diminished innate immunity and compromised skin barrier, which makes them particularly susceptible to secondary skin infections, whether bacterial or viral. In contrast, contact dermatitis is localized and is not accompanied by changes to the innate immune system; thus, patients are less likely to become secondarily infected."
          },
          {
            "t": "Dermatitis herpetiformis",
            "why": "Dermatitis herpetiformis (Choice C) is a vesiculobullous disorder characterized by small, tense vesicles located on extensor sites (eg, elbows, knees, and buttocks), which are extremely pruritic. Vesicles on the face are not typically seen. Dermatitis herpetiformis has a strong association with celiac disease, and the primary treatment is the avoidance of gluten."
          },
          {
            "t": "Erythema multiforme with bullous formation",
            "why": "Erythema multiforme with bullous formation (Choice D) is characterized by targetoid lesions classically on the palms, soles, and oral mucosa. These findings are not seen in this patient's physical examination."
          },
          {
            "t": "Psoriasis with vesicular exacerbation",
            "why": "Psoriasis with vesicular exacerbation (Choice E) is not a presentation of psoriasis. Pustules, but not vesicles, may be present in psoriasis. Psoriasis is characterized by overactivity of the innate and adaptive immune systems. Secondary infection is uncommon."
          }
        ],
        "answer": 0,
        "explain": [
          "This patient's history and physical examination findings are most consistent with atopic dermatitis with eczema herpeticum.",
          "A background of atopic dermatitis is suggested by the patient's chronic and pruritic rash on the extremities, personal and family history of asthma, and the eczematous plaques seen in the photograph.",
          "Patients with atopic dermatitis have a dysfunctional skin barrier, even in uninvolved areas of skin, along with changes to the innate immune system that increase their risk for secondary bacterial and viral infections.",
          "A high suspicion of herpes simplex virus (HSV) secondary infection, or eczema herpeticum, should be maintained in a patient with atopic dermatitis who develops a sudden onset of vesicles.",
          "The infection may be preceded by other signs of herpetic infections such as oral herpes labialis, herpetic whitlow, or genital herpes.",
          "Treatment in severe cases or in young children requires hospitalization and administration of intravenous acyclovir.",
          "Less severe cases, including this one, can be managed on an outpatient basis with oral acyclovir.",
          "Management of the underlying atopic dermatitis should also be optimized."
        ],
        "takeaway": "Sudden vesicles on top of atopic dermatitis → eczema herpeticum; give systemic antivirals.",
        "concept": "**Educational objective.** Patients with atopic dermatitis demonstrate an impaired skin barrier and changes to the innate immune system that increases their risk for secondary bacterial and viral infections. Eczema herpeticum is characterized by the sudden onset of vesicles or punched out erosions in a patient with atopic dermatitis and requires systemic antiviral therapy."
      },
      {
        "id": "cms-fm2-20",
        "topic": "Pediatrics / Croup",
        "stem": "A previously healthy 2-year-old boy is brought to the physician by his mother because of hoarse cough and difficulty breathing that began yesterday evening and became progressively worse during the night. All appropriate immunizations are up-to-date. He appears tired but responds normally to stimuli. His temperature is 38°C (100.4 °F), pulse is 164/min, respirations are 40/min, and blood pressure is 102/68 mm Hg. Pulse oximetry on room air shows an oxygen saturation of 86%. Examination shows labored respirations and inspiratory strider that can be heard without a stethoscope.",
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Bacterial tracheitis",
            "why": "Bacterial tracheitis (Choice A) is an infection of the trachea that presents with cough, respiratory distress, and strider. However, odynophagia or dysphagia is also commonly present, and it is overall less common than croup. Children often appear acutely ill with high fevers and tachycardia. While moderately tachycardic for his age, this patient only has a low-grade fever."
          },
          {
            "t": "Bronchiolitis",
            "why": "Bronchiolitis (Choice B) is caused by inflammation of the bronchioles and can cause respiratory distress, fever, and cough. Apnea and respiratory failure are not uncommon, and wheezing is present on physical examination. This patient has strider rather than wheezing, making croup a more likely diagnosis."
          },
          {
            "t": "Epiglottitis",
            "why": "Epiglottitis (Choice C) has historically been caused by Haemophilus influenzae type B prior to widespread vaccination and presents in children with fever, anxiety, sore throat, respiratory distress, dysphagia, muffled voice, and an inability to manage oral secretions. This patient has received all his immunizations and is not experiencing dysphagia or drooling, making croup a more likely diagnosis."
          },
          {
            "t": "Laryngotracheobronchitis (croup)",
            "why": "Laryngotracheobronchitis (croup) is an infection that presents most commonly in children with fever, rhinorrhea, a barking cough, and inspiratory strider. Strider refers to a high-pitched sound caused by turbulent airflow through obstructed or narrowed upper airway structures, such as the pharynx, larynx, or trachea."
          },
          {
            "t": "Retropharyngeal abscess",
            "why": "Retropharyngeal abscess (Choice E) presents with fever, sore throat, muffled voice, neck pain or stiffness, lymphadenopathy, and dysphagia. This patient has inspiratory strider, which is more common with croup."
          }
        ],
        "answer": 3,
        "explain": [
          "Laryngotracheobronchitis (croup) is an infection that presents most commonly in children with fever, rhinorrhea, a barking cough, and inspiratory strider.",
          "Strider refers to a high-pitched sound caused by turbulent airflow through obstructed or narrowed upper airway structures, such as the pharynx, larynx, or trachea.",
          "Croup is typically mild and self-limited, but severe inflammation of the upper airway can result in life-threatening airway obstruction.",
          "It can be caused by viral or bacterial infections, most commonly the parainfluenza virus.",
          "Physical examination may demonstrate signs of respiratory distress, such as substernal or subcostal retractions.",
          "Results of laboratory studies commonly show leukocytosis, and plain x-rays may show subglottic narrowing of the airway (steeple sign).",
          "Treatment includes supplemental oxygen, nebulized racemic epinephrine, and systemic corticosteroids, especially when airway obstruction is severe.",
          "When airway obstruction is persistent and progressive or if the patient develops signs of respiratory failure and cyanosis, endotracheal intubation and mechanical ventilation may be required.",
          "Care should be taken to keep children calm in such a situation, as laryngospasm may be an inciting event to airway obstruction."
        ],
        "takeaway": "Toddler with barking cough, inspiratory stridor and low fever → croup.",
        "concept": "**Educational objective.** Laryngotracheobronchitis (croup) presents in children with fever, rhinorrhea, a barking cough, and inspiratory strider. It is typically self-limited but can potentially cause severe airway obstruction. Treatment includes supplemental oxygen, nebulized epinephrine, and systemic corticosteroids. Severe cases may require endotracheal intubation and mechanical ventilation."
      },
      {
        "id": "cms-fm2-21",
        "topic": "Psychiatry / Depression treatment",
        "stem": "A 27-year-old man comes to the physician because of sadness, loss of appetite, and difficulty falling asleep since he and his wife separated 5 weeks ago. His energy level has decreased, and he no longer enjoys spending time with friends. He does not believe that his wife and he will be able to work through their conflicts but wishes they could. He has no history of serious illness. His sister has major depressive disorder well controlled with sertraline. The patient drinks one to two glasses of wine nightly. He does not use illicit drugs. He is 178 cm (5 ft 10 in) tall and weighs 104 kg (230 lb); BMI is 33 kg/m². Physical examination shows no abnormalities. On mental status examination, his mood is sad, and he is tearful. His thought process is logical. There is no evidence of suicidal ideation or hallucinations.",
        "ask": "Which of the following is the most appropriate treatment?",
        "options": [
          {
            "t": "Cognitive behavioral therapy",
            "why": "Major depressive disorder requires the presence of at least five of nine criteria (according to the DSM-5) for at least 2 weeks without an organic cause or symptoms diagnostic of other mood or psychotic disorders. The symptoms (criteria) include sadness or anhedonia (at least one of which must be present), plus feelings of guilt, energy changes, difficulty concentrating, appetite or activity changes, psychomotor retardation, sleep disturbances, and suicidality."
          },
          {
            "t": "Hypnotherapy",
            "why": "Other methods of psychotherapy such as hypnotherapy (Choice B), psychoanalysis (Choice C), relaxation therapy (Choice D), and systematic desensitization (Choice E) have not been shown to be as effective as cognitive behavioral therapy in the management of major depressive disorder. Systematic desensitization can be used to help patients with specific phobias, who have severe, persistent fear caused by a specific object or situation."
          },
          {
            "t": "Psychoanalysis",
            "why": "Other methods of psychotherapy such as hypnotherapy (Choice B), psychoanalysis (Choice C), relaxation therapy (Choice D), and systematic desensitization (Choice E) have not been shown to be as effective as cognitive behavioral therapy in the management of major depressive disorder. Systematic desensitization can be used to help patients with specific phobias, who have severe, persistent fear caused by a specific object or situation."
          },
          {
            "t": "Relaxation therapy",
            "why": "Other methods of psychotherapy such as hypnotherapy (Choice B), psychoanalysis (Choice C), relaxation therapy (Choice D), and systematic desensitization (Choice E) have not been shown to be as effective as cognitive behavioral therapy in the management of major depressive disorder. Systematic desensitization can be used to help patients with specific phobias, who have severe, persistent fear caused by a specific object or situation."
          },
          {
            "t": "Systematic desensitization",
            "why": "Other methods of psychotherapy such as hypnotherapy (Choice B), psychoanalysis (Choice C), relaxation therapy (Choice D), and systematic desensitization (Choice E) have not been shown to be as effective as cognitive behavioral therapy in the management of major depressive disorder. Systematic desensitization can be used to help patients with specific phobias, who have severe, persistent fear caused by a specific object or situation."
          }
        ],
        "answer": 0,
        "explain": [
          "Major depressive disorder requires the presence of at least five of nine criteria (according to the DSM-5) for at least 2 weeks without an organic cause or symptoms diagnostic of other mood or psychotic disorders.",
          "The symptoms (criteria) include sadness or anhedonia (at least one of which must be present), plus feelings of guilt, energy changes, difficulty concentrating, appetite or activity changes, psychomotor retardation, sleep disturbances, and suicidality.",
          "Cognitive behavioral therapy is a form of psychosocial therapy that can be employed in the management of major depressive disorder and focuses on challenging harmful thoughts, beliefs, attitudes, and behaviors and developing coping strategies.",
          "In addition to therapy, many patients will also require initiation of an antidepressant, such as a selective serotonin reuptake inhibitor (SSRI).",
          "All patients demonstrating signs of depression should be evaluated for suicide risk."
        ],
        "takeaway": "Depressive symptoms without suicidality → cognitive behavioral therapy.",
        "concept": "**Educational objective.** Cognitive behavioral therapy is a form of psychosocial therapy that can be employed in the management of major depressive disorder. It focuses on challenging harmful thoughts, beliefs, attitudes, and behaviors and developing coping strategies."
      },
      {
        "id": "cms-fm2-22",
        "topic": "Nephrology / Hypertension with proteinuria",
        "stem": "An asymptomatic 42-year-old man with polycystic kidney disease comes for a routine follow-up examination. He has hypertension treated with hydrochlorothiazide. His blood pressure has been 156/94 mm Hg on two previous visits. His temperature is 37°C (98.6°F), pulse is 80/min, and blood pressure is 160/96 mm Hg. The lungs are clear to auscultation. Cardiac examination shows a normal S1 and S2 with no murmurs, rubs, or gallops. His serum creatinine concentration is 1 mg/dL. Urinalysis shows 2+ protein and 5-10 RBC/hpf.",
        "ask": "Which of the following is the most appropriate next step in management?",
        "options": [
          {
            "t": "Echocardiography",
            "why": "Echocardiography (Choice A) is unlikely to provide further diagnostic or therapeutic information at this time. The patient has a reassuring cardiac examination and no symptoms concerning for congestive heart failure. Optimal control of blood pressure is recommended to reduce the risk for developing cardiovascular disease."
          },
          {
            "t": "Intravenous pyelography",
            "why": "Intravenous pyelography (Choice B) is not indicated at this time for this patient with a known underlying kidney disorder and suboptimally controlled hypertension. Intravenous pyelography can be used to evaluate the course of the ureters, diagnose anatomical variants, and assess for structural abnormalities of the renal collecting system."
          },
          {
            "t": "Lisinopril therapy",
            "why": "The most appropriate next step in management is to add lisinopril therapy. The patient has suboptimally controlled hypertension and is at risk for cardiovascular disease, cerebral infarctions, and chronic kidney disease."
          },
          {
            "t": "Trimethoprim-sulfamethoxazole therapy",
            "why": "Trimethoprim-sulfamethoxazole therapy (Choice D) is not needed at this time in this patient who does not display signs or symptoms of infection."
          },
          {
            "t": "Cerebral arteriography",
            "why": "Cerebral arteriography (Choice E) should be considered in patients with known polycystic kidney disease to screen for the presence of cerebral aneurysms. Adequate control of hypertension is important in slowing the progression of the patient's underlying renal disease and reducing the risk for a ruptured cerebral aneurysm, which should be addressed first."
          }
        ],
        "answer": 2,
        "explain": [
          "The most appropriate next step in management is to add lisinopril therapy.",
          "The patient has suboptimally controlled hypertension and is at risk for cardiovascular disease, cerebral infarctions, and chronic kidney disease.",
          "In patients with underlying chronic kidney disease (eg, polycystic kidney disease), predictors of disease progression include increased blood pressure and proteinuria.",
          "Renin-angiotensin-aldosterone system inhibitors, such as lisinopril and other ACE inhibitors, are effective first-line agents for the control of blood pressure.",
          "Also, they are more effective than other antihypertensive agents in decreasing the degree of proteinuria and risk for chronic kidney disease progression."
        ],
        "takeaway": "Hypertension with proteinuria → ACE inhibitor such as lisinopril to protect the kidneys.",
        "concept": "**Educational objective.** Uncontrolled hypertension is a risk factor for cardiovascular disease, cerebral infarction, and chronic kidney disease. Antihypertensive agents that inhibit the renin-angiotensin-aldosterone system (eg, lisinopril) are recommended for patients with diabetes mellitus or proteinuria to slow the progression of chronic kidney disease."
      },
      {
        "id": "cms-fm2-23",
        "topic": "Prevention / Hypercholesterolemia",
        "stem": "A 57-year-old woman comes to the physician for a routine health maintenance examination. She has no history of serious illness and takes no medications. She smoked one pack of cigarettes daily for 20 years but stopped 10 years ago. She drinks one glass of wine daily. She does not exercise. She is employed as an office assistant. She is 168 cm (5 ft 6 in) tall and weighs 65 kg (143 lb); BMI is 23 kg/m². Her pulse is 80/min, respirations are 14/min, and blood pressure is 140/90 mm Hg. The lungs are clear to auscultation. Cardiovascular examination shows no abnormalities. Serum lipid studies show:",
        "labs": [
          [
            "Cholesterol, total",
            "250 mg/dL",
            0
          ],
          [
            "HDL-cholesterol",
            "35 mg/dL",
            0
          ],
          [
            "LDL-cholesterol",
            "179 mg/dL",
            0
          ],
          [
            "Triglycerides",
            "180 mg/dL",
            0
          ]
        ],
        "ask": "Which of the following is the most appropriate next step in management?",
        "options": [
          {
            "t": "Exercise program",
            "why": "The patient's laboratory studies show an increased serum total cholesterol concentration. Risk factors for hypercholesterolemia include family history, physical inactivity, obesity, diabetes mellitus, chronic kidney disease, nephrotic syndrome, thyroid dysfunction, and tobacco use."
          },
          {
            "t": "Weight loss program",
            "why": "Weight loss program (Choice B) will likely have less benefit than an exercise program as this patient is not overweight. Monitoring of weight should be included in her hypercholesterolemia management plan."
          },
          {
            "t": "Glucose tolerance test",
            "why": "Glucose tolerance test (Choice C) or another screening study (eg, hemoglobin A 1c, random glucose concentration on two occasions) should be considered to evaluate for diabetes mellitus as a secondary cause of hypercholesterolemia. This patient does not have significant risk factors for diabetes mellitus and would likely benefit most from an exercise program at this time."
          },
          {
            "t": "24-Hour urine collection for measurement of microalbumin",
            "why": "24-Hour urine collection for measurement of microalbumin (Choice D) is not likely to yield pertinent diagnostic information in the absence of chronic kidney disease or diabetes mellitus."
          },
          {
            "t": "Serum lipid studies in 1 year",
            "why": "Serum lipid studies in 1 year (Choice E) may be used to assess the patient's response to management, but an exercise program, weight monitoring, and dietary modifications should be implemented at this visit."
          },
          {
            "t": "Atenolol therapy",
            "why": "Atenolol therapy (Choice F), while associated with lipid profile changes when taken for other indications, would not be the appropriate next step in management for this patient."
          }
        ],
        "answer": 0,
        "explain": [
          "The patient's laboratory studies show an increased serum total cholesterol concentration.",
          "Risk factors for hypercholesterolemia include family history, physical inactivity, obesity, diabetes mellitus, chronic kidney disease, nephrotic syndrome, thyroid dysfunction, and tobacco use.",
          "Hypercholesterolemia is associated with hypertension, cardiovascular disease, and increased complications of diabetes mellitus.",
          "Patients are typically asymptomatic, and the diagnosis is made by a routine screening panel.",
          "In addition to evaluating for secondary causes of hypercholesterolemia (eg, checking thyroid function studies, hemoglobin A 10 a chemistry panel, and urinalysis to assess kidney function), the patient should be counseled on dietary modifications, weight loss, and increased physical activity.",
          "Of these interventions, an exercise program is likely to have the greatest benefit in this patient with a normal BMI.",
          "The patient's 10-year and lifetime cardiovascular risk scores should be determined using a validated tool, and lipid-lowering pharmacotherapy should be considered, especially if the patient develops clinically significant cardiovascular disease, diabetes mellitus, or has a repeat lipid panel with an LDL-cholesterol greater than 190 mg/dL."
        ],
        "takeaway": "High LDL in a patient with few other risks → lifestyle change first, such as an exercise program.",
        "concept": "**Educational objective.** Hypercholesterolemia is commonly asymptomatic and increases risk for significant cardiovascular and cerebrovascular disease. Therapeutic options include dietary modifications, weight reduction, increased physical activity, and lipid-lowering pharmacotherapy."
      },
      {
        "id": "cms-fm2-24",
        "topic": "Prevention / Lipids in diabetes",
        "stem": "A 62-year-old man comes to the physician for a routine follow-up examination. He has type 2 diabetes mellitus and peripheral vascular disease. Current medications include metformin and glyburide. Dorsal is pedis and posterior tibial pulses are decreased bilaterally. Serum lipid studies show:",
        "labs": [
          [
            "1 year ago → today",
            "",
            0
          ],
          [
            "Cholesterol, total",
            "190 → 180 mg/dL",
            1
          ],
          [
            "HDL-cholesterol",
            "39 → 37 mg/dL",
            1
          ],
          [
            "LDL-cholesterol",
            "139 → 135 mg/dL",
            1
          ],
          [
            "Triglycerides",
            "180 → 140 mg/dL",
            1
          ]
        ],
        "ask": "Which of the following is the most appropriate recommendation?",
        "options": [
          {
            "t": "Repeat cholesterol testing in 3 months",
            "why": "Repeat cholesterol testing in 3 months (Choice A) is not appropriate at this time as the patient has had increased serum LDL-cholesterol concentrations on two separate laboratory analyses a year apart. Similarly, dietary modification to decrease LDL-cholesterol concentration to less than 130 mg/dL (Choice B), drinking wine with dinner to increase HDL-cholesterol concentration to greater than 40 mg/dL (Choice C), and no current treatment is indicated, and repeat cholesterol testing annually (Choice E) are not appropriate recommendations. The presence of multiple risk factors and comorbidities (eg, age, diabetes mellitus, peripheral vascular disease) in the setting of persistently increased LDL-cholesterol warrants the initiation of lipid-lowering pharmacotherapy in addition to dietary and activity modifications."
          },
          {
            "t": "Dietary modification to decrease LDL-cholesterol concentration to less than 130 mg/dL",
            "why": "Repeat cholesterol testing in 3 months (Choice A) is not appropriate at this time as the patient has had increased serum LDL-cholesterol concentrations on two separate laboratory analyses a year apart. Similarly, dietary modification to decrease LDL-cholesterol concentration to less than 130 mg/dL (Choice B), drinking wine with dinner to increase HDL-cholesterol concentration to greater than 40 mg/dL (Choice C), and no current treatment is indicated, and repeat cholesterol testing annually (Choice E) are not appropriate recommendations. The presence of multiple risk factors and comorbidities (eg, age, diabetes mellitus, peripheral vascular disease) in the setting of persistently increased LDL-cholesterol warrants the initiation of lipid-lowering pharmacotherapy in addition to dietary and activity modifications."
          },
          {
            "t": "Drinking wine with dinner to increase HDL-cholesterol concentration to greater than 40 mg/dL",
            "why": "Repeat cholesterol testing in 3 months (Choice A) is not appropriate at this time as the patient has had increased serum LDL-cholesterol concentrations on two separate laboratory analyses a year apart. Similarly, dietary modification to decrease LDL-cholesterol concentration to less than 130 mg/dL (Choice B), drinking wine with dinner to increase HDL-cholesterol concentration to greater than 40 mg/dL (Choice C), and no current treatment is indicated, and repeat cholesterol testing annually (Choice E) are not appropriate recommendations. The presence of multiple risk factors and comorbidities (eg, age, diabetes mellitus, peripheral vascular disease) in the setting of persistently increased LDL-cholesterol warrants the initiation of lipid-lowering pharmacotherapy in addition to dietary and activity modifications."
          },
          {
            "t": "Lipid lowering therapy to decrease LDL-cholesterol concentration to less than 100 mg/dL",
            "why": "The patient's laboratory studies show an increased serum LDL-cholesterol concentration. Risk factors for hypercholesterolemia include family history, physical inactivity, obesity, diabetes mellitus, chronic kidney disease and nephrotic syndrome, thyroid dysfunction, and tobacco use."
          },
          {
            "t": "No current treatment is indicated, and repeat cholesterol testing annually",
            "why": "Repeat cholesterol testing in 3 months (Choice A) is not appropriate at this time as the patient has had increased serum LDL-cholesterol concentrations on two separate laboratory analyses a year apart. Similarly, dietary modification to decrease LDL-cholesterol concentration to less than 130 mg/dL (Choice B), drinking wine with dinner to increase HDL-cholesterol concentration to greater than 40 mg/dL (Choice C), and no current treatment is indicated, and repeat cholesterol testing annually (Choice E) are not appropriate recommendations. The presence of multiple risk factors and comorbidities (eg, age, diabetes mellitus, peripheral vascular disease) in the setting of persistently increased LDL-cholesterol warrants the initiation of lipid-lowering pharmacotherapy in addition to dietary and activity modifications."
          }
        ],
        "answer": 3,
        "explain": [
          "The patient's laboratory studies show an increased serum LDL-cholesterol concentration.",
          "Risk factors for hypercholesterolemia include family history, physical inactivity, obesity, diabetes mellitus, chronic kidney disease and nephrotic syndrome, thyroid dysfunction, and tobacco use.",
          "Hypercholesterolemia is associated with hypertension, cardiovascular disease, and increased complications of diabetes mellitus.",
          "Patients are typically asymptomatic, and the diagnosis is made by a routine screening panel.",
          "In addition to evaluating for secondary causes of hypercholesterolemia (eg, checking thyroid function studies, hemoglobin A 10 a chemistry panel, and urinalysis to assess kidney function), the patient should be counseled on dietary modifications, weight loss, and increased physical activity.",
          "Lipid-lowering therapy to decrease LDL-cholesterol concentration to less than 100 mg/dL should also be recommended.",
          "The patient is likely to benefit from statin therapy given the presence of diabetes mellitus and clinically significant cardiovascular disease with evidence of diminished distal pulses on examination."
        ],
        "takeaway": "Diabetes with vascular disease and LDL above goal → start lipid-lowering therapy.",
        "concept": "**Educational objective.** Hypercholesterolemia is commonly asymptomatic and increases risk for significant cardiovascular and cerebrovascular disease. Therapeutic options include dietary modifications, weight reduction, increased physical activity, and lipid-lowering pharmacotherapy. Persistent hypercholesterolemia in the setting of multiple risk factors and comorbidities warrants the initiation of lipid-lowering pharmacotherapy."
      },
      {
        "id": "cms-fm2-25",
        "topic": "Gastroenterology / Pill esophagitis",
        "stem": "A 77-year-old woman who is a resident of a skilled nursing care facility is brought to the physician because of a 1-week history of heartburn and difficulty swallowing. She has had no weight loss. She sustained a cerebral infarction 2 years ago. She has hypertension and hyperlipidemia. Current medications include chlorthalidone, potassium chloride, alendronate, aspirin, and lovastatin. Examination shows no abnormalities except for residual right-sided weakness. Upper endoscopy shows two shallow ulcers in the distal esophagus.",
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Barrett esophagus",
            "why": "Barrett esophagus (Choice A) is a state of premalignancy marked by intestinal metaplasia of the distal esophagus. Patients typically report a longstanding history of heartburn and may experience odynophagia. If untreated, Barrett esophagus may progress to esophageal cancer (Choice C) (adenocarcinoma), which presents with progressive dysphagia, odynophagia, and weight loss."
          },
          {
            "t": "Drug-induced esophagitis",
            "why": "Drug-induced esophagitis can result from a variety of medications, including aspirin, bisphosphonates (eg, alendronate), and tetracycline antibiotics. It is thought to be primarily a result of direct irritation of the esophageal mucosa."
          },
          {
            "t": "Esophageal cancer",
            "why": "Barrett esophagus (Choice A) is a state of premalignancy marked by intestinal metaplasia of the distal esophagus. Patients typically report a longstanding history of heartburn and may experience odynophagia. If untreated, Barrett esophagus may progress to esophageal cancer (Choice C) (adenocarcinoma), which presents with progressive dysphagia, odynophagia, and weight loss."
          },
          {
            "t": "Herpes simplex esophagitis",
            "why": "Herpes simplex esophagitis (Choice D) typically occurs in patients with a history of immunosuppression, such as patients with HIV, patients undergoing chemotherapy, or those who have undergone an organ transplantation."
          },
          {
            "t": "Reflux esophagitis",
            "why": "Reflux esophagitis (Choice E) presents with chronic heartburn that is worsened after meals and with lying down. Patients often report a history of heartburn, and they may also develop an associated cough, sinus pain, or halitosis. Prolonged reflux esophagitis increases the risk for developing Barrett esophagus."
          }
        ],
        "answer": 1,
        "explain": [
          "Drug-induced esophagitis can result from a variety of medications, including aspirin, bisphosphonates (eg, alendronate), and tetracycline antibiotics.",
          "It is thought to be primarily a result of direct irritation of the esophageal mucosa.",
          "Drug-induced esophagitis is more common in elderly patients because of a variety of factors including polypharmacy, increased gastrointestinal transit time, and decreased salivary production.",
          "Endoscopy may reveal localized ulcerations.",
          "Treatment includes discontinuation of the offending medication.",
          "Most patients experience a rapid improvement in symptoms after the offending medication is stopped."
        ],
        "takeaway": "Distal esophageal ulcers in a patient taking alendronate or aspirin → drug-induced esophagitis.",
        "concept": "**Educational objective.** Drug-induced esophagitis can result from a variety of medications, including aspirin, bisphosphonates, and tetracycline antibiotics. It is thought to be a result of direct irritation of the esophageal mucosa. Treatment includes discontinuation of the offending medication."
      },
      {
        "id": "cms-fm2-26",
        "topic": "Dermatology / Tinea corporis",
        "stem": "A previously healthy 6-year-old boy comes to the physician because of a 1-week history of an itchy, nonpainful rash on his arm. His mother says that it began as a small red spot but has tripled in size since then. He has had no other symptoms. A photograph of the lesion is shown.",
        "ask": "Which of the following is the most appropriate topical pharmacotherapy?",
        "image": {
          "src": "/cms/fm2/q26.webp",
          "alt": "Forearm with a single round, red plaque that has a raised, scaly border and clearer center"
        },
        "options": [
          {
            "t": "Clindamycin",
            "why": "Tinea corporis is a fungal infection, not bacterial infection, and thus topical clindamycin (Choice A) is unnecessary. Topical antibacterial therapy is appropriate for bacterial skin infections including impetigo and folliculitis."
          },
          {
            "t": "Clotrimazole",
            "why": "Tinea corporis is a common superficial cutaneous fungal infection caused by dermatophytes, most commonly Trichophyton rubrum. By definition, tinea corporis involves the body or extremities, while dermatophyte infections of the groin (tinea cruris), foot (tinea pedis), scalp (tinea capitis), and nail (tinea unguium) are separately named."
          },
          {
            "t": "Hydrocortisone",
            "why": "Hydrocortisone (Choice C) is a topical corticosteroid and will worsen tinea corporis by inhibiting the inflammatory response necessary to eliminate the infection. Tinea treated with topical corticosteroids is often referred to as tinea incognito because of the severe and unusual morphologies that these infections take on after treatment with topical corticosteroids."
          },
          {
            "t": "Permethrin",
            "why": "Permethrin (Choice D) is an antiparasitic agent used to treat scabies infestations. The classic lesion of scabies is a burrow marking the path of the scabies mite through the top layer of the skin, but excoriated papules and nodules are also typically seen. Scabies commonly involves the web spaces of the fingers, volar wrists, umbilicus, and genitalia. It does not form annular, scaly patches or plaques, as seen in this case."
          },
          {
            "t": "Selenium sulfide",
            "why": "Selenium sulfide (Choice E) is the active ingredient in over-the-counter shampoos that can be used to treat seborrheic dermatitis. While it has efficacy against Ma/assezia, the yeast species that causes seborrheic dermatitis, it is less effective against dermatophytes."
          }
        ],
        "answer": 1,
        "explain": [
          "Tinea corporis is a common superficial cutaneous fungal infection caused by dermatophytes, most commonly Trichophyton rubrum.",
          "By definition, tinea corporis involves the body or extremities, while dermatophyte infections of the groin (tinea cruris), foot (tinea pedis), scalp (tinea capitis), and nail (tinea unguium) are separately named.",
          "The most common presentation of tinea corporis is round, annular patches with scaly borders.",
          "Potassium hydroxide preparation will show hyphae.",
          "A fungal culture may also be performed to confirm the diagnosis and determine the causative species before initiating empiric treatment.",
          "First-line treatment of tinea corporis is with a topical antifungal, usually clotrimazole, terbinafine, or ketoconazole.",
          "Combined topical antifungal and corticosteroid products are not advised in the treatment of tinea corporis given the likelihood of worsening the disease with topical corticosteroid s."
        ],
        "takeaway": "Itchy annular plaque with a scaly, raised border → tinea corporis; topical clotrimazole.",
        "concept": "**Educational objective.** Tinea corporis is caused by a superficial dermatophyte infection of the skin, most often Trichophyton rubrum. The classic appearance is a round, annular patch or plaque with a scaly border. Treatment is with a topical antifungal such as clotrimazole or systemic antifungal if widespread."
      },
      {
        "id": "cms-fm2-27",
        "topic": "Dermatology / Acne and tetracyclines",
        "stem": "A 16-year-old boy is brought to the physician because of a 1-year history of severe acne that has not responded to treatment with over-the-counter topical medications. He has no history of serious illness and takes no other medications. He works in a garage on weekends and participates on the track team at school. He occasionally drinks coffee in the morning and sodas after work. He is 178 cm (5 ft 10 in) tall and weighs 64 kg (142 lb); BMI is 20 kg/m². A photograph of the forehead is shown. Genital and pubic hair development are Tanner stage 5.",
        "ask": "In addition to oral antibiotic and topical retinoid therapy, which of the following is the most appropriate recommendation for this patient?",
        "image": {
          "src": "/cms/fm2/q27.webp",
          "alt": "Forehead with many open comedones, red papules and pustules, and a few inflamed nodules"
        },
        "options": [
          {
            "t": "Avoidance of caffeine",
            "why": "Neither avoidance of caffeine (Choice A) nor a low-fat diet (Choice D) have been demonstrated to improve acne vulgaris. The only dietary interventions for acne vulgaris that are supported by data are decreasing the intake of high glycemic index foods and skim milk. In a patient with moderate to severe inflammatory acne, these dietary interventions are not likely to make a clinically significant difference."
          },
          {
            "t": "Avoidance of sun exposure",
            "why": "When starting a tetracycline antibiotic for the treatment of acne, it is important to counsel patients to avoid sun exposure as even small amounts of sun exposure can cause severe phototoxicity. This patient's physical examination shows scattered open comedones, pustules, and inflamed papules consistent with a diagnosis of moderate inflammatory acne."
          },
          {
            "t": "Cleansing with topical alcohol twice daily",
            "why": "Cleansing with topical alcohol twice daily (Choice C) is not advised in the care of any patient's skin. Alcohol causes drying and irritation and will worsen acne vulgaris."
          },
          {
            "t": "Low-fat diet",
            "why": "Neither avoidance of caffeine (Choice A) nor a low-fat diet (Choice D) have been demonstrated to improve acne vulgaris. The only dietary interventions for acne vulgaris that are supported by data are decreasing the intake of high glycemic index foods and skim milk. In a patient with moderate to severe inflammatory acne, these dietary interventions are not likely to make a clinically significant difference."
          },
          {
            "t": "Use of moisturizers three times daily",
            "why": "Use of moisturizers three times daily (Choice E) is unnecessary and may worsen this patient's acne by causing further occlusion of the pilosebaceous units. Patients can continue daily moisturizer with a noncomedogenic product, if desired, but use of such a product three times daily is excessive."
          }
        ],
        "answer": 1,
        "explain": [
          "When starting a tetracycline antibiotic for the treatment of acne, it is important to counsel patients to avoid sun exposure as even small amounts of sun exposure can cause severe phototoxicity.",
          "This patient's physical examination shows scattered open comedones, pustules, and inflamed papules consistent with a diagnosis of moderate inflammatory acne.",
          "Oral tetracyclines, including tetracycline, doxycycline, and minocycline, may be used for moderate to severe inflammatory acne.",
          "While there is a component of bacterial overgrowth to the pathogenesis of acne, these antibiotics are used primarily for their anti-inflammatory effects.",
          "To prevent bacterial resistance, they may be used at lower doses than would be required when treating an infection.",
          "All patients prescribed oral tetracyclines should be counseled on the possibility of gastrointestinal upset, phototoxicity, and pill esophagitis.",
          "Minocycline has an additional risk for causing drug-induced lupus and pigmentary changes to the skin."
        ],
        "takeaway": "Oral tetracyclines for acne → counsel to avoid the sun (phototoxicity).",
        "concept": "**Educational objective.** Oral tetracyclines, including tetracycline, doxycycline, and minocycline, may be used for moderate to severe inflammatory acne. When starting a tetracycline antibiotic, patients should be counseled to avoid sun exposure or use sunscreen if exposure cannot be avoided to prevent phototoxicity."
      },
      {
        "id": "cms-fm2-28",
        "topic": "Infectious disease / Genital herpes",
        "stem": "A 32-year-old man comes to the physician because of painful blisters on his penis for 2 days. During the past 2 years, he has had similar blisters that occur approximately four times annually and last 10 days. Six months ago, a viral culture of fluid from a blister was negative. He currently takes no medications. He does not smoke or drink alcohol. He has had six lifetime female sexual partners and does not use condoms. His current sexual partner is asymptomatic. His temperature is 38.1 °C (100.6°F), pulse is 80/min, respirations are 12/min, and blood pressure is 130/80 mm Hg. There is bilateral inguinal lymphadenopathy. Examination of the penis shows multiple 3-mm vesicular lesions on the shaft.",
        "ask": "Which of the following is the most appropriate pharmacotherapy?",
        "options": [
          {
            "t": "Acyclovir",
            "why": "Acyclovir is the most appropriate pharmacotherapy for this patient's genital herpes infection caused by herpes simplex virus (HSV). Herpes simplex typically begins with the formation of vesicles, which lyse and progress to shallow, painful ulcers with an erythematous border."
          },
          {
            "t": "Ceftriaxone",
            "why": "Ceftriaxone (Choice B) and doxycycline (Choice C) are used to treat Neisseria gonorrhoeae and Chlamydia trachomatis infections, not genital herpes. The L 1 to L3 serotypes of C. trachomatis may also cause lymphogranuloma venereum, which causes a painless papule or ulcer. Vesicles are not typical of lymphogranuloma venereum."
          },
          {
            "t": "Doxycycline",
            "why": "Ceftriaxone (Choice B) and doxycycline (Choice C) are used to treat Neisseria gonorrhoeae and Chlamydia trachomatis infections, not genital herpes. The L 1 to L3 serotypes of C. trachomatis may also cause lymphogranuloma venereum, which causes a painless papule or ulcer. Vesicles are not typical of lymphogranuloma venereum."
          },
          {
            "t": "Ibuprofen",
            "why": "Ibuprofen (Choice D), a nonsteroidal anti-inflammatory medication, may be helpful in decreasing pain associated with genital herpes infections. However, it is does not target the underlying infection."
          },
          {
            "t": "Penicillin",
            "why": "Penicillin (Choice E) is the treatment of choice for syphilis. Primary syphilis presents as a painless chancre, not painful vesicles and ulcers."
          },
          {
            "t": "Prednisone",
            "why": "Prednisone (Choice F) is not indicated in the treatment of uncomplicated genital herpes infections."
          }
        ],
        "answer": 0,
        "explain": [
          "Acyclovir is the most appropriate pharmacotherapy for this patient's genital herpes infection caused by herpes simplex virus (HSV).",
          "Herpes simplex typically begins with the formation of vesicles, which lyse and progress to shallow, painful ulcers with an erythematous border.",
          "Genital herpes is most often caused by HSV-2 but can also be caused by HSV-1.",
          "In contrast, herpes labialis is most often caused by HSV-1 but can be caused by HSV-2.",
          "Coinfection with both strains is also possible.",
          "Genital herpes is transmitted through sexual contact.",
          "Following initial infection, it may be latent in the sacral ganglia until reactivation, when it causes painful vesicles and punched-out erosions on the genitalia with associated inguinal lymphadenopathy.",
          "Viral culture should be taken from the base of a vesicle that has just been deroofed, not the blister fluid, which explains this patient's recent false-negative result.",
          "Treatment for herpetic infections involves drugs that inhibit viral DNA polymerase, classically by guanosine analogs such as acyclovir, valacyclovir, and famciclovir."
        ],
        "takeaway": "Recurrent painful penile vesicles with lymphadenopathy → genital herpes; acyclovir.",
        "concept": "**Educational objective.** Genital herpes infections are most often caused by HSV-2 and characterized by painful vesicles and ulcers. The treatment of choice is oral acyclovir."
      },
      {
        "id": "cms-fm2-29",
        "topic": "Gynecology / Bacterial vaginosis",
        "stem": "A previously healthy 22-year-old woman comes to the physician because of a 3-day history of malodorous vaginal discharge. She has not had fever, chills, or pain with urination. Menses occur at regular 28-day intervals. Her last menstrual period was 2 weeks ago. She uses an oral contraceptive and has not missed a dose. Her temperature is 37°C (98.6°F), pulse is 78/min, respirations are 16/min, and blood pressure is 130/76 mm Hg. On abdominal examination, bowel sounds are normal. Pelvic examination shows gray, thin, watery vaginal discharge but no other abnormalities. Urinalysis and a pregnancy test are negative. A photomicrograph of a Gram stain of the discharge is shown. Results of cervical testing for Chlamydia trachomatis and Neisseria gonorrhoeae are pending.",
        "ask": "Which of the following is the most appropriate next step in management?",
        "image": {
          "src": "/cms/fm2/q29.webp",
          "alt": "Gram stain of vaginal discharge showing squamous cells covered with clusters of small bacteria (clue cells)"
        },
        "options": [
          {
            "t": "Ceftriaxone therapy",
            "why": "Ceftriaxone therapy (Choice A) can be used in the treatment of Neisseria gonorrhoeae, which is a sexually transmitted infection that can be asymptomatic or present with vaginal pruritus and mucopurulent discharge. It can also be used to treat urinary tract infections, which present with dysuria, frequency, and urgency. Ceftriaxone is not used to treat bacterial vaginosis."
          },
          {
            "t": "Doxycycline therapy",
            "why": "Doxycycline therapy (Choice B) can be used to treat Chlamydia trachomatis, which is a sexually transmitted infection that is commonly asymptomatic in women. This patient uses condoms consistently, making a sexually transmitted infection unlikely."
          },
          {
            "t": "Fluconazole therapy",
            "why": "Fluconazole therapy (Choice C) is used to treat vaginal candidiasis, which presents with erythema, pruritus, and thick, white vaginal discharge. Hyphae will be seen on wet mount. This patient has clue cells, making bacterial vaginosis a more likely diagnosis and metronidazole a more appropriate therapy."
          },
          {
            "t": "Metronidazole therapy",
            "why": "Bacterial vaginosis is a common gynecologic condition characterized by a shift of vaginal flora and overgrowth of particular bacterial species, most commonly Gardnerella vaginalis. G. vaginalis is a gram-variable, facultative anaerobe."
          },
          {
            "t": "No treatment is indicated until cervical testing results are received",
            "why": "No treatment is indicated until cervical testing results are received (Choice E) is incorrect. This patient meets diagnostic criteria for bacterial vaginosis (clue cells, characteristic vaginal discharge) and should be treated with metronidazole."
          }
        ],
        "answer": 3,
        "explain": [
          "Bacterial vaginosis is a common gynecologic condition characterized by a shift of vaginal flora and overgrowth of particular bacterial species, most commonly Gardnerella vaginalis.",
          "G. vaginalis is a gram-variable, facultative anaerobe.",
          "Bacterial vaginosis presents with gray, thin, malodorous vaginal discharge.",
          "Vaginal pH is increased over 4.5, and a fishy odor is detected upon KOH testing.",
          "The identification of clue cells on wet mount preparation is diagnostic, as in this patient.",
          "Metronidazole is the most appropriate pharmacotherapy.",
          "Bacterial vaginosis is not considered a sexually transmitted infection, and treatment of asymptomatic sexual partners is not recommended."
        ],
        "takeaway": "Thin gray malodorous discharge with clue cells → bacterial vaginosis; metronidazole.",
        "concept": "**Educational objective.** Bacterial vaginosis is caused by the vaginal overgrowth of Gardnerella vaginalis, a gram-variable, facultative anaerobe. It presents with gray, thin, malodorous vaginal discharge, vaginal pH greater than 4.5, and a fishy odor upon KOH testing. Clue cells on microscopy are diagnostic. Treatment with metronidazole is the most appropriate pharmacotherapy."
      },
      {
        "id": "cms-fm2-30",
        "topic": "Neurology / Diabetic neuropathy",
        "stem": "An 82-year-old man comes to the physician for a follow-up examination. He has a 2-year history of a painful tingling sensation in his feet that did not respond to trials of gabapentin and carbamazepine. He has a 20-year history of type 2 diabetes mellitus treated with glyburide. Examination today shows normal muscle strength. Sensation to light touch is decreased to the midcalves bilaterally.",
        "ask": "Which of the following is the most appropriate alternative pharmacotherapy for this patient?",
        "options": [
          {
            "t": "Fluoxetine",
            "why": "Fluoxetine (Choice A) is a selective serotonin reuptake inhibitor that has no role in the treatment of diabetic neuropathy. It is used primarily to treat major depressive disorder and many psychiatric disorders."
          },
          {
            "t": "Morphine",
            "why": "Morphine (Choice B) is an opiate medication that is less likely to be effective in the long-term treatment of this patient's diabetic neuropathy and is also associated with undesirable adverse effects such as the possibility of dependence. It does not generally modulate neuropathic pain though may provide temporary relief. Additionally, as patients age, opiate analgesics increase the risk for falls and delirium. These are medications to avoid in elderly and geriatric patients."
          },
          {
            "t": "Nortriptyline",
            "why": "Nortriptyline, a tricyclic antidepressant (TCA) medication, is the best alternative therapy for this patient with diabetic neuropathy that is refractory to gabapentin and carbamazepine. Diabetic neuropathy typically develops in patients with long-standing and poorly controlled diabetes mellitus."
          },
          {
            "t": "Phenelzine",
            "why": "Phenelzine (Choice D) is a monoamine oxidase inhibitor that is now rarely used to treat depression. It does not have a role in the treatment of diabetic neuropathy. It has several undesirable adverse effects and drug interactions."
          },
          {
            "t": "Trazodone",
            "why": "Trazodone (Choice E) is a serotonin reuptake inhibitor that is used on label to treat depression and off label to treat anxiety and insomnia. It is not used to treat diabetic neuropathy."
          }
        ],
        "answer": 2,
        "explain": [
          "Nortriptyline, a tricyclic antidepressant (TCA) medication, is the best alternative therapy for this patient with diabetic neuropathy that is refractory to gabapentin and carbamazepine.",
          "Diabetic neuropathy typically develops in patients with long-standing and poorly controlled diabetes mellitus.",
          "The location of neuropathy tends to be in a stocking-glove distribution and gradually ascends from the feet to more proximal portions of the leg.",
          "Symptoms can range from the loss of sensation to dysesthesia.",
          "Early detection is essential as improved glycemic control can halt or slow the progression of disease.",
          "Testing is completed in an ambulatory setting with the use of a monofilament applied with light pressure to five separate points on the plantar surface of the foot.",
          "Loss of the ability to detect one or more of these pressure points should prompt further evaluation and tighter glycemic control.",
          "First-line treatment for painful neuropathy includes gabapentin, as it is generally well tolerated, but some patients may require additional or alternative medications for refractory symptoms.",
          "In conjunction with treatment of the neuropathy, patients should undergo frequent foot examinations to detect any ulcers, cuts, or fungal growth that may predispose to a diabetic foot infection."
        ],
        "takeaway": "Painful diabetic neuropathy not helped by gabapentin → try a tricyclic such as nortriptyline.",
        "concept": "**Educational objective.** Diabetic neuropathy occurs in patient with long-standing, poorly controlled diabetes mellitus and frequently presents with the loss of sensation or dysesthesia in a stocking-glove distribution. Screening for neuropathy is performed yearly using a monofilament test. First-line treatment is usually with gabapentin, although refractory cases may require the use of TCA medications, such as nortriptyline."
      },
      {
        "id": "cms-fm2-31",
        "topic": "Neurology / Migraine with hypertension",
        "stem": "A 42-year-old woman comes to the physician because of recent high blood pressure readings. During the past month, her blood pressure was 150/94 mm Hg on two occasions at health fairs. She has a history of migraines that have occurred twice weekly during the past 6 months. She has been taking ibuprofen four to six times weekly for her migraines. She has no other history of serious illness and takes no other medications. Her pulse is 88/min, and blood pressure is 152/92 mm Hg. The remainder of the examination shows no abnormalities.",
        "ask": "In addition to discontinuing ibuprofen therapy, administration of which of the following is the most appropriate next step in pharmacotherapy?",
        "options": [
          {
            "t": "ACE inhibitor",
            "why": "ACE inhibitor (Choice A) and angiotensin-receptor blocking agent (Choice D) are both antihypertensive agents. They lack robust data demonstrating their effectiveness for migraine prophylaxis and are not commonly used for the prevention of migraines."
          },
          {
            "t": "α-Adrenergic blocking agent",
            "why": "α-Adrenergic blocking agents (Choice B) are used for the treatment of hypertension and benign prostatic hyperplasia. They do not play a significant role in migraine prophylaxis."
          },
          {
            "t": "β-Adrenergic blocking agent",
            "why": "Migraine is a common condition that presents with recurrent primary headaches that are typically severe, unilateral, throbbing, and associated with nausea, vomiting, photophobia, and phonophobia. Migraines are postulated to arise from deficient serotonin inhibition of descending pain pathways though many causes have been proposed."
          },
          {
            "t": "Angiotensin-receptor blocking agent",
            "why": "ACE inhibitor (Choice A) and angiotensin-receptor blocking agent (Choice D) are both antihypertensive agents. They lack robust data demonstrating their effectiveness for migraine prophylaxis and are not commonly used for the prevention of migraines."
          },
          {
            "t": "Daily aspirin",
            "why": "Daily aspirin (Choice E) is commonly used as primary or secondary prophylaxis for coronary artery disease, cerebrovascular disease, and peripheral arterial disease. It does not have a recognized role in the prevention of migraines."
          }
        ],
        "answer": 2,
        "explain": [
          "Migraine is a common condition that presents with recurrent primary headaches that are typically severe, unilateral, throbbing, and associated with nausea, vomiting, photophobia, and phonophobia.",
          "Migraines are postulated to arise from deficient serotonin inhibition of descending pain pathways though many causes have been proposed.",
          "For patients with disabling or frequent migraines, prophylactic treatment is recommended. β-Adrenergic blockers are among the commonly used, first-line agents for migraine prophylaxis.",
          "The mechanism by which they impart migraine prevention is poorly understood, and is not believed to be directly related to their effect on blood pressure.",
          "Other options for migraine prophylaxis include antidepressants (eg, tricyclic antidepressants and serotonin-norepinephrine reuptake inhibitors) and anticonvulsants.",
          "Notably, this patient's blood pressure is potentially worsened as a result of the renovascular effect of ibuprofen, and a β-adrenergic blocker may be a suitable choice to both treat hypertension (though β-adrenergic blockers are otherwise not first line therapy) and prevent migraines in this patient."
        ],
        "takeaway": "Migraine prophylaxis in a patient with hypertension → a β-blocker treats both.",
        "concept": "**Educational objective.** β-adrenergic blockers are among the commonly used agents for migraine prophylaxis. In a patient with concomitant hypertension, they may be an appropriate choice in treating both."
      },
      {
        "id": "cms-fm2-32",
        "topic": "Infectious disease / Mycoplasma pneumonia",
        "stem": "A previously healthy 30-year-old woman comes to the physician because of fever, nonproductive cough, and left-sided chest pain for 5 days; her symptoms started during a hiking trip with several friends in late August. One of these friends has similar symptoms. Mild diffuse crackles are heard.",
        "ask": "Which of the following is the most likely causal organism?",
        "options": [
          {
            "t": "Borrelia burgdorferi",
            "why": "Borrelia burgdorferi (Choice A) is the cause of Lyme disease. Although this patient has recently been hiking, Lyme disease is only endemic to certain parts of the United States, and the location of her hike is not specified. Additionally, most patients present with a classic rash known as erythema migrans, not pneumonia."
          },
          {
            "t": "Coxsackievirus",
            "why": "Coxsackievirus (Choice B) is an enterovirus with a wide array of potential clinical manifestations, from asymptomatic disease to nonspecific viral exanthems to myocarditis, encephalitis, and hand-foot-and-mouth disease. Pneumonia may also occur, but usually in children."
          },
          {
            "t": "Influenza virus",
            "why": "Influenza virus (Choice C) is a common cause of viral pneumonia during the winter months. This patient has developed symptoms in the summer, which would be atypical for an influenza infection."
          },
          {
            "t": "Mycoplasma pneumoniae",
            "why": "Mycoplasma pneumoniae is the most likely causal organism. This patient has a fever and cough with diffuse crackles on lung examination, which are findings most consistent with pneumonia."
          },
          {
            "t": "Streptococcus pneumoniae",
            "why": "Streptococcus pneumoniae (Choice E) is a common bacterial cause of pneumonia, but patients tend to present with focal lung findings indicating a lobar pneumonia. They also tend to have more severe symptoms than patients with Mycoplasma pneumoniae infection."
          }
        ],
        "answer": 3,
        "explain": [
          "Mycoplasma pneumoniae is the most likely causal organism.",
          "This patient has a fever and cough with diffuse crackles on lung examination, which are findings most consistent with pneumonia.",
          "A chest x-ray should be obtained to evaluate for the evidence of pulmonary infiltrates.",
          "Pneumonia can be caused by various viral pathogens, such as influenza or severe acute respiratory syndrome- CoV-2 or by bacterial pathogens.",
          "The most common bacterial organisms include Streptococcus pneumoniae, Haemophilus influenzae, Chlamydophila pneumoniae, and Mycoplasma pneumoniae.",
          "Infections with S. pneumoniae tend to be more severe than infections with M. pneumoniae; thus, infection with the latter is sometimes colloquially referred to as 'walking pneumonia.' It can be challenging to definitively identify the causal organism, so patients are typically treated empirically with antibiotics that have activity against the most common organisms."
        ],
        "takeaway": "Mild pneumonia in a young adult with a sick contact → Mycoplasma pneumoniae.",
        "concept": "**Educational objective.** Pneumonia is most commonly viral or bacterial in origin. Commonly implicated bacterial pathogens include S. pneumoniae, C. pneumoniae, H. influenzae, and M. pneumoniae. In general, patients with Mycoplasma infections tend to be less ill than patients who develop infections with S. pneumoniae, which has led to the colloquial term, 'walking pneumonia. '"
      },
      {
        "id": "cms-fm2-33",
        "topic": "Musculoskeletal / Lateral epicondylitis",
        "stem": "A previously healthy 32-year-old man comes to the physician because of a 4-month history of constant pain on the outside of his right elbow at rest. The pain has not responded to use of nonsteroidal anti-inflammatory drugs or a wrist splint. He is right-handed. He recently began building an addition to his house, and has been lifting heavy supplies. He is 175 cm (5 ft 9 in) tall and weighs 75 kg (165 lb); BMI is 24 kg/m². Examination shows severe tenderness of the bony right distal humerus 1 cm proximal to the radial head. Extension of the right wrist against resistance produces pain at the area of maximal tenderness. AP and lateral x-rays of the right elbow show no abnormalities.",
        "ask": "Which of the following is the most appropriate next step in management?",
        "options": [
          {
            "t": "Use of a forearm strap",
            "why": "Use of a forearm strap is the next most appropriate step in management of this patient who likely has lateral epicondylitis (tennis elbow). The lateral epicondyle is located at the lateral aspect of the distal humerus and is the origin point of many of the wrist extensor muscles; thus, pain in the lateral elbow with wrist extension is commonly seen in tennis elbow."
          },
          {
            "t": "Oral vitamin B6 supplementation",
            "why": "Oral vitamin B6 supplementation (Choice B) is given to patients on isoniazid therapy to prevent neuropathy. It has no role in the treatment of tennis elbow."
          },
          {
            "t": "Oral corticosteroid therapy",
            "why": "Oral corticosteroid therapy (Choice C) may provide temporary relief but is not a typical part of treatment. Most patients improve with activity modification and bracing. Intravenous corticosteroid therapy (Choice D) is also not necessary for the same reasons."
          },
          {
            "t": "Intravenous corticosteroid therapy",
            "why": "Oral corticosteroid therapy (Choice C) may provide temporary relief but is not a typical part of treatment. Most patients improve with activity modification and bracing. Intravenous corticosteroid therapy (Choice D) is also not necessary for the same reasons."
          },
          {
            "t": "Surgical decompression",
            "why": "Surgical decompression (Choice E) is only indicated in severe, refractory cases. Surgical referral at this point would be premature."
          }
        ],
        "answer": 0,
        "explain": [
          "Use of a forearm strap is the next most appropriate step in management of this patient who likely has lateral epicondylitis (tennis elbow).",
          "The lateral epicondyle is located at the lateral aspect of the distal humerus and is the origin point of many of the wrist extensor muscles; thus, pain in the lateral elbow with wrist extension is commonly seen in tennis elbow.",
          "Common mechanisms of injury include repetitive motions of the wrist while under a heavy load such as what may occur with frequently lifting heavy objects.",
          "Patients who are not conditioned to regularly perform these sorts of tasks are at a higher risk for injury.",
          "The physical examination discloses tenderness over the lateral epicondyle and over the insertion point of the extensor muscles of the wrist.",
          "Special tests include having the patient hold a heavy object in the affected hand while the arm is raised and the elbow is extended with the hand in pronation.",
          "Patients with a positive test will experience pain at the lateral epicondyle with this maneuver.",
          "Treatment is initially with activity modification and a compression sleeve or counterforce bracing apparatus.",
          "This type of brace applies pressure distal to the origin point of the wrist extensors and helps relieve some of the pressure on this area during wrist movement."
        ],
        "takeaway": "Lateral elbow pain with resisted wrist extension → tennis elbow; forearm strap and activity change.",
        "concept": "**Educational objective.** Tennis elbow, or lateral epicondylitis, can occur as a result of repetitive extension of the wrist while the arm is loaded with weight. Patients present with tenderness at the lateral epicondyle and pain with wrist extension against resistance. Treatment is with activity modification and counterforce bracing."
      },
      {
        "id": "cms-fm2-34",
        "topic": "Infectious disease / Pleurodynia",
        "stem": "A 37-year-old man comes to the physician because of intermittent chest pain over the past 2 days. Four days ago, he had a sore throat, headache, and malaise. Two days ago, he developed fever and a sharp stabbing pain in the right lateral chest. The pain resolved spontaneously after 1 hour but has recurred six times since then. There is no pain with exertion. He appears well. His temperature is 37°C (98.6°F), pulse is 80/min, and blood pressure is 120/70 mm Hg. The lungs are clear to auscultation. Cardiac examination shows a normal S1 and S2 with no murmurs, rubs, or gallops. Laboratory studies show:",
        "labs": [
          [
            "Hematocrit",
            "45%",
            0
          ],
          [
            "Leukocyte count",
            "3700/mm³",
            0
          ],
          [
            "Platelet count",
            "250,000/mm³",
            0
          ],
          [
            "Serum creatine kinase",
            "500 U/L",
            0
          ]
        ],
        "stem2": "An x-ray of the chest and an ECG show no abnormalities.",
        "ask": "Which of the following is the most likely diagnosis?",
        "options": [
          {
            "t": "Empyema",
            "why": "Empyema (Choice A) is an accumulation of pus within the pleural space and presents with fever, progressive cough, and shortness of breath. It is often a complication of an adjacent pneumonia. It commonly presents with pleuritic chest pain that is not paroxysmal or episodic."
          },
          {
            "t": "Pericarditis",
            "why": "Pericarditis (Choice B) presents with substernal, pleuritic chest pain that worsens when lying down and improves with leaning forward,... along with a diastolic friction rub and increased inflammatory markers such as erythrocyte sedimentation rate and C-reactive protein. It can occur in patients with inflammatory, infectious, or malignant conditions, such as a viral infection, systemic lupus erythematosus, tuberculosis, and lymphoma, and can present as a complication of myocardial infarction or cardiac surgery."
          },
          {
            "t": "Pleurodynia",
            "why": "Pleurodynia, also known as Bornholm disease, is an acute viral illness often caused by coxsackievirus group B, among other viruses. It presents with fever, headache, and characteristic, paroxysmal spasms of the muscles of the chest wall with pleuritic chest pain."
          },
          {
            "t": "Pneumothorax",
            "why": "Pneumothorax (Choice D) presents with pleuritic chest pain and tachypnea with diminished breath sounds and hyperresonance to percussion on the affected side."
          },
          {
            "t": "Pulmonary embolism",
            "why": "Pulmonary embolism (Choice E) presents with pleuritic chest pain, dyspnea, and hemoptysis if infarcted, often in the setting of immobilization, hypercoagulability, and a possible known deep venous thrombosis. Vital signs may show tachycardia, tachypnea, hypoxia, and, if sufficiently large, hypotension."
          },
          {
            "t": "Systemic lupus erythematosus",
            "why": "Systemic lupus erythematosus (Choice F) is an autoimmune disease that may cause pleuritic chest pain but is typically accompanied by other suggestive signs and symptoms, such as fever, rash, photosensitivity, kidney disease, and nonerosive arthritis."
          }
        ],
        "answer": 2,
        "explain": [
          "Pleurodynia, also known as Bornholm disease, is an acute viral illness often caused by coxsackievirus group B, among other viruses.",
          "It presents with fever, headache, and characteristic, paroxysmal spasms of the muscles of the chest wall with pleuritic chest pain.",
          "Coxsackievirus is an RNA enterovirus that is transmitted via oral secretions or feces.",
          "Pleurodynia tends to occur in epidemic outbreaks during the summer months.",
          "Patients may present with leukocytosis or increased serum concentrations of creatine kinase caused by muscle inflammation.",
          "The disease is usually self-limiting and re,solves over several days to a week."
        ],
        "takeaway": "Paroxysmal pleuritic chest pain after a viral illness with high CK → pleurodynia (coxsackievirus B).",
        "concept": "**Educational objective.** Pleurodynia, also known as Bornholm disease, is an acute viral illness that presents with fever, headache, and characteristic, paroxysmal spasms of the muscles of the chest wall."
      },
      {
        "id": "cms-fm2-35",
        "topic": "Gastroenterology / Celiac disease",
        "stem": "A 37-year-old woman comes to the physician because of a 3-month history of generalized fatigue. She has noticed a decreased energy level, which is most pronounced at the end of the day. She has a 3-year history of abdominal bloating and intermittent diarrhea, especially after eating pasta. Her appetite has not changed, and she has had no weight loss. Menses occur at regular 28-day intervals with light flow for 2 days. She is 168 cm (5 ft 6 in) tall and weighs 70 kg (155 lb); BMI is 25 kg/m². Her pulse is 80/min, and blood pressure is 110/80 mm Hg. Examination shows moderately pale oral mucosa. The abdomen is distended and tympanitic; there is no tenderness or organomegaly. Rectal examination shows no abnormalities. Test of the stool for occult blood is negative. Laboratory studies show:",
        "labs": [
          [
            "Hematocrit",
            "30%",
            0
          ],
          [
            "Mean corpuscular volume",
            "78 µm³",
            0
          ],
          [
            "Leukocyte count",
            "6400/mm³",
            0
          ],
          [
            "Platelet count",
            "450,000/mm³",
            0
          ]
        ],
        "ask": "Which of the following is most likely to confirm the underlying cause of her symptoms?",
        "options": [
          {
            "t": "Measurement of serum folic acid concentration",
            "why": "Measurement of serum folic acid concentration (Choice A) is useful for the evaluation of macrocytic anemia. Patients with celiac disease do not typically develop folate deficiency."
          },
          {
            "t": "Schilling test",
            "why": "The Schilling test (Choice B) is useful for evaluating the absorption of vitamin B 12 in the setting of macrocytic anemia caused by suspected pernicious anemia. This patient demonstrates microcytic anemia."
          },
          {
            "t": "Serum Helicobacter pylori antibody assay",
            "why": "Serum Helicobacter pylori antibody assay (Choice C) is useful for the evaluation of gastric ulcers. While gastric ulcers may produce microcytic anemia secondary to chronic blood loss, this patient's history of intermittent bloating and diarrhea after ingesting gluten is more suggestive of celiac disease."
          },
          {
            "t": "CT scan of the pancreas",
            "why": "CT scan of the pancreas (Choice D) is useful for the diagnosis of pancreatitis or pancreatic cancer. While pancreatitis may lead to malabsorption, diarrhea, and bloating, this patient lacks other suggestive symptoms such as abdominal pain or steatorrhea."
          },
          {
            "t": "Colonoscopy",
            "why": "Colonoscopy (Choice E) is useful for the evaluation of microcytic or normocytic anemia caused by chronic blood loss in the setting of colon adenocarcinoma. This patient's history of intermittent bloating and diarrhea after ingesting gluten is more suggestive of celiac disease than of colon adenocarcinoma."
          },
          {
            "t": "Assay for anti-transglutaminase antibodies",
            "why": "Celiac disease is a gluten-sensitive enteropathy that is mediated through immune intolerance of the protein gliadin, commonly found in wheat products, such as pasta. This results in inflammatory infiltration of the proximal small bowel, which leads to characteristic intraepithelial lymphocytosis, villous atrophy, and crypt hyperplasia."
          }
        ],
        "answer": 5,
        "explain": [
          "Celiac disease is a gluten-sensitive enteropathy that is mediated through immune intolerance of the protein gliadin, commonly found in wheat products, such as pasta.",
          "This results in inflammatory infiltration of the proximal small bowel, which leads to characteristic intraepithelial lymphocytosis, villous atrophy, and crypt hyperplasia.",
          "Malabsorption of substances in the proximal small bowel ensues, which presents symptomatically as chronic diarrhea, steatorrhea, and nutritional deficiencies.",
          "Patients with celiac disease may develop iron deficiency anemia, which may be present on laboratory studies with decreased hematocrit and microcytosis.",
          "The diagnosis of celiac disease can be confirmed by the detection of serum anti-transglutaminase antibodies or by small bowel biopsy demonstrating villous atrophy along with intraepithelial lymphocytes and crypt hyperplasia.",
          "Treatment includes avoidance of gluten-containing foods and reversal of any acquired nutritional deficiencies."
        ],
        "takeaway": "Bloating and diarrhea after wheat with iron deficiency → anti-tissue transglutaminase antibodies.",
        "concept": "**Educational objective.** Patients with celiac disease may develop iron deficiency anemia. The diagnosis of celiac disease can be confirmed by the detection of serum anti-transglutaminase antibodies or by small bowel biopsy demonstrating villous atrophy along with intraepithelial lymphocytes and crypt hyperplasia."
      },
      {
        "id": "cms-fm2-36",
        "topic": "Neurology / Syncope from hyperventilation",
        "stem": "An 11 -year-old boy is brought to the camp infirmary by his cabinmates 1 hour after collapsing. The boys had been playing a game that involved standing, breathing deeply and rapidly for 1 minute, and then expiring against a closed mouth. The patient collapsed and struck his head on the edge of his bed. He did not open his eyes or move for several minutes but is now alert and fully oriented. There is a 1 x 1-cm ecchymosis on the occipital scalp. His pupils react to light. Reflexes are symmetric; gait and muscle strength are normal.",
        "ask": "Which of the following is the most likely cause of the loss of consciousness?",
        "options": [
          {
            "t": "Akinetic seizure",
            "why": "Akinetic seizure (Choice A) is unlikely in the absence of a postictal state and a clear precipitating activity. Absence seizures are common in children but are generally characterized by staring spells without an obvious loss of consciousness or postural tone."
          },
          {
            "t": "Cardiac arrhythmia",
            "why": "Cardiac arrhythmia (Choice B) is unlikely in an otherwise healthy 11 -year-old patient. Further cardiac monitoring should be considered if there is a family history of arrhythmias, sudden cardiac death, or familial cardiomyopathy. The proximate precipitant of his syncope is much more likely related to induced lack of cerebral blood flow from respiratory alkalosis and the Valsalva maneuver."
          },
          {
            "t": "Cerebral hypoperfusion",
            "why": "The patient likely experienced a syncopal episode secondary to cerebral hypoperfusion. The serum pH and pCO 2 are primary regulators of cerebral blood flow."
          },
          {
            "t": "Epidural hematoma",
            "why": "Epidural hematoma (Choice D) is not likely to have caused the patient's loss of consciousness. The presence of an occipital ecchymosis was caused by trauma sustained during the syncopal episode, not before."
          },
          {
            "t": "Hypercarbia",
            "why": "Hypercarbia (Choice E) would not be expected in this patient who was engaging in voluntary hyperventilation prior to the syncopal episode. Acute hypercarbia typically presents with dyspnea, fatigue, confusion, and somnolence."
          }
        ],
        "answer": 2,
        "explain": [
          "The patient likely experienced a syncopal episode secondary to cerebral hypoperfusion.",
          "The serum pH and pCO 2 are primary regulators of cerebral blood flow.",
          "Acute hypocapnia (which can be induced by breathing deeply and rapidly) causes a respiratory alkalosis that results in cerebral vasoconstriction and decreased cerebral blood flow.",
          "In addition, forced expiration against a closed glottis (the Valsalva maneuver) rapidly increases intrathoracic pressure with a corresponding decrease in venous return, preload, and cardiac output, resulting in an abrupt drop in mean arterial pressure.",
          "The combination of these two factors can result in significantly reduced cerebral blood flow and consequent syncope.",
          "In the absence of an underlying pathologic process, resumption of the normal respiratory drive and a supine position will quickly correct the perfusion deficit, resulting in the restoration of consciousness."
        ],
        "takeaway": "Hyperventilation then straining → low Pco₂ narrows brain vessels → cerebral hypoperfusion.",
        "concept": "**Educational objective.** Cerebral blood flow is primarily regulated by blood pH and Pco₂ concentrations. The presence of an increased pH and/or decreased Pco₂ results in cerebral vasoconstriction and decreased cerebral blood flow. Combining Valsalva maneuvers with respiratory alkalosis can result in acute decreases in cerebral blood flow leading to syncope."
      },
      {
        "id": "cms-fm2-37",
        "topic": "Hepatology / Hepatitis C",
        "stem": "A 27-year-old man comes to the physician because of a 1-week history of yellow eyes and dark urine. He has a history of intravenous drug use. Laboratory studies 6 months ago showed a positive hepatitis A antibody assay, a negative hepatitis B surface antigen assay, and a positive hepatitis B surface antibody assay. Examination today shows jaundice and hepatomegaly. Laboratory studies are consistent with hepatitis.",
        "ask": "Which of the following is the most likely cause of his hepatitis?",
        "options": [
          {
            "t": "Delta virus infection",
            "why": "Delta virus infection (Choice A), also known as hepatitis D, requires concurrent infection with hepatitis B virus (HBV) for full viral assembly and secretion. This patient does not have an HBV infection and thus is unlikely to have hepatitis D."
          },
          {
            "t": "Hepatitis C infection",
            "why": "Hepatitis C virus (HCV) infection is the most likely cause of this patient's hepatitis. HCV is transmitted through exposure to infected blood and can be acquired through intravenous drug use, sexual intercourse (although less common), and, before the advent of universal screening, from blood transfusions."
          },
          {
            "t": "Reactivation of hepatitis A",
            "why": "Reactivation of hepatitis A (Choice C) is not known to occur. Most patients with hepatitis A infection will recover spontaneously with lifelong immunity. While reinfection with hepatitis A (Choice D) is possible, it is unlikely, and an antibody assay is not helpful for this diagnosis as it can remain positive for long periods of time following the initial infection."
          },
          {
            "t": "Reinfection with hepatitis A",
            "why": "Reactivation of hepatitis A (Choice C) is not known to occur. Most patients with hepatitis A infection will recover spontaneously with lifelong immunity. While reinfection with hepatitis A (Choice D) is possible, it is unlikely, and an antibody assay is not helpful for this diagnosis as it can remain positive for long periods of time following the initial infection."
          },
          {
            "t": "Reinfection with hepatitis B",
            "why": "Reinfection with hepatitis B (Choice E) is incorrect. This patient's positive hepatitis B surface antibody and negative surface antigen indicate prior immunization."
          }
        ],
        "answer": 1,
        "explain": [
          "Hepatitis C virus (HCV) infection is the most likely cause of this patient's hepatitis.",
          "HCV is transmitted through exposure to infected blood and can be acquired through intravenous drug use, sexual intercourse (although less common), and, before the advent of universal screening, from blood transfusions.",
          "HCV is an RNA virus that establishes residence in hepatocytes.",
          "Acute infection typically causes an increase in liver-associated enzymes and occasionally jaundice.",
          "The acute phase is self-limited and may lead to the development of chronic infection.",
          "In some patients, chronic infection can lead to cirrhosis.",
          "The diagnosis should be suspected in individuals with laboratory and physical examination evidence of hepatitis and a history of intravenous drug use.",
          "The diagnosis is made by using a two-step process.",
          "The HCV antibody is tested first.",
          "If positive, the HCV viral load should be measured.",
          "Patients with HCV infection will have both a positive antibody and a high viral load.",
          "Fortunately, most instances of HCV infection are now curable with the use of newer medications such as ledipasvir and sofosbuvir for 8 to 24 weeks."
        ],
        "takeaway": "Injection drug user with new hepatitis and immunity to A and B → hepatitis C.",
        "concept": "**Educational objective.** HCV is an RNA virus that is acquired through exposure to contaminated blood and is more likely to occur in intravenous drug users who utilize nonsterile needles or share needles with others. HCV can cause a self-limited acute infection, but may lead to chronic infection, which is often asymptomatic. HCV can usually now be cured with the use of combination antiretrovirals."
      },
      {
        "id": "cms-fm2-38",
        "topic": "Hematology / Iron deficiency anemia",
        "stem": "A 32-year-old woman is referred to the physician because of anemia noted on routine testing prior to blood donation. She felt well until recently when she began to experience decreased exercise tolerance. She has regular menstrual periods with no abnormal bleeding. Examination shows no abnormalities. Test of the stool for occult blood is negative. Laboratory studies show:",
        "labs": [
          [
            "Hematocrit",
            "27%",
            0
          ],
          [
            "Mean corpuscular volume",
            "73 µm³",
            0
          ],
          [
            "Leukocyte count",
            "5200/mm³ with a normal differential",
            0
          ]
        ],
        "stem2": "A blood smear is shown.",
        "ask": "Which of the following is the most appropriate initial step in management?",
        "image": {
          "src": "/cms/fm2/q38.webp",
          "alt": "Blood smear with small, pale (hypochromic, microcytic) red cells, some pencil cells and a lymphocyte"
        },
        "options": [
          {
            "t": "Administration of folic acid",
            "why": "Administration of folic acid (Choice A) should be considered in all women of childbearing age who may become pregnant and in patients with megaloblastic anemia from folate deficiency. This patient has a microcytosis, not a macrocytosis; thus, folate supplementation would be unlikely to correct her anemia."
          },
          {
            "t": "Parenteral iron therapy",
            "why": "Parenteral iron therapy (Choice B) is a viable treatment option for patients with severe iron deficiency anemia but should only be considered after a diagnosis of iron deficiency anemia is made. This patient's serum iron and transferrin concentrations need to be measured first."
          },
          {
            "t": "Measurement of serum iron and ferritin concentrations",
            "why": "Measurement of serum iron and ferritin concentrations should be performed next in this patient with microcytic anemia. The differential diagnosis of microcytic anemia includes a- or β-thalassemia, anemia of chronic disease, sideroblastic anemia, and iron deficiency anemia among several other rare causes."
          },
          {
            "t": "Hemoglobin electrophoresis",
            "why": "Hemoglobin electrophoresis (Choice D) can be used to diagnose sickle cell disease, a- and β-thalassemia major, and a variety of other hemoglobinopathies. Patients with iron deficiency anemia will have a normal electrophoresis. Additionally, this patient only recently became symptomatic, and hemoglobinopathies are inherited conditions that often present in infancy."
          },
          {
            "t": "Bone marrow aspiration",
            "why": "Bone marrow aspiration (Choice E) is an unnecessary and invasive procedure at this time. This procedure is typically reserved for patients who are suspected to have anemia that is secondary to a malignant bone marrow or myeloablative process such as leukemia, myelodysplastic disorder, or aplastic anemia."
          }
        ],
        "answer": 2,
        "explain": [
          "Measurement of serum iron and ferritin concentrations should be performed next in this patient with microcytic anemia.",
          "The differential diagnosis of microcytic anemia includes a- or β-thalassemia, anemia of chronic disease, sideroblastic anemia, and iron deficiency anemia among several other rare causes.",
          "In young female patients who are actively menstruating, iron deficiency should be suspected.",
          "Diagnosis is made by assessing the serum concentration of ferritin, the storage form of iron, and the serum iron concentration, both of which will be decreased.",
          "Iron is required for the synthesis of heme, which is a necessary component of the hemoglobin molecule, and thus of erythrocytes.",
          "It functions to shuttle oxygen to and from peripheral tissues.",
          "It is thought that erythrocytes are microcytic as a result of continuing erythrocyte division in order to reach an adequate hemoglobin concentration; because hemoglobin stores are inadequate, cell division continues beyond what would normally occur and causes the cells to be smaller than normal.",
          "Treatment for this patient should include oral iron supplementation.",
          "If severe, patients may require intravenous infusions of iron."
        ],
        "takeaway": "Microcytic anemia in a menstruating woman → check serum iron and ferritin first.",
        "concept": "**Educational objective.** Iron deficiency anemia is occasionally encountered in menstruating women and presents with a microcytic anemia. The diagnosis is made by demonstrating decreased serum iron and transferrin concentrations. Additional markers, including an increased total iron binding capacity, can also be helpful in the diagnosis."
      },
      {
        "id": "cms-fm2-39",
        "topic": "Infectious disease / Tuberculosis",
        "stem": "A previously healthy 37-year-old woman who works as a prison guard comes to the physician because of a 2-month history of low-grade fever, fatigue, and a cough productive of scanty white sputum that is occasionally blood-streaked. She has had no shortness of breath. She has smoked one pack of cigarettes daily for 20 years and drinks four alcoholic beverages daily. Her temperature is 37.6°C (99.7°F), pulse is 88/min, respirations are 16/min, and blood pressure is 95/68 mm Hg. Examination shows rhonchi that clear with coughing; no crackles are heard. Examination shows no other abnormalities. Laboratory studies show:",
        "labs": [
          [
            "Hemoglobin",
            "9.5 g/dL",
            0
          ],
          [
            "Serum",
            "",
            0
          ],
          [
            "Bilirubin",
            "1.2 mg/dL",
            1
          ],
          [
            "Alkaline phosphatase",
            "80 U/L",
            1
          ]
        ],
        "stem2": "An x-ray of the chest shows a normal cardiac silhouette and a right upper lung field infiltrate; there are no pleural effusions.",
        "ask": "Which of the following is the most likely cause of the cough?",
        "options": [
          {
            "t": "Bronchitis",
            "why": "Bronchitis (Choice A) refers to the presence of a productive cough and signs of obstructive lung disease (eg, wheezing, air trapping). Chronic bronchitis often occurs in smokers as a component of the spectrum of chronic obstructive pulmonary disease, in tandem with emphysema."
          },
          {
            "t": "Environmental irritants",
            "why": "Environmental irritants (Choice B) often exacerbate asthma, which is characterized by reversible obstruction to airflow caused by spasm of smooth muscle in the bronchi and small airways. Asthma does not typically present with fever or anemia of chronic disease."
          },
          {
            "t": "Lung cancer",
            "why": "Lung cancer (Choice C) typically presents as a chronic consolidation or nodular opacity in the lung. It may also lead to anemia of chronic disease but does not typically present with fever."
          },
          {
            "t": "Pneumonia",
            "why": "Pneumonia (Choice D) presents with acute or subacute fever, productive or nonproductive cough, crackles, and patchy or lobar alveolar infiltrates. This patient's chronic course and history of exposure to crowded conditions in a prison is more concerning for tuberculosis."
          },
          {
            "t": "Sarcoidosis",
            "why": "Sarcoidosis (Choice E) is a chronic noncaseating granulomatous disease, most commonly presenting with bilateral hilar lymphadenopathy and coarse, upper-lobe-predominant reticular pulmonary opacities."
          },
          {
            "t": "Tuberculosis",
            "why": "This patient's presentation with signs and symptoms of fever, fatigue, productive cough, and an upper lung field infiltrate is concerning for pulmonary tuberculosis. Primary tuberculosis results from an initial exposure to Mycobacterium tuberculosis, leading to the development of hilar lymphadenopathy and pulmonary calcified granulomas (known as a Ghan complex)."
          }
        ],
        "answer": 5,
        "explain": [
          "This patient's presentation with signs and symptoms of fever, fatigue, productive cough, and an upper lung field infiltrate is concerning for pulmonary tuberculosis.",
          "Primary tuberculosis results from an initial exposure to Mycobacterium tuberculosis, leading to the development of hilar lymphadenopathy and pulmonary calcified granulomas (known as a Ghan complex).",
          "Secondary reactivation tuberculosis typically results in apical pulmonary infiltrates with fibrocaseous cavitary lesions.",
          "It classically presents with fever, night sweats, weight loss, and hemoptysis.",
          "Patients may also develop anemia of chronic disease.",
          "Chest x-ray may demonstrate apical opacities or cavitary lesions.",
          "The diagnosis may be confirmed with culture samples obtained from sputum or bronchoalveolar lavage.",
          "Purified protein derivative testing and serum interferon gamma release assays are important screening methods for asymptomatic patients but are not adequate for confirming the diagnosis.",
          "Patients with alcohol use disorder, patients experiencing homelessness, those from endemic areas (eg, Africa, South America), and those living or working in close quarters such as nursing care facilities or prisons are more likely to contract tuberculosis.",
          "Reactivation tuberculosis requires combination antimicrobial treatment including rifampin, isoniazid, pyrazinamide, and ethambutol, along with initial respiratory isolation."
        ],
        "takeaway": "Prison worker with chronic cough, hemoptysis and an upper-lobe infiltrate → tuberculosis.",
        "concept": "**Educational objective.** Reactivation tuberculosis presents with fever, night sweats, weight loss, hemoptysis, and apical infiltrates or cavitary lesions that may be visible by plain film x-rays. Patients with tuberculosis may develop anemia of chronic disease."
      },
      {
        "id": "cms-fm2-40",
        "topic": "Pediatrics / Thelarche",
        "stem": "An otherwise healthy 9-year-old girl is brought to the physician by her mother because she noticed a lump in her daughter's left breast 10 days ago. The mother has a history of breast cancer. The patient is at the 70th percentile for height and 40th percentile for weight. Breast development is Tanner stage 2, and pubic hair development is Tanner stage 1. There is no axillary lymphadenopathy. Examination shows a 2 x 2.5-cm slightly raised mass just beneath the left areola. The mass is tender and slightly granular; there is no erythema. The right nipple is slightly tender but otherwise normal.",
        "ask": "Which of the following is the most appropriate next step in management?",
        "options": [
          {
            "t": "Follow-up examination in 6 months",
            "why": "Follow-up examination in 6 months is appropriate for this young girl who has just begun thelarche (breast development). Puberty in girls typically follows a predictable course of thelarche to pubarche (pubic hair) to a growth spurt and finally, menarche."
          },
          {
            "t": "Mammography",
            "why": "Mammography (Choice B) is the first step in the evaluation of a breast mass occurring in a patient over the age of 35. In patients younger than 35, the typical density of breast tissue makes mammography difficult to accurately interpret. In addition, imaging studies are not necessary at this time because this patient undergoing thelarche. Observation is a more appropriate course of action."
          },
          {
            "t": "Ultrasound-directed biopsy of the mass",
            "why": "Ultrasound-directed biopsy of the mass (Choice C) is not necessary at this time given that this patient's breast mass is consistent with a normal variant of thelarche and can simply be monitored. Ultrasound-directed biopsy would be appropriate if there was a suspicious breast mass in order to obtain a definitive pathologic diagnosis."
          },
          {
            "t": "Excision of the mass",
            "why": "Excision of the mass (Choice D) either for biopsy or removal is not necessary in this case. This is an invasive procedure with the potential for cosmetic disfigurement of the breast and should be reserved for breast masses with a confirmed pathologic diagnosis and indication for removal."
          },
          {
            "t": "Antibiotic therapy",
            "why": "Antibiotic therapy (Choice E) is unnecessary as the patient's mass is not caused by a bacterial infection. Mastitis, which occurs in breastfeeding women when a milk duct becomes clogged and subsequently infected, requires antibiotic therapy. Findings of infection in this case, including warmth, erythema, and fluctuance, are absent."
          }
        ],
        "answer": 0,
        "explain": [
          "Follow-up examination in 6 months is appropriate for this young girl who has just begun thelarche (breast development).",
          "Puberty in girls typically follows a predictable course of thelarche to pubarche (pubic hair) to a growth spurt and finally, menarche.",
          "Mild unilateral or bilateral breast swelling can be normal in early puberty because of the increased production of estrogen and the growth of mammary tissue.",
          "Thus, this patient's mother can be reassured that this is likely a normal finding of the beginning puberty rather than a sign of malignancy.",
          "However, the patient should be examined again in 6 months to ensure that no concerning features such as hardening of the mass or lymphadenopathy have developed."
        ],
        "takeaway": "Tender lump under the areola in a 9-year-old girl → normal breast budding; reexamine later.",
        "concept": "**Educational objective.** In girls, puberty follows a predictable course of thelarche, pubarche, a growth spurt, and menarche. During thelarche, enlargement of the breast tissue occurs, which can sometimes initially present as a subareolar mass."
      },
      {
        "id": "cms-fm2-41",
        "topic": "Cardiology / Heart failure",
        "stem": "Over the past 4 months, a 66-year-old woman has had progressive shortness of breath on exertion. For 2 weeks, she has had two-pillow orthopnea and paroxysmal nocturnal dyspnea not associated with neck, chest, or arm pain. She has a history of untreated borderline hypertension. Her pulse is 96/min, respirations are 18/min, and blood pressure is 150/94 mm Hg. Examination shows 3-cm jugular venous distention. Bilateral inspiratory crackles are heard most prominently at both lung bases. There is a laterally displaced apical impulse and an S3 gallop without murmur. There is mild pitting edema bilaterally.",
        "ask": "Which of the following is the most appropriate next step in diagnosis?",
        "options": [
          {
            "t": "Measurement of creatinine clearance",
            "why": "Measurement of creatinine clearance (Choice A) should be performed in this patient to assess for chronic kidney disease resulting from chronic untreated hypertension. The presence of jugular venous distention, an S3 gallop, and a laterally displaced apical impulse suggest the presence of left ventricular hypertrophy. A cardiac etiology is a more likely cause of her symptoms, and the left ventricular ejection fraction should be first assessed with echocardiography."
          },
          {
            "t": "Serial measurement of serum cardiac enzyme activities",
            "why": "Serial measurement of serum cardiac enzyme activities (Choice B) would be indicated if the patient developed angina or associated referred pain Uaw, arm, back) or other symptoms of acute coronary syndrome. In the outpatient setting, a stable patient with findings of congestive heart failure should first be assessed with echocardiography."
          },
          {
            "t": "Measurement of left ventricular ejection fraction",
            "why": "The patient has a classic presentation for congestive heart failure, and the most appropriate next diagnostic step is the measurement of left ventricular ejection fraction via echocardiography. The patient's symptoms and signs suggest a volume overloaded state, as evidenced by orthopnea, dyspnea on exertion, paroxysmal nocturnal dyspnea, jugular venous distention, peripheral pitting edema, pulmonary crackles, and an S3 gallop on cardiac auscultation."
          },
          {
            "t": "Thallium stress test",
            "why": "Thallium stress test (Choice D) and coronary artery angiography (Choice E) may be considered for additional diagnostic evaluation after echocardiography to determine if ischemic heart disease is contributing to the patient's heart failure. The diagnosis should be established first by measurement of the left ventricular ejection fraction."
          },
          {
            "t": "Coronary artery angiography",
            "why": "Thallium stress test (Choice D) and coronary artery angiography (Choice E) may be considered for additional diagnostic evaluation after echocardiography to determine if ischemic heart disease is contributing to the patient's heart failure. The diagnosis should be established first by measurement of the left ventricular ejection fraction."
          }
        ],
        "answer": 2,
        "explain": [
          "The patient has a classic presentation for congestive heart failure, and the most appropriate next diagnostic step is the measurement of left ventricular ejection fraction via echocardiography.",
          "The patient's symptoms and signs suggest a volume overloaded state, as evidenced by orthopnea, dyspnea on exertion, paroxysmal nocturnal dyspnea, jugular venous distention, peripheral pitting edema, pulmonary crackles, and an S3 gallop on cardiac auscultation.",
          "This should prompt further evaluation for cardiac, hepatic, or renal disease as an underlying etiology.",
          "The physical examination findings of jugular venous distention, an S3 gallop, and a laterally displaced apical impulse suggest the presence of left ventricular hypertrophy.",
          "Chronic untreated hypertension is a risk factor for the development of left ventricular hypertrophy, diastolic dysfunction, and clinically significant congestive heart failure.",
          "Diagnostic evaluation should include routine blood counts and chemistries, including the assessment of renal function, measurement of serum brain natriuretic peptide concentration, electrocardiography, and an echocardiography."
        ],
        "takeaway": "Signs of new heart failure → measure the left ventricular ejection fraction (echocardiography).",
        "concept": "**Educational objective.** Congestive heart failure classically presents with orthopnea, dyspnea on exertion, paroxysmal nocturnal dyspnea, jugular venous distention, peripheral pitting edema, pulmonary crackles, and an S3 or S4 gallop on cardiac auscultation. Diagnostic evaluation should include echocardiography to assess for reduced or preserved ejection fraction."
      },
      {
        "id": "cms-fm2-42",
        "topic": "Urology / Recurrent cystitis",
        "stem": "A 16-year-old girl comes to the physician because of a 2-day history of urinary frequency and urgency and pain with urination. Over the past 2 months, she has had two urinary tract infections treated with trimethoprim-sulfamethoxazole. Menses occur at regular intervals, and she frequently uses tampons. She became sexually active with one partner 3 months ago. She uses depot medroxyprogesterone for contraception. She and her partner use condoms consistently, and they both have tested negative for sexually transmitted diseases. Examination shows bilateral pelvic tenderness to palpation and no costovertebral angle tenderness.",
        "ask": "After treatment for the current infection, which of the following is the most appropriate recommendation to prevent future urinary tract infections in this patient?",
        "options": [
          {
            "t": "Delay postcoital urination",
            "why": "Delaying postcoital urination (Choice A) could allow bacteria to flourish in the genitourinary tract and increase the risk for infection. Immediately voiding after coitus decreases the risk for developing a UTI."
          },
          {
            "t": "Discontinue tampon use",
            "why": "Discontinuing tampon use (Choice B) would not decrease this patient's risk for developing a UTI. Excessive tampon use is more likely to lead to toxic shock syndrome, which presents with fever, altered mental status, an erythematous rash, and hypotension."
          },
          {
            "t": "Postcoital single-dose nitrofurantoin therapy",
            "why": "Lower urinary tract infections (UTIs) present with dysuria, frequency, urgency, and suprapubic discomfort. They occur more frequently in women than in men because of a shorter urethra and favorable regional environment for bacterial growth."
          },
          {
            "t": "Switch from depot medroxyprogesterone to a diaphragm",
            "why": "Switching from depot medroxyprogesterone to a diaphragm (Choice D) or an oral contraceptive (Choice E) would not decrease this patient's risk for developing a UTI. Changing contraceptive methods may lead to unwanted adverse effects, such as breakthrough bleeding."
          },
          {
            "t": "Switch from depot medroxyprogesterone to an oral contraceptive",
            "why": "Switching from depot medroxyprogesterone to a diaphragm (Choice D) or an oral contraceptive (Choice E) would not decrease this patient's risk for developing a UTI. Changing contraceptive methods may lead to unwanted adverse effects, such as breakthrough bleeding."
          }
        ],
        "answer": 2,
        "explain": [
          "Lower urinary tract infections (UTIs) present with dysuria, frequency, urgency, and suprapubic discomfort.",
          "They occur more frequently in women than in men because of a shorter urethra and favorable regional environment for bacterial growth.",
          "Risk factors include the presence of a urinary catheter, anatomic genitourinary defects, diabetes mellitus, pregnancy, and frequent or recent sexual intercourse.",
          "Urinalysis will typically show bacteriuria, white blood cells, positive leukocyte esterase, and positive nitrites depending on the infectious organism.",
          "Treatment of uncomplicated UTIs typically consists of outpatient antibiotic management with trimethoprim-sulfamethoxazole, nitrofurantoin, or cephalexin.",
          "Preventive measures for recurrent UTIs include voiding immediately after coitus, oral hydration, and improvement of feminine hygiene practices to reduce the introduction of bacteria to the urethra.",
          "If these preventive measures fail, antibiotic prophylaxis with daily trimethoprim-sulfamethoxazole or postcoital single-dose nitrofurantoin is appropriate."
        ],
        "takeaway": "Recurrent UTIs linked to intercourse → single-dose postcoital antibiotic such as nitrofurantoin.",
        "concept": "**Educational objective.** Urinary tract infections (UTIs) present commonly in women with dysuria, frequency, urgency, and suprapubic discomfort. Preventive measures for recurrent UTIs include voiding immediately after coitus, oral hydration, and improvement in hygiene practices, along with potential prophylactic antibiotics if these more conservative measures are ineffective."
      },
      {
        "id": "cms-fm2-43",
        "topic": "Nephrology / NSAID edema",
        "stem": "A 42-year-old woman comes to the physician for a follow-up examination. She has had persistent right heel pain since taking a 5-mile walk 3 weeks ago. She has been treated with naproxen, a heel cushion, and exercises. The pain has persisted, and she had the onset of foot swelling 4 days ago. She has well-controlled type 1 diabetes mellitus and hypertension. Her only other medications are benazepril and insulin. Examination shows 1+ edema bilaterally to the midcalf.",
        "ask": "Which of the following is the most likely cause of the edema?",
        "options": [
          {
            "t": "Decreased cardiac output",
            "why": "Decreased cardiac output (Choice A) in congestive heart failure can cause lower extremity edema. However, this patient has no history of congestive heart failure, myocardial infarction, myocarditis, or other causes of decreased cardiac output."
          },
          {
            "t": "Idiopathic anaphylactoid reaction",
            "why": "Idiopathic anaphylactoid reaction (Choice B) presents with signs and symptoms similar to anaphylaxis, including urticaria, shortness of breath, wheezing, vomiting, oropharyngeal or facial swelling, and hypotension. Isolated lower extremity swelling would not be consistent with an anaphylactoid reaction."
          },
          {
            "t": "Impaired renal excretion of sodium",
            "why": "Naproxen is a nonsteroidal anti-inflammatory medication (NSAID) that is commonly used for mild to moderate pain management. It is nephrotoxic and can cause acute kidney injury, especially in patients with chronic kidney disease, volume depletion, or who are also taking diuretics or ACE inhibitors."
          },
          {
            "t": "Localized soft-tissue swelling",
            "why": "Localized soft-tissue swelling (Choice D) can occur with deep venous thrombosis, cellulitis, or an abscess. It would be unlikely to present bilaterally, as in this patient. Additionally, this statement describes an examination finding, not an underlying cause."
          },
          {
            "t": "Naproxen-induced hepatic toxicity",
            "why": "Naproxen-induced hepatic toxicity (Choice E) is rare and less common than nephrotoxicity. The hepatotoxicity induced by naproxen can present with cholestasis, hepatitis, and jaundice. Acetaminophen is a more common analgesic medication associated with hepatotoxicity and would be a better choice for pain control in this patient."
          }
        ],
        "answer": 2,
        "explain": [
          "Naproxen is a nonsteroidal anti-inflammatory medication (NSAID) that is commonly used for mild to moderate pain management.",
          "It is nephrotoxic and can cause acute kidney injury, especially in patients with chronic kidney disease, volume depletion, or who are also taking diuretics or ACE inhibitors.",
          "Acute kidney injury can manifest with decreased urine output, hypertension, and fluid overload with lower extremity edema.",
          "Laboratory tests typically show increased blood urea nitrogen, potassium, and creatinine, and they may also show derangements in sodium depending on the patient's volume status.",
          "The kidney is the main site for sodium and volume regulation, and acute kidney injury can result in impaired renal excretion of sodium.",
          "Sodium balance is a main driver of fluid balance.",
          "When excretion of sodium is impaired, hypervolemia and fluid retention can result, leading to lower extremity edema and, if severe, pulmonary edema.",
          "NSAIDs reduce the synthesis of prostaglandins, an action that impairs renal blood flow; combined with an ACE inhibitor, delivery of blood to the glomerulus may be substantially impaired."
        ],
        "takeaway": "NSAID plus ACE inhibitor in a diabetic → less renal sodium excretion and edema.",
        "concept": "**Educational objective.** NSAIDs can cause acute kidney injury, especially in patients with chronic kidney disease, volume depletion, or who are also taking diuretics or ACE inhibitors. The resultant impaired renal blood flow can decrease excretion of sodium leading to fluid retention and hypervolemia."
      },
      {
        "id": "cms-fm2-44",
        "topic": "Prevention / Lipid screening",
        "stem": "A 55-year-old man comes to the physician for a routine health maintenance examination. He is asymptomatic. He has no history of serious illness and takes no medications. His father has hypertension, and his mother has type 2 diabetes mellitus. The patient has smoked one and one-half packs of cigarettes daily for 35 years. He drinks four beers daily. He considers his alcohol consumption normal and states it has never caused him personal or work problems. He says he has never drunk alcohol in the morning to improve hangover symptoms. He eats a high-fat diet. He has a sedentary lifestyle. He is 180 cm (5 ft 11 in) tall and weighs 109 kg (240 lb); BMI is 34 kg/m². His temperature is 36.6°C (97.9°F), pulse is 82/min, respirations are 16/min, and blood pressure is 136/88 mm Hg. The remainder of the examination shows no abnormalities.",
        "ask": "Which of the following is the most appropriate screening test for this patient?",
        "options": [
          {
            "t": "Exercise stress test",
            "why": "Exercise stress testing (Choice A) is useful for the diagnosis of coronary artery disease but is a suboptimal screening test in asymptomatic patients. Lipid studies are a more reasonable initial screening test. Stress testing is generally reserved for patients with symptoms of angina."
          },
          {
            "t": "5-Hour glucose tolerance test",
            "why": "5-Hour glucose tolerance test (Choice B) may be a useful test for the diagnosis of diabetes mellitus. The USPSTF recommends screening for abnormal blood glucose or diabetes mellitus in patients aged 40 to 70 years who are overweight or obese. Currently, fasting blood glucose or hemoglobin A 1c measurements are more commonly used than glucose tolerance tests for initial screening. Additionally, glucose tolerance tests are generally conducted over 2-3 hours, though testing protocols have varied over time."
          },
          {
            "t": "Measurement of serum prostate-specific antigen concentration",
            "why": "Measurement of serum prostate-specific antigen concentration (Choice C) remains controversial. The USPSTF recommends discussion with the individual patient regarding the potential need for prostate cancer screening in patients aged 55 to 69 years. This is a C grade recommendation given that the potential risks of unnecessary and invasive testing may outweigh the benefits for many patients."
          },
          {
            "t": "Serum lipid studies",
            "why": "Increased serum concentrations of lipids, including low-density cholesterol, are associated with an increased risk for coronary artery disease. The United States Preventative Services Task Force (USPSTF) recommends screening for hyperlipidemia in all men over 35 years of age and in all women over 45 years of age who are at an increased risk for coronary artery disease."
          },
          {
            "t": "Ultrasonography to screen for abdominal aortic aneurysm",
            "why": "Ultrasonography to screen for abdominal aortic aneurysm (Choice E) is recommended by the USPSTF for men aged 65 to 75 years who have a history of smoking."
          }
        ],
        "answer": 3,
        "explain": [
          "Increased serum concentrations of lipids, including low-density cholesterol, are associated with an increased risk for coronary artery disease.",
          "The United States Preventative Services Task Force (USPSTF) recommends screening for hyperlipidemia in all men over 35 years of age and in all women over 45 years of age who are at an increased risk for coronary artery disease.",
          "Other risk factors for coronary artery disease include hypertension, type 2 diabetes mellitus, family history of coronary artery disease, and smoking.",
          "Optimization of serum lipids with pharmacologic treatment and lifestyle modification can reduce the risk for coronary artery disease and myocardial infarction.",
          "Statins remain the most appropriate pharmacotherapy for most patients with hyperlipidemia."
        ],
        "takeaway": "Middle-aged man with cardiac risk factors → screen with serum lipid studies.",
        "concept": "**Educational objective.** Hyperlipidemia is a modifiable risk factor for coronary artery disease. The United States Preventative Services Task Force recommends screening for hyperlipidemia in all men over 35 years of age and in all women over 45 years of age who are at an increased risk for coronary artery disease."
      },
      {
        "id": "cms-fm2-45",
        "topic": "Prevention / Smoking",
        "stem": "A 55-year-old man comes to the physician for a routine health maintenance examination. He is asymptomatic. He has no history of serious illness and takes no medications. His father has hypertension, and his mother has type 2 diabetes mellitus. The patient has smoked one and one-half packs of cigarettes daily for 35 years. He drinks four beers daily. He considers his alcohol consumption normal and states it has never caused him personal or work problems. He says he has never drunk alcohol in the morning to improve hangover symptoms. He eats a high-fat diet. He has a sedentary lifestyle. He is 180 cm (5 ft 11 in) tall and weighs 109 kg (240 lb); BMI is 34 kg/m². His temperature is 36.6°C (97.9°F), pulse is 82/min, respirations are 16/min, and blood pressure is 136/88 mm Hg. The remainder of the examination shows no abnormalities. Results of serum lipid studies are within the reference ranges. During a follow-up examination 2 weeks later, the patient's blood pressure is 138/88 mm Hg. Physical findings are unchanged.",
        "ask": "Which of the following historical findings represents the strongest mortality risk factor for this patient during the next 10 years?",
        "options": [
          {
            "t": "Blood pressure",
            "why": "Blood pressure (Choice A), specifically hypertension, high-fat diet (Choice B), sedentary lifestyle (Choice C), and weight (Choice E), particularly obesity, are all associated with an increased cardiovascular mortality risk. However, the relative risks of cardiovascular mortality for these risk factors are not as strong as for smoking. Physicians should discuss an overall plan to improve the patient's well-being through lifestyle modifications that address each modifiable risk factor, although smoking cessation is the most important first intervention."
          },
          {
            "t": "High-fat diet",
            "why": "Blood pressure (Choice A), specifically hypertension, high-fat diet (Choice B), sedentary lifestyle (Choice C), and weight (Choice E), particularly obesity, are all associated with an increased cardiovascular mortality risk. However, the relative risks of cardiovascular mortality for these risk factors are not as strong as for smoking. Physicians should discuss an overall plan to improve the patient's well-being through lifestyle modifications that address each modifiable risk factor, although smoking cessation is the most important first intervention."
          },
          {
            "t": "Sedentary lifestyle",
            "why": "Blood pressure (Choice A), specifically hypertension, high-fat diet (Choice B), sedentary lifestyle (Choice C), and weight (Choice E), particularly obesity, are all associated with an increased cardiovascular mortality risk. However, the relative risks of cardiovascular mortality for these risk factors are not as strong as for smoking. Physicians should discuss an overall plan to improve the patient's well-being through lifestyle modifications that address each modifiable risk factor, although smoking cessation is the most important first intervention."
          },
          {
            "t": "Smoking",
            "why": "Smoking is the strongest modifiable risk factor for coronary artery disease. The Framingham Heart Study found that smoking is associated with an approximately two-fold increase in morbidity and mortality from ischemic heart disease."
          },
          {
            "t": "Weight",
            "why": "Blood pressure (Choice A), specifically hypertension, high-fat diet (Choice B), sedentary lifestyle (Choice C), and weight (Choice E), particularly obesity, are all associated with an increased cardiovascular mortality risk. However, the relative risks of cardiovascular mortality for these risk factors are not as strong as for smoking. Physicians should discuss an overall plan to improve the patient's well-being through lifestyle modifications that address each modifiable risk factor, although smoking cessation is the most important first intervention."
          }
        ],
        "answer": 3,
        "explain": [
          "Smoking is the strongest modifiable risk factor for coronary artery disease.",
          "The Framingham Heart Study found that smoking is associated with an approximately two-fold increase in morbidity and mortality from ischemic heart disease.",
          "Increased cardiovascular risk is related to the duration of smoking and to the quantity of cigarettes smoked daily.",
          "Patients should be advised that it is never too late to stop smoking, as the increased cardiovascular risk associated with smoking begins to decline immediately upon smoking cessation.",
          "Cessation of smoking is therefore the most important measure for the prevention of coronary artery disease in this patient."
        ],
        "takeaway": "Smoking is the strongest modifiable mortality risk factor in this patient.",
        "concept": "**Educational objective.** Smoking is a significant modifiable risk factor for coronary artery disease. Smoking is associated with an approximately two-fold increase in morbidity and mortality from ischemic heart disease."
      },
      {
        "id": "cms-fm2-46",
        "topic": "Rheumatology / Hand osteoarthritis",
        "stem": "A 62-year-old woman comes to the physician because of a 9-month history of pain and swelling of her finger joints. Her pain increases with activity. She has had progressive stiffness in her fingers during the past 2 years. She has mild hypertension controlled with diet. She takes no medications. Her blood pressure is 138/90 mm Hg. Examination shows an asymmetric distribution of enlarged bony proximal and distal interphalangeal joints; some of the joints are tender to palpation, and passive range of motion is limited by pain. Grip strength is normal. The remainder of the examination shows no abnormalities.",
        "ask": "The most appropriate initial step in management is administration of which of the following?",
        "options": [
          {
            "t": "Acetaminophen",
            "why": "Acetaminophen is the most appropriate medication to administer to this patient who most likely has osteoarthritis (OA). Elderly patients commonly develop OA in the fingers, knees, and hips."
          },
          {
            "t": "Allopurinol",
            "why": "Allopurinol (Choice B) is used to lower the serum urate concentration in patients with a history of multiple gout attacks to prevent additional episodes. Chronic gout can result in joint destruction and chronic arthritis, but a preceding history of numerous acute gout episodes is usually present. This patient lacks these features."
          },
          {
            "t": "Gold",
            "why": "Gold (Choice C) used to be a treatment for RA, but because of its systemic toxicities, it is no longer a recommended therapy."
          },
          {
            "t": "Methotrexate",
            "why": "Methotrexate (Choice D) is a first-line treatment for RA. This patient does not have features of inflammatory arthritis."
          },
          {
            "t": "Prednisone",
            "why": "Prednisone (Choice E) is a viable treatment for acute gout episodes in patients who are unable to take NSAIDs or colchicine. It has little to no effect on OA and is associated with numerous adverse effects."
          }
        ],
        "answer": 0,
        "explain": [
          "Acetaminophen is the most appropriate medication to administer to this patient who most likely has osteoarthritis (OA).",
          "Elderly patients commonly develop OA in the fingers, knees, and hips.",
          "When present in the hands, the most commonly affected joints are the first carpometacarpal (CMC), distal interphalangeal (DIP), and proximal interphalangeal (PIP) joints, and physical examination findings often include Heberden or Bouchard nodes without active synovitis.",
          "The metacarpophalangeal (MCP) joints are not commonly affected, although when they are, the second and third MCP joints are most often involved.",
          "The characteristics of the pain are also important in differentiating OA from inflammatory arthritis such as rheumatoid arthritis (RA), which can also present in the sixth decade of life.",
          "OA pain tends to worsen throughout the day with continued use, whereas inflammatory pain tends to be worse in the morning and improve after about an hour of continual use.",
          "First-line treatment of OA includes acetaminophen.",
          "Other medications include nonsteroidal anti-inflammatory drugs (NSAIDs), although these must be avoided in patients with a history of gastrointestinal bleeding or chronic kidney disease.",
          "Topical NSAID preparations are another viable alternative that provide relief to some patients without the systemic effects of oral NSAIDs."
        ],
        "takeaway": "Bony DIP and PIP enlargement with pain on use → osteoarthritis; start acetaminophen.",
        "concept": "**Educational objective.** Osteoarthritis is a common condition leading to joint pain in elderly patients. When present in the hands, the most commonly affected joints are the first CMC, DIPs, and PIPs. First-line therapy is with acetaminophen, oral NSAIDs, or topical"
      },
      {
        "id": "cms-fm2-47",
        "topic": "Pediatrics / Lactose intolerance",
        "stem": "A 9-month-old girl is brought to the physician for a well-child examination. Two weeks ago, she had viral gastroenteritis; her symptoms lasted for 10 days and included low-grade fever, vomiting, and diarrhea. Her mother recently resumed feeding her daughter the cow milk-based formula she had been drinking before the illness. The infant's stools have continued to be watery and she has had \"a lot of gas.\" She is otherwise healthy, and her immunizations are up-to-date. Vital signs are within normal limits. Physical examination shows no abnormalities except for mild abdominal distention with increased bowel sounds. There are no palpable masses or organomegaly.",
        "ask": "Which of the following is the most likely explanation for this patient's current gastrointestinal symptoms?",
        "options": [
          {
            "t": "Bacterial enteritis",
            "why": "Bacterial enteritis (Choice A) such as Salmonella enteritis classically presents with mucosal inflammation and invasion, leading to nausea, vomiting, cramping, and diarrhea. Associated symptoms can include fever and bloody stools if the infection is severe or invasive. Symptoms are typically self-limited, with resolution beginning within 48 to 72 hours."
          },
          {
            "t": "Celiac disease",
            "why": "Celiac disease (Choice B) is an immunologic intolerance to the protein gliadin. Celiac disease typically presents with abdominal discomfort, bloating, nausea, and diarrhea following exposure to gluten, and may be associated with weight loss and dermatitis herpetiformis."
          },
          {
            "t": "Cow milk allergy",
            "why": "Cow milk allergy (Choice C) involves acute IgE-mediated allergic responses to various allergens in milk. A response typically occurs within minutes to hours of milk ingestion, but it may occasionally be delayed to days. Signs and symptoms of cow milk allergy include abdominal pain, nausea, vomiting, diarrhea, dysphagia, shortness of breath, wheezing, urticaria, skin flushing, palpitations, or other symptoms of allergic reaction. This patient's symptoms of isolated diarrhea and bloating after milk ingestion is more likely related to lactose intolerance. Milk protein allergy is a common cause of bloody stools in children."
          },
          {
            "t": "Lactose intolerance",
            "why": "Lactase catalyzes the breakdown of lactose (disaccharide) to galactose and glucose (monosaccharides) at the brush border of enterocytes. Deficiency of lactase may be induced by several mechanisms."
          },
          {
            "t": "Persistent viral gastroenteritis",
            "why": "Persistent viral gastroenteritis (Choice E) is unlikely and would present with nausea, vomiting, and diarrhea. It would not occur specifically following milk ingestion, such as in this patient."
          }
        ],
        "answer": 3,
        "explain": [
          "Lactase catalyzes the breakdown of lactose (disaccharide) to galactose and glucose (monosaccharides) at the brush border of enterocytes.",
          "Deficiency of lactase may be induced by several mechanisms.",
          "Primary lactase deficiency can occur after early childhood in some genetically predisposed children.",
          "Additionally, gastroenteritis or autoimmune disease may damage the intestinal brush border and lead to effective lactase deficiency.",
          "Individuals with lactose intolerance typically present with abdominal cramping, bloating, flatulence, and diarrhea after the ingestion of lactose-containing foods."
        ],
        "takeaway": "Watery stools and gas after gastroenteritis on cow milk formula → secondary lactose intolerance.",
        "concept": "**Educational objective.** Gastroenteritis or autoimmune disease may damage the intestinal brush border and lead to effective lactase deficiency, resulting in lactose intolerance. Individuals with lactose intolerance typically present with abdominal cramping, bloating, flatulence, and diarrhea after the ingestion of lactose-containing foods."
      },
      {
        "id": "cms-fm2-48",
        "topic": "Obesity / Bariatric surgery",
        "stem": "A 47-year-old woman comes to the physician to discuss weight loss. She has a 5-year history of hypertension and was recently diagnosed with type 2 diabetes mellitus. She has been overweight her entire life and gained approximately 9 kg (20 lb) after the birth of each of her three children. She has tried over-the-counter medications for weight loss and lost 18 kg (40 lb) on commercial diets but has been unable to keep the weight off. She is not following any particular diet at this time but she walks for 30 minutes three times weekly. Current medications are hydrochlorothiazide and metformin. Her father died of a myocardial infarction at the age of 52 years. She does not smoke cigarettes. She is 165 cm (5 ft 5 in) tall and weighs 104 kg (230 lb); BMI is 38 kg/m². Her temperature is 37°C (98.6°F), pulse is 84/min, respirations are 12/min, and blood pressure is 140/80 mm Hg. Examination shows no other abnormalities. Serum studies show:",
        "labs": [
          [
            "Glucose",
            "140 mg/dL",
            0
          ],
          [
            "Cholesterol, total",
            "225 mg/dL",
            0
          ],
          [
            "HDL-cholesterol",
            "50 mg/dL",
            0
          ],
          [
            "LDL-cholesterol",
            "120 mg/dL",
            0
          ],
          [
            "Triglycerides",
            "280 mg/dL",
            0
          ]
        ],
        "stem2": "A complete blood count and serum electrolyte concentrations are within the reference range. Liver and thyroid function tests show no abnormalities.",
        "ask": "Which of the following is most likely to be effective in achieving weight loss in this patient?",
        "options": [
          {
            "t": "Exercise program",
            "why": "Exercise program (Choice A) would be helpful in reducing this patient's cardiovascular risk but is unlikely to have any meaningful impact on her weight loss. Exercise is critical, though, to maintain weight loss once achieved."
          },
          {
            "t": "Gastric bypass",
            "why": "Gastric bypass is the intervention that is most likely to help this patient achieve weight loss. This patient has a BMI of 38 kg/m² in addition to hyperlipidemia, hypertension, and type 2 diabetes mellitus."
          },
          {
            "t": "Low-carbohydrate diet",
            "why": "A low-carbohydrate diet (Choice C) can help many patients achieve dramatic weight loss, but this patient has previously tried dieting and has regained all of her weight. She also has obesity-related complications and meets the criteria for bypass surgery. Similarly, a low-fat diet (Choice D) will help improve this patient's hyperlipidemia and may lead to some minor weight loss, but it is unlikely to result in the dramatic weight loss she requires to improve her health."
          },
          {
            "t": "Low-fat diet",
            "why": "A low-carbohydrate diet (Choice C) can help many patients achieve dramatic weight loss, but this patient has previously tried dieting and has regained all of her weight. She also has obesity-related complications and meets the criteria for bypass surgery. Similarly, a low-fat diet (Choice D) will help improve this patient's hyperlipidemia and may lead to some minor weight loss, but it is unlikely to result in the dramatic weight loss she requires to improve her health."
          },
          {
            "t": "Orlistat therapy",
            "why": "Orlistat therapy (Choice E) can sometimes be useful for individuals who are overweight or obese and do not have obesity-related complications. The medication interferes with dietary fat absorption. Its effectiveness is often limited as it is poorly tolerated by patients because of gastrointestinal adverse effects."
          }
        ],
        "answer": 1,
        "explain": [
          "Gastric bypass is the intervention that is most likely to help this patient achieve weight loss.",
          "This patient has a BMI of 38 kg/m² in addition to hyperlipidemia, hypertension, and type 2 diabetes mellitus.",
          "While exercise can help decrease cardiovascular risk, it infrequently has a meaningful effect on weight loss.",
          "Diet, on the contrary, is a highly effective tool for weight loss, but it is not uncommon for patients with prior weight loss from strict dieting to regain much of their weight over time.",
          "Criteria for gastric bypass surgery include a BMI over 40 kg/m², a BMI over 35 kg/m² with at least one obesity-related health complication, or a BMI over 30 kg/m² with uncontrolled diabetes mellitus or metabolic syndrome.",
          "This patient has three obesity-related complications and would be a good candidate for gastric bypass.",
          "There are many forms of gastric surgery for weight loss purposes including sleeve gastrectomy and biliopancreatic diversion with duodenal switch, although a Roux-en-Y gastric bypass is commonly used.",
          "All patients should receive psychological and nutritional counseling prior to the surgery, and patients must adhere to a strict diet prior to surgery.",
          "Following bypass, patients should be assessed yearly for nutritional deficiencies given their altered anatomy and abnormal absorption."
        ],
        "takeaway": "BMI over 35 with diabetes after failed diets → gastric bypass works best.",
        "concept": "**Educational objective.** Patients with a BMI over 40 kg/m², a BMI over 35 kg/m² with at least one obesity-related health complication, or a BMI over 30 kg/m² and uncontrolled diabetes mellitus or metabolic syndrome are candidates for gastric bypass. Bypass often results in dramatic weight reduction and improvement of health status, although strict adherence to a diet following surgery is necessary to prevent weight gain and complications such as dumping syndrome. All patients should be assessed for nutritional deficiencies, especially vitamin B 12 deficiency, yearly following surgery."
      },
      {
        "id": "cms-fm2-49",
        "topic": "Pharmacology / Amlodipine edema",
        "stem": "An asymptomatic 67-year-old woman comes to the physician for a follow-up visit. She has a 10-year history of type 2 diabetes mellitus and a 3-year history of hypertension. Her medications are glyburide, metoprolol, amlodipine, and fluoxetine. Her blood pressure is 136/86 mm Hg. The lungs are clear to auscultation. S1 and S2 are normal. The point of maximal impulse is at the fifth intercostal space at the midclavicular line. Examination of the lower extremities shows 2+ edema from the mid calf to the foot bilaterally. Sensation to pinprick and vibration is decreased over the feet. Laboratory studies show:",
        "labs": [
          [
            "Serum",
            "",
            0
          ],
          [
            "Urea nitrogen",
            "8 mg/dL",
            1
          ],
          [
            "Creatinine",
            "0.8 mg/dL",
            1
          ],
          [
            "Urine",
            "",
            0
          ],
          [
            "Glucose",
            "1+",
            1
          ],
          [
            "Protein",
            "trace",
            1
          ]
        ],
        "ask": "Which of the following is the most likely cause of this patient's edema?",
        "options": [
          {
            "t": "Adverse effect of medication",
            "why": "Amlodipine is a dihydropyridine calcium channel blocker that acts as an arterial vasodilator to decrease mean arterial pressure and is used in the management of hypertension. A common adverse effect of calcium channel blockers includes peripheral edema caused by the redistribution of intravascular fluid to the interstitial space."
          },
          {
            "t": "Congestive heart failure",
            "why": "Decreased cardiac output in congestive heart failure (Choice B) can cause lower extremity edema. However, this patient has no history of congestive heart failure, myocardial infarction, myocarditis, or other causes of decreased cardiac output."
          },
          {
            "t": "Deep venous thrombosis",
            "why": "Deep venous thrombosis (Choice C) can cause lower extremity swelling, erythema, and pain, but is typically unilateral. Bilateral deep venous thrombosis is less common, and this patient's painless bilateral lower extremity edema is more likely caused by a medication adverse effect."
          },
          {
            "t": "Lymphatic obstruction",
            "why": "Lymphatic obstruction (Choice D) causes lymphedema as a result of obstruction or excision of lymphatic channels, such as in cases of lymphoma, radiation, invasive parasitiasis, or after a lymph node dissection. It is typically localized to a single upper, single lower, or bilateral lower extremities and is an unlikely cause of this patient's lower extremity edema."
          },
          {
            "t": "Nephrotic syndrome",
            "why": "Nephrotic syndrome (Choice E) can cause fluid retention and lower extremity edema. However, nephrotic syndrome is characterized by significant proteinuria, which is not seen in this patient. Increased creatinine would also generally be expected."
          }
        ],
        "answer": 0,
        "explain": [
          "Amlodipine is a dihydropyridine calcium channel blocker that acts as an arterial vasodilator to decrease mean arterial pressure and is used in the management of hypertension.",
          "A common adverse effect of calcium channel blockers includes peripheral edema caused by the redistribution of intravascular fluid to the interstitial space.",
          "Typically, patients are euvolemic, and bilateral lower extremity edema is not caused by increased fluid retention or cardiac, hepatic, renal, or lymphatic dysfunction.",
          "Diuretics are unlikely to help patients with calcium channel blocker-induced lower extremity edema.",
          "Patients with this adverse effect are managed with a reduction in dose or switching to a different antihypertensive medication."
        ],
        "takeaway": "Bilateral ankle edema with normal heart, veins and kidneys on amlodipine → drug adverse effect.",
        "concept": "**Educational objective.** A common adverse effect of calcium channel blockers is bilateral lower extremity edema caused by the redistribution of fluid into the interstitial space. Patients with this adverse effect are managed with a reduction in dose or switching to a different antihypertensive medication."
      },
      {
        "id": "cms-fm2-50",
        "topic": "Ethics / Adolescent drug testing",
        "stem": "The mother of a 16-year-old boy telephones the physician to request drug screening during his annual examination. She suspects that he has been using drugs because his grades recently dropped, and she has heard rumors that some of his friends are using drugs. She says that she has not discussed her request with her son and asks the physician to perform the drug screening without her son's knowledge.",
        "ask": "Which of the following is the most appropriate course of action?",
        "options": [
          {
            "t": "Agree to testing to abide by the mother's wishes",
            "why": "The physician should not agree to testing simply to abide by the mother's wishes (Choice A), with or without written documentation of her request (Choice B), even if the physician does not plan on informing her of the results (Choice C). The patient must be informed if drug screening will be performed."
          },
          {
            "t": "Agree to testing after she faxes written documentation of her request to the office",
            "why": "The physician should not agree to testing simply to abide by the mother's wishes (Choice A), with or without written documentation of her request (Choice B), even if the physician does not plan on informing her of the results (Choice C). The patient must be informed if drug screening will be performed."
          },
          {
            "t": "Agree to testing but inform her that telling her the results would violate the physician-patient relationship",
            "why": "The physician should not agree to testing simply to abide by the mother's wishes (Choice A), with or without written documentation of her request (Choice B), even if the physician does not plan on informing her of the results (Choice C). The patient must be informed if drug screening will be performed."
          },
          {
            "t": "Do not agree to testing because her son is an emancipated minor and she cannot legally make such a request",
            "why": "There is no indication that this patient is an emancipated minor (Choice D). An emancipated minor is one who has legally attained adulthood before the typically designated age through circumstances including marriage, military service, living on their own, or managing their own financial affairs. Whether the patient is an emancipated minor or not, if the physician feels a drug screen is warranted, the patient should be made aware and be allowed to assent."
          },
          {
            "t": "Do not agree to testing unless her son agrees to the drug testing",
            "why": "It is unethical to test any patient for drugs unknowingly, particularly in an adolescent at the request of a parent. The physician should therefore not agree to perform testing unless the patient assents to it."
          }
        ],
        "answer": 4,
        "explain": [
          "It is unethical to test any patient for drugs unknowingly, particularly in an adolescent at the request of a parent.",
          "The physician should therefore not agree to perform testing unless the patient assents to it.",
          "Instead, the physician should encourage the patient's mother to discuss her son's school performance directly with him.",
          "The physician may also choose to open a discussion on substance abuse with the patient during their upcoming visit, beginning by inquiring about his attitudes toward drug use.",
          "If the patient does endorse substance abuse, disclosing this to his mother is still not appropriate as the physician is obligated to protect the patient's confidentiality, even though he is an adolescent.",
          "Exceptions to adolescent confidentiality are permitted in situations of child abuse, suicidality, homicidal ideation, certain cases related to sexually transmitted infections, mental health care, and, in some states, when a patient consents to an abortion.",
          "Discussing the patient's substance use habits with his parents unbeknownst to the patient is not appropriate.",
          "Each state has varying statutes regarding confidentiality; physicians should be familiar with the statutes in their areas."
        ],
        "takeaway": "Do not drug test a teen without his agreement, even if a parent asks.",
        "concept": "**Educational objective.** Drug screening should not be performed without a patient's agreement, even an adolescent at the request of a parent. Confidentiality must still be maintained, even for a minor, unless it applies to child abuse, suicidality, homicidal ideation, some cases of sexually transmitted infections, mental health care, and, in some states, when a patient consents to an abortion."
      }
    ]
  }
];
