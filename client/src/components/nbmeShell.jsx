import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { sfx, sfxEnabled, setSfxEnabled, onSfxChange } from '../minigameSfx';
import { createNbmeMusic, loadMusicPrefs, saveMusicPrefs } from '../nbmeMusic';

/**
 * The look of the NBME game mode, shared with Medworld Rapid: colour themes
 * (.nb--t-* in Nbme.css), text size, sound and background music, and the
 * Display menu. Preferences are stored once (mv_nbme_prefs), so a theme
 * picked in one mode is used in the other.
 */
const PREFS_KEY = 'mv_nbme_prefs';

export const NB_THEMES = [
  { id: 'auto', name: 'Auto', sw: ['#ffffff', '#0d1324'], note: 'Follows your device' },
  { id: 'clinic', name: 'Clinic', sw: ['#f4f6fb', '#4f46e5'] },
  { id: 'paper', name: 'Paper', sw: ['#f5ecd9', '#9a5b2e'] },
  { id: 'ocean', name: 'Ocean', sw: ['#eaf6f7', '#0e8a8f'] },
  { id: 'blossom', name: 'Blossom', sw: ['#fbf0f3', '#c2416b'] },
  { id: 'midnight', name: 'Midnight', sw: ['#0d1324', '#7c9cff'] },
  { id: 'aurora', name: 'Aurora', sw: ['#120f24', '#b28cff'] },
  { id: 'forest', name: 'Forest', sw: ['#0f1a15', '#4fd39a'] },
  { id: 'contrast', name: 'High contrast', sw: ['#000000', '#ffd400'] },
];
export const SIZES = [{ id: 0, label: 'A', title: 'Small text' }, { id: 1, label: 'A', title: 'Medium text' }, { id: 2, label: 'A', title: 'Large text' }];

export function load(key, fallback) {
  try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; } catch { return fallback; }
}
export function save(key, value) {
  try {
    if (value == null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
  } catch { /* not remembered */ }
}

// ── Display preferences ─────────────────────────────────────────────────────
export function usePrefs() {
  const [prefs, setPrefs] = useState(() => {
    const p = load(PREFS_KEY, {});
    return {
      theme: NB_THEMES.some(t => t.id === p.theme) ? p.theme : 'auto',
      layout: p.layout === 'split' ? 'split' : 'stack',
      size: [0, 1, 2].includes(p.size) ? p.size : 1,
      notes: p.notes === 'inline' ? 'inline' : 'below',
      colors: p.colors !== false,
    };
  });
  const update = useCallback((patch) => setPrefs(p => { const n = { ...p, ...patch }; save(PREFS_KEY, n); return n; }), []);
  // "Auto" follows the device's light/dark setting, live.
  const [dark, setDark] = useState(() => !!window.matchMedia?.('(prefers-color-scheme: dark)').matches);
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-color-scheme: dark)');
    if (!mq) return undefined;
    const fn = (e) => setDark(e.matches);
    mq.addEventListener?.('change', fn);
    return () => mq.removeEventListener?.('change', fn);
  }, []);
  const theme = prefs.theme === 'auto' ? (dark ? 'midnight' : 'clinic') : prefs.theme;
  return { prefs, update, theme };
}

export function useSound() {
  const [on, setOn] = useState(sfxEnabled);
  useEffect(() => onSfxChange(setOn), []);
  return [on, (v) => { setSfxEnabled(v); if (v) sfx.select(); }];
}

// Wide enough for the side-by-side layout?
export function useWide(min = 1000) {
  const [wide, setWide] = useState(() => window.innerWidth >= min);
  useEffect(() => {
    const fn = () => setWide(window.innerWidth >= min);
    window.addEventListener('resize', fn);
    return () => window.removeEventListener('resize', fn);
  }, [min]);
  return wide;
}

// ── Background music ─────────────────────────────────────────────────────────
export const MusicCtx = createContext(null);

export function useMusic() {
  const ref = useRef(null);
  if (!ref.current) ref.current = createNbmeMusic();
  const [mp, setMp] = useState(loadMusicPrefs);
  const set = useCallback((patch) => setMp(p => { const n = { ...p, ...patch }; saveMusicPrefs(n); return n; }), []);
  const volRef = useRef(mp.vol);
  volRef.current = mp.vol;
  // Browsers only allow audio after a click or key press, so the music starts
  // with the first one (or at once if there has already been one).
  useEffect(() => {
    const m = ref.current;
    if (!mp.on) { m.stop(); return undefined; }
    const kick = () => m.start(volRef.current);
    if (navigator.userActivation?.hasBeenActive) kick();
    window.addEventListener('pointerdown', kick, { once: true });
    window.addEventListener('keydown', kick, { once: true });
    return () => { window.removeEventListener('pointerdown', kick); window.removeEventListener('keydown', kick); };
  }, [mp.on]);
  useEffect(() => { ref.current.setVolume(mp.vol); }, [mp.vol]);
  useEffect(() => () => ref.current.stop(), []);
  return { ...mp, set };
}

export function MusicButton() {
  const music = useContext(MusicCtx);
  if (!music) return null;
  return (
    <button type="button" className={`nb-music-btn${music.on ? ' is-on' : ''}`} onClick={() => music.set({ on: !music.on })}
      aria-pressed={music.on} title={music.on ? 'Music on (click to turn off)' : 'Music off (click to turn on)'}>
      <span aria-hidden="true">{music.on ? '🎵' : '🔇'}</span>
      {music.on && <span className="nb-eq" aria-hidden="true"><i /><i /><i /></span>}
    </button>
  );
}

export function DisplayMenu({ prefs, update, compact, simple }) {
  const [open, setOpen] = useState(false);
  const [sound, setSound] = useSound();
  const music = useContext(MusicCtx);
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey); };
  }, [open]);

  return (
    <div className="nb-dm" ref={ref}>
      <button type="button" className={`nb-dm-btn${open ? ' is-on' : ''}`} onClick={() => { setOpen(o => !o); sfx.pop(); }}
        aria-expanded={open} aria-haspopup="dialog" title="Display and sound">
        <span aria-hidden="true">🎨</span>{!compact && <span className="nb-dm-t">Display</span>}
      </button>
      {open && (
        <div className="nb-dm-pop" role="dialog" aria-label="Display settings">
          <div className="nb-dm-sec">
            <div className="nb-dm-h">Colour theme</div>
            <div className="nb-dm-themes">
              {NB_THEMES.map(t => (
                <button key={t.id} type="button" className={`nb-sw${prefs.theme === t.id ? ' is-on' : ''}`}
                  onClick={() => { update({ theme: t.id }); sfx.select(); }} aria-pressed={prefs.theme === t.id} title={t.note || t.name}>
                  <span className="nb-sw-dot" style={{ background: `linear-gradient(135deg, ${t.sw[0]} 50%, ${t.sw[1]} 50%)` }} />
                  <span className="nb-sw-name">{t.name}</span>
                </button>
              ))}
            </div>
          </div>
          {!simple && <div className="nb-dm-sec">
            <div className="nb-dm-h">Learn layout</div>
            <div className="nb-seg" role="group" aria-label="Layout">
              <button type="button" className={prefs.layout === 'stack' ? 'is-on' : ''} onClick={() => { update({ layout: 'stack' }); sfx.select(); }} aria-pressed={prefs.layout === 'stack'}>
                <span className="nb-lay nb-lay--stack" aria-hidden="true"><i /><i /></span> Stacked
              </button>
              <button type="button" className={prefs.layout === 'split' ? 'is-on' : ''} onClick={() => { update({ layout: 'split' }); sfx.select(); }} aria-pressed={prefs.layout === 'split'}>
                <span className="nb-lay nb-lay--split" aria-hidden="true"><i /><i /></span> Side by side
              </button>
            </div>
            <p className="nb-dm-note">Side by side puts the question on the left and the explanation on the right (on wide screens).</p>
          </div>}
          <div className="nb-dm-row">
            <div className="nb-dm-sec">
              <div className="nb-dm-h">Text size</div>
              <div className="nb-seg nb-seg--size" role="group" aria-label="Text size">
                {SIZES.map(s => (
                  <button key={s.id} type="button" className={`nb-size-${s.id}${prefs.size === s.id ? ' is-on' : ''}`}
                    onClick={() => { update({ size: s.id }); sfx.select(); }} aria-pressed={prefs.size === s.id} title={s.title}>{s.label}</button>
                ))}
              </div>
            </div>
            <div className="nb-dm-sec">
              <div className="nb-dm-h">Sound effects</div>
              <button type="button" className={`nb-switch${sound ? ' is-on' : ''}`} role="switch" aria-checked={sound} onClick={() => setSound(!sound)}>
                <span className="nb-switch-track"><span className="nb-switch-knob" /></span>
                <span>{sound ? 'On' : 'Off'}</span>
              </button>
            </div>
          </div>
          {music && (
            <div className="nb-dm-sec">
              <div className="nb-dm-h">Background music</div>
              <div className="nb-music-row">
                <button type="button" className={`nb-switch${music.on ? ' is-on' : ''}`} role="switch" aria-checked={music.on} onClick={() => music.set({ on: !music.on })}>
                  <span className="nb-switch-track"><span className="nb-switch-knob" /></span>
                  <span>{music.on ? 'On' : 'Off'}</span>
                </button>
                <label className={`nb-vol${music.on ? '' : ' is-off'}`}>
                  <span aria-hidden="true">{music.vol === 0 ? '🔈' : music.vol < 0.5 ? '🔉' : '🔊'}</span>
                  <input type="range" min="0" max="100" step="1" value={Math.round(music.vol * 100)}
                    style={{ '--v': `${Math.round(music.vol * 100)}%` }}
                    onChange={(e) => music.set({ vol: Number(e.target.value) / 100, ...(music.on ? {} : { on: true }) })}
                    aria-label="Music volume" />
                  <b>{Math.round(music.vol * 100)}</b>
                </label>
              </div>
              <p className="nb-dm-note">A calm ambient soundtrack for long blocks.</p>
            </div>
          )}
          {!simple && <>
          <div className="nb-dm-sec">
            <div className="nb-dm-h">Clue notes open</div>
            <div className="nb-seg" role="group" aria-label="Clue notes open">
              <button type="button" className={prefs.notes === 'below' ? 'is-on' : ''} onClick={() => { update({ notes: 'below' }); sfx.select(); }} aria-pressed={prefs.notes === 'below'}>
                <span aria-hidden="true">⬇</span> Below the paragraph
              </button>
              <button type="button" className={prefs.notes === 'inline' ? 'is-on' : ''} onClick={() => { update({ notes: 'inline' }); sfx.select(); }} aria-pressed={prefs.notes === 'inline'}>
                <span aria-hidden="true">💬</span> Next to the word
              </button>
            </div>
          </div>
          <div className="nb-dm-sec">
            <div className="nb-dm-h">Explanation highlights</div>
            <button type="button" className={`nb-switch${prefs.colors ? ' is-on' : ''}`} role="switch" aria-checked={prefs.colors} onClick={() => { update({ colors: !prefs.colors }); sfx.select(); }}>
              <span className="nb-switch-track"><span className="nb-switch-knob" /></span>
              <span>{prefs.colors ? 'Colour-coded by meaning' : 'Plain bold'}</span>
            </button>
          </div>
          </>}
        </div>
      )}
    </div>
  );
}
