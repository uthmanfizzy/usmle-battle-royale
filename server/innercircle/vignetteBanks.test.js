'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const path = require('node:path');

const banks = [
  { id: 'micro', start: 1028, clinical: [120, 12, 3], challenge: [24, 12, 3] },
  { id: 'psych', start: 934, clinical: [140, 14, 0], challenge: [24, 12, 1] },
  { id: 'ob', start: 391, clinical: [150, 15, 6], challenge: [24, 12, 4] },
  { id: 'gyn', start: 320, clinical: [150, 15, 1], challenge: [24, 12, 3] },
];

for (const bank of banks) {
  const { id, start } = bank;
  for (const track of ['clinical', 'challenge']) {
    test(`${id} · ${track} figures, choices, filters and follow-ups`, () => {
      const [count, sections, images] = bank[track];
      const engine = require('./' + track);
      const catalog = engine.catalog().systems.find(s => s.id === id);
      const questions = engine.run({ parts: [{ system: id }], count: 0 });
      const byId = new Map(engine.BANKS[id].map(row => [row.id, row]));
      assert.equal(catalog.sections.length, sections);
      assert.equal(catalog.count, count);
      assert.equal(questions.length, catalog.count);
      assert.equal(new Set(questions.map(q => q.id)).size, catalog.count);
      assert.equal(questions.filter(q => q.image).length, catalog.images);
      assert.equal(catalog.images, images);
      for (const section of catalog.sections) {
        const topics = section.topics.map(t => t.id);
        const block = engine.run({ parts: [{ system: id, topics }], count: 0 });
        assert.equal(block.length, section.count);
        assert.ok(block.every(q => q.section === section.id));
      }
      for (const q of questions) {
        const row = byId.get(q.id);
        assert.equal(q.options[q.correct], row.answer);
        q.options.forEach((option, i) => assert.equal(q.why[i], row.why[option] || null));
        assert.equal(path.dirname(q.explanationImage), '/inner-circle/' + id);
        const figure = /^p(\d+)_\d+\.webp$/.exec(path.basename(q.explanationImage));
        assert.ok(figure);
        assert.equal(Number(figure[1]) + start - 1, q.page);
        for (const src of [q.explanationImage, q.image].filter(Boolean)) {
          assert.ok(fs.existsSync(path.join(__dirname, '../../client/public', src)), src);
        }
        if (track === 'clinical') {
          const other = engine.again(q.id, []);
          assert.equal(other.topic, q.topic);
          assert.notEqual(other.stem, q.stem);
          assert.notEqual(other.options[other.correct], q.options[q.correct]);
          assert.equal(engine.again(q.id, [other.id]), null);
        } else {
          assert.equal(q.options[q.near], row.near);
          assert.notEqual(q.near, q.correct);
        }
      }
    });
  }
}
