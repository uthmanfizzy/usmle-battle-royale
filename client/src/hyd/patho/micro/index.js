/**
 * HY Pathology · Microbiology: the mechanism behind each infection (the
 * cell wall or growth need, the immune-evasion trick, the toxin, the gene
 * transfer or resistance mechanism, the viral genome or host-cell effect,
 * and the parasite's strategy). HY Diseases · Microbiology asks for the
 * disease. Ids start pm_; ward ids start pm- so they never clash with other
 * subjects.
 */
import bacteria from './pmBacteria.js';
import toxinGenes from './pmToxinGenes.js';
import virusParasite from './pmVirusParasite.js';

export const PM_CHAPTERS = [
  { id: 'pm-wall', name: 'Cell wall, stains & growth', icon: '🧫', blurb: 'Acid-fast, no wall, factors V and X, spores', tint: '167, 139, 250' },
  { id: 'pm-evade', name: 'Capsules & immune evasion', icon: '🛡️', blurb: 'Capsule, protein A, IgA protease, mimicry', tint: '96, 165, 250' },
  { id: 'pm-inside', name: 'Living inside cells', icon: '🏠', blurb: 'Actin tails, sulfatides, granulomas, M cells', tint: '45, 212, 191' },
  { id: 'pm-kill', name: 'Toxins that kill cells or block nerves', icon: '☠️', blurb: 'EF-2, 60S, SNAREs, lecithinase', tint: '248, 113, 113' },
  { id: 'pm-signal', name: 'Toxins that hijack signalling', icon: '📡', blurb: 'Gs, Gi, cGMP, anthrax, superantigens, LPS', tint: '251, 146, 60' },
  { id: 'pm-genes', name: 'Gene transfer', icon: '🔀', blurb: 'Transformation, conjugation, transduction', tint: '251, 191, 36' },
  { id: 'pm-resist', name: 'Antibiotic resistance', icon: '🧷', blurb: 'Beta-lactamase, PBP2a, D-Ala-D-Lac, efflux', tint: '244, 114, 182' },
  { id: 'pm-virgene', name: 'Viral genomes & genetics', icon: '🧬', blurb: 'Shift, drift, complementation, RNA sense', tint: '125, 211, 252' },
  { id: 'pm-virhost', name: 'Viruses versus host cells', icon: '🦠', blurb: 'Latency, E6/E7, CD21, CCR5, prions', tint: '74, 222, 128' },
  { id: 'pm-fungi', name: 'Fungi & protozoa', icon: '🍄', blurb: 'Dimorphism, Mucor, malaria, trypanosomes', tint: '253, 224, 71' },
  { id: 'pm-worms', name: 'Worms', icon: '🪱', blurb: 'Eosinophils, autoinfection, eggs, cysts', tint: '226, 232, 240' },
];

export const PM_CASES = [...bacteria, ...toxinGenes, ...virusParasite];
export const PM_BY_ID = Object.fromEntries(PM_CASES.map(c => [c.id, c]));
