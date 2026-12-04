import { useEffect, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { getToken, getCachedUser } from '../auth';
import { SERVER_URL } from '../serverUrl';
import './QuestionIssues.css';

/**
 * Faulty-question reports, shared by MW Original (SoloGame's exam skin) and
 * MW Concise (HydQbank). Two pieces:
 *
 *   <ReportIssueDialog>  — "what is wrong with this question?" A student picks
 *                          a reason (missing image, cut-off text, ...), adds an
 *                          optional note, and the question is skipped.
 *   <QuestionIssuesBadge> — admin only: "N questions need reviewing" on the
 *                          bank's own page, opening the list of reports with a
 *                          "Mark fixed" per question. Renders nothing for
 *                          anyone the server does not accept as an admin.
 *
 * Server: /api/question-issues (server/index.js), table question_issues
 * (question-issues-migration.sql).
 */

export const ISSUE_REASONS = [
  { id: 'missing_image', label: 'Image missing or not loading', icon: '🖼️' },
  { id: 'wrong_image',   label: 'Image does not match the question', icon: '🔀' },
  { id: 'broken_text',   label: 'Text cut off, garbled or missing', icon: '✂️' },
  { id: 'bad_choices',   label: 'Answer choices missing or broken', icon: '🔢' },
  { id: 'wrong_answer',  label: 'No choice fits / the answer is wrong', icon: '❌' },
  { id: 'other',         label: 'Something else', icon: '💬' },
];

// Both credentials when present: the owner password (admin panel session) and
// the signed-in account (a moderator). The server accepts either.
export function adminHeaders() {
  const h = { 'Content-Type': 'application/json' };
  try { const pw = localStorage.getItem('usmle_admin_session'); if (pw) h['x-admin-password'] = pw; } catch { /* private mode */ }
  const t = getToken();
  if (t) h.Authorization = `Bearer ${t}`;
  return h;
}

export function reportQuestionIssue({ bank, questionId, subject, reason, note, snippet }) {
  const t = getToken();
  return fetch(`${SERVER_URL}/api/question-issues`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(t ? { Authorization: `Bearer ${t}` } : {}) },
    body: JSON.stringify({
      bank, question_id: questionId, subject, reason, note,
      snippet: String(snippet || '').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim().slice(0, 400),
      user_name: getCachedUser()?.username || null,
    }),
  }).then(r => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); });
}

/**
 * The report dialog. `skipping` says whether sending it also skips the
 * question (true while it is unanswered), which only changes the wording:
 * the caller does the skipping in onSent.
 */
export function ReportIssueDialog({ bank, questionId, subject, snippet, skipping = true, onSent, onCancel }) {
  const [reason, setReason] = useState('');
  const [note, setNote] = useState('');
  const [state, setState] = useState(null);   // null | 'saving' | error text
  useEffect(() => {
    const k = (e) => { if (e.key === 'Escape') { e.stopPropagation(); onCancel(); } };
    window.addEventListener('keydown', k, true);
    return () => window.removeEventListener('keydown', k, true);
  }, [onCancel]);

  function send() {
    if (!reason || state === 'saving') return;
    setState('saving');
    reportQuestionIssue({ bank, questionId, subject, reason, note: note.trim() || null, snippet })
      .then(() => onSent())
      .catch(() => {
        // The report failed, but a broken question should still never trap
        // the student: say so, and let them skip anyway.
        setState('Could not send the report. Check your connection and try again.');
      });
  }

  return createPortal(
    // Keys typed here must not answer the question underneath (1–9, A–I…).
    <div className="qi-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onCancel(); }} onKeyDown={(e) => e.stopPropagation()}>
      <div className="qi-dialog" role="dialog" aria-modal="true" aria-labelledby="qi-title">
        <h3 id="qi-title" className="qi-title">⚠ Something wrong with this question?</h3>
        <p className="qi-sub">
          {skipping
            ? 'It will be skipped and not scored, and an admin will review it.'
            : 'An admin will review it.'}
          <span className="qi-id"> Question {questionId}</span>
        </p>
        <div className="qi-reasons" role="radiogroup" aria-label="What is wrong">
          {ISSUE_REASONS.map(r => (
            <button key={r.id} type="button" role="radio" aria-checked={reason === r.id}
              className={`qi-reason${reason === r.id ? ' is-on' : ''}`} onClick={() => setReason(r.id)}>
              <span aria-hidden="true">{r.icon}</span> {r.label}
            </button>
          ))}
        </div>
        <textarea className="qi-note" rows={2} maxLength={1000} value={note} onChange={e => setNote(e.target.value)}
          placeholder="Optional: what exactly is wrong (e.g. “the ECG in the stem does not load”)" />
        {state && state !== 'saving' && <p className="qi-err">{state}</p>}
        <div className="qi-actions">
          <button type="button" className="qi-btn qi-btn--ghost" onClick={onCancel}>Cancel</button>
          {state && state !== 'saving' && skipping && (
            <button type="button" className="qi-btn qi-btn--ghost" onClick={onSent}>Skip without reporting</button>
          )}
          <button type="button" className="qi-btn qi-btn--pri" onClick={send} disabled={!reason || state === 'saving'}>
            {state === 'saving' ? 'Sending…' : skipping ? 'Report & skip' : 'Send report'}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}

/**
 * Admin only. `describe(questionId)` may return a label for a question (MW
 * Concise passes the case's system and chapter), shown beside the id.
 */
export function QuestionIssuesBadge({ bank, describe }) {
  const [data, setData] = useState(null);     // null until the server accepts us as an admin
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState('open');
  const [err, setErr] = useState('');

  const load = useCallback(() => {
    const h = adminHeaders();
    if (!h.Authorization && !h['x-admin-password']) return;   // a guest: never an admin
    fetch(`${SERVER_URL}/api/question-issues?bank=${encodeURIComponent(bank)}`, { headers: h })
      .then(r => (r.ok ? r.json() : null))
      // Only a real answer: anything without a list (an older server, a proxy
      // page) must leave the badge hidden, never take the page down.
      .then(d => { if (d && Array.isArray(d.issues)) setData({ ...d, openQuestions: Number(d.openQuestions) || 0 }); })
      .catch(() => {});
  }, [bank]);
  useEffect(() => { load(); }, [load]);

  async function resolve(questionId, resolved) {
    setErr('');
    const r = await fetch(`${SERVER_URL}/api/question-issues/resolve`, {
      method: 'POST', headers: adminHeaders(), body: JSON.stringify({ bank, question_id: questionId, resolved }),
    }).catch(() => null);
    if (!r?.ok) { setErr('Could not update it. Try again.'); return; }
    setData(d => {
      const issues = d.issues.map(i => (i.question_id === questionId ? { ...i, resolved } : i));
      return { ...d, issues, openQuestions: new Set(issues.filter(i => !i.resolved).map(i => i.question_id)).size };
    });
  }

  if (!data) return null;
  const n = data.openQuestions;

  // One card per question, its reports underneath.
  const groups = new Map();
  for (const i of data.issues) {
    const g = groups.get(i.question_id) || { id: i.question_id, subject: i.subject, snippet: i.snippet, reports: [] };
    g.reports.push(i);
    if (!g.snippet && i.snippet) g.snippet = i.snippet;
    groups.set(i.question_id, g);
  }
  const list = [...groups.values()]
    .map(g => ({ ...g, openCount: g.reports.filter(r => !r.resolved).length }))
    .filter(g => (show === 'open' ? g.openCount > 0 : show === 'fixed' ? g.openCount === 0 : true))
    .sort((a, b) => b.openCount - a.openCount);
  const reasonLabel = (id) => ISSUE_REASONS.find(r => r.id === id)?.label || data.reasons?.[id] || id;

  return (
    <>
      <button type="button" className={`qi-badge${n ? ' is-alert' : ''}`} onClick={() => { setOpen(true); load(); }}
        title="Admin: questions students reported as faulty">
        {n ? <>⚠ <b>{n}</b> question{n === 1 ? '' : 's'} need{n === 1 ? 's' : ''} reviewing</> : <>✓ No reported questions</>}
        <span className="qi-badge-tag">admin</span>
      </button>
      {open && createPortal(
        <div className="qi-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
          <div className="qi-dialog qi-dialog--wide" role="dialog" aria-modal="true" aria-label="Reported questions">
            <div className="qi-list-head">
              <h3 className="qi-title">⚠ Reported questions · {n} need{n === 1 ? 's' : ''} reviewing</h3>
              <button type="button" className="qi-close" onClick={() => setOpen(false)} aria-label="Close">✕</button>
            </div>
            {data.stored === false && (
              <p className="qi-warn">Not saved to the database yet: run <code>question-issues-migration.sql</code>. Showing reports since the server last restarted.</p>
            )}
            <div className="qi-tabs">
              {[['open', 'Needs review'], ['fixed', 'Fixed'], ['all', 'All']].map(([id, label]) => (
                <button key={id} type="button" className={`qi-tab${show === id ? ' is-on' : ''}`} onClick={() => setShow(id)}>{label}</button>
              ))}
              <button type="button" className="qi-tab" onClick={load}>↻ Refresh</button>
            </div>
            {err && <p className="qi-err">{err}</p>}
            {!list.length && <p className="qi-empty">{show === 'open' ? 'Nothing waiting. 🎉' : 'Nothing here.'}</p>}
            <div className="qi-list">
              {list.map(g => (
                <div key={g.id} className={`qi-item${g.openCount ? '' : ' is-fixed'}`}>
                  <div className="qi-item-head">
                    <span className="qi-item-id">#{g.id}</span>
                    {(describe?.(g.id) || g.subject) && <span className="qi-item-sub">{describe?.(g.id) || g.subject}</span>}
                    {g.openCount > 1 && <span className="qi-item-count">{g.openCount} reports</span>}
                    <span className="qi-spacer" />
                    {g.openCount
                      ? <button type="button" className="qi-btn qi-btn--pri qi-btn--sm" onClick={() => resolve(g.id, true)}>✓ Mark fixed</button>
                      : <button type="button" className="qi-btn qi-btn--ghost qi-btn--sm" onClick={() => resolve(g.id, false)}>Reopen</button>}
                  </div>
                  {g.snippet && <p className="qi-snippet">{g.snippet}{g.snippet.length >= 400 ? '…' : ''}</p>}
                  <ul className="qi-reports">
                    {g.reports.map(r => (
                      <li key={r.id} className={r.resolved ? 'is-fixed' : ''}>
                        <b>{reasonLabel(r.reason)}</b>
                        {r.note && <> — “{r.note}”</>}
                        <span className="qi-meta"> · {r.user_name || 'someone'} · {new Date(r.created_at).toLocaleString()}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
