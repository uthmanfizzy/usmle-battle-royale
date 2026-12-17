/**
 * MW Concise · Psychiatry.
 *
 * A shorter version of each MW Original psychiatry question (its MWPS id is
 * `src`), same rules as the other converted systems: facts as the original
 * gives them, filler cut, a why-not note for every MW Original choice in `ow`
 * (by letter), a plain explanation `x` and recall-style `hy` points
 * ('Prompt: answer.'). Case format: see ./nephro.js.
 *
 * Run tools/uwc-check.mjs after editing.
 */
import a from './psychA.js';
import b from './psychB.js';
import c from './psychC.js';
import d from './psychD.js';
import e from './psychE.js';
import f from './psychF.js';

export const UWC_PSYCH_CHAPTERS = [
  { id: 'uwc-ps-psychosis', name: 'Psychosis & antipsychotics', icon: '🌀', blurb: 'Schizophrenia, dopamine, EPS, NMS', tint: '196, 181, 253' },
  { id: 'uwc-ps-mood', name: 'Mood disorders & suicide', icon: '🌧️', blurb: 'Depression, bipolar, grief, risk', tint: '125, 211, 252' },
  { id: 'uwc-ps-rx', name: 'Antidepressants & mood stabilizers', icon: '💊', blurb: 'SSRIs, MAOIs, lithium, toxicity', tint: '134, 239, 172' },
  { id: 'uwc-ps-anx', name: 'Anxiety, OCD & trauma', icon: '⚡', blurb: 'Panic, GAD, phobia, PTSD, OCD', tint: '252, 211, 77' },
  { id: 'uwc-ps-subst', name: 'Substance use', icon: '🍷', blurb: 'Alcohol, opioids, stimulants, withdrawal', tint: '248, 113, 113' },
  { id: 'uwc-ps-pers', name: 'Personality & defenses', icon: '🎭', blurb: 'Clusters A-C, defense mechanisms', tint: '244, 114, 182' },
  { id: 'uwc-ps-child', name: 'Child & development', icon: '🧸', blurb: 'Autism, ADHD, milestones, tics', tint: '253, 186, 116' },
  { id: 'uwc-ps-somatic', name: 'Somatic, dissociative, eating & sleep', icon: '🌙', blurb: 'Conversion, anorexia, bulimia, sleep', tint: '94, 234, 212' },
  { id: 'uwc-ps-cog', name: 'Neurocognitive', icon: '🧠', blurb: 'Delirium, dementia, MCI', tint: '165, 180, 252' },
  { id: 'uwc-ps-behav', name: 'Behavioral science & ethics', icon: '🤝', blurb: 'Conditioning, communication, sexuality', tint: '226, 232, 240' },
];

export const UWC_PSYCH_CASES = [...a, ...b, ...c, ...d, ...e, ...f];
// `name` is what the results list shows; the answer is the most useful label.
const nameFor = (c) => (c.cols ? c.cols.map((h, i) => `${h} ${c.a.split(' | ')[i]}`).join(' · ') : c.a);
export const UWC_PSYCH_BY_ID = Object.fromEntries(UWC_PSYCH_CASES.map(c => [c.id, { ...c, name: nameFor(c) }]));
