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

test('Step 2 and fast HY rounds keep their existing answer length limit', () => {
  for (const q of [...bank.hyQuestions.filter(q => q.exam === 'S2'), ...bank.hyCyber]) {
    const longest = Math.max(...q.wrong.map(w => w.length));
    assert(q.answer.length <= longest + Math.max(4, longest * 0.15), q.id);
  }
});

test('Step 1 HY keeps every eligible unique recall, including images, explanations and review choices', () => {
  const source = require('./bank/past-usmle.json');
  const rows = bank.hyQuestions.filter(q => q.exam === 'S1');
  const byId = new Map(rows.map(q => [q.id,q]));
  assert.equal(source.edition,16677);
  assert.equal(rows.length,source.edition - source.excluded);
  assert.equal(byId.size,16130);
  assert.equal(rows.filter(q => q.image).length,331);
  for (const q of source.questions.filter(q => q.exam === 'S1')) {
    const item = byId.get(q.id);
    assert.equal(item.question,q.question);
    assert.equal(item.image,q.img);
    assert.equal(item.imageAlt,q.imgAlt);
    assert.equal(item.answer,q.answer);
    assert.deepEqual(item.wrong,q.wrong);
    assert.deepEqual(item.review,q.review);
    assert.deepEqual(item.notes,q.notes);
    assert.ok(item.explanation.trim());
    if (q.id !== 'PU-s1-x17-334') assert.equal(item.explanation,q.explanation);
  }
  for (const id of ['2014-891','2014-892','x77-018','x91-045','x101-002','x140-018','x153-031','x158-007','x158-035']) {
    assert(!byId.has('PU-s1-' + id));
  }
});

test('Step 1 sprint reading budget includes the choices and preserves review alignment', () => {
  const words = s => s.trim().split(/\s+/).length;
  const rows = bank.hyQuestions.filter(q => q.exam === 'S1');
  for (const q of rows) {
    const options = [q.answer,...q.wrong];
    assert([3,4].includes(options.length), q.id);
    assert.equal(new Set(options.map(o => o.trim().toLowerCase())).size,options.length,q.id);
    assert(options.every(o => o.trim()),q.id);
    assert(words(q.question)<=40,q.id);
    assert(words([q.question,...options].join(' '))<=60,q.id);
    if (q.review) assert.equal(q.review.length,options.length,q.id);
  }
  const dosing = rows.find(q=>q.id==='PU-s1-x142-030');
  assert.equal(dosing.answer,'Usual loading dose, then q16h');
  assert.match(dosing.review[0],/Usual loading dose.*16 hours/);
  for (const [i,label] of dosing.wrong.entries()) {
    const [,dose,hours] = label.match(/^(\w+).*q(\d+)h$/);
    assert(dosing.review[i+1].startsWith(dose));
    assert(dosing.review[i+1].includes(hours+' hours'));
  }
});

test('Step 1 adaptation ranks same-item differentials and rejects unsafe truncation', async () => {
  const {adapt} = await import('../../tools/past-usmle-pool/sprint.mjs');
  const row = { id:'PU-s1-example-001', question:'Which valve?', answer:'Mitral valve',
    wrong:['Aorta','Tricuspid valve','Pulmonary valve','Left atrium'],
    explanation:'Compare the tricuspid valve.' };
  adapt([row]);
  assert.equal(row.wrong[0],'Tricuspid valve');
  assert(!row.wrong.includes('Aorta'));
  assert.throws(()=>adapt([{...row, question:'word '.repeat(41)}]),/shorter game version/);
});

test('Step 1 fast questions have distinct sources and use a real alternative from the same item', () => {
  const src = new Map(bank.hyQuestions.map(q => [q.id,q]));
  const fast = bank.hyCyber.filter(q => q.sourceId);
  assert(fast.length >= 2000);
  assert.equal(new Set(fast.map(q => q.sourceId)).size,fast.length);
  assert.equal(new Set(fast.map(q => q.question.toLowerCase())).size,fast.length);
  assert(fast.some(q => q.image));
  for (const q of fast) {
    const full = src.get(q.sourceId);
    assert.equal(full.exam,'S1');
    assert.equal(q.answer,full.answer);
    assert.equal(q.wrong.length,1);
    assert(full.wrong.includes(q.wrong[0]));
    assert.equal(q.image,full.image);
    assert.equal(q.explanation,full.explanation);
  }
});

test('a figure reaches live play and original choices and rationale are revealed only after answers', t => {
  t.mock.timers.enable({apis:['setTimeout','Date'],now:Date.now()});
  const {send,start,messages,lobby}=room(t);
  const image = bank.hyQuestions.find(q => q.exam === 'S1' && q.image && q.review);
  send('b','ss_focus',{action:'share',rows:[[image.id,'knowledge_gap']]});
  send('a','ss_focus',{action:'pick',id:'b',rating:'knowledge_gap'});
  const s=start({});
  t.mock.timers.tick(5000);
  const live=messages.findLast(m=>m.event==='ss_question').msg;
  assert.equal(live.id,image.id);
  assert.equal(live.image,image.image);
  assert.equal(live.imageAlt,image.imageAlt);
  assert(!('review' in live || 'notes' in live || 'explanation' in live));
  for(const id of lobby.players.keys()) send(id,'ss_answer',{index:s.queue[0].correctIndex});
  t.mock.timers.tick(700);
  const reveal=messages.findLast(m=>m.event==='ss_reveal').msg;
  assert.equal(reveal.options[reveal.correctIndex],image.review[0]);
  assert.equal(reveal.explanation,image.explanation);
  assert.equal(s.history[0].image,image.image);
  assert.deepEqual(s.history[0].options,reveal.options);
});

test('a priority recall cannot reappear in the fast round of the same match', t => {
  const {send,start}=room(t);
  const fast=bank.hyCyber.find(q=>q.sourceId);
  send('b','ss_focus',{action:'share',rows:[fast.id,fast.sourceId].map(id=>[id,'knowledge_gap'])});
  send('a','ss_focus',{action:'pick',id:'b',rating:'knowledge_gap'});
  const s=start({cyber:true,count:50});
  assert(s.queue.some(q=>q.id===fast.id));
  assert.equal(new Set(s.queue.map(q=>q.sourceId || q.id)).size,50);
});
