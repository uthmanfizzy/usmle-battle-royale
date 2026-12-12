import socket from './socket';
import { getToken } from './auth';

// Joining a friend's lobby from anywhere in the app. The game itself lives in
// <App> on "/"; when it is mounted it takes the request in place (and calls
// preventDefault), otherwise we load "/" with ?join=CODE and it joins on boot.
export const JOIN_EVENT = 'mv:join-lobby';

export function requestJoinLobby(code) {
  const lobbyCode = String(code || '').toUpperCase().trim();
  if (!lobbyCode) return;
  const evt = new CustomEvent(JOIN_EVENT, { detail: { code: lobbyCode }, cancelable: true });
  const handled = !window.dispatchEvent(evt);
  if (!handled) window.location.href = `/?join=${encodeURIComponent(lobbyCode)}`;
}

// Invite a friend when you are not in a lobby yet: open the online play page;
// the first lobby you create sends them the invite.
export function requestInviteToNewLobby(friend) {
  if (!friend?.id) return;
  const q = new URLSearchParams({ play: 'online', invite: friend.id, inviteName: friend.username || '' });
  window.location.href = `/?${q.toString()}`;
}

// Invite a friend to the lobby this socket is in. Resolves { ok, error }.
export function inviteFriend(friendId) {
  return new Promise((resolve) => {
    if (!socket.connected) { resolve({ ok: false, error: 'Not connected. Try again in a moment.' }); return; }
    socket.timeout(6000).emit('invite_friend', { friendId }, (err, res) => {
      if (err) resolve({ ok: false, error: 'No response from server.' });
      else resolve(res || { ok: false, error: 'Could not send the invite.' });
    });
  });
}

// Signed-in pages that are not the game still need a live socket to receive
// invites. Safe to call repeatedly.
export function ensureInviteSocket() {
  const token = getToken();
  if (!token) return;
  if (!socket.connected) {
    socket.auth = { token, tzOffset: new Date().getTimezoneOffset() };
    socket.connect();
  }
}

export const MODE_NAMES = {
  battle_royale: 'Battle Royale',
  speed_race: 'Speed Race',
  trivia_pursuit: 'Trivia Pursuit',
  buzz_fun: 'Buzz Fun',
  scan_master: 'Scan Master',
  pvp_duel: 'PvP Duel',
  medjinx: 'MedJinx',
  clue_ladder: 'Clue Ladder',
  system_sprint: 'System Sprint',
  medathon: 'Medathon',
};
