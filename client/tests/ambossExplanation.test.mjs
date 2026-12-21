import test from 'node:test';
import assert from 'node:assert/strict';
import { concisePoints } from '../src/utils/ambossExplanation.mjs';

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
