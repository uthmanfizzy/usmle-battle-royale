'use strict';

/**
 * Inner Circle — the Step 2 CK campaign in Story Mode. Its Qbank is a bank
 * of original vignettes per system, written from the Inner Circle Step 2 CK
 * notes; every row names its topic so a student can study any mix of topics
 * (or all of them). The banks are CODE, so a change ships with a commit; run
 * `node server/innercircle/check.js` after editing.
 *
 * Row shape (see endo/*.js): [topic, notesPage, stem, [correct, wrong x4], explanation, takeHome, extras?]
 * extras (optional): { img, alt, exp } — picture names (no extension) in
 * client/public/inner-circle/<system>/<name>.webp. `img` shows under the stem
 * (an image question; it must not give the answer away), `exp` under the
 * explanation.
 * The explanation is plain full sentences; ==phrase== marks the line to remember.
 *
 * Why-wrong notes can be inline in extras.why or in <system>/why.js:
 *   { '<question id>': { '<wrong option text>': 'why it is not the answer', ... } }
 * Keyed by option text because options are shuffled per block; check.js
 * fails a key that no longer matches a wrong option. "Keep trying" mode
 * shows the note under each wrong pick.
 */

const crypto = require('crypto');

// Systems, each split into the notes' own sections (in book order).
const SYSTEMS = [
  {
    id: 'endo', name: 'Endocrinology', icon: '🦋', pages: [276, 319],
    sections: [
      ['Pituitary', './endo/pituitary'],
      ['Thyroid', './endo/thyroid'],
      ['Parathyroid', './endo/parathyroid'],
      ['Adrenal', './endo/adrenal'],
      ['Pancreas & Diabetes', './endo/pancreas'],
      ['Endocrine Tumors', './endo/tumors'],
      ['Endocrine Drugs', './endo/drugs'],
      ['Miscellaneous', './endo/misc'],
      ['Pediatric Endocrine', './endo/peds'],
    ],
  },
  {
    id: 'renal', name: 'Nephrology', icon: '💧', pages: [7, 62],
    sections: [
      ['Acid-Base', './renal/acidbase'],
      ['Electrolytes', './renal/electrolytes'],
      ['Cysts & Renovascular', './renal/vascular'],
      ['AKI, Dialysis & CKD', './renal/aki'],
      ['Stones & Urinary Infection', './renal/stones'],
      ['Glomerular & Interstitial', './renal/glomerular'],
      ['Urinary Incontinence', './renal/bladder'],
      ['Hematuria, Cancer & Drugs', './renal/hematuria'],
      ['Pediatric Renal', './renal/peds'],
      ['GU Trauma & Surgery', './renal/trauma'],
    ],
  },
  {
    id: 'pulm', name: 'Pulmonology', icon: '🫁', pages: [63, 161],
    sections: [
      ['Physiology & Toxic Gases', './pulm/physiology'],
      ['Head, Neck & Nose', './pulm/ent'],
      ['Obstructive Disease', './pulm/obstructive'],
      ['Restrictive & Pulmonary Vascular', './pulm/restrictive'],
      ['Pneumonia & Pleura', './pulm/pneumonia'],
      ['Embolism & ARDS', './pulm/embolism'],
      ['Lung & Head-Neck Cancer', './pulm/cancer'],
      ['Pediatric Pulmonology', './pulm/peds'],
      ['Chest Surgery & Trauma', './pulm/surgery'],
    ],
  },
  {
    id: 'cardio', name: 'Cardiology', icon: '🫀', pages: [163, 275],
    sections: [
      ['Hypertension & Lipids', './cardio/htn'],
      ['Endocarditis & Rheumatic Fever', './cardio/endocarditis'],
      ['Aorta & Carotids', './cardio/aorta'],
      ['Coronary Disease', './cardio/coronary'],
      ['Murmurs & Valves', './cardio/valves'],
      ['Arrhythmias & Arrest', './cardio/arrhythmia'],
      ['Heart Failure & Pericardium', './cardio/heartfailure'],
      ['Vascular, Shock & Drugs', './cardio/vascular'],
      ['Pediatric, Surgery & Trauma', './cardio/peds_surgery'],
    ],
  },
  {
    id: 'ob', name: 'Obstetrics', icon: '🤰', pages: [391, 460],
    sections: [
      ['Physiology & Prenatal Care', './ob/physiology'],
      ['Rh, ABO & Hydrops', './ob/rh'],
      ['Amniotic Fluid & Dating', './ob/fluid'],
      ['Fetal Surveillance & Heart Rate', './ob/surveillance'],
      ['Prenatal Screening', './ob/screening'],
      ['Infections in Pregnancy', './ob/infections'],
      ['Growth Restriction, Twins & Demise', './ob/growth'],
      ['Hypertension & Preeclampsia', './ob/hypertension'],
      ['Diabetes & Medical Disease', './ob/diabetes'],
      ['Preterm Labor', './ob/preterm'],
      ['Labor & Delivery', './ob/labor'],
      ['Bleeding, PROM & Infection', './ob/bleeding'],
      ['Early Pregnancy Loss & Vomiting', './ob/early'],
      ['Postpartum', './ob/postpartum'],
    ],
  },
  {
    id: 'gyn', name: 'Gynecology', icon: '🌸', pages: [320, 390],
    sections: [
      ['Puberty, Menstruation & Menopause', './gyn/menstrual'],
      ['Infertility & Amenorrhea', './gyn/amenorrhea'],
      ['Hyperandrogenism & PCOS', './gyn/androgen'],
      ['Pelvic Pain & PID', './gyn/pelvic'],
      ['Breast', './gyn/breast'],
      ['Uterus', './gyn/uterus'],
      ['Cervix', './gyn/cervix'],
      ['Ovary', './gyn/ovary'],
      ['Vulva & Vagina', './gyn/vulva'],
      ['Disorders of Sex Development', './gyn/dsd'],
      ['Male Reproductive', './gyn/male'],
      ['Pediatric Reproductive', './gyn/peds'],
      ['Contraception & Drugs', './gyn/drugs'],
    ],
  },
  {
    id: 'neuro', name: 'Neurology', icon: '🧠', pages: [788, 933],
    sections: [
      ['Headache & Intracranial Pressure', './neuro/headache'],
      ['Seizures & Consciousness', './neuro/seizures'],
      ['Movement & Gait', './neuro/movement'],
      ['Stroke & Hemorrhage', './neuro/stroke'],
      ['Spinal Cord & Motor Neuron', './neuro/spine'],
      ['Demyelinating & Neuropathy', './neuro/demyelinating'],
      ['Dementia & Neurodegeneration', './neuro/dementia'],
      ['Tumors & Neurocutaneous', './neuro/tumors'],
      ['CNS Infection', './neuro/infection'],
      ['Trauma & Neurocritical Care', './neuro/trauma'],
      ['Neuro Drugs & Anesthesia', './neuro/anesthesia'],
      ['Pediatric Neurology', './neuro/pediatric'],
      ['Eye', './neuro/eye'],
      ['Ear', './neuro/ear'],
    ],
  },
  {
    id: 'psych', name: 'Psychiatry', icon: '💭', pages: [934, 998],
    sections: [
      ['Defenses, Delirium & Amnesia', './psych/delirium'],
      ['Childhood Disorders', './psych/child'],
      ['Sleep Disorders', './psych/sleep'],
      ['Mood Disorders', './psych/mood'],
      ['Psychotic Disorders', './psych/psychosis'],
      ['Suicide & Homicide', './psych/suicide'],
      ['Anxiety, OCD & Trauma', './psych/anxiety'],
      ['Dissociative & Personality', './psych/personality'],
      ['Eating & Somatic Disorders', './psych/somatic'],
      ['Bereavement, Catatonia & Pyromania', './psych/misc'],
      ['Antipsychotics', './psych/antipsychotics'],
      ['Antidepressants, Mood Stabilizers & ECT', './psych/antidepressants'],
      ['Substance Use', './psych/substance'],
      ['Poisoning & Toxicity', './psych/toxicity'],
    ],
  },
  {
    id: 'msk', name: 'Rheumatology & MSK', icon: '🦴', pages: [622, 722],
    sections: [
      ['Arthritis & Spondyloarthritis', './msk/arthritis'],
      ['Gout', './msk/gout'],
      ['Lupus & Connective Tissue', './msk/connective'],
      ['Jaw & Upper Limb', './msk/upperlimb'],
      ['Hip, Knee, Ankle & Foot', './msk/lowerlimb'],
      ['Spine & Back Pain', './msk/spine'],
      ['Bone Disease & Osteomyelitis', './msk/bone'],
      ['Fractures & Bursitis', './msk/fracture'],
      ['Vasculitis', './msk/vasculitis'],
      ['Myopathy, Myasthenia & Raynaud', './msk/muscle'],
      ['Bone Drugs & Tumors', './msk/drugs_tumors'],
      ['Miscellaneous', './msk/misc'],
      ['Pediatric MSK', './msk/peds'],
    ],
  },
  {
    id: 'gi', name: 'Gastroenterology', icon: '🍽️', pages: [467, 581],
    sections: [
      ['Salivary Glands & Esophagus', './gi/esophagus'],
      ['Stomach & Dyspepsia', './gi/stomach'],
      ['Diarrhea & Constipation', './gi/diarrhea'],
      ['Liver', './gi/liver'],
      ['Gallbladder & Bile Ducts', './gi/biliary'],
      ['Pancreas & Spleen', './gi/pancreas'],
      ['Small Bowel, IBS & IBD', './gi/smallbowel'],
      ['Colon & Lower GI Bleeding', './gi/colon'],
      ['Anorectal, Peritoneum & Hernia', './gi/anorectal'],
      ['GI Tumors & Miscellaneous', './gi/tumors'],
      ['Pediatric GI', './gi/peds'],
      ['Surgery, Trauma & GI Bleeding', './gi/surgery'],
    ],
  },
  {
    id: 'heme', name: 'Hematology & Oncology', icon: '🩸', pages: [582, 621],
    sections: [
      ['Microcytic & Macrocytic Anemia', './heme/anemia'],
      ['Hemolytic Anemia, PNH & Porphyria', './heme/hemolysis'],
      ['Sickle Cell Disease', './heme/sickle'],
      ['Leukemia, Lymphoma & Myeloma', './heme/leukemia'],
      ['Platelets & Bleeding Disorders', './heme/bleeding'],
      ['Anticoagulants, Reversal & EPO', './heme/anticoag'],
      ['Oncology, Cancer Pain & Tumor Lysis', './heme/oncology'],
      ['Blood Transfusion', './heme/transfusion'],
      ['Pediatric Hematology', './heme/peds'],
    ],
  },
  require('./derm/system')('rapid'),
  require('./micro/system')('rapid'),
];

const picture = (sys, name) => (name ? `/inner-circle/${sys}/${name}.webp` : null);

const ID_RE = /^ic_[a-z0-9]+-[0-9a-f]{10}$/;

function loadWhy(id) {
  try { return require(`./${id}/why`); } catch (e) { if (e.code === 'MODULE_NOT_FOUND') return {}; throw e; }
}

function build(sys) {
  const out = [];
  const why = loadWhy(sys.id);
  for (const [section, file] of sys.sections) {
    const rows = require(file);
    for (const [topic, page, stem, options, explanation, takeHome, extras = {}] of rows.rapid ?? rows) {
      // Stable id from the stem, so a question keeps its ratings when rows move.
      const id = `ic_${sys.id}-${crypto.createHash('sha1').update(stem).digest('hex').slice(0, 10)}`;
      out.push({
        id, why: why[id] || extras.why || {},
        system: sys.id, section, topic, page, stem, answer: options[0], options, explanation, takeHome,
        image: picture(sys.id, extras.img), imageAlt: extras.alt || null,
        explanationImage: picture(sys.id, extras.exp),
      });
    }
  }
  return out;
}

const BANKS = Object.fromEntries(SYSTEMS.map(s => [s.id, build(s)]));
const COUNTS = [10, 20, 40, 0];   // 0 = all

function shuffle(a) {
  const r = a.slice();
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}

function catalog() {
  return {
    systems: SYSTEMS.map(s => {
      const bank = BANKS[s.id];
      return {
        id: s.id, name: s.name, icon: s.icon, pages: s.pages, count: bank.length,
        images: bank.filter(q => q.image).length,
        // Every question id, so the page can count "unrated" and filter by
        // rating without a second request.
        ids: bank.map(q => q.id),
        sections: s.sections.map(([name]) => {
          const qs = bank.filter(q => q.section === name);
          const topics = [];
          for (const q of qs) {
            let t = topics.find(x => x.id === q.topic);
            if (!t) topics.push(t = { id: q.topic, count: 0, ids: [] });
            t.count += 1; t.ids.push(q.id);
          }
          return { id: name, count: qs.length, topics };
        }),
      };
    }),
    counts: COUNTS,
  };
}

/**
 * A block: shuffled questions with shuffled options and the correct index
 * (marked in the browser). `topics` empty = the whole system; `parts` mixes
 * several systems. `ids` narrows
 * to rated questions; with `unrated`, questions not in `rated` are kept too.
 */
function run({ system, topics, parts, count, ids, unrated, rated }) {
  // parts: [{ system, topics }] — several systems in one block, each with its
  // own topics (empty = that whole system). The old single system still works.
  const list = Array.isArray(parts) && parts.length ? parts : [{ system, topics }];
  const only = (ids && ids.length) || unrated ? new Set(ids || []) : null;
  const ratedSet = new Set(rated || []);
  const pool = [];
  const done = new Set();
  for (const part of list) {
    if (!BANKS[part.system] || done.has(part.system)) continue;
    done.add(part.system);
    const want = new Set((part.topics || []).map(String));
    for (const q of BANKS[part.system]) {
      if ((!want.size || want.has(q.topic))
        && (!only || only.has(q.id) || (unrated && !ratedSet.has(q.id)))) pool.push(q);
    }
  }
  const n = COUNTS.includes(Number(count)) ? Number(count) : 20;
  const picked = shuffle(pool);
  return (n ? picked.slice(0, n) : picked).map(q => {
    const options = shuffle(q.options);
    return {
      id: q.id, section: q.section, topic: q.topic, page: q.page, stem: q.stem,
      options, correct: options.indexOf(q.answer), explanation: q.explanation, takeHome: q.takeHome,
      image: q.image, imageAlt: q.imageAlt, explanationImage: q.explanationImage,
      // Aligned with the shuffled options; null for the answer or no note yet.
      why: options.map(o => (o === q.answer ? null : q.why[o] || null)),
    };
  });
}

function mount(app, { rateLimit }) {
  // ?track=clinical serves the Clinical Application bank (./clinical.js),
  // ?track=challenge the Challenge bank (./challenge.js); anything else is
  // Rapid Recall, the original bank.
  const VIGNETTE = { clinical: require('./clinical'), challenge: require('./challenge') };
  const vignetteOf = (req) => VIGNETTE[req.query.track] || VIGNETTE[req.body?.track] || null;
  app.get('/api/inner-circle/catalog', rateLimit(60, 60000), (req, res) => {
    const t = vignetteOf(req);
    res.json(t ? t.catalog() : catalog());
  });
  const idList = (v, re = ID_RE) => (Array.isArray(v) ? v : []).map(String).filter(x => re.test(x)).slice(0, 5000);
  const partList = (v) => (Array.isArray(v) ? v : []).slice(0, 30)
    .filter(x => x && typeof x.system === 'string')
    .map(x => ({ system: x.system, topics: (Array.isArray(x.topics) ? x.topics : []).map(String).slice(0, 500) }));
  app.post('/api/inner-circle/again', rateLimit(60, 60000), (req, res) => {
    const b = req.body || {};
    const id = String(b.id || '');
    const t = Object.values(VIGNETTE).find(x => x.ID_RE.test(id));
    const q = t ? t.again(id, idList(b.exclude, t.ID_RE)) : null;
    res.json({ question: q });
  });
  app.post('/api/inner-circle/run', rateLimit(30, 60000), (req, res) => {
    const b = req.body || {};
    const t = vignetteOf(req);
    if (t) {
      return res.json({ questions: t.run({
        parts: partList(b.parts), count: b.count, ids: idList(b.ids, t.ID_RE),
        unrated: b.unrated === true, rated: idList(b.rated, t.ID_RE),
      }) });
    }
    res.json({ questions: run({
      system: String(b.system || 'endo'),
      topics: (Array.isArray(b.topics) ? b.topics : []).map(String).slice(0, 500),
      parts: (Array.isArray(b.parts) ? b.parts : []).slice(0, 30)
        .filter(x => x && typeof x.system === 'string')
        .map(x => ({ system: x.system, topics: (Array.isArray(x.topics) ? x.topics : []).map(String).slice(0, 500) })),
      count: b.count,
      ids: idList(b.ids),
      unrated: b.unrated === true,
      rated: idList(b.rated),
    }) });
  });
}

module.exports = { SYSTEMS, BANKS, catalog, run, mount };
