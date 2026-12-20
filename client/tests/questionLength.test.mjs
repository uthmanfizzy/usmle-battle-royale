import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { questionLength, wordCount } from '../src/questionLength.mjs';
import multiplayer from '../../server/social/answerKinds.js';

const words = n => 'word '.repeat(n);

test('single-player and multiplayer use the same inclusive word limits', () => {
  for (const [prompt, expected] of [
    [null, null], ['<img alt="hidden description">', null], ['One', 'quick'],
    [words(40), 'quick'], [words(41), 'medium'], [words(100), 'medium'], [words(101), 'long'],
    [[words(39), 'Which drug?'], 'medium'],
    [[words(97), [['Serum sodium', 140, 'mmol/L']]], 'long'],
    [words(39) + '{{clue||' + words(90) + '}}', 'quick'],
    [words(39) + '<b>case</b>\nColumns: A | B | C', 'quick'],
    [words(40) + '<style>p { color: red }</style>&nbsp;?', 'quick'],
  ]) {
    assert.equal(questionLength(prompt), expected);
    assert.equal(multiplayer.questionLength(prompt), expected);
  }
  assert.equal(wordCount('**A** 25-year-old\twith\n==β-thalassaemia== — why?'), 5);
});

test('multiplayer length counts stay separate for each player', () => {
  const lobby = {};
  for (const n of [10, 75, 120, 15]) multiplayer.recordKind(lobby, 'alice', words(n));
  multiplayer.recordKind(lobby, 'bob', words(80));
  assert.deepEqual(lobby.answeredKinds.get('alice'), { quick: 2, medium: 1, long: 1 });
  assert.deepEqual(lobby.answeredKinds.get('bob'), { medium: 1 });
});

test('one mode can report all three lengths, with only aggregate counts sent', () => {
  const events = [], posts = [];
  const context = {
    questionLength, getToken: () => 'test', SERVER_URL: '',
    window: { addEventListener() {}, dispatchEvent: e => events.push(e.detail) },
    CustomEvent: class { constructor(type, { detail }) { this.detail = detail; } },
    setTimeout: () => 1, clearTimeout() {},
    fetch: async (_, { body }) => posts.push(JSON.parse(body)),
    useRef: current => ({ current }), useEffect() {}, useCallback: f => f, useMemo: f => f(),
  };
  for (const file of ['liveQuestions', 'studySession']) {
    const source = readFileSync(new URL('../src/' + file + '.js', import.meta.url), 'utf8');
    runInNewContext(source.replace(/^import .*$/gm, '').replace(/^export /gm, ''), context);
  }
  const session = context.useStudySession({ mode: 'nbme', active: true });
  for (const n of [11, 40, 55, 101]) session.count(false, words(n));
  context.useStudySession({ mode: 'hy_words' }).count(true, words(41));
  context.flush();
  assert.deepEqual(events.map(e => e.kind), ['quick', 'quick', 'medium', 'long']);
  assert.equal(posts.length, 1);
  assert.equal(posts[0].n, 4);
  assert.deepEqual(posts[0].kinds, { quick: 2, medium: 1, long: 1 });
  assert.deepEqual(Object.keys(posts[0]).sort(), ['date', 'kinds', 'n', 'tz']);
});
