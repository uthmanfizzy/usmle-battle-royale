const { randomInt, randomBytes } = require('node:crypto');

const modes = new Set(['mixed','identify','predict','cell','node','jvp','flow']);
const capacity = 20;
const group = 'haven:browsing';

// Ephemeral rooms. The browser has the teaching content. The server owns
// question order, choice permutations, deadlines, locks and scoring.
module.exports = function havenRooms(io, enabled, duration = 30000) {
  const rooms = new Map();
  function list() {
    return [...rooms.values()].filter(r => r.open && r.phase === 'waiting' && r.players.size < capacity)
      .map(r => ({ code:r.code, mode:r.mode, host:r.players.get(r.host).name, count:r.players.size }));
  }
  function refresh() { io.to(group).emit('haven:list', list()); }
  function create(mode, open, host) {
    let code;
    do { code = randomBytes(3).toString('hex').toUpperCase(); } while (rooms.has(code));
    const room = { code, mode, open, host, players:new Map(), phase:'waiting', index:0 };
    rooms.set(code,room);
    return room;
  }
  function roster(r) {
    return [...r.players.values()].map(p => ({
      id:p.id, name:p.name, bot:p.bot, score:p.score, ready:p.ready,
      locked:p.picks.length > r.index,
    })).sort((a,b) => b.score-a.score);
  }
  function send(r) {
    const { code,mode,phase,index,host,open } = r;
    const players = roster(r);
    for (const p of r.players.values()) {
      if (p.bot) continue;
      p.socket.emit('haven:state', {
        code, mode, phase, index, host, open, players, me:p.id,
        remaining:Math.max(0,(r.end || 0)-Date.now()),
        picks:p.picks, seed:r.seed, orders:r.orders,
      });
    }
    if (phase === 'waiting') refresh();
  }
  function stop(r) {
    clearTimeout(r.clock);
    for (const p of r.players.values()) clearTimeout(p.timer);
  }
  function everyone(r, check) { return [...r.players.values()].every(check); }
  function next(r) {
    if (r.index === r.orders.length) {
      r.phase = 'done';
      return send(r);
    }
    r.phase = 'question';
    r.end = Date.now()+duration;
    for (const p of r.players.values()) {
      p.ready = p.bot;
      if (p.bot) p.timer = setTimeout(() => {
        const correct = r.orders[r.index].indexOf(0);
        p.picks.push(randomInt(100)<65 ? correct : (correct+randomInt(1,4))%4);
        sync(r);
      }, Math.floor(duration*(.12+Math.random()*.33)));
    }
    r.clock = setTimeout(() => reveal(r),duration);
    send(r);
  }
  function reveal(r) {
    stop(r);
    r.phase = 'feedback';
    for (const p of r.players.values()) {
      if (p.picks.length <= r.index) p.picks.push(null);
      if (p.picks[r.index] === r.orders[r.index].indexOf(0)) p.score++;
    }
    send(r);
  }
  function sync(r) {
    if (r.phase === 'question' && everyone(r,p => p.picks.length > r.index)) return reveal(r);
    if (r.phase === 'feedback' && everyone(r,p => p.ready)) {
      r.index++;
      return next(r);
    }
    send(r);
  }
  io.on('connection', socket => {
    let room;
    const id = socket.id;
    const fail = message => socket.emit('haven:error',message);
    function leave() {
      const r = room;
      if (!r) return;
      room = null;
      r.players.delete(id);
      const human = [...r.players.values()].find(p => !p.bot);
      if (!human) {
        stop(r);
        rooms.delete(r.code);
        refresh();
        return;
      }
      if (r.phase === 'done') return;
      if (r.host === id) r.host = human.id;
      sync(r);
    }
    socket.on('haven:browse', watching => {
      if (!watching) return socket.leave(group);
      socket.join(group);
      socket.emit('haven:list',list());
    });
    socket.on('haven:leave',leave);
    socket.on('disconnect',leave);
    socket.on('haven:enter', data => {
      if (!enabled()) return fail('Minigame Haven is closed.');
      if (room) return send(room);
      if (!data || !modes.has(data.mode)) return fail('Choose a game first.');
      if (data.action === 'join') {
        room = rooms.get(typeof data.code === 'string' ? data.code.trim().toUpperCase() : '');
        if (!room || room.phase !== 'waiting' || room.players.size >= capacity) {
          room = null;
          return fail('That room is full, has started or no longer exists. Check the code.');
        }
      } else if (data.action === 'quick') {
        const available = list();
        const matches = available.filter(r => r.mode === data.mode);
        const pool = matches.length ? matches : available;
        room = pool.length ? rooms.get(pool[randomInt(pool.length)].code) : create(data.mode,true,id);
      } else if (data.action === 'create') {
        room = create(data.mode, data.open === true, id);
      } else return fail('Choose how to join.');
      const name = typeof data.name === 'string' && data.name.trim().slice(0,22);
      room.players.set(id,{ id, socket, name:name || 'Guest '+(room.players.size+1), score:0, picks:[], ready:false });
      send(room);
    });
    socket.on('haven:host', action => {
      const r = room;
      if (!r || r.host !== id) return;
      if (r.phase === 'feedback' && action === 'advance') {
        r.index++;
        return next(r);
      }
      if (r.phase !== 'waiting') return;
      if (action === 'start') {
        if (!enabled()) return fail('Minigame Haven is closed.');
        r.seed = randomInt(1, 0xffffffff);
        r.orders = Array.from({length:r.mode==='mixed'?10:5}, () => {
          const order = [0,1,2,3];
          for (let i=3;i>0;i--) {
            const j = randomInt(i+1);
            [order[i],order[j]] = [order[j],order[i]];
          }
          return order;
        });
        next(r);
        refresh();
        return;
      }
      if (action === 'visibility') r.open = !r.open;
      if (action === 'bot' && r.players.size < capacity) {
        const id = 'bot-'+randomBytes(4).toString('hex');
        r.players.set(id,{id, name:'Bot '+(1+[...r.players.values()].filter(p=>p.bot).length), bot:true, score:0, picks:[]});
      }
      if (action === 'remove') {
        const bot = [...r.players.values()].reverse().find(p=>p.bot);
        if (bot) r.players.delete(bot.id);
      }
      send(r);
    });
    socket.on('haven:pick', data => {
      const r = room;
      if (!r || r.phase!=='question' || data?.index!==r.index || ![0,1,2,3].includes(data.pick)) return;
      if (Date.now() >= r.end) return reveal(r);
      const player = r.players.get(id);
      if (player.picks.length !== r.index) return;
      player.picks.push(data.pick);
      sync(r);
    });
    socket.on('haven:ready', index => {
      if (room?.phase!=='feedback' || room.index!==index) return;
      room.players.get(id).ready=true;
      sync(room);
    });
  });
};
