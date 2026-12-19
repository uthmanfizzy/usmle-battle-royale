import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const json = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));

test('NBME 1 has four complete blocks with unique rating keys and corresponding WebP scans', () => {
  const blocks = json('../src/data/nbme/step1.json');
  assert.equal(blocks.length, 4);
  const images = Array.from({ length: 8 }, (_, page) => {
    const chunk = json('../public/nbme-step1/form1/' + page + '.json');
    assert.equal(chunk.length, 25);
    return chunk;
  }).flat();
  const ids = new Set();
  for (const [i, block] of blocks.entries()) {
    assert.equal(block.questions.length, 50);
    for (const [j, q] of block.questions.entries()) {
      const n = i * 50 + j;
      assert.equal(q.id, 'b' + (i + 1) + '-q' + String(j + 1).padStart(2, '0'));
      ids.add(q.id);
      assert.ok(q.stem && Number.isInteger(q.answer) && q.options[q.answer]?.t);
      assert.equal(q.scan.n, n + 1);
      const image = Buffer.from(images[n], 'base64');
      assert.equal(image.toString('ascii', 8, 12), 'WEBP');
      assert.equal(image.readUInt32LE(4) + 8, image.length);
    }
  }
  assert.equal(ids.size, 200);
});
