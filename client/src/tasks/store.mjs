export const INTERVALS = [5, 15, 30, 60, 120, 0];
export const MINUTE = 60000;

export function readTasks(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(saved?.items) && INTERVALS.includes(saved.minutes)) {
      const items = saved.items.filter(t => typeof t?.id === 'string' && typeof t.text === 'string' && t.text.trim());
      return schedule({ ...saved, items });
    }
  } catch { /* Storage may be unavailable in private browsing. */ }
  return { items: [], minutes: 30, next: 0 };
}

// Adding another errand must not push back an existing reminder.
export function schedule(list, now = Date.now(), reset = false) {
  if (!list.minutes || !list.items.some(t => !t.done)) return { ...list, next: 0 };
  if (!reset && Number.isFinite(list.next) && list.next > 0) return list;
  return { ...list, next: now + list.minutes * MINUTE };
}
