import { useEffect, useState } from 'react';
import socket from '../socket';
import { getToken, getCachedUser } from '../auth';
import { ensureInviteSocket } from '../gameInvites';
import { chime, listenForAudio } from '../tasks/alerts.mjs';
import FriendChat, { openChats } from './FriendChat';
import './GameInvites.css';

const SHOW_MS = 12000;

/**
 * A friend messages you: a card pops up top right with a ping, on any page.
 * Reply opens the chat with them. Skipped while that chat is already open.
 */
export default function MessageToasts() {
  const [toasts, setToasts] = useState([]);
  const [chat, setChat] = useState(null);

  useEffect(listenForAudio, []);
  useEffect(() => {
    if (!getToken()) return undefined;
    ensureInviteSocket();
    const onMessage = (msg) => {
      const from = msg?.from;
      if (!from?.id || openChats.has(from.id)) return;
      setToasts(list => [
        // One card per friend, showing their latest message.
        ...list.filter(t => t.from.id !== from.id),
        { id: msg.id, from, body: String(msg.body || ''), at: Date.now() },
      ].slice(-3));
      chime();
      if (document.hidden && 'Notification' in window && Notification.permission === 'granted') {
        try { new Notification(`${from.username || 'A friend'} sent you a message`, { body: msg.body, tag: 'dm-' + from.id }); } catch { /* some mobiles only allow it from a service worker */ }
      }
    };
    socket.on('direct_message', onMessage);
    return () => socket.off('direct_message', onMessage);
  }, []);

  useEffect(() => {
    if (!toasts.length) return undefined;
    const t = setInterval(() => {
      if (!document.hidden) setToasts(list => list.filter(x => Date.now() - x.at < SHOW_MS));
    }, 1000);
    return () => clearInterval(t);
  }, [toasts.length]);

  const dismiss = (t) => setToasts(list => list.filter(x => x.id !== t.id));
  const me = getCachedUser();

  return (
    <>
      {toasts.length > 0 && (
        <div className="gi-stack" aria-live="polite">
          {toasts.map(t => (
            <div className="gi-card" key={t.id} role="status">
              <span className="gi-avatar">
                {t.from.avatar_url
                  ? <img src={t.from.avatar_url} alt="" referrerPolicy="no-referrer" />
                  : <span>{t.from.username?.[0]?.toUpperCase() || '?'}</span>}
              </span>
              <div className="gi-body">
                <div className="gi-title"><b>{t.from.username || 'A friend'}</b> sent you a message</div>
                <div className="gi-sub gi-msg">{t.body}</div>
                <div className="gi-actions">
                  {me?.id && <button type="button" className="gi-btn gi-btn--join" onClick={() => { dismiss(t); setChat(t.from); }}>Reply</button>}
                  <button type="button" className="gi-btn" onClick={() => dismiss(t)}>Dismiss</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {chat && me?.id && <FriendChat me={me} friend={chat} onClose={() => setChat(null)} />}
    </>
  );
}
