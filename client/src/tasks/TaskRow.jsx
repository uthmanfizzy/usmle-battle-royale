import { useEffect, useRef, useState } from 'react';
import Reminder from './Reminder';

// Expand inside the list so the actions stay attached to their task even
// when the floating panel is at the edge of a phone screen.
export default function TaskRow({ task, text, children, move, priority, disabled, onToggle, onEdit,
  onRemove, onReminder, defaultMinutes, maxLength = 160, recoverable = false }) {
  const [view, setView] = useState(null);
  const [draft, setDraft] = useState('');
  const row = useRef(null);
  const trigger = useRef(null);
  const actions = useRef(null);

  function close() {
    setView(null);
    trigger.current?.focus({ preventScroll: true });
  }
  useEffect(() => {
    if (!view) return;
    const outside = e => { if (!row.current?.contains(e.target)) setView(null); };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, [view]);

  useEffect(() => {
    if (!view) return;
    actions.current?.querySelector('input, select, button:enabled')?.focus({ preventScroll: true });
    actions.current?.scrollIntoView({ block: 'nearest' });
  }, [view]);

  function moveTo(index) {
    close();
    move.to(index);
    requestAnimationFrame(() => row.current?.scrollIntoView({ block: 'nearest' }));
  }

  function openMenu(e) {
    e.preventDefault();
    if (!disabled) setView('menu');
  }
  async function saveEdit(e) {
    e.preventDefault();
    if (draft.trim() && await onEdit(draft.trim()) !== false) close();
  }

  return <li ref={row} className="mvt-row"
    onContextMenu={e => { if (!actions.current?.contains(e.target)) openMenu(e); }}
    onKeyDown={e => {
      if (e.key === 'ContextMenu' || (e.shiftKey && e.key === 'F10')) openMenu(e);
      if (view && e.key === 'Escape') { e.stopPropagation(); close(); }
    }}>
    <label>
      <input type="checkbox" checked={task.done} disabled={disabled} onChange={onToggle} />
      <span>{children || text}</span>
    </label>
    {priority && <select className="mvt-priority" data-level={priority.level}
      aria-label={'Priority for ' + text} value={priority.level} disabled={disabled}
      onChange={e => priority.set(e.target.value)}>
      {priority.levels.map(level => <option key={level}>{level}</option>)}
    </select>}
    <button type="button" ref={trigger} className="mvt-more" disabled={disabled}
      aria-label={'Actions for ' + text} aria-expanded={!!view}
      onClick={e => view ? close() : openMenu(e)}>⋯</button>
    {view && <div className="mvt-actions" ref={actions} role="group" aria-label={'Actions for ' + text}>
      {view === 'menu' && <>
        {move && <div className="mvt-move">
          <button type="button" disabled={disabled || move.index === 0} onClick={() => moveTo(0)}>Move to top</button>
          <button type="button" disabled={disabled || move.index === 0} onClick={() => moveTo(move.index - 1)}>↑ Up</button>
          <button type="button" disabled={disabled || move.index === move.last} onClick={() => moveTo(move.index + 1)}>↓ Down</button>
        </div>}
        <button type="button" disabled={disabled} onClick={() => { setDraft(text); setView('edit'); }}>Edit</button>
        {!task.done && <button type="button" disabled={disabled} onClick={() => setView('reminder')}>Remind me</button>}
        <button type="button" disabled={disabled} className="mvt-delete" onClick={() => {
          const note = recoverable ? ' It stays in Deleted for a day.' : '';
          if (window.confirm(`Are you sure you want to delete “${text}”?${note}`)) onRemove();
          close();
        }}>Delete</button>
      </>}
      {view === 'edit' && <form onSubmit={saveEdit}>
        <input aria-label="Edit task" value={draft} onChange={e => setDraft(e.target.value)}
          maxLength={maxLength} disabled={disabled} />
        <button type="submit" className="mvt-accent" disabled={disabled || !draft.trim()}>Save</button>
        <button type="button" onClick={close}>Cancel</button>
      </form>}
      {view === 'reminder' && <Reminder title={text} minutes={task.minutes}
        next={task.next ?? task.next_at} defaultMinutes={defaultMinutes} disabled={disabled}
        onSave={async (...args) => {
          if (await onReminder(...args) === false) return false;
          close();
        }} />}
    </div>}
  </li>;
}
