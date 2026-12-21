import test from 'node:test';
import assert from 'node:assert/strict';
import { clueIndex, findClues, definitions } from '../src/utils/ambossClues.mjs';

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
  const clues = findClues(text, new Map());
  assert.deepEqual(clues.map(c => c.label), ['low blood pressure', 'SHORTNESS OF BREATH', 'edema']);
  for (const c of clues) assert.equal(text.slice(c.start, c.end), c.label);
  assert.deepEqual(findClues('angioedema and prehypertension', bank), []);
});

test('ordinary prose and image-only explanations need no invented note', () => {
  const empty = clueIndex({ choices: [{letter: 'A', explanation: [{type: 'images'}]}], correct: 'A' });
  assert.deepEqual(findClues('Which of the following is most likely?', empty), []);
  assert.equal(findClues('Schistocytes', empty)[0].source, 'Clinical context');
});

test('glossary cues are short, including aliases and new findings', () => {
  for (const cue of Object.values(definitions)) assert.ok(cue.split(/\s+/).length <= 8, cue);
  const clues = findClues('Papilledema, muddy brown casts, JVD, hives, ST-segment elevation.', new Map());
  assert.deepEqual(clues.map(c => c.note), ['Raised intracranial pressure', 'Acute tubular injury',
    'Elevated right atrial pressure', 'Mast cell histamine release', 'Acute injury or pericarditis?']);
});

test('never show a long source sentence or drop negation by truncating it', () => {
  const index = clueIndex({ choices: [], hint: 'Cardiac output depends on many variables including stroke volume and heart rate. Renal agenesis does not cause polyhydramnios.' });
  const clues = findClues('Cardiac output and renal agenesis', index);
  assert.equal(clues[0].note, 'Heart rate × stroke volume');
  assert.match(clues[1].note, /does not/);
});
