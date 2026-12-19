import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

async function setup(t) {
  const vite = await createServer({configFile:false,esbuild:{jsx:'automatic'},server:{middlewareMode:true,ws:false,watch:null}});
  const old = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  const data = new Map([['authToken','token'],['user','{"id":"me"}'],['mv_story_exam','smle']]);
  Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{
    getItem:k=>data.get(k) ?? null, setItem:(k,v)=>data.set(k,v), removeItem:k=>data.delete(k),
  }});
  t.after(async () => {
    if (old) Object.defineProperty(globalThis,'localStorage',old);
    else delete globalThis.localStorage;
    await vite.close();
  });
  return vite;
}

test('Training Grounds ignores retired exam and deck links on both steps', async t => {
  const vite = await setup(t);
  const {StoryMenu} = await vite.ssrLoadModule('/src/components/ModeSplit.jsx');
  for (const step of ['1','2']) {
    localStorage.setItem('mv_fa_step',step);
    const html = renderToStaticMarkup(createElement(StoryMenu,{course:'medicine',initialSub:'flash'}));
    assert.match(html,/RETRAINING/);
    assert.doesNotMatch(html,/OET|UKMLA|PLAB|Saudi MLE|flashcards|AnKing/i);
    assert.equal(html.includes('INNER CIRCLE'),step === '2');
    const fa = renderToStaticMarkup(createElement(StoryMenu,{course:'medicine',initialSub:'fa'}));
    assert.equal(fa.includes('FA CLINICAL ALGORITHMS'),step === '2');
  }
});

test('a stale empty poll cannot erase a join and a stale session cannot undo a leave', async t => {
  const vite = await setup(t);
  const tracker = await vite.ssrLoadModule('/src/studyTracker.js');
  const joined = {id:'st_abc123',startedAt:'2026-01-01',members:[{id:'me'},{id:'friend'}]};
  const response = session => Response.json({session,boot:'boot',incoming:[]});
  let resolvePoll;
  t.mock.method(globalThis,'fetch',async url => {
    if (url.endsWith('/state')) return new Promise(resolve => { resolvePoll = resolve; });
    return response(url.endsWith('/respond') ? joined : null);
  });
  const first = tracker.refreshStudy();
  await tracker.answerStudyRequest(joined.id,true);
  resolvePoll(response(null));
  assert.deepEqual((await first).session,joined);
  const second = tracker.refreshStudy();
  await tracker.leaveStudySession();
  resolvePoll(response(joined));
  assert.equal((await second).session,null);
});

test('Story Mode stays hidden pending permission and Training Grounds remains available', async t => {
  const vite = await setup(t);
  const {default: ModeSplit} = await vite.ssrLoadModule('/src/components/ModeSplit.jsx');
  const html = renderToStaticMarkup(createElement(ModeSplit,{}));
  assert.doesNotMatch(html,/Story Mode|Under development/);
  assert.match(html,/Training Grounds/);
});

test('a tracker member can be offline even with previous study activity', async t => {
  const vite = await setup(t);
  const {FriendsPanel} = await vite.ssrLoadModule('/src/components/FriendsDropdown.jsx');
  const friend = {id:'friend',username:'Example'};
  const render = online => renderToStaticMarkup(createElement(FriendsPanel,{
    user:{id:'me'}, directory:{friends:[friend],presence:{friend:{online,studying:{label:'Medworld'}}}},
    study:{session:{members:[friend]}},unread:{counts:{}},reqs:{requests:[]},
  }));
  assert.match(render(false),/Offline/);
  assert.doesNotMatch(render(false),/studying|Medworld/i);
  assert.match(render(true),/Medworld/);
});
