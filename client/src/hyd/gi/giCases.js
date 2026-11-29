/**
 * HY Diseases · Gastrointestinal — Qbank-only cases (no animated Clinic),
 * following the First Aid gastrointestinal chapter. Ids start gi_. Case
 * format: see hyd/immuno/immunoCases.js. Run tools/hyd-check.mjs after edits.
 */
import development from './development.js';
import upper from './upper.js';
import stomachBowel from './stomachBowel.js';
import colon from './colon.js';
import liverBiliary from './liverBiliary.js';

export const GI_CHAPTERS = [
  { id: 'gidev', name: 'Development & newborn', icon: '👶', blurb: 'Pyloric stenosis, atresias, Hirschsprung', tint: '167, 139, 250' },
  { id: 'oral', name: 'Mouth & salivary glands', icon: '👄', blurb: 'Ulcers, oral cancer, parotid tumours', tint: '244, 114, 182' },
  { id: 'esoph', name: 'Oesophagus', icon: '🌀', blurb: 'Achalasia, GERD, Barrett, varices', tint: '96, 165, 250' },
  { id: 'stomach', name: 'Stomach & duodenum', icon: '🫃', blurb: 'Gastritis, ulcers, gastric cancer', tint: '251, 146, 60' },
  { id: 'smallbowel', name: 'Small bowel', icon: '🌭', blurb: 'Coeliac, malabsorption, obstruction', tint: '251, 191, 36' },
  { id: 'wall', name: 'Hernias & gut vessels', icon: '🩻', blurb: 'Inguinal, hiatal, mesenteric ischaemia', tint: '125, 211, 252' },
  { id: 'ibd', name: 'IBD, diverticula & anus', icon: '🔥', blurb: 'Crohn, UC, diverticulitis, haemorrhoids', tint: '248, 113, 113' },
  { id: 'polyps', name: 'Polyps & colorectal cancer', icon: '🎗️', blurb: 'FAP, Lynch, Peutz-Jeghers, CRC', tint: '236, 72, 153' },
  { id: 'liver', name: 'Liver', icon: '🍷', blurb: 'Cirrhosis, Wilson, haemochromatosis, HCC', tint: '45, 212, 191' },
  { id: 'bili', name: 'Bilirubin & bile ducts', icon: '💛', blurb: 'Gilbert, Dubin-Johnson, PSC, PBC', tint: '250, 204, 21' },
  { id: 'gbpanc', name: 'Gallbladder & pancreas', icon: '🪨', blurb: 'Gallstones, cholangitis, pancreatitis', tint: '134, 239, 172' },
];

export const GI_CASES = [...development, ...upper, ...stomachBowel, ...colon, ...liverBiliary];
export const GI_BY_ID = Object.fromEntries(GI_CASES.map(c => [c.id, c]));
