import test from 'node:test';
import assert from 'node:assert/strict';
import { sentences, explanationLines } from './explanation.js';
import facts from './reviewFacts.json' with { type: 'json' };

test('sentence breaks preserve organisms, abbreviations, vitamins and decimal values', () => {
  const lines = ['E. coli grows here.', 'Consider S. aureus, e.g. in abscesses.', 'The ratio is 0.35.', 'Check vitamin D.', 'Then compare.'];
  assert.deepEqual(sentences(lines.join(' ')), lines);
});

test('all supplemental entries resolve to a fact and a valid context', () => {
  for (const [id, entries] of Object.entries(facts.papers)) {
    assert.match(id, /^s1-/);
    for (const entry of entries.filter(Boolean)) {
      const [index, kind] = entry;
      assert.ok(facts.facts[index]?.trim());
      assert.ok([0, 1, 2].includes(kind));
    }
  }
});

test('short recalls work with and without the supplement and keep their original fields', () => {
  const q = Object.freeze({ q: 'Which structure?', why: 'A useful landmark.', o: ['A', 'B'], a: 1, s: 'Anatomy' });
  const data = { papers: { 's1-test': [[0, 2]] }, facts: ['Another option has a different location.'] };
  assert.ok(explanationLines(q, 's1-test-0').length >= 3);
  const lines = explanationLines(q, 's1-test-0', data);
  assert.equal(lines.length, 3);
  assert.match(lines[2], /Compare with another option/);
  assert.deepEqual(explanationLines({ ...q, why: 'One. Two. Three.' }, 's1-test-0', data), ['One.', 'Two.', 'Three.']);
});
