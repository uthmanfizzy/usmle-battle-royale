/**
 * Story Mode presence: admins walking Autumn Crossing see each other.
 *
 * Admins only, checked here (not just hidden in the page): the owner's admin
 * password, or a signed-in account the users table marks is_admin. The
 * position each player sends is clamped to the scene and rate-limited, and
 * the server only relays it to the other players in the world.
 *
 * Events (client -> server): story_join { adminPassword?, x, y, face },
 *   story_move { x, y, face, moving }, story_leave.
 * Events (server -> client): story_state [players], story_joined player,
 *   story_moved { id, x, y, face, moving }, story_left { id }, story_denied.
 */
const ROOM = 'story_world';
const WORLD_W = 1448;
const WORLD_H = 1086;
const MOVE_MIN_MS = 40; // at most ~25 updates a second per player
const MAX_PLAYERS = 50;

const players = new Map(); // socket.id -> { id, name, x, y, face, moving, last, timer }

const clamp = (v, lo, hi, d) => (Number.isFinite(+v) ? Math.min(hi, Math.max(lo, +v)) : d);
const pub = (p) => ({ id: p.id, name: p.name, x: p.x, y: p.y, face: p.face, moving: p.moving });

/**
 * @param socket   a connected socket.io socket (socket.tokenUserId set by the handshake)
 * @param helpers  { isAdmin(socket, adminPassword) -> Promise<boolean>,
 *                   nameOf(userId) -> Promise<string|null> }
 */
function attachStoryWorld(io, socket, { isAdmin, nameOf }) {
  function leave() {
    const gone = players.get(socket.id);
    if (!gone) return;
    clearTimeout(gone.timer);
    players.delete(socket.id);
    socket.leave(ROOM);
    socket.to(ROOM).emit('story_left', { id: socket.id });
  }

  socket.on('story_join', async (msg = {}) => {
    try {
      if (players.has(socket.id)) return;
      const pw = typeof msg.adminPassword === 'string' ? msg.adminPassword.slice(0, 200) : '';
      if (!(await isAdmin(socket, pw))) { socket.emit('story_denied'); return; }
      if (players.size >= MAX_PLAYERS) { socket.emit('story_denied'); return; }
      const name = (socket.tokenUserId && (await nameOf(socket.tokenUserId))) || 'Admin';
      const p = {
        id: socket.id,
        name: String(name).slice(0, 24),
        x: clamp(msg.x, 0, WORLD_W, 760),
        y: clamp(msg.y, 0, WORLD_H, 500),
        face: msg.face === -1 ? -1 : 1,
        moving: false,
        last: 0,
        timer: null,
      };
      if (!socket.connected) return; // left while the admin check ran
      players.set(socket.id, p);
      socket.join(ROOM);
      socket.emit('story_state', [...players.values()].filter(o => o.id !== socket.id).map(pub));
      socket.to(ROOM).emit('story_joined', pub(p));
    } catch (err) {
      console.warn('[story] join failed —', err.message);
      socket.emit('story_denied');
    }
  });

  socket.on('story_move', (msg = {}) => {
    const p = players.get(socket.id);
    if (!p) return;
    // Always keep the latest position. Too soon after the last one, it is sent
    // when the window closes rather than dropped: dropping the final "stopped"
    // update left the others seeing this player frozen mid-walk.
    p.x = clamp(msg.x, 0, WORLD_W, p.x);
    p.y = clamp(msg.y, 0, WORLD_H, p.y);
    p.face = msg.face === -1 ? -1 : 1;
    p.moving = !!msg.moving;
    const send = () => {
      p.timer = null;
      p.last = Date.now();
      if (players.get(socket.id) === p) socket.to(ROOM).emit('story_moved', pub(p));
    };
    const wait = MOVE_MIN_MS - (Date.now() - p.last);
    if (wait <= 0) send();
    else if (!p.timer) p.timer = setTimeout(send, wait);
  });

  socket.on('story_leave', leave);
  socket.on('disconnect', leave);
}

module.exports = { attachStoryWorld };
