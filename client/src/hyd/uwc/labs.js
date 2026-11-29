/**
 * UW Concise · lab panels for the "Labs" mini-game.
 *
 * Each case that has labs lists them as [name, value] or, when the value has
 * no fixed normal range (urine studies, hormones read in context),
 * [name, value, flag, note]. A name looks up REF for its unit and reference
 * range; with a numeric range the flag (low | normal | high) is worked out
 * here, so it always matches the range shown.
 *
 * Labs repeat or round out the stem. They never show a value that one of the
 * answer choices asks about (eg no serum K on a case whose table asks for it).
 * Ranges: the USMLE standard lab values where one exists.
 */
const REF = {
  'Sodium': { u: 'mEq/L', r: [136, 146] },
  'Potassium': { u: 'mEq/L', r: [3.5, 5.0] },
  'Chloride': { u: 'mEq/L', r: [95, 105] },
  'Bicarbonate': { u: 'mEq/L', r: [22, 28] },
  'Anion gap': { u: 'mEq/L', r: [8, 16] },
  'BUN': { u: 'mg/dL', r: [7, 18] },
  'Creatinine': { u: 'mg/dL', r: [0.6, 1.2] },
  'Creatinine (child)': { u: 'mg/dL', r: [0.3, 0.7] },
  'BUN:creatinine': { u: '', r: [10, 20] },
  'Glucose (fasting)': { u: 'mg/dL', r: [70, 100] },
  'HbA1c': { u: '%', r: [4.0, 5.6] },
  'Calcium': { u: 'mg/dL', r: [8.4, 10.2] },
  'Phosphate': { u: 'mg/dL', r: [3.0, 4.5] },
  'Magnesium': { u: 'mg/dL', r: [1.5, 2.0] },
  'Albumin': { u: 'g/dL', r: [3.5, 5.5] },
  'Total protein': { u: 'g/dL', r: [6.0, 7.8] },
  'Total cholesterol': { u: 'mg/dL', r: [null, 199], t: '< 200' },
  'Triglycerides': { u: 'mg/dL', r: [null, 149], t: '< 150' },
  'Alkaline phosphatase': { u: 'U/L', r: [25, 100] },
  'PTH': { u: 'pg/mL', r: [10, 65] },
  'Creatine kinase': { u: 'U/L', r: [25, 90] },
  'LDH': { u: 'U/L', r: [45, 200] },
  'Lactate': { u: 'mmol/L', r: [0.5, 2.2] },
  'Serum osmolality': { u: 'mOsm/kg', r: [275, 295] },
  'Osmolar gap': { u: 'mOsm/kg', r: [null, 9], t: '< 10' },
  'pH': { u: '', r: [7.35, 7.45] },
  'PaCO2': { u: 'mm Hg', r: [33, 45] },
  'O2 saturation': { u: '%', r: [95, 100] },
  'Hemoglobin (male)': { u: 'g/dL', r: [13.5, 17.5] },
  'Hemoglobin (female)': { u: 'g/dL', r: [12.0, 16.0] },
  'Hemoglobin (child)': { u: 'g/dL', r: [11.0, 14.0] },
  'WBC': { u: '/mm³', r: [4500, 11000] },
  'Platelets': { u: '/mm³', r: [150000, 400000] },
  'Eosinophils': { u: '% of WBC', r: [1, 3] },
  'PT': { u: 's', r: [11, 15] },
  'PTT': { u: 's', r: [25, 40] },
  'C3': { u: 'mg/dL', r: [90, 180] },
  'C4': { u: 'mg/dL', r: [16, 47] },
  'ASO titre': { u: 'IU/mL', r: [null, 200], t: '< 200' },
  'Urine protein': { u: 'g/day', r: [null, 0.15], t: '< 0.15' },
  'Urine protein:creatinine': { u: 'mg/mg', r: [null, 0.2], t: '< 0.2' },
  'Urine albumin:creatinine': { u: 'mg/g', r: [null, 29], t: '< 30' },
  'Urine calcium': { u: 'mg/day', r: [null, 250], t: '< 250' },
  // Read in context: no fixed normal, so each use gives its flag and a note.
  'Urine sodium': { u: 'mEq/L', t: 'varies with intake' },
  'FENa': { u: '%', t: '~1 in health' },
  'Urine pH': { u: '', t: '4.5-8.0' },
  'Urine osmolality': { u: 'mOsm/kg', t: '50-1200' },
  'Urine anion gap': { u: 'mEq/L', t: 'about 0' },
  'Urine glucose': { u: '', t: 'negative' },
  'Plasma renin activity': { u: 'ng/mL/h', t: '0.5-4.0 (upright)' },
  'Aldosterone': { u: 'ng/dL', t: '4-31 (upright)' },
  'Calcitriol (1,25-(OH)2 D)': { u: 'pg/mL', t: '18-72' },
};

const LABS = {
  // Glomerular
  uwc_np008: [['C3', 45], ['C4', 28], ['ASO titre', 800]],
  uwc_np061: [['C3', 120], ['C4', 30], ['Creatinine', 1.0]],
  uwc_np047: [['Platelets', 260000], ['C3', 110], ['Creatinine (child)', 0.5]],
  uwc_np164: [['Creatinine', 3.8], ['BUN', 48], ['Hemoglobin (male)', 11.2]],
  uwc_np179: [['Creatinine', 3.2], ['BUN', 40], ['Hemoglobin (male)', 11.8]],
  uwc_np081: [['Creatinine', 4.5], ['BUN', 52], ['Potassium', 5.4]],
  uwc_np203: [['Platelets', 85000], ['C3', 40], ['C4', 6], ['Urine protein', 3.8]],
  uwc_np131: [['Albumin', 2.6], ['C3', 62], ['Creatinine', 1.6]],
  uwc_np045: [['Albumin', 1.8], ['Total cholesterol', 320], ['Creatinine (child)', 0.4]],
  uwc_np198: [['Albumin', 1.9], ['Urine protein:creatinine', 5.0], ['Creatinine (child)', 0.4]],
  uwc_np195: [['Albumin', 1.6], ['Total cholesterol', 380], ['Triglycerides', 260]],
  uwc_np098: [['Albumin', 2.2], ['Urine protein', 8], ['Total cholesterol', 310]],
  uwc_np022: [['Urine protein', 6], ['Albumin', 2.4], ['Creatinine', 0.8]],
  uwc_np200: [['Urine protein', 7], ['Albumin', 2.1], ['Creatinine', 1.6]],
  uwc_np234: [['C3', 50], ['WBC', 15000], ['Creatinine', 1.8]],
  // Diabetic, hypertensive and renovascular
  uwc_np007: [['Urine albumin:creatinine', 90], ['HbA1c', 7.8], ['Creatinine', 0.9], ['Potassium', 4.3]],
  uwc_np013: [['Glucose (fasting)', 210], ['HbA1c', 9.5], ['Creatinine', 0.7], ['Urine albumin:creatinine', 12]],
  uwc_np017: [['Urine protein', 4.5], ['HbA1c', 8.9], ['Creatinine', 2.1]],
  uwc_np065: [['Creatinine', 2.8], ['BUN', 40], ['Potassium', 4.6]],
  uwc_np037: [['Creatinine', 2.4], ['Potassium', 5.4]],
  uwc_np113: [['Potassium', 3.2], ['Bicarbonate', 30], ['Creatinine', 1.4]],
  uwc_np038: [['Potassium', 2.9], ['Bicarbonate', 31],
    ['Plasma renin activity', 18, 'high', 'Very high, from the tumour itself'],
    ['Aldosterone', 52, 'high', 'Driven up by the renin']],
  uwc_np169: [['Platelets', 18000], ['Hemoglobin (female)', 8.5], ['LDH', 900], ['Creatinine', 2.1], ['PT', 12.5], ['PTT', 31]],
  uwc_np194: [['Eosinophils', 8], ['Creatinine', 2.6], ['C3', 70]],
  uwc_np232: [['Hemoglobin (child)', 7.2], ['Platelets', 45000], ['LDH', 1100], ['Creatinine (child)', 2.1]],
  // AKI and interstitial
  uwc_np074: [['Creatinine', 2.4], ['BUN', 77], ['BUN:creatinine', 32],
    ['Urine sodium', 9, 'low', 'Under 20 means the kidney is holding on to sodium'],
    ['FENa', 0.3, 'low', 'Under 1% points to a prerenal cause']],
  uwc_np142: [['Creatinine', 2.6], ['Potassium', 5.6], ['BUN:creatinine', 14],
    ['FENa', 4, 'high', 'Over 2% means the tubules cannot hold sodium (ATN)']],
  uwc_np118: [['Creatinine', 3.0], ['Lactate', 5.2], ['Bicarbonate', 17]],
  uwc_np054: [['Creatinine', 2.9], ['Potassium', 4.9]],
  uwc_np076: [['Creatine kinase', 60000], ['Potassium', 6.2], ['Creatinine', 2.2], ['Phosphate', 6.0], ['Calcium', 7.6]],
  uwc_np233: [['Creatinine', 2.0], ['Magnesium', 1.2], ['Potassium', 3.4]],
  uwc_np171: [['Creatinine', 2.4], ['Eosinophils', 9], ['WBC', 9800]],
  uwc_np191: [['Sodium', 140], ['Chloride', 102], ['Bicarbonate', 8], ['Anion gap', 30], ['Osmolar gap', 28], ['pH', 7.18], ['Calcium', 7.8], ['Creatinine', 2.2]],
  uwc_np152: [['Creatinine', 2.4], ['Sodium', 130], ['Potassium', 4.8],
    ['Urine sodium', 8, 'low', 'Under 20: the kidney is underperfused and holding sodium']],
  uwc_np230: [['Creatinine', 2.3], ['Hemoglobin (female)', 10.5]],
  // Stones and urinary tract
  uwc_np043: [['Bicarbonate', 19], ['Urine pH', 5.0, 'low', 'At the bottom of the range: acidic urine']],
  uwc_np109: [['Calcium', 9.4], ['PTH', 40]],
  uwc_np173: [['Urine calcium', 380], ['Calcium', 9.6], ['PTH', 35]],
  uwc_np089: [['Calcium', 11.6], ['Phosphate', 2.1], ['PTH', 140]],
  uwc_np102: [['Creatinine', 2.8], ['BUN', 45], ['Potassium', 5.3]],
  // Acid-base and electrolytes
  uwc_np009: [['pH', 7.25], ['Bicarbonate', 12], ['Anion gap', 24]],
  uwc_np023: [['Sodium', 138], ['Chloride', 112], ['Bicarbonate', 16], ['Anion gap', 10], ['Potassium', 3.2], ['Phosphate', 2.0], ['Glucose (fasting)', 88],
    ['Urine glucose', '2+', 'high', 'Should be negative when blood glucose is normal']],
  uwc_np236: [['Sodium', 140], ['Chloride', 114], ['Bicarbonate', 16], ['Anion gap', 10], ['Potassium', 3.0],
    ['Urine pH', 6.6, 'high', 'In acidosis it should fall below 5.5']],
  uwc_np184: [['Bicarbonate', 18], ['Chloride', 110], ['Creatinine', 1.9],
    ['Plasma renin activity', 0.2, 'low', 'Low, so aldosterone is not being driven'],
    ['Aldosterone', 2, 'low', 'Low: hyporeninaemic hypoaldosteronism']],
  uwc_np053: [['Sodium', 138], ['Chloride', 110], ['Bicarbonate', 18], ['Anion gap', 10],
    ['Urine anion gap', 12, 'high', 'Positive: little NH4+ in the urine, so a renal cause']],
  uwc_np130: [['pH', 7.44], ['PaCO2', 22], ['Bicarbonate', 15], ['Anion gap', 22]],
  uwc_np146: [['Sodium', 134], ['Chloride', 88], ['Potassium', 3.0]],
  uwc_np151: [['Bicarbonate', 35], ['Potassium', 2.9], ['Sodium', 139]],
  uwc_np197: [['Potassium', 2.8], ['BUN', 26], ['Sodium', 137]],
  uwc_np159: [['BUN', 30], ['Creatinine', 1.3], ['Sodium', 134]],
  uwc_np186: [['Potassium', 2.9], ['Creatinine', 0.9], ['Glucose (fasting)', 95]],
  uwc_np231: [['Phosphate', 0.8], ['Magnesium', 1.3], ['Potassium', 3.1]],
  // Water and sodium
  uwc_np049: [['Sodium', 121], ['Potassium', 4.0], ['BUN', 6]],
  uwc_np092: [['Sodium', 124], ['Serum osmolality', 258],
    ['Urine osmolality', 480, 'high', 'Should be under 100 when the blood is this dilute'],
    ['Urine sodium', 50, 'high', 'Over 40 despite low serum sodium']],
  uwc_np176: [['Sodium', 149], ['Serum osmolality', 305],
    ['Urine osmolality', 90, 'low', 'Dilute urine while the blood is concentrated']],
  uwc_np181: [['Sodium', 147], ['Serum osmolality', 300],
    ['Urine osmolality', 120, 'low', 'Stays dilute even after desmopressin']],
  uwc_np177: [['Sodium', 148], ['Urine osmolality', 110, 'low', 'Dilute despite thirst and a high serum sodium']],
  uwc_np058: [['Sodium', 131], ['Serum osmolality', 268],
    ['Urine osmolality', 70, 'low', 'Appropriately dilute: the kidney is clearing free water']],
  uwc_np103: [['BUN', 60], ['Creatinine', 1.5], ['BUN:creatinine', 40], ['Hemoglobin (male)', 8.1],
    ['Urine sodium', 10, 'low', 'Under 20: the kidney is holding sodium']],
  // Physiology and drugs
  uwc_np082: [['Hemoglobin (female)', 11.0], ['Sodium', 136]],
  uwc_np149: [['Sodium', 128], ['Calcium', 10.8], ['Potassium', 3.1], ['Bicarbonate', 31]],
  uwc_np136: [['Bicarbonate', 18], ['Chloride', 110], ['Potassium', 3.3],
    ['Urine pH', 7.5, 'high', 'Alkaline: bicarbonate is being lost in the urine']],
  uwc_np129: [['Potassium', 5.3], ['Bicarbonate', 21], ['Creatinine', 1.2]],
  uwc_np157: [['Glucose (fasting)', 98], ['HbA1c', 6.9], ['Urine glucose', '3+', 'high', 'Should be negative at this blood glucose']],
  // CKD, calcium and phosphate
  uwc_np060: [['Creatinine', 4.5], ['Alkaline phosphatase', 220], ['Hemoglobin (male)', 9.8]],
  uwc_np218: [['Phosphate', 4.0], ['Creatinine', 2.0], ['PTH', 90],
    ['Calcitriol (1,25-(OH)2 D)', 12, 'low', 'Below 18: less 1-alpha-hydroxylase in failing kidneys']],
  uwc_np031: [['Calcium', 7.4], ['Phosphate', 8.1], ['PTH', 450], ['Creatinine', 6.5]],
  uwc_np226: [['PTH', 1200], ['Calcium', 8.6], ['Phosphate', 6.8], ['Alkaline phosphatase', 380]],
  // Tumours
  uwc_np084: [['Hemoglobin (male)', 19.2], ['WBC', 7500], ['Platelets', 250000], ['O2 saturation', 98]],
  uwc_np133: [['Calcium', 11.5], ['Creatinine', 2.8], ['Hemoglobin (male)', 9.2], ['Total protein', 9.8], ['Albumin', 3.4]],
};

const fmt = (n) => (typeof n === 'number' ? n.toLocaleString('en-US') : n);
function rangeText(ref) {
  if (ref.t) return ref.t;
  const [lo, hi] = ref.r;
  return lo == null ? `< ${fmt(hi + (Number.isInteger(hi) ? 1 : 0))}` : `${fmt(lo)}-${fmt(hi)}`;
}
function flagOf(ref, v) {
  const [lo, hi] = ref.r;
  if (lo != null && v < lo) return 'low';
  if (hi != null && v > hi) return 'high';
  return 'normal';
}

/** The lab panel for a case: [{ name, value, unit, range, flag, note }], or null. */
export function labsFor(id) {
  const list = LABS[id];
  if (!list) return null;
  return list.map(([name, value, flag, note]) => {
    const ref = REF[name];
    if (!ref) throw new Error(`labs: no reference range for "${name}" (${id})`);
    return {
      name, value: fmt(value), unit: ref.u, range: rangeText(ref), ctx: !ref.r,
      flag: flag || flagOf(ref, value), note: note || null,
    };
  });
}

/**
 * The full reference sheet for "All lab values": every range above plus a
 * few more common Step 1 values no case uses yet, grouped as on the exam.
 */
const EXTRA = {
  'Uric acid': { u: 'mg/dL', r: [3.0, 8.2] },
  'AST': { u: 'U/L', r: [12, 38] },
  'ALT': { u: 'U/L', r: [10, 40] },
  'Total bilirubin': { u: 'mg/dL', r: [0.1, 1.0] },
  'TSH': { u: 'μU/mL', r: [0.4, 4.0] },
  'Hematocrit (male)': { u: '%', r: [41, 53] },
  'Hematocrit (female)': { u: '%', r: [36, 46] },
  'MCV': { u: 'fL', r: [80, 100] },
  'Reticulocytes': { u: '%', r: [0.5, 1.5] },
  'PaO2': { u: 'mm Hg', r: [75, 105] },
};
const GROUPS = [
  ['Electrolytes', ['Sodium', 'Potassium', 'Chloride', 'Bicarbonate', 'Anion gap', 'Calcium', 'Phosphate', 'Magnesium', 'Serum osmolality', 'Osmolar gap']],
  ['Kidney', ['BUN', 'Creatinine', 'Creatinine (child)', 'BUN:creatinine', 'Uric acid']],
  ['Blood gas', ['pH', 'PaCO2', 'PaO2', 'O2 saturation', 'Lactate']],
  ['Metabolic & liver', ['Glucose (fasting)', 'HbA1c', 'Albumin', 'Total protein', 'Total cholesterol', 'Triglycerides', 'AST', 'ALT', 'Alkaline phosphatase', 'Total bilirubin', 'LDH', 'Creatine kinase']],
  ['Hormones', ['PTH', 'Calcitriol (1,25-(OH)2 D)', 'TSH', 'Plasma renin activity', 'Aldosterone']],
  ['Blood count & clotting', ['Hemoglobin (male)', 'Hemoglobin (female)', 'Hemoglobin (child)', 'Hematocrit (male)', 'Hematocrit (female)', 'MCV', 'Reticulocytes', 'WBC', 'Eosinophils', 'Platelets', 'PT', 'PTT']],
  ['Immunology', ['C3', 'C4', 'ASO titre']],
  ['Urine', ['Urine sodium', 'FENa', 'Urine pH', 'Urine osmolality', 'Urine anion gap', 'Urine glucose', 'Urine calcium', 'Urine protein', 'Urine protein:creatinine', 'Urine albumin:creatinine']],
];
export const ALL_LABS = GROUPS.map(([group, names]) => ({
  group,
  labs: names.map((name) => {
    const ref = REF[name] || EXTRA[name];
    if (!ref) throw new Error(`labs: "${name}" has no reference range`);
    return { name, unit: ref.u, range: rangeText(ref) };
  }),
}));
{
  const listed = new Set(GROUPS.flatMap(([, n]) => n));
  for (const n of Object.keys(REF)) if (!listed.has(n)) throw new Error(`labs: "${n}" is in no group`);
}

export const LAB_CASE_IDS = Object.keys(LABS);
export { REF as LAB_REF };
