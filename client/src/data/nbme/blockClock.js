// Only a saved duration is safe to restore. A legacy start time or deadline
// cannot distinguish work on the block from time away from the app.
export function savedBlockMs(run) {
  return Number.isFinite(run?.spent) ? Math.max(0, run.spent) : 0;
}

export function createBlockClock(initial, now = () => performance.now()) {
  let spent = savedBlockMs(initial);
  let last = null;
  // A suspended device can miss both blur and visibilitychange. Discard a
  // missed stretch instead of charging a sleeping tab for the entire gap.
  function delta(time) {
    if (last === null) return 0;
    const ms = time - last;
    return ms >= 0 && ms <= 5000 ? ms : 0;
  }
  const read = () => spent + delta(now());

  function watch(win, doc, tick, checkpoint) {
    let timer;
    let away = false;
    let frozen = false;
    const visible = () => !away && !frozen && !doc.hidden && doc.hasFocus();
    function pause() {
      if (last === null) return;
      spent = read();
      last = null;
      win.clearInterval(timer);
      checkpoint(spent);
    }
    function sample() {
      if (!visible()) { pause(); return; }
      const time = now();
      spent += delta(time);
      last = time;
      tick(spent);
    }
    function sync() {
      if (!visible()) { pause(); return; }
      if (last !== null) return;
      last = now();
      timer = win.setInterval(sample, 1000);
    }
    const events = [
      [win, 'blur', pause], [win, 'focus', sync],
      [doc, 'visibilitychange', sync],
      [win, 'pagehide', () => { away = true; pause(); }],
      [win, 'pageshow', () => { away = false; sync(); }],
      [doc, 'freeze', () => { frozen = true; pause(); }],
      [doc, 'resume', () => { frozen = false; sync(); }],
    ];
    for (const [target, type, fn] of events) target.addEventListener(type, fn);
    sync();
    return () => {
      for (const [target, type, fn] of events) target.removeEventListener(type, fn);
      pause();
    };
  }
  return { read, watch };
}
