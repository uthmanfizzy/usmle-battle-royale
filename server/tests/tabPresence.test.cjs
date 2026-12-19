const test = require('node:test');
const assert = require('node:assert/strict');
const { tabPresence } = require('../social/tabPresence');

test('stale foreground activity expires even when a background tab keeps beating', () => {
  const activity = {label:'Qbank'};
  const tabs = new Map([
    ['phone',{beat:1000,hidden:false,activity,since:1000}],
    ['pc',{beat:30000,hidden:true,activity:null}],
  ]);
  const entry = {tabs,lastBeat:30000};
  assert.equal(tabPresence(entry,30000).activity,activity);
  assert.equal(tabPresence(entry,46000).idle,true);
  assert.equal(tabs.has('phone'),false);
  assert.deepEqual(tabPresence(entry,180000),{beat:30000,gone:true});
});

test('closing the final tab removes study activity immediately', () => {
  assert.equal(tabPresence({tabs:new Map(),lastBeat:100},101).gone,true);
  assert.equal(tabPresence(undefined,101),null);
});
