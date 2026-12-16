'use strict';

module.exports = [
  {
    c: "one-mass-on-the-scan",
    topic: "One mass on the scan",
    kind: "interpretation",
    page: 418,
    exp: "p028_2",
    img: "q_lambda_us",
    alt: "First-trimester ultrasound of a twin pregnancy with placental tissue tapering into a wedge at the base of the dividing membrane between two fetuses.",
    stem: "An eleven-week ultrasound after spontaneous conception shows two viable embryos of similar size. The sonographer describes what appears to be a single broad placental mass. The membrane insertion is shown. A second operator confirms that the septum is relatively thick and contains more than two layers. The patient has identical twin sisters and believes the family history determines whether her fetuses share a circulation. There is no current fluid discrepancy or size discordance. Which conclusion is best supported by the early membrane anatomy rather than by family history or the apparent number of placental masses?",
    options: [
      "Two chorions and two amniotic sacs",
      "One chorion and two amniotic sacs",
      "One chorion and a shared amniotic cavity",
      "Established twin-twin transfusion syndrome",
      "Certain dizygosity from this scan alone"
    ],
    why: [
      "This fits a thin two-layer membrane without a chorionic wedge.",
      "This fits confirmed absence of a dividing membrane.",
      "This typically requires a compatible fluid imbalance in twins with vascular connections.",
      "Different genetic profiles would establish dizygosity more reliably than placental anatomy."
    ],
    steps: [
      "Inspect the membrane base.",
      "Recognize the intervening wedge.",
      "Infer chorionicity independently of zygosity."
    ],
    noise: [
      "A family history cannot establish this pair's placental structure."
    ],
    near: 1,
    closest: "One shared chorion with two sacs yields a thin membrane with a T insertion.",
    clue: "The thick membrane includes a triangular extension of placental tissue.",
    reason: "The lambda projection represents chorionic tissue between the two amniotic layers. Adjacent dichorionic placentas can look like one mass.",
    take: "Membrane anatomy is more reliable than counting visible placental masses."
  },
  {
    c: "the-smaller-bladder",
    topic: "The smaller bladder",
    kind: "interpretation",
    page: 418,
    exp: "p028_0",
    stem: "At 22 weeks a patient with a shared placenta and two amniotic sacs has a marked increase in abdominal size. The larger sac has a deepest vertical pocket of 13 cm and a fetus with a persistently distended bladder. In the other sac the deepest pocket is 1 cm and the bladder cannot be seen during a prolonged examination. Both kidneys are present in each fetus. The estimated weights differ by only 9% and screening for diabetes is normal. The care team suspects a placental transfusion disorder and requests urgent fetal medicine review. Which physiological change explains the findings in the fetus with less fluid?",
    options: [
      "Reduced renal perfusion from net blood loss",
      "Increased filtration from recipient hypervolemia",
      "Absence of both kidneys",
      "Reduced swallowing from esophageal obstruction",
      "Maternal hyperglycemia driving osmotic diuresis"
    ],
    why: [
      "This fits the twin with a large bladder and excess fluid.",
      "This causes very low fluid when renal tissue cannot be identified.",
      "This typically increases amniotic fluid volume.",
      "This can cause excess fluid in pregnancies affected by diabetes."
    ],
    steps: [
      "Confirm separate sacs and a shared placenta.",
      "Compare bladder filling.",
      "Infer the direction of net transfusion."
    ],
    noise: [
      "Small weight discordance does not exclude major hemodynamic imbalance."
    ],
    near: 1,
    closest: "Recipient polyuria explains the larger sac rather than the nearly empty one.",
    clue: "Scant fluid accompanies a persistently empty bladder despite visible kidneys.",
    reason: "The donor twin has reduced circulating volume, renal flow and urine output. The recipient experiences the opposite volume load.",
    take: "The donor conserves water while the recipient develops polyuria."
  }
];
