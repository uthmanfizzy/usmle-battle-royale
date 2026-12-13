import test from 'node:test';
import assert from 'node:assert/strict';
import { askForAlerts, chime, listenForAudio, taskSender, taskText } from '../src/tasks/alerts.mjs';

test('sender name is optional and old tasks stay readable', () => {
  assert.deepEqual(taskSender({ body: taskText('  Aunt  Jo ', 'Call me\nwhen free') }),
    { name: 'Aunt Jo', text: 'Call me\nwhen free' });
  assert.equal(taskText(' ', '  Call me '), 'Call me');
  assert.deepEqual(taskSender({ body: 'From the shop, get milk' }),
    { name: '', text: 'From the shop, get milk' });
  assert.equal(taskText('Mum', 'x'.repeat(151)).length, 160);
});

test('prompt starts during the click gesture and skips existing grants', async () => {
  let called = false;
  const pending = askForAlerts({ permission: 'default', requestPermission() {
    called = true;
    return Promise.resolve('granted');
  } });
  assert.equal(called, true);
  await pending;
  await askForAlerts({ permission: 'granted' });
});

test('blocked and dismissed prompts give different instructions', async () => {
  await assert.rejects(askForAlerts({ permission: 'denied' }), /site settings/);
  await assert.rejects(askForAlerts({ permission: 'default', requestPermission: async () => 'default' }), /bell/);
});

test('a gesture unlocks two notes and duplicate events are coalesced', t => {
  const listeners = new Map();
  const store = new Map();
  const starts = [];
  const oldStorage = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  t.after(() => {
    delete globalThis.window;
    if (oldStorage) Object.defineProperty(globalThis, 'localStorage', oldStorage);
    else delete globalThis.localStorage;
  });
  Object.defineProperty(globalThis, 'localStorage', { configurable: true,
    value: { getItem: k => store.get(k), setItem: (k,v) => store.set(k,v) } });
  globalThis.window = {
    addEventListener: (name, fn) => listeners.set(name, fn),
    removeEventListener: name => listeners.delete(name),
    AudioContext: class {
      state = 'suspended';
      currentTime = 0;
      async resume() { this.state = 'running'; }
      createOscillator() { return { frequency: {}, connect() {}, start: at => starts.push(at), stop() {} }; }
      createGain() { return { connect() {}, gain: {
        setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {},
      } }; }
    },
  };
  const cleanup = listenForAudio();
  chime();
  assert.equal(starts.length, 0);
  listeners.get('click')();
  chime();
  chime();
  assert.deepEqual(starts, [0, 0.14]);
  cleanup();
  assert.equal(listeners.size, 0);
});
