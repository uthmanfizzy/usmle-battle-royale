/**
 * HY Pharmacology · Microbiology: name the antimicrobial behind a
 * mechanism, a spectrum, a resistance pattern or a classic toxicity.
 * Ids start rm_; ward ids start rm- so they never clash with other subjects.
 *
 * Card format: see ../psych/index.js. Topics follow First Aid's
 * antimicrobials section; all wording is original.
 * Run tools/hyph-check.mjs after editing.
 */
import antibacterial from './rmAntibacterial.js';
import mycoFungalParasite from './rmMycoFungalParasite.js';
import antiviral from './rmAntiviral.js';

export const RM_CHAPTERS = [
  { id: 'rm-pen', name: 'Penicillins & beta-lactamase', icon: '🧫', blurb: 'Penicillin G to piperacillin, inhibitors, aztreonam', tint: '96, 165, 250' },
  { id: 'rm-ceph', name: 'Cephalosporins & carbapenems', icon: '🛡️', blurb: 'Five generations, imipenem, ertapenem', tint: '56, 189, 248' },
  { id: 'rm-protein', name: 'Protein synthesis blockers', icon: '🧱', blurb: '30S and 50S: aminoglycosides to linezolid', tint: '167, 139, 250' },
  { id: 'rm-dna', name: 'Folate, DNA & membrane drugs', icon: '🧬', blurb: 'TMP-SMX, quinolones, metronidazole, vancomycin', tint: '244, 114, 182' },
  { id: 'rm-tb', name: 'Mycobacteria', icon: '🫁', blurb: 'RIPE, rifabutin, leprosy', tint: '251, 146, 60' },
  { id: 'rm-fungal', name: 'Antifungals', icon: '🍄', blurb: 'Polyenes, azoles, echinocandins, terbinafine', tint: '251, 191, 36' },
  { id: 'rm-protozoa', name: 'Antiprotozoals & malaria', icon: '🦟', blurb: 'Chloroquine, primaquine, trypanosomes, Leishmania', tint: '74, 222, 128' },
  { id: 'rm-worms', name: 'Worms & ectoparasites', icon: '🪱', blurb: 'Ivermectin, praziquantel, albendazole, lice', tint: '45, 212, 191' },
  { id: 'rm-viral', name: 'Antivirals', icon: '🦠', blurb: 'Influenza, COVID-19, herpesviruses, hepatitis C', tint: '248, 113, 113' },
  { id: 'rm-hiv', name: 'HIV therapy', icon: '🎗️', blurb: 'NRTIs, NNRTIs, integrase, protease, entry', tint: '232, 121, 249' },
];

export const RM_CASES = [...antibacterial, ...mycoFungalParasite, ...antiviral];
export const RM_BY_ID = Object.fromEntries(RM_CASES.map(c => [c.id, c]));
