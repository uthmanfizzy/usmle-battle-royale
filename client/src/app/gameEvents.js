// The socket is shared with invites and other pages. Remove only the
// callbacks installed by this instance, including on StrictMode remounts.
export function gameEvents(socket) {
  const listeners = [];
  const timers = new Map();
  function on(event, handler) {
    listeners.push([event, handler]);
    socket.on(event, handler);
  }
  function schedule(name, action, delay) {
    clearTimeout(timers.get(name));
    timers.set(name, setTimeout(() => {
      timers.delete(name);
      action();
    }, delay));
  }
  function dispose() {
    for (const [event, handler] of listeners) socket.off(event, handler);
    listeners.length = 0;
    timers.forEach(timer => clearTimeout(timer));
    timers.clear();
  }
  return { on, schedule, dispose };
}
