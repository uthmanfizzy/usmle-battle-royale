/**
 * HY Diseases · Cardiology — Qbank-only cases (no animated Clinic),
 * following the First Aid cardiovascular chapter. Ids start cv_, ward ids
 * cv-. Case format: see hyd/immuno/immunoCases.js. Run tools/hyd-check.mjs
 * after edits.
 */
import congenital from './congenital.js';
import vessels from './vessels.js';
import ischemic from './ischemic.js';
import rhythm from './rhythm.js';
import valves from './valves.js';
import muscle from './muscle.js';

export const CARDIO_CHAPTERS = [
  { id: 'cv-cong', name: 'Congenital heart disease', icon: '👶', blurb: 'The 5 Ts, shunts, Eisenmenger, coarctation', tint: '167, 139, 250' },
  { id: 'cv-vessel', name: 'BP, lipids & great vessels', icon: '🩸', blurb: 'Hypertension, aneurysm, dissection, DVT', tint: '248, 113, 113' },
  { id: 'cv-isch', name: 'Angina & acute coronary syndromes', icon: '💔', blurb: 'Stable to STEMI, territories, steal', tint: '244, 114, 182' },
  { id: 'cv-mi', name: 'Complications of MI', icon: '⏱️', blurb: 'Rupture, aneurysm, pericarditis by day', tint: '251, 146, 60' },
  { id: 'cv-rhythm', name: 'Tachycardias & channelopathies', icon: '⚡', blurb: 'AF, flutter, WPW, VT, long QT, Brugada', tint: '253, 224, 71' },
  { id: 'cv-block', name: 'Blocks, slow rhythms & syncope', icon: '🐢', blurb: 'AV blocks, sick sinus, fainting', tint: '96, 165, 250' },
  { id: 'cv-valve', name: 'Valves & murmurs', icon: '🎧', blurb: 'AS, AR, MS, MR, MVP, TR', tint: '45, 212, 191' },
  { id: 'cv-endo', name: 'Endocarditis & rheumatic fever', icon: '🦠', blurb: 'Organisms, sterile vegetations, JNES', tint: '134, 239, 172' },
  { id: 'cv-hf', name: 'Cardiomyopathy & heart failure', icon: '🫀', blurb: 'Dilated, HCM, restrictive, HFrEF/HFpEF', tint: '251, 191, 36' },
  { id: 'cv-peri', name: 'Pericardium, shock & tumours', icon: '🛡️', blurb: 'Tamponade, constriction, shock types, myxoma', tint: '125, 211, 252' },
];

export const CARDIO_CASES = [...congenital, ...vessels, ...ischemic, ...rhythm, ...valves, ...muscle];
export const CARDIO_BY_ID = Object.fromEntries(CARDIO_CASES.map(c => [c.id, c]));
