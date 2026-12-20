import test from 'node:test';
import assert from 'node:assert/strict';
import {filterMarked} from '../src/gaps/markedDate.mjs';
import {prepare, filterItems, weak} from '../src/gaps/retraining.js';

process.env.TZ = 'America/New_York';
const now = new Date('2026-03-09T12:00:00Z');
const rows = ['2026-03-09T04:00:00Z', '2026-03-09T03:59:59Z', '2026-03-08T05:00:00Z',
  '2026-03-03T05:00:00Z', '2026-03-03T04:59:59Z', undefined, 'bad'].map((at,id) =>
  ({at,id,mode:'medworld',rating:'knowledge_gap',q:'stem',a:'answer'}));
const ids = (period,from,through) => filterMarked(rows,{period,from,through},now).map(i => i.id);

test('presets follow local midnight across daylight saving time', () => {
  assert.deepEqual(ids('today'), [0]);
  assert.deepEqual(ids('yesterday'), [1,2]);
  assert.deepEqual(ids('before'), [1,2,3,4]);
  assert.deepEqual(ids('week'), [0,1,2,3]);
  assert.deepEqual(ids('all'), [0,1,2,3,4,5,6]);
});

test('custom dates include endpoints and exclude undated items even in exclusion mode', () => {
  assert.deepEqual(ids('include','2026-03-03','2026-03-08'), [1,2,3]);
  assert.deepEqual(ids('exclude','2026-03-08'), [3,4]);
  assert.deepEqual(ids('include',undefined,'2026-03-03'), [3,4]);
  assert.deepEqual(ids('exclude','2026-03-09','2026-03-08'), []);
  assert.deepEqual(ids('include'), []);
});

test('practice uses the latest rating before filtering by date', () => {
  const {items} = prepare([...rows,{...rows[1],id:0}]);
  const yesterday = filterMarked(items,{period:'yesterday'},now);
  assert.deepEqual(filterItems(yesterday,{ratings:weak,sizes:['short'],query:''}).map(i=>i.id), [1,2]);
});
