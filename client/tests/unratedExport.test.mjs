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
  const { loadUnrated, buildPrompt, weakAreas } = await vite.ssrLoadModule('/src/gaps/gaps.js');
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
  reply = {};
  await assert.rejects(loadUnrated('mw_rapid'));
});
