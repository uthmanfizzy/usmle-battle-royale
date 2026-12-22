import test from 'node:test';
import assert from 'node:assert/strict';
import { ANAT_CASES, ANAT_DATA, ANAT_BY_ID } from '../src/hyd/anatomy/anatomyCases.js';

test('all anatomy cases include a clue note, explanation and separate related Q&A', () => {
  assert.equal(ANAT_CASES.length, 240);
  assert.equal(new Set(ANAT_CASES.map(c => c.id)).size, 240);
  for (const c of ANAT_CASES) {
    const [question, answer] = c.extraFact.split('? ');
    assert.ok(question && answer && !answer.includes('?'), c.id);
    assert.notEqual(question + '?', c.s.replaceAll('**', ''), c.id);
    assert.ok(c.x.includes('. ') && c.x.endsWith('.'), c.id);
    assert.ok(c.x.startsWith(c.w[c.s.split('**')[1]]), c.id);
    assert.equal(Object.keys(c.wrong).length, 3, c.id);
    assert.ok(!Object.hasOwn(c.wrong, c.a), c.id);
    assert.equal(ANAT_BY_ID[c.id].extraFact, c.extraFact);
  }
});

test('mixed and regional blocks retain the same review material', () => {
  const mixed = ANAT_DATA.all.cases;
  assert.equal(mixed.length, ANAT_CASES.length);
  for (const c of mixed) {
    assert.equal(c.extraFact, ANAT_BY_ID[c.id].extraFact);
    assert.equal(c.x, ANAT_BY_ID[c.id].x);
  }
});

test('great toe and medial ankle landmarks are distinguished', () => {
  const c = ANAT_CASES.find(c => c.s.includes('top of the great toe'));
  assert.equal(c.a, 'L5');
  assert.match(c.extraFact, /L4.*medial ankle/);
});
