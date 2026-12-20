import assert from 'node:assert/strict';
import test from 'node:test';
import { UWC_GASTRO_CASES, UWC_GASTRO_BY_ID } from '../src/hyd/uwc/gastro.js';
import { gastroFacts } from '../src/hyd/uwc/gastroFacts.js';

test('each Gastro explanation has its own additional testing point in both case lookups', () => {
  assert.deepEqual(Object.keys(gastroFacts).sort(), UWC_GASTRO_CASES.map(c => c.src).sort());
  const seen = new Set();
  for (const c of UWC_GASTRO_CASES) {
    assert.ok(c.extraFact?.trim(), c.src);
    assert.equal(c.extraFact, gastroFacts[c.src]);
    assert.equal(UWC_GASTRO_BY_ID[c.id].extraFact, c.extraFact);
    assert.ok(!seen.has(c.extraFact) && ![c.x, ...c.hy].includes(c.extraFact), c.src);
    seen.add(c.extraFact);
  }
});

test('each related USMLE section opens with a question and explains its points in words', () => {
  for (const { id, extraFact, tested } of UWC_GASTRO_CASES) {
    assert.match(extraFact, /^[^?]+\? \S.+[.!]$/, id);
    assert.ok(tested?.length, id);
    for (const [fact, ...refs] of tested) {
      assert.doesNotMatch(fact, /[↑↓→]/, id);
      assert.equal(fact.split('**').length % 2, 1, id);
      assert.ok(refs.length && refs.every(ref => /^[A-Z0-9]+:.+/.test(ref)), id);
    }
  }
});
