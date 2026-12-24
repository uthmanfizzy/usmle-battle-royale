import test from 'node:test';
import assert from 'node:assert/strict';
import { UWC_NEURO_CASES, UWC_NEURO_BY_ID } from './neuro.js';
import { PAPERS } from '../pastStep1/index.js';

test('every neurology explanation has standalone follow-ups from other cases or recalls', () => {
  const sources = new Set(UWC_NEURO_CASES.map(c => c.src));
  const papers = new Map(PAPERS.map(p => [p.id, p.count]));
  for (const c of UWC_NEURO_CASES) {
    assert.ok(c.tested?.length, c.id);
    assert.deepEqual(UWC_NEURO_BY_ID[c.id].tested, c.tested);
    const seen = new Set();
    let reachedMedWorld = false;
    for (const [text, ref] of c.tested) {
      assert.match(text, /^[^?]+\? \S.+$/, c.id);
      assert.ok(!seen.has(text), c.id);
      seen.add(text);
      if (ref.startsWith('MW:')) {
        reachedMedWorld = true;
        assert.notEqual(ref.slice(3), c.src);
        assert.ok(sources.has(ref.slice(3)), ref);
      } else {
        assert.ok(!reachedMedWorld, 'Past USMLE comes first');
        const [, paper, index] = ref.match(/^PU:(s1-.+)-(\d+)$/) || [];
        assert.ok(Number(index) < papers.get(paper), ref);
      }
    }
  }
});
