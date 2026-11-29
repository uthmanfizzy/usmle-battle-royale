/**
 * UW Concise · lab panels for the "Labs" mini-game.
 *
 * Each case that has labs lists them as [name, value] or, when the value has
 * no fixed normal range (urine studies, hormones read in context),
 * [name, value, flag, note]. A name looks up REF for its unit and reference
 * range; with a numeric range the flag (low | normal | high) is worked out
 * here, so it always matches the range shown.
 *
 * Nephrology and endocrinology cases both live here.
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
  // ── Endocrinology ────────────────────────────────────────────────────
  // Thyroid
  uwc_en418: [['TSH', 60], ['Free T4', 0.4]],
  uwc_en389: [['TSH', 45], ['Free T4', 0.5]],
  uwc_en233: [['TSH', 38], ['Free T4', 0.6]],
  uwc_en362: [['Total T4', 3.2], ['Free T4', 1.2], ['TSH', 2.5]],
  uwc_en304: [['TSH', 2.1], ['Free T4', 1.3]],
  uwc_en254: [['Total cholesterol', 245], ['LDL', 165]],
  uwc_en208: [['LDL', 210], ['TSH', 18], ['Free T4', 0.6]],
  uwc_en413: [['TSH', 9.5], ['Free T4', 0.8]],
  uwc_en394: [['TSH', 2.2], ['Free T4', 1.1]],
  uwc_en411: [['TSH', 48], ['Free T4', 0.5], ['Prolactin (female)', 62]],
  uwc_en268: [['Total T3', 55], ['TSH', 1.8], ['Free T4', 1.1]],
  uwc_en340: [['TSH', 22], ['Free T4', 0.6]],
  uwc_en256: [['TSH', 0.02], ['Free T4', 1.7]],
  uwc_en262: [['TSH', 0.05]],
  uwc_en240: [['TSH', 5.8], ['Free T4', 2.6], ['Total T3', 260]],
  uwc_en331: [['TSH', 0.01], ['Free T4', 3.8], ['Total T3', 350]],
  uwc_en215: [['TSH', 0.01], ['Free T4', 3.2]],
  uwc_en317: [['TSH', 0.01], ['Free T4', 3.5]],
  uwc_en339: [['TSH', 0.01], ['Free T4', 4.1]],
  uwc_en291: [['TSH', 0.01], ['Total T3', 290]],
  uwc_en367: [['ESR', 90], ['TSH', 0.02], ['Free T4', 2.6]],
  uwc_en379: [['ESR', 75], ['TSH', 0.03], ['Free T4', 2.4]],
  uwc_en415: [['TSH', 0.05], ['Free T4', 2.3]],
  uwc_en325: [['TSH', 6.5], ['Free T4', 3.0]],
  uwc_en403: [['Calcitonin', 850], ['Calcium', 9.6]],
  uwc_en251: [['Calcitonin', 420], ['Calcium', 9.8]],
  uwc_en363: [['Calcitonin', 600]],
  uwc_en209: [['Plasma metanephrines', 480, 'high', 'Many times the upper limit: a catecholamine-secreting tumour']],
  uwc_en274: [['Glucose (fasting)', 118], ['Plasma metanephrines', 520, 'high', 'Many times the upper limit']],
  uwc_en387: [['Gastrin', 1200]],
  // Pituitary
  uwc_en282: [['Prolactin (female)', 180], ['TSH', 2.0]],
  uwc_en297: [['Prolactin (female)', 95]],
  uwc_en315: [['Prolactin (male)', 400]],
  uwc_en396: [['Prolactin (female)', 120], ['Oestradiol', 15, 'low', 'Postmenopausal range in a 30-year-old']],
  uwc_en236: [['Sodium', 131], ['Glucose (fasting)', 62], ['Free T4', 0.6], ['TSH', 0.8], ['Cortisol (8 am)', 2]],
  uwc_en300: [['Sodium', 130], ['Glucose (random)', 65], ['Cortisol (8 am)', 2.1]],
  uwc_en229: [['TSH', 0.2], ['Free T4', 0.6], ['Cortisol (8 am)', 3], ['LH', 0.5, 'low', 'Low for an adult man']],
  uwc_en234: [['Sodium', 149], ['Serum osmolality', 305], ['Urine osmolality', 110, 'low', 'Dilute urine while the blood is concentrated']],
  uwc_en271: [['Sodium', 126], ['Serum osmolality', 262],
    ['Urine osmolality', 520, 'high', 'Should be under 100 when the blood is this dilute'],
    ['Urine sodium', 60, 'high', 'Over 40 despite low serum sodium']],
  uwc_en327: [['Sodium', 122], ['Serum osmolality', 255], ['Urine osmolality', 450, 'high', 'Inappropriately concentrated for the low serum osmolality']],
  uwc_en346: [['IGF-1', 780, 'high', 'About 3 times the upper limit for his age'], ['Glucose (fasting)', 128]],
  // Adrenal
  uwc_en237: [['Glucose (fasting)', 58], ['Cortisol (8 am)', 2], ['ACTH', 450]],
  uwc_en287: [['Sodium', 129], ['Potassium', 5.9], ['Glucose (fasting)', 64]],
  uwc_en221: [['Sodium', 128], ['Potassium', 6.0], ['Glucose (random)', 55]],
  uwc_en306: [['Sodium', 131], ['Glucose (random)', 62]],
  uwc_en266: [['Glucose (fasting)', 135], ['Potassium', 3.6]],
  uwc_en385: [['Cortisol (8 am)', 32], ['ACTH', 50], ['Glucose (fasting)', 120]],
  uwc_en308: [['Potassium', 2.4], ['Bicarbonate', 33], ['Glucose (random)', 160]],
  uwc_en307: [['Potassium', 2.6], ['Bicarbonate', 34],
    ['Plasma renin activity', 0.2, 'low', 'Suppressed by volume expansion'],
    ['Aldosterone', 2, 'low', 'Low: aldosterone is not the cause']],
  uwc_en349: [['Plasma renin activity', 0.2, 'low', 'Suppressed by volume expansion'],
    ['Aldosterone', 38, 'high', 'High despite low renin: autonomous secretion']],
  uwc_en381: [['Potassium', 2.8], ['Bicarbonate', 32],
    ['Plasma renin activity', 0.1, 'low', 'Very low: suppressed by volume expansion'],
    ['Aldosterone', 35, 'high', 'High despite low renin']],
  uwc_en231: [['17-hydroxyprogesterone', 4500, 'high', 'Many times the upper limit'], ['Sodium', 138], ['Potassium', 4.3]],
  uwc_en245: [['Sodium', 124], ['Potassium', 7.0], ['Glucose (newborn)', 38]],
  uwc_en232: [['17-hydroxyprogesterone', 2600, 'high', 'Still high: ACTH is not suppressed enough']],
  uwc_en316: [['Potassium', 3.0], ['Bicarbonate', 31], ['Plasma renin activity', 0.2, 'low', 'Suppressed by volume expansion']],
  uwc_en414: [['Potassium', 2.9], ['Testosterone (male)', 20], ['Plasma renin activity', 0.2, 'low', 'Suppressed by volume expansion']],
  uwc_en374: [['17-hydroxyprogesterone', 900, 'high', 'Above the normal morning level'], ['Sodium', 139], ['Potassium', 4.2], ['Testosterone (female)', 95]],
  // Diabetes
  uwc_en395: [['Glucose (random)', 520], ['pH', 7.12], ['Bicarbonate', 8], ['Anion gap', 28], ['Potassium', 5.6]],
  uwc_en321: [['Glucose (fasting)', 190], ['HbA1c', 9.4]],
  uwc_en210: [['Glucose (fasting)', 118], ['HbA1c', 6.3]],
  uwc_en220: [['Glucose (fasting)', 180], ['HbA1c', 4.0, 'low', 'Far lower than a fasting glucose of 180 would predict'], ['Hemoglobin (male)', 12.4], ['MCV', 66]],
  uwc_en228: [['LDL', 160], ['HbA1c', 7.6]],
  uwc_en213: [['HbA1c', 7.4], ['LDL', 145]],
  uwc_en216: [['HbA1c', 9.0]],
  uwc_en407: [['Glucose (fasting)', 230], ['HbA1c', 10.2]],
  uwc_en249: [['Glucose (random)', 560], ['pH', 7.10], ['Bicarbonate', 9], ['Anion gap', 26]],
  uwc_en227: [['Glucose (random)', 45], ['HbA1c', 6.8]],
  uwc_en279: [['Glucose (fasting)', 92], ['Glucose (2-h OGTT)', 240]],
  uwc_en324: [['Glucose (fasting)', 210], ['HbA1c', 8.8]],
  uwc_en354: [['Triglycerides', 260], ['HDL', 32], ['Glucose (fasting)', 142], ['HbA1c', 7.0]],
  uwc_en357: [['Glucose (newborn)', 28]],
  uwc_en356: [['Glucose (fasting)', 98], ['Glucose (2 h after meal)', 260], ['HbA1c', 8.6]],
  uwc_en239: [['HbA1c', 7.9], ['Glucose (fasting)', 150]],
  uwc_en277: [['Glucose (fasting)', 165], ['HbA1c', 7.8]],
  uwc_en290: [['Glucose (random)', 48], ['C-peptide', 6.0]],
  uwc_en390: [['Glucose (random)', 35], ['Creatinine', 1.6]],
  uwc_en281: [['HbA1c', 8.0]],
  uwc_en283: [['Urine albumin:creatinine', 450], ['Creatinine', 1.7]],
  uwc_en397: [['HbA1c', 7.6]],
  uwc_en377: [['ALT', 85], ['AST', 60], ['HbA1c', 7.9]],
  uwc_en263: [['Glucose (random)', 38], ['C-peptide', 5.5], ['Insulin (during low glucose)', 40, 'high', 'Should be suppressed when glucose is this low']],
  uwc_en320: [['Glucose (newborn)', 30], ['Insulin (during low glucose)', 25, 'high', 'Should be suppressed when glucose is this low']],
  uwc_en399: [['Creatinine', 2.4], ['HbA1c', 6.4]],
  uwc_en332: [['Glucose (random)', 42]],
  uwc_en404: [['Glucose (random)', 600], ['pH', 7.08], ['Bicarbonate', 7], ['Anion gap', 30]],
  uwc_en323: [['Glucose (random)', 230], ['HbA1c', 5.2]],
  // Calcium and bone
  uwc_en243: [['Calcium', 12.4], ['PTH', 5], ['Phosphate', 4.8], ['Calcitriol (1,25-(OH)2 D)', 110, 'high', 'Above 72: active vitamin D is driving gut calcium absorption']],
  uwc_en258: [['Calcium', 6.9], ['PTH', 4], ['Phosphate', 5.6], ['Magnesium', 1.8]],
  uwc_en309: [['Calcium', 9.4], ['PTH', 45], ['Phosphate', 2.2]],
  uwc_en312: [['Calcium', 11.2], ['PTH', 120], ['Phosphate', 2.3]],
  uwc_en337: [['Calcium', 11.8], ['Phosphate', 2.2], ['PTH', 110]],
  uwc_en400: [['Calcium', 9.3], ['Glucose (fasting)', 118]],
  uwc_en380: [['Calcium', 10.1], ['PTH', 8], ['TSH', 0.01], ['Free T4', 3.0]],
  uwc_en420: [['Calcium', 6.2], ['Phosphate', 7.5], ['PTH', 3]],
  uwc_en322: [['Testosterone (male)', 15]],
  // Sex hormones
  uwc_en296: [['Hematocrit (male)', 56], ['HDL', 25]],
  uwc_en241: [['Testosterone (male)', 650]],
  uwc_en305: [['Testosterone (male)', 520], ['LH', 5, 'normal', 'Within the adult male range'], ['FSH', 28, 'high', 'High: no inhibin feedback from Sertoli cells']],
  uwc_en329: [['Beta-hCG (male)', 25000], ['Oestradiol', 85, 'high', 'High for a man (normal under about 40)']],
  uwc_en361: [['Testosterone (female)', 95]],
  uwc_en393: [['Testosterone (male)', 60], ['LH', 0.4, 'low', 'Low for a 17-year-old'], ['FSH', 0.6, 'low', 'Low for a 17-year-old']],
  // Lipids and metabolism
  uwc_en250: [['Triglycerides', 2400], ['Total cholesterol', 320]],
  uwc_en270: [['Triglycerides', 2100]],
  uwc_en276: [['LDL', 165], ['Creatine kinase', 70]],
  uwc_en293: [['LDL', 190], ['Triglycerides', 450], ['HDL', 38]],
  uwc_en366: [['LDL', 145]],
  uwc_en406: [['LDL', 340], ['Total cholesterol', 420]],
  uwc_en328: [['Total cholesterol', 350], ['Triglycerides', 380]],
  uwc_en386: [['Homocysteine', 150]],
  uwc_en242: [['Platelets', 85000], ['Hemoglobin (child)', 9.5]],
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
    const ref = REF[name] || EXTRA[name];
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
  'ESR': { u: 'mm/h', r: [0, 20] },
  'Free T4': { u: 'ng/dL', r: [0.9, 1.7] },
  'Total T4': { u: 'μg/dL', r: [5, 12] },
  'Total T3': { u: 'ng/dL', r: [100, 200] },
  'Cortisol (8 am)': { u: 'μg/dL', r: [5, 23] },
  'ACTH': { u: 'pg/mL', r: [9, 52] },
  'Prolactin (female)': { u: 'ng/mL', r: [null, 24], t: '< 25' },
  'Prolactin (male)': { u: 'ng/mL', r: [null, 16], t: '< 17' },
  'C-peptide': { u: 'ng/mL', r: [0.8, 3.1] },
  'Testosterone (male)': { u: 'ng/dL', r: [300, 1000] },
  'Testosterone (female)': { u: 'ng/dL', r: [15, 70] },
  'Beta-hCG (male)': { u: 'mIU/mL', r: [null, 4], t: '< 5' },
  'Gastrin': { u: 'pg/mL', r: [null, 99], t: '< 100' },
  'Calcitonin': { u: 'pg/mL', r: [null, 9], t: '< 10' },
  'Glucose (random)': { u: 'mg/dL', r: [70, 139] },
  'Glucose (2-h OGTT)': { u: 'mg/dL', r: [null, 139], t: '< 140' },
  'Glucose (2 h after meal)': { u: 'mg/dL', r: [null, 179], t: '< 180' },
  'Glucose (newborn)': { u: 'mg/dL', r: [45, null], t: '> 45' },
  'LDL': { u: 'mg/dL', r: [null, 129], t: '< 130' },
  'HDL': { u: 'mg/dL', r: [40, null], t: '> 40' },
  'Homocysteine': { u: 'μmol/L', r: [null, 14], t: '< 15' },
  // Read in context: each use gives its flag and a note.
  'Insulin (during low glucose)': { u: 'μU/mL', t: '< 3 when glucose is low' },
  '17-hydroxyprogesterone': { u: 'ng/dL', t: '< 200 (morning)' },
  'IGF-1': { u: 'ng/mL', t: 'varies with age' },
  'Plasma metanephrines': { u: 'pg/mL', t: '< 60' },
  'LH': { u: 'mIU/mL', t: 'varies with age and sex' },
  'FSH': { u: 'mIU/mL', t: 'varies with age and sex' },
  'Oestradiol': { u: 'pg/mL', t: 'varies with the cycle' },
};
const GROUPS = [
  ['Electrolytes', ['Sodium', 'Potassium', 'Chloride', 'Bicarbonate', 'Anion gap', 'Calcium', 'Phosphate', 'Magnesium', 'Serum osmolality', 'Osmolar gap']],
  ['Kidney', ['BUN', 'Creatinine', 'Creatinine (child)', 'BUN:creatinine', 'Uric acid']],
  ['Blood gas', ['pH', 'PaCO2', 'PaO2', 'O2 saturation', 'Lactate']],
  ['Metabolic & liver', ['Glucose (fasting)', 'Glucose (random)', 'Glucose (2-h OGTT)', 'Glucose (2 h after meal)', 'Glucose (newborn)', 'HbA1c', 'C-peptide', 'Insulin (during low glucose)', 'LDL', 'HDL', 'Homocysteine', 'Albumin', 'Total protein', 'Total cholesterol', 'Triglycerides', 'AST', 'ALT', 'Alkaline phosphatase', 'Total bilirubin', 'LDH', 'Creatine kinase']],
  ['Thyroid', ['TSH', 'Free T4', 'Total T4', 'Total T3', 'Calcitonin']],
  ['Hormones', ['PTH', 'Calcitriol (1,25-(OH)2 D)', 'Cortisol (8 am)', 'ACTH', '17-hydroxyprogesterone', 'Plasma renin activity', 'Aldosterone', 'Plasma metanephrines', 'Prolactin (female)', 'Prolactin (male)', 'IGF-1', 'Gastrin']],
  ['Sex hormones', ['LH', 'FSH', 'Oestradiol', 'Testosterone (male)', 'Testosterone (female)', 'Beta-hCG (male)']],
  ['Blood count & clotting', ['Hemoglobin (male)', 'Hemoglobin (female)', 'Hemoglobin (child)', 'Hematocrit (male)', 'Hematocrit (female)', 'MCV', 'Reticulocytes', 'WBC', 'Eosinophils', 'Platelets', 'PT', 'PTT', 'ESR']],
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
  for (const n of [...Object.keys(REF), ...Object.keys(EXTRA)]) if (!listed.has(n)) throw new Error(`labs: "${n}" is in no group`);
}

export const LAB_CASE_IDS = Object.keys(LABS);
export { REF as LAB_REF };
