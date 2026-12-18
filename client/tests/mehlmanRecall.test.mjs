import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const html = readFileSync(new URL('../public/mehlman-recall.html', import.meta.url), 'utf8');
const bankSource = html.slice(html.indexOf('const raw='), html.indexOf('const current='));
const banks = runInNewContext(bankSource + '\nsubjects.map(s => ({id:s.id,...parseBank(s.raw)}))', {
  localStorage: { getItem: () => null },
});

test('Mehlman Recall offers only the current built-in subjects', () => {
  assert.deepEqual(Array.from(banks, b => [b.id, b.cards.length]), [
    ['biochemistry', 190], ['endocrine', 10],
  ]);
});

for (const bank of banks) {
  test(bank.id + ' has four distinct choices and an explanation per question', () => {
    for (const card of bank.cards) {
      const label = bank.id + ' #' + (card.id + 1);
      assert.ok(card.q && card.why.length >= 100 && bank.topics[card.t], label);
      assert.equal(card.options.length, 4, label);
      assert.equal(card.options[0], card.a, label);
      assert.ok(card.options.every(s => s.trim()), label);
      assert.equal(new Set(card.options.map(s => s.trim().toLowerCase().replace(/\.$/, ''))).size, 4, label);
    }
  });
}
