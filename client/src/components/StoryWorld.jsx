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
const SCENE = '/story/autumn-crossing.webp';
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
const scaleAt = (y) => 0.36 + 0.14 * (y / WORLD_H);

const KEYS = {
  ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1],
  ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0],
};

function World() {
  const debug = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('debug');
  const viewRef = useRef(null);
  const stageRef = useRef(null);
  const heroRef = useRef(null);
  const shadowRef = useRef(null);
  const st = useRef({ ...START, face: 1, keys: new Set(), target: null, anim: 'idle', t: 0, fit: 1 });
  const [place, setPlace] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [hint, setHint] = useState(true);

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
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  useEffect(() => {
    const s = st.current;
    if (debug) window.__storyWorld = s; // ?debug=1: inspect position from the console
    const down = (e) => {
      if (!KEYS[e.code]) return;
      e.preventDefault();
      s.keys.add(e.code);
      s.target = null;
      setHint(false);
    };
    const up = (e) => s.keys.delete(e.code);
    const blur = () => s.keys.clear();
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    window.addEventListener('blur', blur);

    let raf = 0;
    let last = performance.now();
    let lastPlace = null;
    function draw() {
      const k = s.anim === 'walk' ? FRAMES.walk : FRAMES.idle;
      const [fx, fy, w, h, ax, ay] = k[Math.floor(s.t * FPS[s.anim]) % k.length];
      const sc = scaleAt(s.y);
      const el = heroRef.current;
      el.style.width = `${w}px`;
      el.style.height = `${h}px`;
      el.style.backgroundPosition = `-${fx}px -${fy}px`;
      el.style.transformOrigin = `${ax}px ${ay}px`;
      el.style.transform = `translate(${s.x - ax}px, ${s.y - ay}px) scale(${sc * s.face}, ${sc})`;
      shadowRef.current.style.transform = `translate(${s.x}px, ${s.y}px) translate(-50%, -50%) scale(${sc / 0.36})`;
    }
    function tick(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      let dx = 0;
      let dy = 0;
      s.keys.forEach((c) => { dx += KEYS[c][0]; dy += KEYS[c][1]; });
      if (!dx && !dy && s.target) {
        dx = s.target.x - s.x;
        dy = s.target.y - s.y;
        if (Math.hypot(dx, dy) < 4) { s.target = null; dx = 0; dy = 0; }
      }
      const len = Math.hypot(dx, dy);
      let moved = false;
      if (len > 0) {
        const step = (SPEED * dt * (0.8 + scaleAt(s.y))) / len;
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
      draw();
      const p = PLACES.find(q => (s.x - q.x) ** 2 + (s.y - q.y) ** 2 < q.r * q.r) || null;
      if (p !== lastPlace) { lastPlace = p; setPlace(p ? p.name : null); }
      raf = requestAnimationFrame(tick);
    }
    draw();
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      window.removeEventListener('blur', blur);
    };
  }, []);

  // Click or tap somewhere: he walks there (and stops at the edge of the path).
  function onPointer(e) {
    const r = stageRef.current.getBoundingClientRect();
    const f = st.current.fit;
    const x = (e.clientX - r.left) / f;
    const y = (e.clientY - r.top) / f;
    if (debug) console.log(`[${Math.round(x)}, ${Math.round(y)}]`);
    st.current.target = { x, y };
    setHint(false);
  }

  return (
    <div className="sw-view" ref={viewRef} onPointerDown={onPointer}>
      <div className="sw-stage" ref={stageRef} style={{ width: WORLD_W, height: WORLD_H }}>
        <img className="sw-scene" src={SCENE} width={WORLD_W} height={WORLD_H} alt="Autumn Crossing: a woodland crossroads with a rope bridge over a waterfall, a shrine, an infirmary and a medic's tent." onLoad={() => setLoaded(true)} draggable={false} />
        <span className="sw-shadow" ref={shadowRef} aria-hidden="true" />
        <span className="sw-hero" ref={heroRef} style={{ backgroundImage: `url(${SHEET})` }} role="img" aria-label="Daxen" />
        {debug && (
          <svg className="sw-debug" viewBox={`0 0 ${WORLD_W} ${WORLD_H}`} aria-hidden="true">
            {WALKABLE.map((p, i) => <polygon key={i} points={p.map(q => q.join(',')).join(' ')} />)}
            {BLOCKERS.map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={b.r} className="sw-debug-block" />)}
          </svg>
        )}
      </div>
      {!loaded && <div className="sw-loading">Entering Autumn Crossing…</div>}
      <div className={`sw-place${place ? ' is-on' : ''}`} aria-live="polite">{place}</div>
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
