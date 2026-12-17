'use strict';

/**
 * FA Clinical Algorithms — a Step 2 CK qbank for First Aid Journey, written
 * from the First Aid Clinical Algorithms chapters (decision trees, the cases
 * beside them, their high-yield facts). One bank per chapter; the banks are
 * code (original wording — the repo is public), so a change ships with a
 * commit. Run `node server/faalgo/check.js` after editing.
 *
 * A question is an object (see chapters/neurology/*.js):
 *   id       stable, append-only ('neu-05-03' = algorithm 26-5, question 3) —
 *            ratings are keyed on it, so never renumber
 *   sec      the algorithm it tests ('26-5'), topic/sub/concept, type, diff (E/M/H), page
 *   stem/ask the vignette and the question line
 *   options  [correct, ...4 distractors] — the server shuffles them
 *   expl     the teaching explanation (**bold** for key terms)
 *   clues    [[finding, what it means], ...]
 *   path     the reasoning pathway, step by step
 *   inv/mgmt/comp  optional: investigations, management, complications (string or list)
 *   table    optional { head: [...], rows: [[...]] } for a differential
 *   hyf      high-yield facts (list); obj = the educational objective
 *   flag     optional: why a clinician should double-check this one
 *   review   'draft' (AI-written, not yet clinician-reviewed) | 'reviewed'
 *
 * Nothing that names the diagnosis (topic, sub, concept, section title) is
 * shown before the student answers — the page only reveals it with the
 * explanation.
 */

const BOOK = 'First Aid Clinical Algorithms';

const CHAPTERS = [
  {
    id: 'neuro', prefix: 'neu', name: 'Neurology', icon: '🧠', chapterNo: 26, pages: [716, 773],
    files: ['./chapters/neurology/a', './chapters/neurology/b', './chapters/neurology/c', './chapters/neurology/d',
      './chapters/neurology/e', './chapters/neurology/f', './chapters/neurology/g', './chapters/neurology/h'],
    // The chapter's algorithms, in book order: [id, title, first page, last page].
    sections: [
      ['26-1', 'Weakness/Sensory Loss', 716, 716],
      ['26-2', 'Myopathy/Neuromuscular Junction', 717, 718],
      ['26-3', 'Polyneuropathy', 719, 720],
      ['26-4', 'Myelopathy', 721, 725],
      ['26-5', 'Stroke Syndrome', 726, 729],
      ['26-6', 'Stroke Management', 730, 732],
      ['26-7', 'Coma', 733, 735],
      ['26-8', 'Altered Mental Status', 736, 738],
      ['26-10', 'Dementia', 739, 741],
      ['26-11', 'Neurodegenerative Movement Disorders', 742, 743],
      ['26-12', 'Hyperkinetic Disorders', 744, 745],
      ['26-13', 'Tremor', 746, 747],
      ['26-14', 'Gait', 748, 749],
      ['26-15', 'Secondary Headache', 750, 752],
      ['26-16', 'Brain Tumors', 753, 755],
      ['26-17', 'Primary Headache Disorders', 756, 757],
      ['26-19', 'Dizziness & Vertigo', 758, 760],
      ['26-20', 'Seizures', 761, 762],
      ['26-22', 'Diplopia', 763, 766],
      ['26-23', 'Acute Monocular Vision Loss', 767, 769],
      ['26-24', 'Visual Field Defects', 770, 771],
      ['26-25', 'Chronic Vision Loss', 772, 773],
    ],
  },
  {
    id: 'psych', prefix: 'psy', name: 'Psychiatry', icon: '🧩', chapterNo: 27, pages: [776, 811],
    files: ['./chapters/psychiatry/a', './chapters/psychiatry/b', './chapters/psychiatry/c', './chapters/psychiatry/d',
      './chapters/psychiatry/e', './chapters/psychiatry/f', './chapters/psychiatry/g', './chapters/psychiatry/h'],
    sections: [
      ['27-1', 'Diagnosis of Psychiatric Concerns', 776, 776],
      ['27-2', 'Psychology, Psychodynamic & Behavioral Factors', 777, 778],
      ['27-3', 'Personality Disorders', 779, 780],
      ['27-4', 'Psychotic Disorders', 781, 782],
      ['27-5', 'Antipsychotics', 783, 784],
      ['27-6', 'Psychotropic-Induced Movement Disorders', 785, 786],
      ['27-7', 'Mood Disorders', 787, 788],
      ['27-8', 'Antidepressants', 789, 791],
      ['27-9', 'Mood Stabilizers', 792, 793],
      ['27-10', 'Anxiety Disorders', 794, 795],
      ['27-11', 'Anxiolytics & Hypnotics', 796, 797],
      ['27-12', 'Substance Use Disorders', 798, 799],
      ['27-13', 'Somatoform, Factitious & Related Disorders', 800, 800],
      ['27-14', 'Eating Disorders', 801, 802],
      ['27-15', 'Sleep Disorders', 803, 804],
      ['27-16', 'Sexual & Gender Identity Disorders', 805, 806],
      ['27-17', 'Self-Harm/Suicide', 807, 808],
      ['27-18', 'Pediatric Psychiatry', 809, 809],
      ['27-19', 'Pediatric Psychiatry Presentations', 810, 811],
    ],
  },
  {
    id: 'obgyn', prefix: 'obs', name: 'Obstetrics', icon: '🤰', chapterNo: 24, pages: [644, 680],
    files: ['./chapters/obstetrics/a', './chapters/obstetrics/b', './chapters/obstetrics/c', './chapters/obstetrics/d',
      './chapters/obstetrics/e', './chapters/obstetrics/f', './chapters/obstetrics/g', './chapters/obstetrics/h'],
    sections: [
      ['24-1', 'Vaginal Bleeding in Pregnancy', 644, 645],
      ['24-2', 'Recurrent Pregnancy Loss', 646, 647],
      ['24-3', 'Hypertension in Pregnancy', 648, 649],
      ['24-4', 'Diabetes in Pregnancy', 650, 651],
      ['24-5', 'Anemia in Pregnancy', 652, 653],
      ['24-6', 'Abnormal LFTs in Pregnancy', 654, 655],
      ['24-7', 'Placental Abnormalities', 656, 657],
      ['24-8', 'Intrauterine Growth Restriction', 658, 659],
      ['24-9', 'Macrosomia', 660, 661],
      ['24-10', 'Trophoblastic Disease', 662, 664],
      ['24-11', 'Amniotic Fluid Abnormalities', 665, 666],
      ['24-12', 'Preterm Labor', 667, 668],
      ['24-13', 'Fetal Heart Tracing', 669, 670],
      ['24-14', 'Onset of Labor', 671, 672],
      ['24-15', 'Stages of Labor', 673, 674],
      ['24-16', 'Postpartum Fever', 675, 676],
      ['24-17', 'Postpartum Hemorrhage', 677, 678],
      ['24-18', 'Postpartum Mood Changes', 679, 680],
    ],
  },
  {
    id: 'gyn', prefix: 'gyn', name: 'Gynecology', icon: '🌸', chapterNo: 25, pages: [682, 714],
    files: ['./chapters/gynecology/a', './chapters/gynecology/b', './chapters/gynecology/c', './chapters/gynecology/d',
      './chapters/gynecology/e', './chapters/gynecology/f', './chapters/gynecology/g', './chapters/gynecology/h'],
    sections: [
      ['25-1', 'Acute Pelvic Pain', 682, 683],
      ['25-2', 'Dyspareunia', 684, 685],
      ['25-3', 'Vulvar/Vaginal Cancers', 686, 687],
      ['25-4', 'Vulvar/Vaginal Infections and Inflammation', 688, 689],
      ['25-5', 'Vulvar Dystrophies', 690, 691],
      ['25-6', 'Genital Ulcers', 692, 693],
      ['25-7', 'Abnormal Vaginal Discharge', 694, 695],
      ['25-8', 'Incontinence', 696, 697],
      ['25-9', 'Primary Amenorrhea', 698, 700],
      ['25-10', 'Secondary Amenorrhea', 701, 702],
      ['25-11', 'Dysmenorrhea', 703, 704],
      ['25-12', 'Abnormal Uterine Bleeding', 705, 707],
      ['25-13', 'Adnexal Mass', 708, 709],
      ['25-14', 'Ovarian Cancer', 710, 711],
      ['25-15', 'Cervical Pathology', 712, 714],
    ],
  },
];

const DIFFS = { E: 'Easy', M: 'Moderate', H: 'Hard' };
const TYPES = [
  'Most likely diagnosis', 'Anatomical localization', 'Initial investigation', 'Confirmatory investigation',
  'Interpretation of results', 'Next best step', 'Initial treatment', 'Subsequent treatment',
  'Contraindication', 'Complication', 'Prognosis', 'Pathophysiology', 'Differentiation',
];

function build(ch) {
  const rows = ch.files.flatMap(f => require(f));
  return rows.map(q => {
    const sec = ch.sections.find(s => s[0] === q.sec);
    return {
      ...q,
      chapter: ch.id,
      section: sec ? sec[1] : 'Other',
      answer: q.options[0],
      review: q.review || 'draft',
      ref: `${BOOK} · Chapter ${ch.chapterNo} ${ch.name} · ${q.sec} ${sec ? sec[1] : ''} · p. ${q.page}`,
    };
  });
}

const BANKS = Object.fromEntries(CHAPTERS.map(c => [c.id, build(c)]));
const COUNTS = [10, 20, 40, 0];   // 0 = all

function shuffle(a) {
  const r = a.slice();
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
  return r;
}

function catalog() {
  return {
    book: BOOK,
    chapters: CHAPTERS.map(c => {
      const bank = BANKS[c.id];
      return {
        id: c.id, prefix: c.prefix, name: c.name, icon: c.icon, chapterNo: c.chapterNo, pages: c.pages, count: bank.length,
        sections: c.sections.map(([id, title]) => ({ id, title, count: bank.filter(q => q.sec === id).length })).filter(s => s.count),
        diffs: Object.keys(DIFFS).map(d => ({ id: d, name: DIFFS[d], count: bank.filter(q => q.diff === d).length })),
      };
    }),
    counts: COUNTS,
  };
}

/** What the browser gets for one question (it marks the answer itself, like FA HY Qs). */
function publicQ(q) {
  const options = shuffle(q.options);
  return {
    id: q.id, sec: q.sec, section: q.section, topic: q.topic, sub: q.sub, concept: q.concept, type: q.type,
    diff: q.diff, diffName: DIFFS[q.diff], page: q.page, stem: q.stem, ask: q.ask, options, correct: options.indexOf(q.answer),
    expl: q.expl, clues: q.clues, path: q.path, inv: q.inv, mgmt: q.mgmt, comp: q.comp, table: q.table,
    hyf: q.hyf, obj: q.obj, flag: q.flag, review: q.review, ref: q.ref,
  };
}

// `ids` narrows the run (the student's rating filter); `unrated` adds every
// question not in `rated`. Sections and difficulties narrow it further.
function run({ chapter, sections, diffs, count, ids, unrated, rated }) {
  const ch = CHAPTERS.find(c => c.id === chapter);
  const bank = BANKS[chapter] || [];
  const wantSec = (sections || []).filter(s => ch && ch.sections.some(x => x[0] === s));
  const wantDiff = (diffs || []).filter(d => DIFFS[d]);
  const only = (ids && ids.length) || unrated ? new Set(ids || []) : null;
  const ratedSet = new Set(rated || []);
  const pool = bank.filter(q => (!wantSec.length || wantSec.includes(q.sec))
    && (!wantDiff.length || wantDiff.includes(q.diff))
    && (!only || only.has(q.id) || (unrated && !ratedSet.has(q.id))));
  const n = COUNTS.includes(Number(count)) ? Number(count) : 20;
  const picked = shuffle(pool);
  return (n ? picked.slice(0, n) : picked).map(publicQ);
}

function mount(app, { rateLimit }) {
  app.get('/api/fa-algo/catalog', rateLimit(60, 60000), (req, res) => res.json(catalog()));
  const idList = (v) => (Array.isArray(v) ? v : String(v || '').split(','))
    .map(String).filter(x => /^[a-z]+-\d{2}-\d{2}$/.test(x)).slice(0, 5000);
  const strList = (v) => (Array.isArray(v) ? v : []).map(String).slice(0, 50);
  app.post('/api/fa-algo/run', rateLimit(30, 60000), (req, res) => {
    const b = req.body || {};
    res.json({ questions: run({
      chapter: String(b.chapter || 'neuro'),
      sections: strList(b.sections),
      diffs: strList(b.diffs),
      count: b.count,
      ids: idList(b.ids),
      unrated: b.unrated === true,
      rated: idList(b.rated),
    }) });
  });
}

module.exports = { BOOK, BANKS, CHAPTERS, DIFFS, TYPES, catalog, run, mount };
