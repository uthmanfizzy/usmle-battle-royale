'use strict';

module.exports = [
  {
    c: "follow-up-after-congenital-infection",
    topic: "Follow-up after congenital infection",
    kind: "prevention",
    page: 1064,
    exp: "p37_0",
    img: "q_37_1",
    alt: "Head CT with bright mineral deposits along the lateral ventricles.",
    stem: "An infant is born at 38 weeks with growth restriction, petechiae, mild jaundice and a head circumference below the third percentile. Cranial imaging is shown. Urine testing obtained in the first week confirms congenital cytomegalovirus infection. The infant passes the automated newborn hearing screen in both ears. The team has arranged specialist evaluation for symptomatic disease, and the parents ask whether they can now omit follow-up of hearing because the initial result was normal. An older sibling once had temporary hearing difficulty during an episode of otitis media. Which plan best addresses this infant's specific long-term risk?",
    options: [
      "Arrange serial diagnostic audiology during childhood",
      "Repeat hearing testing only after speech delay is obvious",
      "Schedule tympanostomy solely because of congenital infection",
      "Rely on normal routine ear examinations alone",
      "Use the sibling's middle ear history to predict the outcome"
    ],
    why: [
      "Speech delay is an indication for urgent testing when it occurs, but waiting can miss earlier hearing deterioration.",
      "Ventilation tubes are considered for selected persistent middle ear disorders rather than prevention of sensorineural loss.",
      "Otoscopy helps detect middle ear disease but does not assess cochlear or auditory nerve function.",
      "A family history of inherited hearing loss would be relevant, but transient otitis in a sibling does not define this risk."
    ],
    steps: [
      "Identify a congenital infection with recognized auditory sequelae.",
      "Distinguish current screening performance from future hearing function.",
      "Plan repeated objective assessment before developmental delay appears."
    ],
    noise: [
      "The sibling had a likely conductive problem rather than the sensorineural injury of concern here."
    ],
    near: 1,
    closest: "Waiting for symptoms sacrifices the opportunity to identify delayed hearing loss before it affects language development.",
    clue: "The infant has confirmed congenital CMV despite passing initial hearing screening.",
    reason: "Sensorineural hearing loss may emerge late or progress in children with congenital CMV. Scheduled assessment allows earlier intervention and complements developmental follow-up.",
    take: "A normal neonatal hearing screen describes hearing at one point in time."
  },
  {
    c: "meningitis-after-maternal-prophylaxis",
    topic: "Meningitis after maternal prophylaxis",
    kind: "interpretation",
    page: 1030,
    exp: "p03_0",
    stem: "A 39-day-old infant is brought in for irritability, poor feeding and fever. His mother had a positive group B streptococcal screening result during pregnancy and received appropriate intrapartum prophylaxis. The newborn remained well in the nursery, regained birth weight and had no prior hospitalizations. He now has a full fontanelle and episodes of lethargy. Urgent evaluation and treatment for bacterial meningitis are underway. CSF identifies Streptococcus agalactiae. His parents believe this proves that an error was made during labor. Which explanation most accurately reconciles the current infection with the documented obstetric history?",
    options: [
      "Prophylaxis mainly reduces early disease and cannot reliably prevent late disease",
      "The result proves the intrapartum course was inadequate",
      "Maternal antibiotics prevent invasive disease throughout infancy",
      "The lack of neonatal symptoms excludes GBS involvement",
      "The infant must have had untreated meningitis since delivery"
    ],
    why: [
      "Inadequate prophylaxis is relevant when evaluating early infection but cannot be inferred from a later event.",
      "Maternal prophylaxis helps around delivery but does not provide durable infant immunity.",
      "Absence of symptoms would argue against disease at birth while remaining consistent with a later presentation.",
      "Persistent infection from birth would be more plausible with an abnormal nursery course and continuing symptoms."
    ],
    steps: [
      "Classify the episode by age at symptom onset.",
      "Recognize meningitis as a prominent late presentation.",
      "Distinguish reduction in perinatal transmission from long-term protection."
    ],
    noise: [
      "The maternal treatment record changes early risk but cannot determine when this later infection was acquired."
    ],
    near: 1,
    closest: "A breakthrough episode weeks later does not by itself identify any error in intrapartum care.",
    clue: "The infant was healthy for more than five weeks before developing meningitis.",
    reason: "Late-onset GBS disease can occur after an entirely normal nursery stay despite adequate prophylaxis. Maternal intrapartum antibiotics primarily reduce illness in the first week.",
    take: "Explain the intended prevention window when counseling families about later disease."
  }
];
