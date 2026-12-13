// Run from client with node --test tests/haven.test.mjs.
import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';

const vite = await createServer({
  configFile: false, appType: 'custom',
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
});
after(() => vite.close());
const load = file => vite.ssrLoadModule('/src/components/haven/' + file + '.js');
const { questions, games, flowCases } = await load('questions');
const { equilibrium, figureFor } = await load('figures');
const { makeDeck, score } = await load('session');

test('Every question has one key, four distinct choices and morph-compatible SVG paths', () => {
  for (const q of questions) {
    assert.ok(q.why && q.ask && games[q.game]);
    assert.equal(q.choices.length, 4);
    assert.equal(new Set(q.choices).size, 4, q.ask);
    assert.ok(q.choices.includes(q.answer));
    if (q.predict) assert.equal(q.figure, q.answer);
    const shapes = (q.predict ? q.choices : [q.figure]).map(id => {
      const { base, plot } = figureFor(q.game, id);
      for (const focus of q.focus || []) assert.ok(plot.tips[focus], q.ask);
      for (const { key } of plot.dots) assert.ok(plot.tips[key], q.ask);
      assert.equal(base.strokes.length, plot.strokes.length);
      return plot.strokes.map(({ d, key }, i) => {
        assert.ok(plot.tips[key]);
        assert.doesNotMatch(d, /NaN|undefined|Infinity/);
        assert.deepEqual(d.match(/[MLC]/g), base.strokes[i].d.match(/[MLC]/g));
        const numbers = d.match(/-?[\d.]+/g).map(Number);
        assert.ok(numbers.every((n,j) => n >= 0 && n <= (j%2 ? 314 : 540)), q.ask);
        return d;
      }).join(' ');
    });
    assert.equal(new Set(shapes).size, shapes.length, q.ask);
  }
});

test('Operating points equate venous return and cardiac output', () => {
  for (const id of Object.keys(flowCases)) {
    const { co, venous, rap, pms } = equilibrium(id);
    assert.ok(Math.abs(co - venous(rap)) < 1e-8);
    assert.equal(venous(pms), 0);
  }
  assert.ok(Math.abs(equilibrium('normal').co - 5) < 1e-8);
  for (const id of ['low','strong','full','exercise']) assert.ok(equilibrium(id).co > 5);
  for (const id of ['high','weak','empty']) assert.ok(equilibrium(id).co < 5);
});

test('PV summaries follow each loop, with regurgitant volume called out', () => {
  for (const id of ['as','ar','ms','mr','hfref','hfpef']) {
    const { plot } = figureFor('pv',id);
    const m = Object.fromEntries(plot.changes.map(c => [c.key,c]));
    assert.equal(m.edv.v - m.esv.v, m.sv.v);
    assert.equal(Math.round(100*m.sv.v/m.edv.v), m.ef.v);
    assert.equal(plot.regurg, ['mr','ar'].includes(id));
    assert.equal(m.sv.arrow, plot.regurg ? '↑' : '↓');
    if (id === 'as') assert.equal(m.peak.arrow, '↑');
    if (id === 'hfpef') assert.equal(m.ef.arrow, '↔');
  }
});

test('Decks progress through difficulty levels and preserve topic coverage', () => {
  for (let n=0; n<60; n++) {
    for (const mode of ['mixed','identify','predict','cell','node','jvp','flow']) {
      const deck = makeDeck(mode);
      const levels = deck.map(q => q.level);
      assert.deepEqual(levels, mode === 'mixed' ? [0,0,0,0,0,1,1,2,2,2] : [0,0,1,1,2]);
      for (const q of deck) assert.ok(q.choices.includes(q.answer));
      if (mode === 'mixed') {
        for (const game of Object.keys(games)) assert.equal(deck.filter(q => q.game === game).length, 2);
        assert.equal(deck.filter(q => q.game === 'pv' && q.predict).length, 1);
      } else if (['identify','predict'].includes(mode)) {
        assert.ok(deck.every(q => q.game === 'pv' && !!q.predict === (mode === 'predict')));
      } else assert.ok(deck.every(q => q.game === mode));
    }
  }
});

test('A timeout breaks the streak. Retry includes only missed items and retains their keys', () => {
  const deck = makeDeck('cell');
  const picks = deck.map(q => q.answer);
  picks[2] = null;
  picks[3] = deck[3].choices.find(c => c !== deck[3].answer);
  const stats = score(deck, picks);
  assert.deepEqual(stats, { xp:42, streak:1, correct:3, best:2, reward:20, misses:[2,3], accuracy:60 });
  const retry = makeDeck('retry', stats.misses.map(i => deck[i]));
  assert.equal(retry.length,2);
  assert.deepEqual(new Set(retry.map(q => q.answer)), new Set([deck[2].answer,deck[3].answer]));
  assert.equal(score(retry,retry.map(q => q.answer)).accuracy, 100);
});

test('Room players get identical questions and the server scores the same answer as the browser', async () => {
  const { simpleWhy } = await load('plain');
  for (const q of questions) {
    assert.ok(simpleWhy(q) && simpleWhy(q) !== q.why, q.ask);
    assert.equal(q.choices[0], q.answer, q.ask);
  }
  for (const mode of ['mixed','identify','predict','cell','node','jvp','flow']) {
    const match = { seed:42, orders:Array.from({length:mode==='mixed'?10:5}, () => [2,3,0,1]) };
    const deck = makeDeck(mode,null,match);
    assert.deepEqual(deck,makeDeck(mode,null,match));
    assert.equal(deck.length,match.orders.length);
    assert.equal(score(deck,deck.map(q=>q.choices[2])).correct,deck.length);
  }
});
