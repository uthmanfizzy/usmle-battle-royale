export const INTERVALS = [5, 15, 30, 60, 120, 1440, 10080, 0];
export const MINUTE = 60000;
export const MAX_MINUTES = 525600;
const valid = n => Number.isInteger(n) && n >= 0 && n <= MAX_MINUTES;

export function readTasks(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(saved?.items) && valid(saved.minutes)) {
      const items = saved.items.filter(t => typeof t?.id === 'string' && typeof t.text === 'string' && t.text.trim());
      return schedule({ ...saved, items });
    }
  } catch { /* Storage may be unavailable in private browsing. */ }
  return { items: [], minutes: 30, next: 0 };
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
