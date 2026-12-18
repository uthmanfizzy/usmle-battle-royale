import test from 'node:test';
import assert from 'node:assert/strict';
import { pendingRows, schedule, readTasks } from '../src/tasks/store.mjs';
import { taskSections, moveWithinSection } from '../src/tasks/sections.mjs';

const personal = [{id:'1',text:'Study'},{id:'2',text:'Gym'},{id:'3',text:'Done',done:true}];
const inbox = [{id:'1',body:'From Sam\nRead'},{id:'2',body:'Anonymous'},{id:'3',body:'From sam\nWalk'}];
const rows = pendingRows(personal,inbox);
const priorities = {'personal:1':'Low','received:1':'High','received:3':'Medium'};

test('personal, named and anonymous tasks form separate sections',()=>{
  const sections = taskSections(rows,'sender',priorities);
  assert.deepEqual(sections.map(g=>[g.title,g.rows.length]),[['My tasks',2],['From Sam',2],['Unknown sender',1]]);
  assert.equal(taskSections(rows,'all')[0].rows.length,5);
});

test('priority uses separate personal and inbox keys, with unassigned last',()=>{
  const sections = taskSections(rows,'priority',priorities);
  assert.deepEqual(sections.map(g=>g.title),['High','Medium','Low','No priority']);
  assert.deepEqual(sections.map(g=>g.rows[0].key),['received:1','received:3','personal:1','personal:2']);
});

test('moving inside a section preserves other positions including hidden tasks',()=>{
  const section = taskSections(rows,'sender')[1].rows;
  const expected = ['personal:1','personal:2','received:3','received:2','received:1'];
  assert.deepEqual(moveWithinSection(rows,section,1,0),expected);
  const previous = ['personal:1','personal:3','personal:2'];
  assert.deepEqual(moveWithinSection(rows,section,1,0,previous),[expected[0],'personal:3',...expected.slice(1)]);
});

test('group and priority survive reload without changing the next reminder',t=>{
  const list = schedule({items:personal,minutes:30,priorities,groupBy:'priority'},Date.now());
  const before = global.localStorage;
  t.after(()=>{global.localStorage=before;});
  global.localStorage={getItem:()=>JSON.stringify(list)};
  const saved = readTasks('test');
  assert.equal(saved.groupBy,'priority');
  assert.deepEqual(saved.priorities,priorities);
  assert.equal(saved.next,list.next);
});
