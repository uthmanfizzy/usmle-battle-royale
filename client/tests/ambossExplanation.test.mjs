import test from 'node:test';
import assert from 'node:assert/strict';
import { concisePoints, explanationLines } from '../src/utils/ambossExplanation.mjs';

const why = text => ({ type: 'why', text });
test('pressure calculation explains the missing measurement without repeating a bad formula', () => {
  const points = concisePoints([why('Total peripheral resistance can be used to calculate cardiac output. However, diastolic pressure (DBP) cannot be measured by sphygmomanometry. Thus, the MAP is not calculable (recall that MAP = ¼ DBP + ¼ SBP).')], false);
  assert.equal(points.length, 2);
  assert.match(points[1], /cannot measure diastolic pressure/);
  assert.doesNotMatch(points.join(' '), /¼/);
});

test('keeps the patient-specific contrast across blocks and leaves originals intact', () => {
  const blocks = [why('This drug can be utilized in order to lower blood pressure. It is widely prescribed.'),
    { type: 'images', images: ['figure'] }, { type: 'but', text: 'However, this drug is contraindicated in this patient because of pregnancy.' }];
  const original = structuredClone(blocks);
  const points = concisePoints(blocks, false);
  assert.match(points[0], /can be used to lower/);
  assert.match(points.join(' '), /contraindicated/);
  assert.doesNotMatch(points.join(' '), /widely/);
  assert.deepEqual(blocks, original);
});

test('retains the mechanism and avoids cutting decimal values or species names', () => {
  const points = concisePoints([why('E. coli causes urinary tract infections. Other bacteria can infect the bladder. This patient has fever. The fever is most likely due to kidney infection at 38.5 °C.')], true);
  assert.equal(points.length, 2);
  assert.match(points[0], /^E\. coli/);
  assert.match(points[1], /38\.5 °C/);
});

test('preserves table rows, short caveats, supplemental-only and image-only explanations', () => {
  const table = 'pH | pCO2\n7.29 | 28\n7.41 | 40';
  assert.deepEqual(concisePoints([why(table)], true), [table]);
  assert.deepEqual(concisePoints([{ type: 'but', text: 'Do not use during pregnancy.' }], false), ['Do not use during pregnancy.']);
  assert.deepEqual(concisePoints([{ type: 'images', images: ['image'] }], true), []);
});

test('explanation lines preserve original text, species, doses and sentence offsets', () => {
  const text = 'Dr. Lee suspects E. coli.  The dose is 2.5 mg. Give vitamin K. Monitor closely.';
  const lines = explanationLines(text);
  assert.equal(lines.length, 4);
  assert.equal(lines.map(l => l.text).join(''), text);
  for (const line of lines) assert.equal(text.slice(line.start, line.start + line.text.length), line.text);
});

test('emphasis includes negation and prioritizes clinical terms without marking every word', () => {
  const lines = explanationLines('Diastolic pressure cannot be measured. This drug is not indicated. Metformin is first-line therapy.', 'Metformin');
  const phrases = lines.map(l => l.marks.map(m => l.text.slice(m.start, m.end)));
  assert.deepEqual(phrases[0].sort(), ['Diastolic pressure', 'cannot be measured']);
  assert.deepEqual(phrases[1], ['is not indicated']);
  assert.deepEqual(phrases[2].sort(), ['Metformin', 'first-line therapy']);
  assert.deepEqual(explanationLines('Read the history carefully.')[0].marks, []);
});

test('high yield drops background and retains the strongest standalone reason', () => {
  const blocks = [why('This is a common disease. Symptoms vary. This patient has fever because of infection. Additional testing is sometimes needed.')];
  assert.deepEqual(concisePoints(blocks, true, true), ['This patient has fever because of infection.']);
  assert.deepEqual(concisePoints([why('The drug is widely used. The drug is contraindicated in pregnancy.')], false, true), ['The drug is contraindicated in pregnancy.']);
});
test('high yield retains context, units, and exceptions', () => {
  assert.deepEqual(concisePoints([why('Insulin shifts potassium into cells. This leads to a lower serum potassium level.')], true, true),
    ['Insulin shifts potassium into cells.', 'This leads to a lower serum potassium level.']);
  assert.deepEqual(concisePoints([why('A level of 2.5 mg/dL is abnormal. However, the result may be spurious.')], true, true),
    ['A level of 2.5 mg/dL is abnormal.', 'However, the result may be spurious.']);
});

function highlights(text, choice, stem) {
  return explanationLines(text, choice, stem).flatMap(l =>
    l.marks.map(m => [l.text.slice(m.start, m.end), m.color, m.bold]));
}

test('emphasizes the full listeriosis timing association and keeps it in pregnancy review', () => {
  const stem = 'A pregnant woman presents at 32 weeks of gestation.';
  const fact = 'Listeriosis occurs most commonly in the third trimester.';
  const blocks = [why('Listeria causes foodborne illness. ' + fact + ' Other presentations are possible.')];
  assert.deepEqual(concisePoints(blocks, true, true, stem), [fact]);
  assert.deepEqual(highlights(fact, 'Listeriosis', stem), [
    ['most commonly in the third trimester', 'pearl', true],
    ['Listeriosis', 'clinical', true],
  ]);
  assert.deepEqual(highlights('Most frequently during the 3rd trimester of pregnancy.')[0],
    ['Most frequently during the 3rd trimester of pregnancy', 'pearl', true]);
});

test('colors clinical details, time windows and exceptions without splitting thresholds', () => {
  const text = 'Unpasteurized milk is a risk. Treat within 48 hours. This is not recommended above 2.5 mg/dL.';
  assert.deepEqual(highlights(text), [
    ['Unpasteurized milk', 'clinical', true], ['within 48 hours', 'pearl', true],
    ['is not recommended', 'caution', true], ['above 2.5 mg/dL', 'pearl', true],
  ]);
  assert.equal(highlights('Blood pressure is recorded.').length, 0);
});

test('prioritizes the actual case finding while keeping emphasis sparse', () => {
  const marks = highlights('Fever, dyspnea, edema and hematuria may occur.', '', 'This patient reports hematuria.');
  assert.equal(marks[0][0], 'hematuria');
  assert.equal(marks.length, 3);
});

import { decisionPoint } from '../src/utils/ambossExplanation.mjs';

test('the main reason distinguishes a case-specific contrast from a general description', () => {
  const key = { letter: 'A', text: 'Fibrosis', explanation: [why('Fibrosis can affect older patients. Honeycombing and bibasilar crackles support pulmonary fibrosis.')] };
  const other = { letter: 'B', text: 'Asthma', explanation: [why('Asthma causes intermittent wheezing.'),
    { type: 'but', text: 'However, reversible obstruction is absent in this patient.' }] };
  const q = { stem: 'An older man has honeycombing and bibasilar crackles.', correct: 'A', choices: [key, other] };
  assert.match(decisionPoint(q, key).text, /Honeycombing and bibasilar crackles/);
  assert.match(decisionPoint(q, other).text, /reversible obstruction is absent/);
  assert.match(decisionPoint(q, other).title, /falls short/);
  other.explanation = [why('Asthma is common in children.')];
  assert.match(decisionPoint(q, other).title, /favors A/);
  assert.match(decisionPoint(q, other).text, /pulmonary fibrosis/);
});

test('choice reasoning preserves exceptions and does not invent explanations from pictures', () => {
  const key = { letter: 'A', explanation: [why('This medication is first-line therapy. Avoid it during pregnancy.')] };
  const q = { correct: 'A', choices: [key], stem: 'Select a medication.' };
  assert.match(decisionPoint(q, key).text, /Avoid it during pregnancy/);
  key.explanation = [{ type: 'images', images: ['image'] }];
  assert.match(decisionPoint(q, key).text, /figures/);
});
