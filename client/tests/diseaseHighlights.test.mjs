import test from 'node:test';
import assert from 'node:assert/strict';
import { HY_RAPID_BANKS, hyRapidItems } from '../src/hyd/rapid/hyfun.js';
import { diseasePointRuns } from '../src/hyd/rapid/diseases/highlights.mjs';

const marked = line => diseasePointRuns(line).filter(run => run.highlight).map(run => run.text);

test('diverticulosis highlights the layers, location and absence of inflammation', () => {
  const question = hyRapidItems('diseases', 'gi').find(q => q.from === 'gi_diverticulosis');
  assert.deepEqual(question.hy.map(marked), [
    ['Mucosa and submucosa', 'through muscle'],
    ['outpouchings', 'sigmoid'],
    ['Bleeding', 'without inflammation'],
  ]);
});

test('preserve wording, keep emphasis selective and avoid generic terms', () => {
  assert.deepEqual(marked('Disease, diagnosis, prognosis and release.'), []);
  assert.deepEqual(marked('ST elevation in V1.'), ['ST elevation']);
  for (const system of HY_RAPID_BANKS.diseases) {
    for (const item of hyRapidItems('diseases', system.id)) {
      for (const point of item.hy) {
        assert.equal(diseasePointRuns(point).map(run => run.text).join(''), point);
        assert.ok(marked(point).length <= 2);
      }
    }
  }
});
