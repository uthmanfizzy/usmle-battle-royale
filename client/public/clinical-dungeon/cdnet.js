/* Clinical Dungeon: the connection to the game server's rooms (socket
 * events cd:* in server/clinicalDungeon.js), shared by the title screen and
 * the arena. Needs vendor/socket.io.min.js and cd.js first.
 *
 * window.CD_NET:
 *   pid, name        who this tab is (kept for the tab's life in sessionStorage,
 *                    so the arena keeps the seat the title screen took)
 *   room             the last room state from the server, or null
 *   connected        whether the socket is up
 *   emit(ev, data)   -> Promise of the server's reply (or { ok:false } on timeout)
 *   on(ev, fn)       listen; 'room', 'connect', 'disconnect' and raw server events
 *   setName(n)
 */
(function () {
  'use strict';
  var store = function (k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } };
  var keep = function (k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };
  var pid = store('cdPid');
  if (!pid) { pid = 'p' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); store('cdPid', pid); }
  var qs = new URLSearchParams(location.search);
  var name = (qs.get('name') || keep('cdName') || '').trim().slice(0, 18);
  if (!name) name = 'Doctor ' + pid.slice(1, 5).toUpperCase();
  keep('cdName', name);

  // the systems a game can draw its questions from ('' = every system); ids match the server's
  window.CD_SYSTEMS = [
    { id: '', name: 'All systems', short: 'ALL', icon: '🎲' },
    { id: 'neuro', name: 'Neurology', short: 'NEURO', icon: '🧠', tag: 'NEW SET' },
    { id: 'cardio', name: 'Cardiovascular', short: 'CARDIO', icon: '❤️' },
    { id: 'pulm', name: 'Pulmonary', short: 'PULM', icon: '🫁' },
    { id: 'renal', name: 'Renal', short: 'RENAL', icon: '💧' },
    { id: 'gi', name: 'Gastrointestinal', short: 'GI', icon: '🫃' },
    { id: 'msk', name: 'Musculoskeletal', short: 'MSK', icon: '🦴' },
    { id: 'derm', name: 'Dermatology', short: 'DERM', icon: '🩹' },
    { id: 'heme_onc', name: 'Heme / Onc', short: 'HEME/ONC', icon: '🩸' },
    { id: 'immuno', name: 'Immunology', short: 'IMMUNO', icon: '🛡️' },
    { id: 'endo', name: 'Endocrine', short: 'ENDO', icon: '🦋' },
    { id: 'repro', name: 'Reproductive', short: 'REPRO', icon: '👶' },
    { id: 'psych', name: 'Behavioural / Psych', short: 'PSYCH', icon: '🗣️' },
    { id: 'micro', name: 'Microbiology', short: 'MICRO', icon: '🦠' },
    { id: 'biostats', name: 'Biostats / Ethics', short: 'BIOSTATS', icon: '📊' },
    { id: 'multisystem', name: 'Multisystem', short: 'MULTI', icon: '🩺' }
  ];
  window.CD_SYS = function (id) {
    for (var i = 0; i < window.CD_SYSTEMS.length; i++) if (window.CD_SYSTEMS[i].id === (id || '')) return window.CD_SYSTEMS[i];
    return window.CD_SYSTEMS[0];
  };

  var subs = {};
  var fire = function (ev, a) { (subs[ev] || []).slice().forEach(function (fn) { try { fn(a); } catch (e) { console.error(e); } }); };
  var N = window.CD_NET = {
    pid: pid, name: name, room: null, connected: false, socket: null,
    system: window.CD_SYS(keep('cdSys') || '').id, // this player's chosen system
    setSystem: function (id) { N.system = window.CD_SYS(id).id; keep('cdSys', N.system); },
    on: function (ev, fn) { (subs[ev] = subs[ev] || []).push(fn); return function () { subs[ev] = (subs[ev] || []).filter(function (f) { return f !== fn; }); }; },
    emit: function (ev, data) {
      return new Promise(function (resolve) {
        if (!N.socket || !N.connected) { resolve({ ok: false, error: 'Can’t reach the game server. Check your connection and try again.' }); return; }
        var done = false, t = setTimeout(function () { if (!done) { done = true; resolve({ ok: false, error: 'The server took too long to answer.' }); } }, 8000);
        N.socket.emit(ev, data || {}, function (r) { if (done) return; done = true; clearTimeout(t); resolve(r || { ok: true }); });
      });
    },
    send: function (ev, data) { if (N.socket) N.socket.emit(ev, data || {}); },
    setName: function (n) {
      n = String(n || '').replace(/[<>]/g, '').trim().slice(0, 18);
      if (!n) return;
      N.name = n; keep('cdName', n);
      if (N.connected) N.socket.emit('cd:hello', { pid: pid, name: n }, function () {});
    },
    mySlot: function (room) {
      room = room || N.room;
      if (!room) return -1;
      for (var i = 0; i < room.slots.length; i++) { var s = room.slots[i]; if (s && s.kind === 'human' && s.pid === pid) return i; }
      return -1;
    }
  };
  if (typeof window.io !== 'function') { console.warn('Clinical Dungeon: socket.io is missing; online play is off.'); return; }
  var socket = N.socket = window.io(window.CD_SERVER, { transports: ['websocket', 'polling'], reconnection: true });
  socket.on('connect', function () {
    socket.emit('cd:hello', { pid: pid, name: N.name }, function (r) {
      N.connected = true;
      if (r && r.room !== undefined) { N.room = r.room; fire('room', N.room); }
      fire('connect');
    });
  });
  socket.on('disconnect', function () { N.connected = false; fire('disconnect'); });
  socket.on('cd:room', function (room) { N.room = room; fire('room', room); });
  ['cd:act', 'cd:matched', 'cd:notice', 'cd:kicked'].forEach(function (ev) { socket.on(ev, function (d) { fire(ev, d); }); });
})();
