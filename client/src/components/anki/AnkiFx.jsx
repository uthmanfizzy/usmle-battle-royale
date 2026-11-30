import { useEffect, useRef } from 'react';

/**
 * Visual effects for the Anki page. Every one is built to stay off the main
 * thread's critical path: animations run on transform/opacity (compositor
 * only), canvases pause when the tab is hidden, and motion = 'off' renders
 * nothing that moves.
 */

// ── 1–5 + 22: ambient background (with parallax) ───────────────────────────
export function AmbientBackground({ kind, motion }) {
  const ref = useRef(null);

  // 22 — parallax: layers drift against the pointer at different depths.
  useEffect(() => {
    if (motion !== 'full') return undefined;
    // Written on the page root, so foreground pieces (the hero orb) can use
    // the same parallax as the background layers.
    const el = ref.current?.parentElement;
    if (!el) return undefined;
    let raf = 0, tx = 0, ty = 0, x = 0, y = 0;
    const onMove = (e) => {
      tx = (e.clientX / window.innerWidth - 0.5);
      ty = (e.clientY / window.innerHeight - 0.5);
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const tick = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      el.style.setProperty('--px', x.toFixed(4));
      el.style.setProperty('--py', y.toFixed(4));
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(tick) : 0;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => { window.removeEventListener('pointermove', onMove); cancelAnimationFrame(raf); };
  }, [motion]);

  return (
    <div ref={ref} className={`ak-bg ak-bg--${kind}${motion === 'off' ? ' is-still' : ''}`} aria-hidden="true">
      <div className="ak-bg-base" />
      {kind === 'aurora' && (
        <div className="ak-bg-layer ak-depth-1">
          <span className="ak-aurora ak-aurora--a" />
          <span className="ak-aurora ak-aurora--b" />
          <span className="ak-aurora ak-aurora--c" />
        </div>
      )}
      {kind === 'blobs' && (
        <div className="ak-bg-layer ak-depth-2">
          <span className="ak-blob ak-blob--a" />
          <span className="ak-blob ak-blob--b" />
          <span className="ak-blob ak-blob--c" />
        </div>
      )}
      {kind === 'gradient' && <div className="ak-bg-layer ak-depth-1"><span className="ak-living" /></div>}
      {kind === 'grid' && (
        <div className="ak-bg-layer ak-depth-1">
          <span className="ak-grid" />
          {[0, 1, 2, 3, 4].map(i => <span key={i} className={`ak-pulse ak-pulse--${i}`} />)}
        </div>
      )}
      {kind === 'particles' && <Particles motion={motion} />}
      <div className="ak-bg-vignette" />
    </div>
  );
}

function Particles({ motion }) {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let w = 0, h = 0, raf = 0;
    const accent = () => getComputedStyle(canvas).getPropertyValue('--ak-accent-rgb').trim() || '139, 108, 255';
    let rgb = accent();
    const count = Math.round(Math.min(70, (window.innerWidth * window.innerHeight) / 22000));
    const dots = Array.from({ length: count }, () => ({
      x: Math.random(), y: Math.random(), r: 0.6 + Math.random() * 1.8,
      vx: (Math.random() - 0.5) * 0.00012, vy: -0.00005 - Math.random() * 0.00016,
      a: 0.25 + Math.random() * 0.55, tw: Math.random() * Math.PI * 2, depth: 0.3 + Math.random() * 0.7,
    }));
    const resize = () => {
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      rgb = accent();
    };
    resize();
    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      for (const d of dots) {
        if (motion === 'full') {
          d.x += d.vx; d.y += d.vy;
          if (d.y < -0.02) { d.y = 1.02; d.x = Math.random(); }
          if (d.x < -0.02) d.x = 1.02; else if (d.x > 1.02) d.x = -0.02;
        }
        const tw = 0.6 + 0.4 * Math.sin(t / 900 + d.tw);
        const px = d.x * w, py = d.y * h;
        const g = ctx.createRadialGradient(px, py, 0, px, py, d.r * 5);
        g.addColorStop(0, `rgba(${rgb}, ${d.a * tw})`);
        g.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, d.r * 5, 0, Math.PI * 2);
        ctx.fill();
      }
      if (motion === 'full' && !document.hidden) raf = requestAnimationFrame(draw);
      else raf = 0;
    };
    raf = requestAnimationFrame(draw);
    const onVis = () => { if (!document.hidden && !raf && motion === 'full') raf = requestAnimationFrame(draw); };
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVis);
    // The theme can change under us; re-read the accent.
    const mo = new MutationObserver(() => { rgb = accent(); if (!raf) raf = requestAnimationFrame(draw); });
    const themed = canvas.closest('[data-theme]');
    if (themed) mo.observe(themed, { attributes: true, attributeFilter: ['data-theme'] });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
      mo.disconnect();
    };
  }, [motion]);
  return <canvas ref={ref} className="ak-bg-layer ak-depth-2 ak-particles" />;
}

// ── 31: cursor trail ────────────────────────────────────────────────────────
export function CursorTrail() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let raf = 0;
    const pts = [];
    const resize = () => {
      canvas.width = window.innerWidth * dpr; canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const rgb = getComputedStyle(canvas).getPropertyValue('--ak-accent-rgb').trim() || '139, 108, 255';
    const onMove = (e) => {
      pts.push({ x: e.clientX, y: e.clientY, life: 1 });
      if (pts.length > 40) pts.shift();
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const draw = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (const p of pts) {
        p.life -= 0.045;
        if (p.life <= 0) continue;
        ctx.fillStyle = `rgba(${rgb}, ${p.life * 0.5})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1 + p.life * 3, 0, Math.PI * 2);
        ctx.fill();
      }
      while (pts.length && pts[0].life <= 0) pts.shift();
      raf = pts.length ? requestAnimationFrame(draw) : 0;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('resize', resize);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <canvas ref={ref} className="ak-trail" aria-hidden="true" />;
}

// ── 25: confetti burst ──────────────────────────────────────────────────────
/** Returns a function that clears the burst early (e.g. when leaving the screen). */
export function confetti(origin = { x: 0.5, y: 0.4 }, { count = 140, colors } = {}) {
  if (typeof document === 'undefined') return () => {};
  const canvas = document.createElement('canvas');
  canvas.className = 'ak-confetti';
  document.body.appendChild(canvas);
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const W = window.innerWidth, H = window.innerHeight;
  canvas.width = W * dpr; canvas.height = H * dpr;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const palette = colors || ['#8b6cff', '#ff6cc7', '#2fe0b0', '#ffd166', '#3fb6ff', '#ffffff'];
  const parts = Array.from({ length: count }, () => {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.1;
    const speed = 7 + Math.random() * 9;
    return {
      x: origin.x * W, y: origin.y * H,
      vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
      w: 5 + Math.random() * 6, h: 3 + Math.random() * 5,
      rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.35,
      color: palette[Math.floor(Math.random() * palette.length)], life: 1,
    };
  });
  let raf;
  const step = () => {
    ctx.clearRect(0, 0, W, H);
    let alive = 0;
    for (const p of parts) {
      p.vy += 0.28; p.vx *= 0.985; p.vy *= 0.985;
      p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life -= 0.0075;
      if (p.life <= 0 || p.y > H + 20) continue;
      alive++;
      ctx.save();
      ctx.globalAlpha = Math.min(1, p.life * 1.5);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.rot * 2)));
      ctx.restore();
    }
    if (alive) raf = requestAnimationFrame(step);
    else canvas.remove();
  };
  raf = requestAnimationFrame(step);
  const stop = () => { cancelAnimationFrame(raf); canvas.remove(); };
  setTimeout(stop, 6000);
  return stop;
}

// ── 6 + 7 + 33: spotlight, tilt and sweep on a surface ─────────────────────
/**
 * Pointer handlers for a card: writes --mx/--my (spotlight position, 0–100%)
 * and --rx/--ry (tilt degrees) as custom properties, which the CSS turns into
 * the effects. No React state, so moving the pointer never re-renders.
 */
export function surfaceHandlers({ tilt = true, max = 7 } = {}) {
  return {
    onPointerMove: (e) => {
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
      el.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
      if (tilt) {
        el.style.setProperty('--ry', `${((x - 0.5) * max * 2).toFixed(2)}deg`);
        el.style.setProperty('--rx', `${((0.5 - y) * max * 2).toFixed(2)}deg`);
      }
    },
    onPointerLeave: (e) => {
      const el = e.currentTarget;
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    },
  };
}

// ── 8: magnetic pull ────────────────────────────────────────────────────────
export function magneticHandlers(strength = 0.28) {
  return {
    onPointerMove: (e) => {
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      el.style.setProperty('--mgx', `${(dx * strength).toFixed(1)}px`);
      el.style.setProperty('--mgy', `${(dy * strength).toFixed(1)}px`);
    },
    onPointerLeave: (e) => {
      e.currentTarget.style.setProperty('--mgx', '0px');
      e.currentTarget.style.setProperty('--mgy', '0px');
    },
  };
}

// ── 14: ripple from the press point ────────────────────────────────────────
export function ripple(e) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const span = document.createElement('span');
  span.className = 'ak-ripple';
  const size = Math.max(r.width, r.height) * 2;
  const x = (e.clientX || r.left + r.width / 2) - r.left;
  const y = (e.clientY || r.top + r.height / 2) - r.top;
  span.style.cssText = `width:${size}px;height:${size}px;left:${x - size / 2}px;top:${y - size / 2}px`;
  el.appendChild(span);
  setTimeout(() => span.remove(), 700);
}
