const test = require('node:test');
const assert = require('node:assert/strict');
const attach = require('../social/studySessions');

test('a second device sees joins, personal reopens, counts and leaves', async () => {
  const routes = new Map();
  const register = (path, ...handlers) => routes.set(path, handlers.at(-1));
  const study = attach({app:{get:register,post:register},rateLimit:()=>null,areFriends:async()=>true});
  const device = userId => async (action='state',body={}) => {
    let result;
    await routes.get('/api/study/'+action)({userId,body},{set(){},json(data){result=data;}});
    return result.session;
  };
  const id = '00000000-0000-0000-0000-000000000001';
  const phone = device(id), pc = device(id), friend = device('00000000-0000-0000-0000-000000000002');
  const invite = await friend('invite',{userId:id});
  const joined = await phone('respond',{sessionId:invite.id,accept:true});
  assert.deepEqual(await pc(),joined);
  study.noteAnswered(id,3,{quick:3});
  const before = await friend();
  const opened = await phone('open');
  assert.ok(opened.openedAt);
  assert.equal(opened.members.find(m=>m.id===id).count,3);
  assert.deepEqual(await pc(),opened);
  assert.deepEqual(await friend(),before);
  await phone('leave');
  assert.equal(await pc(),null);
});
