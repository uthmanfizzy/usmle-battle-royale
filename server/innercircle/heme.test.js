'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

for (const track of ['clinical', 'challenge']) {
  test('Hematology & Oncology · ' + track + ' serves shuffled answers and the correct figures', () => {
    const engine = require('./' + track);
    const system = engine.catalog().systems.find(s => s.id === 'heme');
    const questions = engine.run({ parts: [{ system: 'heme' }], count: 0 });
    assert.equal(system.sections.length, 9);
    assert.equal(questions.length, system.count);
    assert.equal(new Set(questions.map(q => q.id)).size, system.count);
    assert.equal(questions.filter(q => q.image).length, system.images);
    assert.ok(system.images > 0);
    assert.ok(questions.filter(q => q.explanationImage).length > system.count / 2);
    for (const q of questions) {
      const row = engine.BANKS.heme.find(r => r.id === q.id);
      assert.equal(q.options[q.correct], row.answer);
      assert.equal(q.explanationImage, row.explanationImage);
      for (const src of [q.image, q.explanationImage].filter(Boolean)) {
        assert.match(src, /^\/inner-circle\/heme\/[a-z0-9_]+\.webp$/);
        assert.ok(fs.existsSync(path.join(__dirname, '../../client/public', src)), src);
      }
      if (q.image) {
        assert.match(q.image, /\/q_/);
        assert.ok(q.imageAlt);
      }
      if (track === 'clinical') {
        const next = engine.again(q.id, []);
        assert.notEqual(next.id, q.id);
        assert.equal(next.topic, q.topic);
      } else {
        assert.equal(q.options[q.near], row.near);
        assert.notEqual(q.near, q.correct);
      }
    }
  });
}
