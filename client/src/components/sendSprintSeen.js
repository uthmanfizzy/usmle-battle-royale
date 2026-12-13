import socket from '../socket';
import { loadSeen } from './sprintStats';

/** Send this browser's done-questions to the server (for the skip setting). */
export function sendSeen(username) {
  try { socket.emit('ss_seen', { seen: loadSeen(username) }); } catch { /* offline */ }
}
