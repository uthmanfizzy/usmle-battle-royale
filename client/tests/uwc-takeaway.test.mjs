import assert from 'node:assert/strict';
import test from 'node:test';
import { relatedTakeaways, takeaway, takeawayRows } from '../src/hyd/uwc/takeaway.mjs';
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

test('pancreatic body and head tumors point to each other, then chronic pancreatitis', () => {
  const cards = id => relatedTakeaways(UWC_GASTRO_CASES.find(c => c.id === id), UWC_GASTRO_CASES);
  const [head, chronic] = cards('uwc_gi035');
  assert.match(head.cue, /painless jaundice/);
  assert.match(head.answer, /head tumor/);
  assert.match(chronic.answer, /Chronic pancreatitis/);
  assert.match(cards('uwc_gi001')[0].answer, /body or tail/);
});

test('alternative scenarios only pair with their original option letters', () => {
  const c = { ...UWC_GASTRO_CASES[1], ok: { A: 'Another scenario', B: 'Current case', D: 'Missing' } };
  const orig = { options: ['Alternative', 'Correct'], correct: 'B' };
  assert.deepEqual(relatedTakeaways({ ...c, orig }, []), [{ cue: 'Another scenario', answer: 'Alternative' }]);
  assert.ok(!relatedTakeaways(c, []).some(p => p.cue === c.ok.A));
});

test('follow-up cards keep exceptions and never turn rule-outs into positive cues', () => {
  const c = { id: '1', tag: 'Hypertension', a: 'A', wrong: { Pregnancy: 'This alternative does not fit the findings.' }, hy: [] };
  const other = { id: '2', tag: 'Pregnancy', s: '**Pregnant** patient.', a: 'ACE inhibitors', ask: 'Which drugs should be avoided?' };
  const [point] = relatedTakeaways(c, [c, other]);
  assert.match(point.ask, /avoided/);
  assert.deepEqual(relatedTakeaways(c, [c]), [{ comparison: 'Pregnancy', text: c.wrong.Pregnancy }]);
});

test('every Medworld Concise case has a readable follow-up', async () => {
  for (const system of ['nephro', 'endo', 'pulm', 'repro', 'immuno', 'cardio', 'hemonc', 'micro', 'psych', 'neuro', 'gastro', 'msk']) {
    const data = await import('../src/hyd/uwc/' + system + '.js');
    const cases = data['UWC_' + system.toUpperCase() + '_CASES'];
    for (const c of cases) {
      const related = relatedTakeaways(c, cases);
      assert.ok(related.length, c.id);
      for (const point of related) {
        assert.ok(takeawayRows(point).some(row => row.lead || row.key), c.id);
        assert.doesNotMatch(JSON.stringify(point), /\*\*|\|/, c.id);
      }
    }
  }
});
