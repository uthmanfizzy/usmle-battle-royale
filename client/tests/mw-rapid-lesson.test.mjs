import assert from 'node:assert/strict';
import test from 'node:test';
import { RAPID_SYSTEMS, rapidItems } from '../src/hyd/rapid/index.js';
import { followUps, lessonRuns } from '../src/hyd/rapid/lesson.mjs';

test('every MedWorld Rapid lesson has source-preserving emphasis and follow-up Q&A', () => {
  for (const system of RAPID_SYSTEMS) {
    const items = rapidItems(system.id);
    const answers = new Map(items.map(item => [item.q, item.a]));
    for (const item of items) {
      let marks = 0;
      for (const text of item.hy) {
        const runs = lessonRuns(text, item);
        assert.equal(runs.map(r => r.text).join(''), text);
        const count = runs.filter(r => r.highlight).length;
        assert.ok(count <= 2);
        marks += count;
      }
      assert.ok(marks, item.id);
      const cards = followUps(item, system);
      assert.ok(cards.length >= 3, item.id);
      const authored = [...Object.values(item.when), ...Object.values(item.why)];
      for (const { question, answer } of cards) {
        assert.ok(question.trim() && answer.trim(), item.id);
        assert.doesNotMatch(question + answer, /\*\*|\|/);
        assert.ok(authored.includes(answer) || answers.get(question) === answer, item.id);
      }
    }
  }
});

test('qualifiers stay with the clinical finding', () => {
  const item = { a: 'Iron deficiency', k: 'low ferritin' };
  const highlights = text => lessonRuns(text, item).filter(r => r.highlight).map(r => r.text);
  assert.deepEqual(highlights('Low ferritin suggests iron deficiency.'), ['Low ferritin', 'iron deficiency']);
  assert.deepEqual(highlights('Without jaundice.'), ['Without jaundice']);
  assert.deepEqual(highlights('No evidence of disease.'), []);
});

test('standalone Rapid cases use their own alternate scenarios', () => {
  const system = RAPID_SYSTEMS.find(s => s.id === 'gastro');
  const item = rapidItems(system.id).find(q => q.from === 'gi001');
  const [card] = followUps(item, system);
  assert.match(card.question, /APC/);
  assert.equal(card.answer, item.when.APC);
});
