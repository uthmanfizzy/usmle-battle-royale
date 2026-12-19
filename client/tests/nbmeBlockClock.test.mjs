import test from 'node:test';
import assert from 'node:assert/strict';
import { createBlockClock, savedBlockMs } from '../src/data/nbme/blockClock.js';

function browser(initial, focused = true) {
  let now = 0;
  const win = new EventTarget(), doc = new EventTarget();
  const timers = new Set(), saves = [], ticks = [];
  win.setInterval = fn => { timers.add(fn); return fn; };
  win.clearInterval = fn => timers.delete(fn);
  doc.hasFocus = () => focused;
  doc.hidden = false;
  const clock = createBlockClock(initial, () => now);
  const mount = () => clock.watch(win, doc, ms => ticks.push(ms), ms => saves.push(ms));
  return {
    clock, timers, saves, ticks, mount, leave: mount(),
    advance(ms) { now += ms; timers.forEach(fn => fn()); },
    focus(value) { focused = value; win.dispatchEvent(new Event(value ? 'focus' : 'blur')); },
    hide(value) { doc.hidden = value; doc.dispatchEvent(new Event('visibilitychange')); },
    page(event) { win.dispatchEvent(new Event(event)); },
    lifecycle(event) { doc.dispatchEvent(new Event(event)); },
  };
}

test('visible but unfocused windows do not spend Learn or Exam time', () => {
  const b = browser({spent:12000});
  b.advance(1250);
  b.focus(false);
  b.advance(3600000);
  assert.deepEqual(b.saves,[13250]);
  assert.equal(b.timers.size,0);
  b.focus(true);
  b.focus(true);
  assert.equal(b.timers.size,1);
  b.advance(1000);
  assert.equal(b.clock.read(),14250);
  assert.equal(90000 - b.clock.read(),75750);
});

test('foreground events in either order must satisfy both visibility and focus', () => {
  const b = browser(null,false);
  b.advance(3000);
  b.hide(true); b.focus(true); b.advance(1000);
  assert.equal(b.clock.read(),0);
  b.hide(false); b.advance(700);
  b.focus(false); b.hide(true); b.hide(false); b.advance(1000);
  assert.equal(b.clock.read(),700);
  b.focus(true); b.advance(300);
  assert.equal(b.clock.read(),1000);
});

test('back-forward cache and page freeze have independent resume events', () => {
  const b = browser();
  b.advance(900);
  b.page('pagehide'); b.lifecycle('freeze');
  b.focus(true); b.advance(1000);
  b.page('pageshow'); b.advance(1000);
  assert.deepEqual(b.saves,[900]);
  b.lifecycle('resume'); b.advance(300);
  assert.equal(b.clock.read(),1200);
});

test('exit, remount, and Strict Mode cleanup leave only one clock', () => {
  const b = browser();
  b.leave();
  const stop = b.mount();
  b.advance(1700); stop(); b.focus(true); b.advance(4000);
  assert.equal(b.timers.size,0);
  const next = browser({spent:b.saves.at(-1)});
  next.advance(200);
  assert.equal(next.clock.read(),1900);
});

test('suspension without a visibility event cannot expire an exam', () => {
  const b = browser();
  b.advance(1000); b.advance(3600000); b.advance(1000);
  assert.equal(b.clock.read(),2000);
});

test('legacy timestamps never turn time away into study time', () => {
  assert.equal(savedBlockMs({startedAt:1,deadline:90001}),0);
  assert.equal(savedBlockMs({spent:1325,startedAt:1}),1325);
  assert.equal(savedBlockMs({spent:-200}),0);
});
