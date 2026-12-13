'use strict';

module.exports = [
  {
    c: "escalation-in-hypoxemic-pneumonia",
    topic: "Escalation in hypoxemic pneumonia",
    kind: "escalation",
    page: 1053,
    exp: "p26_0",
    stem: "A 34-year-old with newly diagnosed HIV has three weeks of worsening shortness of breath and dry cough. The CD4 count is 56/µL. A radiograph obtained early in the illness was read as normal, but CT now shows diffuse bilateral ground-glass changes. Pneumocystis pneumonia is confirmed and targeted treatment was started this morning. The patient speaks in full sentences at rest and improves with supplemental oxygen. Before oxygen was given, a room-air arterial sample showed a PaO2 of 66 mm Hg and an alveolar-arterial oxygen gradient of 39 mm Hg. Which additional treatment is indicated on the basis of these measurements?",
    options: [
      "Early adjunctive systemic corticosteroids",
      "Continue antimicrobial treatment alone regardless of oxygen measurements",
      "Delay anti-inflammatory treatment until mechanical ventilation",
      "Add a loop diuretic for presumed heart failure",
      "Replace acute treatment with prophylaxis"
    ],
    why: [
      "Antimicrobial treatment without adjunctive steroids is appropriate when room-air oxygenation is above the severity threshold and the gradient is low.",
      "Mechanical ventilation may be required for refractory failure, but waiting for it misses the benefit of early intervention.",
      "Diuresis would be appropriate if the pulmonary findings reflected elevated cardiac filling pressures.",
      "Secondary prophylaxis is used after the acute infection has been treated."
    ],
    steps: [
      "Assess severity using the room-air measurements.",
      "Compare PaO2 and the alveolar-arterial gradient with the treatment thresholds.",
      "Add anti-inflammatory therapy early during antimicrobial treatment."
    ],
    noise: [
      "Speaking comfortably on oxygen does not erase clinically important impairment measured on room air."
    ],
    near: 1,
    closest: "Treatment alone can be sufficient for mild disease, but both severity criteria are met here.",
    clue: "Room-air PaO2 is below 70 mm Hg and the gradient is at least 35 mm Hg.",
    reason: "In HIV-associated Pneumocystis pneumonia, either room-air threshold supports early adjunctive corticosteroids to reduce inflammatory respiratory deterioration.",
    take: "Judge oxygenation before supplementation when applying severity criteria."
  },
  {
    c: "odynophagia-that-fails-initial-treatment",
    topic: "Odynophagia that fails initial treatment",
    kind: "next-step",
    page: 1075,
    exp: "p48_0",
    stem: "A man with advanced HIV and a CD4 count of 28/µL initially had white removable plaques on his tongue and painful swallowing. He has now completed eight days of correctly dosed fluconazole with documented adherence. The oral lesions have disappeared but swallowing remains severely painful, and he has lost weight because even liquids hurt. He has no exertional chest discomfort or hematemesis. A prior episode of CMV retinitis improved with treatment. His clinician considers viral ulceration, resistant Candida and a noninfectious ulcer. Which next investigation is most likely to distinguish these possibilities?",
    options: [
      "Upper endoscopy with directed tissue sampling",
      "Continue the same empiric antifungal course without evaluation",
      "Repeat inspection of the oral cavity alone",
      "Order esophageal manometry as the first study",
      "Obtain a serum CMV antibody level as definitive proof"
    ],
    why: [
      "Continued empiric therapy is reasonable when swallowing symptoms improve promptly, which has not happened here.",
      "Oral examination helps identify thrush but cannot determine the cause of persistent esophageal ulceration.",
      "Manometry is used for suspected motility disorders after structural or mucosal disease is addressed.",
      "Serology can show previous exposure but would not establish tissue-invasive esophagitis."
    ],
    steps: [
      "Identify adequate initial treatment and lack of esophageal response.",
      "Separate improving oral thrush from persistent deep mucosal pain.",
      "Obtain evidence that can distinguish different ulcerative processes."
    ],
    noise: [
      "Oral improvement confirms that one component responded but does not settle the esophageal diagnosis."
    ],
    near: 1,
    closest: "Unchanged severe pain after an appropriate trial argues against simply continuing the same strategy.",
    clue: "Symptoms persist despite resolution of visible thrush and more than a week of treatment.",
    reason: "Endoscopic visualization with targeted biopsy can distinguish fungal plaques, CMV or HSV ulcers and alternative causes. Prior retinitis raises suspicion without proving recurrence in another organ.",
    take: "Reassess the cause when an expected clinical response fails to occur."
  }
];
