import test from 'node:test';
import assert from 'node:assert/strict';
import bank from '../banks/uwc.js';
import { PAPERS } from '../pastStep1/index.js';
import sources from './relatedSources.js';
import cards from './relatedCards.js';
import review from './caseReview.js';

test('every Concise subject has follow-ups in both practice and review', () => {
  for (const { cases } of Object.values(bank.data)) {
    for (const c of cases) {
      assert.ok(c.tested?.length || c.extraFact, c.src);
      assert.deepEqual(bank.byId[c.id].tested, c.tested);
      assert.equal(bank.byId[c.id].extraFact, c.extraFact);
    }
  }
});

test('case reviews and related questions use valid, distinct sources and standalone prompts', () => {
  const cases = new Map(Object.values(bank.byId).map(c => [c.src, c]));
  const papers = new Map(PAPERS.filter(p => p.step === 1).map(p => [p.id, p.count]));
  const used = new Set();
  for (const [src, text] of Object.entries(review)) {
    assert.equal(cases.get(src)?.extraFact, text);
    assert.match(text, /^[^?]+\? \S.+$/, src);
    assert.ok(!sources[src], src);
  }
  for (const [src, links] of Object.entries(sources)) {
    const c = cases.get(src);
    const seen = new Set();
    let reachedMW = false;
    for (const [index, link] of links.entries()) {
      const [ref, choice] = Array.isArray(link) ? link : [link];
      assert.ok(!seen.has(ref), src);
      seen.add(ref);
      used.add(ref);
      const [prompt, source] = c.tested[index];
      assert.equal(source, ref);
      assert.match(cards[ref], /^[^?]+\? \S.+$/, ref);
      assert.ok(prompt.includes(cards[ref]), src);
      if (choice) {
        assert.ok(c.wrong[choice], src);
        assert.ok(prompt.includes(c.wrong[choice]), src);
      }
      if (ref.startsWith('MW:')) {
        reachedMW = true;
        const other = cases.get(ref.slice(3));
        assert.notEqual(other.src, src);
        assert.ok(!other.requiresFigure && !other.cols && !other.labs, ref);
        assert.ok(cards[ref].includes(other.ask.trim() + ' ' + other.a), ref);
      } else {
        assert.ok(!reachedMW, src);
        const [, paper, i] = ref.match(/^PU:(s1-.+)-(\d+)$/) || [];
        assert.ok(Number(i) < papers.get(paper), ref);
      }
    }
  }
  assert.deepEqual(used, new Set(Object.keys(cards)));
});
