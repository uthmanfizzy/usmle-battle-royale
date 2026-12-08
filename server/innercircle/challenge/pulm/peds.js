'use strict';

// Inner Circle · Challenge · Pulmonology · Pediatric Pulmonology (notes pp. 145-153).
// Row shape: see ../../challenge.js (NBME-level standard, Dec 2026).

module.exports = [
  {
    c: "fb-respiratory-distress", topic: "Foreign body aspiration", page: 147, kind: "priority",
    stem: "A 22-month-old girl was eating popcorn on the sofa with her older brother when she suddenly began coughing and gagging. Twenty minutes later she is brought in with fast breathing and intercostal retractions. Respiratory rate is 52/min and SpO2 91% on room air. She is crying and can still make sounds. Breath sounds are reduced over the right lung with a monophonic wheeze, and the right chest is hyperresonant. She had a mild cold last week. Her mother asks for a chest x-ray first, as her older son had one for pneumonia. She has no fever.\nChest x-ray: hyperinflated right lung with mediastinal shift to the left.",
    options: ["Bronchoscopy to remove the object", "Back blows and chest thrusts", "Nebulized albuterol", "Oral antibiotics for pneumonia", "CT of the chest"],
    why: [
      "Back blows and chest thrusts are used for a complete obstruction in an infant who cannot cry or breathe.",
      "Albuterol would be used for asthma or bronchiolitis, not a lodged object.",
      "Antibiotics would be considered for pneumonia, which is less likely with a sudden choking onset.",
      "CT is sometimes used in an asymptomatic child with a normal x-ray, not in a child with respiratory distress.",
    ],
    near: 1,
    closest: "Back blows and chest thrusts are first aid for a choking infant who cannot cry, cough or breathe. She is crying and moving air, so the obstruction is partial and below the larynx; blind maneuvers could move the object and make it complete. She needs bronchoscopic removal.",
    steps: [
      "A sudden choking episode while eating suggests foreign body aspiration.",
      "Focal decreased breath sounds, monophonic wheeze and hyperinflation localize it to the right bronchus.",
      "She is in respiratory distress but has a partial airway obstruction.",
      "The next step for a child in respiratory distress from foreign body aspiration is bronchoscopy.",
    ],
    reason: "Foreign body aspiration presents with a choking event and sudden cough; most objects end up in the right mainstem bronchus. Focal wheeze, decreased breath sounds and hyperinflation with mediastinal shift toward the unaffected side are typical. The next step for a child in respiratory distress is bronchoscopic removal.",
    clue: "Sudden choking on popcorn with unilateral hyperinflation and distress.",
    noise: [
      "Last week's cold does not explain a sudden focal finding.",
      "The x-ray supports the diagnosis but a normal film would not have excluded it.",
    ],
    take: "Child in distress after foreign body aspiration: bronchoscopy.",
  },
  {
    c: "nrds-apnea-sequence", topic: "Neonatal respiratory distress syndrome", page: 148, kind: "sequence",
    stem: "A boy is born at 27 weeks to a mother who did not receive antenatal steroids. At 1 minute he is limp and gasping with a heart rate of 90/min. The team dries and stimulates him and places a pulse oximeter. He is still gasping without effective breathing. A colleague suggests giving surfactant immediately because he is so premature, and another suggests nasal CPAP straight away. The delivery followed preterm labor that progressed too quickly for transfer. Amniotic fluid was clear, and there was no maternal fever or prolonged rupture of membranes. The neonatal team is present at delivery and all equipment is ready.\nPreductal SpO2: 52%.\nTemperature: 36.4 C on a radiant warmer.\nBlood glucose: 48 mg/dL.",
    options: ["Bag-mask ventilation, then intubate if apnea continues", "Nasal CPAP with PEEP of 5 cm H2O", "Surfactant given through a thin catheter before any breaths", "Immediate chest compressions", "Inhaled nitric oxide"],
    why: [
      "Nasal CPAP is used for an infant with RDS who is breathing spontaneously, without apnea or gasping.",
      "Surfactant is considered once breathing is supported, not as the first step in a gasping infant.",
      "Compressions are started when the heart rate stays below 60/min despite effective ventilation.",
      "Nitric oxide is for persistent pulmonary hypertension, not initial resuscitation.",
    ],
    near: 1,
    closest: "Nasal CPAP is the first-line treatment for a premature infant with RDS who is breathing on his own. This baby is gasping without effective breaths, so he needs bag-mask ventilation; if apnea continues, he is intubated (with compressions only if needed) and surfactant is considered.",
    steps: [
      "Premature infants have surfactant deficiency and are at risk of RDS.",
      "The first question is whether the infant has apnea or gasping.",
      "Gasping or apnea calls for bag-valve-mask ventilation.",
      "Continued apnea leads to intubation, chest compressions if indicated, and surfactant.",
    ],
    reason: "Management of neonatal RDS: if there is apnea or gasping, bag-valve-mask ventilation, then intubation if apnea continues (with chest compressions as indicated and surfactant considered). Without apnea, noninvasive positive airway pressure (CPAP with PEEP 3-8 cm H2O) and surfactant, ideally early.",
    clue: "Extremely premature infant who is gasping with a heart rate of 90.",
    noise: [
      "Lack of antenatal steroids raises his RDS risk but does not change the first step.",
      "A heart rate of 90/min is low but not low enough for compressions before ventilation.",
    ],
    take: "Gasping or apneic neonate: bag-mask, then intubate if apnea continues.",
  },
  {
    c: "neonatal-polycythemia", topic: "Neonatal polycythemia", page: 149, kind: "complication",
    stem: "A boy is born at 38 weeks to a mother with poorly controlled pregestational diabetes who smoked throughout pregnancy. His birth weight is at the 96th percentile. Two hours after birth he is plethoric and ruddy, jittery, breathing fast with mild grunting, and his hands and feet are bluish. Heart examination is normal with no murmur. Lungs are clear on auscultation. He was born vaginally after an uncomplicated labor with Apgar scores of 7 and 9. There was no maternal fever, and membranes ruptured 2 hours before delivery. His mother had good prenatal care apart from her glucose control.\nCentral venous hematocrit: 69%.\nBlood glucose: 32 mg/dL.\nSpO2: 92% on room air.\nChest x-ray: mild vascular congestion, normal heart size.",
    options: ["Polycythemia from intrauterine hypoxia", "Transient tachypnea of the newborn", "Cyanotic congenital heart disease with right-to-left shunt", "Neonatal sepsis", "Persistent pulmonary hypertension"],
    why: [
      "TTN fits a term cesarean baby with perihilar streaking and normal blood counts.",
      "Cyanotic heart disease would be likely with a murmur, an abnormal heart shadow and cyanosis unresponsive to oxygen.",
      "Sepsis is suspected with fever or instability and maternal infection risk factors.",
      "PPHN would show a large pre-post ductal saturation gap with severe cyanosis.",
    ],
    near: 1,
    closest: "Fast breathing after birth suggests transient tachypnea, but that does not explain a hematocrit of 69%, plethora and hypoglycemia. Maternal diabetes and smoking caused intrauterine hypoxia, which drives fetal erythropoietin and polycythemia, with sludging causing respiratory distress and acrocyanosis.",
    steps: [
      "He has plethora with a central hematocrit above 65%.",
      "Respiratory distress, cyanosis and hypoglycemia accompany it.",
      "Maternal diabetes, smoking and large size for gestational age are risk factors.",
      "These cause intrauterine hypoxia, which stimulates fetal red cell production.",
    ],
    reason: "An infant 2 hours after birth with hematocrit above 65%, respiratory distress, hypoglycemia, cyanosis and plethora likely has polycythemia from intrauterine hypoxia. Risk factors include smoking, maternal diabetes and small or large size for gestational age.",
    clue: "Plethoric, hypoglycemic, large baby of a diabetic smoker with hematocrit 69%.",
    noise: [
      "Mild vascular congestion on x-ray reflects hyperviscosity, not heart failure.",
      "Jitteriness is from hypoglycemia, which is also common in infants of diabetic mothers.",
    ],
    take: "Neonate with hematocrit over 65%, plethora and distress: polycythemia from intrauterine hypoxia.",
  },
  {
    c: "bronchopulmonary-dysplasia", topic: "Bronchopulmonary dysplasia", page: 149, kind: "prognosis",
    stem: "A boy born at 25 weeks spent 3 weeks on mechanical ventilation for respiratory distress syndrome and was then weaned to nasal cannula oxygen. He is now 32 days old (29 weeks postmenstrual age) and still needs 0.5 L of oxygen to keep his saturation above 90%. He is feeding by tube and gaining weight. Chest x-ray shows diffuse haziness with low-normal lung volumes. His parents ask what problems he is most at risk for over the coming years. He received caffeine for apnea of prematurity, which has now stopped. His mother had a normal pregnancy until she went into preterm labor. His newborn screen was normal and he has no known genetic condition.\nEchocardiogram today: normal, with no pulmonary hypertension yet.",
    options: ["Pulmonary hypertension and recurrent respiratory infections", "Cystic fibrosis", "Recurrent spontaneous pneumothorax only", "Childhood interstitial lung disease from surfactant gene defects", "No lasting effects once oxygen is stopped"],
    why: [
      "Cystic fibrosis is genetic and would be suspected with meconium ileus or a positive newborn screen.",
      "Pneumothorax typically occurs during ventilation of preterm infants and is not the main long-term risk.",
      "Surfactant gene defects are suspected in term infants with unexplained severe disease.",
      "Lasting effects are expected, so reassurance of no consequences is not appropriate.",
    ],
    near: 4,
    closest: "Many preterm infants do outgrow their oxygen need, but he has bronchopulmonary dysplasia: an oxygen requirement at 28 days after premature birth, from arrested lung development. BPD carries long-term risks of pulmonary hypertension, cardiovascular disease and recurrent respiratory infections, even after oxygen is weaned.",
    steps: [
      "He was born very premature and needed prolonged ventilation.",
      "He still needs oxygen at 28 days or more after birth.",
      "This defines bronchopulmonary dysplasia, a premature arrest of lung development.",
      "BPD complications include pulmonary hypertension, cardiovascular disease and recurrent infections.",
    ],
    reason: "Bronchopulmonary dysplasia is premature arrest of pulmonary development (alveolar hypoplasia, impaired vasculogenesis), diagnosed in a premature infant with a continued oxygen requirement at 28 days. Treatment is supportive (oxygen, nutrition, fluid restriction or diuretics). Complications are pulmonary artery hypertension, cardiovascular disease and recurrent respiratory infections.",
    clue: "Ex-25-week infant still on oxygen at 32 days.",
    noise: [
      "A normal echo today does not remove his future risk of pulmonary hypertension.",
      "Good weight gain is encouraging but does not change the diagnosis.",
    ],
    take: "BPD: oxygen need at 28 days in a preterm infant; risks PH and recurrent infections.",
  },
  {
    c: "drowning-prognosis", topic: "Drowning", page: 152, kind: "prognosis",
    stem: "A 6-year-old boy was found face down in a neighbor's pool and pulled out by his father, who began rescue breaths and compressions immediately. Paramedics estimate he was underwater for about 3 minutes. He regained a pulse after 4 minutes of CPR. In the emergency department, 30 minutes later, he is intubated, opens his eyes to his name and pushes the nurse's hand away purposefully. Temperature is 35.8 C, pulse 112/min and blood pressure 98/60 mm Hg. His parents ask what the outlook is. He had been left unsupervised for a few minutes. He cannot yet swim.\nArterial pH: 7.21.\nChest x-ray: patchy bilateral opacities.",
    options: ["Purposeful movement suggests a good prognosis", "Prognosis is poor because CPR was needed", "Bilateral opacities mean he will not survive", "His age under 14 predicts a poor outcome", "Prognosis cannot be judged without an MRI"],
    why: [
      "Needing CPR would predict a poor outcome if it had been delayed or prolonged, which it was not.",
      "Bilateral opacities would fit developing ARDS, which is a treatable complication.",
      "Age would count against him only if he were over 14.",
      "Imaging can help later, but early neurologic examination already gives prognostic information.",
    ],
    near: 1,
    closest: "Cardiac arrest after drowning is serious, but the poor prognostic factors are submersion over 5 minutes, delayed CPR, prolonged resuscitation, age over 14 and arterial pH below 7.1. He had a short submersion, immediate bystander CPR and brief resuscitation, and now moves purposefully, a sign of preserved brain function.",
    steps: [
      "Poor prognostic indicators include submersion over 5 minutes, delayed or prolonged CPR, age over 14 and pH below 7.1.",
      "He had about 3 minutes underwater with immediate CPR for 4 minutes.",
      "His pH of 7.21 is above the poor-prognosis threshold.",
      "Purposeful movement shows little hypoxic brain injury and predicts a good outcome.",
    ],
    reason: "Poor prognostic indicators in drowning are submersion over 5 minutes, delayed CPR, prolonged resuscitation, age over 14 and arterial pH below 7.1. A patient with purposeful movements shows good neurologic function, indicating a good prognosis. Complications include ARDS, cerebral edema and arrhythmia.",
    clue: "Purposeful movement 30 minutes after a short submersion with immediate CPR.",
    noise: [
      "Mild hypothermia is common after submersion and is managed by removing wet clothing and warming.",
      "Bilateral opacities suggest developing ARDS, which needs monitoring.",
    ],
    take: "Drowning: purposeful movement predicts a good outcome; >5 min submersion, delayed CPR, pH <7.1 are poor signs.",
  },
];
