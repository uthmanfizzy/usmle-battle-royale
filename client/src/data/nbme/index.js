/**
 * NBME self-assessments for Story Mode → Step 2 CK → NBME.
 *
 * Timing follows the real Step 2 CK: 60 minutes for a block of up to 40
 * questions, i.e. 90 seconds a question. A block's exam clock is its number of
 * questions × SECONDS_PER_QUESTION.
 */
export const SECONDS_PER_QUESTION = 90;

export const LETTERS = 'ABCDEFGHIJKLMNOPQ';

export const NEUROLOGY_CMS_FORMS = [
  {
    id: 'cms-neuro-3',
    name: 'Neurology CMS Form 3',
    blurb: 'Clinical Neurology • 50 questions in one block. Question 22 uses an inferred answer because the supplied key skips it.',
    count: 50,
    load: () => import('./neuro3').then(m => m.default),
  },
  {
    id: 'cms-neuro-4',
    name: 'Neurology CMS Form 4',
    blurb: 'Clinical Neurology • 50 questions in one block. Scored using the original key. Questions 15 and 42 include updated clinical notes.',
    count: 50,
    load: () => import('./neuro4').then(m => m.default),
  },
  {
    id: 'cms-neuro-5',
    name: 'Neurology CMS Form 5',
    blurb: 'Clinical Neurology • 50 questions in one block. Learn at your own pace or take a 75-minute exam.',
    count: 50,
    load: () => import('./neuro5').then(m => m.default),
  },
  {
    id: 'cms-neuro-6',
    name: 'Neurology CMS Form 6',
    blurb: 'Clinical Neurology • 50 questions in one block. Original scoring with clinical updates in the explanations, including the historical answer to question 41.',
    count: 50,
    load: () => import('./neuro6').then(m => m.default),
  },
  {
    id: 'cms-neuro-7',
    name: 'Neurology CMS Form 7',
    blurb: 'Clinical Neurology • 50 questions in one block. Learn at your own pace or take a 75-minute exam.',
    count: 50,
    load: () => import('./neuro7').then(m => m.default),
  },
  {
    id: 'cms-neuro-8',
    name: 'Neurology CMS Form 8',
    blurb: 'Clinical Neurology • 50 questions in one block. Learn at your own pace or take a 75-minute exam.',
    count: 50,
    load: () => import('./neuro8').then(m => m.default),
  },
];

// Original CMS-style forms: new questions written for this app to match the
// length, difficulty and reasoning of the CMS forms (built by tools/cms-orig).
export const NEUROLOGY_ORIGINAL_FORMS = [
  {
    id: 'cms-neuro-x1',
    name: 'Neurology CMS-Style Form 1',
    blurb: 'Original Clinical Neurology questions in the CMS style • 50 questions in one block. Every option explains why it is wrong here and when it would be right.',
    count: 50,
    load: () => import('./neuroX1').then(m => m.default),
  },
  {
    id: 'cms-neuro-x2',
    name: 'Neurology CMS-Style Form 2',
    blurb: 'Harder, denser original Clinical Neurology questions • 50 questions in one block. Longer vignettes with competing clues, comorbidities and exceptions to standard management.',
    count: 50,
    load: () => import('./neuroX2').then(m => m.default),
  },
];

export const INTERNAL_MEDICINE_CMS_FORMS = [
  {
    id: 'cms-im-3',
    name: 'Internal Medicine CMS Form 3',
    blurb: 'Internal Medicine • 50 questions in one block. Learn at your own pace or take a 75-minute exam.',
    count: 50,
    load: () => import('./im3').then(m => m.default),
  },
  {
    id: 'cms-im-4',
    name: 'Internal Medicine CMS Form 4',
    blurb: 'Internal Medicine • 50 questions in one block, with the official explanation for every option. Question 50 has no official explanation, so it follows current guidelines.',
    count: 50,
    load: () => import('./im4').then(m => m.default),
  },
  {
    id: 'cms-im-5',
    name: 'Internal Medicine CMS Form 5',
    blurb: 'Internal Medicine • 50 questions in one block, with the official explanation for every option and seven pictures (ECG, x-rays, skin).',
    count: 50,
    load: () => import('./im5').then(m => m.default),
  },
  {
    id: 'cms-im-6',
    name: 'Internal Medicine CMS Form 6',
    blurb: 'Internal Medicine • 50 questions in one block, with the official explanation for every option and seven pictures. Question 30 has no official explanation, so it follows current guidelines.',
    count: 50,
    load: () => import('./im6').then(m => m.default),
  },
];

export const PSYCHIATRY_CMS_FORMS = [
  {
    id: 'cms-psych-3',
    name: 'Psychiatry CMS Form 3',
    blurb: 'Psychiatry • 50 questions in one block, with the official explanation for every option and lab tables. Learn at your own pace or take a 75-minute exam.',
    count: 50,
    load: () => import('./psych3').then(m => m.default),
  },
  {
    id: 'cms-psych-4',
    name: 'Psychiatry CMS Form 4',
    blurb: 'Psychiatry • 50 questions in one block, with the official explanation for every option. Part of option E in question 10 is cut off in the source, so its explanation is completed from the rest of the answer.',
    count: 50,
    load: () => import('./psych4').then(m => m.default),
  },
  {
    id: 'cms-psych-5',
    name: 'Psychiatry CMS Form 5',
    blurb: 'Psychiatry • 50 questions in one block, with the official explanation for every option, lab tables and the figure-copying image.',
    count: 50,
    load: () => import('./psych5').then(m => m.default),
  },
  {
    id: 'cms-psych-6',
    name: 'Psychiatry CMS Form 6',
    blurb: 'Psychiatry • 50 questions in one block, with the official explanation for every option and lab tables.',
    count: 50,
    load: () => import('./psych6').then(m => m.default),
  },
  {
    id: 'cms-psych-7',
    name: 'Psychiatry CMS Form 7',
    blurb: 'Psychiatry • 50 questions in one block, with the official explanation for every option and a lab table.',
    count: 50,
    load: () => import('./psych7').then(m => m.default),
  },
];

export const OBGYN_CMS_FORMS = [
  {
    id: 'cms-obgyn-3',
    name: 'ObGyn CMS Form 3',
    blurb: 'Obstetrics & Gynecology • 50 questions in one block, with the official explanation for every option, lab tables, a fetal heart tracing and a clinical photograph.',
    count: 50,
    load: () => import('./obgyn3').then(m => m.default),
  },
  {
    id: 'cms-obgyn-4',
    name: 'ObGyn CMS Form 4',
    blurb: 'Obstetrics & Gynecology • 50 questions in one block, with the official explanation for every option, lab tables and two fetal heart tracings.',
    count: 50,
    load: () => import('./obgyn4').then(m => m.default),
  },
  {
    id: 'cms-obgyn-5',
    name: 'ObGyn CMS Form 5',
    blurb: 'Obstetrics & Gynecology • 50 questions in one block, with the official explanation for every option, lab tables, a vaginal smear and a fetal heart tracing.',
    count: 50,
    load: () => import('./obgyn5').then(m => m.default),
  },
  {
    id: 'cms-obgyn-6',
    name: 'ObGyn CMS Form 6',
    blurb: 'Obstetrics & Gynecology • 50 questions in one block, with the official explanation for every option, lab tables, a fetal heart tracing and a basal body temperature chart. Question 36 has no official answer page, so its key and explanation were written for this app.',
    count: 50,
    load: () => import('./obgyn6').then(m => m.default),
  },
  {
    id: 'cms-obgyn-7',
    name: 'ObGyn CMS Form 7',
    blurb: 'Obstetrics & Gynecology • 50 questions in one block, with the official explanation for every option, a lab table, a clinical photograph and a fetal heart tracing.',
    count: 50,
    load: () => import('./obgyn7').then(m => m.default),
  },
  {
    id: 'cms-obgyn-8',
    name: 'ObGyn CMS Form 8',
    blurb: 'Obstetrics & Gynecology • 50 questions in one block, with the official explanation for every option, a lab table, a fetal heart tracing and a clinical photograph.',
    count: 50,
    load: () => import('./obgyn8').then(m => m.default),
  },
];

export const FAMILY_MEDICINE_CMS_FORMS = [
  {
    id: 'cms-fm-2',
    name: 'Family Medicine CMS Form 2',
    blurb: 'Family Medicine • 50 questions in one block, with the official explanation for every option, lab tables and five pictures (skin, Gram stain, blood smear).',
    count: 50,
    load: () => import('./fm2').then(m => m.default),
  },
  {
    id: 'cms-fm-3',
    name: 'Family Medicine CMS Form 3',
    blurb: 'Family Medicine • 50 questions in one block, with the official explanation for every option, lab tables and three pictures (ECG, skin).',
    count: 50,
    load: () => import('./fm3').then(m => m.default),
  },
  {
    id: 'cms-fm-4',
    name: 'Family Medicine CMS Form 4',
    blurb: 'Family Medicine • 50 questions in one block, with the official explanation for every option, lab tables and five pictures (x-ray, skin, growth chart). Question 26 has no official answer page; its key is inferred.',
    count: 50,
    load: () => import('./fm4').then(m => m.default),
  },
  {
    id: 'cms-fm-5',
    name: 'Family Medicine CMS Form 5',
    blurb: 'Family Medicine • 50 questions in one block, with the official explanation for every option, lab tables and three photographs (skin). Question 11 has no official explanation; its key and explanation were written for the app.',
    count: 50,
    load: () => import('./fm5').then(m => m.default),
  },
];

export const SURGERY_CMS_FORMS = [
  {
    id: 'cms-surg-3',
    name: 'Surgery CMS Form 3',
    blurb: 'Surgery • 50 questions in one block, with the official explanation for every option, lab tables and four pictures (barium enema, head CT, chest x-ray, fundus).',
    count: 50,
    load: () => import('./surg3').then(m => m.default),
  },
  {
    id: 'cms-surg-5',
    name: 'Surgery CMS Form 5',
    blurb: 'Surgery • 50 questions in one block, with the official explanation for every option, lab tables and seven pictures (ear lesion, head CT, blood smear, abdominal x-rays, barium swallow, infant neck mass).',
    count: 50,
    load: () => import('./surg5').then(m => m.default),
  },
  {
    id: 'cms-surg-6',
    name: 'Surgery CMS Form 6',
    blurb: 'Surgery • 50 questions in one block, with the official explanation for every option, lab tables and four pictures (foot lesions, chest x-ray, heel x-ray, abdominal x-ray).',
    count: 50,
    load: () => import('./surg6').then(m => m.default),
  },
];

export const CMS_FORMS = [...NEUROLOGY_CMS_FORMS, ...NEUROLOGY_ORIGINAL_FORMS, ...INTERNAL_MEDICINE_CMS_FORMS, ...PSYCHIATRY_CMS_FORMS, ...OBGYN_CMS_FORMS, ...FAMILY_MEDICINE_CMS_FORMS, ...SURGERY_CMS_FORMS];

export const CMS_CONCISE_FORMS = [
  {
    id: 'cms-neuro-3-concise',
    name: 'Neurology CMS Form 3 · Concise',
    blurb: '50 shortened cases with high-yield explanations. Ratings carry over from the full form. Scores are separate. Question 22 has an inferred answer.',
    count: 50,
    load: () => import('./neuro3Concise.js').then(m => m.default),
  },
  ...[
    ['cms-neuro-4', () => import('./neuro4Concise.js')],
    ['cms-neuro-5', () => import('./neuro5Concise.js')],
    ['cms-neuro-6', () => import('./neuro6Concise.js')],
    ['cms-neuro-7', () => import('./neuro7Concise.js')],
    ['cms-neuro-8', () => import('./neuro8Concise.js')],
    ['cms-im-3', () => import('./im3Concise.js')],
    ['cms-im-4', () => import('./im4Concise.js')],
    ['cms-im-5', () => import('./im5Concise.js')],
    ['cms-im-6', () => import('./im6Concise.js')],
    ['cms-psych-3', () => import('./psych3Concise.js')],
    ['cms-psych-4', () => import('./psych4Concise.js')],
    ['cms-psych-5', () => import('./psych5Concise.js')],
    ['cms-psych-6', () => import('./psych6Concise.js')],
    ['cms-psych-7', () => import('./psych7Concise.js')],
    ['cms-obgyn-3', () => import('./obgyn3Concise.js')],
    ['cms-obgyn-4', () => import('./obgyn4Concise.js')],
    ['cms-obgyn-5', () => import('./obgyn5Concise.js')],
    ['cms-obgyn-6', () => import('./obgyn6Concise.js')],
    ['cms-obgyn-7', () => import('./obgyn7Concise.js')],
    ['cms-obgyn-8', () => import('./obgyn8Concise.js')],
    ['cms-fm-2', () => import('./fm2Concise.js')],
    ['cms-fm-3', () => import('./fm3Concise.js')],
    ['cms-fm-4', () => import('./fm4Concise.js')],
    ['cms-fm-5', () => import('./fm5Concise.js')],
    ['cms-surg-3', () => import('./surg3Concise.js')],
    ['cms-surg-5', () => import('./surg5Concise.js')],
    ['cms-surg-6', () => import('./surg6Concise.js')],
  ].map(([id, load]) => ({
    id: `${id}-concise`,
    name: `${CMS_FORMS.find(f => f.id === id).name} · Concise`,
    blurb: '50 shortened cases with high-yield explanations. Ratings carry over from the full form. Scores are separate.',
    count: 50,
    load: () => load().then(m => m.default),
  })),
];

export const NBME_FORMS = [
  {
    id: 'nbme1',
    name: 'NBME 1',
    blurb: '184 questions in four original blocks. Compare two unverified keys after each question. Some answers disagree and three figures are missing. Practice does not affect your scores.',
    count: 184,
    unscored: true,
    load: () => import('./step2Form1.json').then(m => m.default),
  },
  {
    id: 'nbme2',
    name: 'NBME 2',
    blurb: '184 questions in four original blocks. The supplied key is incomplete and five figures are missing. Block 1 skips 17 and has two questions numbered 28. Practice does not affect your scores.',
    count: 184,
    unscored: true,
    load: () => import('./step2Form2.json').then(m => m.default),
  },
  {
    id: 'nbme3',
    name: 'NBME 3',
    blurb: '184 questions in four original blocks. The supplied key is marked uncertain. Check it after each question without affecting your scores.',
    count: 184,
    unscored: true,
    load: () => import('./step2Form3.json').then(m => m.default),
  },
  {
    id: 'nbme4',
    name: 'NBME 4',
    blurb: '184 questions in four original blocks. Some scans cut off text. The two supplied keys disagree on six answers. Review both keys and available notes without affecting your scores.',
    count: 184,
    unscored: true,
    load: () => import('./step2Form4.json').then(m => m.default),
  },
  {
    id: 'nbme6',
    name: 'NBME 6',
    blurb: '177 scored questions in nine blocks with historical Step Prep explanations. Seven more are for review only. Six lack matching explanations and one requires missing audio. Check transcriptions against the scans.',
    count: 177,
    load: () => import('./step2Form6.json').then(m => m.default),
  },
  {
    id: 'nbme7',
    name: 'NBME 7',
    blurb: '174 scored questions in nine blocks. Two more are review only because of missing audio or obscured results. Eight questions are absent from the scans. Check transcriptions against the scans. Answers and explanations follow the historical Step Prep guide.',
    count: 174,
    load: () => import('./step2Form7.json').then(m => m.default),
  },
  {
    id: 'nbme8',
    name: 'NBME 8',
    blurb: 'Step 2 CK Comprehensive Clinical Science Self-Assessment, Form 8: 184 questions in ten blocks.',
    count: 184,
    load: () => import('./form8').then(m => m.default),
  },
  {
    id: 'nbme13',
    name: 'NBME 13',
    blurb: 'Step 2 CK Comprehensive Clinical Science Self-Assessment, Form 13. Includes 200 questions in ten blocks of 20, with original scans and official explanations.',
    count: 200,
    load: () => import('./form13').then(m => m.default),
  },
  {
    id: 'nbme9',
    name: 'NBME 9',
    blurb: '200 scored questions in ten blocks with original scans and supplied explanations. Check transcripts against the scans.',
    count: 200,
    load: () => import('./step2Form9.json').then(m => m.default),
  },
  {
    id: 'nbme10',
    name: 'NBME 10',
    blurb: '199 scored questions in ten blocks with original scans and supplied explanations. One more is review only because the cardiac recording is missing. Check transcripts against the scans.',
    count: 199,
    load: () => import('./step2Form10.json').then(m => m.default),
  },
  {
    id: 'nbme11',
    name: 'NBME 11',
    blurb: '199 scored questions in ten blocks with original scans and supplied explanations. One more is review only because the cardiac recording is missing. Check transcripts against the scans.',
    count: 199,
    load: () => import('./step2Form11.json').then(m => m.default),
  },
  {
    id: 'nbme12',
    name: 'NBME 12',
    blurb: '200 scored questions in ten blocks with original scans and supplied explanations. Check transcripts against the scans.',
    count: 200,
    load: () => import('./step2Form12.json').then(m => m.default),
  },
  {
    id: 'nbme14',
    name: 'NBME 14',
    blurb: '200 scored questions in ten blocks with question scans and supplied explanations. Check transcripts against the scans.',
    count: 200,
    load: () => import('./step2Form14.json').then(m => m.default),
  },
  {
    id: 'nbme15',
    name: 'NBME 15',
    blurb: '200 scored questions in ten blocks with question scans and supplied explanations. Check transcripts against the scans.',
    count: 200,
    load: () => import('./step2Form15.json').then(m => m.default),
  },
].sort((a, b) => Number(a.id.slice(4)) - Number(b.id.slice(4)));

const step1Loaders = {
  1: () => import('./step1.json'),
  2: () => import('./step1Form2.json'),
  3: () => import('./step1Form3.json'),
  4: () => import('./step1Form4.json'),
  5: () => import('./step1Form5.json'),
  6: () => import('./step1Form6.json'),
  7: () => import('./step1Form7.json'),
  11: () => import('./step1Form11.json'),
  12: () => import('./step1Form12.json'),
  13: () => import('./step1Form13.json'),
  15: () => import('./step1Form15.json'),
  16: () => import('./step1Form16.json'),
  17: () => import('./step1Form17.json'),
  18: () => import('./step1Form18.json'),
  19: () => import('./step1Form19.json'),
  20: () => import('./step1Form20.json'),
  21: () => import('./step1Form21.json'),
  22: () => import('./step1Form22.json'),
  23: () => import('./step1Form23.json'),
  24: () => import('./step1Form24.json'),
  25: () => import('./step1Form25.json'),
  26: () => import('./step1Form26.json'),
  27: () => import('./step1Form27.json'),
  28: () => import('./step1Form28.json'),
  29: () => import('./step1Form29.json'),
  // Form 30 stores all slide paragraphs in a single string.
  30: () => import('./step1Form30.json').then(({ default: blocks }) => ({
    default: blocks.map(block => ({
      ...block, questions: block.questions.map(q => ({ ...q, explain: q.explain.split(/\n\s*\n/) })),
    })),
  })),
  31: () => import('./step1Form31.json'),
  32: () => import('./step1Form32.json'),
  33: () => import('./step1Form33.json'),
};

export const STEP1_NBME_FORMS = Object.entries(step1Loaders).map(([id, load]) => {
  const number = Number(id);
  return {
    id: 'nbme-s1-' + number, name: 'NBME ' + number, count: number === 32 ? 196 : number === 13 ? 190 : [3, 27, 31].includes(number) ? 198 : [4, 7, 15, 19, 24, 29].includes(number) ? 199 : 200,
    unscored: number === 18,
    blurb: number === 33
      ? 'Four blocks of 50 scored questions. The supplied key marks answers without explanations. Clipped choices were restored from answer pages and diagram labels. Check exported text against the scans.'
      : number === 32
      ? '196 scored questions. Block 1 questions 4 and 29 have uncertain keys. Block 2 question 18 and Block 3 question 11 lack answers. All four are available for review. A notice obscures part of question 4. Check exported text against the scans.'
      : number === 4
      ? '199 scored questions. Both decks omit Block 2 question 1. Scoring follows the highlighted answers. Only two slides include written notes. Check transcriptions against the scans.'
      : number === 19
      ? '199 scored questions. Both PDFs omit Block 2 question 4. The answer PDFs highlight correct choices without written explanations. Check exported text against the scans, especially figures and tables.'
      : number === 18
      ? 'Four blocks of 50 questions. No answer key is available. Your selections are saved in this browser for review. Select a letter again to clear it.'
      : number === 13
      ? '190 scored questions with study notes adapted from the supplied FeedUrBrain PDF. Seven questions are missing from the slides. Block 2 questions 23 and 31 have conflicting keys, and Block 4 question 50 has no key. All three are available for review only. Check transcriptions against the scans.'
      : number === 15
      ? '199 scored questions. Block 2 question 50 is missing from both decks. The answer slides mark correct choices without written explanations. Check exported text against the scans, especially figures and tables.'
      : number === 24
      ? '199 scored questions with study notes. Block 3 question 16 is for review only because the notes and choices disagree. Check transcriptions against the scans.'
      : number === 27
      ? '198 scored questions with explanations. Block 1 question 29 and Block 4 question 50 are for review only because their answer pages are missing. Check transcriptions against the scans, especially figures and tables.'
      : number === 28
      ? 'Four blocks of 50 questions with explanations. Check the original question and answer scans for transcription errors.'
      : number === 29
      ? '199 scored questions with explanations. Block 4 question 35 is for review only because the answer key is missing. Check transcriptions against the scans, especially figures and tables.'
      : [25, 26, 30].includes(number)
      ? 'Four blocks of 50 questions with explanations. Transcriptions may contain errors. Check the scans for wording, figures and tables.'
      : number === 31
      ? '198 scored questions with explanations. Block 1 question 41 and Block 4 question 8 are for review only because their keys are missing. Check exported text against the scans, especially for figures and tables.'
      : number === 20
      ? 'Four blocks of 50 questions. The source cuts off the chest X-ray in Block 2 question 32 and omits the pedigree in Block 3 question 49. Both are scored. Attach scans for figures and tables when exporting.'
      : number === 3
      ? '198 scored questions across four blocks. Block 1 question 19 is incomplete and available for review only. Block 2 question 50 was missing from the slides.'
      : number === 7
        ? '199 scored questions across four blocks. Block 2 question 16 is available for review only because the answer key is unclear.'
        : 'Four blocks of 50 questions with original figures. Rate your answers in Learn or review them after a timed exam. ChatGPT export uses transcribed text. Attach saved images for diagrams and tables.',
    load: () => load().then(m => m.default),
  };
}).concat([
  {
    id: 'nbme-s1-free120-old', name: 'Old Free 120 (2021)', badge: '21', blockCount: 3, count: 119,
    blurb: 'The booklet omits one audio question. Blocks 1 and 2 have 40 questions each. Block 3 has 39. Includes the supplied 2021 explanations.',
    load: () => import('./step1Free120Old.json').then(m => m.default),
  },
  {
    id: 'nbme-s1-free120-new', name: 'New Free 120 (2022)', badge: '22', blockCount: 3, count: 120,
    blurb: 'Three blocks of 40 scored questions with June 2022 explanations. Question 120 uses the supplied screenshot and written finding in place of audio.',
    load: () => import('./step1Free120New.json').then(m => m.default),
  },
]);
