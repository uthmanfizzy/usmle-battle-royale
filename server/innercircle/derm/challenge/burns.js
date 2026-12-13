'use strict';

module.exports = [
  {
    c: "a-reassuring-saturation",
    topic: "A reassuring saturation",
    kind: "interpretation",
    page: 766,
    exp: "p044_0",
    stem: "An adult rescued from an enclosed apartment fire reports headache, nausea and difficulty concentrating. There are a few small superficial burns and soot near the nostrils. The patient is speaking clearly without stridor, visible oropharyngeal edema or respiratory distress. A conventional two-wavelength pulse oximeter displays 99% and the initial arterial oxygen tension is within the usual range. Another occupant has similar neurologic symptoms. High-concentration oxygen has been started and the airway is being reassessed. Which additional measurement would most directly evaluate a dangerous impairment of oxygen carriage that these initial readings can miss?",
    options: [
      "Blood carboxyhemoglobin by co-oximetry",
      "Repeat conventional pulse oximetry alone",
      "Estimate the percentage of burned skin",
      "Obtain a routine chest radiograph alone",
      "Measure serum creatine kinase alone"
    ],
    why: [
      "This helps monitor ordinary hypoxemia when abnormal hemoglobin species are not a concern.",
      "This helps guide fluid planning for significant cutaneous burns.",
      "This helps evaluate some pulmonary complications but cannot quantify carbon monoxide binding.",
      "This helps assess suspected muscle injury."
    ],
    steps: [
      "Recognize a shared enclosed-space exposure.",
      "Separate dissolved oxygen from hemoglobin carriage.",
      "Measure carboxyhemoglobin directly."
    ],
    noise: [
      "Small visible burns do not indicate the amount of inhaled combustion products."
    ],
    near: 1,
    closest: "A repeat conventional saturation uses the same limited measurement and cannot reliably distinguish carboxyhemoglobin.",
    clue: "Several occupants have neurologic symptoms despite apparently normal oxygen readings.",
    reason: "Standard pulse oximetry can be misleading in carbon monoxide exposure. Arterial oxygen tension measures dissolved oxygen, whereas co-oximetry measures the relevant hemoglobin species.",
    take: "Interpret measured levels in light of time since exposure and oxygen already received."
  },
  {
    c: "an-evolving-voice-change",
    topic: "An evolving voice change",
    kind: "priority",
    page: 766,
    exp: "p044_0",
    stem: "A patient rescued from a smoke-filled room has burns around the mouth and lower face. Initially the patient could speak in full sentences and had a normal oxygen saturation. During the first assessment the voice becomes progressively hoarse, breathing becomes noisy and there is visible swelling with blisters in the oropharynx. The patient is using accessory muscles despite supplemental oxygen. The visible skin burns involve only a small fraction of the total body surface. Transport to the regional burn unit will take more than an hour, with limited airway support en route. What should take priority before transfer?",
    options: [
      "Secure the airway promptly with an experienced team",
      "Observe during transfer and arrange routine airway review on arrival",
      "Delay airway care pending a carboxyhemoglobin result",
      "Focus first on topical dressings for facial burns",
      "Estimate fluid needs before addressing the airway"
    ],
    why: [
      "Observation with close assessment is appropriate when the airway is stable and serious warning signs are absent.",
      "Co-oximetry helps assess toxic exposure but cannot resolve obstruction.",
      "Dressings are appropriate after immediate airway and circulation threats are managed.",
      "Fluid calculations help guide resuscitation after immediate airway priorities are addressed."
    ],
    steps: [
      "Recognize progressive symptoms.",
      "Inspect for upper airway edema.",
      "Establish a safe airway before transport."
    ],
    noise: [
      "The area of external burns poorly predicts the severity of inhalational injury."
    ],
    near: 1,
    closest: "Observation with endoscopic assessment suits a stable patient without signs of evolving obstruction.",
    clue: "Voice change, swelling and respiratory effort are worsening together.",
    reason: "Progressive upper airway edema can make later airway control difficult. Signs of evolving obstruction require immediate expert management rather than observation during prolonged transport.",
    take: "Prioritize a threatened airway even with limited external burns."
  }
];
