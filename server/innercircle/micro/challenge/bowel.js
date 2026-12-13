'use strict';

module.exports = [
  {
    c: "a-return-visit-after-bloody-diarrhea",
    topic: "A return visit after bloody diarrhea",
    kind: "complication",
    page: 1085,
    exp: "p58_1",
    stem: "A 6-year-old had severe cramps and bloody diarrhea with only a slight temperature elevation. Five days later the stool frequency has fallen substantially, but he appears unusually tired and has passed very little urine. His parents increased oral fluids and he has gained weight since the initial visit. Examination shows pallor, eyelid swelling and mild hypertension. Hemoglobin is 8.2 g/dL, platelets are 54,000/µL and creatinine is 2.3 mg/dL. The blood film shows numerous erythrocyte fragments. PT and aPTT are normal, and the direct antiglobulin test is negative. Which complication best explains the deterioration?",
    options: [
      "Postdiarrheal hemolytic uremic syndrome",
      "Prerenal kidney injury from ongoing gastrointestinal losses",
      "Sepsis-associated disseminated intravascular coagulation",
      "Immune thrombocytopenia after infection",
      "Poststreptococcal glomerulonephritis"
    ],
    why: [
      "Fluid depletion can cause oliguria when diarrhea persists but would not explain fragmentation and platelet consumption.",
      "DIC typically affects coagulation tests and occurs with a systemic trigger such as severe sepsis.",
      "ITP usually causes isolated platelet loss with preserved kidney function and no fragmentation.",
      "A nephritic syndrome after pharyngitis or impetigo would favor glomerular inflammation with hematuria and low complement."
    ],
    steps: [
      "Identify a delay between enterocolitis and kidney injury.",
      "Establish microangiopathic hemolysis and platelet consumption.",
      "Combine these findings with the kidney-predominant presentation."
    ],
    noise: [
      "The improving diarrhea can falsely suggest that the illness is resolving."
    ],
    near: 1,
    closest: "Dehydration would be a common first explanation for oliguria, but weight gain, edema and hemolysis argue against it as the unifying cause.",
    clue: "Anemia with fragments, thrombocytopenia and kidney injury follow bloody diarrhea.",
    reason: "In typical HUS, intestinal infection precedes endothelial injury and microvascular obstruction. Red cells fragment as they pass through affected vessels and platelets are consumed.",
    take: "Improvement in stool frequency can precede a serious renal complication."
  },
  {
    c: "prolonged-symptoms-after-travel",
    topic: "Prolonged symptoms after travel",
    kind: "diagnosis",
    page: 1086,
    exp: "p59_0",
    stem: "A couple returns from a three-week backpacking trip. Both initially had loose stools, which they attributed to a change in diet. One partner recovered in two days. The other continues to pass bulky malodorous stools that float and are difficult to flush. He describes belching, distension and cramps after eating but has no fever, hematochezia or nocturnal urgency. He has lost 4 kg over five weeks. His brother has celiac disease, but the patient was previously asymptomatic and recalls drinking from a stream during the trip. There is no immune deficiency or recent antibiotic exposure. Which infection best fits the ongoing illness?",
    options: [
      "Giardia infection",
      "Enterotoxigenic E. coli infection",
      "Shigellosis",
      "Invasive Entamoeba histolytica infection",
      "Norovirus infection"
    ],
    why: [
      "ETEC typically causes a relatively short watery illness early in travel without prolonged fat malabsorption.",
      "Fever, small bloody stools and tenesmus would favor invasive distal colitis.",
      "This more often causes dysentery or a focal hepatic complication when invasive.",
      "A brief illness with prominent vomiting would suit the partner's course more than five weeks of fatty stools."
    ],
    steps: [
      "Recognize steatorrhea from the stool description.",
      "Localize the problem to absorption in the small intestine.",
      "Use duration and water exposure to select a protozoal cause."
    ],
    noise: [
      "Family history makes celiac disease a reasonable noninfectious alternative if symptoms persist, but the question asks which infection fits."
    ],
    near: 1,
    closest: "ETEC fits the travel history but not a sustained malabsorptive syndrome.",
    clue: "Chronic bloating and weight loss accompany greasy floating stools after untreated water exposure.",
    reason: "Giardiasis impairs intestinal absorption and produces excess gas and fat in the stool. The partner's brief illness need not have the same cause.",
    take: "Classify persistent diarrhea by stool character before relying on travel history."
  }
];
