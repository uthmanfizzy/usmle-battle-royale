'use strict';

module.exports = [
  {
    c: "restlessness-after-improvement",
    topic: "Restlessness after improvement",
    kind: "next-step",
    page: 970,
    exp: "p037_0",
    stem: "A 32-year-old admitted with persecutory beliefs begins a dopamine antagonist. After an increase in dose his voices are quieter and he no longer suspects the staff. He now leaves group sessions repeatedly and walks the corridor through meals. He describes a distressing pressure in his legs that eases only while moving. Temperature, muscle tone and reflexes are normal. There is no tremor or sustained spasm. The team has reviewed dose reduction but substantial psychotic symptoms still require treatment. He has normal blood pressure, no asthma or conduction disease and wants adjunctive relief. Which option best targets the new symptom?",
    options: [
      "Propranolol",
      "Benztropine",
      "Valbenazine",
      "Increasing the current antipsychotic",
      "Dantrolene"
    ],
    why: [
      "This treats painful acute dystonia or medication-induced parkinsonism.",
      "This treats tardive dyskinesia after longer exposure.",
      "This may be considered when persistent psychosis drives agitation.",
      "This may be considered for severe rigidity in neuroleptic malignant syndrome."
    ],
    steps: [
      "Establish the medication timeline.",
      "Separate inner restlessness from psychotic agitation.",
      "Check contraindications before adjunctive treatment."
    ],
    noise: [
      "Leaving groups could look like paranoia but the patient gives a motor reason."
    ],
    near: 1,
    closest: "An anticholinergic is more useful for acute dystonia than isolated akathisia.",
    clue: "Walking relieves bodily distress even as the original psychosis improves.",
    reason: "Subjective restlessness with pacing after dose escalation suggests akathisia and a beta blocker can relieve symptoms.",
    take: "Ask about the urge to move before escalating an antipsychotic."
  },
  {
    c: "conflicting-medication-clues",
    topic: "Conflicting medication clues",
    kind: "interpretation",
    page: 975,
    exp: "p042_0",
    stem: "A patient with depression takes sertraline and has been stable on low-dose quetiapine for a year. Several hours after a new course of linezolid he develops agitation, diarrhea, sweating and fever. Pulse is 124/min and blood pressure fluctuates. He has a mild rise in creatine kinase. The team is considering both serotonin excess and a severe dopamine-blocker reaction while stopping suspected agents and providing emergency supportive care. His pupils are enlarged, bowel sounds are brisk and the lower limbs appear particularly active. Which examination finding would most strongly support the serotonergic explanation?",
    options: [
      "Inducible ankle clonus with hyperreflexia",
      "Generalized rigid tone with reduced reflexes",
      "Dry skin with absent bowel sounds",
      "Sustained isolated neck contraction",
      "Slow movement and resting tremor"
    ],
    why: [
      "This fits neuroleptic malignant syndrome after dopamine blockade.",
      "This fits an antimuscarinic syndrome.",
      "This fits an acute dystonic reaction.",
      "This fits a parkinsonian adverse effect."
    ],
    steps: [
      "Identify the new interacting drug.",
      "Compare the speed of onset.",
      "Examine neuromuscular excitability in the legs."
    ],
    noise: [
      "Fever and a modest CK increase can occur in both syndromes."
    ],
    near: 1,
    closest: "Uniform lead-pipe rigidity points more strongly toward a severe dopamine-blocker reaction.",
    clue: "Symptoms appeared within hours of adding linezolid to sertraline.",
    reason: "A rapid interaction involving serotonin with clonus and brisk reflexes favours serotonin toxicity.",
    take: "Clonus is more discriminating than fever in this differential."
  }
];
