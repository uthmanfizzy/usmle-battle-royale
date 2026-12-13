'use strict';

module.exports = [
  {
    c: "weight-and-recurrent-binge-episodes",
    topic: "Weight and recurrent binge episodes",
    kind: "diagnosis",
    page: 964,
    exp: "p031_0",
    stem: "A 22-year-old has lost substantial weight after months of rigid dietary restriction. Her BMI is now 15.7 kg/m². She remains intensely afraid of weight gain and describes herself as large despite visible wasting. For the last four months she has also eaten unusually large amounts with loss of control twice weekly, followed by compensatory behaviour to avoid regaining weight. She has dental enamel loss, still menstruates and denies any wish to be thin for athletic performance. The team begins a medical stability assessment. Which diagnosis best accounts for the combination of restriction and binge episodes?",
    options: [
      "Anorexia nervosa, binge-eating/purging type",
      "Bulimia nervosa",
      "Anorexia nervosa, restricting type",
      "Binge-eating disorder",
      "Avoidant/restrictive food intake disorder"
    ],
    why: [
      "This fits recurrent binges with compensation outside an anorexia syndrome.",
      "This fits when there has been no recurrent bingeing or purging in the past three months.",
      "This fits distressing recurrent binges without regular compensation.",
      "This fits restriction driven by sensory or aversive concerns without weight and shape fears."
    ],
    steps: [
      "Establish the low weight trajectory.",
      "Identify persistent fear and body distortion.",
      "Use recurrent binge behaviour to determine subtype."
    ],
    noise: [
      "Menstruation can continue because amenorrhea is not a diagnostic requirement."
    ],
    near: 1,
    closest: "Bulimia is not separately diagnosed when the pattern occurs exclusively during anorexia nervosa.",
    clue: "The markedly low weight arose from persistent restriction driven by weight fears.",
    reason: "Restriction has produced significantly low weight with intense fear of gaining weight and distorted body perception.",
    take: "Establish the weight context before classifying binge behaviour."
  },
  {
    c: "medical-instability",
    topic: "Medical instability",
    kind: "priority",
    page: 965,
    exp: "p032_1",
    stem: "A 17-year-old referred for restrictive eating has lost a quarter of her body weight over five months. She hopes to return to class this afternoon and her parents can supervise every meal. She reports feeling cold and almost fainted on standing this morning. Her resting pulse is 36/min, blood pressure is 78/48 mm Hg and temperature is 35.3°C. Serum potassium is low and an ECG shows repolarization abnormalities. She is alert, denies suicidal thoughts and agrees to begin family treatment. A specialist outpatient appointment is available tomorrow. Which disposition is appropriate after immediate emergency assessment?",
    options: [
      "Medical admission with cardiac monitoring",
      "An intensive daytime eating disorder programme",
      "Weekly outpatient family-based therapy",
      "Routine nutrition clinic follow-up",
      "A psychiatric unit without medical monitoring"
    ],
    why: [
      "This fits a medically stable patient needing substantial meal support.",
      "This is appropriate after medical stabilization in many adolescents.",
      "This helps when immediate monitoring and intensive support are unnecessary.",
      "This may be appropriate for a medically stable patient with primary psychiatric safety needs."
    ],
    steps: [
      "Check cardiovascular stability.",
      "Identify ECG and electrolyte abnormalities.",
      "Arrange stabilization with supervised nutritional rehabilitation."
    ],
    noise: [
      "Cooperative behaviour and reliable support improve follow-up prospects but cannot correct physiological instability."
    ],
    near: 1,
    closest: "An intensive day programme lacks continuous monitoring for this degree of compromise.",
    clue: "A pulse of 36/min accompanies hypotension, hypokalemia and ECG changes.",
    reason: "Severe bradycardia, hypotension and electrolyte disturbance create an immediate risk of cardiac complications.",
    take: "Medical instability determines the initial setting even when motivation is high."
  }
];
