// Divine Intervention (Step 2 CK) folder index.
// Eleven specialty folders + five high-yield general folders. Each folder's
// cards come from one or more bank files in ./bank (card shape: ./README.md).
// Question ids are `di_<folder>_<cardId>_<n>`: append new questions at the END
// of a card's q list so existing ids never shift.

import imCardio from './bank/im_cardio';
import imPulm from './bank/im_pulm';
import imGi from './bank/im_gi';
import imRenal from './bank/im_renal';
import imEndo from './bank/im_endo';
import imRheum from './bank/im_rheum';
import neuro from './bank/neuro';
import peds from './bank/peds';
import obgyn from './bank/obgyn';
import surg from './bank/surg';
import psych from './bank/psych';
import heme from './bank/heme';
import id from './bank/id';
import derm from './bank/derm';
import em from './bank/em';
import fm from './bank/fm';
import risk from './bank/risk';
import pharm from './bank/pharm';
import ethics from './bank/ethics';
import rapid from './bank/rapid';

export const FOLDERS = [
  { id: 'im', num: '01', group: 'specialty', icon: '🫀', name: 'Internal Medicine',
    blurb: 'Cardiology, Pulmonology, GI, Renal, Endocrinology, Rheumatology',
    cards: [...imCardio, ...imPulm, ...imGi, ...imRenal, ...imEndo, ...imRheum] },
  { id: 'neuro', num: '02', group: 'specialty', icon: '🧠', name: 'Neurology',
    blurb: 'Neuro shelf reviews, CNS infections', cards: neuro },
  { id: 'peds', num: '03', group: 'specialty', icon: '🧸', name: 'Pediatrics',
    blurb: 'Pediatric diseases, congenital disorders, genetics', cards: peds },
  { id: 'obgyn', num: '04', group: 'specialty', icon: '🤰', name: 'Obstetrics & Gynecology',
    blurb: 'Obstetrics, gynecology, breast pathology', cards: obgyn },
  { id: 'surg', num: '05', group: 'specialty', icon: '🔪', name: 'Surgery',
    blurb: 'General surgery, trauma, abdominal surgery', cards: surg },
  { id: 'psych', num: '06', group: 'specialty', icon: '🛋️', name: 'Psychiatry',
    blurb: 'Psychiatric disorders, substance use', cards: psych },
  { id: 'heme', num: '07', group: 'specialty', icon: '🩸', name: 'Hematology & Oncology',
    blurb: 'Anemia, malignancies, transfusion reactions', cards: heme },
  { id: 'id', num: '08', group: 'specialty', icon: '🦠', name: 'Infectious Diseases',
    blurb: 'Microbiology, antibiotics, vaccines, prophylaxis', cards: id },
  { id: 'derm', num: '09', group: 'specialty', icon: '🧴', name: 'Dermatology',
    blurb: 'Rashes, blistering disease, skin cancer, skin infections', cards: derm },
  { id: 'em', num: '10', group: 'specialty', icon: '🚑', name: 'Emergency Medicine',
    blurb: 'ACLS, toxicology, electrolyte emergencies', cards: em },
  { id: 'fm', num: '11', group: 'specialty', icon: '🏡', name: 'Family Medicine',
    blurb: 'Preventive medicine, screening, vaccines, chronic care', cards: fm },

  { id: 'risk', num: '12', group: 'hy', icon: '⚠️', name: 'Risk Factors',
    blurb: 'The #1 risk factor, OB, cancer and infection risk factors', cards: risk },
  { id: 'pharm', num: '13', group: 'hy', icon: '💊', name: 'Pharmacology',
    blurb: 'Drug classes, adverse effects, antidotes', cards: pharm },
  { id: 'ethics', num: '14', group: 'hy', icon: '⚖️', name: 'Ethics & Patient Safety',
    blurb: 'Professionalism, communication, patient safety', cards: ethics },
  { id: 'biostats', num: '15', group: 'hy', icon: '📊', name: 'Biostatistics',
    blurb: 'Statistics, bias, social sciences', cards: [] },
  { id: 'rapid', num: '16', group: 'hy', icon: '⚡', name: 'Rapid Reviews',
    blurb: 'Radiology signs, mixed next best steps', cards: rapid },
];

export const GROUPS = [
  { id: 'specialty', label: 'By specialty' },
  { id: 'hy', label: 'High-yield general topics' },
];

// Flatten a folder into playable questions. Option 0 in the bank is the
// correct answer; the game shuffles at runtime.
export function questionsOf(folder, cardFilter) {
  const out = [];
  for (const card of folder.cards) {
    if (cardFilter && !cardFilter(card)) continue;
    card.q.forEach((row, i) => {
      out.push({
        id: `di_${folder.id}_${card.id}_${i + 1}`,
        stem: row[0], options: row[1], why: row[2],
        card, folderId: folder.id,
      });
    });
  }
  return out;
}

export function folderById(fid) {
  return FOLDERS.find(f => f.id === fid) || null;
}

export function subsOf(folder) {
  const seen = [];
  for (const c of folder.cards) if (!seen.includes(c.sub)) seen.push(c.sub);
  return seen;
}
