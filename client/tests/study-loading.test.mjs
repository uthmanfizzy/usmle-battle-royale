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
    const questions = blocks.flatMap(b => form.unscored ? b.practice : b.questions);
    assert.equal(questions.length, form.count, form.id);
    assert.equal(blocks.length, form.unscored ? 4 : Math.ceil(form.count / 20), form.id);
    blocks.forEach((b, i) => assert.equal(b.id, (form.unscored ? 'b' : 's') + (i + 1)));
    if (['nbme8', 'nbme13'].includes(form.id)) {
      assert.ok(questions.some(q => q.concept && q.stem.includes('{{')), form.id);
    } else if (form.unscored) {
      assert.ok(questions.every(q => q.stem && q.options.length && q.reference), form.id);
    } else {
      assert.ok(questions.every(q => q.scan?.step === 2 && q.explain.length), form.id);
    }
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

test('CMS forms have distinct progress keys', () => {
  assert.equal(new Set(CMS_FORMS.map(f => f.id)).size, CMS_FORMS.length);
});

for (const [number, key, images] of [
  // Form 3 skips #22 in its source key. G is inferred from the focal motor march.
  [3, 'DBKAEEEEACFEECCCBCLBEGKBAGECABEEECABDEEEDACACEDFCD', [33, 50]],
  [4, 'CEEEGBCEECCFEBCACCABAEAABDAEEDBACEABGDECDCDDGACDKA', [11, 14]],
  [5, 'EBDCCBAAADEGBADDCDAFCABBCADEAACAEECBBAEGBEGDALDABE', [5, 6, 15, 49]],
  [6, 'ABDABAAADFABFEBCDEGAACCBBCBACBDCBDDCDFBFDEEAAFACDC', [47, 49]],
  [7, 'CEJFGDEDCEAEEDAEBEBCDAAACIAAAFCCABDCBEHAEBBAAECBDD', [34]],
  [8, 'FCEDABBDAEABDECDABEBEFCDDABDBEEEBCBBBABECDEEEBGAEE', [7, 20, 30, 36, 45]],
]) {
  test(`Neurology CMS ${number} loads the full timed form with labeled choices and images`, async () => {
    const form = CMS_FORMS.find(f => f.id === `cms-neuro-${number}`);
    const blocks = await form.load();
    assert.equal(blocks.length, 1);
    const qs = blocks[0].questions;
    assert.equal(qs.length, form.count);
    assert.equal(qs.length * SECONDS_PER_QUESTION, 75 * 60);
    assert.equal(new Set(qs.map(q => q.id)).size, 50);
    assert.equal(qs.map(q => LETTERS[q.answer]).join(''), key);
    if (number === 3) assert.match(qs[21].explain.join(' '), /inferred/i);
    assert.deepEqual(qs.flatMap((q, i) => q.image ? [i + 1] : []), images);
    for (const q of qs) {
      assert.ok(q.ask.endsWith('?') && q.stem.includes('{{') && q.options[q.answer], q.id);
      assert.ok(q.options.every((o, i) => LETTERS[i] && o.t && o.why), q.id);
      if (q.image) assert.ok(existsSync(new URL('../public' + q.image.src, import.meta.url)), q.id);
    }
  });
}

for (const [number, key, labs, images] of [
  [3, 'CDDCFCEBCDCDDBBDAFBFABABCDACDAAEHFDBBEACFCIBAEEABC', [10, 37, 44, 47, 48], []],
  [4, 'CCDAAEDIDCDFAHEGACCEDBEDBGBAEEDBACBDCECDGDDEBEFIGC', [], []],
  [5, 'CAACBBCEACCDAEEAEABFCDDACBFABBCABACDBEDFFAEDEBCEBD', [5, 28], [48]],
  [6, 'EEEBDAEACBCBEACEEDCEDEBBFDBCAABCCEABEBEBCEAEBBHDAB', [17, 26, 27], []],
  [7, 'DDCBBCBBEDCFAFCDCCCBBABCCECBDBCCCDDBCACADEAEAAHCCE', [28], []],
  ['obgyn-3', 'CDEDBEACDDCAHADCDEBKDCBAABAECBDBCCEBDHDBCECCADDCEC', [11, 24, 50], [22, 41]],
  ['obgyn-4', 'DACAEGDEBEBCDFCDCDAABDDEEDBCDAAABEEKCADBAJACFNFBEA', [1, 27, 40], [22, 48]],
  ['obgyn-5', 'EDBAAABBEBCEBCCDCECECACDCACECABECEEDADBADABCADDCAD', [26, 28, 35], [20, 22]],
  ['obgyn-6', 'AEEACCACABAECCBDEDCEBECAEECACEEAAAFCAEBBEDBCDCEGBE', [20, 28], [9, 41]],
  ['obgyn-7', 'CBADDCAECHCAEDCECADDAEDBDAAECACDACDGBBDACEAEDEDAEE', [30], [3, 43]],
  ['obgyn-8', 'AADBCACCDCACCBEEAABCECECACDCBCEDEAAAABEEAACBDCDBFC', [34], [9, 43]],
  ['fm-2', 'FDEBAADCAEAGDDDDABADACADBBBADCCDACFCBCFACCCDDADBAE', [23, 24, 34, 35, 38, 39, 48, 49], [19, 26, 27, 29, 38]],
  ['fm-3', 'CDBEDCEBAAEADAEABDEDECCBGFEBBCAADDCCAAECBBACCCDCDE', [4, 12, 14, 19, 34, 36, 41, 46, 48], [8, 16, 47]],
  ['fm-4', 'CEACDEEAADAFADADEDECDEAEAAAECEBABEEECAACAADACACECE', [11, 13, 19, 45], [14, 17, 18, 43, 46]],
  ['fm-5', 'CEEEBCECACABBEBGCCEEDCCECDADAADAHCBBEAABDADDDADDED', [19, 25, 42], [40, 47, 49]],
  ['surg-3', 'CACDABDBAEDEEAFBACAECEEGECFDDDEEDBDDHDBABBEEDBBDAA', [7, 10, 12, 13, 19, 24, 38, 48], [8, 10, 34, 46]],
  ['surg-5', 'DBBBAPBDDBCBEFADACHDFBBEDAAHEEDDBAEADEDEEEDCFCCEEE', [2, 8, 15, 18, 20, 40, 42, 43], [7, 16, 19, 21, 29, 33, 45]],
  ['surg-6', 'EAAEAAADACBACADAACBACBACEBAEAHABEDAAABEECBCAABDFAD', [8, 13, 18, 21, 30, 31, 40, 44, 46], [6, 7, 15, 45]],
]) {
  test(`CMS form ${number} keeps the official key, explanations, labs and images`, async () => {
    const form = CMS_FORMS.find(f => f.id === (typeof number === 'number' ? `cms-psych-${number}` : `cms-${number}`));
    const blocks = await form.load();
    assert.equal(blocks.length, 1);
    const qs = blocks[0].questions;
    assert.equal(qs.length, form.count);
    assert.equal(new Set(qs.map(q => q.id)).size, 50);
    assert.equal(qs.map(q => LETTERS[q.answer]).join(''), key);
    assert.deepEqual(qs.flatMap((q, i) => q.labs ? [i + 1] : []), labs);
    assert.deepEqual(qs.flatMap((q, i) => q.image ? [i + 1] : []), images);
    if (number === 'fm-4') assert.match(qs[25].explain.join(' '), /inferred/i);
    for (const q of qs) {
      if (q.image) assert.ok(existsSync(new URL('../public' + q.image.src, import.meta.url)), q.id);
      assert.ok(q.ask.endsWith('?') && q.stem && q.options[q.answer] && q.explain.length, q.id);
      assert.ok(q.options.every((o, i) => LETTERS[i] && o.t && o.why), q.id);
      assert.ok(!/[■•~]/.test(JSON.stringify(q)), q.id);
    }
  });
}

test('Internal Medicine CMS 3 preserves scoring, labs and clinical images', async () => {
  const form = CMS_FORMS.find(f => f.id === 'cms-im-3');
  const blocks = await form.load();
  assert.equal(blocks.length, 1);
  const qs = blocks[0].questions;
  assert.equal(qs.length, form.count);
  assert.equal(qs.length * SECONDS_PER_QUESTION, 75 * 60);
  assert.equal(new Set(qs.map(q => q.id)).size, 50);
  assert.equal(qs.map(q => LETTERS[q.answer]).join(''), 'EECABAEAEHCAACEDAEDHDBEBDHEJFBBBBCECEACCEEDACCDEDC');
  assert.deepEqual(qs.flatMap((q, i) => q.image ? [i + 1] : []), [39, 42]);
  assert.deepEqual(qs.flatMap((q, i) => q.labs ? [i + 1] : []), [6, 8, 19, 28, 29, 32, 37, 43, 44, 47, 49]);
  assert.match(qs[5].stem2, /70%/);
  assert.deepEqual(qs[27].options.map(o => o.t), qs[28].options.map(o => o.t));
  assert.match(qs[29].options[1].t, /eosinophils/);
  for (const q of qs) {
    assert.ok(q.ask.endsWith('?') && q.stem.includes('{{') && q.options[q.answer], q.id);
    assert.ok(q.options.every((o, i) => LETTERS[i] && o.t && o.why), q.id);
    if (q.image) assert.ok(existsSync(new URL('../public' + q.image.src, import.meta.url)), q.id);
  }
});
