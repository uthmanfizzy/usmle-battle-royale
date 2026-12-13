'use strict';

module.exports = [
  {
    c: "a-febrile-reaction-after-treatment",
    topic: "A febrile reaction after treatment",
    kind: "interpretation",
    page: 1044,
    exp: "p17_0",
    stem: "A 26-year-old patient at 24 weeks of pregnancy is treated for a diffuse nonpruritic eruption involving the palms and soles. Both treponemal and nontreponemal tests support newly diagnosed syphilis. Six hours after the first penicillin injection she develops fever, shaking chills, muscle aches and a temporary intensification of the original rash. Her blood pressure remains stable, there is no wheezing, the lips are normal and she has no raised itchy wheals. She recalls a family member who had anaphylaxis to penicillin. She also reports new uterine tightening and is being evaluated urgently by obstetrics. What most likely explains the systemic symptoms?",
    options: [
      "Jarisch-Herxheimer reaction",
      "Immediate IgE-mediated penicillin allergy",
      "Serum sickness-like drug reaction",
      "Failure of therapy from antimicrobial resistance",
      "Progression to tertiary syphilis"
    ],
    why: [
      "An immediate allergic reaction would be more likely with urticaria, angioedema, respiratory compromise or hypotension.",
      "This typically develops over a longer interval and may include persistent joint symptoms and an urticarial eruption.",
      "Persistent or recurrent manifestations during follow-up would warrant reassessment rather than assuming failure within hours.",
      "Late complications usually develop after years of untreated disease rather than immediately after the first injection."
    ],
    steps: [
      "Establish the timing after the initial dose.",
      "Distinguish a febrile inflammatory syndrome from immediate hypersensitivity.",
      "Recognize the separate need for urgent obstetric assessment."
    ],
    noise: [
      "A family history of anaphylaxis does not establish an individual drug allergy."
    ],
    near: 1,
    closest: "Drug allergy is important to consider, but the fever, rigors and temporary flare of the existing rash are more characteristic of a treatment-associated inflammatory reaction.",
    clue: "Systemic symptoms and worsening of preexisting lesions begin within hours of treatment.",
    reason: "An acute inflammatory reaction can occur after starting treatment for early syphilis. It does not itself establish penicillin allergy, and contractions or fetal symptoms require urgent evaluation.",
    take: "Separate the mechanism of the reaction from the need to assess pregnancy complications."
  },
  {
    c: "interpreting-serial-syphilis-tests",
    topic: "Interpreting serial syphilis tests",
    kind: "interpretation",
    page: 1043,
    exp: "p16_0",
    stem: "A 31-year-old returns six months after completing appropriate treatment for secondary syphilis. His original rash disappeared within weeks and he has no new skin, ocular or neurologic symptoms. He reports no subsequent sexual exposures since completing treatment. A quantitative RPR performed by the same laboratory was 1:64 immediately before treatment, 1:32 at an interim visit and 1:16 today. A separate treponemal antibody test remains reactive. He is concerned because a friend told him every blood test must become negative for treatment to have worked. Which interpretation is most accurate at this point in follow-up?",
    options: [
      "The RPR shows a fourfold decline consistent with response",
      "Persistent treponemal reactivity establishes failure",
      "The RPR has fallen by only twofold",
      "A positive treponemal test proves reinfection",
      "The tests establish neurosyphilis"
    ],
    why: [
      "A sustained fourfold rise in a nontreponemal titer or recurrent symptoms would raise concern for reinfection or failure.",
      "A change from 1:64 to 1:32 alone would represent one dilution and a twofold decline.",
      "New exposure and rising quantitative titers would better support reinfection.",
      "Neurologic manifestations would prompt a directed evaluation rather than this pattern alone."
    ],
    steps: [
      "Compare equivalent quantitative tests from the same laboratory.",
      "Count the dilution steps from 64 to 32 to 16.",
      "Interpret treponemal reactivity separately from the response marker."
    ],
    noise: [
      "Persistent antibody positivity is expected in many previously treated patients."
    ],
    near: 1,
    closest: "A treponemal test often remains reactive long after clinical recovery and is a poor marker of response.",
    clue: "The baseline RPR denominator is four times the current denominator.",
    reason: "The decline meets a meaningful serologic response benchmark for early syphilis. Clinical and scheduled serologic follow-up should continue rather than assuming that all future tests must become negative.",
    take: "Use comparable quantitative nontreponemal titers to monitor change over time."
  }
];
