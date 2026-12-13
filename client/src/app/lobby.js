const failures = {
  create_lobby: 'Failed to create lobby.',
  join_lobby: 'Failed to join lobby.',
  quick_join: 'Quick join failed.',
};

// One socket can occupy one lobby. Socket.IO delivers the ack before
// lobby_update, sometimes in the same task, before React commits state.
export function createLobbySession(socket) {
  let pending = null;
  let room = null;

  function leave() {
    if (pending || room) socket.emit('leave_lobby');
    pending = null;
    room = null;
  }

  function enter(event, payload, onSuccess, onError) {
    if (pending || room) return;
    const request = {};
    pending = request;
    const quick = event === 'quick_join';
    // Socket.IO buffers while connecting and removes timed-out packets.
    socket.timeout(quick ? 8000 : 5000).emit(event, payload, (err, res) => {
      if (pending !== request) return;
      pending = null;
      if (err || !res?.ok || !res.lobbyId) {
        // If the acknowledgement was lost, the server may have seated us.
        if (err || res?.ok) socket.emit('leave_lobby');
        const timeout = quick ? 'Quick join timed out. Please try again.' : 'No response from server. Please try again.';
        onError(err ? timeout : res?.error || failures[event]);
        return;
      }
      room = res.lobbyId;
      onSuccess(res);
    });
  }

  function restore(id) {
    if (pending || (room && room !== id)) return false;
    room = id;
    return true;
  }

  return { enter, leave, restore, active: () => room !== null, accepts: id => room !== null && room === id };
}
