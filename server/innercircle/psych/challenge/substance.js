'use strict';

module.exports = [
  {
    c: "blood-in-the-airspaces",
    topic: "Blood in the airspaces",
    kind: "complication",
    page: 988,
    exp: "p055_0",
    stem: "A 29-year-old is brought in with acute breathlessness and repeated episodes of coughing up blood several hours after smoking crack cocaine. He has a history of mild asthma and was treated for a respiratory infection last month. He is hypoxemic and has bilateral crackles without wheezing. The chest radiograph is shown. His hemoglobin falls on serial measurements without another bleeding source. Cardiac ultrasound shows normal ventricular function and no important valve disease. Bronchoscopy after stabilization yields increasingly bloody fluid from sequential lavage samples. Which complication best explains these findings?",
    options: [
      "Diffuse alveolar hemorrhage",
      "Cardiogenic pulmonary edema",
      "Lobar bacterial pneumonia",
      "Acute bronchospasm",
      "Spontaneous pneumothorax"
    ],
    why: [
      "This fits increased filling pressures and compatible cardiac findings.",
      "This typically causes focal consolidation with infectious features.",
      "This causes wheezing and airflow obstruction without progressive alveolar bleeding.",
      "This typically causes unilateral loss of breath sounds and a visible pleural line."
    ],
    steps: [
      "Localize the bilateral airspace process.",
      "Combine hemoptysis with falling hemoglobin.",
      "Interpret increasingly bloody lavage."
    ],
    noise: [
      "Prior asthma could cause dyspnea but does not explain blood accumulating in the alveoli."
    ],
    near: 1,
    closest: "Edema can look similar radiographically but sequentially bloodier lavage strongly supports hemorrhage.",
    clue: "Successive lavage samples contain increasing amounts of blood.",
    reason: "Inhalational injury can cause bleeding into the alveoli, producing bilateral opacities, hypoxemia and falling hemoglobin.",
    take: "An airspace opacity can represent blood as well as fluid or infection.",
    img: "q_crack_lung_cxr",
    alt: "Frontal chest radiograph with bilateral hazy perihilar airspace opacities."
  },
  {
    c: "a-hospital-timeline",
    topic: "A hospital timeline",
    kind: "diagnosis",
    page: 981,
    exp: "p048_1",
    stem: "A man hospitalized with pancreatitis initially gives a coherent history despite a fine tremor. Twelve hours after admission he is sweaty and restless. On the third day he becomes disoriented, pulls at his bedding and reports insects moving across the walls. His pulse is 128/min and blood pressure is elevated. He cannot sustain attention long enough to recite the months backward. His abdominal pain and inflammatory markers have improved. His partner reports that he had been drinking heavily every day for years and stopped shortly before admission. No sedative dependence is reported. Which diagnosis best integrates the chronology and mental state?",
    options: [
      "Alcohol withdrawal delirium",
      "Alcohol hallucinosis",
      "Primary schizophrenia",
      "Opioid withdrawal",
      "Uncomplicated alcohol withdrawal"
    ],
    why: [
      "This fits hallucinations with clear consciousness after heavy drinking.",
      "This fits persistent psychosis outside withdrawal with a compatible long-term course.",
      "This typically causes yawning, tearing and gastrointestinal upset.",
      "This fits tremor and anxiety before confusion or other severe complications develop."
    ],
    steps: [
      "Establish the last drink.",
      "Trace escalating autonomic activity.",
      "Test attention to distinguish delirium from isolated hallucinations."
    ],
    noise: [
      "Pancreatitis still warrants assessment for complications but its improvement does not explain the withdrawal sequence."
    ],
    near: 1,
    closest: "Alcohol hallucinosis usually preserves orientation and attention.",
    clue: "Disorientation and failed attention testing appear on the third day without alcohol.",
    reason: "Progression from early autonomic symptoms to fluctuating confusion and hallucinations after cessation suggests severe alcohol withdrawal.",
    take: "Hallucinations alone do not settle the diagnosis. Check the sensorium."
  }
];
