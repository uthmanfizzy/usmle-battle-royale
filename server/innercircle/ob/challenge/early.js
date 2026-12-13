'use strict';

module.exports = [
  {
    c: "uncertain-location",
    topic: "Uncertain location",
    kind: "next-step",
    page: 449,
    exp: "p059_0",
    stem: "A patient with irregular cycles presents after a positive home pregnancy test and a day of light spotting. She estimates seven weeks from her last period but recently stopped hormonal contraception. Blood pressure is 116/72 mm Hg and pulse is 76/min. The abdomen is soft without tenderness. Transvaginal ultrasound shows neither a definite gestational sac nor an adnexal mass or free fluid. Quantitative serum hCG is 680 IU/L and no previous measurement is available. She wants to continue the pregnancy if viable and can return promptly for review. Which plan best balances the possibility of an early intrauterine pregnancy against the risk of ectopic implantation?",
    options: [
      "Repeat hCG in 48 hours and arrange follow-up ultrasound",
      "Start methotrexate because the uterus appears empty",
      "Proceed directly to emergency abdominal surgery",
      "Diagnose complete miscarriage and stop surveillance",
      "Wait for the routine second-trimester anatomy scan"
    ],
    why: [
      "This is considered for selected confirmed or highly suspected ectopic pregnancies after viable intrauterine pregnancy is excluded.",
      "This is indicated when rupture or hemodynamic instability is suspected.",
      "This fits a documented completed loss of a previously localized intrauterine pregnancy.",
      "Routine timing is appropriate for a stable confirmed pregnancy without unresolved location concerns."
    ],
    steps: [
      "Assess stability.",
      "Establish that location is unconfirmed.",
      "Follow the trend and repeat imaging until location or resolution is established."
    ],
    noise: [
      "An uncertain menstrual date cannot prove the pregnancy should already be visible."
    ],
    near: 1,
    closest: "One nondiagnostic scan at this level cannot justify methotrexate exposure.",
    clue: "She is stable and neither site has been identified.",
    reason: "The location is unknown. Serial assessment with clear emergency precautions avoids interrupting a potentially viable pregnancy while tracking ectopic risk.",
    take: "Give urgent return instructions for worsening pain, bleeding or faintness."
  },
  {
    c: "pain-after-fertility-treatment",
    topic: "Pain after fertility treatment",
    kind: "diagnosis",
    page: 448,
    exp: "p058_2",
    stem: "A woman at seven weeks after transfer of two embryos develops worsening right pelvic pain. A scan last week demonstrated one living intrauterine embryo. She has a history of pelvic infection and was told that enlarged ovaries can follow stimulation. Today she has guarding, tachycardia and a falling hemoglobin. Emergency ultrasound again shows the intrauterine heartbeat but also demonstrates complex free fluid and a separate right adnexal structure containing a yolk sac that moves independently of the ovary. Resuscitation and urgent gynecologic review are underway. Which diagnosis accounts for all the imaging findings?",
    options: [
      "Heterotopic pregnancy",
      "Ruptured corpus luteum",
      "Ovarian hyperstimulation syndrome",
      "Isolated tubal pregnancy",
      "Adnexal torsion"
    ],
    why: [
      "This fits an ovarian hemorrhagic cyst without a separate yolk sac.",
      "This typically causes bilateral ovarian enlargement and fluid shifts.",
      "This fits a tubal gestation without a true intrauterine embryo.",
      "This causes acute pain with an enlarged twisted adnexa."
    ],
    steps: [
      "Confirm the intrauterine embryo.",
      "Identify the extraovarian yolk sac.",
      "Integrate free fluid and falling hemoglobin."
    ],
    noise: [
      "Ovarian stimulation can enlarge ovaries but does not create a separate yolk sac."
    ],
    near: 1,
    closest: "A bleeding corpus luteum arises within the ovary and does not contain gestational structures.",
    clue: "Two distinct implantation sites are visible.",
    reason: "A confirmed intrauterine gestation coexists with a second gestation outside the uterus. Assisted reproduction increases this possibility.",
    take: "An intrauterine pregnancy does not exclude another implantation after assisted reproduction."
  }
];
