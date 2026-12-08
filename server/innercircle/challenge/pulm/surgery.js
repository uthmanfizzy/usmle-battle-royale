'use strict';

// Inner Circle · Challenge · Pulmonology · Chest Surgery & Trauma (notes pp. 153-161).
// Row shape: see ../../challenge.js (NBME-level standard, Dec 2026).

module.exports = [
  {
    c: "small-hemothorax-drain", topic: "Hemothorax", page: 158, kind: "complication",
    stem: "A 45-year-old man fell from a ladder 3 days ago and fractured three left ribs. He was admitted for pain control. A small left hemothorax seen on the initial CT was managed with observation because he was stable and comfortable. He now has fever to 38.4 C, worsening left chest pain and breathlessness. Blood pressure is 128/76 mm Hg and pulse 106/min. There is dullness at the left base. He has been coughing more since yesterday but has no purulent sputum. He received prophylactic enoxaparin and has no leg swelling.\nWhite cell count: 16,800/mm3.\nHemoglobin: 12.6 g/dL (stable).\nChest CT: a loculated left pleural collection with an enhancing pleural rim and gas bubbles.",
    options: ["Empyema from an undrained hemothorax", "Hospital-acquired pneumonia alone", "Pulmonary embolism with infarction", "Ongoing intrathoracic bleeding", "Postoperative atelectasis"],
    why: [
      "Pneumonia alone would be likely with a lung infiltrate and no infected pleural collection.",
      "PE with infarction would be suspected with sudden pleuritic pain and a wedge-shaped opacity.",
      "Ongoing bleeding would show a falling hemoglobin and hemodynamic change.",
      "Atelectasis is likely on postoperative day 2-3 with linear opacities and no fever spike or collection.",
    ],
    near: 1,
    closest: "Pneumonia is common after rib fractures from splinting, but the CT shows a loculated pleural collection with an enhancing rim and gas: infected pleural fluid. Blood left in the pleural space clots and can become infected or trap the lung, which is why a hemothorax, however small, should be drained.",
    steps: [
      "He had a small hemothorax that was not drained.",
      "Blood in the pleural space clots if not evacuated.",
      "Retained blood can become infected (empyema) or cause a trapped lung.",
      "A loculated, rim-enhancing collection with gas and fever indicates empyema.",
    ],
    reason: "A hemothorax, however small, must always be drained because blood in the pleural cavity clots if not evacuated, resulting in a trapped lung or an empyema. Tube thoracostomy is placed in the 4th-5th intercostal space at the midaxillary line.",
    clue: "Fever and an infected loculated collection where a small hemothorax was left.",
    noise: [
      "A stable hemoglobin argues against new bleeding.",
      "Rib fractures explain the pain but not the infected collection.",
    ],
    take: "Always drain a hemothorax; retained blood causes empyema or trapped lung.",
  },
  {
    c: "delayed-diaphragm-hernia", topic: "Diaphragmatic rupture", page: 160, kind: "diagnosis",
    stem: "A 12-year-old girl has had 3 weeks of intermittent left upper abdominal pain after meals, early fullness and two episodes of vomiting. Fourteen months ago she was a restrained back-seat passenger in a car crash and was observed overnight for a seatbelt bruise; she was discharged without imaging. She is otherwise healthy. Abdominal examination is soft with mild left upper quadrant tenderness. Breath sounds are reduced at the left base and bowel sounds are heard in the lower left chest.\nChest x-ray: an air-filled loop above an indistinct left hemidiaphragm, with the heart shifted slightly right.",
    options: ["Traumatic diaphragmatic hernia", "Congenital diaphragmatic hernia", "Left lower lobe pneumonia", "Gastric volvulus from a hiatal hernia", "Diaphragmatic paralysis"],
    why: [
      "A congenital hernia typically presents at birth with severe respiratory distress and a scaphoid abdomen.",
      "Pneumonia would be likely with fever, cough and consolidation rather than air-filled loops.",
      "A hiatal hernia would show a mass behind the heart, not through the left hemidiaphragm, and is unusual in children.",
      "Paralysis gives an elevated but intact hemidiaphragm without bowel in the chest.",
    ],
    near: 1,
    closest: "A congenital diaphragmatic hernia also puts bowel in the left chest, but it usually causes severe distress in the newborn. This girl was healthy until a crash 14 months ago; traumatic diaphragm injuries, especially in children, can be silent at first and present months to years later as the defect enlarges.",
    steps: [
      "Blunt trauma can tear the diaphragm, especially on the left.",
      "Some patients, especially children, have no symptoms initially.",
      "The defect can enlarge over months to years, letting bowel herniate.",
      "Bowel sounds in the chest, an air-filled loop above the diaphragm and mediastinal shift fit a traumatic hernia.",
    ],
    reason: "Some patients (especially children) with traumatic diaphragmatic injury initially have no symptoms and present months to years later after progressive expansion of the defect. X-ray signs include a nasogastric tube or bowel in the chest, mediastinal shift away and an elevated hemidiaphragm; CT confirms, and most need surgery.",
    clue: "Bowel in the left chest a year after a car crash.",
    noise: [
      "Discharge without imaging after the crash explains how the injury was missed.",
      "Postprandial pain reflects intermittent obstruction of herniated stomach or bowel.",
    ],
    take: "Bowel in the chest months after blunt trauma: delayed traumatic diaphragmatic hernia.",
  },
  {
    c: "atelectasis-escalation", topic: "Postoperative atelectasis", page: 156, kind: "escalation",
    stem: "A 70-year-old woman is on day 2 after an open right hemicolectomy. She developed hypoxemia yesterday and chest x-ray showed bibasilar atelectasis. She has a weak dry cough and minimal secretions. She was started on incentive spirometry and continuous positive airway pressure by mask 8 hours ago. Despite CPAP at 8 cm H2O, she is becoming more tired and drowsy, with shallow breaths. Her pain is controlled. She has no history of lung disease.\nArterial blood gas on CPAP with FiO2 50%: pH 7.29, PaCO2 56 mm Hg, PaO2 62 mm Hg.\nRespiratory rate: 30/min.\nChest x-ray: persistent bibasilar collapse, no new infiltrate or effusion.",
    options: ["Switch to BiPAP and escalate if she fails", "Continue CPAP and recheck tomorrow", "Chest physiotherapy and suctioning only", "Bronchoscopy for a mucus plug", "Increase incentive spirometry to every 15 minutes"],
    why: [
      "Continuing CPAP is appropriate when oxygenation and ventilation are improving.",
      "Chest physiotherapy and suctioning are used for patients with copious secretions.",
      "Bronchoscopy is considered for lobar collapse from a plug that fails conservative measures.",
      "Incentive spirometry helps prevention, but she is too tired to use it effectively.",
    ],
    near: 1,
    closest: "CPAP is effective for atelectasis in patients with minimal secretions, and she started on it appropriately. But she is now tiring with a rising PaCO2: CPAP stents the airways but does not assist ventilation. When it is not enough, escalation to BiPAP or invasive ventilation is required.",
    steps: [
      "Atelectasis with minimal secretions is treated with CPAP.",
      "She is now hypercapnic and acidotic, with fatigue and drowsiness.",
      "CPAP may stent the airways but does not support ventilation.",
      "Insufficient ventilation on CPAP calls for BiPAP or invasive positive pressure ventilation.",
    ],
    reason: "Once atelectasis develops, it can be treated with CPAP to open collapsed alveoli, most effective with minimal secretions; copious secretions need chest physiotherapy and suctioning. CPAP may stent the airways open, but if this does not promote adequate ventilation, escalation to BiPAP or invasive positive pressure ventilation may be required.",
    clue: "Rising PaCO2 and fatigue despite CPAP for postoperative atelectasis.",
    noise: [
      "Controlled pain removes splinting as an easy fix.",
      "No new infiltrate makes pneumonia less likely.",
    ],
    take: "Atelectasis failing CPAP with rising CO2: escalate to BiPAP or intubation.",
  },
  {
    c: "preop-copd-exacerbation", topic: "Preoperative pulmonary risk", page: 154, kind: "priority",
    stem: "A 67-year-old man is scheduled for an elective laparoscopic cholecystectomy tomorrow for recurrent biliary colic; he has no current abdominal pain. At his preoperative visit he reports 5 days of increased dyspnea, more sputum that has turned yellow-green, and nighttime wheeze. He has COPD and quit smoking 6 months ago. He also has sleep apnea and uses CPAP. Temperature is 37.4 C and SpO2 91% on room air (his usual is 95%). He has diffuse expiratory wheeze. His surgeon is keen to proceed because the operating list is full for the next month. He is anxious to get the operation done before his daughter's wedding in 6 weeks.\nWhite cell count: 10,800/mm3.\nChest x-ray: hyperinflation, no infiltrate.",
    options: ["Postpone surgery and treat the exacerbation", "Proceed with surgery tomorrow as planned", "Proceed with a single dose of IV steroids before induction", "Cancel surgery permanently", "Proceed but stop his CPAP after surgery"],
    why: [
      "Proceeding would only be acceptable if the surgery were urgent, which elective biliary colic is not.",
      "A pre-induction steroid dose does not adequately treat an active exacerbation.",
      "Permanent cancellation is not needed; the surgery can be rescheduled once he recovers.",
      "Stopping CPAP after surgery increases respiratory risk in sleep apnea.",
    ],
    near: 2,
    closest: "A dose of steroids at induction may seem a reasonable compromise, but he has an active COPD exacerbation with purulent sputum and hypoxemia. Elective surgery is postponed until it is treated and lung function returns to baseline, reducing postoperative pulmonary complications.",
    steps: [
      "COPD, sleep apnea and heart failure are major risks for postoperative pulmonary complications.",
      "He has an active COPD exacerbation (dyspnea, purulent sputum, hypoxemia).",
      "Before elective surgery, these conditions should be optimized.",
      "Elective surgery is postponed and the exacerbation treated.",
    ],
    reason: "Patients with COPD, smoking, sleep apnea or heart failure are at greatest risk for postoperative pulmonary complications. Before an elective procedure, these conditions should be optimized, including smoking cessation (ideally more than 4 weeks before) and treatment of any heart failure or COPD exacerbation.",
    clue: "Active COPD exacerbation the day before elective surgery.",
    noise: [
      "Quitting smoking 6 months ago is good and meets the 4-8 week guidance.",
      "His sleep apnea is treated with CPAP, which should continue after surgery.",
    ],
    take: "COPD exacerbation before elective surgery: postpone and treat first.",
  },
  {
    c: "flail-contusion-failure", topic: "Flail chest", page: 157, kind: "complication",
    stem: "A 52-year-old man was crushed under a fallen pallet at work 6 hours ago. He has fractures of ribs 4-7 on the right, each broken in two places, with paradoxical movement of that segment. He received a chest tube for a small pneumothorax and has an epidural for pain, which now controls it well. Despite this, his breathing has worsened over the last 2 hours. Respiratory rate is 36/min, pulse 118/min and blood pressure 134/82 mm Hg.\nArterial blood gas on 60% oxygen: pH 7.31, PaCO2 49 mm Hg, PaO2 58 mm Hg.\nChest x-ray: patchy opacity underlying the fractured ribs; chest tube in place, lung expanded.",
    options: ["Pulmonary contusion beneath the flail segment", "Recurrent tension pneumothorax on the injured side", "Inadequate analgesia", "Massive hemothorax", "Fat embolism syndrome"],
    why: [
      "A tension pneumothorax would cause hypotension and absent breath sounds; his lung is expanded with a working tube.",
      "Inadequate analgesia would be suspected with uncontrolled pain, but his epidural is working well.",
      "A massive hemothorax would show a large effusion and shock.",
      "Fat embolism would typically appear 24-72 hours after long-bone fractures with petechiae.",
    ],
    near: 2,
    closest: "Pain causing splinting is a common reason for respiratory decline after rib fractures, but his epidural is working. The force that produced the flail segment bruised the lung beneath it: patchy opacity under the fractures, with hemorrhage and edema impairing oxygenation, while the work of breathing tires him toward respiratory failure.",
    steps: [
      "Flail chest needs extreme blunt force.",
      "This force usually injures the underlying lung, causing pulmonary contusion.",
      "Contusion appears as infiltrates under the rib fractures and impairs oxygen diffusion.",
      "Increased work of breathing with poor oxygenation leads to fatigue and respiratory failure.",
    ],
    reason: "The extreme blunt force needed to create flail chest typically injures the underlying lung, causing pulmonary contusion (infiltrates under the rib fractures) that decreases oxygen diffusion through alveolar hemorrhage and edema. Patients must breathe harder, and the combination of high work of breathing and poor oxygenation causes many to fatigue and need mechanical ventilation.",
    clue: "Worsening hypoxemia with patchy opacity under a flail segment despite good analgesia.",
    noise: [
      "His blood pressure is stable, which argues against major bleeding or tension.",
      "The chest tube has done its job, with the lung expanded.",
    ],
    take: "Flail chest worsening despite analgesia: underlying pulmonary contusion, may need ventilation.",
  },
];
