// A tab can outlive the deployment that supplied its module URLs. Never
// interrupt an active session just because an optional import failed.
export function isChunkFailure(error) {
  return /failed to fetch dynamically imported module|error loading dynamically imported module|importing a module script failed|unable to preload css|loading chunk .* failed/i.test(error?.message || '');
}

export function installChunkRecovery(win, canResume) {
  let interacted = false;
  let reloading = false;
  const markActive = () => { interacted = true; };
  for (const type of ['pointerdown', 'keydown', 'input']) {
    win.addEventListener(type, markActive, { once: true, capture: true });
  }
  win.addEventListener('vite:preloadError', event => {
    if (reloading || !win.navigator.onLine || !isChunkFailure(event.payload)) return;
    const startup = !interacted && win.performance.now() < 15000;
    if (!startup && !canResume()) return;
    try {
      // One guard shared by all imports, including concurrent widget failures.
      const key = 'mv_chunk_reload';
      const last = win.sessionStorage.getItem(key);
      if (last && Date.now() - Number(last) < 60000) return;
      win.sessionStorage.setItem(key, String(Date.now()));
      reloading = true;
      win.location.reload();
    } catch {
      // If storage is blocked we cannot guard against a reload loop.
    }
    // Let React catch the original rejection if navigation is cancelled.
  });
}
