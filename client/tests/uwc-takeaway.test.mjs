import assert from 'node:assert/strict';
import test from 'node:test';
import { takeaway } from '../src/hyd/uwc/takeaway.mjs';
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
  assert.equal(takeaway({ s: 'No **fever** but **joint pain**.', tag: 'Arthritis' }, 'Arthritis').cue, '“joint pain”');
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
