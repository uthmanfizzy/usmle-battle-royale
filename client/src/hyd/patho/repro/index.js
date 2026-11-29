/**
 * HY Pathology · Reproductive: the mechanism behind each reproductive
 * disorder (the receptor, enzyme or hormone, the cell of origin, or how the
 * lesion forms). HY Diseases · Reproductive asks for the disease.
 * Ids start pr_; ward ids start pr- so they never clash with other subjects.
 */
import devPregnancy from './prDevPregnancy';
import organs from './prOrgans';

export const PR_CHAPTERS = [
  { id: 'pr-dsd', name: 'Sexual development', icon: '🧬', blurb: 'Androgen receptor, 5α-reductase, X and Y', tint: '167, 139, 250' },
  { id: 'pr-cycle', name: 'Ovulation & puberty', icon: '🌙', blurb: 'PCOS, GnRH pulses, precocious puberty', tint: '96, 165, 250' },
  { id: 'pr-placenta', name: 'Placenta & delivery', icon: '🤰', blurb: 'Previa, abruption, accreta, bleeding', tint: '244, 114, 182' },
  { id: 'pr-maternal', name: 'Maternal disease', icon: '🩺', blurb: 'Preeclampsia, HELLP, hPL', tint: '248, 113, 113' },
  { id: 'pr-gtd', name: 'Trophoblastic disease', icon: '🍇', blurb: 'Moles, choriocarcinoma, hCG effects', tint: '232, 121, 249' },
  { id: 'pr-uterus', name: 'Uterus, cervix & vagina', icon: '🌸', blurb: 'HPV, oestrogen, endometrium in the wrong place', tint: '251, 146, 60' },
  { id: 'pr-vulva', name: 'Vulva', icon: '🌷', blurb: 'Lichen, Bartholin, Paget', tint: '253, 186, 116' },
  { id: 'pr-ovary', name: 'Ovary', icon: '🥚', blurb: 'Epithelial, germ cell, sex cord stromal', tint: '251, 191, 36' },
  { id: 'pr-breast', name: 'Breast', icon: '🎀', blurb: 'In situ, invasive, benign, gynaecomastia', tint: '253, 164, 175' },
  { id: 'pr-testis', name: 'Testicular tumours', icon: '🔬', blurb: 'Seminoma to lymphoma', tint: '45, 212, 191' },
  { id: 'pr-scrotum', name: 'Scrotum', icon: '🫘', blurb: 'Descent, torsion, veins, fluid', tint: '74, 222, 128' },
  { id: 'pr-prostate', name: 'Prostate & penis', icon: '🌰', blurb: 'BPH, cancer, priapism, Peyronie', tint: '125, 211, 252' },
];

export const PR_CASES = [...devPregnancy, ...organs];
export const PR_BY_ID = Object.fromEntries(PR_CASES.map(c => [c.id, c]));
