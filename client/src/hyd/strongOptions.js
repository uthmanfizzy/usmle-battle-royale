/**
 * HY Fun Qbank: stronger answer choices for the cases whose look-alikes were
 * weak differentials. Each entry swaps out the listed look-alikes for closer
 * ones (any HY Fun case id, from any system) with their own "why not" note.
 * Only the Qbank reads this; the Clinic keeps each case's own look-alikes.
 * tools/hyf-options-check.mjs checks every entry.
 *
 *   caseId: { drop: [lookalikeId, ...], add: { otherId: 'why it is not this' } }
 */
export const STRONG_OPTIONS = {
  // ── Biochemistry ──────────────────────────────────────────────────────
  ada_scid: {
    drop: ['marasmus', 'cystic_fibrosis'],
    add: {
      im_scid: 'X-linked SCID (common γ-chain) also wipes out T cells, but it affects boys and leaves B cells present (though useless); a girl with no T or B cells points to autosomal recessive ADA deficiency.',
      im_bruton: 'Bruton agammaglobulinemia lacks B cells only: T cells and the thymus are normal, so there is no thrush, Pneumocystis or chronic viral diarrhoea.',
    },
  },
  xeroderma: {
    drop: ['pku'],
    add: { im_at: 'Ataxia-telangiectasia is another DNA repair defect, but it brings a wobbly gait, spider-like eye vessels and IgA deficiency, not blistering and skin cancers after minutes of sun.' },
  },
  sma: {
    drop: ['zellweger'],
    add: { mb_botulism: 'Infant botulism also makes a floppy baby, but it starts suddenly with constipation, a weak cry and sluggish pupils, often after honey; tongue fasciculations point to SMA.' },
  },
  kartagener: {
    drop: ['ada_scid', 'digeorge'],
    add: {
      im_cvid: 'CVID also gives recurrent sinus and lung infections with bronchiectasis, but immunoglobulins are low and the cilia, sperm and organ position are normal.',
      im_bruton: 'Bruton agammaglobulinemia gives recurrent sinopulmonary infections from 6 months with absent B cells; it does not cause infertility or a right-sided heart.',
    },
  },
  alport: {
    drop: ['oi'],
    add: { rn_iga: 'IgA nephropathy also gives haematuria in young people, typically a few days after a sore throat, but hearing and eyes are normal and it does not run in the family.' },
  },
  digeorge: {
    drop: ['patau'],
    add: { im_scid: 'SCID also shows no thymic shadow with severe infections, but calcium, the palate, the face and the heart are all normal.' },
  },
  huntington: {
    drop: ['b12_def'],
    add: { gi_wilson: 'Wilson disease also mixes a movement disorder with psychiatric change, but in younger people, with Kayser-Fleischer rings, liver disease and low caeruloplasmin, and no affected parent.' },
  },
  myotonic: {
    drop: ['huntington'],
    add: { pa_lems: 'Lambert-Eaton also weakens muscles, but strength improves with repeated effort, there is no grip myotonia, cataracts or balding, and it comes with small cell lung cancer.' },
  },
  g6pd_def: {
    drop: ['alkaptonuria'],
    add: { hm_spherocytosis: 'Hereditary spherocytosis also causes haemolysis and jaundice, but it is lifelong, with spherocytes, a big spleen and a positive osmotic fragility test, not bite cells after an oxidant trigger.' },
  },
  pk_def: {
    drop: ['classic_galactosemia'],
    add: { hm_spherocytosis: 'Hereditary spherocytosis also gives lifelong haemolysis and a big spleen, but the smear shows spherocytes, not burr cells, and it is usually autosomal dominant.' },
  },
  lactase_def: {
    drop: ['cystic_fibrosis', 'classic_galactosemia'],
    add: {
      gi_celiac: 'Celiac disease is triggered by gluten, not milk, and brings weight loss, iron deficiency and anti-tTG antibodies; milk and ice cream, but not hard cheese, point to lactose.',
      mb_giardia: 'Giardiasis also causes bloating and foul, greasy diarrhoea, but after drinking stream or well water, and the symptoms do not follow milk.',
    },
  },
  cystinuria: {
    drop: ['alport'],
    add: { rn_uric_acid: 'Uric acid stones are also faint on X-ray, but form in acidic urine with gout or high cell turnover, and the crystals are rhomboid, not hexagonal.' },
  },
  marasmus: {
    drop: ['ada_scid'],
    add: { gi_celiac: 'Celiac disease also causes failure to thrive in a toddler, but in a child who is eating, after gluten starts, with diarrhoea, a bloated belly and anti-tTG antibodies.' },
  },

  // ── Heme & Onc, Reproductive ──────────────────────────────────────────
  hm_tls: {
    drop: ['hm_myeloma', 'hm_dic'],
    add: {
      rn_rhabdo: 'Rhabdomyolysis also raises potassium and phosphate and injures the kidney, but after muscle injury, with dark urine and a very high CK; uric acid is not the problem.',
      rn_ckd: 'Chronic kidney disease also gives high potassium and phosphate with low calcium, but over months to years, not two days after starting chemotherapy.',
    },
  },
  rp_fas: {
    drop: ['rp_turner', 'rp_klinefelter', 'rp_xyy'],
    add: {
      down: 'Down syndrome also gives a flat face and learning difficulty, but with upslanting eyes, a single palmar crease and an AV septal defect, not a smooth philtrum and thin upper lip.',
      williams: 'Williams syndrome has an "elfin" face and learning problems too, but with a very friendly personality, high calcium and supravalvular aortic stenosis.',
      digeorge: '22q11 deletion gives an unusual face, learning problems and hyperactivity too, but with a cleft palate, a heart defect and low calcium.',
    },
  },

  // ── Microbiology, GI ──────────────────────────────────────────────────
  mb_s_sapro: {
    drop: ['mb_gonorrhea'],
    add: { rn_pyelo: 'Pyelonephritis adds fever, flank pain and white cell casts; burning and frequency alone are a bladder infection.' },
  },
  mb_gbs: {
    drop: ['mb_scarlet'],
    add: { mb_meningococcemia: 'Meningococcal disease also causes fever and rapid collapse, but in older infants and young people, with a purpuric rash and gram-negative diplococci.' },
  },
  mb_schisto: {
    drop: ['mb_proteus'],
    add: { rn_urothelial: 'Urothelial carcinoma also causes painless haematuria, but in older smokers, without fresh-water exposure, eosinophilia or eggs with a terminal spine.' },
  },
  gi_vipoma: {
    drop: ['gi_ibs', 'gi_lactose'],
    add: {
      en_zes: 'Zollinger-Ellison also causes diarrhoea from a pancreatic tumour, but with recurrent peptic ulcers and high stomach acid, not low potassium and no acid.',
      en_carcinoid: 'Carcinoid syndrome also gives watery diarrhoea, but with flushing, wheeze and right-sided valve disease, and high urine 5-HIAA.',
    },
  },

  // ── HY Pathology ──────────────────────────────────────────────────────
  pr_prostate_ca: {
    drop: ['pr_testis_lymphoma'],
    add: { ph_myeloma: 'Myeloma also causes back pain from bone lesions in older people, but they are punched-out lytic lesions with normal alkaline phosphatase, not dense bone-forming ones with a high PSA.' },
  },
};

/** The look-alikes the Qbank offers for a case: its own, with any swaps. */
export function strongLookalikes(c) {
  const o = STRONG_OPTIONS[c.id];
  if (!o || !c.lookalikes) return c.lookalikes;
  const out = { ...c.lookalikes };
  for (const id of o.drop) delete out[id];
  return { ...out, ...o.add };
}
