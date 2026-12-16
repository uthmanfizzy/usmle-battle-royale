'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { EventEmitter } = require('node:events');
const create = require('./game');
const bank = require('./bank');

function room(t) {
  const players = new Map(['a','b','c'].map(id => [id,{id,username:id}]));
  const lobby = { id:'test',hostId:'a',players,status:'waiting',gameMode:'system_sprint' };
  const sockets = new Map();
  const messages = [];
  const io = { sockets:{sockets}, to:id => ({emit:(event,msg) => messages.push({id,event,msg})}) };
  const game = create({io,lobbies:new Map([[lobby.id,lobby]]),shuffle:a=>[...a],lobbyPayload:()=>({})});
  for (const id of players.keys()) {
    const socket = Object.assign(new EventEmitter(),{id,lobbyId:lobby.id});
    sockets.set(id,socket);
    game.attach(socket);
  }
  t.after(() => game.reset(lobby));
  const send = (id,event,data) => sockets.get(id).emit(event,data);
  function start(options) {
    send('a','set_ss_options',{options:{hy:true,exam:'step1',count:10,...options}});
    game.start(lobby);
    return lobby.ss;
  }
  return {send,start,lobby,messages};
}

test('HY keeps the explanation out of the choice and excludes mislabeled statistics', () => {
  const pool = new Map(bank.hyQuestions.map(q=>[q.id,q]));
  const q = pool.get('PU-s1-x17-334');
  assert.equal(q.answer,'Hyperglycemia');
  assert.match(q.explanation,/insulin/);
  for (const id of ['PU-s1-x01-389','PU-s1-2014-089','PU-s1-x23-144','PU-s2-2023-07-147']) assert(!pool.has(id));
  for (const item of [...bank.questions,...bank.imageQuestions,...bank.cyber,...bank.hyQuestions,...bank.hyCyber]) {
    assert.doesNotMatch(item.topic,/biostat/i);
    assert.equal(new Set([item.answer,...item.wrong]).size,item.wrong.length+1);
  }
});

for (const [scope,expected] of [[null,1],[['host'],2],[['b'],3],[['a','b'],1]]) {
  test('Skip done uses only selected histories '+JSON.stringify(scope),t=>{
    const {send,start}=room(t);
    const rows=bank.hyQuestions.filter(q=>q.exam==='S1');
    const now=Date.now();
    const keep=['PU-s1-x17-334','PU-s1-x01-001'];
    assert(keep.every(id=>rows.some(q=>q.id===id)));
    send('a','ss_seen',{seen:Object.fromEntries(rows.filter(q=>!keep.includes(q.id)).map(q=>[q.id,now]))});
    send('b','ss_seen',{seen:Object.fromEntries(rows.filter(q=>q.id!==keep[1]).slice(0,-2).map(q=>[q.id,now]))});
    const s=start({skipSeen:'today',skipFrom:now-5000,skipPlayers:scope});
    assert.equal(s.queue.length,expected);
    assert.equal(s.queue.some(q=>q.id===keep[0]),scope?.[0]==='host');
  });
}

test('The host can disable Skip done and guests cannot change the settings',t=>{
  const {send,start,lobby}=room(t);
  send('b','set_ss_options',{options:{count:50}});
  assert.equal(lobby.ssOptions,undefined);
  send('a','ss_seen',{seen:Object.fromEntries(bank.hyQuestions.map(q=>[q.id,Date.now()]))});
  assert.equal(start({skipSeen:'off'}).queue.length,10);
});

test('Each player picks keeps the fast round aligned across both exams and Mix',t=>{
  const {send,start}=room(t);
  send('a','ss_pick_exam',{exam:'step1'});
  send('b','ss_pick_exam',{exam:'step2'});
  const s=start({exam:'each',count:50,cyber:true});
  assert.equal(s.cyberAt,33);
  for(const [track,run] of Object.entries(s.tracks)) {
    assert.equal(new Set(run.map(q=>q.id)).size,50);
    run.forEach((q,i)=>{
      if(track!=='all') assert.equal(q.exam,track==='step1'?'S1':'S2');
      assert.equal(q.cyber,i>=33);
      assert.equal(q.options[q.correctIndex],q.answer);
      if(q.cyber) assert.equal(q.options.length,2);
    });
  }
  for(const q of bank.hyCyber) {
    assert(q.question.length<=55);
    assert(Math.max(q.answer.length,q.wrong[0].length)<=26);
  }
});

test('A depleted fast track never borrows long recall stems or changes clocks',t=>{
  const {send,start}=room(t);
  const seen=bank.hyCyber.filter(q=>q.exam==='S2').slice(1);
  send('b','ss_seen',{seen:Object.fromEntries(seen.map(q=>[q.id,Date.now()]))});
  send('a','ss_pick_exam',{exam:'step1'});
  send('b','ss_pick_exam',{exam:'step2'});
  const s=start({exam:'each',cyber:true,skipSeen:'today',skipFrom:Date.now()-10000});
  for(const run of Object.values(s.tracks)) {
    assert.equal(run.findIndex(q=>q.cyber),9);
    assert(run[9].cyberOnly);
  }
});

test('Mixed-exam lobby enters one shared 10-second breach and awards double points',t=>{
  t.mock.timers.enable({apis:['setTimeout','Date'],now:Date.now()});
  const {send,start,messages,lobby}=room(t);
  send('a','ss_pick_exam',{exam:'step1'});
  send('b','ss_pick_exam',{exam:'step2'});
  const s=start({exam:'each',cyber:true,count:10});
  t.mock.timers.tick(5000);
  for(let i=0;i<8;i++) {
    if(i===7) {
      assert.equal(s.phase,'cyber');
      assert.equal(messages.filter(x=>x.event==='ss_cyber').length,1);
      t.mock.timers.tick(10000);
    }
    assert.equal(s.phase,'question');
    for(const id of lobby.players.keys()) {
      const q=messages.findLast(m=>m.id===id&&m.event==='ss_question').msg;
      assert.equal(q.seconds,i===7?10:20);
      assert(!('correctIndex' in q || 'answer' in q || 'explanation' in q));
      const row=s.tracks[s.trackOf.get(id)][i];
      send(id,'ss_answer',{index:row.correctIndex});
    }
    t.mock.timers.tick(700);
    assert.equal(s.phase,'explain');
    for(const [id,p] of lobby.players) {
      assert.equal(p.score,i===7?9:i+1);
      send(id,'ss_skip',{});
    }
    t.mock.timers.tick(250);
  }
});

test('HY never shows the answer as the clearly longest choice', () => {
  for (const q of bank.hyQuestions) {
    const longest = Math.max(...q.wrong.map(w => w.length));
    assert(q.answer.length <= longest + Math.max(4, longest * 0.15), q.id);
  }
});
