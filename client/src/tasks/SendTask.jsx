import { useState } from 'react';
import { request } from './inbox';
import './tasks.css';

export default function SendTask({ token }) {
  const [text, setText] = useState('');
  const [deadline, setDeadline] = useState('');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  async function send(event) {
    event.preventDefault();
    if (!text.trim() || status) return;
    setError('');
    if (deadline && !(Date.parse(deadline) > Date.now())) return setError('Choose a future deadline.');
    setStatus('sending');
    try {
      await request('/submit', { token, text: text.trim(), deadline: deadline ? new Date(deadline).toISOString() : null });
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
        <label>What needs doing?
          <textarea required rows={4} maxLength={160} value={text} placeholder="Pick up milk on the way home"
            onChange={e => setText(e.target.value)} />
        </label>
        <label>Deadline (optional)
          <input type="datetime-local" value={deadline} onChange={e => setDeadline(e.target.value)} />
        </label>
        <small>Times are in your local time zone.</small>
        {error && <p role="alert">{error}</p>}
        <button disabled={!!status || !text.trim()}>{status ? 'Sending…' : 'Send task'}</button>
      </form>}
    </section>
  </main>;
}
