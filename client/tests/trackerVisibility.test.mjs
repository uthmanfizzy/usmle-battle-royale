import test from 'node:test';
import assert from 'node:assert/strict';
import { setTrackerHidden, trackerHidden, subscribeTrackerVisibility } from '../src/trackerVisibility.mjs';

const session = { id: 'st_shared', startedAt: '2026-01-01T12:00:00Z', members: [
  {id:'alice', count:15, kinds:{quick:5,medium:6,long:4}}, {id:'bob',count:8},
]};
const state = { session, incoming: [] };

test('closing is personal and rejoining leaves the live totals untouched', () => {
  const changes = [];
  const unsubscribe = subscribeTrackerVisibility(() => changes.push(trackerHidden('alice', state)));
  setTrackerHidden('alice', state);
  assert.equal(trackerHidden('bob', state), false);
  const fresh = structuredClone(state);
  fresh.session.members[0].count++;
  fresh.session.members[0].kinds.long++;
  assert.equal(trackerHidden('alice', fresh), true);
  setTrackerHidden('alice', null);
  unsubscribe();
  assert.deepEqual(changes, [true, false]);
  assert.equal(trackerHidden('alice', fresh), false);
  assert.deepEqual(fresh.session.members[0], {id:'alice',count:16,kinds:{quick:5,medium:6,long:5}});
  assert.equal(fresh.session.startedAt, session.startedAt);
});

test('a new session, newly accepted request or incoming invitation is visible', () => {
  setTrackerHidden('bob', {...state,session:{...session,startedAt:null}});
  assert.equal(trackerHidden('bob', state), false);
  setTrackerHidden('bob', state);
  assert.equal(trackerHidden('bob', {...state,session:{...session,id:'other'}}), false);
  const invited = {...state,incoming:[{sessionId:'other',at:12}]};
  assert.equal(trackerHidden('bob', invited), false);
  setTrackerHidden('bob', invited);
  assert.equal(trackerHidden('bob', invited), true);
  assert.equal(trackerHidden('bob', {...state,incoming:[{sessionId:'other',at:13}]}), false);
});

test('hidden state survives reload without storing profile or score data', async () => {
  const data = new Map();
  const previous = Object.getOwnPropertyDescriptor(globalThis,'sessionStorage');
  Object.defineProperty(globalThis,'sessionStorage',{configurable:true,value:{
    getItem: k => data.get(k) ?? null, setItem: (k,v) => data.set(k,v), removeItem:k => data.delete(k),
  }});
  try {
    setTrackerHidden('alice',state);
    const reloaded = await import('../src/trackerVisibility.mjs?reload');
    assert.equal(reloaded.trackerHidden('alice',state),true);
    assert.doesNotMatch([...data.values()].join(''), /members|count|bob/);
    reloaded.setTrackerHidden('alice',null);
    assert.equal(data.size,0);
  } finally {
    if (previous) Object.defineProperty(globalThis,'sessionStorage',previous);
    else delete globalThis.sessionStorage;
  }
});

test('opening the same running session on another device restores a dismissed panel', () => {
  setTrackerHidden('carol',state);
  assert.equal(trackerHidden('carol',state),true);
  assert.equal(trackerHidden('carol',{...state,session:{...session,openedAt:1234}}),false);
});
