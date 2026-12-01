/**
 * HY Pharmacology · Psychiatry: name the drug. Each card describes a drug by
 * its use, mechanism, side effect, interaction or overdose; the answer is
 * the drug (or the drug that treats the problem). Ids start rp_; ward ids
 * start rp- so they never clash with other subjects.
 *
 * Card format (as in HY Pathology, see ../../patho/pathoCases.js):
 *   id, name (the answer label), chapter, tag (chip on the verdict),
 *   ask (the question line), s (stem with **clues**), w { clue: why },
 *   x (explanation), hy (recall points written "prompt: answer"),
 *   lookalikes { otherId: why not } (exactly three), vs (closest lookalike).
 *
 * Topics follow the psychiatric pharmacology a Step 1 review covers; all
 * wording is original. Run tools/hyph-check.mjs after editing.
 */
import antipsychotic from './rpAntipsychotic';
import mood from './rpMood';
import addiction from './rpAddiction';

export const RP_CHAPTERS = [
  { id: 'rp-stim', name: 'Stimulants & ADHD', icon: '⚡', blurb: 'Methylphenidate, atomoxetine, alpha-2 agonists', tint: '251, 191, 36' },
  { id: 'rp-antipsych', name: 'Antipsychotics', icon: '🧠', blurb: 'Typical, atypical, clozapine, xanomeline', tint: '96, 165, 250' },
  { id: 'rp-eps', name: 'Antipsychotic side effects', icon: '⚠️', blurb: 'Dystonia, akathisia, tardive dyskinesia, NMS', tint: '248, 113, 113' },
  { id: 'rp-mood', name: 'Mood stabilisers & anxiolytics', icon: '⚖️', blurb: 'Lithium, valproate, buspirone, benzodiazepines', tint: '167, 139, 250' },
  { id: 'rp-ssri', name: 'SSRIs, SNRIs & serotonin syndrome', icon: '🌀', blurb: 'Discontinuation, interactions, antidote', tint: '74, 222, 128' },
  { id: 'rp-tca', name: 'TCAs & MAO inhibitors', icon: '💊', blurb: 'Anticholinergic effects, overdose, tyramine', tint: '244, 114, 182' },
  { id: 'rp-atyp', name: 'Atypical antidepressants', icon: '🌙', blurb: 'Bupropion, mirtazapine, trazodone, vortioxetine', tint: '125, 211, 252' },
  { id: 'rp-addict', name: 'Alcohol, opioids & nicotine', icon: '🚭', blurb: 'Naltrexone to varenicline', tint: '62, 224, 143' },
];

export const RP_CASES = [...antipsychotic, ...mood, ...addiction];
export const RP_BY_ID = Object.fromEntries(RP_CASES.map(c => [c.id, c]));
