import test from 'node:test';
import assert from 'node:assert/strict';
import { completionPercent, createAnswerQueue } from '../src/utils/bankProgress.mjs';

test('only a fully answered nonempty bank can show 100%', () => {
  for (const [done,total,percent] of [[0,0,0],[0,4,0],[2,3,67],[2744,2745,99],[2745,2745,100]]) {
    assert.equal(completionPercent(done,total),percent);
  }
});

test('progress waits for the final answer and ratings on that question in order', async () => {
  const queue = createAnswerQueue();
  const actions = [];
  let complete;
  const wait = new Promise(resolve => {complete=resolve;});
  queue.save('a', async () => { await wait; actions.push('answer'); });
  queue.save('a', () => actions.push('rate'));
  await queue.save('b', () => actions.push('other'));
  const refresh = queue.settle().then(ok => { assert.ok(ok); actions.push('refresh'); });
  assert.deepEqual(actions,['other']);
  complete();
  await refresh;
  assert.deepEqual(actions,['other','answer','rate','refresh']);
});

test('failed saves are surfaced until the question saves successfully', async () => {
  const queue = createAnswerQueue();
  queue.save('a',async () => { throw Error('offline'); });
  assert.equal(await queue.settle(),false);
  queue.save('a',async () => {});
  assert.equal(await queue.settle(),true);
});
