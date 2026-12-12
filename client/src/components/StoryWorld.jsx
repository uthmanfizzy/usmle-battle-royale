import { useEffect, useRef, useState } from 'react';
import { useAdminAccess } from './useAdminAccess';
import './StoryWorld.css';

// Story Mode: Autumn Crossing, a walkable pixel-art scene. Admins only while
// it is being built (the Choose Your Path card is locked for everyone else).
//
// The scene is one animated picture (1448 x 1086). Everything below is in
// that picture's own pixels; the stage is scaled to fit the screen. Daxen
// from the Clinical Dungeon is the walker: his sprite sheet already carries an
// idle and an 8-frame walk, facing right (mirrored to walk left).

const WORLD_W = 1448;
const WORLD_H = 1086;
const SCENE = '/story/autumn-crossing.webp'; // animated, 96 frames, 14 MB
const SCENE_STILL = '/story/autumn-crossing-still.webp'; // its first frame, under 1 MB
const ANIM_KEY = 'mv_story_scene_anim'; // 'on' | 'off' | unset (automatic)
const SLOW_FPS = 20;
const SHEET = '/clinical-dungeon/arena/assets/7bc7b277559f57d5e77b0326f2f5dae9.webp';

// [x, y, w, h, anchorX, anchorY] — the anchor is between his feet.
// Copied from SP4 in public/clinical-dungeon/arena/index.html.
const FRAMES = {
  idle: [[0, 0, 129, 234, 90, 232], [131, 0, 129, 234, 92, 232], [262, 0, 131, 234, 91, 232], [395, 0, 134, 234, 94, 232]],
  walk: [[531, 0, 208, 234, 141, 232], [741, 0, 154, 234, 127, 232], [897, 0, 157, 234, 129, 232], [1056, 0, 151, 234, 123, 232],
    [1209, 0, 181, 234, 123, 232], [1392, 0, 156, 234, 129, 232], [1550, 0, 183, 234, 129, 232], [1735, 0, 154, 234, 126, 232]],
};
const FPS = { idle: 5, walk: 12 };
const SPEED = 190; // world pixels per second

// Where feet may go: the dirt paths, the plaza and the rope bridge. Traced by
// eye over the picture; open the page with ?debug=1 to see them drawn.
const WALKABLE = [
  // north path, from the top of the picture down to the plaza
  [[770, 40], [840, 40], [835, 95], [790, 150], [770, 215], [760, 280], [700, 300], [690, 230], [725, 150], [765, 95]],
  // central plaza around the signpost
  [[610, 300], [770, 290], [800, 380], [940, 420], [1010, 450], [1010, 540], [930, 590], [840, 620], [720, 610], [600, 570],
    [520, 540], [500, 470], [540, 400]],
  // east branch, up to the infirmary steps
  [[930, 420], [1060, 395], [1160, 400], [1230, 430], [1200, 470], [1080, 480], [1000, 490]],
  // south path, down to the bottom edge
  [[700, 590], [840, 610], [890, 700], [950, 800], [1000, 900], [1020, 1000], [1000, 1086], [860, 1086], [850, 990], [800, 890],
    [740, 780], [680, 670]],
  // south-east, past the medic's tent
  [[880, 590], [990, 600], [1080, 680], [1240, 770], [1230, 830], [1070, 760], [950, 700], [870, 650]],
  // the rope bridge, from the plaza to the far bank
  [[470, 500], [610, 580], [190, 875], [120, 825]],
  // the far bank, off the left edge
  [[0, 815], [160, 805], [175, 885], [0, 905]],
];
// Things that stand on the path.
const BLOCKERS = [{ x: 880, y: 552, r: 26 }]; // the signpost

// Places with a name, shown when you walk up to them.
const PLACES = [
  { name: 'The Crossroads', x: 820, y: 520, r: 120 },
  { name: 'Infirmary', x: 1160, y: 420, r: 110 },
  { name: "Medic's Tent", x: 1130, y: 730, r: 120 },
  { name: 'Wayside Shrine', x: 700, y: 680, r: 90 },
  { name: 'Rope Bridge', x: 330, y: 700, r: 150 },
  { name: 'Woodland Path', x: 790, y: 120, r: 110 },
  { name: 'Far Bank', x: 70, y: 860, r: 90 },
];

const START = { x: 760, y: 500 };
// Everyone arriving at the same pixel made two identical Daxens sit on top of
// each other, and you could not tell which one was you. Arrive a little apart.
function spawnPoint() {
  for (let i = 0; i < 40; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 30 + Math.random() * 90;
    const x = START.x + Math.cos(a) * r;
    const y = START.y + Math.sin(a) * r * 0.6;
    if (walkable(x, y)) return { x, y };
  }
  return { ...START };
}

function inPoly(x, y, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
function walkable(x, y) {
  if (x < 0 || y < 0 || x > WORLD_W || y > WORLD_H) return false;
  if (BLOCKERS.some(b => (x - b.x) ** 2 + (y - b.y) ** 2 < b.r * b.r)) return false;
  return WALKABLE.some(p => inPoly(x, y, p));
}
// Further down the picture is nearer the viewer, so he grows a little.
const scaleAt = (y) => 0.55 + 0.2 * (y / WORLD_H);

// Directions by key. `code` is the physical key; `key` is the fallback for
// keyboards and browsers that report no code.
const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
const BY_CODE = {
  ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down',
  ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right',
};
const BY_KEY = {
  arrowup: 'up', w: 'up', arrowdown: 'down', s: 'down',
  arrowleft: 'left', a: 'left', arrowright: 'right', d: 'right',
};
const dirOf = (e) => BY_CODE[e.code] || BY_KEY[String(e.key || '').toLowerCase()] || null;

const SEND_MS = 100; // how often this player's position goes to the others

// Draws one walker (sprite + shadow + optional name) from a state object
// { x, y, face, anim, t }.
function paint(els, s) {
  const k = s.anim === 'walk' ? FRAMES.walk : FRAMES.idle;
  // Never index with a negative number: k[-1] is undefined and the destructure
  // below would throw, which used to kill the whole animation loop.
  const i = Math.floor(Math.max(0, s.t) * FPS[s.anim]) % k.length;
  const [fx, fy, w, h, ax, ay] = k[i] || k[0];
  const sc = scaleAt(s.y);
  const el = els.hero;
  el.style.width = `${w}px`;
  el.style.height = `${h}px`;
  el.style.backgroundPosition = `-${fx}px -${fy}px`;
  el.style.transformOrigin = `${ax}px ${ay}px`;
  el.style.transform = `translate(${s.x - ax}px, ${s.y - ay}px) scale(${sc * s.face}, ${sc})`;
  el.style.zIndex = String(10 + Math.round(s.y));
  els.shadow.style.transform = `translate(${s.x}px, ${s.y}px) translate(-50%, -50%) scale(${sc / 0.36})`;
  if (els.name) {
    els.name.style.transform = `translate(${s.x}px, ${s.y - 232 * sc - 10}px) translate(-50%, -100%)`;
    els.name.style.zIndex = String(2000 + Math.round(s.y));
  }
}

function World() {
  const debug = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('debug');
  const viewRef = useRef(null);
  const stageRef = useRef(null);
  const heroRef = useRef(null);
  const shadowRef = useRef(null);
  const youRef = useRef(null);
  const st = useRef({ ...spawnPoint(), face: 1, dirs: new Set(), tapped: new Set(), target: null, anim: 'idle', t: 0, fit: 1 });
  const others = useRef(new Map()); // socket id -> { x, y, tx, ty, face, moving, anim, t, els }
  const [place, setPlace] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [hint, setHint] = useState(true);
  const [count, setCount] = useState(0); // other admins here
  const [online, setOnline] = useState('connecting'); // connecting | on | off
  // The animated scene is heavy to draw. It sits over the still one and is
  // dropped automatically if the device cannot keep up; the toggle overrides.
  const [animPref, setAnimPref] = useState(() => { try { return localStorage.getItem(ANIM_KEY); } catch { return null; } });
  const [autoOff, setAutoOff] = useState(false);
  const [animReady, setAnimReady] = useState(false);
  const animOn = animPref === 'on' || (animPref !== 'off' && !autoOff);
  const watchFps = useRef(false);
  watchFps.current = animOn && animReady && animPref !== 'on';

  // Fit the whole picture on screen.
  useEffect(() => {
    function fit() {
      const v = viewRef.current;
      if (!v) return;
      const s = Math.min(v.clientWidth / WORLD_W, v.clientHeight / WORLD_H);
      st.current.fit = s;
      stageRef.current.style.transform = `translate(-50%, -50%) scale(${s})`;
    }
    fit();
    viewRef.current?.focus();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  // Other admins in the world, over the site's socket (server/storyWorld.js).
  useEffect(() => {
    const s = st.current;
    const stage = stageRef.current;
    const map = others.current;
    let alive = true;
    let socket = null;
    let weConnected = false;

    function add(p) {
      if (map.has(p.id)) return;
      const make = (cls) => { const e = document.createElement('span'); e.className = cls; stage.appendChild(e); return e; };
      const els = { shadow: make('sw-shadow'), hero: make('sw-hero sw-hero--other'), name: make('sw-name') };
      els.hero.style.backgroundImage = `url(${SHEET})`;
      els.name.textContent = p.name;
      const o = { x: p.x, y: p.y, tx: p.x, ty: p.y, face: p.face, moving: p.moving, heard: performance.now(), anim: 'idle', t: 0, els };
      map.set(p.id, o);
      paint(els, o);
      setCount(map.size);
    }
    function remove(id) {
      const o = map.get(id);
      if (!o) return;
      Object.values(o.els).forEach(e => e.remove());
      map.delete(id);
      setCount(map.size);
    }

    const onState = (list) => { (list || []).forEach(add); setOnline('on'); };
    const onJoined = (p) => add(p);
    const onMoved = (p) => {
      const o = map.get(p.id);
      if (!o) { add(p); return; }
      o.tx = p.x; o.ty = p.y; o.face = p.face; o.moving = p.moving; o.heard = performance.now();
    };
    const onLeft = ({ id }) => remove(id);
    const onDenied = () => setOnline('off');
    const join = () => {
      let adminPassword;
      try { adminPassword = localStorage.getItem('usmle_admin_session') || undefined; } catch { /* storage blocked */ }
      socket.emit('story_join', { adminPassword, x: s.x, y: s.y, face: s.face });
    };
    // A reconnect gets a fresh socket id: start the others over.
    const onConnect = () => { [...map.keys()].forEach(remove); join(); };
    const onDisconnect = () => setOnline('connecting');

    import('../socket').then(({ default: sock }) => {
      if (!alive) return;
      socket = sock;
      s.socket = sock;
      sock.on('story_state', onState);
      sock.on('story_joined', onJoined);
      sock.on('story_moved', onMoved);
      sock.on('story_left', onLeft);
      sock.on('story_denied', onDenied);
      sock.on('connect', onConnect);
      sock.on('disconnect', onDisconnect);
      if (sock.connected) join();
      else { weConnected = true; sock.connect(); }
    }).catch(() => setOnline('off'));

    return () => {
      alive = false;
      [...map.keys()].forEach(remove);
      if (!socket) return;
      socket.emit('story_leave');
      socket.off('story_state', onState);
      socket.off('story_joined', onJoined);
      socket.off('story_moved', onMoved);
      socket.off('story_left', onLeft);
      socket.off('story_denied', onDenied);
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      if (weConnected) socket.disconnect();
      s.socket = null;
    };
  }, []);

  useEffect(() => {
    const s = st.current;
    if (debug) window.__storyWorld = s; // ?debug=1: inspect position from the console
    const typing = (e) => /^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName || '') || e.target?.isContentEditable;
    const down = (e) => {
      const d = dirOf(e);
      if (!d || e.ctrlKey || e.metaKey || e.altKey || typing(e)) return;
      e.preventDefault();
      s.dirs.add(d);
      s.tapped.add(d); // counts for one frame even if released before it
      s.target = null;
      setHint(false);
    };
    const up = (e) => { const d = dirOf(e); if (d) s.dirs.delete(d); };
    const blur = () => s.dirs.clear();
    // Capture phase, so nothing further down can swallow the keys first.
    window.addEventListener('keydown', down, true);
    window.addEventListener('keyup', up, true);
    window.addEventListener('blur', blur);

    let raf = 0;
    let last = performance.now();
    let lastPlace = null;
    let lastSent = 0;
    let sentMoving = false;
    let fpsFrames = 0;
    let fpsSince = 0;
    const mine = { hero: heroRef.current, shadow: shadowRef.current, name: youRef.current };
    function tick(now) {
      // Book the next frame first: whatever goes wrong below, the loop (and so
      // your own movement) keeps running.
      raf = requestAnimationFrame(tick);
      try { step(now); } catch (err) {
        if (!s.lastError) console.warn('[story] frame error —', err);
        s.lastError = String(err?.message || err);
      }
    }
    function step(now) {
      // A slow frame still moves him the right distance; only a long stall
      // (a backgrounded tab) is cut short. The first frame's timestamp can be a
      // hair EARLIER than the time taken at mount, so never let dt go negative.
      const dt = Math.max(0, Math.min(0.25, (now - last) / 1000));
      last = Math.max(last, now);
      // Too slow with the animated scene? Fall back to the still one.
      if (watchFps.current) {
        if (!fpsSince) fpsSince = now;
        fpsFrames += 1;
        if (now - fpsSince > 4000) {
          const fps = (fpsFrames * 1000) / (now - fpsSince);
          fpsFrames = 0;
          fpsSince = now;
          if (fps < SLOW_FPS && !document.hidden) setAutoOff(true);
        }
      } else { fpsFrames = 0; fpsSince = 0; }
      let dx = 0;
      let dy = 0;
      // Held keys, plus any pressed and let go since the last frame (a quick tap
      // on a slow frame would otherwise never be seen).
      new Set([...s.dirs, ...s.tapped]).forEach((d) => { dx += DIRS[d][0]; dy += DIRS[d][1]; });
      s.tapped.clear();
      if (!dx && !dy && s.target) {
        dx = s.target.x - s.x;
        dy = s.target.y - s.y;
        if (Math.hypot(dx, dy) < 4) { s.target = null; dx = 0; dy = 0; }
      }
      const len = Math.hypot(dx, dy);
      let moved = false;
      if (len > 0) {
        const want = SPEED * dt * (0.6 + scaleAt(s.y));
        const step = Math.min(want, s.target && !s.dirs.size ? len : want) / len;
        const nx = s.x + dx * step;
        const ny = s.y + dy * step;
        // Slide along edges: try the full step, then each axis on its own.
        if (walkable(nx, ny)) { s.x = nx; s.y = ny; moved = true; }
        else if (dx && walkable(nx, s.y)) { s.x = nx; moved = true; }
        else if (dy && walkable(s.x, ny)) { s.y = ny; moved = true; }
        else s.target = null;
        if (dx > 0.01) s.face = 1;
        else if (dx < -0.01) s.face = -1;
      }
      const anim = moved ? 'walk' : 'idle';
      if (anim !== s.anim) { s.anim = anim; s.t = 0; }
      s.t += dt;
      paint(mine, s);

      // Tell the others: while walking, a few times a second; once on stopping.
      // Also every 2 s while standing still, so anything lost on the way heals.
      if (s.socket?.connected && ((moved && now - lastSent > SEND_MS) || (!moved && sentMoving) || now - lastSent > 2000)) {
        s.socket.emit('story_move', { x: Math.round(s.x), y: Math.round(s.y), face: s.face, moving: moved });
        lastSent = now;
        sentMoving = moved;
      }

      // The others glide to where they last said they were.
      const k = 1 - Math.exp(-dt * 10);
      others.current.forEach((o) => {
        o.x += (o.tx - o.x) * k;
        o.y += (o.ty - o.y) * k;
        // Walking only while updates keep coming: if they stop (a lost "stopped"
        // message, a frozen tab), the figure stands still rather than walking on the spot.
        const fresh = now - (o.heard || 0) < 600;
        const walking = (o.moving && fresh) || Math.hypot(o.tx - o.x, o.ty - o.y) > 2;
        const a = walking ? 'walk' : 'idle';
        if (a !== o.anim) { o.anim = a; o.t = 0; }
        o.t += dt;
        paint(o.els, o);
      });

      const p = PLACES.find(q => (s.x - q.x) ** 2 + (s.y - q.y) ** 2 < q.r * q.r) || null;
      if (p !== lastPlace) { lastPlace = p; setPlace(p ? p.name : null); }
    }
    paint(mine, s);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', down, true);
      window.removeEventListener('keyup', up, true);
      window.removeEventListener('blur', blur);
    };
  }, [debug]);

  // Click or tap somewhere: he walks there (and stops at the edge of the path).
  function onPointer(e) {
    const r = stageRef.current.getBoundingClientRect();
    const f = st.current.fit;
    const x = (e.clientX - r.left) / f;
    const y = (e.clientY - r.top) / f;
    if (debug) console.log(`[${Math.round(x)}, ${Math.round(y)}]`);
    st.current.target = { x, y };
    viewRef.current?.focus();
    setHint(false);
  }

  return (
    <div className="sw-view" ref={viewRef} tabIndex={-1} onPointerDown={onPointer}>
      <div className="sw-stage" ref={stageRef} style={{ width: WORLD_W, height: WORLD_H }}>
        <img className="sw-scene" src={SCENE_STILL} width={WORLD_W} height={WORLD_H} alt="Autumn Crossing: a woodland crossroads with a rope bridge over a waterfall, a shrine, an infirmary and a medic's tent." onLoad={() => setLoaded(true)} draggable={false} />
        {animOn && (
          <img className={`sw-scene sw-scene--anim${animReady ? ' is-ready' : ''}`} src={SCENE} width={WORLD_W} height={WORLD_H} alt="" aria-hidden="true" onLoad={() => setAnimReady(true)} draggable={false} />
        )}
        <span className="sw-shadow" ref={shadowRef} aria-hidden="true" />
        <span className="sw-hero" ref={heroRef} style={{ backgroundImage: `url(${SHEET})` }} role="img" aria-label="Daxen (you)" />
        <span className="sw-name sw-name--you" ref={youRef} aria-hidden="true">You</span>
        {debug && (
          <svg className="sw-debug" viewBox={`0 0 ${WORLD_W} ${WORLD_H}`} aria-hidden="true">
            {WALKABLE.map((p, i) => <polygon key={i} points={p.map(q => q.join(',')).join(' ')} />)}
            {BLOCKERS.map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={b.r} className="sw-debug-block" />)}
          </svg>
        )}
      </div>
      {!loaded && <div className="sw-loading">Entering Autumn Crossing…</div>}
      <div className={`sw-place${place ? ' is-on' : ''}`} aria-live="polite">{place}</div>
      <div className={`sw-online sw-online--${online}`} aria-live="polite">
        {online === 'on' && (count ? `${count} other admin${count === 1 ? '' : 's'} here` : 'Only you here')}
        {online === 'connecting' && 'Connecting…'}
        {online === 'off' && 'Offline: others cannot see you'}
      </div>
      <button
        type="button"
        className="sw-anim-toggle"
        onPointerDown={e => e.stopPropagation()}
        onClick={() => {
          const next = animOn ? 'off' : 'on';
          try { localStorage.setItem(ANIM_KEY, next); } catch { /* not remembered */ }
          setAnimPref(next);
          if (next === 'on') setAutoOff(false);
        }}
        title={autoOff && animPref !== 'on' ? 'Turned off because this device was running slowly' : undefined}
      >
        Scenery: {animOn ? 'Animated' : 'Still'}{autoOff && animPref !== 'on' ? ' (auto)' : ''}
      </button>
      {hint && loaded && <div className="sw-hint">Walk with WASD or the arrow keys, or tap where to go</div>}
    </div>
  );
}

export default function StoryWorld() {
  const isAdmin = useAdminAccess();
  const back = (
    <button type="button" className="sw-back" onPointerDown={e => e.stopPropagation()} onClick={() => { window.location.href = '/?play=1'; }}>
      ← Choose Your Path
    </button>
  );
  if (isAdmin === 'checking') return <div className="sw-page"><div className="sw-loading">Checking access…</div></div>;
  if (!isAdmin) {
    return (
      <div className="sw-page">
        {back}
        <div className="sw-locked">
          <span aria-hidden="true">🔒</span>
          <h1>Story Mode</h1>
          <p>Story Mode is still being built and is open to admins only for now.</p>
        </div>
      </div>
    );
  }
  return (
    <div className="sw-page">
      {back}
      <World />
    </div>
  );
}
