import { useEffect } from 'react';
import socket from '../socket';
import * as audio from '../audio';
import { JOIN_EVENT, inviteFriend } from '../gameInvites';

// Preserve the original dependency arrays and registration order.
export default function useFriendInvites({
  setPendingJoin,
  pendingJoin,
  username,
  phase,
  showToast,
  lobbyId,
  setPhase,
  setLobbyId,
  setPlayers,
  setIsHost,
  setError,
  setPlayInitialMode,
  connectSocket,
  user,
  pendingInviteRef,
  isHost,
}) {
  useEffect(() => {
    const onJoin = (e) => {
      if (!e.detail?.code) return;
      e.preventDefault();          // handled here — no page load needed
      setPendingJoin(e.detail.code);
    };
    window.addEventListener(JOIN_EVENT, onJoin);
    return () => window.removeEventListener(JOIN_EVENT, onJoin);
  }, []);

  useEffect(() => {
    if (!pendingJoin || !username || phase === 'loading' || phase === 'landing' || phase === 'entry') return;
    if (['game', 'solo_game', 'tower', 'journey'].includes(phase)) {
      showToast('Finish what you are playing first, then join from the Friends page.');
      setPendingJoin(null);
      return;
    }
    const code = pendingJoin;
    setPendingJoin(null);
    if (lobbyId) {
      if (lobbyId === code) { setPhase(p => (p === 'lobby' ? p : 'play_page')); return; }
      socket.emit('leave_lobby');
      setLobbyId(''); setPlayers([]); setIsHost(false);
    }
    setError('');
    setPlayInitialMode(null);
    setPhase('play_page');
    connectSocket();
    const go = () => {
      socket.timeout(5000).emit('join_lobby', { username, lobbyId: code, clanTag: user?.clan?.tag ?? null, isGuest: !user }, (err, res) => {
        if (err)     { showToast('No response from server. Please try again.'); return; }
        if (!res.ok) { showToast(res.error ?? 'Could not join that lobby.'); return; }
        setLobbyId(res.lobbyId);
        setIsHost(false);
        audio.startBgMusic();
      });
    };
    if (socket.connected) go(); else socket.once('connect', go);
  }, [pendingJoin, username, phase]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const target = pendingInviteRef.current;
    if (!target) return;
    if (!lobbyId || !isHost) {
      if (phase === 'play_page' && !lobbyId) showToast(`Create a lobby — ${target.username} will be invited.`, 4000);
      return;
    }
    pendingInviteRef.current = null;
    inviteFriend(target.id).then(res => {
      showToast(res.ok ? `Invite sent to ${target.username}` : (res.error || 'Could not send the invite.'));
    });
  }, [lobbyId, isHost, phase]); // eslint-disable-line react-hooks/exhaustive-deps
}
