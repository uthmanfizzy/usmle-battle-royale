import test from 'node:test';
import assert from 'node:assert/strict';
import { PROG_CASES, PROG_DATA, PROG_BY_ID } from '../src/hyd/prognosis/prognosisCases.js';

test('all prognosis questions have clear review text, a clickable clue and a related Q&A', () => {
  assert.equal(PROG_CASES.length, 120);
  assert.equal(new Set(PROG_CASES.map(c => c.extraFact)).size, PROG_CASES.length);
  for (const c of PROG_CASES) {
    const [q, a] = c.extraFact.split('? ');
    assert.ok(q && a && !a.includes('?'), c.id);
    assert.notEqual(q + '?', c.s.replaceAll('**', ''), c.id);
    assert.equal(c.x.split('. ').length, 2, c.id);
    assert.equal(c.w[c.s.split('**')[1]], c.x.split('. ')[0] + '.', c.id);
    assert.equal(Object.keys(c.wrong).length, 3, c.id);
    assert.ok(!Object.hasOwn(c.wrong, c.a), c.id);
  }
});

test('mixed blocks preserve system review content and identifiers', () => {
  assert.equal(PROG_DATA.all.cases.length, PROG_CASES.length);
  for (const c of PROG_DATA.all.cases) {
    assert.equal(c.extraFact, PROG_BY_ID[c.id].extraFact);
    assert.equal(c.x, PROG_BY_ID[c.id].x);
  }
});
