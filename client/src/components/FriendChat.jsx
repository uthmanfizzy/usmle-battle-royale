import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { authFetch } from '../auth';
import './FriendsPage.css';
import './FriendChat.css';

const POLL_MS = 4000;
const MAX_LEN = 1000;

function timeLabel(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const sameDay = d.toDateString() === new Date().toDateString();
  return sameDay
    ? d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
    : d.toLocaleDateString([], { month: 'short', day: 'numeric' }) + ' · ' + d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}

/**
 * A chat window with one friend. Loads the last 100 messages, then polls for
 * anything newer every few seconds while open. Opening it marks their
 * messages as read (the server does that on read).
 *
 * `liveToday` (optional) shows the friend's live "questions today" in the
 * header, so a nudge can come with the number that prompted it.
 */
/** Friend ids whose chat window is open, so message pings can skip them. */
export const openChats = new Set();

export default function FriendChat({ me, friend, liveToday = null, onClose, onRead, inline = false }) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  const listRef = useRef(null);
  const lastAt = useRef(null);
  const inputRef = useRef(null);

  const [showReplies, setShowReplies] = useState(false);
  useLayoutEffect(() => {
    const field = inputRef.current;
    if (!inline || !field) return;
    field.style.height = 'auto';
    field.style.height = (field.scrollHeight + 2) + 'px';
  }, [draft, inline]);

  const merge = (incoming) => {
    if (!incoming.length) return;
    setMessages(prev => {
      const seen = new Set(prev.map(m => m.id));
      const next = prev.concat(incoming.filter(m => !seen.has(m.id)));
      lastAt.current = next.length ? next[next.length - 1].created_at : lastAt.current;
      return next;
    });
  };

  useEffect(() => {
    let cancelled = false;
    const load = async (first) => {
      try {
        const after = !first && lastAt.current ? `?after=${encodeURIComponent(lastAt.current)}` : '';
        const res = await authFetch(`/api/messages/with/${friend.id}${after}`);
        const data = await res.json().catch(() => ({}));
        if (cancelled) return;
        if (!res.ok) { if (first) setError(data.error || 'Could not open this chat.'); return; }
        setError('');
        merge(data.messages || []);
        if ((data.messages || []).some(m => m.sender_id === friend.id)) onRead?.(friend.id);
      } catch {
        if (!cancelled && first) setError('Could not open this chat.');
      } finally {
        if (!cancelled && first) setLoading(false);
      }
    };
    load(true);
    const t = setInterval(() => { if (!document.hidden) load(false); }, POLL_MS);
    return () => { cancelled = true; clearInterval(t); };
  }, [friend.id]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    openChats.add(friend.id);
    return () => openChats.delete(friend.id);
  }, [friend.id]);

  // Stick to the newest message.
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages.length, loading]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  useEffect(() => {
    // Opening a menu conversation should not bring up the mobile keyboard.
    if (!inline) inputRef.current?.focus();
  }, [inline, friend.id]);

  const send = async (text) => {
    const body = (text ?? draft).trim();
    if (!body || sending) return;
    setSending(true);
    try {
      const res = await authFetch('/api/messages', { method: 'POST', body: JSON.stringify({ to: friend.id, body }) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) { setError(data.error || 'Message not sent.'); return; }
      setError('');
      if (text === undefined) setDraft('');
      merge([data.message]);
    } catch {
      setError('Message not sent — check your connection.');
    } finally {
      setSending(false);
      if (!inline || text === undefined) inputRef.current?.focus();
    }
  };

  const quick = [
    'Keep going, you got this 💪',
    'Studying now — join me?',
    'How many questions today?',
  ];

  // Portalled to <body>: panels on the home page clip or transform their
  // children, which would trap a fixed overlay inside the panel.
  // `inline`: drawn in place (the menu circle's panel), not over the page.
  const chat = (
      <div className={`fp-modal fc${inline ? ' fc-inline' : ''}`} role={inline ? 'region' : 'dialog'} aria-modal={inline ? undefined : true}
        aria-label={`Chat with ${friend.username}`} onClick={e => e.stopPropagation()}>
        <div className="fp-modal-head fc-head">
          {inline && <button type="button" className="fc-back" onClick={onClose} aria-label="Back">‹</button>}
          <div className="fc-who">
            <span className="fc-av">
              {friend.avatar_url ? <img src={friend.avatar_url} alt="" referrerPolicy="no-referrer" /> : (friend.username?.[0]?.toUpperCase() || '?')}
            </span>
            <span className="fc-who-text">
              <h2>{friend.username}</h2>
              {liveToday != null && <span className="fc-live">📘 {liveToday} question{liveToday === 1 ? '' : 's'} today</span>}
            </span>
          </div>
          {!inline && <button type="button" className="fp-modal-close" onClick={onClose} aria-label="Close">✕</button>}
        </div>

        <div className="fc-list" ref={listRef} aria-live="polite">
          {loading ? (
            <div className="fp-empty">Loading…</div>
          ) : messages.length === 0 && !error ? (
            <div className="fp-empty">No messages yet. Say hi, or send some motivation!</div>
          ) : messages.map((m, i) => {
            const mine = m.sender_id === me.id;
            const prev = messages[i - 1];
            const gap = !prev || new Date(m.created_at) - new Date(prev.created_at) > 10 * 60000;
            return (
              <div key={m.id} className={`fc-msg${mine ? ' is-mine' : ''}`}>
                {gap && <div className="fc-time">{timeLabel(m.created_at)}</div>}
                <div className="fc-bubble">{m.body}</div>
              </div>
            );
          })}
        </div>

        {error && <div className="fc-error" role="alert">{error}</div>}

        {inline && (
          <button type="button" className="fc-replies" aria-expanded={showReplies}
            onClick={() => setShowReplies(v => !v)}>
            {showReplies ? 'Hide quick replies' : 'Quick replies'}
          </button>
        )}
        {(!inline || showReplies) && <div className="fc-quick">
          {quick.map(q => (
            <button key={q} type="button" className="fc-chip" disabled={sending} onClick={() => { setShowReplies(false); send(q); }}>{q}</button>
          ))}
        </div>}

        <form className="fc-compose" onSubmit={(e) => { e.preventDefault(); send(); }}>
          <textarea
            ref={inputRef}
            value={draft}
            maxLength={MAX_LEN}
            rows={1}
            placeholder={inline ? 'Message…' : `Message ${friend.username}…`}
            onFocus={() => setShowReplies(false)}
            onChange={e => setDraft(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); send(); } }}
            aria-label="Message"
          />
          <button type="submit" className="fp-act fp-act--accept" disabled={sending || !draft.trim()}>Send</button>
        </form>
      </div>
  );
  if (inline) return chat;
  return createPortal(
    <div className="fp-modal-overlay mv-plain" onClick={onClose}>{chat}</div>,
    document.body,
  );
}
