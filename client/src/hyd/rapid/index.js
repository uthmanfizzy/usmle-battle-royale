/**
 * Medworld Rapid: rapid-fire, one-concept versions of the MW Concise cases.
 *
 * Each system file lists short items keyed to their Concise case (`from`).
 * rapidItems(system) merges them with the Concise case so the rapid file only
 * holds what is new (the one-line stem, a shorter answer, the distractors,
 * a takeaway) and the rest (chapter, why-not notes, the longer explanation)
 * stays written once, in the Concise bank.
 */
import MICRO, { MICRO_MORE } from './micro.js';
import PSYCH, { PSYCH_MORE } from './psych.js';
import { UWC_PSYCH_BY_ID, UWC_PSYCH_CHAPTERS } from '../uwc/psych.js';
import NEURO, { NEURO_MORE } from './neuro.js';
import { UWC_NEURO_BY_ID, UWC_NEURO_CHAPTERS } from '../uwc/neuro.js';
import { UWC_MICRO_BY_ID, UWC_MICRO_CHAPTERS } from '../uwc/micro.js';
import IMMUNO_HY from './immunoHy.js';
import IMMUNO from './immuno.js';
import IMMUNO_NOTES_1 from './immunoNotes.js';
import IMMUNO_NOTES_2 from './immunoNotes2.js';
import { UWC_IMMUNO_BY_ID, UWC_IMMUNO_CHAPTERS } from '../uwc/immuno.js';
import REPRO from './repro.js';
import REPRO_NOTES_1 from './reproNotes.js';
import REPRO_NOTES_2 from './reproNotes2.js';
import REPRO_NOTES_3 from './reproNotes3.js';
import REPRO_HY_1 from './reproHy1.js';
import REPRO_HY_2 from './reproHy2.js';
import GASTRO_HY_1 from './gastroHy1.js';
import GASTRO_HY_2 from './gastroHy2.js';
import GASTRO_HY_3 from './gastroHy3.js';
import GASTRO_HY_4 from './gastroHy4.js';
import GASTRO_NOTES_1 from './gastroNotes1.js';
import GASTRO_NOTES_2 from './gastroNotes2.js';
import GASTRO_NOTES_3 from './gastroNotes3.js';
import GASTRO_NOTES_4 from './gastroNotes4.js';
import { UWC_REPRO_BY_ID, UWC_REPRO_CHAPTERS } from '../uwc/repro.js';
import GASTRO, { GASTRO_CHAPTERS } from './gastro.js';
import HEMONC from './hemonc.js';
import HEMONC_MORE_1 from './hemoncMore1.js';
import HEMONC_MORE_2 from './hemoncMore2.js';
import HEMONC_MORE_3 from './hemoncMore3.js';
import HEMONC_MORE_4 from './hemoncMore4.js';
import { UWC_HEMONC_BY_ID, UWC_HEMONC_CHAPTERS } from '../uwc/hemonc.js';

export const RAPID_SYSTEMS = [
  { id: 'immuno', name: 'Immunology', icon: '🛡️', items: IMMUNO, hy: IMMUNO_HY, byId: UWC_IMMUNO_BY_ID, chapters: UWC_IMMUNO_CHAPTERS, notes: { ...IMMUNO_NOTES_1, ...IMMUNO_NOTES_2 } },
  { id: 'repro', name: 'Reproductive', icon: '🌸', items: REPRO, byId: UWC_REPRO_BY_ID, chapters: UWC_REPRO_CHAPTERS, hy: { ...REPRO_HY_1, ...REPRO_HY_2 }, notes: { ...REPRO_NOTES_1, ...REPRO_NOTES_2, ...REPRO_NOTES_3 } },
  { id: 'hemonc', name: 'Hematology & Oncology', icon: '🩸', items: HEMONC, byId: UWC_HEMONC_BY_ID, chapters: UWC_HEMONC_CHAPTERS, more: { ...HEMONC_MORE_1, ...HEMONC_MORE_2, ...HEMONC_MORE_3, ...HEMONC_MORE_4 } },
  // Standalone: items carry their own chapter and takeaway (no Concise bank).
  { id: 'gastro', name: 'Gastroenterology', icon: '🍽️', items: GASTRO, standalone: true, hy: { ...GASTRO_HY_1, ...GASTRO_HY_2, ...GASTRO_HY_3, ...GASTRO_HY_4 }, notes: { ...GASTRO_NOTES_1, ...GASTRO_NOTES_2, ...GASTRO_NOTES_3, ...GASTRO_NOTES_4 }, chapters: GASTRO_CHAPTERS.map(c => ({ ...c, id: `gi-${c.id}` })) },
  { id: 'micro', name: 'Microbiology', icon: '🦠', items: MICRO, byId: UWC_MICRO_BY_ID, chapters: UWC_MICRO_CHAPTERS, more: MICRO_MORE },
  { id: 'psych', name: 'Psychiatry', icon: '💭', items: PSYCH, byId: UWC_PSYCH_BY_ID, chapters: UWC_PSYCH_CHAPTERS, more: PSYCH_MORE },
  { id: 'neuro', name: 'Neurology', icon: '🧠', items: NEURO, byId: UWC_NEURO_BY_ID, chapters: UWC_NEURO_CHAPTERS, more: NEURO_MORE },
];

/** A Concise case's own answer text, or null for a table case (cols). */
const conciseAnswer = (c) => (c && !c.cols ? c.a : null);

/**
 * Ready-to-play items for one system: { id, chapter, q, a, choices, why, when, k, x, hy }.
 * `why` says why each distractor is wrong here; `when` (where written, from the
 * system's `more` map) says in what scenario that distractor WOULD be right.
 * `hy` is the longer explanation (full-sentence high-yield points), keyed by
 * the Concise case id in the system's `hy` map; empty where not written yet.
 */
export function rapidItems(systemId) {
  const sys = RAPID_SYSTEMS.find(s => s.id === systemId);
  if (!sys) return [];
  if (sys.standalone) {
    return sys.items.map(r => ({
      id: `mwr_${r.id}`,
      from: r.id,
      system: sys.id,
      chapter: `gi-${r.ch}`,
      tag: null,
      q: r.q,
      a: r.a,
      choices: [r.a, ...r.n],
      why: Object.fromEntries(r.n.map(o => [o, sys.notes?.[r.id]?.[o]?.[0] || r.w?.[o] || null])),
      when: Object.fromEntries(r.n.map(o => [o, sys.notes?.[r.id]?.[o]?.[1] || null])),
      k: r.k,
      x: r.x || '',
      hy: sys.hy?.[r.id] || r.hy || [],
    }));
  }
  return sys.items.map((r) => {
    const c = sys.byId[r.from] || {};
    const a = r.a || conciseAnswer(c);
    const wrong = c.wrong || {};
    const n = r.n || Object.keys(wrong).slice(0, 3);
    // A why-not note for a distractor when the Concise case has one by that name.
    // `more` (Hem/Onc) and `notes` (the rest) add [why, when] per distractor; an empty why keeps the Concise note.
    const more = sys.more?.[r.from] || {};
    const note = (o) => more.n?.[o] || sys.notes?.[r.from]?.[o] || [];
    const why = Object.fromEntries(n.map(o => [o, note(o)[0] || wrong[o] || null]));
    const when = Object.fromEntries(n.map(o => [o, note(o)[1] || null]));
    return {
      id: `mwr_${String(r.from).replace(/^uwc_/, '')}`,
      from: r.from,
      system: sys.id,
      chapter: c.chapter || null,
      tag: c.tag || null,
      q: r.q,
      a,
      choices: [a, ...n],
      why,
      when,
      k: r.k || c.hy?.[0] || '',
      x: c.x || '',
      hy: sys.hy?.[r.from] || more.hy || [],
    };
  });
}
