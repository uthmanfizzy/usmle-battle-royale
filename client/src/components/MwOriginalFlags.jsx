import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { SERVER_URL } from '../serverUrl';
import { adminHeaders } from './QuestionIssues';
import './MwOriginalFlags.css';

/**
 * MW Concise: cases an admin has flagged "better as the MW Original
 * question". Students who reach one get a note in the bottom-right corner;
 * admins (owner password or a moderator account) get a flag toggle on every
 * case. Server: /api/mw-concise/original-flags (server/index.js).
 */
export function useMwOriginalFlags(enabled = true) {
  const [flags, setFlags] = useState({});
  const [isAdmin, setIsAdmin] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!enabled) return undefined;
    let live = true;
    fetch(`${SERVER_URL}/api/mw-concise/original-flags`)
      .then(r => r.json()).then(d => { if (live) setFlags(d.flags || {}); }).catch(() => {});
    const h = adminHeaders();
    if (h.Authorization || h['x-admin-password']) {
      fetch(`${SERVER_URL}/api/me/permissions`, { headers: h })
        .then(r => r.json()).then(d => { if (live) setIsAdmin(!!d.moderator); }).catch(() => {});
    }
    return () => { live = false; };
  }, [enabled]);

  const setFlag = useCallback(async (id, flagged, note = '') => {
    setError('');
    // Show it at once; put it back if the server says no.
    setFlags(f => { const n = { ...f }; if (flagged) n[id] = note; else delete n[id]; return n; });
    try {
      const r = await fetch(`${SERVER_URL}/api/mw-concise/original-flags`, {
        method: 'POST', headers: adminHeaders(), body: JSON.stringify({ question_id: id, flagged, note }),
      });
      if (!r.ok) throw new Error(r.status === 401 ? 'Not allowed: sign in as an admin.' : `HTTP ${r.status}`);
      const d = await r.json();
      if (!d.stored) setError('Saved on this server only until mw-concise-original-flags-migration.sql is run.');
    } catch (e) {
      setFlags(f => { const n = { ...f }; if (flagged) delete n[id]; else n[id] = note; return n; });
      setError(e.message || 'Could not save the flag.');
    }
  }, []);

  return { flags, isAdmin, setFlag, error };
}

/** Admin only: flag or unflag the case on screen. */
export function OriginalFlagButton({ flagged, onToggle, disabled }) {
  const click = () => {
    if (flagged) { onToggle(false); return; }
    const note = window.prompt('Flag: students should do the MW Original question for this case.\nOptional note to show them:', '');
    if (note === null) return; // cancelled
    onToggle(true, note.trim());
  };
  return (
    <button type="button" className={`mwf-flag-btn${flagged ? ' is-on' : ''}`} onClick={click} disabled={disabled}
      aria-pressed={flagged} title={flagged ? 'Flagged: students are told to do the MW Original question. Click to unflag.' : 'Admin: flag this case as better done as the MW Original question'}>
      🚩 {flagged ? 'Flagged: do original' : 'Flag: do original'}
    </button>
  );
}

/** The bottom-right note a student sees on a flagged case. */
export function OriginalFlagToast({ note, srcId, onOpen, onClose }) {
  return createPortal(
    <div className="mwf-toast" role="status" aria-live="polite">
      <span className="mwf-toast-icon" aria-hidden="true">📄</span>
      <div className="mwf-toast-body">
        <b>Better as the original question</b>
        <p>This concept is best learned from the full Medworld question{srcId ? <> (<code>{srcId}</code>)</> : ''}. We recommend doing that one too.</p>
        {note && <p className="mwf-toast-note">“{note}”</p>}
        <div className="mwf-toast-actions">
          {onOpen && <button type="button" className="mwf-toast-go" onClick={onOpen}>Open MW Original</button>}
          <button type="button" className="mwf-toast-ok" onClick={onClose}>Got it</button>
        </div>
      </div>
      <button type="button" className="mwf-toast-x" onClick={onClose} aria-label="Dismiss">✕</button>
    </div>,
    document.body,
  );
}
