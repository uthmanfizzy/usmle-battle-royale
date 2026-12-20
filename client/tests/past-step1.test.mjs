import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';
import { findDuplicates } from '../scripts/step1Duplicates.mjs';
import { uniqueQuestions, bankProgress, loadBlock } from '../src/hyd/pastStep1/unique.js';
import aliases from '../src/hyd/pastStep1/duplicates.json' with { type: 'json' };

test('Step 1 index covers each source once and every alias points to a retained question', async t => {
  const vite = await createServer({ configFile: false, server: { middlewareMode: true, ws: false, watch: null } });
  t.after(() => vite.close());
  const { PAPERS } = await vite.ssrLoadModule('/src/hyd/pastStep1/index.js');
  assert.deepEqual(await findDuplicates(PAPERS), aliases, 'Run node scripts/step1Duplicates.mjs in client');
  const keys = new Set(uniqueQuestions(PAPERS).map(r => r.key));
  for (const key of Object.values(aliases).filter(k => k.startsWith('s1-'))) assert.ok(keys.has(key));
  assert.equal(keys.size + Object.keys(aliases).filter(k => k.startsWith('s1-')).length, PAPERS.filter(p => p.step === 1).reduce((n, p) => n + p.count, 0));
});

test('Step 2 CK Qbank keeps every question once and never folds into Step 1', async t => {
  const vite = await createServer({ configFile: false, server: { middlewareMode: true, ws: false, watch: null } });
  t.after(() => vite.close());
  const { PAPERS } = await vite.ssrLoadModule('/src/hyd/pastStep1/index.js');
  const step2 = PAPERS.filter(p => p.step === 2);
  const keys = new Set(uniqueQuestions(PAPERS, aliases, 2).map(r => r.key));
  const copies = Object.entries(aliases).filter(([k]) => k.startsWith('s2-'));
  assert.ok(copies.length > 0);
  for (const [copy, kept] of copies) {
    assert.ok(kept.startsWith('s2-') && keys.has(kept), copy + ' -> ' + kept);
    assert.ok(!keys.has(copy));
  }
  assert.equal(keys.size + copies.length, step2.reduce((n, p) => n + p.count, 0));
  // Every reviewed pair names real questions.
  const load = {};
  for (const p of step2) load[p.id] = await p.load();
  const get = key => { const p = step2.find(p => /^\d+$/.test(key.slice(p.id.length + 1)) && key.startsWith(p.id + '-')); return p && load[p.id][+key.slice(p.id.length + 1)]; };
  for (const [copy, kept] of copies) assert.ok(get(copy) && get(kept), copy);
});

test('matches shuffled repeats and rewording while protecting clinical differences', async () => {
  const q = { q: 'Alkaline urine and a staghorn stone. Organism?', o: ['Proteus', 'Other'], a: 0 };
  const items = [q, { ...q, o: q.o.slice().reverse(), a: 1 },
    { ...q, q: 'Staghorn stone and alkaline urine. Most likely organism?' },
    { ...q, img: 'a.jpg' }, { ...q, img: 'b.jpg' },
    ...['not', 'first', '2', '3'].map(word => ({ ...q, q: word + ' ' + q.q }))];
  const paper = { step: 1, id: 'x', count: items.length, load: async () => items };
  // Each exam is matched on its own: y repeats x word for word but stays in its own Qbank.
  assert.deepEqual(await findDuplicates([paper, { ...paper, id: 'y', step: 2 }], {}),
    { 'x-1': 'x-0', 'x-2': 'x-0', 'y-1': 'y-0', 'y-2': 'y-0' });
  assert.deepEqual(await findDuplicates([paper], { 'x-5': 'x-1' }), { 'x-1': 'x-0', 'x-2': 'x-0', 'x-5': 'x-0' });
});

test('blocks preserve source ids and skip completed copies without losing missed questions', async () => {
  let loads = 0;
  const paper = { step: 1, id: 'x', count: 4, load: async () => { loads++; return [{}, {}, {}, {}]; } };
  const copies = { 'x-2': 'x-1' };
  const refs = uniqueQuestions([paper, { step: 2, count: 3 }], copies);
  const { unseen, missed } = bankProgress(refs, { 'x-2': 0 }, copies);
  assert.deepEqual(missed.map(r => r.key), ['x-1']);
  assert.deepEqual((await loadBlock(unseen)).map(q => q.originalId), ['x-0', 'x-3']);
  assert.equal(loads, 1);
  assert.equal(bankProgress(refs, { 'x-1': 1, 'x-2': 0 }, copies).missed.length, 0);
});
