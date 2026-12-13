import { useEffect, useMemo, useRef, useState } from 'react';
import { getToken, getCachedUser } from '../auth';
import { SERVER_URL } from '../serverUrl';
import { toShareable, shareQuestion } from '../questionShare';
import './ShareQuestion.css';

/**
 * "Share with a friend" for the question on screen. Renders nothing when
 * signed out or when the question's shape can't be shared.
 */
export default function ShareQuestion({ question, source = '' }) {
  const shareable = useMemo(() => toShareable(question, source), [question, source]);
  const [open, setOpen] = useState(false);
  const [friends, setFriends] = useState(null);
  const [sent, setSent] = useState({});     // friendId -> 'sending' | 'sent' | error text
  const box = useRef(null);
  const me = getCachedUser();

  useEffect(() => { setSent({}); setOpen(false); }, [shareable?.stem]);
  useEffect(() => {
    if (!open || friends || !me?.id) return;
    fetch(`${SERVER_URL}/api/friends/${me.id}`)
      .then(r => r.json())
      .then(d => setFriends((Array.isArray(d) ? d : []).map(f => (f.user_id === me.id ? f.friend : f.requester)).filter(Boolean)))
      .catch(() => setFriends([]));
  }, [open, friends, me?.id]);
  useEffect(() => {
    if (!open) return undefined;
    const away = (e) => { if (box.current && !box.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', away);
    return () => document.removeEventListener('mousedown', away);
  }, [open]);

  if (!shareable || !getToken() || !me?.id) return null;

  const send = async (f) => {
    setSent(s => ({ ...s, [f.id]: 'sending' }));
    try { await shareQuestion(f.id, shareable); setSent(s => ({ ...s, [f.id]: 'sent' })); }
    catch (err) { setSent(s => ({ ...s, [f.id]: err.message })); }
  };

  return (
    <div className="sq" ref={box} onKeyDown={e => e.stopPropagation()}>
      <button type="button" className="sq-btn" onClick={() => setOpen(o => !o)} aria-expanded={open}>📤 Share with a friend</button>
      {open && (
        <div className="sq-pop" role="dialog" aria-label="Share this question">
          <p className="sq-tip">They get it as a pop-up to answer, and you see how they did.</p>
          {friends === null && <p className="sq-tip">Loading…</p>}
          {friends && !friends.length && <p className="sq-tip">Add friends first to share questions.</p>}
          <ul>
            {(friends || []).map(f => {
              const st = sent[f.id];
              return (
                <li key={f.id}>
                  <span className="sq-av">{f.avatar_url ? <img src={f.avatar_url} alt="" referrerPolicy="no-referrer" /> : (f.username?.[0]?.toUpperCase() || '?')}</span>
                  <span className="sq-name">{f.username}</span>
                  <button type="button" disabled={st === 'sending' || st === 'sent'} onClick={() => send(f)}>
                    {st === 'sent' ? 'Sent ✓' : st === 'sending' ? 'Sending…' : 'Send'}
                  </button>
                  {st && st !== 'sent' && st !== 'sending' && <small className="sq-err">{st}</small>}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
