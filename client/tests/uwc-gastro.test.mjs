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

test('every sourced note is a brief question and answer with known references', () => {
  for (const { id, extraFact, tested } of UWC_GASTRO_CASES) {
    assert.match(extraFact, /^[^?]+\? \S.+[.!]$/, id);
    assert.ok(tested?.length, id);
    for (const [fact, ...refs] of tested) {
      assert.match(fact, /^[^?]+\? [^?]+[.!]$/, id);
      assert.ok(fact.split(/\s+/).length <= 20, id);
      assert.doesNotMatch(fact, /[↑↓→]/, id);
      assert.equal(fact.split('**').length % 2, 1, id);
      assert.ok(refs.length && refs.every(ref => /^(PU|MW|AQB|A200|MRX|MB):.+/.test(ref)), id);
    }
  }
});

test('quick review starts with a short Q&A and groups Past USMLE before other notes', () => {
  for (const { id, tested } of UWC_GASTRO_CASES) {
    const quick = tested[0][0];
    assert.match(quick, /^[^?]+\? [^?]+\.$/, id);
    assert.ok(quick.split(/\s+/).length <= 20, id);
    const past = tested.map(([, ...refs]) => refs.some(ref => ref.startsWith('PU:')));
    assert.deepEqual(past, [...past].sort().reverse(), id);
  }
});
