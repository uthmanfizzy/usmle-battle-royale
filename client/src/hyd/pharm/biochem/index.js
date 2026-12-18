/**
 * HY Pharmacology · Biochemistry: name the drug (or poison) behind a
 * biochemical effect: the enzyme it blocks, the vitamin it depletes, the
 * pathway it bypasses. Ids start rb_; ward ids start rb- so they never
 * clash with other subjects.
 *
 * Card format: see ../psych/index.js. Topics follow First Aid's
 * biochemistry chapter; all wording is original.
 * Run tools/hyph-check.mjs after editing.
 */
import nucleotide from './rbNucleotide.js';
import machinery from './rbMachinery.js';
import metabolic from './rbMetabolic.js';

export const RB_CHAPTERS = [
  { id: 'rb-nucleo', name: 'Purine & pyrimidine drugs', icon: '🧬', blurb: 'Folate antagonists, analogs, xanthine oxidase', tint: '96, 165, 250' },
  { id: 'rb-machine', name: 'Topoisomerases, RNA & microtubules', icon: '🔧', blurb: 'TOP I and II, RNA polymerase, tubulin', tint: '167, 139, 250' },
  { id: 'rb-energy', name: 'Energy, ethanol & poisons', icon: '⚡', blurb: 'Fomepizole, disulfiram, uncouplers, complex IV', tint: '248, 113, 113' },
  { id: 'rb-vitamin', name: 'Drugs & vitamins', icon: '💊', blurb: 'B6, B12, vitamin A and K, G6PD triggers', tint: '251, 191, 36' },
  { id: 'rb-inborn', name: 'Treating inborn errors', icon: '🧪', blurb: 'Ammonia, CF modulators, uridine, enzymes', tint: '74, 222, 128' },
];

export const RB_CASES = [...nucleotide, ...machinery, ...metabolic];
export const RB_BY_ID = Object.fromEntries(RB_CASES.map(c => [c.id, c]));
