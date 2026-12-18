import { taskSender } from './alerts.mjs';
import { movePriority } from './store.mjs';

export const levels = ['High', 'Medium', 'Low', 'No priority'];
export const views = [['all', 'All'], ['sender', 'By sender'], ['priority', 'By priority']];

export function taskSections(rows, mode, priorities = {}) {
  const groups = new Map();
  for (const row of rows) {
    const value = priorities?.[row.key];
    const level = levels.includes(value) ? value : 'No priority';
    let id = 'all', title = '';
    if (mode === 'priority') {
      id = title = level;
    } else if (mode === 'sender') {
      if (row.source === 'personal') {
        id = 'mine';
        title = 'My tasks';
      } else {
        const name = taskSender(row.task).name.trim();
        id = 'from:' + name.toLowerCase();
        title = name ? 'From ' + name : 'Unknown sender';
      }
    }
    if (!groups.has(id)) groups.set(id, { id, title, rows: [] });
    groups.get(id).rows.push({ ...row, level });
  }
  const result = [...groups.values()];
  if (mode === 'priority') result.sort((a,b) => levels.indexOf(a.id) - levels.indexOf(b.id));
  if (mode === 'sender') result.sort((a,b) =>
    Number(b.id === 'mine') - Number(a.id === 'mine') || a.title.localeCompare(b.title));
  return result;
}

// Replace only the section's slots, even before the first manual reorder.
export function moveWithinSection(rows, section, from, to, previous = []) {
  const visible = new Set(rows.map(r => r.key));
  const full = [...previous];
  let i = 0;
  for (let j = 0; j < full.length; j++) {
    if (visible.has(full[j])) full[j] = rows[i++].key;
  }
  return movePriority(section, from, to, full.concat(rows.slice(i).map(r => r.key)));
}
