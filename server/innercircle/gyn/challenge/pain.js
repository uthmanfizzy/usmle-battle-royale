'use strict';

module.exports = [
  {
    c: "flow-still-visible",
    topic: "Flow still visible",
    kind: "priority",
    page: 356,
    exp: "p037_0",
    stem: "A 19-year-old presents with six hours of abrupt right pelvic pain and repeated vomiting. She had two shorter attacks in the preceding week that resolved spontaneously. Pregnancy testing is negative and she is afebrile. Ultrasound shows an enlarged right ovary containing a 6-cm dermoid, edema of the central stroma and small follicles pushed toward the periphery. The left ovary appears normal. Doppler detects an arterial waveform on the affected side. A colleague suggests waiting until tomorrow because blood flow is present. Which response best protects ovarian function in this clinical setting?",
    options: [
      "Urgent gynecologic assessment for diagnostic laparoscopy",
      "Repeat outpatient ultrasound after the next period",
      "Start empiric oral therapy for pelvic infection",
      "Obtain serial hCG levels over forty-eight hours",
      "Arrange elective fertility testing"
    ],
    why: [
      "This fits selected uncomplicated functional cysts without acute symptoms.",
      "This is appropriate for selected stable patients with a compatible infectious syndrome.",
      "This helps evaluate a stable pregnancy of unknown location.",
      "This is considered for difficulty conceiving after acute disease is addressed."
    ],
    steps: [
      "Recognize abrupt pain and vomiting.",
      "Combine the lead mass with unilateral edema.",
      "Avoid using one arterial signal as a rule-out test."
    ],
    noise: [
      "Prior episodes that resolved can reflect temporary detorsion rather than benign recurring pain."
    ],
    near: 1,
    closest: "Interval imaging risks delaying salvage of a torsed ovary.",
    clue: "Acute unilateral symptoms and stromal edema persist despite an arterial waveform.",
    reason: "Residual arterial flow may persist because of dual supply or intermittent twisting. High clinical suspicion warrants urgent surgical evaluation and detorsion when confirmed.",
    take: "Doppler flow alone cannot exclude torsion."
  },
  {
    c: "negative-cervical-results",
    topic: "Negative cervical results",
    kind: "next-step",
    page: 335,
    exp: "p016_0",
    stem: "A sexually active 22-year-old with a new partner has four days of bilateral pelvic discomfort, new deep dyspareunia and spotting. Pregnancy testing is negative. Examination shows a friable cervix with mucopurulent discharge, cervical motion tenderness and uterine tenderness. Wet preparation shows numerous leukocytes. Ultrasound shows no mass or abscess, the patient is afebrile and she tolerates oral medication. Gonorrhea and chlamydia tests from the cervix are negative. No more likely surgical or urinary cause has emerged and follow-up is reliable. Which plan best addresses the possibility of upper genital tract disease?",
    options: [
      "Begin empiric outpatient PID treatment with early reassessment",
      "Treat only localized cervicitis",
      "Wait for a drainable collection before starting treatment",
      "Proceed directly to emergency laparoscopy for torsion",
      "Use antifungal monotherapy"
    ],
    why: [
      "This fits disease confined to the cervix without upper tract tenderness.",
      "Drainage is considered when an abscess complicates infection and clinical circumstances warrant it.",
      "This is indicated when abrupt unilateral symptoms raise strong concern for twisting.",
      "This treats candidiasis with compatible itching and microscopy."
    ],
    steps: [
      "Exclude pregnancy and competing emergencies.",
      "Identify pelvic organ tenderness with inflammation.",
      "Select outpatient treatment if admission criteria are absent."
    ],
    noise: [
      "An early infection may leave no sonographic collection."
    ],
    near: 1,
    closest: "Isolated cervicitis does not account well for uterine and cervical motion tenderness together.",
    clue: "Pelvic tenderness persists despite negative lower tract testing.",
    reason: "Negative cervical tests do not exclude upper tract infection. The tenderness and inflammatory findings support treatment now with appropriate broad coverage and follow-up within 72 hours.",
    take: "Treat a compatible upper tract syndrome without requiring a positive cervical test."
  }
];
