'use strict';

module.exports = [
  {
    c: "a-documented-immediate-allergy",
    topic: "A documented immediate allergy",
    kind: "next-step",
    page: 411,
    exp: "p021_0",
    stem: "A pregnant patient at eighteen weeks has a new generalized rash involving the palms and soles, reactive treponemal testing and a high quantitative nontreponemal titer. Her earlier screen was negative. She remembers rapid facial swelling and wheezing with penicillin, and allergy evaluation confirms an immediate hypersensitivity reaction. Ultrasound shows no fetal abnormalities. She asks whether a convenient oral antibiotic previously used by her nonpregnant partner could provide the same fetal protection. The obstetric and allergy teams can arrange monitored care today. Which approach best treats the maternal infection and protects the fetus?",
    options: [
      "Desensitize and give stage-appropriate penicillin G",
      "Substitute an oral doxycycline course",
      "Give the usual injection without allergy precautions",
      "Repeat screening without treating the positive result",
      "Give intrapartum group B streptococcal prophylaxis alone"
    ],
    why: [
      "This may be considered for selected nonpregnant patients with early syphilis.",
      "This is appropriate when immediate allergy has been excluded.",
      "Repeat testing is useful when initial serology is equivocal and suspicion is low.",
      "This is used for prevention of early neonatal group B streptococcal disease."
    ],
    steps: [
      "Recognize secondary syphilis.",
      "Establish that the allergy is genuine.",
      "Arrange monitored desensitization followed by treatment."
    ],
    noise: [
      "Normal fetal imaging does not remove the need for treatment."
    ],
    near: 1,
    closest: "An alternative regimen used outside pregnancy cannot be assumed to protect the fetus.",
    clue: "Both maternal and fetal efficacy must be established.",
    reason: "Penicillin is the established treatment for fetal infection and prevention of congenital syphilis. Confirmed immediate allergy requires supervised desensitization.",
    take: "Pregnancy changes the treatment implications of a penicillin allergy."
  },
  {
    c: "a-childhood-skeletal-clue",
    topic: "A childhood skeletal clue",
    kind: "diagnosis",
    page: 411,
    exp: "p021_1",
    img: "q_saber_shins",
    alt: "Illustration of lower legs with anterior bowing of both tibias.",
    stem: "An eight-year-old adopted child is evaluated for progressive hearing difficulty and episodes of painful photophobia. The lower legs are shown. Records from infancy mention persistent blood-tinged nasal discharge and an unexplained rash on the soles. Growth and nutrition are currently normal. An eye specialist finds interstitial keratitis rather than a retinal scar. Calcium, phosphate and vitamin D measurements are normal. A relative wonders whether the hearing deficit and leg appearance are unrelated consequences of poor early nutrition. Which single prenatal condition best links the early history, ocular disease and skeletal finding?",
    options: [
      "Congenital syphilis",
      "Congenital rubella",
      "Congenital toxoplasmosis",
      "Congenital cytomegalovirus",
      "Nutritional rickets"
    ],
    why: [
      "This fits hearing loss with cataracts and a patent ductus.",
      "This typically causes chorioretinitis with intracranial findings.",
      "This fits hearing loss with periventricular calcification and microcephaly.",
      "This causes metaphyseal abnormalities and bowed limbs in a compatible metabolic setting."
    ],
    steps: [
      "Identify anterior tibial curvature.",
      "Distinguish corneal from retinal inflammation.",
      "Connect late signs with infant rhinitis."
    ],
    noise: [
      "Nutritional concerns make rickets plausible but do not explain the complete history."
    ],
    near: 1,
    closest: "Rubella can impair hearing but cataracts and congenital heart disease would be more characteristic.",
    clue: "The early sole rash and later interstitial keratitis span two disease stages.",
    reason: "Anterior tibial bowing can result from chronic periosteal disease. The combination with keratitis and hearing impairment supports late congenital syphilis.",
    take: "Use the anatomic site of eye disease to distinguish congenital syndromes."
  }
];
