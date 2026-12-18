import test from 'node:test';
import assert from 'node:assert/strict';
import { optionDisplay } from './optionDisplay.js';
import labels from './optionLabels.json' with { type: 'json' };

test('review-only explanations are removed without modifying the original or answer order', () => {
  const source = Object.freeze(['Iron','Niacin (B3)','Folate','Calcium']);
  assert.deepEqual(optionDisplay(source), ['Iron','Niacin','Folate','Calcium']);
  assert.equal(source[1], 'Niacin (B3)');
  assert.equal(optionDisplay(['Iron','Calcium','Folate','Niacin (B3)'])[3], 'Niacin');
});

test('parallel options and abbreviations reduce extreme differences in length', () => {
  const input = ['Heparin-induced thrombocytopenia','ITP','TTP','DIC'];
  const output = optionDisplay(input);
  assert.deepEqual(output, ['HIT','ITP','TTP','DIC']);
  assert.deepEqual(optionDisplay(input.slice().reverse()).reverse(), output);
  const thyroid = optionDisplay(['Secondary hyperparathyroidism','Primary','Tertiary','Hypoparathyroidism']);
  assert.equal(thyroid[1], 'Primary hyperparathyroidism');
});

test('preserves formulas, clinical qualifiers, and unseen choices', () => {
  for (const label of ['Na − (Cl + HCO3)', 'RPF / (1 − hematocrit)', 'Drug (5 mg twice daily)', 't(14;18) BCL2']) {
    assert.equal(optionDisplay([label,'B','C','D'])[0],label);
  }
  assert.equal(optionDisplay(['Myocardial infarction (1–3 days old)','B'])[0], '1–3-day-old myocardial infarction');
  assert.equal(optionDisplay(['A','Neostigmine (with glycopyrrolate)','B'])[1], 'Neostigmine with glycopyrrolate');
});

test('never collapses distinct choices or guesses new parenthetical meanings', () => {
  for (const [source, short] of Object.entries(labels)) {
    assert.ok(short.trim());
    assert.deepEqual(optionDisplay([source,short]),[source,short]);
  }
  assert.equal(optionDisplay(['Unknown (variant)','Other'])[0], 'Unknown (variant)');
});
