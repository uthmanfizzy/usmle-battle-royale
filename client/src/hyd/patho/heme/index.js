/**
 * HY Pathology · Haematology & Oncology: the mechanism behind each blood
 * disorder (the broken gene, enzyme, receptor or antibody, the
 * translocation, or the cell of origin). HY Diseases · Heme & Onc asks
 * for the disease. Ids start ph_; ward ids start ph- so they never clash
 * with other subjects.
 */
import red from './phRed';
import clot from './phClot';
import neoplasm from './phNeoplasm';

export const PH_CHAPTERS = [
  { id: 'ph-smear', name: 'Blood cells & smear', icon: '🔍', blurb: 'Spurs, Howell-Jolly, left shift, steroids', tint: '125, 211, 252' },
  { id: 'ph-micro', name: 'Microcytic anaemias', icon: '🔻', blurb: 'Iron, thalassaemias, lead, sideroblasts', tint: '248, 113, 113' },
  { id: 'ph-macro', name: 'Macrocytic anaemias', icon: '🔺', blurb: 'B12, folate, orotic acid, Diamond-Blackfan', tint: '96, 165, 250' },
  { id: 'ph-marrow', name: 'Marrow & chronic disease', icon: '🦴', blurb: 'Hepcidin, aplasia, Fanconi, parvovirus', tint: '251, 191, 36' },
  { id: 'ph-intrinsic', name: 'Haemolysis: inside the cell', icon: '🔴', blurb: 'Membrane, enzymes, HbS and HbC', tint: '244, 114, 182' },
  { id: 'ph-extrinsic', name: 'Haemolysis: outside the cell', icon: '🛡️', blurb: 'Warm, cold, valves, mother vs baby', tint: '232, 121, 249' },
  { id: 'ph-porph', name: 'Porphyrias & iron', icon: '🧲', blurb: 'AIP, PCT, iron overload and poisoning', tint: '167, 139, 250' },
  { id: 'ph-coag', name: 'Clotting factors', icon: '🧵', blurb: 'Haemophilias, vitamin K, vWF, DIC', tint: '251, 146, 60' },
  { id: 'ph-platelet', name: 'Platelets & microangiopathy', icon: '🩹', blurb: 'GpIb, GpIIb/IIIa, ITP, TTP, HUS, HIT', tint: '253, 186, 116' },
  { id: 'ph-thrombo', name: 'Thrombophilia & transfusion', icon: '🩸', blurb: 'Leiden, protein C, TRALI, TACO', tint: '220, 38, 38' },
  { id: 'ph-lymphoma', name: 'Lymphomas', icon: '🫘', blurb: 'Reed-Sternberg and the translocations', tint: '74, 222, 128' },
  { id: 'ph-plasma', name: 'Plasma cells', icon: '🧪', blurb: 'Myeloma, light chains, IgM, MGUS', tint: '45, 212, 191' },
  { id: 'ph-leuk', name: 'Leukaemias', icon: '🧫', blurb: 'ALL, CLL, hairy cell, AML, APL, CML', tint: '253, 224, 71' },
  { id: 'ph-mpn', name: 'Myeloproliferative & polycythaemia', icon: '📈', blurb: 'JAK2, CALR, fibrosis, EPO', tint: '253, 164, 175' },
  { id: 'ph-other', name: 'MDS, histiocytes & emergencies', icon: '🚨', blurb: 'MDS, mast cells, LCH, tumour lysis', tint: '148, 163, 184' },
];

export const PH_CASES = [...red, ...clot, ...neoplasm];
export const PH_BY_ID = Object.fromEntries(PH_CASES.map(c => [c.id, c]));
