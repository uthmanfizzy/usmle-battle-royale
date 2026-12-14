import { after, test } from 'node:test';
import { existsSync } from 'node:fs';
import assert from 'node:assert/strict';
import { createServer } from 'vite';

const vite = await createServer({
  configFile: false, appType: 'custom',
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
});
after(() => vite.close());
const { bankLoaders } = await vite.ssrLoadModule('/src/hyd/banks/loaders.js');
const { strongLookalikes } = await vite.ssrLoadModule('/src/hyd/strongOptions.js');
const { CMS_FORMS, LETTERS, NBME_FORMS, SECONDS_PER_QUESTION } = await vite.ssrLoadModule('/src/data/nbme/index.js');
const { PAPERS } = await vite.ssrLoadModule('/src/hyd/pastStep1/index.js');

test('study catalogues can be read without evaluating questions', () => {
  const loaded = [...vite.moduleGraph.idToModuleMap.values()].filter(m => m.ssrModule).map(m => m.id);
  for (const id of loaded) {
    assert.doesNotMatch(id, /\/src\/(hyd\/banks\/(?!loaders)|hyd\/pastStep1\/(?!index)|data\/nbme\/(?!index))/);
  }
});

test('knowledge gaps fetch only the paper and bank with missing text', async t => {
  const { loadGaps } = await vite.ssrLoadModule('/src/gaps/gaps.js');
  const storage = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: { getItem: () => null } });
  t.after(() => {
    if (storage) Object.defineProperty(globalThis, 'localStorage', storage);
    else delete globalThis.localStorage;
  });
  t.mock.method(globalThis, 'fetch', async () => Response.json({ fa: [
    { mode: 'past_usmle', id: 's2-2023-07-28-0' },
    { mode: 'hy_pathology', id: 'pa_lems' },
    { mode: 'hy_diseases', id: 'example', q: 'Supplied by server' },
  ] }));
  const { items } = await loadGaps();
  assert.ok(items[0].q && items[0].a);
  assert.equal(items[1].a, 'Lambert-Eaton myasthenic syndrome');
  assert.equal(items[2].q, 'Supplied by server');
  const loaded = [...vite.moduleGraph.idToModuleMap.values()].filter(m => m.ssrModule).map(m => m.id);
  assert.ok(!loaded.some(id => id.endsWith('/banks/diseases.js') || id.endsWith('/pastStep1/step2July2023.js')));
});

test('each independent bank resolves the choices, comparisons and names needed for review', async () => {
  const keys = new Set();
  for (const [mode, load] of Object.entries(bankLoaders)) {
    const { default: bank } = await load();
    assert.equal(bank.mode, mode);
    for (const key of [bank.seenKey, bank.setupKey]) {
      assert.ok(key && !keys.has(key), mode);
      keys.add(key);
    }
    for (const subject of bank.subjects.filter(s => s.open)) {
      const { cases } = bank.data[subject.id];
      assert.ok(cases.length, subject.id);
      for (const c of cases) {
        assert.ok(bank.byId[c.id], c.id);
        if (!c.a) {
          for (const id of [c.id, ...Object.keys(strongLookalikes(c))]) {
            assert.ok(bank.byId[id]?.name, `${mode} / ${c.id} needs ${id}`);
          }
        }
        const { vs } = bank.cards?.[c.id] || c;
        if (vs) assert.ok(bank.byId[Array.isArray(vs) ? vs[0] : vs], c.id);
      }
    }
  }
  const { default: diseases } = await bankLoaders.hy_diseases();
  const { default: pathology } = await bankLoaders.hy_pathology();
  assert.equal(diseases.byId.pa_lems.name, pathology.byId.pa_lems.name);
});

test('NBME forms retain block IDs, question counts and annotated stems', async () => {
  for (const form of NBME_FORMS.filter(f => f.load)) {
    const blocks = await form.load();
    const questions = blocks.flatMap(b => b.questions);
    assert.equal(questions.length, form.count);
    assert.equal(blocks.length, 10);
    blocks.forEach((b, i) => assert.equal(b.id, 's' + (i + 1)));
    assert.ok(questions.some(q => q.concept && q.stem.includes('{{')), form.id);
  }
});

test('past paper counts used for scores match each downloadable paper', async () => {
  assert.equal(new Set(PAPERS.map(p => p.id)).size, PAPERS.length);
  for (const paper of PAPERS) {
    const questions = await paper.load();
    assert.equal(questions.length, paper.count, paper.id);
    assert.ok(questions.every(q => q.o[q.a]), paper.id);
  }
});

test('Neurology CMS 3 loads the full timed form with labeled choices and images', async () => {
  const form = CMS_FORMS.find(f => f.id === 'cms-neuro-3');
  const blocks = await form.load();
  assert.equal(blocks.length, 1);
  const qs = blocks[0].questions;
  assert.equal(qs.length, form.count);
  assert.equal(qs.length * SECONDS_PER_QUESTION, 75 * 60);
  assert.equal(new Set(qs.map(q => q.id)).size, 50);
  // The source key skips #22. G is inferred from the focal motor march.
  assert.equal(qs.map(q => LETTERS[q.answer]).join(''), 'DBKAEEEEACFEECCCBCLBEGKBAGECABEEECABDEEEDACACEDFCD');
  assert.match(qs[21].explain.join(' '), /inferred/i);
  assert.equal(qs.filter(q => q.image).length, 2);
  for (const q of qs) {
    assert.ok(q.ask.endsWith('?') && q.stem.includes('{{') && q.options[q.answer], q.id);
    assert.ok(q.options.every((o, i) => LETTERS[i] && o.t && o.why), q.id);
    if (q.image) assert.ok(existsSync(new URL('../public' + q.image.src, import.meta.url)), q.id);
  }
});
