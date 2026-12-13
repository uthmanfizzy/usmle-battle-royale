import test from 'node:test';
import assert from 'node:assert/strict';
import { createBankRatings } from '../src/utils/bankRatings.mjs';

const id = '78da1d95-24c5-4a09-b2b0-9773c6ae37ee';
const success = () => Response.json({ ok: true });

function setup(t, send, wait = async () => {}) {
  const state = { token: 'login', failed: [] };
  state.fetch = t.mock.method(globalThis, 'fetch', send);
  state.writer = createBankRatings('https://example.com', () => state.token, list => { state.failed = list; }, wait);
  return state;
}

test('all six values use the question UUID and current login', async t => {
  const s = setup(t, success);
  for (const rating of ['knowledge_gap','careless_miss','lucky_guess','somewhat_know','fully_understood','long_term_memory']) {
    await s.writer.save(id, rating);
    const [url, opts] = s.fetch.mock.calls.at(-1).arguments;
    assert.equal(url, 'https://example.com/api/medworld-questions/' + id + '/rate');
    assert.equal(opts.headers.Authorization, 'Bearer login');
    assert.deepEqual(JSON.parse(opts.body), { rating });
    assert.deepEqual(s.failed, []);
  }
});

test('transient network and server errors retry without losing the rating', async t => {
  let attempt = 0;
  const s = setup(t, async () => {
    if (++attempt === 1) throw new Error('offline');
    if (attempt === 2) return new Response('', { status: 503 });
    return success();
  });
  await s.writer.save(id, 'knowledge_gap');
  assert.equal(attempt, 3);
  assert.deepEqual(s.failed, []);
});

test('reconnect retries failed questions and keeps the original values', async t => {
  let online = false;
  const s = setup(t, async () => { if (!online) throw new Error('offline'); return success(); });
  await s.writer.save(id, 'lucky_guess');
  assert.equal(s.fetch.mock.callCount(), 3);
  assert.equal(s.failed[0].reason, 'network');
  online = true;
  await s.writer.retry(true);
  assert.equal(s.fetch.mock.callCount(), 4);
  assert.equal(JSON.parse(s.fetch.mock.calls.at(-1).arguments[1].body).rating, 'lucky_guess');
  assert.deepEqual(s.failed, []);
});

test('database rejection is visible and manual retry waits for a confirmed save', async t => {
  let fixed = false;
  const s = setup(t, () => fixed ? success() : Response.json({ ok: false, reason: 'bad_rating_value' }));
  await s.writer.save(id, 'long_term_memory');
  await s.writer.retry(true);
  assert.equal(s.fetch.mock.callCount(), 1);
  assert.equal(s.failed[0].reason, 'bad_rating_value');
  fixed = true;
  await s.writer.retry();
  assert.deepEqual(s.failed, []);
});

test('unauthorized JSON without ok is a failure and never replays on another account', async t => {
  const s = setup(t, () => Response.json({ error: 'Expired' }, { status: 401 }));
  await s.writer.save(id, 'careless_miss');
  assert.equal(s.failed[0].reason, 'not_signed_in');
  s.token = 'other';
  await s.writer.retry();
  await s.writer.save(id, 'fully_understood');
  assert.equal(s.fetch.mock.callCount(), 1);
});

test('new rating supersedes a scheduled retry and counts wait for the last save', async t => {
  let release;
  const delay = new Promise(resolve => { release = resolve; });
  let attempts = 0;
  const s = setup(t, async () => {
    if (!attempts++) throw new Error('offline');
    return success();
  }, () => delay);
  s.writer.save(id, 'knowledge_gap');
  await new Promise(resolve => setImmediate(resolve));
  s.writer.save(id, 'fully_understood');
  let ready = false;
  const settled = s.writer.settle().then(() => { ready = true; });
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(ready, false);
  release();
  await settled;
  assert.equal(attempts, 2);
  assert.equal(JSON.parse(s.fetch.mock.calls.at(-1).arguments[1].body).rating, 'fully_understood');
  assert.deepEqual(s.failed, []);
});
