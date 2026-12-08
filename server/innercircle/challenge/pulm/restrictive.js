'use strict';

// Inner Circle · Challenge · Pulmonology · Restrictive & Pulmonary Vascular (notes pp. 106-111).
// Row shape: see ../../challenge.js (NBME-level standard, Dec 2026).

module.exports = [
  {
    c: "sarcoid-cardiac", topic: "Sarcoidosis", page: 107, kind: "complication",
    stem: "A 39-year-old Black woman with pulmonary sarcoidosis diagnosed 2 years ago by mediastinal node biopsy has been well without treatment. She now reports two episodes of sudden lightheadedness, one of which made her sit down at work, and palpitations at night. She has no chest pain. Her mother had a pacemaker at age 70. Pulse is 46/min and regular, and blood pressure is 112/70 mm Hg. Lungs are clear.\nECG: PR interval 0.36 seconds with intermittent nonconducted P waves (second-degree block).\nEchocardiogram: normal left ventricular size, mild septal thinning, ejection fraction 50%.\nCalcium: 10.1 mg/dL.\nChest x-ray: stable bilateral hilar adenopathy.",
    options: ["Cardiac sarcoidosis", "Vasovagal syncope", "Lyme carditis", "Age-related conduction disease", "Hypercalcemia-induced arrhythmia"],
    why: [
      "Vasovagal syncope would be likely with a clear trigger and prodrome and a normal ECG.",
      "Lyme carditis is suspected after tick exposure with a rash in an endemic area.",
      "Age-related conduction disease would fit an elderly patient, not a 39-year-old.",
      "Arrhythmia from hypercalcemia would need a high calcium, which she does not have.",
    ],
    near: 4,
    closest: "Hypercalcemia is a classic sarcoid finding and can disturb cardiac conduction, but her calcium is normal. Granulomas in the conduction system cause AV block, and septal thinning on echo with heart block in a young patient with sarcoidosis points to cardiac involvement.",
    steps: [
      "She has known sarcoidosis, which can involve many organs beyond the lung.",
      "New AV block and presyncope in a young woman are unexpected.",
      "Sarcoidosis causes AV block and dilated or restrictive cardiomyopathy.",
      "Septal thinning with conduction disease suggests cardiac sarcoidosis.",
    ],
    reason: "Sarcoidosis is often asymptomatic in the lungs and may present with extrapulmonary disease. Cardiovascular manifestations include AV block and dilated or restrictive cardiomyopathy. Symptomatic organ involvement needs treatment, unlike asymptomatic disease.",
    clue: "New heart block and septal thinning in a young woman with sarcoidosis.",
    noise: [
      "Her mother's late-life pacemaker is not relevant to block at 39.",
      "Stable hilar adenopathy shows her lung disease is quiet, not that sarcoid is inactive elsewhere.",
    ],
    take: "AV block in a young patient with sarcoidosis: cardiac sarcoid.",
  },
  {
    c: "ph-group-2", topic: "Pulmonary hypertension", page: 108, kind: "next-step",
    stem: "A 71-year-old woman has 6 months of exertional dyspnea and ankle swelling. She has long-standing hypertension, type 2 diabetes and obesity. She sleeps on three pillows. Examination shows a loud P2, jugular venous distension, bibasilar crackles and pitting edema. A colleague has suggested starting sildenafil because the echo report mentions pulmonary hypertension.\nEchocardiogram: estimated pulmonary artery systolic pressure 58 mm Hg; left ventricular hypertrophy, ejection fraction 60%, severe diastolic dysfunction and a dilated left atrium; no significant valve disease.\nBNP: 820 pg/mL.\nSpirometry: normal.",
    options: ["Optimize left heart failure therapy", "Start a pulmonary vasodilator", "Ventilation-perfusion scan", "Right heart catheterization with vasoreactivity testing now", "Refer for lung transplant"],
    why: [
      "Pulmonary vasodilators are used for group 1 pulmonary arterial hypertension and can worsen pulmonary edema in left heart disease.",
      "A V/Q scan is used to look for CTEPH when there is no clear left heart cause.",
      "Catheterization is used when the diagnosis is unclear after echocardiography.",
      "Transplant is reserved for refractory pulmonary hypertension.",
    ],
    near: 1,
    closest: "Pulmonary vasodilators treat pulmonary arterial hypertension, but her echo shows left-sided heart disease (diastolic dysfunction, dilated left atrium) driving pressure back into the lungs. In group 2 disease, vasodilators can flood the lungs; the cause is treated by optimizing left ventricular function and volume status.",
    steps: [
      "Echocardiography is the first test for suspected pulmonary hypertension.",
      "Her echo shows left-sided heart disease (diastolic dysfunction, enlarged left atrium).",
      "This is group 2 pulmonary hypertension from left heart disease.",
      "Group 2 is managed by optimizing heart failure therapy and treating valve disease.",
    ],
    reason: "Pulmonary hypertension is classified by cause. Group 2 (left-sided heart disease) is diagnosed on echocardiography and treated by optimizing left ventricular function (heart failure therapy) and treating significant valve disease. Pulmonary vasodilators are for group 1 PAH.",
    clue: "PH with diastolic dysfunction, a dilated left atrium and high BNP.",
    noise: [
      "Obesity raises the possibility of OSA, which may coexist but is not the main driver here.",
      "Normal spirometry points away from group 3 lung disease.",
    ],
    take: "Pulmonary hypertension with left heart disease: treat the heart, not with vasodilators.",
  },
  {
    c: "cteph-surgery", topic: "Pulmonary hypertension", page: 108, kind: "escalation",
    stem: "A 52-year-old man had two pulmonary emboli 3 and 5 years ago. He has taken warfarin continuously for 3 years, with INRs in range. Over the past year his exertional dyspnea has worsened and he now has to stop after one flight of stairs, with ankle swelling. He has no lung disease and does not snore.\nEchocardiogram: dilated right ventricle, estimated PA systolic pressure 72 mm Hg, normal left ventricle.\nV/Q scan: multiple mismatched segmental perfusion defects in both lungs.\nRight heart catheterization: mean pulmonary artery pressure 44 mm Hg, normal wedge pressure.\nCT angiography: chronic organized thrombi with webs in the lobar and segmental arteries, surgically accessible.",
    options: ["Pulmonary thromboendarterectomy", "Switch warfarin to apixaban", "Add an inferior vena cava filter", "Systemic thrombolysis", "Start long-term oxygen only"],
    why: [
      "Switching anticoagulants is acceptable for convenience but does not remove organized clot.",
      "An IVC filter is used when anticoagulation is contraindicated or has failed with new emboli.",
      "Thrombolysis is used for acute massive PE; it does not dissolve chronic organized thrombus.",
      "Oxygen is supportive care; it does not treat the cause.",
    ],
    near: 1,
    closest: "Changing to a newer anticoagulant can seem like an upgrade, but anticoagulation only prevents new clot. His pressures are high because old clot has organized into the artery walls. Surgically accessible CTEPH is potentially cured by pulmonary thromboendarterectomy, with lifelong anticoagulation.",
    steps: [
      "Prior PE, worsening dyspnea and RV dilation suggest chronic thromboembolic pulmonary hypertension.",
      "A V/Q scan with mismatched defects and catheter confirmation support CTEPH (group 4).",
      "Anticoagulation prevents new clot but does not remove organized thrombus.",
      "Pulmonary thromboendarterectomy is curative for surgically accessible disease.",
    ],
    reason: "Group 4 pulmonary hypertension (CTEPH) is evaluated with V/Q scanning and pulmonary angiography. Management is pulmonary thromboendarterectomy surgery (curative) plus anticoagulation; refractory PH is referred for lung transplant.",
    clue: "PH progressing despite anticoagulation with accessible organized thrombi.",
    noise: [
      "His in-range INRs show anticoagulation has not failed; the problem is old clot.",
      "No snoring or lung disease lowers concern for group 3 causes.",
    ],
    take: "CTEPH: pulmonary thromboendarterectomy is potentially curative.",
  },
  {
    c: "hp-acute-recurrent", topic: "Hypersensitivity pneumonitis", page: 107, kind: "diagnosis",
    stem: "A 35-year-old man has had three bouts of fever, chills, dry cough and breathlessness over 4 months. Each began on a Monday evening and settled by Wednesday without treatment; urgent care gave him antibiotics twice. He works in a factory that uses a large water-cooled machining system, where he cleans the coolant tanks every Monday. A coworker has similar symptoms. He does not smoke and has no pets. Between episodes he feels normal and his examination is normal.\nDuring an episode: temperature 38.6 C, white cell count 13,200/mm3, SpO2 92%.\nChest x-ray during an episode: scattered micronodular interstitial opacities.",
    options: ["Acute hypersensitivity pneumonitis", "Recurrent community-acquired pneumonia", "Occupational asthma", "Sarcoidosis", "Influenza"],
    why: [
      "Bacterial pneumonia would be likely with lobar consolidation and a response only to antibiotics, not resolution within 1-2 days.",
      "Occupational asthma causes wheeze and airflow obstruction, not fever and interstitial nodules.",
      "Sarcoidosis typically gives hilar adenopathy and does not flare in 1-2 day cycles.",
      "Influenza would not recur after each weekly exposure.",
    ],
    near: 1,
    closest: "Fever, leukocytosis and infiltrates suggest pneumonia, and he did get antibiotics. But each bout settles within 1-2 days on its own, recurs after the same weekly task, and shows micronodular opacities, which points to an immune reaction to an inhaled antigen (here, contaminated coolant mist).",
    steps: [
      "Episodes of fever, cough and dyspnea begin hours after the same exposure.",
      "Each episode resolves in 1-2 days without specific therapy.",
      "Chest x-ray shows micronodular interstitial opacities.",
      "Recurrent, self-resolving episodes tied to an inhaled antigen are acute hypersensitivity pneumonitis.",
    ],
    reason: "Acute hypersensitivity pneumonitis causes abrupt fever, chills, cough, dyspnea and leukocytosis after exposure to an inhaled antigen (mold, animal protein). Episodes are recurrent and self-resolving within 1-2 days, unlike infections, with scattered micronodular opacities. Removing the exposure resolves acute disease.",
    clue: "Flu-like illness after every Monday tank cleaning, gone by Wednesday.",
    noise: [
      "Antibiotics seemed to work only because the episodes end on their own.",
      "A coworker with similar symptoms supports a shared workplace exposure, not contagion.",
    ],
    take: "Recurrent, self-limited febrile episodes after an exposure: acute HP.",
  },
  {
    c: "ild-exertional-hypoxemia", topic: "Interstitial lung disease", page: 106, kind: "interpretation",
    stem: "A 68-year-old woman with idiopathic pulmonary fibrosis is assessed for oxygen. She becomes very breathless walking to her mailbox. At rest, her SpO2 is 94% on room air. During a 6-minute walk test, her SpO2 falls to 82% and her heart rate rises to 118/min. Her husband, who has COPD and uses home oxygen, worries that oxygen could make her 'retain CO2' as his doctor warned him. She has fine bibasilar crackles and clubbing. She has no orthopnea or leg swelling. She stopped going to her weekly choir practice because she cannot finish a song without stopping for breath.\nResting arterial blood gas: pH 7.44, PaCO2 35 mm Hg, PaO2 68 mm Hg.\nPFTs: FEV1/FVC 88%, TLC 62% of predicted, DLCO 38% of predicted.",
    options: ["Exertional hypoxemia without hypercapnia", "Chronic hypercapnic respiratory failure", "Obstructive airflow limitation", "Normal gas exchange at rest and exercise", "Hypoxemia from hypoventilation"],
    why: [
      "Chronic hypercapnia typically occurs in advanced COPD or hypoventilation syndromes, with a raised PaCO2 and bicarbonate.",
      "Obstruction would show an FEV1/FVC below 70%.",
      "Normal gas exchange would not fall to 82% on walking.",
      "Hypoventilation would raise the PaCO2 with a normal A-a gradient.",
    ],
    near: 1,
    closest: "Her husband's COPD makes CO2 retention a natural worry, but ILD behaves differently. Her PaCO2 is low-normal because she breathes fast; the defect is diffusion across a thickened interstitium, which shows as a low DLCO and desaturation during exercise, so ambulatory oxygen is appropriate.",
    steps: [
      "Her PFTs show restriction with a markedly reduced DLCO.",
      "Diffusion limitation worsens when exercise shortens capillary transit time.",
      "Her PaCO2 is low-normal, so she is not retaining CO2.",
      "In ILD, exertional hypoxemia is more characteristic than hypercapnia.",
    ],
    reason: "In interstitial lung disease, hypoxemia, especially with exertion, is more characteristic than hypercapnia (unlike COPD). PFTs show restriction with a reduced DLCO.",
    clue: "Desaturation on walking with a low-normal PaCO2 and low DLCO.",
    noise: [
      "Her husband's experience with COPD does not apply to her disease.",
      "Resting saturation of 94% hides the exertional problem.",
    ],
    take: "ILD: exertional hypoxemia, not CO2 retention.",
  },
];
