import { useCallback, useEffect, useState } from 'react';

// ── Ratings ─────────────────────────────────────────────────────────────────
// The same six recall ratings every MedVale study mode uses (FARatings.jsx),
// here also the spaced-repetition grade. `had` splits them into the two
// groups the buttons are laid out in.
export const RATINGS = [
  { key: 'knowledge_gap',    label: 'Knowledge Gap',    short: 'Gap',      icon: '🧠', had: false, tone: 'gap' },
  { key: 'careless_miss',    label: 'Careless Miss',    short: 'Careless', icon: '😅', had: false, tone: 'careless' },
  { key: 'lucky_guess',      label: 'Lucky Guess',      short: 'Lucky',    icon: '🍀', had: false, tone: 'lucky' },
  { key: 'somewhat_know',    label: 'Somewhat Know',    short: 'Somewhat', icon: '🤔', had: true,  tone: 'somewhat' },
  { key: 'fully_understood', label: 'Fully Understood', short: 'Got it',   icon: '✅', had: true,  tone: 'full' },
  { key: 'long_term_memory', label: 'Long-term Memory', short: 'Locked in', icon: '🗄️', had: true, tone: 'ltm' },
];
export const RATING_BY_KEY = Object.fromEntries(RATINGS.map(r => [r.key, r]));

/**
 * The interval a rating would give, mirroring server/anki/schedule.js
 * (without its small random spread), for the "next review" hint on each
 * button.
 */
export function previewInterval(state, key) {
  const interval = Number(state?.interval_days) || 0;
  const ease = Number(state?.ease) || 2.5;
  switch (key) {
    case 'knowledge_gap': return 1 / 1440;
    case 'careless_miss': return 10 / 1440;
    case 'lucky_guess': return 1;
    case 'somewhat_know': return interval >= 1 ? Math.max(interval + 1, interval * 1.2) : 1;
    case 'fully_understood': return interval >= 1 ? Math.max(interval + 1, interval * ease) : 3;
    case 'long_term_memory': return interval >= 1 ? Math.max(interval + 2, interval * ease * 1.3) : 7;
    default: return 1;
  }
}
export function describeInterval(days) {
  if (days < 1 / 24) return `${Math.max(1, Math.round(days * 1440))}m`;
  if (days < 1) return `${Math.round(days * 24)}h`;
  if (days < 30) return `${Math.round(days)}d`;
  if (days < 365) return `${Math.round(days / 30)}mo`;
  return `${(days / 365).toFixed(1)}y`;
}

// ── Preferences ─────────────────────────────────────────────────────────────
const PREFS_KEY = 'mv_anki_prefs_v1';
const systemReduced = () => {
  try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch { return false; }
};

export const THEMES = [
  { id: 'nebula', label: 'Nebula', swatch: ['#8b6cff', '#ff6cc7'] },
  { id: 'aurora', label: 'Aurora', swatch: ['#2fe0b0', '#3f8cff'] },
  { id: 'ember',  label: 'Ember',  swatch: ['#ff8a3d', '#ff4d6d'] },
  { id: 'ocean',  label: 'Ocean',  swatch: ['#3fb6ff', '#5b6cff'] },
  { id: 'paper',  label: 'Paper',  swatch: ['#f4efe4', '#3a6df0'] },
];
export const BACKGROUNDS = [
  { id: 'aurora',    label: 'Aurora' },
  { id: 'particles', label: 'Particles' },
  { id: 'blobs',     label: 'Liquid blobs' },
  { id: 'gradient',  label: 'Living gradient' },
  { id: 'grid',      label: 'Moving grid' },
  { id: 'none',      label: 'Still' },
];
export const FONTS = [
  { id: 'sans',     label: 'Sans',     css: "'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif" },
  { id: 'serif',    label: 'Serif',    css: "'Source Serif 4', Georgia, 'Times New Roman', serif" },
  { id: 'readable', label: 'Readable', css: "'Lexend', 'Inter', system-ui, sans-serif" },
  { id: 'mono',     label: 'Mono',     css: "'JetBrains Mono', ui-monospace, 'SF Mono', Menlo, monospace" },
];

export const DEFAULT_PREFS = {
  theme: 'nebula',
  background: 'aurora',
  motion: 'full',          // full | reduced | off
  fontSize: 20,            // px, card text
  font: 'sans',
  lineHeight: 'relaxed',   // normal | relaxed
  cardWidth: 'focused',    // focused | wide
  sound: true,
  volume: 0.7,
  uiSounds: true,          // hover + click ticks
  ambientAudio: false,
  sessionSize: 30,
  order: 'deck',           // deck | random
  showIntervals: true,
  showTags: true,
  requeueMissed: true,
  spotlight: true,
  tilt: true,
  holo: true,
  cursorTrail: false,
  autoplayAudio: false,
};

function loadPrefs() {
  const base = { ...DEFAULT_PREFS, motion: systemReduced() ? 'reduced' : 'full' };
  try {
    const saved = JSON.parse(localStorage.getItem(PREFS_KEY) || 'null');
    return saved && typeof saved === 'object' ? { ...base, ...saved } : base;
  } catch { return base; }
}

export function usePrefs() {
  const [prefs, setPrefs] = useState(loadPrefs);
  useEffect(() => {
    try { localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); } catch { /* not remembered */ }
  }, [prefs]);
  const set = useCallback((patch) => setPrefs(p => ({ ...p, ...patch })), []);
  const reset = useCallback(() => setPrefs({ ...DEFAULT_PREFS, motion: systemReduced() ? 'reduced' : 'full' }), []);
  return [prefs, set, reset];
}

// Fonts the card can use, loaded only when chosen.
const loadedFonts = new Set();
export function ensureFont(id) {
  const families = { serif: 'Source+Serif+4:opsz,wght@8..60,400;8..60,600', readable: 'Lexend:wght@400;600', mono: 'JetBrains+Mono:wght@400;600' };
  if (!families[id] || loadedFonts.has(id)) return;
  loadedFonts.add(id);
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = `https://fonts.googleapis.com/css2?family=${families[id]}&display=swap`;
  document.head.appendChild(link);
}

// ── Card HTML ───────────────────────────────────────────────────────────────
const DROP = 'script,style,iframe,object,embed,link,meta,base,form,input,textarea,select';

/**
 * Make imported Anki HTML safe and readable. The server already strips
 * scripts; this pass uses a real DOM, so nothing slips through a regex, and
 * it also adapts templates that relied on Anki's own JavaScript:
 *   • blocks hidden with display:none (AnKing's "show more" sections) become
 *     <details>, labelled from the toggle button that controlled them;
 *   • those now-useless toggle buttons are removed;
 *   • links open in a new tab.
 */
export function sanitizeCardHtml(html) {
  if (!html) return '';
  let doc;
  try { doc = new DOMParser().parseFromString(`<div id="r">${html}</div>`, 'text/html'); }
  catch { return ''; }
  const root = doc.getElementById('r');
  root.querySelectorAll(DROP).forEach(n => n.remove());

  // Labels from toggle buttons, keyed by the id they toggled when we can tell.
  const labels = new Map();
  const toggles = []; // in document order
  root.querySelectorAll('button, a.hint, .hintBtn').forEach(btn => {
    const text = (btn.getAttribute('data-name') || btn.textContent || '').trim();
    const holder = btn.closest('.hintBtn') || btn;
    const target = holder.id || btn.getAttribute('data-target');
    if (text) { toggles.push({ node: holder, text }); if (target) labels.set(target, text); }
    holder.setAttribute('data-anki-toggle', text || '');
  });
  const precedingLabel = (el) => {
    let found = null;
    for (const t of toggles) {
      if (t.node.compareDocumentPosition(el) & 4 /* el FOLLOWS the toggle */) found = t.text;
    }
    return found;
  };

  for (const el of root.querySelectorAll('*')) {
    for (const attr of [...el.attributes]) {
      const name = attr.name.toLowerCase();
      const val = attr.value.trim().toLowerCase();
      if (name.startsWith('on')) el.removeAttribute(attr.name);
      else if ((name === 'href' || name === 'src' || name === 'xlink:href') && (val.startsWith('javascript:') || val.startsWith('vbscript:'))) el.removeAttribute(attr.name);
    }
    if (el.tagName === 'A' && el.getAttribute('href') && !el.getAttribute('href').startsWith('#')) {
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
    }
  }

  // Hidden sections → collapsible details.
  root.querySelectorAll('[style]').forEach(el => {
    const style = el.getAttribute('style') || '';
    if (!/display\s*:\s*none/i.test(style)) return;
    if (!el.textContent.trim() && !el.querySelector('img,audio')) { el.remove(); return; }
    el.setAttribute('style', style.replace(/display\s*:\s*none\s*;?/ig, ''));
    const details = doc.createElement('details');
    details.className = 'anki-more';
    const summary = doc.createElement('summary');
    summary.textContent = labels.get(el.id) || el.getAttribute('data-name') || precedingLabel(el) || prettyId(el.id) || 'More';
    details.appendChild(summary);
    el.replaceWith(details);
    details.appendChild(el);
  });
  root.querySelectorAll('[data-anki-toggle]').forEach(n => n.remove());

  root.querySelectorAll('img').forEach(img => { img.setAttribute('loading', 'lazy'); img.setAttribute('decoding', 'async'); });
  root.querySelectorAll('hr#answer').forEach(n => n.remove());
  return root.innerHTML;
}

function prettyId(id) {
  if (!id) return '';
  const s = id.replace(/^hint-?/i, '').replace(/[-_]+/g, ' ').trim();
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : '';
}

// ── Small hooks ─────────────────────────────────────────────────────────────

/** A number that glides to its target (24 — smooth number counting). */
export function useCountUp(target, { duration = 700, enabled = true } = {}) {
  const [value, setValue] = useState(enabled ? 0 : target);
  useEffect(() => {
    if (!enabled) { setValue(target); return undefined; }
    let raf;
    const from = value;
    const start = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(from + (target - from) * eased));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, enabled, duration]);
  return value;
}
