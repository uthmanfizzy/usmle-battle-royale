import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { getToken, getCachedUser } from '../auth';
import { SERVER_URL } from '../serverUrl';
import { inviteFriend } from '../gameInvites';
import './GameInvites.css';

/**
 * Pick friends to invite to the lobby you are in. Online friends first; an
 * offline friend can't be reached, so their button is off.
 */
export default function InviteFriendsModal({ onClose, lobbyPlayers = [] }) {
  const me = getCachedUser();
  const [friends, setFriends] = useState(null);
  const [presence, setPresence] = useState({});
  const [state, setState] = useState({});   // friendId → 'sending' | 'sent' | error text
  const [q, setQ] = useState('');

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  useEffect(() => {
    if (!me?.id) { setFriends([]); return undefined; }
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`${SERVER_URL}/api/friends/${me.id}`);
        const data = await res.json();
        const list = (Array.isArray(data) ? data : [])
          .map(f => (f.user_id === me.id ? f.friend : f.requester))
          .filter(Boolean);
        if (cancelled) return;
        setFriends(list);
        if (!list.length) return;
        const pr = await fetch(`${SERVER_URL}/api/users/online-status`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
          body: JSON.stringify({ userIds: list.map(f => f.id) }),
        });
        const pdata = await pr.json();
        if (!cancelled) setPresence(pdata || {});
      } catch { if (!cancelled) setFriends(f => f || []); }
    })();
    return () => { cancelled = true; };
  }, [me?.id]);

  const inLobby = useMemo(() => new Set(lobbyPlayers.map(p => (p.username || '').toLowerCase())), [lobbyPlayers]);
  const term = q.trim().toLowerCase();
  const shown = useMemo(() => (friends || [])
    .filter(f => !term || (f.username || '').toLowerCase().includes(term))
    .map(f => ({ ...f, online: Boolean(presence[f.id]?.online), busy: Boolean(presence[f.id]?.inMatch) }))
    .sort((a, b) => Number(b.online) - Number(a.online) || (a.username || '').localeCompare(b.username || '')),
  [friends, presence, term]);

  const send = async (f) => {
    setState(s => ({ ...s, [f.id]: 'sending' }));
    const res = await inviteFriend(f.id);
    setState(s => ({ ...s, [f.id]: res.ok ? 'sent' : (res.error || 'Could not invite') }));
  };

  return createPortal(
    <div className="gi-overlay" onClick={onClose}>
      <div className="gi-modal" role="dialog" aria-modal="true" aria-label="Invite friends" onClick={e => e.stopPropagation()}>
        <div className="gi-modal-head">
          <h2>Invite Friends</h2>
          <button type="button" className="gi-close" onClick={onClose} aria-label="Close">✕</button>
        </div>
        {(friends?.length || 0) > 6 && (
          <input className="gi-search" type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Search friends..." aria-label="Search friends" />
        )}
        <div className="gi-list">
          {!me?.id ? (
            <div className="gi-empty">Sign in to invite friends.</div>
          ) : friends === null ? (
            <div className="gi-empty">Loading friends…</div>
          ) : friends.length === 0 ? (
            <div className="gi-empty">No friends yet — add some from the Friends page.</div>
          ) : shown.length === 0 ? (
            <div className="gi-empty">No friends match “{q.trim()}”</div>
          ) : shown.map(f => {
            const st = state[f.id];
            const here = inLobby.has((f.username || '').toLowerCase());
            return (
              <div className="gi-row" key={f.id}>
                <span className="gi-avatar gi-avatar--sm">
                  {f.avatar_url ? <img src={f.avatar_url} alt="" referrerPolicy="no-referrer" /> : <span>{f.username?.[0]?.toUpperCase() || '?'}</span>}
                </span>
                <span className="gi-row-text">
                  <span className="gi-name">{f.username}</span>
                  <span className={`gi-status${f.online ? ' is-online' : ''}`}>
                    {here ? 'In this lobby' : f.busy ? 'In a match' : f.online ? 'Online' : 'Offline'}
                  </span>
                  {st && st !== 'sending' && st !== 'sent' && <span className="gi-err">{st}</span>}
                </span>
                {here ? (
                  <span className="gi-pill">Joined</span>
                ) : st === 'sent' ? (
                  <span className="gi-pill">Sent ✓</span>
                ) : (
                  <button type="button" className="gi-btn gi-btn--join"
                    disabled={!f.online || st === 'sending'}
                    title={f.online ? `Invite ${f.username}` : `${f.username} is offline`}
                    onClick={() => send(f)}>
                    {st === 'sending' ? 'Sending…' : 'Invite'}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>,
    document.body,
  );
}
