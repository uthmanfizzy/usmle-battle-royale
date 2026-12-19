// Round for display but reserve 100% for the last answered question.
export function completionPercent(done, total) {
  if (!(total > 0) || !(done > 0)) return 0;
  return done >= total ? 100 : Math.min(99, Math.round(100 * done / total));
}

// Serialize repeated answers to one question without blocking unrelated saves.
// Keep the pending set across route changes so a returning picker can wait.
export function createAnswerQueue() {
  const pending = new Map();
  const failed = new Set();
  function save(id, write) {
    const request = Promise.resolve(pending.get(id)).then(write).then(() => {
      failed.delete(id);
    }, () => {
      failed.add(id);
    }).finally(() => {
      if (pending.get(id) === request) pending.delete(id);
    });
    pending.set(id, request);
    return request;
  }
  async function settle() {
    while (pending.size) await Promise.all(pending.values());
    return failed.size === 0;
  }
  return { save, settle };
}
