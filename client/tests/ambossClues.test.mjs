import test from 'node:test';
import assert from 'node:assert/strict';
import { clueIndex, findClues, glossaryTerms, definitions } from '../src/utils/ambossClues.mjs';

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
