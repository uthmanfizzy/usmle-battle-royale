'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const express = require('express');
const attach = require('./index');

test('My Gaps can request strong ratings and Journey while the default stays weak only', async t => {
  const app = express();
  const micro = require('../innercircle/clinical').BANKS.micro[0];
  const tables = {
    fa_question_ratings: [
      { user_id: 'me', mode: 'hy_words', question_id: '1', rating: 'knowledge_gap' },
      { user_id: 'me', mode: 'hy_words', question_id: '2', rating: 'fully_understood' },
      { user_id: 'me', mode: 'inner_circle_ca', question_id: micro.id, rating: 'long_term_memory' },
      { user_id: 'other', mode: 'hy_words', question_id: '3', rating: 'knowledge_gap' },
    ],
    medworld_question_ratings: [{ user_id: 'me', question_id: '4', rating: 'long_term_memory',
      questions: { game_modes: ['medworld'], question: 'Example', category: 'Cardiology', choices: ['a', 'b'], correct: 'B' } }],
    amboss_qbank_answers: [{user_id:'me', question_id:'AQB-1', rating:'knowledge_gap', rated_at:'2026-04-05T11:00:00Z'}],
    amboss_qbank: [{id:'AQB-1', stem:'Example', choices:['test'], correct:'A'}],
    journey_question_ratings: [{ user_id: 'me', source: 'boss', question_id: '5', rating: 'somewhat_know' }],
    boss_questions: [{ id: '5', subject: 'Renal', question: 'Example', options: ['test'], correct: 'A' }],
  };
  const db = { from(table) {
    return {
      data: tables[table],
      select() { return this; }, order() { return this; }, range() { return this; },
      contains(k, json) {
        assert.equal(k, 'questions.game_modes');
        this.data = this.data.filter(row => row.questions.game_modes.includes(JSON.parse(json)[0]));
        return this;
      },
      eq(k, v) { return this.in(k, [v]); },
      in(k, values) { this.data = this.data.filter(row => values.includes(row[k])); return this; },
    };
  } };
  attach({ app, getSupabase: () => db, requireAuth(req, res, next) { req.userId = 'me'; next(); },
    rateLimit: () => (req, res, next) => next() });
  const server = app.listen(0, '127.0.0.1');
  await new Promise(resolve => server.once('listening', resolve));
  t.after(() => server.close());
  const url = 'http://127.0.0.1:' + server.address().port + '/api/gaps/mine';
  const weak = await (await fetch(url)).json();
  assert.deepEqual(weak.fa.map(r => r.id), ['1']);
  assert.equal(weak.medworld.length, 0);
  const all = await (await fetch(url + '?scope=all')).json();
  assert.deepEqual(all.problems, []);
  assert.deepEqual(all.fa.map(r => r.id), ['1', '2', micro.id, '5', 'AQB-1']);
  assert.equal(all.fa[2].system, 'Microbiology & Infectious Disease');
  assert.equal(all.fa[2].a, micro.answer);
  assert.equal(all.fa[3].system, 'Renal');
  assert.equal(all.fa[3].a, 'test');
  assert.equal(all.fa[4].at, '2026-04-05T11:00:00Z');
  const play = await (await fetch(url + '?scope=retraining')).json();
  assert.equal(play.fa.find(i => i.id === 'AQB-1').at, all.fa[4].at);
  assert.equal(all.medworld[0].a, 'b');
  const scoped = modes => fetch(url + '?scope=all&modes=' + modes).then(res => res.json());
  const words = await scoped('hy_words');
  assert.deepEqual(words.fa.map(r => r.id), ['1', '2']);
  assert.deepEqual(words.medworld, []);
  const mw = await scoped('medworld');
  assert.deepEqual(mw.fa, []);
  assert.deepEqual(mw.medworld.map(r => r.mode), ['medworld']);
  assert.deepEqual((await scoped('medrx')).medworld, []);
  assert.deepEqual((await scoped('journey,journey_boss')).fa.map(r => r.id), ['5']);
  assert.equal((await fetch(url + '?modes=invalid!')).status, 400);
});

test('unrated exports isolate users and banks, include null ratings and fail closed on missing rating pages', async t => {
  const app = express();
  const tables = {
    fa_question_ratings: [
      ...Array.from({ length: 1001 }, (_, i) => ({ user_id: 'me', mode: 'mw_rapid', question_id: i, rating: 'knowledge_gap' })),
      { user_id: 'me', mode: 'uw_concise', question_id: 'different', rating: 'fully_understood' },
      { user_id: 'someone', mode: 'mw_rapid', question_id: 'private', rating: 'knowledge_gap' },
    ],
    amboss_qbank_answers: [
      { user_id: 'me', question_id: 'a', rating: null },
      { user_id: 'me', question_id: 'b', rating: 'long_term_memory' },
      { user_id: 'someone', question_id: 'c', rating: 'careless_miss' },
    ],
    medworld_question_ratings: [{ user_id: 'me', question_id: 'a', rating: 'lucky_guess' }],
    journey_question_ratings: [{ user_id: 'me', question_id: 'a', rating: 'somewhat_know', source: 'boss' }],
  };
  let fail = false;
  const db = { from(table) {
    let rows = tables[table];
    return {
      select() { return this; }, order() { return this; },
      eq(k, v) { rows = rows.filter(row => row[k] === v); return this; },
      range(first, last) { return fail && first ? { error: Error('offline') } : { data: rows.slice(first, last + 1) }; },
    };
  } };
  attach({ app, getSupabase: () => db, requireAuth(req, res, next) { req.userId = 'me'; next(); },
    rateLimit: () => (req, res, next) => next(),
    exportBank: async () => ['a', 'b', 'c'].map(id => ({
      id, stem: 'Stem ' + id, choices: [{ text: 'One', explanation: 'private' }, { text: 'Two' }], correct: 'B',
    })) });
  const server = app.listen(0, '127.0.0.1');
  await new Promise(resolve => server.once('listening', resolve));
  t.after(() => server.close());
  const get = mode => fetch('http://127.0.0.1:' + server.address().port + '/api/gaps/unrated?mode=' + mode);
  const ids = async mode => (await (await get(mode)).json()).items.map(i => i.id);
  const rapid = await (await get('mw_rapid')).json();
  const full = await (await get('amboss_qbank&includeRated=1')).json();
  assert.equal(full.fullBank, true);
  assert.deepEqual(full.items.map(i => [i.id, i.rating]), [['a', 'unrated'], ['b', 'long_term_memory'], ['c', 'unrated']]);
  assert.deepEqual(full.items[1].options, ['One', 'Two']);
  const fullRapid = await (await get('mw_rapid&includeRated=1')).json();
  assert.equal(fullRapid.ratings.length, 1001);
  assert.equal(rapid.ratedIds.length, 1001);
  assert.equal(rapid.ratedIds.at(-1), '1000');
  const amboss = await get('amboss_qbank');
  assert.equal(amboss.headers.get('cache-control'), 'private, no-store');
  const { items } = await amboss.json();
  assert.deepEqual(items.map(i => i.id), ['a', 'c']);
  assert.deepEqual(items[0].options, ['One', 'Two']);
  assert.equal(items[0].a, 'Two');
  assert.equal(items[0].rating, 'unrated');
  assert.deepEqual(await ids('medworld'), ['b','c']);
  assert.deepEqual(await ids('journey_boss'), ['b','c']);
  assert.deepEqual(await ids('journey'), ['a','b','c']);
  assert.equal((await get('unknown')).status, 400);
  fail = true;
  assert.equal((await get('mw_rapid')).status, 503);
});
