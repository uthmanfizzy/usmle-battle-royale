/**
 * HY Pathology · Endocrine: the mechanism behind each endocrine disorder
 * (which hormone, receptor, enzyme or feedback loop has gone wrong).
 * HY Diseases · Endocrinology asks for the disease; this asks WHY.
 * Ids start pe_; ward ids start pe- so they never clash with other subjects.
 */
import glands from './peGlands';
import adrenalPancreas from './peAdrenalPancreas';

export const PE_CHAPTERS = [
  { id: 'pe-water', name: 'ADH & water', icon: '💧', blurb: 'SIADH, diabetes insipidus, polydipsia', tint: '96, 165, 250' },
  { id: 'pe-pituitary', name: 'Pituitary', icon: '🧠', blurb: 'GH, prolactin, hypopituitarism', tint: '167, 139, 250' },
  { id: 'pe-hyper', name: 'Thyroid: too much', icon: '🔥', blurb: 'Graves, nodules, thyroiditis, iodine', tint: '248, 113, 113' },
  { id: 'pe-hypo', name: 'Thyroid: too little', icon: '🧊', blurb: 'Hashimoto, Riedel, binding, conversion', tint: '125, 211, 252' },
  { id: 'pe-thyca', name: 'Thyroid tumours', icon: '🦋', blurb: 'Papillary to anaplastic', tint: '244, 114, 182' },
  { id: 'pe-calcium', name: 'Calcium & parathyroid', icon: '🦴', blurb: 'PTH up, PTH down, PTH ignored', tint: '251, 191, 36' },
  { id: 'pe-dm', name: 'Diabetes', icon: '🩸', blurb: 'Types, emergencies, complications', tint: '74, 222, 128' },
  { id: 'pe-cortisol', name: 'Cortisol', icon: '🌙', blurb: 'Cushing and adrenal insufficiency', tint: '251, 146, 60' },
  { id: 'pe-aldo', name: 'Aldosterone & CAH', icon: '🧂', blurb: 'Conn, renin, the hydroxylases', tint: '45, 212, 191' },
  { id: 'pe-islet', name: 'Islet tumours', icon: '🏝️', blurb: 'Insulin, glucagon, somatostatin, gastrin', tint: '232, 121, 249' },
  { id: 'pe-neuro', name: 'Neuroendocrine & MEN', icon: '🧬', blurb: 'Phaeo, neuroblastoma, carcinoid, MEN', tint: '253, 224, 71' },
];

export const PE_CASES = [...glands, ...adrenalPancreas];
export const PE_BY_ID = Object.fromEntries(PE_CASES.map(c => [c.id, c]));
