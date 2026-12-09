/**
 * MedRx Rapid: rapid-fire, one-concept versions of the MedRx (Step 1 bank)
 * vignettes. Same engine as Medworld Rapid (components/MwRapid.jsx), given
 * this file's systems through its `config` prop.
 *
 * Each item stands alone: { id, ch, q, a, n[3], k, w{distractor: why} }.
 * Item ids are ho<MRX number> for Hem/Onc; the playable id is mrr_<id>
 * (fa_question_ratings, mode 'medrx_rapid'). Run `node tools/medrx-rapid-check.mjs`.
 */
import HEMONC_1 from './hemonc1.js';
import HEMONC_2 from './hemonc2.js';
import HEMONC_3 from './hemonc3.js';
import HEMONC_4 from './hemonc4.js';

export const HEMONC_CHAPTERS = [
  { id: 'rbc', name: 'Anemias & nutrition', icon: '🩸', tint: '248, 113, 113' },
  { id: 'hemo', name: 'Hemolytic anemias', icon: '💥', tint: '251, 146, 60' },
  { id: 'hbp', name: 'Hemoglobin & hemoglobinopathies', icon: '🧬', tint: '244, 114, 182' },
  { id: 'bleed', name: 'Bleeding & platelets', icon: '🩹', tint: '252, 165, 165' },
  { id: 'clot', name: 'Thrombosis', icon: '🧱', tint: '165, 180, 252' },
  { id: 'leuk', name: 'Leukemias & MDS', icon: '🧫', tint: '196, 181, 253' },
  { id: 'lymph', name: 'Lymphomas', icon: '🫧', tint: '94, 234, 212' },
  { id: 'plasma', name: 'Plasma cell disorders', icon: '🦴', tint: '226, 232, 240' },
  { id: 'mpn', name: 'Myeloproliferative neoplasms', icon: '📈', tint: '253, 224, 71' },
  { id: 'onc', name: 'Tumor genetics & oncology', icon: '🎗️', tint: '134, 239, 172' },
  { id: 'tx', name: 'Blood groups & inheritance', icon: '🅰️', tint: '125, 211, 252' },
];

export const MEDRX_RAPID_SYSTEMS = [
  { id: 'hemonc', name: 'Hematology & Oncology', icon: '🩸', items: [...HEMONC_1, ...HEMONC_2, ...HEMONC_3, ...HEMONC_4], chapters: HEMONC_CHAPTERS },
];

/** Ready-to-play items for one system, in MwRapid's item shape. */
export function medrxRapidItems(systemId) {
  const sys = MEDRX_RAPID_SYSTEMS.find(s => s.id === systemId);
  if (!sys) return [];
  return sys.items.map(r => ({
    id: `mrr_${r.id}`,
    from: r.id,
    system: sys.id,
    chapter: r.ch,
    tag: null,
    q: r.q,
    a: r.a,
    choices: [r.a, ...r.n],
    why: Object.fromEntries(r.n.map(o => [o, r.w?.[o] || null])),
    when: Object.fromEntries(r.n.map(o => [o, null])),
    k: r.k,
    x: r.x || '',
    hy: r.hy || [],
  }));
}
