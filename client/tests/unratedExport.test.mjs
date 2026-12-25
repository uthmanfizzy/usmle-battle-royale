import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';

test('unrated export respects bank, form, block and step without treating questions as gaps', async t => {
  const vite = await createServer({
    configFile: false, appType: 'custom', logLevel: 'silent',
    server: { middlewareMode: true, hmr: false, watch: null },
    optimizeDeps: { noDiscovery: true },
  });
  t.after(() => vite.close());
  const { loadUnrated, loadBankQuestions, buildPrompt, weakAreas } = await vite.ssrLoadModule('/src/gaps/gaps.js');
  const saved = globalThis.localStorage;
  globalThis.localStorage = { getItem: () => 'test' };
  t.after(() => { globalThis.localStorage = saved; });
  let reply = { ratedIds: ['nbme-s1-1-b1-q01'] };
  t.mock.method(globalThis, 'fetch', async () => ({ ok: true, json: async () => reply }));
  const { items } = await loadUnrated('nbme_forms', 1, 'nbme-s1-1', 'b1');
  assert.equal(items.length, 49);
  assert.ok(items.every(i => i.rating === 'unrated' && i.id.startsWith('nbme-s1-1-b1-') && !i.at));
  assert.equal(items[0].id, 'nbme-s1-1-b1-q02');
  assert.match(items[0].q, /A\) /);
  assert.equal(weakAreas(items)[0].score, 0);
  const prompt = buildPrompt({ items, maxQs: 10 });
  assert.equal(prompt.match(/\[Unrated\]/g).length, 10);
  assert.doesNotMatch(prompt, /weakest|familiar concepts/);
  assert.match(prompt, /Keep the answer hidden/);
  reply = { ratedIds: [] };
  const rapid = await loadUnrated('mw_rapid');
  assert.ok(rapid.items.length > 1000);
  assert.match(buildPrompt({ items: rapid.items.slice(0,1) }), /Options:/);
  reply = { ratedIds: [rapid.items[0].id] };
  const updated = await loadUnrated('mw_rapid');
  assert.equal(updated.items.length, rapid.items.length - 1);
  assert.ok(!updated.items.some(q => q.id === rapid.items[0].id));
  const loadFull = () => loadBankQuestions('mw_rapid', 1, undefined, undefined, true);
  await assert.rejects(loadFull(), /not_deployed/);
  reply = { fullBank: true, ratings: [[String(rapid.items[0].id), 'knowledge_gap']] };
  const full = await loadFull();
  assert.deepEqual(full.items.map(q => q.id), rapid.items.map(q => q.id));
  assert.equal(full.items[0].rating, 'knowledge_gap');
  const allText = buildPrompt({ items: full.items, maxQs: full.items.length });
  assert.equal(allText.match(/^   Q: /gm).length, full.items.length);
  assert.ok(allText.includes(full.items.at(-1).q));
  assert.equal(allText.match(/^   Options: /gm).length, full.items.filter(i => i.options?.length > 1).length);
  reply = {};
  await assert.rejects(loadUnrated('mw_rapid'));
});
