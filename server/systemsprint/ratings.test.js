'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { EventEmitter } = require('node:events');
const create = require('./game');
const bank = require('./bank');

function setup(t) {
  const players = new Map(['host','guest'].map(id => [id,{ id,username:id }]));
  const lobby = { id:'room',hostId:'host',players,status:'waiting',gameMode:'system_sprint' };
  const sockets = new Map();
  const states = [];
  const io = { sockets:{sockets}, to:() => ({emit:(event,msg) => {
    if (event === 'ss_focus_state') states.push(msg);
  }}) };
  const game = create({io,lobbies:new Map([[lobby.id,lobby]]),shuffle:a=>[...a],lobbyPayload:()=>({})});
  for (const id of players.keys()) {
    const socket = Object.assign(new EventEmitter(),{id,lobbyId:lobby.id});
    sockets.set(id,socket);
    game.attach(socket);
  }
  t.after(() => game.reset(lobby));
  const send = (id,data) => sockets.get(id).emit('ss_focus',data);
  const share = rows => send('guest',{action:'share',rows});
  const pick = (rating,who='host') => send(who,{action:'pick',id:'guest',rating});
  function start(options={}) {
    lobby.ssOptions = {count:10,...options};
    game.start(lobby);
    return lobby.ss.queue;
  }
  return { share,pick,start,states,lobby,sockets,game };
}

const [gap, lucky] = bank.questions.filter(q=>q.system==='psychiatry').slice(-2);
test('only the host can prioritise a shared category and sharing expires at start', t=>{
  const {share,pick,start,states,lobby,game}=setup(t);
  pick('knowledge_gap');
  assert.equal(states.length,0);
  share([[gap.id,'knowledge_gap'],[lucky.id,'lucky_guess']]);
  pick('knowledge_gap','guest');
  pick('invalid');
  assert.deepEqual(states,[{ids:['guest'],pick:null}]);
  pick('lucky_guess');
  assert.equal(JSON.stringify(states).includes(lucky.id),false);
  const queue=start();
  assert.equal(queue.length,10);
  assert.equal(queue[0].id,lucky.id);
  assert.equal(new Set(queue.map(q=>q.id)).size,10);
  game.reset(lobby);
  lobby.status='waiting';
  assert(!start().some(q=>q.id===lucky.id));
});

test('withdrawal removes priority immediately',t=>{
  const {share,pick,start,states}=setup(t);
  share([[gap.id,'knowledge_gap']]);
  pick('knowledge_gap');
  share(null);
  assert.deepEqual(states.at(-1),{ids:[],pick:null});
  assert(!start().some(q=>q.id===gap.id));
});

test('skip exclusions win and HY cyber rounds keep their own priority',t=>{
  const {share,pick,start,sockets}=setup(t);
  const [first,second]=bank.hyQuestions.filter(q=>q.exam==='S1').slice(-2);
  const fast=bank.hyCyber.filter(q=>q.exam==='S1').at(-1);
  share([first,second,fast].map(q=>[q.id,'knowledge_gap']));
  pick('knowledge_gap');
  sockets.get('guest').ssSeen=new Map([[first.id,Date.now()]]);
  const queue=start({hy:true,exam:'step1',cyber:true,skipSeen:'today',skipFrom:Date.now()-1000});
  assert(!queue.some(q=>q.id===first.id));
  assert.equal(queue[0].id,second.id);
  assert.equal(queue.find(q=>q.cyber).id,fast.id);
});
