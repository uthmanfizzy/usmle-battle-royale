import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { finishRound, lessonFor, newGame, questPrompt, suggest } from '../src/data/nbme/quest.mjs';

const first = name => JSON.parse(readFileSync(new URL('../src/data/nbme/' + name + '.json', import.meta.url)))[0].questions[0];

test('first sparse case has an authored mechanism, differential and changed vignette', () => {
  const lesson = lessonFor(first('step1'), 'nbme-s1-1');
  assert.match(lesson.core, /interferon/);
  assert.ok(lesson.rows.every(r => r.why));
  assert.match(lesson.authored.question, /infliximab/);
  assert.match(lesson.takeaway, /Granuloma/);
});

test('scan notes preserve joint option explanations and separate objectives', () => {
  const lesson = lessonFor(first('step1Form31'), 'nbme-s1-31');
  assert.match(lesson.core, /hemolytic/);
  assert.match(lesson.rows[1].why, /Duffy/);
  assert.match(lesson.rows[2].why, /Kell/);
  assert.ok(!lesson.takeaway.startsWith('Educational Objective'));
  assert.equal(lessonFor({ stem: '', options: [{t:'X'}], answer:0 }, 'other').rows[0].why, '');
});

test('CMS option notes, when-right scenarios and diagnostic clues survive formatting', () => {
  const q = { stem: 'A **child** with {{rash||Timing matters}}', answer: 1, options: [
    { t:'A', why:'Wrong timing', when:'Earlier onset' }, { t:'B', why:'**Delayed** presentation' }] };
  const lesson = lessonFor(q, 'cms-test');
  assert.equal(lesson.rows[0].when, 'Earlier onset');
  assert.equal(lesson.core, 'Delayed presentation');
  assert.deepEqual(lesson.clues, [['rash', 'Timing matters']]);
});

test('suggestions distinguish confidence from correctness and allow reasoning cues', () => {
  assert.equal(suggest(true, 'Guess', ''), 'Lucky guess');
  assert.equal(suggest(false, 'Sure', 'I misread it'), 'Careless error');
  assert.equal(suggest(false, 'Between two', ''), 'Confusion');
  assert.equal(suggest(false, 'Sure', 'I forgot this'), 'Knowledge gap');
  assert.equal(suggest(false, 'Sure', ''), 'Incorrect reasoning');
});

test('points, weak case replay positions and streaks follow completed rounds', () => {
  let g = finishRound({ ...newGame([3, 1]), right:true, tag:'Confident recall' }, true);
  assert.equal(g.points, 3);
  assert.equal(g.streak, 1);
  assert.equal(g.history[0].retry, false);
  g = finishRound({ ...g, right:true, tag:'Lucky guess' }, false);
  assert.equal(g.points, 5);
  assert.equal(g.streak, 0);
  assert.deepEqual(g.history.filter(h => h.retry).map(h => h.position), [1]);
  assert.equal(finishRound({ ...newGame([0]), right:null }, true).points, 0);
});

test('copyable prompt includes the selected answer, reasoning and uncertainty', () => {
  const q = { stem:'{{rash||hidden}}', options:[{ t:'Yes' }], reference:{ key:'A', editedKey:'B' } };
  const text = questPrompt({name:'Example'}, {name:'Block'}, q, 3, 0, 'Guess', 'My clue');
  assert.match(text, /Question 4/);
  assert.match(text, /Unverified source keys/);
  assert.match(text, /My choice: A/);
  assert.match(text, /My clue/);
  assert.doesNotMatch(text, /hidden|Bank answer/);
});
