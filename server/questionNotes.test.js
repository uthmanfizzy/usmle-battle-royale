'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const express = require('express');
const attach = require('./questionNotes');

async function fixture(t) {
  const app = express();
  app.use(express.json());
  const rows = new Map();
  const key = r => JSON.stringify([r.bank, r.question_id, r.author]);
  const db = { from(table) {
    assert.equal(table, 'question_notes');
    return {
      select: () => ({ match: q => {
        const data = [...rows.values()].filter(r => r.bank === q.bank && r.question_id === q.question_id);
        return { data, eq: (k, v) => ({ data: data.filter(r => r[k] === v) }) };
      } }),
      upsert(r) { rows.set(key(r), r); return {}; },
      delete: () => ({ match(q) { rows.delete(key(q)); return {}; } }),
    };
  } };
  const pass = (_req, _res, next) => next();
  attach({
    app, getSupabase: () => db, rateLimit: () => pass,
    optionalAuth(req, res, next) {
      if (req.get('authorization') !== 'owner') req.userId = req.get('authorization');
      next();
    },
    moderatorFrom: async req => req.get('authorization') === 'owner'
      ? { ok: true, via: 'owner' } : { ok: ['alice', 'bob'].includes(req.userId) },
  });
  const server = app.listen(0, '127.0.0.1');
  await new Promise(resolve => server.once('listening', resolve));
  t.after(() => server.close());
  return (user, method = 'GET', body, bank = 'questions', device) =>
    fetch('http://127.0.0.1:' + server.address().port + '/api/question-notes/' + bank + '/abc', {
      method, headers: { 'Content-Type': 'application/json', ...(user && { Authorization: user }),
        ...(device && { 'x-note-device': device }) }, body: JSON.stringify(body),
    });
}

test('notes are scoped to author and bank, with explicit reversible sharing', async t => {
  const send = await fixture(t);
  const read = async (...args) => (await send(...args)).json();
  const secret = { body: 'private mnemonic', shared: false };
  assert.equal((await send('student', 'PUT', secret)).status, 403);
  assert.equal((await send('alice', 'PUT', { body: 'test', shared: 'false' })).status, 400);
  assert.equal((await send('alice', 'PUT', secret)).status, 204);
  for (const viewer of [null, 'bob', 'student']) assert.deepEqual((await read(viewer)).notes, []);
  assert.equal((await send('bob', 'DELETE')).status, 204);
  assert.deepEqual((await read('alice')).notes, [{ ...secret, mine: true }]);
  await send('alice', 'PUT', { ...secret, shared: true });
  assert.deepEqual((await read(null)).notes, [{ ...secret, shared: true, mine: false }]);
  assert.deepEqual((await read('alice', 'GET', undefined, 'fa_images')).notes, []);
  await send('alice', 'PUT', secret);
  assert.deepEqual((await read(null)).notes, []);
  await send('alice', 'DELETE');
  assert.deepEqual((await read('alice')).notes, []);
});

test('password-only editors need their own browser key', async t => {
  const send = await fixture(t);
  const note = { body: 'device only', shared: false };
  assert.equal((await send('owner', 'PUT', note)).status, 403);
  assert.equal((await send('owner', 'PUT', note, 'questions', 'a'.repeat(64))).status, 204);
  for (const [device, count] of [['a', 1], ['b', 0]]) {
    const res = await send('owner', 'GET', undefined, 'questions', device.repeat(64));
    assert.match(res.headers.get('cache-control'), /no-store/);
    assert.equal((await res.json()).notes.length, count);
  }
});
