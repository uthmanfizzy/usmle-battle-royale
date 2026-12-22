import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { questionText } from '../src/data/nbme/exportQuestions.mjs';

for (const form of [1, 2]) {
  const blocks = JSON.parse(readFileSync(new URL('../src/data/nbme/step2Form' + form + '.json', import.meta.url)));
  const items = blocks.flatMap(b => b.practice);
  test('Step 2 Form ' + form + ' keeps the four blocks in unscored practice', () => {
    assert.deepEqual(blocks.map(b => b.practice.length), [46,46,46,46]);
    assert.ok(blocks.every(b => b.questions.length === 0));
    assert.equal(questionText({name: 'NBME ' + form}, blocks).trim(), '');
    assert.equal(new Set(items.map(q => q.id)).size, 184);
    assert.equal(new Set(items.map(q => q.stem)).size, 184);
    assert.equal(items.filter(q => q.sourceNote?.includes('figure')).length, form === 1 ? 3 : 5);
    for (const q of items) {
      assert.ok(!('answer' in q));
      assert.equal(q.reference.entries.length, form === 1 ? 2 : 1);
      assert.ok(q.reference.entries.every(entry => entry.trim()));
      assert.ok(q.options.length >= 4 && q.options.every(o => o.t.trim()));
      assert.doesNotMatch(q.stem + q.options.map(o => o.t).join(' '), /https:|dolly123|NBME FORM|response options for the next/i);
    }
  });
  test('Step 2 Form ' + form + ' retains shared choices and gaps in the supplied keys', () => {
    if (form === 1) {
      assert.deepEqual(items[6].options, items[7].options);
      assert.deepEqual(items[9].reference.entries, ['H', 'Blank']);
      assert.deepEqual(items[46].reference.entries, ['D', 'B']);
      assert.equal(blocks[3].practice[12].options.length, 10);
      assert.equal(blocks[3].practice[19].options.length, 5);
    } else {
      assert.deepEqual(items.slice(26, 28).map(q => q.sourceNumber), ['28a', '28b']);
      assert.equal(items[16].sourceNumber, '18');
      assert.deepEqual(blocks[2].practice[14].reference.entries, ['Not listed']);
      assert.deepEqual(blocks[2].practice[15].reference.entries, ['E']);
      assert.deepEqual(blocks[3].practice[38].options, blocks[3].practice[39].options);
    }
  });
}
