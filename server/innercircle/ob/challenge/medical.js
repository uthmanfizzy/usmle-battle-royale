'use strict';

module.exports = [
  {
    c: "itching-with-normal-initial-results",
    topic: "Itching with normal initial results",
    kind: "next-step",
    page: 464,
    exp: "p074_1",
    stem: "At 32 weeks a patient describes a week of itching that wakes her at night and is most intense on the palms and soles. Initial liver enzymes and total bile acids were within the local reference interval. Ten days later the itching is worse and has spread to the limbs. Examination shows linear scratch marks but no primary papules, plaques or blisters. She recently changed laundry detergent, yet changing back had no effect. Blood pressure is normal, fetal movements are unchanged and there is no right upper quadrant pain. Which investigation should be repeated because symptoms may precede measurable biochemical abnormalities?",
    options: [
      "Total bile acids and liver transaminases",
      "Biopsy of a new blistering lesion",
      "Testing for urinary protein alone",
      "Ultrasound for meal-related gallbladder pain",
      "A glucose tolerance test for the itching"
    ],
    why: [
      "This is appropriate when a primary blistering dermatosis is suspected.",
      "This helps evaluate preeclampsia when new hypertension is present.",
      "This is used for suspected biliary colic or obstruction.",
      "This is used for diabetes screening at the appropriate gestation."
    ],
    steps: [
      "Determine whether a primary rash exists.",
      "Review the timing of the first sample.",
      "Reassess bile acids and liver enzymes as symptoms evolve."
    ],
    noise: [
      "Detergent exposure is less convincing without a compatible skin eruption or improvement after withdrawal."
    ],
    near: 1,
    closest: "Skin biopsy is less informative when there is no primary lesion to sample.",
    clue: "Palm and sole itching continues after an initially normal evaluation.",
    reason: "Pruritus can precede biochemical evidence of intrahepatic cholestasis. Persistent characteristic symptoms warrant repeat testing while considering other causes.",
    take: "A normal early sample does not close the evaluation of persistent pruritus."
  },
  {
    c: "more-than-an-enzyme-rise",
    topic: "More than an enzyme rise",
    kind: "diagnosis",
    page: 463,
    exp: "p073_0",
    stem: "At 36 weeks a previously well woman develops five days of nausea, poor intake and upper abdominal discomfort followed by jaundice and confusion. Blood pressure is 128/80 mm Hg. Glucose is 39 mg/dL, INR is 2.3, creatinine is elevated and bilirubin has risen sharply. AST and ALT are moderately elevated. Platelets are 154,000/µL, haptoglobin is preserved and the smear shows no schistocytes. A scan shows small gallstones but no duct dilation. She reports no medication overdose and acute viral testing is negative. While maternal stabilization and urgent delivery planning proceed, which diagnosis is most consistent with this pattern?",
    options: [
      "Acute fatty liver of pregnancy",
      "HELLP syndrome",
      "Intrahepatic cholestasis of pregnancy",
      "Uncomplicated symptomatic gallstones",
      "Hyperemesis gravidarum"
    ],
    why: [
      "This fits microangiopathic hemolysis with raised liver enzymes and low platelets.",
      "This typically presents with pruritus and elevated bile acids rather than fulminant failure.",
      "This causes episodic meal-related pain without generalized synthetic failure.",
      "This typically begins early in pregnancy with disabling vomiting and dehydration."
    ],
    steps: [
      "Identify metabolic and synthetic failure.",
      "Examine the smear and platelet count.",
      "Compare competing late pregnancy liver syndromes."
    ],
    noise: [
      "Incidental stones without obstruction do not account for severe hypoglycemia and coagulopathy."
    ],
    near: 1,
    closest: "HELLP can overlap clinically but the defining hematologic abnormalities are absent here.",
    clue: "Severe hypoglycemia accompanies a prolonged INR and new renal dysfunction.",
    reason: "Profound hypoglycemia and loss of synthetic function in late gestation suggest acute fatty liver, especially without the hemolysis and platelet consumption of HELLP.",
    take: "Assess liver function as well as liver injury markers."
  }
];
