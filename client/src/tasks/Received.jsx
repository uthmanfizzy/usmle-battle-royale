import { useState } from 'react';
import { taskSender } from './alerts.mjs';
import { INTERVALS } from './store.mjs';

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
    try { await action(); }
    catch (err) { setMessage(err.message); }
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
      <button disabled={busy} aria-label={'Delete ' + task.body} onClick={() => change(task, { remove: true })}>×</button>
      {!task.done && <label className="mvt-repeat">Remind me
        <select disabled={busy} value={task.minutes} aria-label={'Reminder for ' + task.body}
          onChange={e => change(task, { minutes: Number(e.target.value) })}>
          {INTERVALS.map(m => <option key={m} value={m}>{m === 60 ? 'Every hour' : m ? 'Every ' + m + ' min' : 'Off'}</option>)}
        </select>
      </label>}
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
    <ul>{inbox.items.filter(t => !t.done).map(row)}</ul>
    {!!completed.length && <details><summary>Completed requests ({completed.length})</summary><ul>{completed.map(row)}</ul></details>}
  </div>;
}
