'use strict';

module.exports = [
  {
    c: "stridor-with-pooling-secretions",
    topic: "Stridor with pooling secretions",
    kind: "priority",
    page: 1039,
    exp: "p12_0",
    stem: "A 3-year-old is brought to the emergency department because noisy breathing has become much worse over four hours. A sibling had a barking cough earlier this week. The child has received only the first set of routine immunizations. Temperature is 39.8°C and oxygen saturation is 95% on room air. She refuses a drink, allows saliva to run down her chin and leans forward with her neck extended. Her voice is barely audible. She becomes increasingly distressed whenever staff approach, and her parents say she will not lie flat. There is inspiratory stridor at rest but almost no cough. Which action deserves priority?",
    options: [
      "Keep her calm and activate a specialist airway team",
      "Obtain a lateral neck film before involving specialists",
      "Inspect the pharynx immediately with a tongue blade",
      "Treat as mild croup and discharge after observation",
      "Perform nasal suction and reassess feeding"
    ],
    why: [
      "Radiography may help when the airway is stable and the diagnosis remains uncertain, but transportation can delay rescue here.",
      "A routine examination is appropriate for uncomplicated pharyngitis without signs of threatened obstruction.",
      "Outpatient care fits a comfortable child without resting stridor or difficulty handling secretions.",
      "Suction helps an infant with bronchiolitis whose feeding is limited by nasal congestion."
    ],
    steps: [
      "Localize the obstruction above the thorax.",
      "Recognize failure to handle secretions and dependence on an upright posture.",
      "Avoid upsetting the child while arranging controlled airway management."
    ],
    noise: [
      "A sibling with croup makes a shared viral illness plausible but does not explain severe drooling and a muffled voice."
    ],
    near: 1,
    closest: "An image can support the diagnosis but cannot secure an unstable airway.",
    clue: "Stridor with tripod positioning and drooling suggests impending obstruction.",
    reason: "Rapid supraglottic swelling can obstruct the airway before oxygen saturation falls substantially. Keep the child in a position of comfort with expert help immediately available.",
    take: "Prioritize airway assessment over diagnostic confirmation in suspected unstable epiglottitis."
  },
  {
    c: "apnea-without-an-inspiratory-whoop",
    topic: "Apnea without an inspiratory whoop",
    kind: "interpretation",
    page: 1039,
    exp: "p12_1",
    stem: "A 6-week-old infant has had mild nasal discharge for eight days. Her mother brings her in after three episodes of facial discoloration with pauses in breathing. During observation she makes several rapid coughs followed by a silent pause and oxygen desaturation. No inspiratory whoop is heard. Between episodes she is alert, afebrile and breathing comfortably without wheezes or retractions. The leukocyte count is 29,000/µL with 74% lymphocytes. An older brother was treated for presumed asthma because of a cough lasting four weeks and vomiting after coughing. Which interpretation best explains the infant's presentation?",
    options: [
      "Age-related atypical presentation of pertussis",
      "Bronchiolitis with persistent small-airway obstruction",
      "An isolated unexplained brief resolved event",
      "Uncomplicated gastroesophageal reflux",
      "Viral laryngotracheitis"
    ],
    why: [
      "Bronchiolitis can cause apnea in young infants but typically produces additional lower respiratory findings during the illness.",
      "That classification is appropriate only when no explanation emerges from the history and examination.",
      "Reflux would be more convincing with reproducible postfeeding regurgitation rather than cough clusters and a household illness.",
      "Croup typically produces a hoarse cry, barking cough and inspiratory stridor."
    ],
    steps: [
      "Establish that spells follow paroxysmal coughing.",
      "Link the sibling's prolonged illness to the infant's symptoms.",
      "Interpret marked lymphocytosis and the missing whoop in light of age."
    ],
    noise: [
      "The asthma label in the sibling is less informative than the prolonged cough and posttussive vomiting."
    ],
    near: 1,
    closest: "Bronchiolitis can present with apnea, but the family pattern and marked lymphocytosis favor pertussis.",
    clue: "Apnea follows repeated coughs in a very young infant with a prolonged household exposure.",
    reason: "Young infants may lack the forceful inspiratory effort needed to produce a whoop. Apnea or cyanosis can dominate their presentation and warrants urgent monitoring.",
    take: "Do not use the absence of a whoop to dismiss pertussis in early infancy."
  }
];
