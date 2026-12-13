'use strict';

module.exports = [
  {
    c: "a-high-risk-screen",
    topic: "A high-risk screen",
    kind: "sequence",
    page: 408,
    exp: "p018_0",
    stem: "A 36-year-old at 12 weeks and two days receives a cell-free DNA report indicating high probability of trisomy 21. Her first ultrasound showed normal fetal size, no obvious structural anomalies and a normal nuchal translucency. A friend tells her that the blood test is more than 99 percent sensitive, so the fetus must be affected. She wants diagnostic confirmation at the earliest appropriate time before making decisions and accepts the small procedural risks. The placenta is accessible, there is a single fetus and a specialist is available this week. After genetic counselling, what should be offered to meet her stated priority?",
    options: [
      "Chorionic villus sampling now",
      "Amniocentesis after fifteen weeks",
      "Another cell-free DNA sample",
      "Second-trimester serum screening",
      "A detailed anatomy scan alone"
    ],
    why: [
      "This is appropriate when later testing of amniotic cells is preferred.",
      "Repeat sampling may be considered after certain nonreportable screens.",
      "This is used for initial risk assessment in selected unscreened pregnancies.",
      "Anatomy assessment is recommended for structural evaluation but cannot establish a karyotype."
    ],
    steps: [
      "Separate sensitivity from predictive value.",
      "Identify the request for diagnosis.",
      "Choose an invasive test within the gestational window."
    ],
    noise: [
      "Normal nuchal translucency cannot exclude aneuploidy."
    ],
    near: 1,
    closest: "Amniocentesis provides diagnostic material later but does not meet her earliest timing preference.",
    clue: "She is already twelve weeks and accepts invasive testing.",
    reason: "A high-risk screen needs diagnostic confirmation. Sampling chorionic villi is available at this gestation and can provide early chromosome analysis.",
    take: "Offer diagnosis after a positive screen and explain the possibility of placental mosaicism."
  },
  {
    c: "discordant-genetic-results",
    topic: "Discordant genetic results",
    kind: "interpretation",
    page: 408,
    exp: "p018_1",
    stem: "A screening test performed on maternal blood at eleven weeks predicts a high probability of a chromosome abnormality. Diagnostic testing of amniotic cells at seventeen weeks shows a normal karyotype. A detailed scan shows no anomalies. Early scans documented a singleton, maternal testing is normal and identity checks confirm the samples belong to the correct patient. After delivery the infant's peripheral blood is normal, but analysis of multiple placental regions finds a mixture of normal and abnormal cell lines. Which mechanism most directly reconciles the original result with the subsequent fetal and neonatal testing?",
    options: [
      "Confined placental mosaicism",
      "Generalized fetal mosaicism",
      "Maternal chromosomal mosaicism",
      "An early demised cotwin",
      "An isolated specimen mix-up"
    ],
    why: [
      "This fits mixed cell lines demonstrated in fetal tissues.",
      "This is considered when a maternal cell line accounts for the signal.",
      "This can cause discordance after a documented vanishing twin.",
      "This would be supported by discordant identity testing."
    ],
    steps: [
      "Identify the source of each sample.",
      "Compare placental and fetal results.",
      "Locate the abnormal cell line."
    ],
    noise: [
      "A normal anatomy scan is reassuring but cannot by itself settle a chromosome question."
    ],
    near: 1,
    closest: "Fetal mosaicism would require evidence of abnormal fetal cells, which is lacking here.",
    clue: "The abnormal line was demonstrated specifically in placental tissue.",
    reason: "The pregnancy-derived component of circulating cell-free DNA originates largely from trophoblast, so an abnormal placental clone can affect screening without affecting fetal cells.",
    take: "The genetic source of a screening signal matters."
  }
];
