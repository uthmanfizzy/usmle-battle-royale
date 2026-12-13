import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { getIdentity, subscribeIdentity } from '../auth';
import { INTERVALS, MINUTE, readTasks, schedule } from './store.mjs';
import { chime, listenForAudio, taskSender } from './alerts.mjs';
import { useInbox } from './inbox';
import Received, { Deadline } from './Received';
import './tasks.css';

export default function EverydayTasks() {
  const owner = useSyncExternalStore(subscribeIdentity, getIdentity);
  if (!owner) return null;
  return <TaskList key={owner} owner={owner} storageKey={'mv_tasks_v1:' + owner} visitor={owner === 'visitor'} />;
}

function TaskList({ storageKey, visitor, owner }) {
  const account = owner.startsWith('account:') ? owner : null;
  useEffect(listenForAudio, []);
  const inbox = useInbox(account);
  const alert = inbox.alert && taskSender(inbox.alert);
  const [list, setList] = useState(() => readTasks(storageKey));
  const [open, setOpen] = useState(location.hash === '#everyday-tasks');
  const count = inbox.items.filter(t => !t.done).length + list.items.filter(t => !t.done).length;
  const [notice, setNotice] = useState(false);
  const [unsaved, setUnsaved] = useState(false);
  const [text, setText] = useState('');
  const [editing, setEditing] = useState(null);
  const input = useRef(null);
  const trigger = useRef(null);
  const pending = list.items.filter(t => !t.done);
  const completed = list.items.filter(t => t.done);

  function save(next) {
    const value = schedule(next);
    setList(value);
    if (!value.next) setNotice(false);
    try {
      localStorage.setItem(storageKey, JSON.stringify(value));
      setUnsaved(false);
    } catch { setUnsaved(true); }
  }

  useEffect(() => {
    function sync(event) {
      if (event.key !== storageKey && event.key !== null) return;
      setList(readTasks(storageKey));
      setNotice(false);
    }
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, [storageKey]);

  // Keep one deadline across reloads and route changes. A background tab
  // waits until it is visible, then shows at most one overdue reminder.
  useEffect(() => {
    if (!list.next || open) return;
    let timer;
    function check() {
      clearTimeout(timer);
      if (document.hidden) return;
      const remaining = list.next - Date.now();
      if (remaining > 0) {
        timer = setTimeout(check, Math.min(remaining, 2147483647));
        return;
      }
      save(schedule(list, Date.now(), true));
      setNotice(true);
      chime();
    }
    check();
    document.addEventListener('visibilitychange', check);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', check);
    };
  }, [list, open]);

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(false), 15000);
    return () => clearTimeout(timer);
  }, [notice]);

  function show() {
    setNotice(false);
    inbox.dismiss();
    setOpen(true);
  }
  function close() {
    if (list.next && list.next <= Date.now()) save(schedule(list, Date.now(), true));
    inbox.dismiss();
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }
  function resetForm() {
    setEditing(null);
    setText('');
  }
  function submit(e) {
    e.preventDefault();
    const title = text.trim();
    if (!title) return;
    const items = editing
      ? list.items.map(t => t.id === editing ? { ...t, text: title } : t)
      : [...list.items, { id: crypto.randomUUID?.() ?? String(Date.now()), text: title, done: false }];
    save({ ...list, items });
    resetForm();
    input.current.focus();
  }

  function row(task) {
    return (
      <li key={task.id}>
        <label>
          <input type="checkbox" checked={task.done} onChange={() =>
            save({ ...list, items: list.items.map(t => t.id === task.id ? { ...t, done: !t.done } : t) })} />
          <span>{task.text}</span>
        </label>
        <button onClick={() => { setEditing(task.id); setText(task.text); input.current.focus(); }}
          aria-label={'Edit ' + task.text}>Edit</button>
        <button aria-label={'Delete ' + task.text} onClick={() => {
          if (editing === task.id) resetForm();
          save({ ...list, items: list.items.filter(t => t.id !== task.id) });
        }}>×</button>
      </li>
    );
  }

  return (
    <div className="mv-tasks" onKeyDown={e => {
      e.stopPropagation();
      if (e.key === 'Escape' && open) close();
    }} onKeyUp={e => e.stopPropagation()}>
      <button ref={trigger} className="mvt-trigger" title="Everyday tasks" aria-label={'Tasks, ' + count + ' outstanding'}
        aria-expanded={open} onClick={open ? close : show}>
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m3 6 2 2 4-5m3 3h9M3 14l2 2 4-5m3 3h9M12 20h9" />
        </svg>
        Tasks
        {!!count && <b>{count}</b>}
      </button>
      {open && (
        <section className="mvt-panel" aria-label="Everyday tasks">
          <header><strong>Everyday tasks</strong><button aria-label="Close tasks" onClick={close}>×</button></header>
          {account ? <Received inbox={inbox} /> : <small>Sign in to receive tasks by link.</small>}
          <strong>Personal tasks</strong>
          <form onSubmit={submit}>
            <input ref={input} autoFocus value={text} maxLength={160} placeholder="What do you need to do?"
              aria-label="Task description" onChange={e => setText(e.target.value)} />
            <button className="mvt-accent" disabled={!text.trim()}>{editing ? 'Save' : 'Add'}</button>
            {editing && <button type="button" onClick={resetForm}>Cancel</button>}
          </form>
          <div className="mvt-items">
            {pending.length ? <ul>{pending.map(row)}</ul> : <p>No outstanding tasks</p>}
            {!!completed.length && <details><summary>Completed ({completed.length})</summary><ul>{completed.map(row)}</ul></details>}
          </div>
          <label className="mvt-timing">Remind me
            <select value={list.minutes} onChange={e => save(schedule({ ...list, minutes: Number(e.target.value) }, Date.now(), true))}>
              {INTERVALS.map(m => <option key={m} value={m}>{m ? 'Every ' + m + ' min' : 'Off'}</option>)}
            </select>
          </label>
          <small>{visitor ? 'Shared visitor list on this browser. Sign in for a separate list.' : 'Personal tasks stay on this browser.'} Reminders appear while Medvale is open, even during games.</small>
        </section>
      )}
      {inbox.alert && !open && <aside className="mvt-notice">
        <div role="status"><strong>{inbox.alert.reminded_at ? 'Reminder' : 'New task'}{alert.name && ' from ' + alert.name}</strong>
          <p>{alert.text}</p><Deadline task={inbox.alert} />
        </div>
        <footer>
          <button className="mvt-accent" onClick={show}>View task</button>
          <button aria-label="Dismiss task alert" onClick={inbox.dismiss}>×</button>
        </footer>
      </aside>}
      {!inbox.alert && notice && pending.length > 0 && (
        <aside className="mvt-notice">
          <div role="status">
            <strong>{pending.length} outstanding {pending.length === 1 ? 'task' : 'tasks'}</strong>
            {pending.slice(0, 3).map(t => <p key={t.id}>{t.text}</p>)}
            {pending.length > 3 && <small>+ {pending.length - 3} more</small>}
          </div>
          <footer>
            <button className="mvt-accent" onClick={show}>View tasks</button>
            <button onClick={() => { save({ ...list, next: Date.now() + 10 * MINUTE }); setNotice(false); }}>Snooze 10 min</button>
            <button aria-label="Dismiss reminder" onClick={() => setNotice(false)}>×</button>
          </footer>
        </aside>
      )}
      {unsaved && <div className="mvt-warning" role="alert">Tasks could not be saved. Changes will be lost on reload.</div>}
    </div>
  );
}
