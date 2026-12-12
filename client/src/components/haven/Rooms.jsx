import { useEffect, useRef, useState } from 'react';
import socket from '../../socket';
import { getCachedUser, getGuestName } from '../../auth';
import { games } from './questions';
import { makeDeck } from './session';
import { Icon } from './ArcadeArt';
import './rooms.css';

const labels = {
  mixed:'Cardiology Marathon', identify:'PV Loops · Identify', predict:'PV Loops · Predict',
  ...Object.fromEntries(Object.entries(games).filter(([id])=>id!=='pv').map(([id,g])=>[id,g.title])),
};

export function useRooms() {
  const [room,setRoom] = useState(null);
  const [rooms,setRooms] = useState([]);
  const [error,setError] = useState('');
  const [busy,setBusy] = useState(false);
  const [online,setOnline] = useState(socket.connected);
  const [mode,setMode] = useState('mixed');
  const [code,setCode] = useState(() => new URLSearchParams(location.search).get('room')?.slice(0,6) || '');
  const pending = useRef(null);
  const current = useRef(null);
  function clear() {
    clearTimeout(pending.current);
    setBusy(false);
  }
  function reset() {
    clear();
    current.current = null;
    setRoom(null);
  }
  function leave() {
    if (socket.connected) socket.emit('haven:leave');
    reset();
    setError('');
  }
  useEffect(() => {
    function connected() {
      setOnline(true);
      socket.emit('haven:browse',true);
    }
    function lost() {
      setOnline(false);
      setRooms([]);
      if (current.current) setError('Connection lost. Rejoin with the code if the game is still waiting.');
      reset();
    }
    function fail(message) { clear(); setError(message); }
    function receive(data) {
      clear();
      setError('');
      const prev = current.current;
      if (data.orders) {
        const same = prev?.seed === data.seed;
        data.deck = same ? prev.deck : makeDeck(data.mode,null,data);
        data.deadline = same && prev.index===data.index ? prev.deadline : Date.now()+data.remaining;
        data.locked = data.picks.length > data.index;
        data.picks = data.picks.slice(0,data.phase==='question' ? data.index : data.deck.length)
          .map((choice,i) => choice===null ? null : data.deck[i].choices[choice]);
        data.timed = true;
      }
      current.current = data;
      setRoom(data);
    }
    socket.on('connect',connected);
    socket.on('disconnect',lost);
    socket.on('haven:list',setRooms);
    socket.on('haven:state',receive);
    socket.on('haven:error',fail);
    if (socket.connected) connected();
    else socket.connect();
    return () => {
      clearTimeout(pending.current);
      socket.off('connect',connected);
      socket.off('disconnect',lost);
      socket.off('haven:list',setRooms);
      socket.off('haven:state',receive);
      socket.off('haven:error',fail);
      if (socket.connected) {
        socket.emit('haven:leave');
        socket.emit('haven:browse',false);
      }
    };
  },[]);
  function enter(action, target=code) {
    if (!socket.connected) {
      socket.connect();
      return setError('Reconnecting. Try again in a moment or play solo below.');
    }
    setBusy(true);
    setError('');
    pending.current = setTimeout(() => {
      leave();
      setError('The room did not respond. Please try again.');
    },8000);
    socket.emit('haven:enter',{action, mode, code:target, name:getCachedUser()?.username || getGuestName()});
  }
  return {room,rooms,enter,online,code,setCode,mode,setMode,busy,error,leave};
}

export function MatchMenu({network}) {
  const {mode,setMode,rooms,enter,busy,error,code,setCode,online} = network;
  return <section className="mh-match mh-panel">
    <div className="mh-row"><h2>Play together</h2><small>{online ? rooms.length+' open' : 'Connecting…'}</small></div>
    <label>Game for a new lobby
      <select value={mode} onChange={e=>setMode(e.target.value)}>
        {Object.entries(labels).map(([key,label])=><option key={key} value={key}>{label}</option>)}
      </select>
    </label>
    <div className="mh-pair">
      <button className="mh-primary" disabled={busy} onClick={()=>enter('quick')}><Icon name="bolt" size={15}/>Quick join</button>
      <button className="mh-secondary" disabled={busy} onClick={()=>enter('create')}>Create a lobby</button>
    </div>
    <p>Quick join finds a public game or opens one for you. Create a private lobby to play with friends.</p>
    <form onSubmit={e=>{e.preventDefault();if(code.trim()) enter('join');}}>
      <input aria-label="Room code" value={code} maxLength={6} placeholder="Room code" autoComplete="off"
        onChange={e=>setCode(e.target.value.trim().toUpperCase())}/>
      <button className="mh-secondary" disabled={busy || code.length!==6}>Join</button>
    </form>
    {error && <p role="alert" className="mh-bad">{error}</p>}
    {!!rooms.length && <div className="mh-open">{rooms.map(r=>
      <button key={r.code} disabled={busy} onClick={()=>enter('join',r.code)}>
        <span>{r.host} · {labels[r.mode]}</span><b>{r.count}/20 →</b>
      </button>)}</div>}
  </section>;
}

export function Players({room}) {
  return <div className="mh-players">
    {room.players.map(p=><span key={p.id} className={p.id===room.me?'mh-self':''}>
      {p.name}{p.id===room.me?' (you)':''}{p.id===room.host?' · Host':''}
      {room.phase!=='waiting' && <b>{p.score} {(room.phase==='question'?p.locked:room.phase==='feedback'&&p.ready)?'✓':''}</b>}
    </span>)}
  </div>;
}

export function WaitingRoom({room,leave,error}) {
  const [copied,setCopied] = useState('');
  const host = action => socket.emit('haven:host',action);
  const bots = room.players.some(p=>p.bot);
  async function copy() {
    try {
      await navigator.clipboard.writeText(location.origin+location.pathname+'?room='+room.code);
      setCopied('Link copied');
    } catch {setCopied('Share the code above');}
  }
  return <section className="mh-results mh-panel mh-appear">
    <div className="mh-kicker">{room.open?'Public':'Private'} lobby · {room.players.length}/20</div>
    <h2>{labels[room.mode]}</h2>
    <p>{room.mode==='mixed'?10:5} questions · 30 seconds each · Most correct wins</p>
    <div className="mh-code">{room.code}</div>
    <button className="mh-secondary" onClick={copy}>{copied || 'Copy invite link'}</button>
    <Players room={room}/>
    {room.me===room.host ? <>
      <div className="mh-actions">
        <button onClick={()=>host('visibility')}>{room.open?'Make private':'Open to quick join'}</button>
        <button disabled={room.players.length>=20} onClick={()=>host('bot')}>+ Add bot</button>
        {bots && <button onClick={()=>host('remove')}>Remove bot</button>}
      </div>
      <button className="mh-primary" onClick={()=>host('start')}>{room.players.length===1?'Start solo':'Start game'}<Icon name="play" size={16}/></button>
    </> : <p>Waiting for the host to start the game.</p>}
    {error && <p className="mh-bad">{error}</p>}
    <div className="mh-actions"><button onClick={leave}>Leave lobby</button></div>
  </section>;
}
