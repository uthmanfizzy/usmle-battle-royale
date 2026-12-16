'use strict';

// Inner Circle · Blood & Oncology. Page numbers follow the printed notes (582–621).
module.exports = [
  {
    c: "evaluating-a-suspected-malignancy",
    topic: "Evaluating a suspected malignancy",
    page: 607,
    stem: "A former smoker has weight loss, a hilar mass, multiple liver lesions and a firm 2-cm node above the left clavicle. The node can be sampled safely under ultrasound guidance. Which site would most efficiently provide both a tissue diagnosis and evidence of spread?",
    options: [
      "The supraclavicular lymph node",
      "A liver lesion by laparoscopy",
      "Bone marrow",
      "A random colon biopsy",
      "Nothing; start chemotherapy"
    ],
    why: [
      "Liver biopsy is more invasive.",
      "Marrow is not the easiest site.",
      "Random biopsies are not targeted.",
      "Treatment needs a tissue diagnosis."
    ],
    clue: "An accessible abnormal node lies outside the primary mass.",
    reason: "Sampling a suspicious accessible site can establish histology and clarify stage while avoiding a more invasive procedure. The target must yield enough tissue for planned testing.",
    take: "Choose a low-risk diagnostic target that also informs staging."
  },
  {
    c: "evaluating-a-suspected-malignancy",
    topic: "Evaluating a suspected malignancy",
    page: 608,
    stem: "A retired textile worker presents with painless visible hematuria. Cystoscopy shows a papillary bladder lesion and biopsy confirms urothelial carcinoma. He has never smoked but spent decades mixing industrial pigments. Which exposure most likely contributed?",
    options: [
      "Aromatic amine dyes",
      "Aflatoxin",
      "Dietary nitrates",
      "Hemochromatosis",
      "Early menarche"
    ],
    why: [
      "Aflatoxin causes liver cancer.",
      "Nitrates are linked to gastric cancer.",
      "Hemochromatosis causes liver cancer.",
      "Early menarche is a breast cancer risk."
    ],
    clue: "The occupational history involves dye manufacture.",
    reason: "Metabolites of certain aromatic amines reach the urinary tract and expose the urothelium to carcinogens. The work history is particularly useful in a nonsmoker.",
    take: "Ask about historical dye and rubber industry exposure in urothelial cancer.",
    exp: "p027_0"
  },
  {
    c: "cardiac-effects-of-systemic-therapy",
    topic: "Cardiac effects of systemic therapy",
    page: 608,
    stem: "A woman with HER2-positive breast cancer is scheduled to start trastuzumab. She has normal exercise tolerance and no signs of congestion. Which baseline test gives the most relevant comparison if she later develops asymptomatic treatment-related ventricular dysfunction?",
    options: [
      "Baseline echocardiogram",
      "Baseline pulmonary function tests",
      "Baseline audiogram",
      "Baseline bone density scan",
      "Baseline nerve conduction study"
    ],
    why: [
      "PFTs are for bleomycin.",
      "Audiograms are for cisplatin.",
      "Bone density is for aromatase inhibitors.",
      "Nerve studies are not routine."
    ],
    clue: "The planned therapy can impair systolic function before symptoms appear.",
    reason: "An echocardiogram establishes ventricular function before exposure. Serial assessment can identify a clinically important decline even when the examination remains normal.",
    take: "Establish a ventricular baseline before HER2-directed therapy.",
    exp: "p027_1"
  },
  {
    c: "cardiac-effects-of-systemic-therapy",
    topic: "Cardiac effects of systemic therapy",
    page: 608,
    stem: "A lymphoma survivor received a high cumulative dose of doxorubicin years ago. He now has progressive exertional dyspnea, global hypokinesis and no obstructive coronary disease. Which injury pattern is classically associated with this exposure?",
    options: [
      "Cumulative cardiomyocyte injury",
      "It is from stunning and fully reversible",
      "It is dose-independent and always transient",
      "It only causes arrhythmia",
      "It is caused by coronary spasm"
    ],
    why: [
      "Trastuzumab-related dysfunction is often reversible, but complete recovery is never guaranteed.",
      "The risk rises with cumulative anthracycline exposure and dysfunction may persist.",
      "It causes cardiomyopathy, not just arrhythmia.",
      "Coronary spasm is a 5-FU effect."
    ],
    clue: "Delayed ventricular dysfunction follows substantial anthracycline exposure.",
    reason: "Anthracyclines may cause cumulative cardiomyocyte injury and loss. Recovery is possible, especially with early recognition, but structural injury can persist.",
    take: "Think cumulative myocardial injury after anthracyclines.",
    exp: "p027_1"
  },
  {
    c: "radiation-biology",
    topic: "Radiation biology",
    page: 609,
    stem: "A patient receiving pelvic irradiation develops diarrhea and painful mucositis while surrounding skeletal muscle remains relatively unaffected. Biopsy shows loss of proliferating intestinal crypt cells. Which property best explains the difference in early tissue sensitivity?",
    options: [
      "Rapid division, poor repair",
      "They lack oxygen",
      "They have few mitochondria",
      "They express radiation receptors",
      "They are always near the skin"
    ],
    why: [
      "Low oxygen makes cells more resistant.",
      "Mitochondrial abundance does not explain the rapid loss of dividing crypt progenitors.",
      "There are no radiation receptors.",
      "Deep intestinal crypts can be injured within a pelvic radiation field regardless of distance from the skin."
    ],
    clue: "The affected epithelium depends on constant cell renewal.",
    reason: "Radiation-induced DNA lesions become particularly consequential when cells attempt division. Loss of rapidly cycling progenitors quickly compromises the epithelial barrier.",
    take: "Rapid turnover makes mucosal injury apparent early.",
    exp: "p028_0"
  },
  {
    c: "radiation-biology",
    topic: "Radiation biology",
    page: 609,
    stem: "Two tumor cell lines receive identical ionizing radiation. The line with defective repair of breaks involving both DNA backbones loses far more colony-forming ability. Which lesion is most closely associated with this loss of reproductive survival?",
    options: [
      "Double-strand breaks",
      "Single-strand breaks",
      "Thymine dimers",
      "Base mismatches",
      "Telomere shortening"
    ],
    why: [
      "Single-strand breaks are easily repaired.",
      "Thymine dimers are characteristic of ultraviolet exposure rather than ionizing radiation.",
      "Mismatches are not the main injury.",
      "Telomeres are not the mechanism."
    ],
    clue: "Repair failure involves paired disruptions in the DNA backbone.",
    reason: "Breakage of both strands can separate chromosome fragments and cause lethal rearrangements. A single intact strand would offer a template for simpler repair.",
    take: "Ionizing radiation can produce lethal chromosome breaks.",
    exp: "p028_0"
  },
  {
    c: "tumor-lysis-and-the-kidney",
    topic: "Tumor lysis and the kidney",
    page: 612,
    stem: "A patient with bulky lymphoma develops oliguria and uric acid of 15 mg/dL shortly after chemotherapy. Potassium is being monitored and G6PD activity was normal before treatment. There is no pulmonary edema. Which strategy directly lowers the existing urate burden?",
    options: [
      "IV fluids and rasburicase",
      "Allopurinol alone",
      "Calcium infusion first",
      "Restrict fluids",
      "Stop all monitoring"
    ],
    why: [
      "Allopurinol does not clear uric acid already made.",
      "Calcium can precipitate with phosphate.",
      "Fluids are needed, not restriction.",
      "Telemetry and frequent labs are needed."
    ],
    clue: "Marked hyperuricemia is already present.",
    reason: "Rasburicase converts existing uric acid to more soluble allantoin. Appropriate IV hydration supports clearance, whereas allopurinol reduces new uric acid formation.",
    take: "Distinguish preventing uric acid production from clearing existing urate.",
    exp: "p031_0"
  },
  {
    c: "tumor-lysis-and-the-kidney",
    topic: "Tumor lysis and the kidney",
    page: 613,
    stem: "After induction therapy for leukemia, a patient develops rising creatinine, phosphate of 9.8 mg/dL and falling calcium despite effective urate control. Ultrasound excludes urinary tract obstruction. How can the phosphate load itself impair filtration?",
    options: [
      "Crystals block the tubules",
      "Phosphate causes glomerulonephritis",
      "Phosphate constricts the renal artery",
      "Phosphate causes nephrotic syndrome",
      "Phosphate causes papillary necrosis"
    ],
    why: [
      "The phosphate burden promotes precipitation in tubules rather than immune inflammation of glomeruli.",
      "The temporal link to cell lysis favors crystal deposition over large-vessel narrowing.",
      "Nephrotic syndrome would feature heavy proteinuria and hypoalbuminemia.",
      "Papillary necrosis reflects medullary ischemia rather than precipitation of calcium phosphate."
    ],
    clue: "Kidney injury progresses with severe hyperphosphatemia despite low urate.",
    reason: "Released phosphate binds calcium and can precipitate within renal tubules. Intratubular obstruction and inflammation contribute to acute kidney injury.",
    take: "Consider calcium phosphate deposition even after urate normalizes.",
    exp: "p032_0"
  }
];
