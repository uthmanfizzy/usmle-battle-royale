import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { rankConcepts } from '../src/data/nbme/rankConcepts.mjs';

const load = name => JSON.parse(readFileSync(new URL('../src/data/nbme/' + name + '.json', import.meta.url)));
const index = load('stepOneConcepts');
const review = load('conceptReview');

test('every repeated concept has a unique short review question and a subject', () => {
  assert.deepEqual(Object.keys(review).sort(), index.entries.map(e => e.name).sort());
  const questions = new Set();
  for (const { question, answer, subject, system } of Object.values(review)) {
    assert.ok(question.endsWith('?') && question.length <= 150, question);
    assert.ok(answer.trim() && answer.length <= 110, answer);
    assert.ok(subject && (system === null || system.length));
    questions.add(question);
  }
  assert.equal(questions.size, index.entries.length);
});

test('rankings preserve concept order and count distinct questions per category and form', () => {
  const original = rankConcepts(index.entries, review, 'concept');
  assert.deepEqual(original.rows.map(e => e.name), index.entries.map(e => e.name));
  for (const mode of ['subject', 'system']) {
    for (const filter of ['', '18', '33', 'free120-old', 'free120-new']) {
      const { rows, covered } = rankConcepts(index.entries, review, mode, filter);
      assert.ok(covered > 0 && covered <= (filter ? index.forms[filter] : index.matched));
      if (!filter && mode === 'subject') assert.equal(covered, index.matched);
      let previous = Infinity;
      for (const row of rows) {
        assert.ok(row.count <= previous);
        previous = row.count;
        const keys = new Set();
        for (const child of row.children) {
          assert.equal(child.card[mode], row.name);
          for (const [form, ids] of Object.entries(child.refs)) {
            if (filter) assert.equal(form, filter);
            ids.forEach(id => keys.add(form + '/' + id));
          }
        }
        assert.equal(row.count, keys.size);
      }
    }
  }
});

test('microbiology combines all microbiology concepts with antimicrobial pharmacology and deduplicates references', () => {
  const { rows, covered } = rankConcepts(index.entries, review, 'microbiology');
  const expected = index.entries.filter(e => review[e.name].subject === 'Microbiology' ||
    review[e.name].microbiology === 'Antimicrobials');
  assert.deepEqual(rows.map(r => r.name), expected.map(e => e.name));
  const refs = new Set(expected.flatMap(e => Object.entries(e.refs).flatMap(([form, ids]) =>
    ids.map(id => form + '/' + id))));
  assert.equal(covered, refs.size);
  assert.equal(rows.find(r => r.name === 'Metronidazole').card.subject, 'Pharmacology');
  assert.equal(rows.find(r => r.name === 'Malaria').card.microbiology, 'Parasites');
  assert.equal(rows.find(r => r.name === 'Tuberculosis').card.microbiology, 'Bacteria');
  assert.equal(rows.find(r => r.name === 'Hepatitis B').card.microbiology, 'Viruses');
  assert.equal(rows.find(r => r.name === 'Histoplasmosis').card.microbiology, 'Fungi');
});

test('microbiology filters intersect with each form and recalculate ranks and coverage', () => {
  for (const group of ['Bacteria', 'Viruses', 'Fungi', 'Parasites', 'Antimicrobials']) {
    for (const form of Object.keys(index.forms)) {
      const { rows, covered } = rankConcepts(index.entries, review, 'microbiology', form, group);
      const matches = index.entries.filter(e => review[e.name].microbiology === group && e.refs[form]);
      assert.equal(rows.length, matches.length);
      assert.equal(covered, new Set(matches.flatMap(e => e.refs[form])).size);
      rows.forEach((row, i) => {
        assert.equal(row.rank, i + 1);
        assert.equal(row.card.microbiology, group);
        assert.deepEqual(Object.keys(row.refs), [form]);
        assert.equal(row.count, row.refs[form].length);
        if (i) assert.ok(rows[i - 1].count >= row.count);
      });
    }
  }
});
