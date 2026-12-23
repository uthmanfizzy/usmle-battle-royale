import test from 'node:test';
import assert from 'node:assert/strict';
import { reviewPlan, clueIndex, findClues, glossaryTerms, definitions } from '../src/utils/ambossClues.mjs';

const bank = clueIndex({
  correct: 'B',
  choices: [
    { letter: 'A', explanation: [{ type: 'why', text: 'Pulmonary fibrosis is the wrong diagnosis here.' }] },
    { letter: 'B', explanation: [
      { type: 'images', images: ['figure'] },
      { type: 'why', text: 'Orthopnea occurs because lying down increases venous return. Mitral stenosis can elevate left atrial pressure.' },
    ] },
  ],
  hint: 'The opening snap points to a stiff mitral valve.',
});

test('notes come from the correct choice or hint, never a distractor', () => {
  const clues = findClues('Orthopnea, mitral stenosis, an opening snap and pulmonary fibrosis.', bank);
  assert.deepEqual(clues.map(c => c.label), ['Orthopnea', 'mitral stenosis', 'opening snap']);
  assert.match(clues[0].note, /venous return/);
  assert.equal(clues[2].source, 'Question hint');
  assert.ok(!clues.some(c => c.note.includes('wrong diagnosis')));
});

test('phrase boundaries, longest matches and original casing are preserved', () => {
  const text = 'She has low blood pressure and SHORTNESS OF BREATH. The edema is mild.';
  const clues = glossaryTerms(text);
  assert.deepEqual(clues.map(c => c.label), ['low blood pressure', 'SHORTNESS OF BREATH', 'edema']);
  for (const c of clues) assert.equal(text.slice(c.start, c.end), c.label);
  assert.deepEqual(findClues('angioedema and prehypertension', bank), []);
});

test('ordinary prose and image-only explanations need no invented note', () => {
  const empty = clueIndex({ choices: [{letter: 'A', explanation: [{type: 'images'}]}], correct: 'A' });
  assert.deepEqual(findClues('Which of the following is most likely?', empty), []);
  assert.deepEqual(findClues('Schistocytes and normal blood pressure.', empty), []);
});

test('glossary cues are short, including aliases and new findings', () => {
  for (const cue of Object.values(definitions)) assert.ok(cue.split(/\s+/).length <= 8, cue);
  const clues = glossaryTerms('Papilledema, muddy brown casts, JVD, hives, ST-segment elevation.');
  assert.deepEqual(clues.map(c => c.note), ['Raised intracranial pressure', 'Acute tubular injury',
    'Elevated right atrial pressure', 'Mast cell histamine release', 'Acute injury or pericarditis?']);
});

test('preserve negation and use the actual explanation rather than a generic formula', () => {
  const index = clueIndex({ choices: [], hint: 'Cardiac output depends on many variables including stroke volume and heart rate. Renal agenesis does not cause polyhydramnios.' });
  const clues = findClues('Cardiac output and renal agenesis', index);
  assert.match(clues[0].note, /many variables/);
  assert.match(clues[1].note, /does not/);
});

const caseFor = (text, why = '') => clueIndex({
  correct: 'A', choices: [{ letter: 'A', text, explanation: [{ type: 'why', text: why }] }],
});

test('one clickable finding localizes inferior ST elevation without routine vitals', () => {
  for (const label of ['ST elevation in II, III, aVF', 'ST-segment elevations in leads II, III, and aVF',
    'ST elevation in two, three AVF', 'ST elevation in 2, 3 and aVF', 'ST elevation of 2 mm in leads II, III, aVF', 'II, III and aVF show ST elevation']) {
    const text = 'Blood pressure is 120/80. ECG shows ' + label + '.';
    const clues = findClues(text, caseFor('Right coronary artery'));
    assert.deepEqual(clues.map(c => c.label), [label]);
    assert.match(clues[0].note, /inferior leads.*inferior MI/);
    assert.equal(text.slice(clues[0].start, clues[0].end), label);
  }
});

test('avoid inferring MI from normal, absent or different ECG findings', () => {
  const index = caseFor('Pericarditis');
  for (const text of ['ST depression in II, III, aVF', 'No ST elevation in II, III, aVF.',
    'Diffuse ST elevation in I, aVL and V2–V6.', 'ST elevation in II, III, aVF is absent.']) {
    assert.deepEqual(findClues(text, index), []);
  }
  assert.match(findClues('ST elevations in V1–V4', index)[0].note, /anterior/);
});

test('context changes the meaning of a finding and unsupported findings stay plain', () => {
  const stem = 'Low blood pressure and miosis.';
  assert.match(findClues(stem, caseFor('Septic shock'))[0].note, /vasodilation/);
  assert.match(findClues(stem, caseFor('Hypovolemia'))[0].note, /volume loss/i);
  assert.match(findClues(stem, caseFor('Opioid toxicity'))[0].note, /opioid/);
  assert.match(findClues(stem, caseFor('Organophosphate poisoning'))[0].note, /acetylcholine/);
  assert.deepEqual(findClues(stem, caseFor('Migraine')), []);
  assert.deepEqual(findClues('Denies pleuritic chest pain.', caseFor('Pulmonary embolism')), []);
  assert.deepEqual(findClues('Blood pressure is normal.', caseFor('Hypertension', 'Blood pressure increases with resistance.')), []);
});

test('specific explanation overrides generic mechanism for a matching finding', () => {
  const reason = 'Orthopnea occurs because diaphragm weakness reduces ventilation when supine.';
  const clues = findClues('Orthopnea and normal blood pressure.', caseFor('Diaphragm weakness', reason));
  assert.equal(clues.length, 1);
  assert.equal(clues[0].note, reason);
  assert.equal(clues[0].mechanism, undefined);
});

const travelStem = 'A 46-year-old woman comes to the physician because of a 3-day history of diarrhea and abdominal pain. She returned from a trip to Egypt 4 weeks ago. Her vital signs are within normal limits. There is mild tenderness in the right lower quadrant. Stool studies show occult blood and unicellular organisms with engulfed erythrocytes. Which of the following is the most appropriate initial pharmacotherapy for this patient?';
const travelCase = { stem: travelStem, choices: [{ letter: 'A', text: 'Metronidazole' }], correct: 'A' };
const prose = text => [{ start: 0, text, prose: true }];

test('travel case connects each passage to a different part of the reasoning with or without manual marks', () => {
  const labels = ['3-day history of diarrhea and abdominal pain', 'returned from a trip to Egypt 4 weeks ago',
    'tenderness in the right lower quadrant', 'occult blood and unicellular organisms with engulfed erythrocytes'];
  const marks = labels.map(label => ({ start: travelStem.indexOf(label), end: travelStem.indexOf(label) + label.length }));
  for (const selected of [[], marks]) {
    const clues = reviewPlan(travelCase, prose(travelStem), selected).byToken.get(0);
    assert.deepEqual(clues.slice(0, 4).map(c => c.label), labels);
    [/colitis/i, /weeks after exposure/, /cecum/, /Entamoeba histolytica/, /luminal agent/].forEach((re, i) => {
      const c = clues[i];
      assert.match(c.note, re);
      assert.equal(travelStem.slice(c.start, c.end), c.label);
      if (i) assert.ok(c.start >= clues[i - 1].end);
    });
  }
});

test('travel alone does not imply amebiasis and negative findings stay negative', () => {
  const stem = 'Diarrhea after a trip to Egypt. No organisms with ingested red blood cells.';
  const clues = findClues(stem, clueIndex({ stem, choices: [] }));
  assert.equal(clues.length, 1);
  assert.doesNotMatch(clues[0].note, /amebic|Entamoeba/i);
});

test('unmatched questions link the task to the actual case summary and provide an image-only fallback', () => {
  for (const stem of ['Which of the following is correct?', 'Identify the structure shown.', 'X']) {
    const plan = reviewPlan({ stem, choices: [] }, prose(stem), [], 'The arrow identifies the left atrium.');
    const [clue] = plan.byToken.get(0);
    assert.ok(clue.label.trim());
    assert.equal(clue.heading, 'Case takeaway');
    assert.equal(clue.note, 'The arrow identifies the left atrium.');
  }
  assert.equal(reviewPlan({ choices: [{letter: 'B', text: 'Aorta'}], correct: 'B' }, []).takeaway.note, 'Correct choice: Aorta');
});

test('student selections retain local offsets and use relevant evidence outside the old vocabulary', () => {
  const text = 'Dilated biliary ducts';
  const q = { stem: text, choices: [], hint: 'Dilated biliary ducts favor obstruction distal to the liver.' };
  const result = reviewPlan(q, [{text, start: 30, prose: true}], [{ start: 30, end: 30 + text.length }]);
  const [clue] = result.byToken.get(30);
  assert.equal(clue.start, 0);
  assert.equal(clue.note, q.hint);
});

test('a shared distinctive phrase can link to a hint without a predefined linking verb', () => {
  const stem = 'Imaging shows dilated biliary ducts. Her blood pressure is normal.';
  const hint = 'Dilated biliary ducts favor obstruction distal to the liver.';
  const clues = findClues(stem, clueIndex({stem, hint, choices: []}));
  assert.deepEqual(clues.map(c => c.label), ['dilated biliary ducts']);
  assert.equal(clues[0].note, hint);
});

const bladderStem = 'A multiparous woman has urinary leakage for the past 4 months. She loses urine after a sudden, painful sensation in the bladder. She wakes up at night several times to urinate and does not make it to the bathroom in time. She has a history of pelvic organ prolapse. She drinks 3 cups of coffee daily. Ultrasound shows a normal postvoid residual urine. Which mechanism explains her incontinence?';
const bladderReason = 'Urge incontinence can result from increased detrusor muscle activity, which causes involuntary detrusor muscle contraction and urinary tenesmus that lead to a sudden release of urine.';
const bladder = { stem: bladderStem, choices: [{ letter: 'A', text: 'Increased detrusor activity',
  explanation: [{ type: 'why', text: bladderReason }] }], correct: 'A' };
function mark(text, label) {
  const start = text.indexOf(label);
  assert.ok(start >= 0);
  return { start, end: start + label.length };
}

test('urge incontinence review gives each finding its own brief point with or without marks', () => {
  const checks = [
    ['multiparous', /pelvic support.*urgency/i],
    ['history of pelvic organ prolapse', /prolapse.*urgency/i],
    ['coffee', /caffeine.*urgency/i],
    ['normal postvoid residual', /emptying.*overflow/i],
    ['sudden, painful sensation', /detrusor/i],
    ['wakes up at night', /nocturia/i],
    ['make it to the bathroom', /urge incontinence/i],
  ];
  for (const marks of [[], checks.map(([label]) => mark(bladderStem, label))]) {
    const plan = reviewPlan(bladder, prose(bladderStem), marks, bladderReason);
    assert.equal(plan.takeaway.note, 'Urge incontinence can result from increased detrusor muscle activity.');
    const clues = plan.byToken.get(0);
    const notes = checks.map(([label, expected]) => {
      const clue = clues.find(c => c.label.includes(label));
      assert.ok(clue, label);
      assert.match(clue.note, expected);
      assert.ok(clue.note.length <= 125 && clue.note.split(/\s+/).length <= 18);
      assert.equal(bladderStem.slice(clue.start, clue.end), clue.label);
      return clue.note;
    });
    assert.equal(new Set(notes).size, checks.length);
  }
});

test('coffee depends on the case and excludes coffee-ground emesis', () => {
  assert.match(findClues('Coffee', caseFor('Insomnia'))[0].note, /adenosine/);
  assert.match(findClues('Coffee', caseFor('Palpitations'))[0].note, /sympathetic/);
  assert.deepEqual(findClues('Coffee-ground emesis', clueIndex(bladder)), []);
  assert.deepEqual(findClues('Denies caffeine use.', clueIndex(bladder)), []);
});

test('unrelated manual highlights never inherit a summary or a partial word match', () => {
  const stem = 'A patient has a history of pelvic organ prolapse and drinks coffee. What is the diagnosis?';
  const summary = 'Mitral valve prolapse can cause a midsystolic click.';
  const q = { stem, choices: [], hint: summary };
  const marks = ['pelvic organ prolapse', 'coffee'].map(label => mark(stem, label));
  const plan = reviewPlan(q, prose(stem), marks, summary);
  assert.equal(plan.byToken.size, 0);
  assert.equal(plan.takeaway.note, summary);
});

test('brief matching statements work across topics and tolerate synonymous clues', () => {
  const stem = 'She has painful urination.';
  const hint = 'Dysuria can result from inflammation of the urethra.';
  const q = { stem, choices: [], hint };
  assert.equal(reviewPlan(q, prose(stem)).byToken.get(0)[0].note, hint);
  const marked = 'She takes lithium.';
  const why = 'Lithium can cause nephrogenic diabetes insipidus.';
  const plan = reviewPlan({ stem: marked, choices: [], hint: why }, prose(marked), [mark(marked, 'lithium')]);
  assert.equal(plan.byToken.get(0)[0].note, why);
});

test('length limits never cut off exceptions or turn a long case into a popup paragraph', () => {
  const text = 'Which of the following is correct?';
  const summary = 'Treatment is indicated. However, it must be avoided in patients with a history of a severe allergic reaction to this medication.';
  const q = { stem: text, choices: [{ letter: 'B', text: 'Observation', explanation: [{ type: 'why', text: summary }] }], correct: 'B' };
  assert.equal(reviewPlan(q, prose(text), [], summary).takeaway.note, 'Correct choice: Observation');
});

test('preserved spirometry ratio supports restriction only with other findings', () => {
  for (const label of ['FEV1/FVC ratio', 'FEV₁/FVC', 'FEV1 to FVC ratio', 'FEV1 / FVC']) {
    const stem = 'Dry cough, fine inspiratory crackles and exertional dyspnea. FVC is low. ' + label + ' is 0.85. CT shows honeycombing.';
    const q = { stem, correct: 'A', choices: [{ letter: 'A', text: 'Idiopathic pulmonary fibrosis' }] };
    const clues = reviewPlan(q, prose(stem)).byToken.get(0);
    const ratio = clues.find(c => c.label === label);
    assert.match(ratio.note, /low FVC suggests restriction/i);
    assert.match(ratio.note, /lung capacity confirms/i);
    for (const term of ['dry cough', 'crackles', 'dyspnea', 'honeycombing']) {
      assert.ok(clues.some(c => c.label.toLowerCase().includes(term)), term);
    }
    for (const [i, clue] of clues.entries()) {
      assert.equal(stem.slice(clue.start, clue.end), clue.label);
      if (i) assert.ok(clues[i - 1].end <= clue.start);
    }
  }
});

test('table cells use the whole stem, including a low ratio and negative findings', () => {
  const stem = 'No wheezing.\nFEV1/FVC | 55%\nTLC | 110%';
  const q = { stem, choices: [{ letter: 'A', text: 'COPD' }], correct: 'A' };
  const tokens = [{ text: 'No wheezing.', start: 0, prose: true }, { text: 'FEV1/FVC', start: 12 },
    { text: '55%', start: 20 }, { text: 'TLC', start: 23 }];
  const { byToken } = reviewPlan(q, tokens);
  assert.equal(byToken.has(0), false);
  assert.match(byToken.get(12)[0].note, /airflow obstruction/);
  assert.match(byToken.get(23)[0].note, /lung capacity/i);
});

test('general finding notes work beyond lung questions and do not claim a diagnosis', () => {
  const stem = 'Menorrhagia, microcytic anemia, low ferritin and pica. No jaundice.';
  const q = { stem, choices: [{ letter: 'A', text: 'Iron deficiency anemia' }], correct: 'A' };
  const clues = reviewPlan(q, prose(stem)).byToken.get(0);
  assert.deepEqual(clues.map(c => c.label), ['Menorrhagia', 'microcytic anemia', 'low ferritin', 'pica']);
  assert.match(clues[0].note, /blood loss/);
  assert.match(clues[2].note, /iron stores/);
  const general = reviewPlan({ stem: 'Ptosis and diplopia.', choices: [] }, prose('Ptosis and diplopia.'));
  assert.ok(general.byToken.get(0).every(c => c.heading === 'Finding explained'));
});
