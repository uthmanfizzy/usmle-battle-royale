/**
 * HY Pathology · Immunology: the mechanism behind each immune disorder
 * (the missing gene or cell, the antibody and its target, the
 * hypersensitivity type, or how rejection happens). HY Diseases ·
 * Immunology asks for the disease. Ids start pi_; ward ids start pi- so
 * they never clash with other subjects.
 */
import responses from './piResponses';
import defects from './piDefects';

export const PI_CHAPTERS = [
  { id: 'pi-organs', name: 'Nodes, spleen & thymus', icon: '🫘', blurb: 'Asplenia, thymoma, drainage, paracortex', tint: '125, 211, 252' },
  { id: 'pi-tolerance', name: 'Tolerance & MHC', icon: '🧭', blurb: 'AIRE, FOXP3, Fas, TAP, HLA', tint: '167, 139, 250' },
  { id: 'pi-complement', name: 'Complement', icon: '🧩', blurb: 'Early, terminal, properdin, C1 inhibitor', tint: '96, 165, 250' },
  { id: 'pi-type12', name: 'Hypersensitivity I & II', icon: '⚡', blurb: 'IgE, receptor antibodies, blisters', tint: '251, 191, 36' },
  { id: 'pi-type34', name: 'Hypersensitivity III & IV', icon: '🔥', blurb: 'Immune complexes and T cells', tint: '251, 146, 60' },
  { id: 'pi-transfusion', name: 'Transfusion reactions', icon: '🩸', blurb: 'Haemolytic, febrile, allergic, lungs', tint: '248, 113, 113' },
  { id: 'pi-autoab', name: 'Autoantibodies', icon: '🎯', blurb: 'APS, lupus, CCP, ANCA, PLA2R', tint: '244, 114, 182' },
  { id: 'pi-lymph', name: 'B-cell & T-cell defects', icon: '🧬', blurb: 'Bruton, IgA, CVID, DiGeorge, Job', tint: '74, 222, 128' },
  { id: 'pi-combined', name: 'Combined defects', icon: '🧱', blurb: 'SCID, ADA, A-T, hyper-IgM, WAS', tint: '45, 212, 191' },
  { id: 'pi-phagocyte', name: 'Phagocyte defects', icon: '🦠', blurb: 'LAD, Chédiak-Higashi, CGD, MPO', tint: '232, 121, 249' },
  { id: 'pi-transplant', name: 'Transplant rejection', icon: '🫀', blurb: 'Hyperacute to chronic, GVHD', tint: '253, 164, 175' },
  { id: 'pi-cytokine', name: 'Cytokines & vaccines', icon: '💉', blurb: 'TNF, septic shock, conjugates, live vaccines', tint: '253, 224, 71' },
];

export const PI_CASES = [...responses, ...defects];
export const PI_BY_ID = Object.fromEntries(PI_CASES.map(c => [c.id, c]));
