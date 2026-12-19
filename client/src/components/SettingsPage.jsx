import PrayerSettings from '../prayers/PrayerSettings';
import { useNavigate, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getToken, clearToken, fetchMe, getCachedUser, setCachedUser, authFetch } from '../auth';
import UsernameChangeModal from './UsernameChangeModal';
import { useTheme, PALETTE } from '../theme';
import { DefaultPreview, PixelPreview } from './AppearanceSection';
import CelestialPreview from './celestial/CelestialPreview';
import MoonlitPreview from './moonlit/MoonlitPreview';
import { useScreenComfort } from '../screenComfort';
import './SettingsPage.css';

const ACTIVITY_VISIBILITY = [
  ['private', 'Only me', '🔒'],
  ['friends', 'Friends', '👥'],
  ['everyone', 'Everyone', '🌍'],
];

// Mockup-style toggle switch: red track when on, white knob, knob-right
// when active. Disabled = coming-soon rows (no backend exists for them).
function Toggle({ on, onChange, disabled = false, label }) {
  return (
    <button
      type="button"
      className={`stg-toggle${on ? ' stg-toggle--on' : ''}`}
      onClick={disabled ? undefined : onChange}
      disabled={disabled}
      aria-pressed={on}
      aria-label={label}
    >
      <span className="stg-toggle-knob" />
    </button>
  );
}

// Standalone Settings page (Phase D) — promoted from the header gear's
// SettingsDropdown. Same immediate-apply behavior as the dropdown: theme/
// color/study call applyTheme() directly, audio toggles write localStorage
// in the click handler. No Save button (matching both the mockup and the
// dropdown's convention). Prayer reminders are local to this browser.
function ForestPreview() {
  return <div className="ap-prev forest-preview" aria-hidden="true" />;
}

export default function SettingsPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState(getCachedUser);
  const [showUsername, setShowUsername] = useState(false);
  const { theme, color, study, applyTheme } = useTheme();
  const { dim, warm, setDim, setWarm } = useScreenComfort();
  const [soundEnabled, setSoundEnabled] = useState(() => localStorage.getItem('medvale_sound') !== 'false');
  const [musicEnabled, setMusicEnabled] = useState(() => localStorage.getItem('medvale_music') !== 'false');

  // Same own-identity guard /progress uses: no token → back to landing.
  useEffect(() => {
    if (!getToken()) { window.location.href = '/'; return; }
    const controller = new AbortController();
    fetchMe({ signal: controller.signal }).then(me => {
      if (me && !controller.signal.aborted) setUser(me);
    });
    return () => controller.abort();
  }, []);

  const toggleSound = () => {
    const newValue = !soundEnabled;
    setSoundEnabled(newValue);
    localStorage.setItem('medvale_sound', newValue);
  };

  const toggleMusic = () => {
    const newValue = !musicEnabled;
    setMusicEnabled(newValue);
    localStorage.setItem('medvale_music', newValue);
  };

  // Private unless the player chose otherwise (the server reads it the same way).
  const visibility = user?.activity_visibility || 'private';
  const [savingVis, setSavingVis] = useState(false);
  const [visError, setVisError] = useState('');
  async function saveVisibility(next) {
    if (next === visibility || !user) return;
    const prev = user;
    const optimistic = { ...user, activity_visibility: next };
    setUser(optimistic); setVisError(''); setSavingVis(true);
    try {
      const r = await authFetch('/auth/preferences', { method: 'PUT', body: JSON.stringify({ activity_visibility: next }) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(d.error || 'Could not save.');
      setCachedUser(optimistic);
    } catch (e) {
      setUser(prev); setVisError(e.message);
    }
    setSavingVis(false);
  }

  function handleLogout() {
    if (!window.confirm('Sign out?')) return;
    clearToken();
    window.location.href = '/';
  }

  return (
    <div className="stg">
      {/* Top bar: wordmark + avatar only — the mockup's Settings chrome has
          no coin/gem pills */}
      <div className="stg-topbar">
        <Link className="stg-wordmark" to="/dashboard">MEDVALE</Link>
        <div className="stg-avatar" title={user?.username || 'Player'}>
          {user?.avatar_url
            ? <img src={user.avatar_url} alt={user.username} referrerPolicy="no-referrer" />
            : <span>{user?.username?.[0]?.toUpperCase() || '?'}</span>}
        </div>
      </div>

      <button
        type="button"
        className="stg-back"
        onClick={() => { navigate('/dashboard'); }}
      >
        ← Back
      </button>

      {showUsername && user && (
        <UsernameChangeModal
          user={user}
          onClose={() => setShowUsername(false)}
          onSuccess={(username, lastChange) => {
            const next = { ...user, username, last_username_change: lastChange };
            setUser(next);
            setCachedUser(next);
            setShowUsername(false);
          }}
        />
      )}

      <div className="stg-col">
        <h1 className="stg-title">Settings</h1>

        {/* ── 1. Account ── */}
        <h2 className="stg-section-head">Account</h2>
        <div className="stg-card">
          <div className="stg-row">
            <span className="stg-row-label">Username</span>
            <span className="stg-row-value">
              {user?.username || 'Player'}
              {user && (
                <button type="button" className="ucm-trigger" onClick={() => setShowUsername(true)}>
                  ✏️ Change
                </button>
              )}
            </span>
          </div>
          <div className="stg-row">
            <span className="stg-row-label">Level</span>
            <span className="stg-row-value">Level {user?.level || 1}</span>
          </div>
          <div className="stg-row">
            <span className="stg-row-label">Signed in with</span>
            <span className="stg-row-value">Google</span>
          </div>
          <div className="stg-row">
            <span className="stg-row-label">Guide</span>
            <Link className="stg-link" to="/guide">📖 View Guide</Link>
          </div>
          <div className="stg-row">
            <span className="stg-row-label">Session</span>
            <button type="button" className="stg-link stg-link--logout" onClick={handleLogout}>
              Log Out
            </button>
          </div>
        </div>

        {/* ── 2. Audio (real: same localStorage booleans the dropdown used) ── */}
        <h2 className="stg-section-head">Audio</h2>
        <div className="stg-card">
          <div className="stg-row">
            <span className="stg-row-label">Sound Effects</span>
            <Toggle on={soundEnabled} onChange={toggleSound} label="Sound Effects" />
          </div>
          <div className="stg-row">
            <span className="stg-row-label">Background Music</span>
            <Toggle on={musicEnabled} onChange={toggleMusic} label="Background Music" />
          </div>
        </div>

        {/* ── Privacy: who can see Daily Activity (timeline + study calendar).
               Enforced by the server, not just hidden here. ── */}
        <h2 className="stg-section-head">Privacy</h2>
        <div className="stg-card">
          <div className="stg-row stg-row--stack">
            <span className="stg-row-label">
              Who can see my Daily Activity
              <small className="stg-row-hint">Your study timeline and calendar. You can always see your own.</small>
            </span>
            <div className="stg-seg" role="radiogroup" aria-label="Who can see my Daily Activity">
              {ACTIVITY_VISIBILITY.map(([id, label, icon]) => (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={visibility === id}
                  className={`stg-seg-btn${visibility === id ? ' stg-seg-btn--on' : ''}`}
                  disabled={savingVis}
                  onClick={() => saveVisibility(id)}
                >
                  {icon} {label}
                </button>
              ))}
            </div>
            {visError && <small className="stg-row-error">{visError}</small>}
          </div>
        </div>

        {/* Notifications */}
        <h2 className="stg-section-head">
          Prayer times and reminders
        </h2>
        <PrayerSettings Toggle={Toggle} />
        <h2 className="stg-section-head">Other alerts <span className="stg-soon-chip">COMING SOON</span></h2>
        <div className="stg-card stg-card--soon" aria-disabled="true">
          {['Clan Alerts', 'Event Reminders', 'Friend Requests'].map(label => (
            <div className="stg-row" key={label}>
              <span className="stg-row-label">{label}</span>
              <Toggle on={false} disabled label={label} />
            </div>
          ))}
        </div>

        {/* ── 4. Gameplay (visual only — no backend, disabled) ── */}
        <h2 className="stg-section-head">
          Gameplay <span className="stg-soon-chip">COMING SOON</span>
        </h2>
        <div className="stg-card stg-card--soon" aria-disabled="true">
          {['Show Damage Numbers', 'Auto-Equip Best Gear'].map(label => (
            <div className="stg-row" key={label}>
              <span className="stg-row-label">{label}</span>
              <Toggle on={false} disabled label={label} />
            </div>
          ))}
        </div>

        {/* ── 5. Appearance (real; ported from SettingsDropdown, same
               immediate applyTheme() behavior, no Save button) ── */}
        <h2 className="stg-section-head">Appearance</h2>
        <div className="stg-card stg-card--appearance">
          <div className="stg-themes">
            {[
              { id: 'default', name: 'Default', Preview: DefaultPreview },
              { id: 'pixel',   name: 'Pixel Art', Preview: PixelPreview  },
              // The purple home + profile designs (components/celestial).
              { id: 'celestial', name: 'Celestial', Preview: CelestialPreview },
              // The moonlit main-menu design (components/moonlit).
              { id: 'moonlit', name: 'Moonlit', Preview: MoonlitPreview },
              { id: 'forest', name: 'Misty Forest', Preview: ForestPreview },
            ].map(({ id, name, Preview }) => (
              <button
                key={id}
                type="button"
                className={`stg-theme-card${theme === id ? ' stg-theme-card--active' : ''}`}
                onClick={() => applyTheme(id, color)}
              >
                {theme === id && <div className="stg-theme-check">✓</div>}
                <Preview color={color} />
                <div className="stg-theme-name">{name}</div>
              </button>
            ))}
          </div>

          <div className="stg-colors">
            {PALETTE.map(p => (
              <button
                key={p.id}
                type="button"
                className={`stg-color-dot${color === p.id ? ' stg-color-dot--active' : ''}`}
                style={{ '--c': p.hex }}
                onClick={() => applyTheme(theme, p.id)}
                title={p.label}
              >
                <span className="stg-color-inner" />
              </button>
            ))}
          </div>

          <div className="stg-row">
            <span className="stg-row-label">Study Mode (light answers)</span>
            <Toggle on={study} onChange={() => applyTheme(theme, color, !study)} label="Study Mode" />
          </div>

          {/* Night-time comfort. Kept on THIS device rather than the account:
              how dark a screen should be is a fact about the room you are in,
              and a phone in bed and a laptop at a desk want different
              answers. */}
          <div className="stg-row stg-row--slider">
            <span className="stg-row-label">
              Dim screen
              <small className="stg-row-sub">For studying in the dark</small>
            </span>
            <span className="stg-slider-ctrl">
              <input
                type="range" className="stg-range"
                min={0} max={100} step={5} value={dim}
                onChange={e => setDim(e.target.value)}
                aria-label="Dim the screen"
              />
              <span className="stg-slider-val">{dim ? `${dim}%` : 'Off'}</span>
            </span>
          </div>

          <div className="stg-row stg-row--slider stg-row--last">
            <span className="stg-row-label">
              Blue light filter
              <small className="stg-row-sub">Warms the screen for late nights</small>
            </span>
            <span className="stg-slider-ctrl">
              <input
                type="range" className="stg-range"
                min={0} max={100} step={5} value={warm}
                onChange={e => setWarm(e.target.value)}
                aria-label="Blue light filter strength"
              />
              <span className="stg-slider-val">{warm ? `${warm}%` : 'Off'}</span>
            </span>
          </div>
        </div>

        <div className="stg-footer-space" />
      </div>
    </div>
  );
}
