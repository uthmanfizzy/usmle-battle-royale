import { useState, useEffect } from 'react';
import { authFetch } from '../auth';
import { useProfile } from '../app/useProfile';
import ProfileRetry from './ProfileRetry';
import './UsernameSetupPage.css';

import { SERVER_URL } from '../serverUrl';

function makeSuggestions(email) {
  const base = (email || '').split('@')[0].replace(/[^a-zA-Z0-9]/g, '') || 'Player';
  const cap  = base.charAt(0).toUpperCase() + base.slice(1).toLowerCase();
  return [
    `Dr${cap}`,
    `${cap}_MD`,
    `Future_Dr${cap}`,
  ].map(s => s.slice(0, 20));
}

export default function UsernameSetupPage() {
  const { user, status, retry } = useProfile();
  const [username,  setUsername]  = useState('');
  const [checking,  setChecking]  = useState(false);
  const [available, setAvailable] = useState(null); // null | true | false
  const [loading,   setLoading]   = useState(false);
  const [error,     setError]     = useState('');
  // Two steps on one page: pick a name, then say which course you are on.
  // Asked here because it is the only screen a brand-new account must pass
  // through, and it decides what Story Mode offers from the first visit.
  const [step,      setStep]      = useState('username'); // 'username' | 'course'
  const [course,    setCourse]    = useState(null);

  useEffect(() => {
    if (status === 'guest') window.location.replace('/');
    else if (user?.username) window.location.replace('/dashboard');
  }, [status, user]);

  const trimmed    = username.trim();
  const validLen   = trimmed.length >= 3 && trimmed.length <= 20;
  const validChars = trimmed.length === 0 || /^[a-zA-Z0-9_]+$/.test(trimmed);
  const isFormatOk = validLen && validChars;

  // Debounced availability check
  useEffect(() => {
    if (!isFormatOk) { setAvailable(null); setChecking(false); return; }
    setChecking(true);
    setAvailable(null);
    const controller = new AbortController();
    const { signal } = controller;
    const t = setTimeout(async () => {
      try {
        const res  = await fetch(`${SERVER_URL}/api/username/check?username=${encodeURIComponent(trimmed)}`, { signal });
        const data = await res.json();
        if (!signal.aborted) setAvailable(res.ok ? data.available : null);
      } catch {
        if (!signal.aborted) setAvailable(null);
      }
      if (!signal.aborted) setChecking(false);
    }, 600);
    return () => { clearTimeout(t); controller.abort(); };
  }, [trimmed, isFormatOk]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!isFormatOk || available !== true || loading) return;
    setLoading(true);
    setError('');
    try {
      const res  = await authFetch('/auth/username', {
        method: 'PUT',
        body: JSON.stringify({ username: trimmed }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || 'Failed to set username.'); setLoading(false); return; }
      setLoading(false);
      setStep('course');
    } catch {
      setError('Network error. Please try again.');
      setLoading(false);
    }
  }

  async function chooseCourse(value) {
    if (loading) return;
    setCourse(value);
    setLoading(true);
    setError('');
    try {
      // A failure here must not strand a new account on this screen: the course
      // only changes which campaigns are offered, and it can be set later from
      // Settings, so the signup continues either way.
      await authFetch('/auth/course', { method: 'PUT', body: JSON.stringify({ course: value }) });
    } catch { /* continue regardless */ }
    // Brand-new account's first navigation: land on the Guide once, with a
    // Continue button back to the dashboard.
    window.location.href = '/guide?onboarding=1';
  }

  if (status === 'failed') return <ProfileRetry onRetry={retry} />;
  if (!user || user.username) {
    return (
      <div className="usp-screen">
        <div className="spinner" style={{ width: 52, height: 52 }} />
      </div>
    );
  }

  if (step === 'course') {
    return (
      <div className="usp-screen">
        <div className="usp-card">
          <h1 className="usp-title">What are you studying?</h1>
          <p className="usp-sub">
            This sets which exams Medvale offers you. You can change it later in Settings.
          </p>

          <div className="usp-courses">
            <button
              type="button"
              className={`usp-course${course === 'medicine' ? ' is-on' : ''}`}
              onClick={() => chooseCourse('medicine')}
              disabled={loading}
            >
              <span className="usp-course-icon" aria-hidden="true">🩺</span>
              <span className="usp-course-name">Medicine</span>
              <span className="usp-course-sub">USMLE, SMLE and the First Aid journey</span>
            </button>

            <button
              type="button"
              className={`usp-course${course === 'dentistry' ? ' is-on' : ''}`}
              onClick={() => chooseCourse('dentistry')}
              disabled={loading}
            >
              <span className="usp-course-icon" aria-hidden="true">🦷</span>
              <span className="usp-course-name">Dentistry</span>
              <span className="usp-course-sub">ORE / LDS exam preparation</span>
            </button>
          </div>

          {loading && <p className="usp-status usp-status-chk">Saving…</p>}
        </div>
      </div>
    );
  }

  const suggestions = makeSuggestions(user.email);
  const canSubmit   = isFormatOk && available === true && !loading;

  function statusIcon() {
    if (!trimmed)       return null;
    if (!validChars)    return <span className="usp-status usp-status-err">✗ Letters, numbers and _ only</span>;
    if (!validLen)      return <span className="usp-status usp-status-err">✗ 3–20 characters</span>;
    if (checking)       return <span className="usp-status usp-status-chk">Checking…</span>;
    if (available === true)  return <span className="usp-status usp-status-ok">✓ Available!</span>;
    if (available === false) return <span className="usp-status usp-status-err">✗ Already taken</span>;
    return null;
  }

  return (
    <div className="usp-screen">
      <div className="usp-card">
        <div className="usp-logo">⚕️</div>
        <h1 className="usp-title">Choose Your Username 🏥</h1>
        <p className="usp-subtitle">
          This is how other players will know you.<br />
          Choose wisely — you can only change it once a year!
        </p>

        {user.avatar_url && (
          <img src={user.avatar_url} alt="" className="usp-avatar" referrerPolicy="no-referrer" />
        )}

        <form onSubmit={handleSubmit} className="usp-form">
          <div className="usp-input-wrap">
            <input
              type="text"
              className="usp-input"
              value={username}
              onChange={e => setUsername(e.target.value.replace(/\s/g, ''))}
              placeholder="YourUsername"
              maxLength={20}
              autoFocus
              autoComplete="off"
              spellCheck={false}
            />
            <div className="usp-char-count">{trimmed.length}/20</div>
          </div>

          <div className="usp-status-row">{statusIcon()}</div>

          {error && <p className="usp-error">{error}</p>}

          <button
            type="submit"
            className="usp-btn"
            disabled={!canSubmit}
          >
            {loading ? 'Saving…' : 'Choose Username →'}
          </button>
        </form>

        <div className="usp-suggestions-wrap">
          <p className="usp-suggestions-label">Need inspiration?</p>
          <div className="usp-suggestions">
            {suggestions.map(s => (
              <button
                key={s}
                type="button"
                className="usp-suggestion-chip"
                onClick={() => setUsername(s)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
