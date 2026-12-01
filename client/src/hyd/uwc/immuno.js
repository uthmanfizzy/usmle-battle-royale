/**
 * UW Concise · Immunology.
 *
 * A shorter version of each MW Original immunology question (its IM id is
 * `src`), same rules as nephrology and pulmonology: facts as the original
 * gives them, filler cut, lab values in `labs` (not the stem), a why-not note
 * for every MW Original choice in `ow` (by letter), a plain explanation `x`,
 * and four recall-style `hy` points ('Prompt: answer.'). Case format: see
 * ./nephro.js.
 *
 * Run tools/uwc-check.mjs after editing.
 */
import basics from './immunoBasics.js';
import defic from './immunoDefic.js';
import autoRx from './immunoAutoRx.js';

export const UWC_IMMUNO_CHAPTERS = [
  { id: 'uwc-im-cells', name: 'Lymphocytes & antibodies', icon: '🧫', blurb: 'Thymus, MHC, germinal centres, Ig', tint: '134, 239, 172' },
  { id: 'uwc-im-innate', name: 'Innate immunity & complement', icon: '🛡️', blurb: 'TLRs, cytokines, NK, complement', tint: '125, 211, 252' },
  { id: 'uwc-im-defic', name: 'Immunodeficiency', icon: '🕳️', blurb: 'SCID, CGD, Bruton, hyper-IgM', tint: '251, 191, 36' },
  { id: 'uwc-im-hyper', name: 'Hypersensitivity & allergy', icon: '🐝', blurb: 'Anaphylaxis, DTH, serum sickness', tint: '248, 113, 113' },
  { id: 'uwc-im-auto', name: 'Autoimmunity & transplant', icon: '🔥', blurb: 'Lupus, vasculitis, tolerance, rejection', tint: '244, 114, 182' },
  { id: 'uwc-im-rx', name: 'Immunosuppressants & vaccines', icon: '💉', blurb: 'Steroids, biologics, vaccines', tint: '196, 181, 253' },
];

export const UWC_IMMUNO_CASES = [...basics, ...defic, ...autoRx];
// `name` is what the results list shows; the answer is the most useful label.
const nameFor = (c) => (c.cols ? c.cols.map((h, i) => `${h} ${c.a.split(' | ')[i]}`).join(' · ') : c.a);
export const UWC_IMMUNO_BY_ID = Object.fromEntries(UWC_IMMUNO_CASES.map(c => [c.id, { ...c, name: nameFor(c) }]));
