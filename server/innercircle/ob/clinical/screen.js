'use strict';

module.exports = require('../../vignettePair')([
  {
    key: "cell-free-dna-screening",
    dx: "Cell-free DNA screening",
    page: 408,
    exp: "p018_1",
    finding: "Analysis of placental DNA fragments in maternal plasma",
    contrast: "A maternal blood sample can estimate risk of common trisomies from about ten weeks.",
    take: "Confirm positive screening results before irreversible decisions.",
    first: "At eleven weeks a patient wants a highly sensitive noninvasive test for common trisomies without a nuchal measurement. She understands a high-risk result will need confirmation. Which test fits?",
    clue: "The test gives a probability rather than a karyotype.",
    reason: "A maternal blood sample can estimate risk of common trisomies from about ten weeks.",
    second: "A maternal blood screen predicts trisomy but amniocyte testing is normal. Which feature of the screening assay explains discordance from confined placental mosaicism?",
    link: "The sampled genetic signal can differ from fetal cells.",
    follow: "Most pregnancy-derived cell-free DNA comes from trophoblast. A placental cell line may therefore produce a discordant result."
  },
  {
    key: "chorionic-villus-sampling",
    dx: "Chorionic villus sampling",
    page: 408,
    exp: "p018_0",
    finding: "First-trimester biopsy of placental projections",
    contrast: "Placental sampling permits invasive genetic diagnosis during the late first trimester.",
    take: "Early tissue diagnosis uses chorionic villi.",
    first: "Both parents carry a pathogenic variant. At twelve weeks they request the earliest available invasive diagnosis of the familial disorder rather than a probability estimate. Which procedure fits?",
    clue: "They want a diagnostic sample now.",
    reason: "Placental sampling permits invasive genetic diagnosis during the late first trimester.",
    second: "A couple receives a diagnostic result at twelve weeks that may reflect mosaicism limited to the placenta. Which collection method could account for this ambiguity?",
    link: "The sampled tissue belongs to the chorion.",
    follow: "Placental villi provide DNA for diagnostic testing. Mosaic results sometimes require later amniocentesis to clarify the fetal genotype."
  },
  {
    key: "amniocentesis",
    dx: "Amniocentesis",
    page: 408,
    exp: "p018_0",
    finding: "Sampling fluid containing shed fetal cells",
    contrast: "After fifteen weeks amniotic fluid can provide fetal cells for diagnostic testing.",
    take: "Amniocentesis supplies fetal cells and fluid.",
    first: "At eighteen weeks a patient with a high-risk aneuploidy screen requests diagnostic chromosome analysis using fetal cells obtained under ultrasound guidance. Which procedure is most appropriate?",
    clue: "The usual first-trimester biopsy window has passed.",
    reason: "After fifteen weeks amniotic fluid can provide fetal cells for diagnostic testing.",
    second: "A geneticist requests fetal karyotyping together with a fluid assay for an open neural tube defect at seventeen weeks. Which sampling method supplies both materials?",
    link: "One specimen provides cells and soluble proteins.",
    follow: "Amniotic fluid contains fetal cells for chromosome analysis and proteins such as alpha-fetoprotein that can aid evaluation of open defects."
  },
  {
    key: "combined-first-trimester-screening",
    dx: "Combined first-trimester screening",
    page: 408,
    exp: "p018_2",
    finding: "Nuchal translucency plus PAPP-A and free beta-hCG",
    contrast: "Early risk assessment combines a sonographic measurement with two serum markers.",
    take: "A combined screen estimates risk.",
    first: "At twelve weeks an ultrasound measures the translucent space behind the fetal neck. A risk estimate incorporates two maternal serum markers from the same visit. Which strategy is being used?",
    clue: "Ultrasound and blood markers are combined.",
    reason: "Early risk assessment combines a sonographic measurement with two serum markers.",
    second: "A patient declines invasive diagnosis and DNA-based testing at twelve weeks. Which measurements can still be combined to estimate early trisomy risk?",
    link: "Look for the marker set appropriate to this gestation.",
    follow: "Nuchal translucency, pregnancy-associated plasma protein A and beta-hCG contribute to a calculated risk rather than a definitive diagnosis."
  },
  {
    key: "second-trimester-quad-screen",
    dx: "Second-trimester quad screen",
    page: 408,
    exp: "p018_2",
    finding: "AFP, hCG, unconjugated estriol and inhibin A",
    contrast: "Four maternal serum analytes provide second-trimester risk information including a signal for open defects.",
    take: "Know the four second-trimester serum markers.",
    first: "A patient first presents at seventeen weeks and elects a four-analyte maternal blood test that assesses aneuploidy risk and can flag open neural tube defects. Which test was ordered?",
    clue: "One marker reflects leakage of fetal protein.",
    reason: "Four maternal serum analytes provide second-trimester risk information including a signal for open defects.",
    second: "At sixteen weeks a laboratory reports a biochemical risk estimate using four markers without fetal DNA analysis. Which panel corresponds to this strategy?",
    link: "This panel includes inhibin.",
    follow: "The quad panel adds inhibin A to AFP, hCG and unconjugated estriol. An abnormal result calls for further assessment."
  }
]);
