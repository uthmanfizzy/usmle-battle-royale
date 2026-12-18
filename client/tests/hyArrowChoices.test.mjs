import test from 'node:test';
import assert from 'node:assert/strict';
import hyArrows from '../../server/hyarrows/index.js';
import { arrowChoices } from '../src/components/hyArrowChoices.mjs';

test('each HY Arrows scenario has four legal, distinct patterns with one answer', () => {
  for (const q of hyArrows.BANK) {
    const answer = q.rows.map(r => r.arrow);
    const choices = arrowChoices(q);
    assert.equal(choices.length, 4, q.id);
    assert.equal(new Set(choices.map(c => c.join(''))).size, 4, q.id);
    assert.equal(choices.filter(c => c.join('') === answer.join('')).length, 1, q.id);
    for (const c of choices) {
      assert.equal(c.length, answer.length, q.id);
      assert.ok(c.every(a => q.arrows.includes(a)), q.id);
    }
    answer.forEach((a, i) => assert.equal(choices.filter(c => c[i] === a).length, 2, q.id));
  }
});
