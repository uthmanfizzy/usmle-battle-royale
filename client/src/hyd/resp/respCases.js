/**
 * HY Diseases · Respiratory — Qbank-only cases (no animated Clinic),
 * following the First Aid respiratory chapter. Ids start rs_. Case format:
 * see hyd/immuno/immunoCases.js. Run tools/hyd-check.mjs after edits.
 */
import airway from './airway.js';
import airflow from './airflow.js';
import interstitial from './interstitial.js';
import vascularPleura from './vascularPleura.js';
import tumours from './tumours.js';

export const RESP_CHAPTERS = [
  { id: 'neo', name: 'Development & newborn', icon: '👶', blurb: 'NRDS, BPD, hypoplasia, choanal atresia', tint: '167, 139, 250' },
  { id: 'upper', name: 'Nose, throat & mediastinum', icon: '👃', blurb: 'Sinusitis, epistaxis, head & neck cancer', tint: '251, 146, 60' },
  { id: 'gas', name: 'Hypoxia, poisons & sleep', icon: '🌙', blurb: 'CO, cyanide, MetHb, altitude, apnoea', tint: '96, 165, 250' },
  { id: 'obst', name: 'Obstructive', icon: '🌬️', blurb: 'COPD, A1AT, asthma, bronchiectasis', tint: '45, 212, 191' },
  { id: 'restr', name: 'Restrictive & occupational', icon: '⛏️', blurb: 'IPF, sarcoid, pneumoconioses', tint: '251, 191, 36' },
  { id: 'vasc', name: 'Emboli, PH & ARDS', icon: '🩸', blurb: 'PE, fat, air, amniotic, PAH, ARDS', tint: '248, 113, 113' },
  { id: 'pleura', name: 'Pleura', icon: '🫧', blurb: 'Pneumothorax, effusions, mesothelioma', tint: '125, 211, 252' },
  { id: 'pneum', name: 'Pneumonia & abscess', icon: '🦠', blurb: 'Lobar, broncho, atypical, aspiration', tint: '134, 239, 172' },
  { id: 'lungca', name: 'Lung tumours', icon: '🎗️', blurb: 'Small cell, NSCLC, Pancoast, SVC', tint: '244, 114, 182' },
];

export const RESP_CASES = [...airway, ...airflow, ...interstitial, ...vascularPleura, ...tumours];
export const RESP_BY_ID = Object.fromEntries(RESP_CASES.map(c => [c.id, c]));
