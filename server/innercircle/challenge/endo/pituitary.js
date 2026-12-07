'use strict';

// Inner Circle · Challenge · Endocrine · Pituitary (notes pp. 277-282).

module.exports = [
  {
    c: "prl-secondary", topic: "Hyperprolactinemia", page: 277,
    stem: "A 32-year-old woman has had no periods for 5 months and has noticed a milky discharge from both nipples. Over the same time she has felt tired, cold and constipated, and has gained 4 kg. She takes no medicines and has no headaches or visual symptoms. A urine pregnancy test is negative. Examination shows dry skin and slow relaxation of the ankle reflexes. Visual fields are full.\nProlactin: 64 ng/mL (normal under 25). Creatinine: 0.8 mg/dL.",
    options: ["TSH and free T4","MRI of the pituitary","Start cabergoline","Transsphenoidal surgery","Repeat prolactin in 6 months"],
    why: [
      "Imaging comes after secondary causes are excluded; a modest rise with these symptoms may not be a tumor at all.",
      "Treating with a dopamine agonist before finding the cause may treat the wrong condition.",
      "Surgery is reserved for prolactinomas that fail or cannot tolerate medical treatment.",
      "Her symptoms need an explanation now, not a repeat test later.",
    ],
    steps: [
      "A prolactin between 20 and 200 ng/mL has many causes besides a prolactinoma.",
      "Pregnancy is excluded and kidney function is normal.",
      "Her symptoms suggest hypothyroidism, which raises prolactin through TRH, so check thyroid function before imaging.",
    ],
    reason: "The notes say a prolactin above 200 ng/mL is virtually diagnostic of a prolactinoma. Mild rises (20 to 200) can also come from drugs, nipple stimulation, pregnancy, hypothyroidism or stress. Work-up rules out kidney disease and hypothyroidism with TSH and thyroxine. Her fatigue, cold intolerance, constipation, weight gain and slow reflexes point to hypothyroidism, so that comes before MRI.",
    clue: "A modest prolactin rise with fatigue, cold intolerance, constipation and slow reflexes.",
    trap: "Going straight to pituitary imaging for any raised prolactin.",
    take: "Mildly raised prolactin: exclude pregnancy, kidney disease and hypothyroidism before MRI.",
  },
  {
    c: "acromegaly-ogtt", topic: "Acromegaly", page: 279,
    stem: "A 47-year-old man is referred because his rings and shoes no longer fit, and his dentist noted that his teeth have spread apart. He snores loudly and has new hypertension. He has numbness in both hands at night. His forehead and jaw are prominent and his hands are large and doughy. Visual fields are full.\nGlucose (fasting): 118 mg/dL. IGF-1: 3 times the upper limit of normal for his age.",
    options: ["Oral glucose suppression test","MRI of the pituitary","Random growth hormone level","Start octreotide while awaiting further tests","Transsphenoidal surgery"],
    why: [
      "Imaging is done after the biochemical diagnosis is confirmed.",
      "Growth hormone is released in pulses, so a single random level is unreliable.",
      "Medical treatment comes after the diagnosis is confirmed and the source is known.",
      "Surgery needs a confirmed diagnosis and a pituitary mass on imaging first.",
    ],
    steps: [
      "Enlarging hands and feet, jaw changes, sleep apnea, hypertension and carpal tunnel syndrome suggest acromegaly.",
      "A raised IGF-1 is the screening test.",
      "Confirm with an oral glucose suppression test, then image the pituitary with MRI.",
    ],
    reason: "In the notes' algorithm for suspected acromegaly, a normal IGF-1 rules it out, while a raised IGF-1 leads to an oral glucose suppression test. Inadequate suppression of growth hormone confirms acromegaly, and only then is the brain imaged with MRI. The notes give the general rule: in endocrinology, imaging follows the biochemical diagnosis.",
    clue: "A raised IGF-1 in a man with typical features, before anything else is confirmed.",
    trap: "Ordering the MRI before the diagnosis is confirmed biochemically.",
    take: "Raised IGF-1: confirm with glucose suppression of GH, then MRI.",
  },
  {
    c: "siadh-restriction", topic: "SIADH", page: 280,
    stem: "A 66-year-old man who smokes is admitted with community-acquired pneumonia. On day 3 he is improving but says he feels a little forgetful and nauseated. He has moist mucous membranes, no edema and no jugular venous distension. He takes no diuretics. Blood pressure is 134/80 mm Hg.\nNa: 127 mEq/L. Serum osmolality: 264 mOsm/kg. Urine osmolality: 460 mOsm/kg. Urine Na: 62 mEq/L. TSH and morning cortisol: normal. Glucose: 104 mg/dL.",
    options: ["Fluid restriction","Isotonic saline infusion","Hypertonic 3% saline bolus","IV furosemide alone","Desmopressin"],
    why: [
      "In SIADH, isotonic saline can lower the sodium further because the kidney excretes the salt and keeps the water.",
      "Hypertonic saline is for severe hyponatremia with seizures or coma; his symptoms are mild.",
      "A diuretic alone does nothing to limit the free water he is taking in.",
      "Desmopressin is ADH; it would make the problem worse.",
    ],
    steps: [
      "Euvolemic hypotonic hyponatremia with concentrated urine and a high urine sodium is SIADH.",
      "Pneumonia, pain and nausea are all triggers for ADH release.",
      "Mild to moderate symptoms: fluid restriction, with salt tablets if needed; hypertonic saline only if severe.",
    ],
    reason: "He is euvolemic with hypotonic hyponatremia (serum osmolality under 275), inappropriately concentrated urine (over 100) and a urine sodium over 40. With normal thyroid and adrenal tests, that is SIADH, here from pneumonia. His symptoms are mild (nausea, forgetfulness), so the notes' management is fluid restriction with or without salt tablets. Hypertonic saline is kept for severe hyponatremia.",
    clue: "Euvolemia, urine osmolality of 460 and urine sodium of 62 during pneumonia.",
    trap: "Giving normal saline for hyponatremia without checking volume status.",
    take: "SIADH with mild symptoms: fluid restriction; 3% saline only for seizures or coma.",
  },
  {
    c: "primary-polydipsia", topic: "Polyuria evaluation", page: 281,
    stem: "A 44-year-old woman with schizoaffective disorder treated with an antipsychotic says she is passing urine all the time. She carries a large water bottle and drinks constantly. A 24-hour urine collection is 7.5 liters. She has no head injury, takes no lithium and has never had pituitary surgery. She is not pregnant.\nNa: 133 mEq/L. Glucose: 92 mg/dL. Calcium: 9.3 mg/dL. Urine osmolality: 80 mOsm/kg.",
    options: ["Primary polydipsia","Central diabetes insipidus","Nephrogenic diabetes insipidus","Osmotic diuresis","Syndrome of inappropriate ADH"],
    why: [
      "Central DI usually causes clear hypernatremia (over 150) because thirst is impaired.",
      "Nephrogenic DI usually causes a normal sodium, and she has none of its causes such as lithium or hypercalcemia.",
      "An osmotic diuresis produces concentrated urine, and her glucose is normal.",
      "SIADH produces concentrated urine, not 7.5 liters of dilute urine.",
    ],
    steps: [
      "More than 3 liters a day of dilute urine is a water diuresis.",
      "The serum sodium separates the causes: low in primary polydipsia, high in central DI, normal in nephrogenic DI.",
      "A sodium under 137 with dilute urine favors primary polydipsia and excludes DI.",
    ],
    reason: "A urine output over 3 liters is true polyuria, and dilute urine means a water diuresis: primary polydipsia or diabetes insipidus. The notes separate them by sodium. Primary polydipsia has a low sodium, central DI a high one, and nephrogenic DI usually a normal one. A sodium below 137 mEq/L with dilute urine favors primary polydipsia and excludes DI. Antipsychotic use is a listed association.",
    clue: "Dilute polyuria with a slightly low sodium in a patient on an antipsychotic.",
    trap: "Calling any large volume of dilute urine diabetes insipidus.",
    take: "Dilute polyuria with sodium under 137: primary polydipsia.",
  },
  {
    c: "sheehan", topic: "Hypopituitarism", page: 282,
    stem: "A 30-year-old woman delivered her second baby 4 months ago after a postpartum hemorrhage that needed 5 units of blood. She could not breastfeed because her milk never came in, and her periods have not returned. She now has fatigue, cold intolerance, constipation and lightheadedness on standing. She has no hyperpigmentation.\nNa: 131 mEq/L. K: 4.2 mEq/L. Glucose: 58 mg/dL. Eosinophils: 9%. TSH: 0.9 mU/L. Free T4: low.",
    options: ["Pituitary infarction after the hemorrhage","Primary adrenal insufficiency","Hashimoto thyroiditis","Postpartum thyroiditis","Postpartum depression with poor oral intake"],
    why: [
      "Primary adrenal failure causes hyperpigmentation and a high potassium because aldosterone is lost too.",
      "Primary hypothyroidism has a high TSH; hers is inappropriately normal with a low free T4.",
      "Postpartum thyroiditis is a primary thyroid problem and would not explain failed lactation, amenorrhea and low glucose.",
      "Depression does not cause low free T4, hypoglycemia and eosinophilia.",
    ],
    steps: [
      "Failure to lactate and amenorrhea after a major postpartum hemorrhage suggest Sheehan syndrome.",
      "Low free T4 with a normal TSH is central hypothyroidism; hypoglycemia and eosinophilia suggest ACTH deficiency.",
      "Potassium is normal because aldosterone is controlled by renin, not ACTH.",
    ],
    reason: "Infarction of the pituitary after postpartum hemorrhage (Sheehan syndrome) is one of the pituitary causes of hypopituitarism in the notes. She has gonadotropin loss (no periods, no lactation), central hypothyroidism (low free T4 with a normal TSH) and ACTH deficiency (postural symptoms, hypoglycemia, eosinophilia). The notes stress that aldosterone stays normal, so potassium is normal and there is no hyperpigmentation.",
    clue: "Failure to lactate after a large hemorrhage, with a low free T4 but an unremarkable TSH.",
    trap: "Reading a normal TSH as normal thyroid function.",
    take: "Central hypothyroidism, hypoglycemia, eosinophilia and normal potassium after postpartum bleeding: pituitary infarction.",
  },
];
