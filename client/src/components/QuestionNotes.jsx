import { useEffect, useMemo, useState } from 'react';
import { adminHeaders } from './QuestionIssues';
import { SERVER_URL } from '../serverUrl';
import ShareQuestion from './ShareQuestion';
import './QuestionNotes.css';

function credentials() {
  const h = adminHeaders();
  if (h['x-admin-password'] && !h.Authorization) {
    try {
      let device = localStorage.getItem('mv_note_device');
      if (!device) {
        device = Array.from(crypto.getRandomValues(new Uint8Array(32)), n => n.toString(16).padStart(2, '0')).join('');
        localStorage.setItem('mv_note_device', device);
      }
      h['x-note-device'] = device;
    } catch { /* Without durable storage the password-only editor stays hidden. */ }
  }
  return h;
}

// `question` (optional): the question object on screen, which adds a
// "Share with a friend" button when its shape can be shared.
export default function QuestionNotes({ bank = 'questions', id, readOnly = false, question = null, source = '' }) {
  const share = question ? <ShareQuestion question={question} source={source} /> : null;
  if (id == null || id === '') return share;
  const url = SERVER_URL + '/api/question-notes/' + encodeURIComponent(bank) + '/' + encodeURIComponent(id);
  return <>{share}<Panel key={url} url={url} readOnly={readOnly} /></>;
}

function Panel({ url, readOnly }) {
  const headers = useMemo(credentials, []);
  const [data, setData] = useState(null);
  const [draft, setDraft] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const [attempt, retry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    setError(false);
    fetch(url, { headers, signal: controller.signal })
      .then(r => { if (!r.ok) throw Error(); return r.json(); })
      .then(d => { if (!controller.signal.aborted) setData(d); })
      .catch(() => { if (!controller.signal.aborted) setError(true); });
    return () => controller.abort();
  }, [url, headers, attempt]);

  if (!data) return error && !readOnly && (headers.Authorization || headers['x-admin-password'])
    ? <button className="qnote-retry" type="button" onClick={() => retry(n => n + 1)}>Notes unavailable · Retry</button> : null;
  const mine = data.notes.find(n => n.mine);
  const canEdit = data.canEdit && !readOnly;
  if (!canEdit && !data.notes.length) return null;

  async function save(remove) {
    if (remove && !window.confirm('Delete your note from this question?')) return;
    setBusy(true);
    setError(false);
    const note = { body: draft.body.trim(), shared: draft.shared };
    try {
      const res = await fetch(url, { method: remove ? 'DELETE' : 'PUT', headers,
        body: remove ? undefined : JSON.stringify(note) });
      if (!res.ok) throw Error();
      const others = data.notes.filter(n => !n.mine);
      setData({ ...data, notes: remove ? others : [...others, { ...note, mine: true }] });
      setDraft(null);
    } catch { setError(true); }
    finally { setBusy(false); }
  }

  return (
    <aside className="qnote" aria-label="Question notes" onKeyDown={e => e.stopPropagation()}
      onKeyUp={e => e.stopPropagation()} onClick={e => e.stopPropagation()}>
      {data.notes.map((n, i) => n.mine && draft ? null : (
        <div key={i}>
          <strong>{n.mine ? 'My note · ' + (n.shared ? 'Everyone' : 'Only me') : 'Study note'}</strong>
          <div className="qnote-body">{n.body}</div>
        </div>
      ))}
      {canEdit && !draft && <button type="button" onClick={() => setDraft(mine || { body: '', shared: false })}>
        {mine ? 'Edit my note' : '+ Add a study note'}
      </button>}
      {draft && <fieldset disabled={busy}>
        <textarea autoFocus aria-label="Study note" maxLength={3000} rows={3} value={draft.body}
          placeholder="Add a memory trick or explanation…" onChange={e => setDraft({ ...draft, body: e.target.value })} />
        <label>Visible to <select value={draft.shared ? 'all' : 'me'}
          onChange={e => setDraft({ ...draft, shared: e.target.value === 'all' })}>
          <option value="me">Only me</option><option value="all">Everyone</option>
        </select></label>
        <button type="button" className="qnote-save" disabled={!draft.body.trim()} onClick={() => save(false)}>
          {busy ? 'Saving…' : draft.shared ? 'Share with everyone' : 'Save privately'}
        </button>
        <button type="button" onClick={() => { setDraft(null); setError(false); }}>Cancel</button>
        {mine && <button type="button" className="qnote-delete" onClick={() => save(true)}>Delete</button>}
        {data.device && <small>Signed out. You can manage this note only in this browser with admin access.</small>}
        {error && <small role="alert">Couldn’t save your changes. Please retry.</small>}
      </fieldset>}
    </aside>
  );
}
