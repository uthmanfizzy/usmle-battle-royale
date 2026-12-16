'use strict';

module.exports = [
  {
    c: "hilar-nodes-and-painful-shins",
    topic: "Hilar nodes and painful shins",
    kind: "diagnosis",
    page: 1048,
    exp: "p21_0",
    stem: "A 29-year-old teacher recently moved from Ohio to southern Arizona. Three weeks after the move she develops fever, persistent cough, fatigue and bilateral ankle pain. A chest film shows right hilar enlargement and a patchy peripheral opacity. Tender red subcutaneous nodules appear over both shins. Her mother has sarcoidosis, and a colleague suggests that the combination is diagnostic of the same inflammatory disease. However, evaluation of a pulmonary tissue specimen identifies thick-walled spherical structures packed with small endospores. No budding is seen. Which underlying condition best accounts for the full presentation?",
    options: [
      "Pulmonary coccidioidomycosis",
      "Acute sarcoidosis with Lofgren syndrome",
      "Disseminated histoplasmosis",
      "Pulmonary blastomycosis",
      "Invasive aspergillosis"
    ],
    why: [
      "Hilar adenopathy, ankle inflammation and erythema nodosum fit this syndrome when there is no evidence of a specific infection.",
      "Histoplasmosis can follow Ohio Valley exposure and typically shows small intracellular yeasts in tissue.",
      "This would favor broad-based budding yeast and sometimes verrucous or ulcerative skin involvement.",
      "Angioinvasive disease is especially likely with profound neutropenia, pulmonary nodules and tissue-invasive hyphae."
    ],
    steps: [
      "Recognize a syndrome shared by infection and sarcoidosis.",
      "Use the recent southwestern residence to update the differential.",
      "Give the tissue spherules greater weight than family history."
    ],
    noise: [
      "The family history and previous Ohio residence each suggest alternatives but neither identifies the tissue structures."
    ],
    near: 1,
    closest: "Lofgren syndrome can produce nearly identical clinical findings but cannot explain endospore-containing spherules.",
    clue: "Endospores lie inside large tissue spherules in a patient recently living in Arizona.",
    reason: "Coccidioides can cause pneumonia with reactive joint pain and erythema nodosum. The skin findings are an inflammatory response and do not establish dissemination.",
    take: "Do not assign a noninfectious cause to a shared inflammatory pattern without considering local endemic disease."
  },
  {
    c: "hemoptysis-in-a-preexisting-cavity",
    topic: "Hemoptysis in a preexisting cavity",
    kind: "interpretation",
    page: 1051,
    exp: "p24_0",
    stem: "A 58-year-old man has recurrent small episodes of hemoptysis. He completed treatment for pulmonary tuberculosis 18 years ago and has a stable residual upper-lobe cavity. He has no fever, night sweats or weight loss, and his neutrophil count is normal. A recent short course of prednisone for back pain has ended. CT shows a rounded soft-tissue structure inside the old cavity, separated from the wall by a crescent of air. It shifts to the dependent side on prone images. There is no new surrounding infiltrate or progressive destruction of the cavity wall. What is the best interpretation of this radiographic change?",
    options: [
      "An aspergilloma confined to an existing cavity",
      "Angioinvasive pulmonary aspergillosis",
      "Reactivation of tuberculosis with new tissue destruction",
      "A fixed cavitating primary lung carcinoma",
      "Acute bacterial lung abscess"
    ],
    why: [
      "Angioinvasion is more likely with sustained severe immunosuppression, persistent fever and new hemorrhagic nodules.",
      "Reactivation would be more concerning with progressive cavitation, systemic symptoms or new infiltrates.",
      "A tumor would typically remain attached to the wall when the patient's position changes.",
      "A new febrile illness with purulent sputum and an air-fluid level would support an abscess."
    ],
    steps: [
      "Identify a cavity that predates the current illness.",
      "Use positional movement to infer unattached intracavitary material.",
      "Separate local colonization from invasion of surrounding lung."
    ],
    noise: [
      "Brief steroid exposure is less informative than a long-established cavity and a mobile internal mass."
    ],
    near: 1,
    closest: "Invasive disease affects tissue and vessels rather than simply forming a freely moving ball in a preexisting space.",
    clue: "The mass moves with gravity inside a stable cavity.",
    reason: "An aspergilloma consists of fungal material and debris within a preexisting air space. Bleeding can occur even without angioinvasive disease and deserves clinical assessment.",
    take: "Interpret an air crescent in the context of host immunity and the history of the cavity."
  }
];
