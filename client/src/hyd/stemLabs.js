/**
 * HY Fun (HY Diseases, HY Pathology, HY Pharmacology): the lab values a case's
 * stem already states, pulled out into a table like MW Concise's.
 *
 * The HY stems write labs in prose: "Sodium is 128 and potassium 5.9",
 * "glucose of 35", "TSH is 18 with low free T4", "Cortisol, T4 and TSH are all
 * low", "Lipase is 9 times normal". labsFromStem finds each lab name, then the
 * value that follows it (a number, or a word such as high / low / normal), or
 * a word just before it ("low calcium"). Names with no value ("iron
 * deficiency", "urea breath test") are left out. A lab inside a bold clue the
 * case explains (c.w) carries that explanation as its note, shown once the
 * question is answered.
 *
 * Rows: { name, value, unit, range, flag, note, ctx, given }. `given` marks a
 * value the stem gives in words (High, Low...): the table shows it, but the
 * Labs guessing game leaves it out, since the stem already says it.
 */
import { LAB_REF } from './uwc/labs';

// Extra reference ranges for values the HY stems use that the MW sheet lacks.
// r: numeric normal range (null end = open); t: text shown instead.
const REF = {
  ...LAB_REF,
  'Glucose': { u: 'mg/dL', r: [70, 100], t: '70-100 (fasting)' },
  'Hemoglobin': { u: 'g/dL', r: [12, 17.5], t: '12-16 (F) · 13.5-17.5 (M)' },
  'TSH': { u: 'μU/mL', r: [0.4, 4.0] },
  'Free T4': { u: 'ng/dL', r: [0.9, 1.7] },
  'T4': { u: 'μg/dL', r: [5, 12] },
  'T3': { u: 'ng/dL', r: [100, 200] },
  'Cortisol': { u: 'μg/dL', r: [5, 23], t: '5-23 (8 am)' },
  'ACTH': { u: 'pg/mL', r: [7, 63] },
  'PTHrP': { u: '', t: 'undetectable' },
  'Prolactin': { u: 'ng/mL', r: [null, 20], t: '< 20' },
  'Insulin': { u: 'μU/mL', t: 'read against glucose' },
  'C-peptide': { u: 'ng/mL', r: [0.5, 2.0] },
  'ADH': { u: '', t: 'read against osmolality' },
  'Renin': { u: '', t: 'read against volume' },
  'GH': { u: '', t: 'suppresses after glucose' },
  'IGF-1': { u: '', t: 'age-adjusted' },
  'LH': { u: '', t: 'varies with cycle' },
  'FSH': { u: '', t: 'varies with cycle' },
  'Testosterone': { u: '', t: 'varies with sex' },
  'Estrogen': { u: '', t: 'varies with cycle' },
  'Progesterone': { u: '', t: 'varies with cycle' },
  'hCG': { u: '', t: 'negative (not pregnant)' },
  'AFP': { u: 'ng/mL', r: [null, 10], t: '< 10' },
  'CEA': { u: 'ng/mL', r: [null, 3], t: '< 3' },
  'ESR': { u: 'mm/h', r: [0, 20] },
  'CRP': { u: 'mg/L', r: [null, 10], t: '< 10' },
  'AST': { u: 'U/L', r: [8, 40] },
  'ALT': { u: 'U/L', r: [8, 40] },
  'GGT': { u: 'U/L', r: [9, 48] },
  'Bilirubin': { u: 'mg/dL', r: [0.1, 1.2] },
  'Direct bilirubin': { u: 'mg/dL', r: [0, 0.3] },
  'Indirect bilirubin': { u: 'mg/dL', t: 'most of the total' },
  'SAAG': { u: 'g/dL', t: '≥ 1.1 = portal hypertension' },
  'Ammonia': { u: 'μg/dL', r: [19, 60] },
  'Ferritin': { u: 'ng/mL', r: [15, 300] },
  'Transferrin saturation': { u: '%', r: [20, 50] },
  'Serum iron': { u: 'μg/dL', r: [50, 170] },
  'TIBC': { u: 'μg/dL', r: [250, 400] },
  'MCV': { u: 'fL', r: [80, 100] },
  'Reticulocytes': { u: '%', r: [0.5, 1.5] },
  'Haptoglobin': { u: 'mg/dL', r: [30, 200] },
  'Amylase': { u: 'U/L', r: [25, 125] },
  'Troponin': { u: '', t: 'undetectable' },
  'Uric acid': { u: 'mg/dL', r: [3.0, 8.2] },
  'Ammonium': { u: '', t: '—' },
  'INR': { u: '', r: [0.8, 1.2] },
  'Fibrinogen': { u: 'mg/dL', r: [200, 400] },
  'D-dimer': { u: '', t: 'negative' },
  'IgE': { u: '', t: 'low' },
  'IgA': { u: '', t: 'age-adjusted' },
  'IgG': { u: '', t: 'age-adjusted' },
  'IgM': { u: '', t: 'age-adjusted' },
  'Vitamin B12': { u: 'pg/mL', r: [200, 800] },
  'Folate': { u: 'ng/mL', r: [3, 17] },
  'Neutrophils': { u: '/mm³', r: [1500, 8000] },
  'Lymphocytes': { u: '/mm³', r: [1000, 4000] },
  'CD4 count': { u: '/mm³', r: [500, 1500] },
  'Urine osmolality': { u: 'mOsm/kg', t: '50-1200' },
  'Lithium': { u: 'mEq/L', r: [0.6, 1.2], t: '0.6-1.2 (therapeutic)' },
  'Urine free cortisol': { u: '', t: 'normal for 24 h' },
  'Late-night salivary cortisol': { u: '', t: 'low at night' },
  'Vitamin D (25-OH)': { u: 'ng/mL', r: [20, 50] },
  '17-hydroxyprogesterone': { u: '', t: 'low' },
  '11-deoxycorticosterone': { u: '', t: 'low' },
  'Androstenedione': { u: '', t: 'varies with sex' },
  'DHEA-S': { u: '', t: 'varies with age and sex' },
  'Calcitonin': { u: '', t: 'low' },
  'Metanephrines': { u: '', t: 'low' },
};
// Units written two ways in the stems.
const SAME_UNIT = { 'mmol/L': 'mEq/L', 'mU/L': 'μU/mL', 'IU/L': 'U/L', '/μL': '/mm³', '/mm3': '/mm³' };

// Lab names as the stems write them → the table's name. Longest first, so
// "free T4" wins over "T4" and "urine osmolality" over "osmolality".
// [regex source, name, case-sensitive?]
const NAMES = [
  ['serum[- ]ascites albumin gradient|SAAG', 'SAAG'],
  ['(?:24-hour )?urine (?:free )?cortisol', 'Urine free cortisol'],
  ['(?:late-night )?salivary cortisol', 'Late-night salivary cortisol'],
  ['(?:24-hour )?urine calcium', 'Urine calcium'],
  ['urine sodium', 'Urine sodium'],
  ['urine (?:glucose|reducing sugars?)', 'Urine glucose'],
  ['urine pH', 'Urine pH'],
  ['(?:25-OH |25-hydroxy )?vitamin D', 'Vitamin D (25-OH)'],
  ['17-hydroxyprogesterone|17-OH progesterone', '17-hydroxyprogesterone'],
  ['11-deoxycorticosterone', '11-deoxycorticosterone'],
  ['androstenedione', 'Androstenedione'],
  ['DHEA-S|DHEAS', 'DHEA-S'],
  ['calcitonin', 'Calcitonin'],
  ['(?:urine |plasma )?(?:free )?metanephrines', 'Metanephrines'],
  ['transferrin saturation', 'Transferrin saturation'],
  ['urine osmolality', 'Urine osmolality'],
  ['(?:serum |plasma )?osmolality', 'Serum osmolality'],
  ['anion gap', 'Anion gap'],
  ['free T4', 'Free T4'],
  ['PTH-related (?:peptide|protein)(?: level)?|PTHrP', 'PTHrP'],
  ['C-peptide', 'C-peptide'],
  ['HbA1c', 'HbA1c'],
  ['direct bilirubin|conjugated bilirubin', 'Direct bilirubin'],
  ['indirect bilirubin|unconjugated bilirubin', 'Indirect bilirubin'],
  ['(?:total )?bilirubin', 'Bilirubin'],
  ['(?:serum )?sodium', 'Sodium'],
  ['(?:serum )?potassium', 'Potassium'],
  ['(?:serum )?(?:ionised |ionized )?calcium', 'Calcium'],
  ['(?:serum )?phosphate', 'Phosphate'],
  ['(?:serum )?magnesium', 'Magnesium'],
  ['(?:serum )?chloride', 'Chloride'],
  ['bicarbonate', 'Bicarbonate'],
  ['(?:blood |fasting |serum |plasma )?glucose', 'Glucose'],
  ['haemoglobin|hemoglobin', 'Hemoglobin'],
  ['Hb', 'Hemoglobin', true],
  ['platelets?(?: count)?', 'Platelets'],
  ['white (?:cell |blood cell )?count|WBC(?: count)?', 'WBC'],
  ['neutrophils?(?: count)?', 'Neutrophils'],
  ['lymphocytes?(?: count)?', 'Lymphocytes'],
  ['eosinophils?', 'Eosinophils'],
  ['CD4(?: count)?', 'CD4 count'],
  ['reticulocytes?(?: count)?', 'Reticulocytes'],
  ['MCV', 'MCV', true],
  ['creatinine', 'Creatinine'],
  ['BUN|urea nitrogen', 'BUN'],
  ['pH', 'pH', true],
  ['PaCO2|pCO2', 'PaCO2', true],
  ['TSH', 'TSH', true],
  ['T4', 'T4', true],
  ['T3', 'T3', true],
  ['cortisol', 'Cortisol'],
  ['ACTH', 'ACTH', true],
  ['PTH', 'PTH', true],
  ['prolactin', 'Prolactin'],
  ['insulin', 'Insulin'],
  ['ADH|vasopressin', 'ADH'],
  ['renin(?: activity)?', 'Renin'],
  ['aldosterone', 'Aldosterone'],
  ['IGF-1', 'IGF-1', true],
  ['GH', 'GH', true],
  ['LH', 'LH', true],
  ['FSH', 'FSH', true],
  ['testosterone', 'Testosterone'],
  ['oestrogen|estrogen|oestradiol|estradiol', 'Estrogen'],
  ['progesterone', 'Progesterone'],
  ['(?:beta-|β-)?hCG', 'hCG'],
  ['AFP|alpha-fetoprotein', 'AFP'],
  ['CEA', 'CEA', true],
  ['ESR', 'ESR', true],
  ['CRP', 'CRP', true],
  ['AST', 'AST', true],
  ['ALT', 'ALT', true],
  ['ALP|alkaline phosphatase', 'Alkaline phosphatase'],
  ['GGT', 'GGT', true],
  ['(?:serum )?albumin', 'Albumin'],
  ['ammonia', 'Ammonia'],
  ['ferritin', 'Ferritin'],
  ['serum iron', 'Serum iron'],
  ['TIBC', 'TIBC', true],
  ['LDH', 'LDH', true],
  ['haptoglobin', 'Haptoglobin'],
  ['lipase', 'Lipase'],
  ['amylase', 'Amylase'],
  ['troponin', 'Troponin'],
  ['creatine kinase|CK', 'Creatine kinase'],
  ['uric acid|urate', 'Uric acid'],
  ['lactate', 'Lactate'],
  ['INR', 'INR', true],
  ['PTT|aPTT', 'PTT', true],
  ['PT', 'PT', true],
  ['fibrinogen', 'Fibrinogen'],
  ['D-dimer', 'D-dimer'],
  ['C3', 'C3', true],
  ['C4', 'C4', true],
  ['IgE', 'IgE', true],
  ['IgA', 'IgA', true],
  ['IgG', 'IgG', true],
  ['IgM', 'IgM', true],
  ['(?:vitamin )?B12', 'Vitamin B12'],
  ['folate', 'Folate'],
  ['lithium(?: level)?', 'Lithium'],
];
const NAME_RES = NAMES.map(([src, name, cs]) => ({ re: new RegExp(`(?<![\\w-])(?:${src})(?![\\w-])`, cs ? 'g' : 'gi'), name }));

// A value after the name. Numbers: "is 128", "of 35", "128", "at 7.2", "< 5",
// "9 times normal". Words: "is high", "are all low", "is extremely high".
const LINK = String.raw`\s*(?:levels?\s+|level\s+|count\s+|concentration\s+)?(?:is|are|was|were|of|at|=|:|rises to|falls to|reaches|now)?\s*(?:now\s+|only\s+|just\s+)?`;
const NUM_AFTER = new RegExp(String.raw`^${LINK}([<>≥≤])?\s*(\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?)(\s*(?:times|×|x)\s+(?:the\s+)?(?:upper limit of\s+)?normal)?(?:\s*(%|mg\/dL|mEq\/L|mmol\/L|g\/dL|U\/L|IU\/L|ng\/mL|pg\/mL|μU\/mL|mU\/L|mOsm\/kg|fL|mm\/h|\/mm3|\/mm³|\/μL))?`, 'i');
const ADV = String.raw`(?:all\s+|both\s+|also\s+|now\s+|still\s+|mildly\s+|markedly\s+|very\s+|extremely\s+|slightly\s+|strikingly\s+|massively\s+|grossly\s+|moderately\s+|inappropriately\s+)*`;
const WORD = String.raw`(low-normal|high-normal|undetectable|suppressed|elevated|increased|decreased|raised|reduced|normal|high|low|positive|negative|absent|very high|very low)`;
const WORD_AFTER = new RegExp(String.raw`^\s*(?:levels?\s+)?(?:(?:is|are|was|were|remains?|stays?|comes back)\s+)?${ADV}${WORD}\b`, 'i');
const WORD_BEFORE = new RegExp(String.raw`\b${ADV}(high|low|raised|elevated|increased|decreased|reduced|normal|suppressed|undetectable|low-normal|high-normal)\s+(?:serum\s+|plasma\s+|blood\s+)?$`, 'i');
const FLAG = { high: 'high', raised: 'high', elevated: 'high', increased: 'high', positive: 'high', 'very high': 'high', 'high-normal': 'normal', low: 'low', reduced: 'low', decreased: 'low', suppressed: 'low', undetectable: 'low', absent: 'low', negative: 'normal', 'very low': 'low', 'low-normal': 'normal', normal: 'normal' };
const WORD_TEXT = { 'low-normal': 'Low-normal', 'high-normal': 'High-normal', undetectable: 'Undetectable', suppressed: 'Suppressed', positive: 'Positive', negative: 'Negative', absent: 'Absent', normal: 'Normal' };
const wordValue = (w, intense) => WORD_TEXT[w] || ((FLAG[w] === 'high' ? 'High' : 'Low') + (intense ? ` (${intense})` : ''));

const fmt = (s) => {
  const n = Number(String(s).replace(/,/g, ''));
  return Number.isFinite(n) && n >= 10000 ? n.toLocaleString('en-US') : String(s);
};
function rangeText(ref) {
  if (ref.t) return ref.t;
  const [lo, hi] = ref.r;
  if (lo == null) return `< ${hi + (Number.isInteger(hi) ? 1 : 0)}`;
  if (hi == null) return `> ${lo}`;
  return `${lo.toLocaleString('en-US')}-${hi.toLocaleString('en-US')}`;
}
function flagOf(ref, v) {
  if (!ref?.r) return null;
  const [lo, hi] = ref.r;
  if (lo != null && v < lo) return 'low';
  if (hi != null && v > hi) return 'high';
  return 'normal';
}

/** The bold clues of a stem as [start, end, key] spans in the plain text. */
function cluesOf(stem) {
  const spans = [];
  let plain = '';
  const parts = String(stem).split('**');
  parts.forEach((p, i) => {
    if (i % 2) spans.push([plain.length, plain.length + p.length, p]);
    plain += p;
  });
  return { plain, spans };
}

/**
 * The stem's labs as table rows, or null when it states none.
 * c: the card ({ s, w }); w maps a bold clue's text to its explanation.
 */
export function labsFromStem(c) {
  if (!c?.s) return null;
  const { plain, spans } = cluesOf(c.s);
  // Every lab mention, longest match first; a span already taken is skipped.
  const hits = [];
  const taken = [];
  for (const { re, name } of NAME_RES) {
    re.lastIndex = 0;
    for (let m; (m = re.exec(plain));) {
      const a = m.index, b = a + m[0].length;
      if (taken.some(([x, y]) => a < y && b > x)) continue;
      taken.push([a, b]);
      hits.push({ a, b, name });
    }
  }
  if (!hits.length) return null;
  hits.sort((x, y) => x.a - y.a);
  // The text after each mention, up to the next mention or the sentence end.
  const sentEnd = (i) => { const r = /[.;!?](?=\s|$)|\(/g; r.lastIndex = i; const m = r.exec(plain); return m ? m.index : plain.length; };
  for (let i = 0; i < hits.length; i++) {
    const h = hits[i];
    const stop = Math.min(sentEnd(h.b), hits[i + 1]?.a ?? plain.length);
    h.after = plain.slice(h.b, stop);
    const prevEnd = Math.max(hits[i - 1]?.b ?? 0, plain.lastIndexOf('.', h.a) + 1);
    h.before = plain.slice(prevEnd, h.a);
    let m;
    if ((m = NUM_AFTER.exec(h.after)) && !/^\s*(?:year|month|week|day|hour|minute|kg|cm|mm\b|times a|percent of (?:the )?body)/i.test(h.after.slice(m[0].length))) {
      const [, cmp, num, times, unit] = m;
      h.value = times ? `${num}× upper limit` : `${cmp || ''}${fmt(num)}`;
      h.num = times ? null : Number(num.replace(/,/g, ''));
      h.unitText = unit || null;
      if (times) h.flag = 'high';
    } else if ((m = WORD_AFTER.exec(h.after))) {
      const w = m[1].toLowerCase();
      const intense = /extremely|very|markedly|massively|strikingly|grossly/i.exec(m[0])?.[0]?.toLowerCase();
      h.value = wordValue(w, intense); h.flag = FLAG[w]; h.given = true;
    } else if ((m = WORD_BEFORE.exec(h.before))) {
      const w = m[1].toLowerCase();
      h.value = wordValue(w); h.flag = FLAG[w]; h.given = true;
    }
  }
  // "Cortisol, T4 and TSH are all low": names joined by commas or "and"
  // share the next word value.
  for (let i = hits.length - 2; i >= 0; i--) {
    const h = hits[i], nx = hits[i + 1];
    if (!h.value && nx.given && /^\s*(?:,|,?\s*and|,?\s*or)\s*$/i.test(h.after) && /\b(?:are|were)\b/i.test(nx.after)) {
      h.value = nx.value; h.flag = nx.flag; h.given = true;
    }
  }
  const rows = [];
  const seen = new Set();
  for (const h of hits) {
    if (!h.value) continue;
    const key = `${h.name}|${h.value}`;
    if (seen.has(key)) continue;
    seen.add(key);
    // A value from another fluid ("ascitic neutrophils of 600"): named for
    // that fluid and not judged against the blood range.
    const fluid = /\b(ascitic|CSF|pleural|synovial|peritoneal|joint fluid|cerebrospinal fluid)\s+(?:fluid\s+)?$/i.exec(h.before)?.[1];
    const ref = fluid ? null : REF[h.name] || null;
    const name = fluid ? `${fluid[0].toUpperCase()}${fluid.slice(1)} ${h.name.toLowerCase()}` : h.name;
    const unit = h.unitText || (h.num != null ? ref?.u || '' : '');
    const clue = spans.find(([x, y]) => h.a >= x && h.a < y);
    let flag = h.flag || null;
    // A number is flagged from the range only when the stem gives no word for it.
    // (and only in the sheet's unit, when the stem names one).
    const sameUnit = !h.unitText || (SAME_UNIT[h.unitText] || h.unitText) === ref?.u;
    if (!flag && h.num != null && ref?.r && sameUnit) flag = flagOf(ref, h.num);
    rows.push({
      name, value: h.value, unit, range: ref ? rangeText(ref) : '—', ctx: !ref?.r,
      flag, note: (clue && c.w?.[clue[2]]) || null, given: !!h.given,
    });
    if (rows.length >= 10) break;
  }
  return rows.length ? rows : null;
}
