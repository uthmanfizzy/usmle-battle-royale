'use strict';

module.exports = [
  {
    c: "a-febrile-eruption-after-a-first-dose",
    topic: "A febrile eruption after a first dose",
    kind: "interpretation",
    page: 1029,
    exp: "p02_0",
    img: "q_02_1",
    alt: "A fine red eruption over the arm with accentuation near the elbow crease.",
    stem: "A 9-year-old develops fever, abdominal discomfort and severe throat pain. A throat test supports group A streptococcal infection and oral penicillin is prescribed. An hour after the first dose his parent calls because of a red eruption. On further questioning, she recalls that the skin on his chest felt rough while dressing him before the clinic visit. He has tender anterior cervical nodes, a prominent red tongue and a fine eruption accentuated in the antecubital creases as shown. There are no wheals, mucosal erosions, breathing problems or circulatory changes. What is the best explanation for the rash?",
    options: [
      "An exanthem associated with streptococcal pharyngitis",
      "Immediate penicillin hypersensitivity",
      "An aminopenicillin-associated eruption during EBV infection",
      "Parvovirus-associated erythema infectiosum",
      "Kawasaki disease"
    ],
    why: [
      "Immediate allergy typically produces urticaria, angioedema or systemic symptoms following exposure rather than rough skin already present beforehand.",
      "That reaction would be more likely with an aminopenicillin, prominent fatigue and posterior cervical adenopathy.",
      "This usually shows bright cheeks and a subsequent reticular rash rather than a generalized sandpaper texture.",
      "Persistent fever with conjunctival, extremity and mucosal changes would support Kawasaki disease, particularly without a better alternative."
    ],
    steps: [
      "Determine whether the first skin changes preceded treatment.",
      "Recognize flexural accentuation and a rough texture.",
      "Link the eruption to the documented throat infection."
    ],
    noise: [
      "The family noticed the color after the dose, but the texture was already abnormal beforehand."
    ],
    near: 1,
    closest: "An immediate reaction remains an important concern after a new drug, but the chronology and morphology favor scarlet fever.",
    clue: "A fine rough eruption is accentuated at the elbow during streptococcal pharyngitis.",
    reason: "Streptococcal scarlet fever can produce a sandpaper eruption, prominent tongue papillae and linear erythema in skin folds. A medication timestamp alone does not establish allergy.",
    take: "Establish when the rash actually began before assigning causality."
  },
  {
    c: "disseminated-vesicles-on-an-inpatient-unit",
    topic: "Disseminated vesicles on an inpatient unit",
    kind: "prevention",
    page: 1091,
    exp: "p64_0",
    stem: "A 70-year-old receiving chemotherapy is admitted for painful vesicles initially confined to a narrow strip on the right chest. She recalls chickenpox in childhood. Over the following day, more than 30 new vesicles develop on her opposite arm, abdomen and thighs, well away from the original dermatome. Some lesions are now crusted but many remain moist. She has a normal respiratory examination and no cough. Her roommate is awaiting transplant evaluation. The team is already arranging treatment and assessing visceral complications. Which infection-control plan best addresses this change in distribution?",
    options: [
      "Airborne and contact precautions until all lesions crust",
      "Cover the original strip and continue standard precautions alone",
      "Droplet precautions until the fever resolves",
      "Contact precautions alone until the first lesions crust",
      "Stop isolation once antiviral therapy begins"
    ],
    why: [
      "Covering localized lesions alone is appropriate in selected immunocompetent patients with localized zoster.",
      "Droplet precautions are used for infections such as meningococcal disease rather than disseminated VZV.",
      "Contact precautions alone would be incomplete because disseminated zoster also requires airborne isolation.",
      "Starting treatment can reduce disease progression but is not an acceptable endpoint while active lesions persist."
    ],
    steps: [
      "Recognize lesions far outside the initial dermatome.",
      "Classify the eruption as disseminated in an immunocompromised host.",
      "Apply precautions for both airborne and contact transmission."
    ],
    noise: [
      "Absence of cough does not remove the need for airborne precautions in disseminated zoster."
    ],
    near: 1,
    closest: "The original strip might suggest localized disease, but covering it leaves distant lesions and airborne risk unaddressed.",
    clue: "New vesicles occur outside adjacent dermatomes in a patient receiving chemotherapy.",
    reason: "Disseminated zoster requires airborne and contact precautions in addition to standard measures. The relevant endpoint is drying and crusting of all lesions.",
    take: "Reassess isolation when the distribution of a vesicular eruption changes."
  }
];
