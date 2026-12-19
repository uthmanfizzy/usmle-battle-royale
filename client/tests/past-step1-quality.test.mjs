import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';
import { optionDisplay } from '../src/hyd/pastStep1/optionDisplay.js';
import { buildExamples } from '../src/hyd/pastStep1/examples.js';
import { subjectOf, bankRatings } from '../src/hyd/pastStep1/study.js';
import examples from '../src/hyd/pastStep1/examples.json' with { type: 'json' };
import aliases from '../src/hyd/pastStep1/duplicates.json' with { type: 'json' };

test('question display, subject coverage and worked examples match the source papers', async t => {
  const vite = await createServer({ configFile:false, server:{middlewareMode:true,ws:false,watch:null} });
  t.after(() => vite.close());
  const { PAPERS } = await vite.ssrLoadModule('/src/hyd/pastStep1/index.js');
  const rows = {};
  let recent = 0, longest = 0;
  for (const paper of PAPERS) {
    const questions = await paper.load();
    assert.equal(questions.length, paper.count, paper.id);
    questions.forEach((q, index) => {
      const key = paper.id + '-' + index;
      rows[key] = q;
      assert.ok(q.q.trim() && q.why.trim() && q.o[q.a]?.trim(), key);
      if (paper.step === 1) {
        assert.notEqual(q.s, 'Other', key);
        assert.equal(subjectOf({ paper, index }), q.s, key);
      }
      if (aliases[key]) return;
      const choices = optionDisplay(q.o);
      assert.equal(new Set(choices.map(s => s.trim().toLowerCase())).size, q.o.length, key);
      const others = choices.filter((_, i) => i !== q.a);
      assert.ok(!choices[q.a].includes('(') || others.some(s => s.includes('(')), key);
      if (/^s1-x(14[89]|15[0-8])$/.test(paper.id)) {
        const max = Math.max(...others.map(s => s.length));
        assert.ok(choices[q.a].length <= 1.5 * max, key);
        recent++;
        if (choices[q.a].length > max) longest++;
      }
    });
  }
  assert.equal(recent, 440);
  assert.ok(longest / recent < 0.31);
  assert.deepEqual(buildExamples(rows, aliases), examples, 'Regenerate with step1Systems.mjs');
  for (const [key, [other, choice]] of Object.entries(examples)) {
    assert.ok(!aliases[key] && !aliases[other] && other !== key);
    assert.equal(rows[key].s, rows[other].s);
    assert.ok(rows[key].o[choice] && !rows[other].img);
  }
});

test('reviewed duplicates share ratings without overwriting a direct rating', () => {
  const copy = 's1-x96-68', kept = 's1-x19-41';
  assert.equal(aliases[copy], kept);
  assert.equal(aliases['s1-x98-86'], 's1-x90-69');
  assert.equal(bankRatings({ [copy]: 'miss' })[kept], 'miss');
  assert.equal(bankRatings({ [copy]: 'miss', [kept]: 'known' })[kept], 'known');
  // Opposite modifiers and different questions about the same condition stay distinct.
  for (const key of ['s1-x120-52', 's1-x65-63', 's1-x16-38', 's1-x01-272']) {
    assert.ok(!aliases[key], key);
  }
});
