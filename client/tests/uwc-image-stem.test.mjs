import test from 'node:test';
import assert from 'node:assert/strict';
import { withSourceImage } from '../src/hyd/uwc/imageStem.mjs';
import batchC from '../src/hyd/uwc/gastroC.js';
import batchI from '../src/hyd/uwc/gastroI.js';
import batchJ from '../src/hyd/uwc/gastroJ.js';

const cases = [...batchI, ...batchJ].filter(c => c.requiresFigure);
const baby = cases.find(c => c.src === 'MWGI-296');
const images = ['contrast.png'];
const imageStem = 'A 3-month-old boy is evaluated because of fussiness and abdominal distension. A contrast study is performed and shown in the image below:\nWhich of the following is the most likely cause of this patient’s condition?';

test('MWGI-296 leaves interpretation to the student and retains review notes', () => {
  const q = withSourceImage(baby, { images, imageStem });
  assert.equal(q.s, 'A **3-month-old boy** presents with **fussiness and abdominal distension**. A **contrast study** is shown below.');
  assert.equal(q.ask, 'What is the most likely cause of this patient’s condition?');
  assert.match(q.w['contrast study'], /narrow rectosigmoid/);
  assert.equal(q.a, baby.a);
  assert.equal(q.x, baby.x);
});

test('known image cases have neutral local stems and require their figures', () => {
  assert.deepEqual(cases.map(c => c.src), ['MWGI-265','MWGI-266','MWGI-296','MWGI-300','MWGI-302']);
  for (const c of cases) {
    assert.doesNotMatch(c.s, /portal and splenic|step D|rectosigmoid|blood-filled|spleen/i);
    assert.equal(withSourceImage(c, { images: [] }), null);
    for (const key of Object.keys(c.w)) assert.ok(c.s.includes('**' + key + '**'), key);
  }
});

test('an image prompt and its lead-in can never inherit an added interpretation', () => {
  for (const id of ['uwc_mi005', 'uwc_ca101', 'uwc_np077']) {
    const c = { id, s: 'The arrow points to **B**, the answer.', w: { B: 'Answer' }, ask: 'Why is it B?' };
    const q = withSourceImage(c, { images, imageStem: 'Examine the diagram. Which structure is indicated?' });
    assert.equal(q.s, 'Examine the diagram.');
    assert.equal(q.ask, 'Which structure is indicated?');
    assert.equal(withSourceImage(c, { images }), null);
    assert.equal(withSourceImage(c, { images: [] }), c);
  }
});

test('preserve explicit source findings, negatives, values and nonstandard prompts', () => {
  const source = 'CT shows no hemorrhage.\nA | B\n1.2 | 3.4\nIdentify the affected vessel.';
  const q = withSourceImage({ s: 'Stroke', ask: 'Wrong prompt' }, { images, imageStem: source });
  assert.equal(q.s, source);
  assert.equal(q.ask, '');
});

test('MWGI-089 uses the short game stem even when the original repeats text after the question', () => {
  const c = batchC.find(item => item.src === 'MWGI-089');
  const tail = 'Blood pressure is 140/90 mm Hg. BMI is 38. Ultrasound shows multiple gallstones.';
  const orig = { images: ['specimen.png'], imageStem: tail + ' What causes these gallstones? ' + tail,
    options: ['More bilirubin', c.a], correct: 'B' };
  const q = withSourceImage({ ...c, orig }, orig);
  assert.equal(q.orig, orig);
  assert.ok((q.s + ' ' + q.ask).split(/\s+/).length <= 35);
  assert.match(q.s, /BMI 38/);
  assert.match(q.s, /postprandial RUQ pain/);
  assert.equal(q.s.match(/multiple gallstones/g)?.length, 1);
  assert.doesNotMatch(q.s, /pressure|yellow|cholesterol|\?/i);
  assert.match(q.ask, /mechanism.*gallstones\?$/);
  assert.match(q.w['cholecystectomy specimen'], /yellow/);
  assert.equal(withSourceImage(c, { images: [] }), null);
});

test('long illustrated originals lose boilerplate and repeated text across subjects', () => {
  const finding = 'A chest x-ray shows no pleural effusion.';
  const source = 'A 45-year-old man comes to the emergency department because of a 3-day history of chest pain. He has no history of asthma. His blood pressure is 100/60 mm Hg, pulse is 110/min and respiratory rate is 24/min. Physical examination reveals wheezing. ' + finding + ' Which of the following structure is compressed?';
  for (const imageStem of [source, source + ' ' + finding, source + '\n' + source]) {
    const q = withSourceImage({ s: 'Do not reveal the diagnosis', w: { wheezing: 'Review only' } }, { images, imageStem });
    assert.equal(q.s, 'A 45-year-old man has 3 days of chest pain. No history of asthma. BP 100/60 mm Hg, HR 110/min and RR 24/min. Exam: **wheezing**. ' + finding);
    assert.equal(q.ask, 'Which structure is compressed?');
  }
});

test('an additional finding after a question survives shortening', () => {
  const imageStem = 'Which vessel is affected? BP remains 120/80 mm Hg. The CT shows no bleeding.';
  const q = withSourceImage({}, { images, imageStem });
  assert.equal(q.s, imageStem);
});
