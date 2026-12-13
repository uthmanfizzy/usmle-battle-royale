import { createPortal } from 'react-dom';
import { useEffect, useRef, useState } from 'react';
import { getCachedUser, getToken } from '../auth';
import { request } from './inbox';
import { taskText } from './alerts.mjs';
import './tasks.css';

export default function SendTask({ token, friend, onClose }) {
  const dialog = useRef(null);
  useEffect(() => {
    if (!friend) return;
    const node = dialog.current;
    node.showModal();
    return () => node.close();
  }, [friend]);
  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const [deadline, setDeadline] = useState('');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const body = taskText(friend ? (getCachedUser()?.username || 'Friend').slice(0, 40) : name, text);
  const remaining = 160 - body.length;
  async function send(event) {
    event.preventDefault();
    if (!text.trim() || remaining < 0 || status) return;
    setError('');
    if (deadline && !(Date.parse(deadline) > Date.now())) return setError('Choose a future deadline.');
    setStatus('sending');
    try {
      const due = deadline ? new Date(deadline).toISOString() : null;
      if (friend) {
        await request('/friend', { recipient: friend.id, text: text.trim(), deadline: due }, getToken());
      } else {
        await request('/submit', { token, text: body, deadline: due });
      }
      setText('');
      setDeadline('');
      setStatus('sent');
    } catch (err) {
      setStatus('');
      setError(err.message);
    }
  }
  const content = <section>
      {friend && <button type="button" className="mvt-close" disabled={status === 'sending'} onClick={onClose}>Close</button>}
      <small>Medvale · Everyday tasks</small>
      {status === 'sent' ? <>
        <h1 role="status">Task sent{friend && ' to ' + friend.username}</h1>
        <button onClick={() => setStatus('')}>Send another task</button>
      </> : <form onSubmit={send}>
        <h1>Send a task{friend && ' to ' + friend.username}</h1>
        {!friend && <label>Your name (optional)
          <input type="text" autoComplete="given-name" maxLength={40} value={name}
            placeholder="Who’s asking?" onChange={e => setName(e.target.value)} />
        </label>}
        <label>What needs doing?
          <textarea required rows={4} maxLength={160} value={text} placeholder="Pick up milk on the way home"
            onChange={e => setText(e.target.value)} />
        </label>
        <small role="status">{remaining < 0 ? 'Shorten your task or name by ' + (-remaining) + ' characters.' :
          remaining + ' characters left including your name'}</small>
        <label>Deadline (optional)
          <input type="datetime-local" value={deadline} onChange={e => setDeadline(e.target.value)} />
        </label>
        <small>Times are in your local time zone.</small>
        {error && <p role="alert">{error}</p>}
        <button disabled={!!status || !text.trim() || remaining < 0}>{status ? 'Sending…' : 'Send task'}</button>
      </form>}
    </section>;
  if (!friend) return <main className="mvt-send">{content}</main>;
  return createPortal(<dialog ref={dialog} className="mvt-send" aria-label={'Send task to ' + friend.username}
    onCancel={event => { event.preventDefault(); if (status !== 'sending') onClose(); }}>{content}</dialog>, document.body);
}
