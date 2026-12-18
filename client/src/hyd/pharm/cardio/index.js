/**
 * HY Pharmacology · Cardiology: name the drug. Each card describes a drug by
 * its use, mechanism, side effect, interaction or overdose; the answer is
 * the drug (or the drug that treats the problem). Ids start rc_; ward ids
 * start rc- so they never clash with other subjects.
 *
 * Card format: see ../psych/index.js. Topics follow the cardiovascular
 * pharmacology a Step 1 review covers; all wording is original.
 * Run tools/hyph-check.mjs after editing.
 */
import pressure from './rcPressure.js';
import pumpLipid from './rcPumpLipid.js';
import rhythm from './rcRhythm.js';

export const RC_CHAPTERS = [
  { id: 'rc-htn', name: 'Hypertension by comorbidity', icon: '🩺', blurb: 'Thiazide, ACEi, ARB, CCB, pregnancy, phaeo', tint: '96, 165, 250' },
  { id: 'rc-emerg', name: 'Emergencies & vasodilators', icon: '🚨', blurb: 'Nitroprusside, fenoldopam, hydralazine, esmolol', tint: '248, 113, 113' },
  { id: 'rc-angina', name: 'Angina', icon: '💔', blurb: 'Nitrates, ranolazine, CCBs, beta-blockers', tint: '244, 114, 182' },
  { id: 'rc-hf', name: 'Heart failure', icon: '🫀', blurb: 'ARNI, aldosterone blockers, SGLT2i, ivabradine', tint: '251, 146, 60' },
  { id: 'rc-inotrope', name: 'Inotropes & digoxin', icon: '💪', blurb: 'Digoxin and its antidote, milrinone, dobutamine', tint: '251, 191, 36' },
  { id: 'rc-lipid', name: 'Lipid-lowering drugs', icon: '🧈', blurb: 'Statins, resins, ezetimibe, fibrates, PCSK9', tint: '74, 222, 128' },
  { id: 'rc-na', name: 'Class I antiarrhythmics', icon: '⚡', blurb: 'IA, IB and IC Na+ channel blockers', tint: '253, 224, 71' },
  { id: 'rc-rhythm', name: 'Classes II to IV & rescue drugs', icon: '📈', blurb: 'Beta-blockers, K+ and Ca2+ blockers, adenosine', tint: '167, 139, 250' },
];

export const RC_CASES = [...pressure, ...pumpLipid, ...rhythm];
export const RC_BY_ID = Object.fromEntries(RC_CASES.map(c => [c.id, c]));
