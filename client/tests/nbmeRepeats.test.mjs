import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { generateRepeats } from '../scripts/nbmeRepeats.mjs';
import { formOf, repeatCoverage } from '../src/data/nbme/repeatCoverage.mjs';

const data = name => JSON.parse(readFileSync(new URL('../src/data/nbme/' + name + '.json', import.meta.url)));
const index = data('stepOneRepeats');

test('repeat index covers all numbered Step 1 forms and uses only forward, distinct pairs', () => {
  assert.deepEqual(generateRepeats(), index);
  const counts = Object.entries(data('stepOneConcepts').forms).filter(([form]) => Number(form));
  assert.deepEqual(index.forms, Object.fromEntries(counts));
  const seen = new Set();
  for (const [from, to, kind, name] of index.pairs) {
    assert.ok(formOf(from) < formOf(to));
    assert.ok(!seen.has(from + ':' + to));
    seen.add(from + ':' + to);
    if (kind === 'fact') assert.ok(name);
  }
});

test('links drug mechanisms across changed vignettes without counting other drugs or other asks', () => {
  const find = (a,b) => index.pairs.find(([from,to]) => from === a && to === b);
  assert.match(find('1/b3-q36', '22/b1-q21')[3], /Fluorouracil/);
  assert.match(find('2/b4-q30', '30/b4-q46')[3], /Cyclosporine/);
  assert.ok(!find('1/b3-q36', '11/b4-q49')); // methotrexate
  assert.ok(!find('4/b3-q13', '7/b4-q01')); // cisplatin target vs toxicity
  assert.ok(!find('20/b1-q06', '33/b1-q11')); // absolute vs relative risk reduction
});

test('counts later questions once and keeps unmatched forms in the denominator', () => {
  const fixture = { forms: { 1: 2, 2: 2, 11: 3, 20: 4 }, pairs: [
    ['1/a','11/b','fact','Idea'], ['2/c','11/b','same',''], ['11/d','20/e','similar',''],
  ] };
  const all = repeatCoverage(fixture);
  assert.equal(all.total, 9);
  assert.equal(all.rows.length, 2);
  assert.equal(all.byForm[0].count, 0);
  assert.deepEqual(all.counts, { same: 1, similar: 1, fact: 0 });
  assert.equal(repeatCoverage(fixture, '1', '11').counts.fact, 1);
  const subset = repeatCoverage(fixture, 'through-2');
  assert.equal(subset.total, 7);
  assert.equal(subset.rows[0].sources.length, 2);
  assert.equal(subset.rows.length, 1);
  assert.equal(repeatCoverage(fixture, '2', '20').rows.length, 0);
});

test('every form breakdown agrees with individual selection and aggregate', () => {
  for (const earlier of ['any','1','through-19','through-24','through-30']) {
    const { byForm, rows, total } = repeatCoverage(index, earlier);
    assert.equal(byForm.reduce((n,f) => n + f.count,0), rows.length);
    assert.equal(byForm.reduce((n,f) => n + f.total,0), total);
    for (const { form, count } of byForm) {
      assert.equal(repeatCoverage(index, earlier, String(form)).rows.length, count);
    }
  }
});

test('study ranges count only questions that appeared before the test range', () => {
  const { rows, total } = repeatCoverage(index, 'through-24', '25-30');
  assert.equal(total, 1197);
  assert.ok(rows.length > 0);
  for (const row of rows) {
    assert.ok(formOf(row.to) >= 25 && formOf(row.to) <= 30);
    assert.ok(row.sources.every(s => formOf(s.from) <= 24));
  }
});
