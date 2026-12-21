/**
 * MW Concise · Gastroenterology: "What else could the USMLE ask?" for each case, keyed by case id. Each row is
 *   [fact with **bold** keywords, ...refs]
 * where a ref names the related question the fact was taken from:
 *   'PU:<id>'   Past USMLE (HY Fun), id = `<paper id>-<index>` as in PastUsmle.jsx
 *   'MW:<id>'   MW Original (Medworld), eg MWGI-083, EN-387
 *   'AQB:<id>'  AMBOSS Qbank, eg AQB-GI-B2-Q25
 *   'MRX:<id>'  MedRx, eg MRX-458
 *   'A200:<id>' AMBOSS 200 Concepts, eg AMB200-113
 * Facts repeat nothing from the case's own explanation or HY points. Shown by
 * TestedElsewhere in components/HydQbank.jsx under the explanation.
 */
import a from './gastroTestedA.js';
import b from './gastroTestedB.js';
import c from './gastroTestedC.js';
import d from './gastroTestedD.js';
import e from './gastroTestedE.js';
import f from './gastroTestedF.js';
import g from './gastroTestedG.js';
import h from './gastroTestedH.js';
import i from './gastroTestedI.js';
import j from './gastroTestedJ.js';

// Each file leads with a hand-written quick Q&A per case. Stable sorting
// keeps that row first within its group and prioritizes Past USMLE sources.
const cases = { ...a, ...b, ...c, ...d, ...e, ...f, ...g, ...h, ...i, ...j };
const isPast = row => row.slice(1).some(ref => ref.startsWith('PU:'));
export default Object.fromEntries(Object.entries(cases).map(([id, rows]) => [
  id, [...rows].sort((a, b) => Number(isPast(b)) - Number(isPast(a))),
]));
