import assert from 'node:assert/strict';
import test from 'node:test';
import { takeaway, takeawayRows } from '../src/hyd/uwc/takeaway.mjs';
import { UWC_GASTRO_CASES } from '../src/hyd/uwc/gastro.js';

test('links a highlighted clue to the keyed answer and keeps the focus of a mechanism question', () => {
  const c = { s: 'A **child** with **joint pain** and **purpura**.', tag: 'IgA vasculitis',
    ask: 'Which mechanism?', w: { purpura: 'IgA vasculitis affects small vessels.' } };
  const result = takeaway(c, 'Immune complex deposition');
  assert.match(result.cue, /purpura/);
  assert.equal(result.ask, c.ask);
  assert.equal(result.answer, 'Immune complex deposition');
  assert.equal(takeaway(c, 'IgA vasculitis').ask, null);
});

test('negated fragments and contraindications do not become positive treatment cues', () => {
  assert.equal(takeaway({ s: 'No **fever** but **joint pain**.', tag: 'Arthritis' }, 'Arthritis').cue, 'joint pain');
  assert.match(takeaway({ id: 'uwc_im041' }, 'Captopril').text, /avoid ACE inhibitors/);
  assert.match(takeaway({ id: 'uwc_mi079' }, 'Abacavir').text, /rules out abacavir/);
});

test('Gastro cases have a concise cue with no exposed formatting markers', () => {
  for (const c of UWC_GASTRO_CASES) {
    const point = takeaway(c, c.a);
    assert.ok(point.text || (point.cue && point.answer === c.a), c.id);
    assert.doesNotMatch(point.cue || point.text, /\*\*/);
  }
});

test('filtration fraction recalls the calculation rather than the value alone', () => {
  const { text } = takeaway({ id: 'uwc_np185' }, '20%');
  assert.match(text, /divide GFR by renal plasma flow/);
  assert.match(text, /100 ÷ 500 gives 20%/);
});

test('vitamin E recall separates diagnostic clues from the cause of malabsorption', () => {
  const c = UWC_GASTRO_CASES.find(c => c.src === 'MWGI-171');
  assert.deepEqual(takeawayRows(takeaway(c, c.a)), [
    { lead: 'Ataxia + loss of vibration sense + hemolytic anemia', key: 'Vitamin E deficiency' },
    { lead: 'Cause of fat malabsorption', key: 'Impaired hepatic bile acid secretion' },
  ]);
});

test('each teaching sentence has its own row, keeping decimals and abbreviations intact', () => {
  const rows = takeawayRows(takeaway({ id: 'uwc_np105' }, '20%'));
  assert.equal(rows.length, 2);
  assert.match(rows[1].lead, /0.1 ÷ 0.5 = 0.2\./);
  assert.equal(takeawayRows({ text: 'E. coli causes infection. Treat promptly.' }).length, 2);
});

test('direct answers fit one row and exception wording stays visible', () => {
  const c = { s: '**Purpura**', ask: 'Diagnosis?', tag: 'IgA vasculitis' };
  assert.deepEqual(takeawayRows(takeaway(c, c.tag)), [{ lead: 'Purpura', key: c.tag }]);
  const ask = 'Which medication should be avoided?';
  const rows = takeawayRows({ cue: 'Pregnancy', ask, answer: 'Lisinopril' });
  assert.equal(rows[1].lead, ask);
  assert.equal(rows[2].key, 'Lisinopril');
  assert.equal(takeawayRows({ ask: 'What is the most likely cause?', answer: 'Hypoxia' })[0].lead, 'Cause');
});
