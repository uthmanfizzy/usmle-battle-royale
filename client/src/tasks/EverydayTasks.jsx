import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { getIdentity, subscribeIdentity } from '../auth';
import { INTERVALS, TRASH_MS, readTasks, schedule, takeDue, snooze, purgeTrash, trashTask, restoreTask } from './store.mjs';
import { chime, listenForAudio, systemNotify, taskSender } from './alerts.mjs';
import { useInbox } from './inbox';
import Received, { Deadline } from './Received';
import Reminder, { intervalLabel } from './Reminder';
import SendTask from './SendTask';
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
  const [friend, setFriend] = useState(null);
  // The dashboard dropdown closes on outside clicks. Keep the composer here
  // so using the form never loses the selected friend or an unsent draft.
  useEffect(() => {
    if (!account) return;
    const compose = event => { setOpen(false); setFriend(event.detail); };
    window.addEventListener('mv-send-task', compose);
    return () => window.removeEventListener('mv-send-task', compose);
  }, [account]);
  const [notice, setNotice] = useState(false);
  const [unsaved, setUnsaved] = useState(false);
  const [text, setText] = useState('');
  const [editing, setEditing] = useState(null);
  const input = useRef(null);
  const trigger = useRef(null);
  const pending = list.items.filter(t => !t.done);
  const completed = list.items.filter(t => t.done);
  const trash = list.trash || [];

  function save(next) {
    const value = schedule(next);
    setList(value);
    if (!value.items.some(t => !t.done)) setNotice(false);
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

  // Wake at the earliest individual deadline. A background tab
  // waits until it is visible, then shows at most one overdue reminder.
  // Fires whether or not the panel is open or the tab is in the background:
  // a sound, the on-screen card, and a system notification when hidden.
  useEffect(() => {
    if (!list.next) return;
    let timer;
    function check() {
      clearTimeout(timer);
      const remaining = list.next - Date.now();
      if (remaining > 0) {
        timer = setTimeout(check, Math.min(remaining, 2147483647));
        return;
      }
      const result = takeDue(list);
      save(result.list);
      if (!result.due.length) return;
      setNotice(result.due);
      chime();
      if (document.hidden) systemNotify(result.due.length === 1 ? 'Task reminder' : result.due.length + ' task reminders',
        result.due.map(t => t.text).join('\n'), 'mv-task-reminder');
    }
    check();
    document.addEventListener('visibilitychange', check);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', check);
    };
  }, [list]);

  // The card stays until it has been on a visible screen for 30 seconds.
  useEffect(() => {
    if (!notice) return;
    let timer;
    const arm = () => {
      clearTimeout(timer);
      if (!document.hidden) timer = setTimeout(() => setNotice(false), 30000);
    };
    arm();
    document.addEventListener('visibilitychange', arm);
    return () => { clearTimeout(timer); document.removeEventListener('visibilitychange', arm); };
  }, [notice]);

  // Empty the bin as each deleted task reaches a day old.
  useEffect(() => {
    if (!trash.length) return;
    const oldest = Math.min(...trash.map(t => t.deletedAt));
    const timer = setTimeout(() => save({ ...list, trash: purgeTrash(list.trash) }),
      Math.max(0, oldest + TRASH_MS - Date.now()) + 1000);
    return () => clearTimeout(timer);
  }, [list]);

  function show() {
    setNotice(false);
    inbox.dismiss();
    setOpen(true);
  }
  function close() {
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
          if (!confirm('Are you sure you want to delete "' + task.text + '"? It stays in Deleted for a day.')) return;
          if (editing === task.id) resetForm();
          save(trashTask(list, task.id));
        }}>×</button>
        {!task.done && <Reminder title={task.text} minutes={task.minutes} next={task.next} defaultMinutes={list.minutes}
          onSave={(minutes, at) => save({ ...list, items: list.items.map(t => t.id === task.id
            ? { ...t, minutes, next: at ? Date.parse(at) : 0, once: minutes === 0 && !!at } : t) })} />}
      </li>
    );
  }

  return (
    <div className="mv-tasks" onKeyDown={e => {
      e.stopPropagation();
      if (e.key === 'Escape' && open) close();
    }} onKeyUp={e => e.stopPropagation()}>
      {friend && <SendTask friend={friend} onClose={() => setFriend(null)} />}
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
          {account ? <Received inbox={inbox} /> : <small>Sign in to receive tasks from friends or by link.</small>}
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
            {!!trash.length && <details className="mvt-trash"><summary>Deleted ({trash.length})</summary>
              <small>Deleted tasks are removed for good after a day.</small>
              <ul>{trash.map(task => <li key={task.id}>
                <span>{task.text}<small className="mvt-due">{leftLabel(task.deletedAt + TRASH_MS - Date.now())}</small></span>
                <button onClick={() => save(restoreTask(list, task.id))}>Restore</button>
              </li>)}</ul>
            </details>}
          </div>
          <label className="mvt-timing">Personal default
            <select value={list.minutes} onChange={e => save(schedule({ ...list, minutes: Number(e.target.value) }, Date.now(), true))}>
              {INTERVALS.map(m => <option key={m} value={m}>{intervalLabel(m)}</option>)}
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
            <strong>{notice.length} {notice.length === 1 ? 'task reminder' : 'task reminders'}</strong>
            {notice.slice(0, 3).map(t => <p key={t.id}>{t.text}</p>)}
            {notice.length > 3 && <small>+ {notice.length - 3} more</small>}
          </div>
          <footer>
            <button className="mvt-accent" onClick={show}>View tasks</button>
            <button onClick={() => { save(snooze(list, notice)); setNotice(false); }}>Snooze 10 min</button>
            <button aria-label="Dismiss reminder" onClick={() => setNotice(false)}>×</button>
          </footer>
        </aside>
      )}
      {unsaved && <div className="mvt-warning" role="alert">Tasks could not be saved. Changes will be lost on reload.</div>}
    </div>
  );
}

function leftLabel(ms) {
  const hours = Math.floor(ms / 3600000);
  return 'Deletes in ' + (hours >= 1 ? hours + 'h' : Math.max(1, Math.ceil(ms / 60000)) + 'm');
}
