import { useState } from 'react';
import { taskSender } from './alerts.mjs';
import { pendingRows } from './store.mjs';
import { levels, views, taskSections, moveWithinSection } from './sections.mjs';
import TaskRow from './TaskRow';

export function Deadline({ task }) {
  if (!task.deadline) return null;
  const due = new Date(task.deadline);
  return <small className="mvt-due">
    {!task.done && due < Date.now() ? 'Overdue · ' : 'Due '}
    <time dateTime={task.deadline}>{due.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}</time>
  </small>;
}

export default function TaskLists({ inbox, account, list, personalRow, onOrder, onOrganize, children }) {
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
  function receivedRow(task, move, priority) {
    const { name, text } = taskSender(task);
    return <TaskRow key={'received:' + task.id} move={move} priority={priority} task={task} text={text} disabled={busy}
      maxLength={160 - (task.body.length - text.length)}
      onToggle={() => change(task, { done: !task.done })}
      onEdit={title => change(task, { text: title })}
      onRemove={() => change(task, { remove: true })}
      onReminder={(minutes, firstAt) => change(task, { minutes, firstAt })}>
      <small className="mvt-due">{name ? 'From ' + name : 'From others'}</small>{text}<Deadline task={task} />
    </TaskRow>;
  }
  const completed = inbox.items.filter(t => t.done);
  const rows = pendingRows(list.items, inbox.items, list.order);
  const mode = views.some(([id]) => id === list.groupBy) ? list.groupBy : 'all';
  const sections = taskSections(rows, mode, list.priorities);
  function setPriority(key, level) {
    const priorities = { ...list.priorities };
    if (level === 'No priority') delete priorities[key];
    else priorities[key] = level;
    onOrganize({ priorities });
  }
  function renderRows(section) {
    return <ul>{section.map(({ task, source, key, level }, index) => {
      const move = section.length > 1 && {
        index, last: section.length - 1,
        to: target => onOrder(moveWithinSection(rows, section, index, target, list.order)),
      };
      const priority = { level, levels, set: value => setPriority(key, value) };
      return source === 'received' ? receivedRow(task, move, priority) : personalRow(task, move, priority);
    })}</ul>;
  }
  return <>
    <div className="mvt-items">
      {inbox.error && <p role="alert">{inbox.error}</p>}
      {message && <p role="status">{message}</p>}
      <div className="mvt-views" role="group" aria-label="Group outstanding tasks">
        {views.map(([id, label]) => <button key={id} type="button" aria-pressed={mode === id}
          onClick={() => onOrganize({ groupBy: id })}>{label}</button>)}
      </div>
      {list.order && <div className="mvt-order">
        <small>Manual order</small>
        <button type="button" onClick={() => onOrder(undefined)}>Reset order</button>
      </div>}
      {!sections.length && <p>No outstanding tasks</p>}
      {sections.map(group => group.title ? (
        <details className="mvt-section" key={mode + ':' + group.id} open>
          <summary>{group.title} <span>({group.rows.length})</span></summary>
          {renderRows(group.rows)}
        </details>
      ) : <div key={group.id}>{renderRows(group.rows)}</div>)}
      {children}
      {!!completed.length && <details><summary>Completed requests ({completed.length})</summary><ul>{completed.map(task => receivedRow(task))}</ul></details>}
    </div>
    {account && <div className="mvt-received">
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
    </div>}
  </>;
}
