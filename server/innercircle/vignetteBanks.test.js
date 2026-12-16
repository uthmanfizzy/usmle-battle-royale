'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const path = require('node:path');

const banks = [
  { id: 'endo', start: 276, clinical: [110, 11, 1] },
  { id: 'micro', start: 1028, clinical: [120, 12, 3], challenge: [24, 12, 3] },
  { id: 'psych', start: 934, clinical: [140, 14, 0], challenge: [24, 12, 1] },
  { id: 'ob', start: 391, clinical: [150, 15, 6], challenge: [24, 12, 4] },
  { id: 'gyn', start: 320, clinical: [150, 15, 1], challenge: [24, 12, 3] },
  { id: 'derm', start: 723, clinical: [160, 16, 26], challenge: [32, 16, 12] },
];

for (const bank of banks) {
  const { id, start } = bank;
  for (const track of ['clinical', 'challenge'].filter(name => bank[name])) {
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

test('Dermatology · Rapid Recall topics, answer feedback and independent ratings', () => {
  const rapid = require('./index');
  const system = 'derm';
  const catalog = rapid.catalog().systems.find(s => s.id === system);
  const clinical = require('./clinical').BANKS.derm;
  const questions = rapid.run({ system, count: 0 });
  assert.equal(catalog.sections.length, 16);
  for (const track of [require('./clinical'), require('./challenge')]) {
    const derm = track.catalog().systems.find(s => s.id === system);
    assert.deepEqual(derm.sections.map(s => s.id), catalog.sections.map(s => s.id));
  }
  assert.equal(questions.length, 80);
  assert.equal(new Set([...questions, ...clinical].map(q => q.stem)).size, 240);
  for (const q of questions) {
    const pair = clinical.filter(row => row.topic === q.topic);
    assert.equal(pair.length, 2);
    assert.equal(q.options[q.correct], pair[0].answer);
    assert.equal(q.explanationImage, pair[0].explanationImage);
    assert.equal(q.why[q.correct], null);
    assert.equal(q.why.filter(Boolean).length, 4);
    assert.deepEqual(rapid.run({ system, topics: [q.topic], ids: [q.id] }).map(r => r.id), [q.id]);
    assert.equal(rapid.run({ system, topics: [q.topic], unrated: true, rated: [q.id] }).length, 0);
  }
});

test('Microbiology · Rapid Recall diagnosis and finding pairs, feedback and ratings', () => {
  const rapid = require('./index');
  const system = 'micro';
  const catalog = rapid.catalog().systems.find(s => s.id === system);
  const clinical = require('./clinical').BANKS.micro;
  const topics = catalog.sections.flatMap(s => s.topics);
  assert.equal(catalog.sections.length, 12);
  assert.equal(topics.length, 60);
  assert.equal(catalog.images, 3);
  assert.equal(new Set(catalog.ids).size, 120);
  assert.equal(new Set([...rapid.BANKS.micro, ...clinical].map(q => q.stem)).size, 240);
  for (const topic of topics) {
    const filter = { system, topics: [topic.id], count: 0 };
    const pair = rapid.run(filter);
    const cases = clinical.filter(q => q.topic === topic.id);
    assert.equal(pair.length, 2);
    assert.deepEqual(pair.map(q => q.options[q.correct]).sort(), cases.map(q => q.answer).sort());
    for (const q of pair) {
      assert.equal(q.explanationImage, cases[0].explanationImage);
      assert.equal(q.why[q.correct], null);
      assert.equal(q.why.filter(Boolean).length, 4);
      assert.deepEqual(rapid.run({ ...filter, ids: [q.id] }).map(row => row.id), [q.id]);
      const unseen = rapid.run({ ...filter, unrated: true, rated: [q.id, ...cases.map(c => c.id)] });
      assert.equal(unseen.length, 1);
      assert.notEqual(unseen[0].id, q.id);
    }
  }
});
