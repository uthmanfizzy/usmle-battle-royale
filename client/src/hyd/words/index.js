/**
 * HY Words: see the word, think the disease. One buzzword or phrase per item
 * (as it would appear in a question stem); the answer is the disease it
 * should make you think of. Played on the Medworld Rapid engine
 * (components/HyWords.jsx). Systems with `soon: true` show as locked tiles.
 *
 * Item: { id, ch, q (the word), a (disease), n[3] (look-alikes), k (why the
 * word points there), w { distractor: that disease's own buzzword } }.
 * Run `node tools/hy-words-check.mjs` after edits.
 */
import HEME_1 from './heme1.js';
import HEME_2 from './heme2.js';

const HEME_CHAPTERS = [
  { id: 'hw-smear', name: 'Smear findings', icon: '🔍', tint: '125, 211, 252' },
  { id: 'hw-anaemia', name: 'Anaemias', icon: '🔻', tint: '248, 113, 113' },
  { id: 'hw-hemolysis', name: 'Haemolysis', icon: '🔴', tint: '244, 114, 182' },
  { id: 'hw-bleed', name: 'Bleeding & clotting', icon: '🩹', tint: '251, 146, 60' },
  { id: 'hw-leuk', name: 'Leukaemias', icon: '🧫', tint: '253, 224, 71' },
  { id: 'hw-lymph', name: 'Lymphomas', icon: '🫘', tint: '74, 222, 128' },
  { id: 'hw-plasma', name: 'Plasma cells & histiocytes', icon: '🧪', tint: '45, 212, 191' },
  { id: 'hw-mpn', name: 'Myeloproliferative', icon: '📈', tint: '253, 164, 175' },
  { id: 'hw-tx', name: 'Transfusion & emergencies', icon: '🚨', tint: '220, 38, 38' },
  { id: 'hw-onc', name: 'Tumour markers & paraneoplastic', icon: '🎗️', tint: '167, 139, 250' },
];

const soon = (id, name, icon) => ({ id, name, icon, soon: true, items: [], chapters: [] });

export const HY_WORDS_SYSTEMS = [
  { id: 'heme', name: 'Heme & Onc', icon: '🩸', items: [...HEME_1, ...HEME_2], chapters: HEME_CHAPTERS },
  soon('cardio', 'Cardiology', '🫀'),
  soon('pulm', 'Pulmonology', '🫁'),
  soon('gi', 'Gastroenterology', '🍽️'),
  soon('renal', 'Renal', '🫘'),
  soon('neuro', 'Neurology', '🧠'),
  soon('micro', 'Microbiology', '🦠'),
];

/** Ready-to-play items of one system, in MwRapid's item shape. */
export function hyWordsItems(systemId) {
  const sys = HY_WORDS_SYSTEMS.find(s => s.id === systemId);
  if (!sys || sys.soon) return [];
  return sys.items.map(r => ({
    id: `hyw_${r.id}`,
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
    x: '',
    hy: [],
  }));
}
