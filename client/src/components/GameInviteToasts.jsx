import { useEffect, useState } from 'react';
import socket from '../socket';
import { getToken, getCachedUser } from '../auth';
import { ensureInviteSocket, requestJoinLobby, MODE_NAMES } from '../gameInvites';
import './GameInvites.css';

const INVITE_TTL_MS = 60 * 1000;

/**
 * Incoming game invites, on every page. Keeps a signed-in socket connected so
 * the server can reach `user_<id>`, and shows each invite as a card with
 * Join / Decline until it is answered or a minute passes.
 */
export default function GameInviteToasts() {
  const [invites, setInvites] = useState([]);
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!getToken()) return undefined;
    ensureInviteSocket();

    const announce = () => {
      const me = getCachedUser();
      if (me?.id) socket.emit('user_online', me.id);
    };
    const onInvite = (inv) => {
      if (!inv?.lobbyCode) return;
      setInvites(list => [
        ...list.filter(i => !(i.fromUserId === inv.fromUserId && i.lobbyCode === inv.lobbyCode)),
        { ...inv, receivedAt: Date.now() },
      ].slice(-3));
    };
    const onDeclined = ({ username }) => {
      setNote(`${username || 'Your friend'} declined your invite`);
      setTimeout(() => setNote(''), 3500);
    };

    if (socket.connected) announce();
    socket.on('connect', announce);
    socket.on('lobby_invite', onInvite);
    socket.on('lobby_invite_declined', onDeclined);
    return () => {
      socket.off('connect', announce);
      socket.off('lobby_invite', onInvite);
      socket.off('lobby_invite_declined', onDeclined);
    };
  }, []);

  // Drop invites once they go stale.
  useEffect(() => {
    if (!invites.length) return undefined;
    const t = setInterval(() => {
      setInvites(list => list.filter(i => Date.now() - i.receivedAt < INVITE_TTL_MS));
    }, 2000);
    return () => clearInterval(t);
  }, [invites.length]);

  const dismiss = (inv) => setInvites(list => list.filter(i => i.inviteId !== inv.inviteId));
  const join = (inv) => { dismiss(inv); requestJoinLobby(inv.lobbyCode); };
  const decline = (inv) => { dismiss(inv); socket.emit('decline_invite', { fromUserId: inv.fromUserId }); };

  if (!invites.length && !note) return null;

  return (
    <div className="gi-stack" aria-live="polite">
      {note && <div className="gi-card gi-card--note">{note}</div>}
      {invites.map(inv => (
        <div className="gi-card" key={inv.inviteId} role="alertdialog" aria-label={`Game invite from ${inv.fromUsername}`}>
          <span className="gi-avatar">
            {inv.fromAvatar
              ? <img src={inv.fromAvatar} alt="" referrerPolicy="no-referrer" />
              : <span>{inv.fromUsername?.[0]?.toUpperCase() || '?'}</span>}
          </span>
          <div className="gi-body">
            <div className="gi-title"><b>{inv.fromUsername}</b> invited you to play</div>
            <div className="gi-sub">{MODE_NAMES[inv.gameMode] || 'A match'} · Lobby {inv.lobbyCode}</div>
            <div className="gi-actions">
              <button type="button" className="gi-btn gi-btn--join" onClick={() => join(inv)}>Join</button>
              <button type="button" className="gi-btn" onClick={() => decline(inv)}>Decline</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
