export const INTERVALS = [5, 15, 30, 60, 120, 1440, 10080, 0];
export const MINUTE = 60000;
export const MAX_MINUTES = 525600;
const valid = n => Number.isInteger(n) && n >= 0 && n <= MAX_MINUTES;

// Personal schedules use milliseconds, received tasks use ISO timestamps.
// Sort a display copy only, preserving storage order for equal reminder times.
export function groupPending(tasks) {
  const scheduled = [];
  const off = [];
  for (const task of tasks) {
    if (task.done) continue;
    const at = task.next ?? Date.parse(task.next_at);
    if (Number.isFinite(at) && at > 0) scheduled.push({ task, at });
    else off.push(task);
  }
  scheduled.sort((a, b) => a.at - b.at);
  return { scheduled: scheduled.map(entry => entry.task), off };
}

// Keep the inbox contents on the server. Only namespaced IDs are needed
// to remember a mixed priority order on this browser.
export function pendingRows(personal, received, order) {
  function rows(tasks, source) {
    const { scheduled, off } = groupPending(tasks);
    return [...scheduled, ...off].map(task => ({ task, source, key: source + ':' + task.id }));
  }
  const result = [...rows(personal, 'personal'), ...rows(received, 'received')];
  if (!Array.isArray(order)) return result;
  const rank = new Map(order.map((key, i) => [key, i]));
  return result.sort((a, b) => (rank.get(a.key) ?? order.length) - (rank.get(b.key) ?? order.length));
}

export function movePriority(rows, from, to, previous = []) {
  const keys = rows.map(row => row.key);
  const [key] = keys.splice(from, 1);
  keys.splice(to, 0, key);
  // Preserve slots for completed tasks and requests still loading on refresh.
  const visible = new Set(keys);
  let i = 0;
  const order = previous.map(id => visible.has(id) ? keys[i++] : id);
  return order.concat(keys.slice(i));
}

export function readTasks(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(saved?.items) && valid(saved.minutes)) {
      const items = saved.items.filter(t => typeof t?.id === 'string' && typeof t.text === 'string' && t.text.trim());
      const trash = purgeTrash(Array.isArray(saved.trash) ? saved.trash.filter(t =>
        typeof t?.id === 'string' && typeof t.text === 'string' && Number.isFinite(t.deletedAt)) : []);
      return schedule({ ...saved, items, trash });
    }
  } catch { /* Storage may be unavailable in private browsing. */ }
  return { items: [], trash: [], minutes: 30, next: 0 };
}

// Legacy lists shared one timer. Preserve its outstanding snooze on upgrade.
// Tasks without a minutes override follow the personal default.
export function schedule(list, now = Date.now(), reset = false) {
  let next = 0;
  const items = list.items.map(task => {
    const custom = valid(task.minutes);
    const minutes = custom ? task.minutes : list.minutes;
    const existing = task.next ?? (!custom && !list.individual ? list.next : 0);
    let due = Number.isFinite(existing) && existing > 0 ? existing : 0;
    if (task.done || (!minutes && !task.once)) due = 0;
    else if (minutes && (!due || (reset && !custom))) due = now + minutes * MINUTE;
    if (due && (!next || due < next)) next = due;
    return { ...task, next: due };
  });
  return { ...list, individual: true, items, next };
}

export function takeDue(list, now = Date.now()) {
  const due = [];
  const items = list.items.map(task => {
    if (task.done || !task.next || task.next > now) return task;
    due.push(task);
    const interval = (task.minutes ?? list.minutes) * MINUTE;
    // Skip missed repeats, keeping the original cadence after a sleeping tab.
    const next = interval ? task.next + (Math.floor((now - task.next) / interval) + 1) * interval : 0;
    return { ...task, next, once: false };
  });
  return { due, list: schedule({ ...list, items }, now) };
}

export function snooze(list, due, now = Date.now()) {
  const ids = new Set(due.map(t => t.id));
  return schedule({ ...list, items: list.items.map(t => ids.has(t.id) && !t.done
    ? { ...t, next: now + 10 * MINUTE, once: t.minutes === 0 } : t) }, now);
}

// Deleted tasks wait a day in the bin, then go for good.
export const TRASH_MS = 24 * 60 * MINUTE;
export function purgeTrash(trash = [], now = Date.now()) {
  return trash.filter(t => now - t.deletedAt < TRASH_MS);
}

export function trashTask(list, id, now = Date.now()) {
  const task = list.items.find(t => t.id === id);
  if (!task) return list;
  return { ...list, items: list.items.filter(t => t.id !== id),
    trash: [{ ...task, deletedAt: now }, ...purgeTrash(list.trash, now)] };
}

// Restored reminders restart from now rather than firing at once for the missed time.
export function restoreTask(list, id, now = Date.now()) {
  const task = (list.trash || []).find(t => t.id === id);
  if (!task) return list;
  const { deletedAt, ...rest } = task;
  return schedule({ ...list, trash: purgeTrash(list.trash.filter(t => t.id !== id), now),
    items: [...list.items, { ...rest, next: 0 }] }, now);
}
