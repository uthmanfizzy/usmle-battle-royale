// Reviewed Step 1 references. Each group describes one teaching point.
// Form IDs are essential because the same block/item IDs recur on every form.
const groups = {
  'T-cell immunity': {
    'Donor T cells in graft-versus-host disease': '3/b3-q16 4/b4-q15 16/b4-q18 25/b1-q02 26/b4-q43 free120-old/b1-q40',
    'Recipient T cells in allograft rejection': '4/b1-q16 13/b1-q16 19/b1-q32 25/b2-q44 27/b2-q15',
    'Cyclosporine, calcineurin and IL-2 transcription': '2/b4-q30 5/b3-q08 17/b3-q34 20/b4-q05 21/b2-q35 30/b4-q46',
    'IL-2 and T-cell proliferation in tumor immunity': '7/b3-q17 13/b3-q04',
    'T-cell suppression by glucocorticoids in Crohn disease': '17/b4-q16 25/b3-q27',
    'Superantigen cross-linking of MHC II and the T-cell receptor': '5/b2-q23 15/b1-q26 29/b3-q28 32/b1-q08',
    'Delayed hypersensitivity in allergic contact dermatitis': '5/b1-q13 17/b2-q27 22/b4-q01 free120-old/b1-q10',
    'MHC I presentation to CD8 T cells': '4/b2-q15 7/b2-q03 25/b2-q33 27/b3-q38 30/b1-q15',
    'Proteasome inhibition and CD8 antigen presentation': '23/b1-q18 30/b1-q21',
    'Cytotoxic injury to virus-infected hepatocytes': '11/b4-q16 free120-old/b1-q36',
    'Reactive T cells in infectious mononucleosis': '13/b4-q01 20/b2-q42 24/b4-q50 26/b2-q43 30/b4-q37',
    'CD40 ligand and antibody class switching': '19/b3-q41 31/b4-q45 32/b1-q30',
    'T-cell deficiency and post-transplant pneumonia': '12/b1-q36 29/b3-q21',
    'Thymocyte maturation and T-cell leukemia markers': '15/b2-q25 28/b3-q26',
    'Cutaneous T-cell lymphoma and malignant cell lineage': '26/b4-q50 33/b2-q04',
    'Peripheral tolerance and autoimmunity': '23/b2-q41 32/b2-q33',
  },
  'Parathyroid hormone and calcium': {
    'Secondary hyperparathyroidism in chronic kidney disease': '11/b3-q44 12/b3-q49 29/b1-q32 30/b2-q10',
    'Parathyroid adenoma and primary hyperparathyroidism': '25/b1-q50 26/b2-q20 27/b4-q15',
    'Recognizing hypoparathyroidism': '27/b1-q20 28/b3-q48',
  },
  'Acid–base disorders': {
    'Diuretic use and contraction alkalosis': '15/b2-q04 22/b1-q06 29/b4-q22 30/b4-q15',
    'Proximal bicarbonate loss in Fanconi syndrome': '23/b2-q06 26/b3-q38',
    'Methanol metabolism and toxic acid production': '15/b3-q24 20/b3-q42 26/b4-q37',
    'Acid–base changes in neonatal respiratory distress': '19/b4-q24 22/b2-q31',
    'Renal ammonium excretion in acidosis': '3/b2-q40 12/b1-q27',
  },
  'Neutrophils and chemotaxis': {
    'C5a-mediated neutrophil recruitment': '4/b4-q06 free120-old/b2-q64',
    'Firm adhesion to endothelium': '2/b3-q30 26/b1-q50',
    'Integrin defects in leukocyte adhesion deficiency': '26/b3-q07 27/b2-q35 28/b2-q18',
    'Defective respiratory burst in chronic granulomatous disease': '25/b4-q02 28/b3-q11',
    'Recognizing congenital neutropenia': '15/b2-q41 30/b2-q46',
  },
  'Androgen signaling': {
    'Androgen receptor defects in 46,XY patients': '21/b3-q50 28/b2-q26 30/b1-q22 free120-old/b1-q32',
    'Dihydrotestosterone and external genital development': '21/b4-q24 27/b1-q01',
    'Androgen secretion by Sertoli–Leydig tumors': '24/b1-q21 27/b2-q31 free120-old/b1-q14',
  },
  'HIV infection and treatment': {
    'Reverse transcriptase mutations and drug resistance': '5/b3-q11 22/b1-q23 28/b2-q01',
    'HIV entry and CCR5': '4/b2-q14 21/b4-q38 30/b2-q29',
    'Enfuvirtide and viral fusion': '16/b4-q16 21/b4-q42 31/b1-q17',
    'Cryptosporidiosis in advanced HIV': '7/b2-q02 25/b3-q07 27/b1-q07',
  },
};

// The focus regex can pick up a lab row, a background diagnosis or a
// passing mention in an explanation. These ask about a different mechanism.
const incidental = {
  'T-cell immunity': [
    '16/b1-q16', '17/b2-q23', '17/b2-q33', '25/b4-q34', '27/b4-q35',
    '28/b3-q46', '29/b3-q14', '29/b4-q36', '30/b2-q29', '30/b3-q28',
    '30/b4-q33', '32/b2-q45',
  ],
  'Neutrophils and chemotaxis': ['17/b2-q33', '30/b4-q33', '31/b4-q45'],
};

export function reviewedTopics() {
  const parents = new Map();
  const subtopics = [];
  for (const [parent, topics] of Object.entries(groups)) {
    for (const [name, list] of Object.entries(topics)) {
      const refs = {};
      const keys = list.split(' ');
      for (const key of keys) {
        const [form, id] = key.split('/');
        (refs[form] ||= []).push(id);
        if (!parents.has(key)) parents.set(key, new Set());
        parents.get(key).add(parent);
      }
      if (Object.keys(refs).length < 2 || new Set(keys).size !== keys.length) throw Error(name);
      subtopics.push({ parent, name, refs, count: keys.length });
    }
  }
  function classify(key, matches) {
    return [...new Set([...matches.filter(name => !incidental[name]?.includes(key)), ...(parents.get(key) || [])])];
  }
  return { subtopics, classify };
}
