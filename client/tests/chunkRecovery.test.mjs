import test from 'node:test';
import assert from 'node:assert/strict';
import { installChunkRecovery } from '../src/app/chunkRecovery.mjs';

function tab(storage = new Map(), resume = false) {
  const win = new EventTarget();
  let reloads = 0;
  Object.assign(win, {
    navigator: { onLine: true },
    performance: { now: () => 1000 },
    sessionStorage: { getItem: k => storage.get(k), setItem: (k, v) => storage.set(k, v) },
    location: { reload: () => reloads++ },
  });
  installChunkRecovery(win, () => resume);
  win.fail = (message = 'Failed to fetch dynamically imported module: /static/AccountTools-old.js') => {
    win.dispatchEvent(Object.assign(new Event('vite:preloadError'), { payload: new Error(message) }));
    return reloads;
  };
  return win;
}

test('two missing widgets trigger only one startup reload, even across navigation', () => {
  const storage = new Map();
  const win = tab(storage);
  assert.equal(win.fail(), 1);
  assert.equal(win.fail('Unable to preload CSS for /static/tasks.css'), 1);
  assert.equal(tab(storage).fail(), 0);
});

test('avoid reloading offline, with blocked storage or for application errors', () => {
  const win = tab();
  assert.equal(win.fail('Cannot read properties of null'), 0);
  win.navigator.onLine = false;
  assert.equal(win.fail(), 0);
  assert.equal(tab(null).fail(), 0);
});

test('protect ongoing sessions while retaining saved match recovery', () => {
  const win = tab();
  win.dispatchEvent(new Event('keydown'));
  assert.equal(win.fail(), 0);
  const late = tab();
  late.performance.now = () => 30000;
  assert.equal(late.fail(), 0);
  const match = tab(new Map(), true);
  match.dispatchEvent(new Event('pointerdown'));
  assert.equal(match.fail(), 1);
});
