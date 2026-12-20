'use strict';

// Recall papers also file statistics under Behavioral Science, Ethics and other
// topics. Exclude by stable paper/row ID, without renumbering anyone's history.
const excluded = new Set(['PU-s2-2023-07-147']);
const stats = {
  '2014':[89,103,110,111,112,411,412,465],
  '2014-q1':[8,9,10,11,13,14],
  x01:[44,45,58,162,277,304,347,348,386,388,389,390,432,450],
  x02:[5,21,25,44], x03:[13,25,26,80,81,82], x04:[105], x05:[6,7],
  x06:[26,76,110], x07:[34,35], x08:[20,21], '2015-11':[5],
  x09:[4,71,72,73,74], x10:[9,28,32], x11:[3,4,5,8,9,13,73,85],
  x12:[32], x13:[2,3,4], x14:[3,4,7,14,16,17], x15:[57,67,68,69,70],
  x16:[109,110,114], x17:[43,50,150,316,351], x18:[1,2,3,4,5],
  x19:[111], x20:[26,27,28,29,30,40], x21:[11,12,39], x22:[78,123,125],
  x23:[39,67,68,73,84,91,144,161], x24:[11,52,56,79,80], x25:[1,2,3],
  '2018-05':[3,25,73,139,140], '2016-a':[1],
};
// Additional statistics filed as behavioral science, public health or ethics.
const extraStats = {
  "2014": [640,891,892],
  "2014-q1": [163],
  "x01": [488],
  "2015-q2": [1,2,3,4],
  "2015-q3": [3,4],
  "2015-06": [9],
  "x14": [146],
  "x20": [198],
  "2017-08": [107,120,121,122],
  "2016-03": [1,2],
  "2016-04": [45],
  "x50": [1,2,3,4,6],
  "x51": [4,18,177],
  "x52": [19],
  "x53": [1,2,42],
  "x55": [1],
  "x56": [25],
  "x59": [24],
  "x61": [79,80],
  "x62": [42,133,163,168],
  "x63": [26],
  "x65": [36,37,54,143],
  "x66": [53,54,55,57],
  "x67": [4,5,19,36,37,42],
  "x68": [5],
  "x70": [60,61],
  "x71": [2],
  "x72": [11,19,63,64,65],
  "x74": [28,49,71],
  "x75": [48,49],
  "x76": [1,3,23,44],
  "x77": [19,18],
  "x78": [1,2,3,4],
  "x79": [14,25,31],
  "x80": [14],
  "x81": [1,3,4,105],
  "x83": [13],
  "x84": [1],
  "x85": [4],
  "x86": [11],
  "x87": [92,94],
  "x88": [3,4],
  "x89": [65,77],
  "x90": [1,2],
  "x91": [6,7,44,45],
  "x94": [38],
  "x95": [13,86,104,105,107,148,149],
  "x96": [79,84],
  "x97": [10],
  "x98": [2,4,43],
  "x99": [8,9,10],
  "x100": [6],
  "x101": [2,3,4,5],
  "x102": [2,3,4,5],
  "x103": [2],
  "x106": [11,17,66],
  "x107": [2,3],
  "x108": [25,74,75],
  "x110": [19,20,27],
  "x111": [1,3],
  "x113": [2,82],
  "x114": [58],
  "x121": [4],
  "x140": [18], // compare observed mortality proportions across doses
  "x153": [31], // spontaneous reports without a denominator
  "x158": [35], // posterior carrier risk from test sensitivity and specificity
};
for (const [paper, rows] of [...Object.entries(stats), ...Object.entries(extraStats)]) {
  for (const row of rows) excluded.add('PU-s1-' + paper + '-' + String(row).padStart(3,'0'));
}

// These ask about genetics or counselling, with prevalence in the history.
const clinical = new Set(['x11-039','x20-001','x37-023','x37-145','x51-034','x76-055'].map(s => 'PU-s1-' + s));
function biostats(q) {
  if (clinical.has(q.id)) return false;
  return excluded.has(q.id) || /biostat|statistics|study design|^stats$/i.test(q.topic) ||
    /\b(?:clinical trial phase|trial phase|odds ratio|predictive value|relative risk|confidence intervals?|sample size|case.control study|randomized controlled trial|standard deviation|statistical power|number needed to (?:treat|harm)|p.value|attributable risk|risk reduction|prevalence|incidence rate|cohort study|selection bias|recall bias|lead.time bias|false.positive rate|false.negative rate)\b/i.test(q.question);
}

// Strip option annotations symmetrically. Preserve clinical qualifiers and
// notation such as t(9;22), (+), drug combinations and doses.
function label(text) {
  return text.replace(/ \(and (?:it|this) [^()]+\)/gi, '')
    .replace(/ \((and|or|with|without|except|not) ([^()]+)\)/gi,' $1 $2')
    .replace(/ \((?![+-]\)|[<>≥≤]|\d+\s*(?:mg|mcg|g|mL|units?|hours?|days?)\b)[^()]+\)/g,'')
    .replace(/; (?:it (?:is|settles)|this is|because) .+$/i,'').trim();
}

function prepare(rows) {
  const pool = [];
  for (const q of rows) {
    if (biostats(q)) continue;
    const original = [q.answer,...q.wrong];
    // Parallel qualifiers can distinguish alternatives (e.g. spindle Ia vs II).
    const parallel = (!q.hy && q.wrong.some(w => w.includes(' ('))) || original.filter(o => o.includes(' (')).length > 1;
    const [answer,...wrong] = parallel ? original : original.map(label);
    const keys = [answer,...wrong].map(s => s.toLowerCase());
    if (keys.includes('') || new Set(keys).size !== keys.length) continue;
    // Don't present a mini-explanation as the only long choice.
    const longest = Math.max(...wrong.map(w => w.length));
    if (q.hy && answer.length > longest + Math.max(16, longest * 0.8) &&
        (answer.split(/\s+/).length >= 7 || /[;:,]|→/.test(answer))) continue;
    // HY recall rows: the answer may not stand out as the clearly longest
    // choice (same rule check.js holds the hand-written banks to).
    if (q.hy && answer.length > longest + Math.max(4, longest * 0.15)) continue;
    const explanation = q.id === 'PU-s1-x17-334'
      ? 'Catecholamines reduce insulin release through alpha-2 receptors, so blood glucose rises.'
      : answer === q.answer ? q.explanation : q.answer + '. ' + q.explanation;
    pool.push({ ...q, answer, wrong, explanation });
  }
  return pool;
}
module.exports = { prepare, biostats };
