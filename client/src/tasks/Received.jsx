import { useState } from 'react';
import { taskSender } from './alerts.mjs';
import { PendingTasks } from './Reminder';
import TaskRow from './TaskRow';

export function Deadline({ task }) {
  if (!task.deadline) return null;
  const due = new Date(task.deadline);
  return <small className="mvt-due">
    {!task.done && due < Date.now() ? 'Overdue · ' : 'Due '}
    <time dateTime={task.deadline}>{due.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}</time>
  </small>;
}

export default function Received({ inbox }) {
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [showLink, setShowLink] = useState(false);
  const url = location.origin + '/#send-task=' + inbox.token;
  async function run(action) {
    setBusy(true);
    setMessage('');
    try { await action(); return true; }
    catch (err) { setMessage(err.message); return false; }
    finally { setBusy(false); }
  }
  const link = () => run(async () => {
    await inbox.update('/link', {});
    setShowLink(true);
  });
  const change = (task, data) => run(() => inbox.update('/' + task.id, data));
  function row(task) {
    const { name, text } = taskSender(task);
    return <TaskRow key={task.id} task={task} text={text} disabled={busy}
      maxLength={160 - (task.body.length - text.length)}
      onToggle={() => change(task, { done: !task.done })}
      onEdit={title => change(task, { text: title })}
      onRemove={() => change(task, { remove: true })}
      onReminder={(minutes, firstAt) => change(task, { minutes, firstAt })}>
      {name && <small className="mvt-due">From {name}</small>}{text}<Deadline task={task} />
    </TaskRow>;
  }
  const completed = inbox.items.filter(t => t.done);
  return <div className="mvt-received">
    {inbox.error && <p role="alert">{inbox.error}</p>}
    {message && <p role="status">{message}</p>}
    {inbox.items.some(t => !t.done) && <strong>From others</strong>}
    <PendingTasks tasks={inbox.items} row={row} />
    {!!completed.length && <details><summary>Completed requests ({completed.length})</summary><ul>{completed.map(row)}</ul></details>}
    <details className="mvt-settings">
      <summary>Sharing and alerts</summary>
      {inbox.publicKey && (!inbox.token ?
        <button disabled={busy} onClick={link}>Create task link</button> :
        <button onClick={() => setShowLink(!showLink)}>{showLink ? 'Hide link' : 'Share task link'}</button>)}
      {showLink && inbox.token && <div>
        <small>Anyone with this link can send you tasks. Only you can see your list.</small>
        <input aria-label="Task link" readOnly value={url} onFocus={e => e.target.select()} />
        <button onClick={() => run(async () => {
          try { await navigator.clipboard.writeText(url); setMessage('Link copied'); }
          catch { setMessage('Select the link above and copy it manually.'); }
        })}>Copy link</button>
        <button disabled={busy} onClick={() => { if (confirm('Replace the link? The old link will stop working.')) link(); }}>Replace link</button>
      </div>}
      {inbox.token && ('PushManager' in window && 'Notification' in window && 'serviceWorker' in navigator ?
        <button disabled={busy} onClick={() => run(async () => {
          await inbox.toggle();
          setMessage(inbox.device ? 'Device alerts disabled.' : 'Device alerts enabled. Sound follows your device settings.');
        })}>{inbox.device ? 'Disable device alerts' : 'Enable device alerts'}</button>
        : <small>Keep Medvale open for alerts on this browser.</small>)}
    </details>
  </div>;
}
