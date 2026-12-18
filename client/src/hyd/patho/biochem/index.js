/**
 * HY Pathology · Biochemistry: the mechanism behind each biochemical disease
 * (the broken enzyme, repair pathway, cofactor or inheritance mechanism).
 * HY Diseases · Biochemistry asks for the disease; this asks WHY.
 * Ids start pb_; ward ids start pb- so they never clash with other subjects.
 */
import molecular from './bpMolecular.js';
import cell from './bpCell.js';
import metabolism from './bpMetabolism.js';

export const BP_CHAPTERS = [
  { id: 'pb-repair', name: 'DNA repair', icon: '🧬', blurb: 'Excision, mismatch, recombination, helicase', tint: '96, 165, 250' },
  { id: 'pb-mutation', name: 'Mutations', icon: '✂️', blurb: 'Silent to frameshift, splice sites', tint: '167, 139, 250' },
  { id: 'pb-inherit', name: 'Inheritance quirks', icon: '🌳', blurb: 'Mosaicism, UPD, anticipation, LOH', tint: '52, 211, 153' },
  { id: 'pb-cell', name: 'Organelles & trafficking', icon: '🏭', blurb: 'Golgi, peroxisomes, cilia, splicing', tint: '45, 212, 191' },
  { id: 'pb-ecm', name: 'Collagen & matrix', icon: '🧵', blurb: 'Collagen steps, fibrillin, elastase', tint: '251, 146, 60' },
  { id: 'pb-lysosome', name: 'Lysosomal enzymes', icon: '🗑️', blurb: 'Sphingolipidoses and MPS', tint: '244, 114, 182' },
  { id: 'pb-sugar', name: 'Sugars & NADPH', icon: '🍬', blurb: 'Fructose, galactose, sorbitol, G6PD', tint: '251, 191, 36' },
  { id: 'pb-glycogen', name: 'Glycogen', icon: '🍞', blurb: 'Storage disease enzymes', tint: '250, 204, 21' },
  { id: 'pb-energy', name: 'Mitochondria & energy', icon: '⚡', blurb: 'PDH, electron transport, ethanol', tint: '248, 113, 113' },
  { id: 'pb-nitrogen', name: 'Nucleotides & urea', icon: '♻️', blurb: 'Urea cycle, purines, pyrimidines', tint: '74, 222, 128' },
  { id: 'pb-amino', name: 'Amino acids', icon: '🥩', blurb: 'PKU to organic acidaemias', tint: '232, 121, 249' },
  { id: 'pb-lipid', name: 'Lipids & fat oxidation', icon: '🧈', blurb: 'Dyslipidaemias, carnitine, MCAD', tint: '253, 224, 71' },
  { id: 'pb-cofactor', name: 'Vitamins & cofactors', icon: '💊', blurb: 'What each vitamin makes work', tint: '125, 211, 252' },
];

export const BP_CASES = [...molecular, ...cell, ...metabolism];
export const BP_BY_ID = Object.fromEntries(BP_CASES.map(c => [c.id, c]));
