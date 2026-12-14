import { useState } from 'react';
import { taskSender } from './alerts.mjs';
import Reminder, { PendingTasks } from './Reminder';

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
    return <li key={task.id}>
      <label>
        <input type="checkbox" checked={task.done} disabled={busy}
          onChange={() => change(task, { done: !task.done })} />
        <span>{name && <small className="mvt-due">From {name}</small>}{text}<Deadline task={task} /></span>
      </label>
      <button type="button" disabled={busy} aria-label={'Delete ' + text} onClick={() => {
        if (window.confirm(`Are you sure you want to delete “${text}”?`)) change(task, { remove: true });
      }}>×</button>
      {!task.done && <Reminder title={text} minutes={task.minutes} next={task.next_at} disabled={busy}
        onSave={(minutes, firstAt) => change(task, { minutes, firstAt })} />}
    </li>;
  }
  const completed = inbox.items.filter(t => t.done);
  return <div className="mvt-received">
    <strong>From others</strong>
    {inbox.error && <p role="alert">{inbox.error}</p>}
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
    {message && <p role="status">{message}</p>}
    <PendingTasks tasks={inbox.items} row={row} />
    {!!completed.length && <details><summary>Completed requests ({completed.length})</summary><ul>{completed.map(row)}</ul></details>}
  </div>;
}
