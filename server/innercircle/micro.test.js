'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const path = require('node:path');

for (const track of ['clinical', 'challenge']) {
  test(`Microbiology · ${track} figures, choices, filters and follow-ups`, () => {
    const engine = require('./' + track);
    const catalog = engine.catalog().systems.find(s => s.id === 'micro');
    const questions = engine.run({ parts: [{ system: 'micro' }], count: 0 });
    const byId = new Map(engine.BANKS.micro.map(row => [row.id, row]));
    assert.equal(catalog.sections.length, 12);
    assert.equal(catalog.count, track === 'clinical' ? 120 : 24);
    assert.equal(questions.length, catalog.count);
    assert.equal(new Set(questions.map(q => q.id)).size, catalog.count);
    assert.equal(questions.filter(q => q.image).length, catalog.images);
    assert.ok(catalog.images > 0);
    for (const section of catalog.sections) {
      const topics = section.topics.map(t => t.id);
      const block = engine.run({ parts: [{ system: 'micro', topics }], count: 0 });
      assert.equal(block.length, section.count);
      assert.ok(block.every(q => q.section === section.id));
    }
    for (const q of questions) {
      const row = byId.get(q.id);
      assert.equal(q.options[q.correct], row.answer);
      q.options.forEach((option, i) => assert.equal(q.why[i], row.why[option] || null));
      assert.match(q.explanationImage, /^\/inner-circle\/micro\/p\d+_\d+\.webp$/);
      assert.equal(Number(path.basename(q.explanationImage).slice(1, 3)) + 1027, q.page);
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
