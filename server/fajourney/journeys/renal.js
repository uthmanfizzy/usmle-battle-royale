'use strict';

/**
 * FA Clinical Journeys — Renal & Genitourinary (electrolytes).
 * Shape documented in ./obstetrics.js. Original wording throughout.
 */

module.exports = [
  {
    id: 'renal-hyponatremia',
    system: 'renal2',
    section: 'Electrolytes',
    concept: 'Hyponatremia',
    title: 'Tonicity, symptoms, then volume',
    tags: ['hyponatremia', 'SIADH', 'hypertonic saline', 'osmotic demyelination'],
    refs: [
      { src: 'First Aid Clinical Algorithms — Hyponatremia (cross-referenced from Ch. 26, SAH)', page: '206-210' },
      { src: 'Verbalis et al. Diagnosis, evaluation, and treatment of hyponatremia: expert panel recommendations. Am J Med 2013' },
      { src: 'Spasovski et al. Clinical practice guideline on diagnosis and treatment of hyponatraemia. Eur J Endocrinol 2014' },
    ],
    review: { checked: '2026-12-10', status: 'draft' },

    l1: {
      book: 'First Aid Clinical Algorithms', page: '206',
      stem: 'A 58-year-old man has a serum sodium of 126 mEq/L on routine labs. Which test should be checked first to classify the hyponatremia?',
      options: [
        'Serum osmolality',
        'Urine sodium concentration',
        'Plasma antidiuretic hormone level',
        'Urine osmolality',
        'Thyroid-stimulating hormone',
      ],
      explanation: 'The first question is whether the blood is really dilute. ==Serum osmolality== sorts hyponatremia into three groups. ==Normal osmolality (about 275-295)== is pseudohyponatremia, a lab artifact from very high lipids or protein. ==High osmolality== means another solute such as ==glucose or mannitol== is pulling water out of cells. Only ==low osmolality (true hypotonic hyponatremia)== goes on to volume status and urine studies. ADH levels are not used in practice.',
    },

    l2: {
      stem: 'A euvolemic 70-year-old woman has sodium 122 mEq/L, serum osmolality 255 mOsm/kg, urine osmolality 480 mOsm/kg and urine sodium 45 mEq/L. What does the urine osmolality of 480 tell you?',
      options: [
        'ADH is acting even though her blood is dilute',
        'Her kidneys are correctly excreting the extra free water',
        'She is volume depleted and her kidneys are holding on to sodium',
        'She drinks more water than her kidneys can possibly excrete',
        'The serum sodium is a laboratory artifact from high lipids',
      ],
      means: 'With dilute blood, ADH should switch off and the urine should be maximally dilute (urine osmolality below about 100). A urine osmolality of 480 means water is being held back by ADH that should not be there.',
      matters: 'This is the signature of SIADH (with a urine sodium above 30 and a euvolemic exam). It tells you that giving isotonic saline will not fix it: the kidney keeps the water and excretes the salt, and the sodium can fall further.',
      shift: 'You stop thinking about fluid loss or overload and start looking for the cause of inappropriate ADH: drugs (SSRIs, carbamazepine, cyclophosphamide), lung disease and small cell cancer, CNS disease, pain and nausea after surgery. Also exclude hypothyroidism and adrenal insufficiency, which mimic it.',
      rule: 'Dilute blood plus concentrated urine means ADH is on. The urine osmolality tells you whether ADH is acting; the urine sodium and the exam tell you why.',
    },

    l3: {
      case: 'An adult is found to have a serum sodium of 119 mEq/L.',
      ask: 'What is the best initial treatment?',
      variables: [
        { id: 'osm', label: 'Serum osmolality', base: 'low', options: [
          { v: 'low', label: 'Low (250)' }, { v: 'normal', label: 'Normal (288)' }, { v: 'high', label: 'High (310), glucose 900' },
        ] },
        { id: 'sx', label: 'Symptoms', base: 'mild', options: [
          { v: 'mild', label: 'None or mild (nausea, unsteady)' }, { v: 'severe', label: 'Severe (seizure, obtunded)' },
        ] },
        { id: 'vol', label: 'Volume status', base: 'eu', options: [
          { v: 'hypo', label: 'Hypovolemic (vomiting, dry)' }, { v: 'eu', label: 'Euvolemic' }, { v: 'hyper', label: 'Hypervolemic (heart failure, edema)' },
        ] },
      ],
      choices: [
        { id: 'hypertonic', label: '3% hypertonic saline bolus' },
        { id: 'ns', label: 'Isotonic (0.9%) saline' },
        { id: 'restrict', label: 'Fluid restriction, treat the cause' },
        { id: 'diuresis', label: 'Fluid and salt restriction, loop diuretic' },
        { id: 'glucose', label: 'Treat the hyperglycemia, not the sodium' },
        { id: 'artifact', label: 'No sodium treatment: lab artifact' },
      ],
      rules: [
        { when: { osm: 'normal' }, answer: 'artifact',
          why: 'Normal osmolality means the water in the blood is not actually dilute: ==pseudohyponatremia== from very high triglycerides or protein (eg, myeloma) displacing plasma water in the lab assay. ==Symptoms and volume status change nothing here==, because there is no sodium problem to treat; look for the lipid or protein cause. A seizure or coma in this patient needs another explanation: hypertonic saline would only make them hypernatremic.' },
        { when: { osm: 'high' }, answer: 'glucose',
          why: 'High osmolality with glucose 900 is ==translocational hyponatremia==: glucose pulls water out of cells and dilutes the sodium (about 1.6-2.4 mEq/L for every 100 mg/dL of glucose above 100). ==Treat the hyperglycemia== and the sodium rises on its own. Symptoms here come from the hyperosmolar state, so hypertonic saline would be the wrong reflex.' },
        { when: { sx: 'severe' }, answer: 'hypertonic',
          why: 'True hypotonic hyponatremia with ==seizures or obtundation is cerebral edema==, and that overrides everything else. Give a ==3% saline bolus (about 100-150 mL, repeated as needed)== to raise sodium 4-6 mEq/L quickly, ==whatever the volume status==. Then cap the total rise at ==8 mEq/L in 24 hours (never above 10)== to avoid osmotic demyelination.' },
        { when: { vol: 'hypo' }, answer: 'ns',
          why: 'Hypovolemia makes ADH release appropriate, because the body is defending its volume. ==Isotonic saline restores volume, switches ADH off==, and the kidneys then dump free water. Watch for the sodium rising too fast once that happens, as water diuresis can overshoot the 8 mEq/L limit.' },
        { when: { vol: 'eu' }, answer: 'restrict',
          why: 'Euvolemic and hypotonic is ==SIADH== until proven otherwise (exclude hypothyroidism and adrenal insufficiency). ==Fluid restriction== is first-line, and the cause (a drug, lung or CNS disease) is treated. ==Normal saline can make SIADH worse==, because the kidney excretes the salt and keeps the water.' },
        { when: { vol: 'hyper' }, answer: 'diuresis',
          why: 'Heart failure, cirrhosis and nephrosis all have too much total water and total sodium. ==Restrict water and salt, and use a loop diuretic==, which produces relatively dilute urine. Saline would add to the edema.' },
      ],
    },

    l4: {
      stem: 'A 67-year-old man with recently diagnosed small cell lung cancer is brought to the emergency department after a generalized tonic-clonic seizure at home. He is now drowsy and responds only to voice. He has no edema, his mucous membranes are moist and his blood pressure is 132/80 mm Hg. Sodium is 114 mEq/L, glucose 104 mg/dL, serum osmolality 236 mOsm/kg, urine osmolality 520 mOsm/kg and urine sodium 52 mEq/L. Which is the most appropriate next step?',
      options: [
        'Bolus of 3% saline',
        'Restrict fluids to 800 mL per day',
        'One liter of 0.9% saline over an hour',
        'Oral tolvaptan, starting today',
        'Demeclocycline twice a day',
      ],
      clues: [
        'Seizure and drowsiness: severe symptoms',
        'Low serum osmolality with concentrated urine and urine sodium above 30',
        'Euvolemic, with a small cell lung tumor: the cause is SIADH',
      ],
      reasoning: 'The labs say SIADH from the lung tumor, but the seizure says brain swelling, and that is what kills first. Severe symptoms are treated with a hypertonic saline bolus to raise the sodium a few mEq/L quickly. Then correction is slowed to no more than 8 mEq/L in the first 24 hours, and the SIADH is treated.',
      closest: { option: 'Restrict fluids to 800 mL per day',
        why: 'This is right for SIADH, but it works over days. It does nothing for a patient who has just seized and is still drowsy.' },
      others: [
        { option: 'One liter of 0.9% saline over an hour', when: 'Right for hypovolemic hyponatremia (vomiting, diarrhea, diuretics with a dry exam). In SIADH the urine is more concentrated than saline, so the salt is excreted, the water kept, and the sodium can fall further.' },
        { option: 'Oral tolvaptan, starting today', when: 'A vasopressin-receptor antagonist for chronic euvolemic or hypervolemic hyponatremia that fluid restriction has not fixed, started in hospital. It is too slow and too unpredictable for a seizure.' },
        { option: 'Demeclocycline twice a day', when: 'An older second-line drug for chronic SIADH that fluid restriction cannot control. It takes days and can be nephrotoxic.' },
      ],
      rule: 'Severe symptoms beat the cause: hypertonic saline first, whatever the diagnosis. Then cap the correction at 8 mEq/L in 24 hours.',
    },
  },
];

module.exports.INVENTORY = {
  system: 'renal2',
  sections: [
    { id: 'Electrolytes', journeys: ['renal-hyponatremia'], todo: ['Hyperkalemia: ECG first, then shift and remove', 'Hypercalcemia severity'] },
    { id: 'Acid-base', journeys: [], todo: ['Anion gap metabolic acidosis'] },
    { id: 'Acute kidney injury', journeys: [], todo: ['Prerenal vs intrinsic vs postrenal'] },
  ],
};
