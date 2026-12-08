'use strict';

// Inner Circle · Challenge · Nephrology · Hematuria, Cancer & Drugs (notes pp. 47-51).
// Row shape: see ../../challenge.js (NBME-level standard, Dec 2026).

module.exports = [
  {
    c: "hematuria-anticoagulation", topic: "Hematuria", page: 50, kind: "exception",
    stem: "A 72-year-old man on warfarin for atrial fibrillation has had two episodes of visible red urine over the past week, with small clots, and no pain. He smoked 30 pack-years and quit 10 years ago, and worked as a painter. He has had no recent trauma, fever or dysuria. His INR has been stable between 2.0 and 3.0 at monthly checks. He asks if the blood is just from his 'blood thinner'. He also takes metoprolol and has mild benign prostatic hyperplasia with nocturia once a night.\nINR today: 2.6. Hemoglobin: 13.1 g/dL. Platelets: 210,000/mm3.\nCreatinine: 1.0 mg/dL.\nUrinalysis: many normal-shaped red cells; no protein, white cells or casts.\nUrine culture: negative.",
    options: ["CT urogram and cystoscopy", "Stop warfarin and repeat urinalysis in 1 month", "Reduce the warfarin target and observe", "Reassure him that warfarin explains the bleeding", "Urine cytology alone"],
    why: [
      "Stopping warfarin and observing would be considered only if the INR were supratherapeutic and the hematuria cleared with a full workup still planned.",
      "Lowering the INR target is used to reduce bleeding risk, but it does not find the source.",
      "Reassurance would be appropriate only after a full evaluation is normal.",
      "Cytology is used as an add-on test; it misses many low-grade tumors and cannot replace cystoscopy.",
    ],
    near: 3,
    closest: "Warfarin seems to explain the bleeding, which is why reassurance is tempting. But at a therapeutic INR, anticoagulants unmask an underlying lesion rather than cause hematuria on their own. A former smoker and painter over 35 with gross hematuria needs a full evaluation for urothelial cancer.",
    steps: [
      "Gross hematuria with no trauma, stones, infection or glomerular features.",
      "His INR is therapeutic, so the anticoagulant is unlikely to be the sole cause.",
      "Age over 35, smoking and occupational solvent exposure are risk factors for urothelial cancer.",
      "Evaluate with CT urogram for the upper tract and cystoscopy for the bladder.",
    ],
    reason: "Patients over 35 with gross hematuria should be evaluated for urological malignancy with a CT urogram and cystoscopy. Anticoagulation at a therapeutic level does not explain hematuria, and a significant number of these patients have an underlying lesion. His smoking and occupational exposures raise the risk of bladder cancer further.",
    clue: "Gross hematuria at a therapeutic INR in a former smoker and painter.",
    noise: [
      "Warfarin use is the distractor; the INR is in range.",
      "A normal hemoglobin shows minor blood loss and does not lower cancer risk.",
      "Quitting smoking 10 years ago reduces but does not remove his risk.",
    ],
    take: "Hematuria on anticoagulants at a therapeutic level: full workup (CT urogram plus cystoscopy).",
  },
  {
    c: "hematuria-infection-sequence", topic: "Hematuria", page: 50, kind: "sequence",
    stem: "A 34-year-old woman has 2 days of dysuria, urgency, suprapubic pain and pink urine. She has no flank pain or fever. She has had one previous UTI. She does not smoke and has no occupational exposures. She is not pregnant. She takes an oral contraceptive. Her mother had a kidney stone. She exercises regularly and her last menstrual period ended 10 days ago.\nTemperature: 36.9 C (98.4 F).\nUrinalysis: positive leukocyte esterase and nitrites, many white cells, 20-50 normal-shaped red cells per high-power field, no casts, trace protein.\nUrine culture: pending.\nCreatinine: 0.7 mg/dL.\nShe asks whether she needs a scan or a camera test because of the blood.",
    options: ["Treat, then repeat urinalysis", "CT urogram and cystoscopy now", "Noncontrast CT for a kidney stone", "Kidney biopsy", "No antibiotics until the culture is back"],
    why: [
      "CT urogram and cystoscopy are used when gross hematuria has no evidence of glomerular disease or infection, or when it persists after infection is treated.",
      "Noncontrast CT is used for suspected stones with colicky flank pain.",
      "Biopsy is used for glomerular hematuria with red cell casts, proteinuria or rising creatinine.",
      "Waiting for culture would be reasonable only if the diagnosis were unclear; this is typical cystitis and should be treated now.",
    ],
    near: 1,
    closest: "Visible hematuria often needs CT urogram and cystoscopy, which is why that option is tempting. But when there is evidence of infection, the first step is to treat it and repeat the urinalysis. Only if hematuria persists after the infection clears does she need imaging and cystoscopy.",
    steps: [
      "Gross hematuria: first ask about trauma or stones, then look for infection.",
      "Dysuria, urgency, pyuria and nitrites show cystitis, a common cause of hemorrhagic cystitis.",
      "Treat the infection.",
      "Repeat the urinalysis after treatment; investigate further only if hematuria persists.",
    ],
    reason: "In the evaluation of gross hematuria, evidence of infection is managed with antibiotics first. Hemorrhagic cystitis is common, and the blood clears with treatment. If hematuria persists after the infection resolves, the workup continues with imaging and cystoscopy, especially in patients with risk factors.",
    clue: "Visible hematuria with clear signs of cystitis in a young, low-risk woman.",
    noise: [
      "Her mother's kidney stone does not change the approach without colic.",
      "Trace protein is common with infection and bleeding, and there are no casts.",
      "Oral contraceptives are not related to hematuria.",
    ],
    take: "Gross hematuria with UTI: treat the infection, then repeat urinalysis; investigate if it persists.",
  },
  {
    c: "cystoscopy-irritative", topic: "Bladder cancer", page: 48, kind: "next-step",
    stem: "A 66-year-old man has had urinary frequency, urgency and burning on urination for 4 months. Three urine cultures over this time were negative, and two courses of antibiotics and a trial of tamsulosin did not help. He smoked 2 packs a day for 40 years and still smokes. He worked in a rubber factory. He has not seen visible blood, has no fever or weight loss and empties his bladder well.\nUrinalysis: 6-10 red cells per high-power field, 5-10 white cells, nitrite negative; no casts or protein.\nPost-void residual: 30 mL. PSA: 1.8 ng/mL.\nCreatinine: 0.9 mg/dL.\nRenal ultrasound: normal kidneys; bladder wall not well seen.",
    options: ["Cystoscopy with urine cytology", "A third course of antibiotics", "Start oxybutynin for overactive bladder", "Prostate biopsy", "Repeat urinalysis in 6 months"],
    why: [
      "More antibiotics are used for a culture-proven infection; his cultures are repeatedly negative.",
      "Antimuscarinics are used for overactive bladder once serious causes of irritative symptoms are excluded.",
      "Prostate biopsy is used when PSA or examination suggests prostate cancer; his PSA is normal.",
      "Watchful waiting would be acceptable for a young, low-risk patient with a single trace finding, not this picture.",
    ],
    near: 2,
    closest: "Frequency and urgency are common in older men and are often labeled overactive bladder. But persistent irritative symptoms without infection, with microscopic hematuria and sterile pyuria in a heavy smoker with occupational exposure, can be carcinoma in situ of the bladder. Cystoscopy with cytology is needed before treating symptoms.",
    steps: [
      "Persistent irritative voiding symptoms with repeatedly negative cultures.",
      "Microscopic hematuria and sterile pyuria are present.",
      "Heavy smoking and rubber-industry chemicals are major bladder cancer risk factors.",
      "Irritative symptoms without infection are an indication for cystoscopy; add urine cytology.",
    ],
    reason: "Indications for cystoscopy include irritative symptoms without urinary infection and microscopic hematuria in a patient at increased risk of malignancy. Bladder cancer, especially carcinoma in situ, can cause frequency, urgency and dysuria. Cystoscopy with biopsy is the gold standard, and urine cytology helps detect high-grade disease.",
    clue: "Irritative symptoms with sterile pyuria and hematuria in a heavy smoker with occupational exposure.",
    noise: [
      "A normal PSA and small residual argue against a prostate cause of his symptoms.",
      "A normal renal ultrasound does not assess the bladder lining.",
      "Absence of visible hematuria does not lower the concern.",
    ],
    take: "Irritative bladder symptoms without infection in a smoker: cystoscopy (carcinoma in situ).",
  },
];
