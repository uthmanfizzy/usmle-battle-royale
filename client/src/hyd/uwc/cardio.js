/**
 * UW Concise · Cardiology.
 *
 * A shorter version of each MW Original cardiology question (its CA id is
 * `src`), same rules as the other converted systems: facts as the original
 * gives them, filler cut, lab and hemodynamic values in `labs` (not the
 * stem), a why-not note for every MW Original choice in `ow` (by letter), a
 * plain explanation `x`, and four recall-style `hy` points ('Prompt: answer.').
 * CA-408 has no MW Original in the bank and keeps its earlier form.
 * Case format: see ./nephro.js.
 *
 * Run tools/uwc-check.mjs after editing.
 */
import phys from './cardioPhys.js';
import valve from './cardioValve.js';
import peri from './cardioPeri.js';
import ischHf from './cardioIschHf.js';
import vascCong from './cardioVascCong.js';
import rx from './cardioRx.js';

export const UWC_CARDIO_CHAPTERS = [
  { id: 'uwc-ca-phys', name: 'Cardiac physiology', icon: '📈', blurb: 'PV loops, output, sounds, coronary flow', tint: '125, 211, 252' },
  { id: 'uwc-ca-anat', name: 'Anatomy', icon: '🫀', blurb: 'Chambers, coronaries, vessels, access', tint: '226, 232, 240' },
  { id: 'uwc-ca-valve', name: 'Valves & endocarditis', icon: '🚪', blurb: 'Stenosis, regurgitation, IE, rheumatic', tint: '251, 191, 36' },
  { id: 'uwc-ca-peri', name: 'Pericardium & myocardium', icon: '🎈', blurb: 'Pericarditis, tamponade, cardiomyopathy', tint: '196, 181, 253' },
  { id: 'uwc-ca-ihd', name: 'Ischaemic heart disease', icon: '⚡', blurb: 'Angina, MI and its complications', tint: '248, 113, 113' },
  { id: 'uwc-ca-hf', name: 'Heart failure & shock', icon: '💧', blurb: 'HFrEF, HFpEF, shock states', tint: '94, 234, 212' },
  { id: 'uwc-ca-arr', name: 'Arrhythmias', icon: '〰️', blurb: 'AF, blocks, WPW, long QT', tint: '253, 224, 71' },
  { id: 'uwc-ca-vasc', name: 'Vascular & hypertension', icon: '🩸', blurb: 'Atherosclerosis, aorta, vasculitis, BP', tint: '244, 114, 182' },
  { id: 'uwc-ca-cong', name: 'Congenital & fetal', icon: '👶', blurb: 'Shunts, cyanosis, fetal circulation', tint: '134, 239, 172' },
  { id: 'uwc-ca-rx', name: 'Cardiac drugs', icon: '💊', blurb: 'Antiarrhythmics, HF, lipids, BP', tint: '165, 180, 252' },
];

export const UWC_CARDIO_CASES = [...phys, ...valve, ...peri, ...ischHf, ...vascCong, ...rx];
// `name` is what the results list shows; the answer is the most useful label.
const nameFor = (c) => (c.cols ? c.cols.map((h, i) => `${h} ${c.a.split(' | ')[i]}`).join(' · ') : c.a);
export const UWC_CARDIO_BY_ID = Object.fromEntries(UWC_CARDIO_CASES.map(c => [c.id, { ...c, name: nameFor(c) }]));
