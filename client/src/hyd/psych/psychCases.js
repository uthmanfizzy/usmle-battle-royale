/**
 * HY Diseases · Psychiatry — Qbank-only cases (no animated Clinic),
 * following the First Aid psychiatry chapter. Ids start ps_; ward ids start
 * psy- so they never clash with other subjects. Case format: see
 * hyd/immuno/immunoCases.js. Run tools/hyd-check.mjs after edits.
 */
import childMind from './childMind.js';
import moodAnxiety from './moodAnxiety.js';
import personalitySomatic from './personalitySomatic.js';
import substances from './substances.js';

export const PSYCH_CHAPTERS = [
  { id: 'psy-child', name: 'Childhood disorders', icon: '🧸', blurb: 'ADHD, autism, conduct, Tourette, abuse', tint: '167, 139, 250' },
  { id: 'psy-mind', name: 'Memory, dissociation & delirium', icon: '🌫️', blurb: 'Korsakoff, Wernicke, DID, delirium', tint: '125, 211, 252' },
  { id: 'psy-psychosis', name: 'Psychosis', icon: '🌀', blurb: 'Schizophrenia spectrum by duration', tint: '96, 165, 250' },
  { id: 'psy-mood', name: 'Depression & bipolar', icon: '🌗', blurb: 'Mania, MDD, peripartum, grief', tint: '251, 191, 36' },
  { id: 'psy-anxiety', name: 'Anxiety, OCD & trauma', icon: '😰', blurb: 'Panic, phobias, GAD, OCD, PTSD', tint: '45, 212, 191' },
  { id: 'psy-personality', name: 'Personality disorders', icon: '🎭', blurb: 'Clusters A, B and C', tint: '244, 114, 182' },
  { id: 'psy-somatic', name: 'Somatic & factitious', icon: '🤒', blurb: 'Malingering, Munchausen, conversion', tint: '251, 146, 60' },
  { id: 'psy-eat', name: 'Eating, sleep & sexual', icon: '🍽️', blurb: 'Anorexia, bulimia, narcolepsy, PENIS', tint: '134, 239, 172' },
  { id: 'psy-subs', name: 'Intoxication & withdrawal', icon: '🍷', blurb: 'Alcohol, opioids, stimulants, hallucinogens', tint: '248, 113, 113' },
  { id: 'psy-emerg', name: 'Drug emergencies', icon: '🚨', blurb: 'Serotonin, NMS, EPS, lithium, TCA', tint: '236, 72, 153' },
];

export const PSYCH_CASES = [...childMind, ...moodAnxiety, ...personalitySomatic, ...substances];
export const PSYCH_BY_ID = Object.fromEntries(PSYCH_CASES.map(c => [c.id, c]));
