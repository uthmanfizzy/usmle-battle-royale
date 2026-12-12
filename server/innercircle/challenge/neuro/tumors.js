'use strict';

// Inner Circle · Challenge · Neurology · Tumors & Neurocutaneous (notes pp. 847-855).
// Row shape: see ../../challenge.js (NBME-level standard, Dec 2026).

module.exports = [
  {
    c: "vhl-pheo-first", topic: "Von Hippel-Lindau disease", page: 854, kind: "sequence",
    stem: "A 29-year-old woman is referred to neurosurgery with 3 months of morning headache, vomiting and a wide-based gait. MRI shows a 3-cm cystic right cerebellar mass with an enhancing mural nodule and early obstructive hydrocephalus. She is alert and her symptoms are stable over a week. She describes episodes of pounding headache with sweating and palpitations that she blamed on anxiety. Her father had a kidney removed for cancer at 41 and her brother has had laser treatment for an eye tumor. Blood pressure in clinic is 168/102 mm Hg and later 132/84. Surgery is being planned for next week.\nHemoglobin: 17.8 g/dL.\nGlucose: 128 mg/dL.",
    options: ["Plasma metanephrines before surgery", "Proceed with resection next week as planned", "Whole-brain radiation instead of surgery", "Start propranolol for the blood pressure", "Genetic testing and surgery after the results"],
    why: [
      "Proceeding would be appropriate if a pheochromocytoma had been excluded first.",
      "Radiation is considered for unresectable lesions or poor surgical candidates.",
      "A beta blocker before alpha blockade would be dangerous if she has a pheochromocytoma.",
      "Genetic testing is used to confirm VHL and screen relatives, but it does not change the immediate surgical risk.",
    ],
    near: 1,
    closest: "Her cerebellar tumor needs surgery, so going ahead as planned is tempting. But a cerebellar hemangioblastoma with a family history of kidney cancer and retinal tumors means VHL, and her paroxysms and labile hypertension suggest a pheochromocytoma. An undiagnosed pheochromocytoma can cause a fatal hypertensive crisis under anesthesia, so metanephrines come first.",
    steps: [
      "Cystic cerebellar mass with a mural nodule: hemangioblastoma.",
      "Family history of renal cancer and retinal tumors points to VHL.",
      "Paroxysmal headache, sweating, palpitations and labile BP suggest pheochromocytoma.",
      "Exclude pheochromocytoma (and alpha-block if present) before any surgery.",
    ],
    reason: "Von Hippel-Lindau disease causes cerebellar and retinal hemangioblastomas, pheochromocytoma and clear cell renal cell carcinoma. Surveillance includes eye examination, plasma or urine metanephrines and MRI of the brain, spine and abdomen; tumors are resected.",
    clue: "Cerebellar hemangioblastoma with paroxysmal hypertension and a family history of kidney cancer.",
    noise: [
      "The raised hemoglobin is erythropoietin from the hemangioblastoma, not a separate problem.",
      "Mild hyperglycemia can come from catecholamine excess and is not diabetes to treat first.",
    ],
    take: "VHL patient before surgery: rule out pheochromocytoma (metanephrines).",
  },
  {
    c: "epidural-mets-radioresistant", topic: "Spinal cord metastases", page: 850, kind: "next-step",
    stem: "A 62-year-old man with metastatic clear cell renal cell carcinoma has 2 weeks of severe mid-back pain that is worse lying down and with movement, and since yesterday numbness from the waist down. He received IV dexamethasone in the emergency department 2 hours ago. He has bilateral leg weakness 4/5, brisk reflexes and a sensory level at T10. Bladder function is normal. He is fully independent and works part time; his oncologist expects a survival of more than a year.\nMRI of the spine: epidural tumor at T9 compressing the cord, with destruction of the vertebral body and pedicles and 40% collapse; the spine is judged unstable.\nPlatelets: 220,000/mm3. INR: 1.0.",
    options: ["Decompression and stabilization", "Radiation therapy alone", "Continue steroids and observe", "Start systemic targeted therapy alone", "Vertebroplasty"],
    why: [
      "Radiation alone would be appropriate for a radiosensitive tumor (eg, lymphoma, myeloma) with a stable spine.",
      "Steroids alone would only be considered for a patient too frail for surgery or radiation; they are a bridge.",
      "Systemic therapy is used for disease control after the cord is protected; it acts too slowly to rescue it.",
      "Vertebroplasty treats painful compression fractures without epidural compression or instability.",
    ],
    near: 1,
    closest: "Radiation is the usual treatment for malignant cord compression and avoids an operation. But renal cell carcinoma is radioresistant and his spine is unstable with collapse, so radiation alone cannot relieve the compression or stabilize the spine. Fit patients with radioresistant tumors or an unstable spine need surgical decompression, usually followed by radiation.",
    steps: [
      "Malignant epidural cord compression with deficits: steroids given, MRI done.",
      "Renal cell carcinoma responds poorly to conventional radiation.",
      "Vertebral collapse with pedicle destruction makes the spine unstable.",
      "He is fit with a good prognosis: surgical decompression and stabilization.",
    ],
    reason: "Suspected epidural spinal cord compression is treated as an emergency with empiric high-dose corticosteroids and MRI to confirm it and assess stability. Highly radiosensitive tumors may be treated with radiation; radioresistant tumors and an unstable spine need surgical evaluation.",
    clue: "Cord compression from radioresistant renal cancer with an unstable spine in a fit patient.",
    noise: [
      "Normal bladder function does not make the compression less urgent.",
      "Normal platelets and INR only show he is safe for surgery.",
    ],
    take: "Cord compression from a radioresistant tumor or unstable spine: surgery.",
  },
  {
    c: "nf1-vision", topic: "Neurofibromatosis type 1", page: 852, kind: "interpretation",
    stem: "A 5-year-old boy with neurofibromatosis type 1 is brought because his teacher says he squints at the board and his kindergarten screening showed reduced vision in the left eye. His mother has NF1 and says his last eye exam 18 months ago was normal. He has many cafe-au-lait macules, axillary freckling and two cutaneous neurofibromas. He is otherwise developing normally, although he has mild ADHD. Visual acuity is 20/30 on the right and 20/80 on the left, with a left relative afferent pupillary defect. The left optic disc looks pale and there is mild left proptosis. Slit-lamp examination shows several pigmented iris nodules in both eyes.",
    options: ["Optic pathway glioma", "Refractive error needing glasses", "Lisch nodules blocking vision", "Amblyopia from a lazy eye", "Methylphenidate side effect"],
    why: [
      "A refractive error would improve with a pinhole and causes no afferent defect or disc pallor.",
      "Lisch nodules are used as a diagnostic sign of NF1; they are iris hamartomas that do not affect vision.",
      "Amblyopia would be suspected with strabismus or anisometropia and a normal pupil exam.",
      "Stimulants do not cause unilateral optic neuropathy.",
    ],
    near: 3,
    closest: "Lisch nodules are an obvious eye finding in NF1, so blaming them is tempting, but they are harmless iris hamartomas. Reduced acuity with an afferent pupillary defect, a pale disc and proptosis show an optic nerve problem, and optic glioma is the key NF1 tumor at this age. Any vision change needs MRI of the brain and orbits.",
    steps: [
      "NF1 child with new unilateral visual loss.",
      "Afferent pupillary defect and disc pallor localize to the optic nerve.",
      "Proptosis suggests an orbital optic nerve mass.",
      "MRI of the brain and orbits for optic pathway glioma.",
    ],
    reason: "In neurofibromatosis type 1, yearly ophthalmologic examinations screen for optic glioma, and MRI of the brain and orbits is required for any vision change.",
    clue: "NF1 with an afferent pupillary defect, disc pallor and proptosis.",
    noise: [
      "Lisch nodules are expected in NF1 and do not cause visual loss.",
      "His ADHD and squinting at the board distract toward a simple refraction problem.",
    ],
    take: "NF1 + any vision change: MRI brain and orbits for optic glioma.",
  },
];
