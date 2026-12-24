import test from 'node:test';
import assert from 'node:assert/strict';
import bank from '../src/hyd/banks/uwc.js';

test('Concise cases keep the vignette and question within 45 words with linked clues', () => {
  for (const { cases } of Object.values(bank.data)) {
    for (const c of cases) {
      const text = (c.s + ' ' + c.ask).replaceAll('**', '').trim();
      assert.ok(text.split(/\s+/).length <= 45, c.src + ' needs editing');
      const clues = new Set([...c.s.matchAll(/\*\*(.+?)\*\*/g)].map(m => m[1]));
      assert.ok(clues.size, c.src);
      assert.deepEqual(clues, new Set(Object.keys(c.w)), c.src);
    }
  }
});
