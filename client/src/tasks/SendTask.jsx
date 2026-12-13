import { useState } from 'react';
import { request } from './inbox';
import { taskText } from './alerts.mjs';
import './tasks.css';

export default function SendTask({ token }) {
  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const [deadline, setDeadline] = useState('');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const body = taskText(name, text);
  const remaining = 160 - body.length;
  async function send(event) {
    event.preventDefault();
    if (!text.trim() || remaining < 0 || status) return;
    setError('');
    if (deadline && !(Date.parse(deadline) > Date.now())) return setError('Choose a future deadline.');
    setStatus('sending');
    try {
      await request('/submit', { token, text: body, deadline: deadline ? new Date(deadline).toISOString() : null });
      setText('');
      setDeadline('');
      setStatus('sent');
    } catch (err) {
      setStatus('');
      setError(err.message);
    }
  }
  return <main className="mvt-send">
    <section>
      <small>Medvale · Everyday tasks</small>
      {status === 'sent' ? <>
        <h1 role="status">Task sent</h1>
        <button onClick={() => setStatus('')}>Send another task</button>
      </> : <form onSubmit={send}>
        <h1>Send a task</h1>
        <label>Your name (optional)
          <input type="text" autoComplete="given-name" maxLength={40} value={name}
            placeholder="Who’s asking?" onChange={e => setName(e.target.value)} />
        </label>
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
    </section>
  </main>;
}
