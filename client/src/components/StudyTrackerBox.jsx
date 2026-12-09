import { useEffect, useRef, useState } from 'react';
import { getToken, authFetch } from '../auth';
import { getTrackedFriend, onTrackedFriendChange, trackFriend } from '../studyTracker';
import { ANSWERED_EVENT, setLiveShare } from '../liveQuestions';
import './StudyTrackerBox.css';

const POLL_MS = 5000;

/**
 * The Study Tracker: a small box in the top right of every page comparing
 * your questions today with one friend's, live. Opened from the friends
 * drop-down (right-click a friend → Study tracker); ✕ closes it.
 * Mounted once in main.jsx.
 */
export default function StudyTrackerBox() {
  const [friend, setFriend] = useState(getTrackedFriend);
  const [data, setData] = useState(null);   // { available, share, me, them, themShares }
  const [mini, setMini] = useState(false);
  const [busy, setBusy] = useState(false);
  const lastServerMe = useRef(0);

  useEffect(() => onTrackedFriendChange(setFriend), []);

  const load = useRef(async () => {});
  load.current = async () => {
    if (!friend || !getToken()) return;
    try {
      const res = await authFetch('/api/live/friends');
      if (!res.ok) { setData(d => d || { available: res.status !== 404, share: false, me: 0, them: 0, themShares: false }); return; }
      const j = await res.json();
      const f = j.friends?.[friend.id];
      const serverMe = j.me || 0;
      lastServerMe.current = serverMe;
      // Your own answers show at once (see the event below); the server
      // can lag a second behind, so never step backwards on the same day.
      setData(d => ({
        available: j.available !== false,
        share: Boolean(j.share),
        me: d && d.share && serverMe < d.me && d.me - serverMe <= 10 ? d.me : serverMe,
        them: f?.today || 0,
        themShares: Boolean(f),
      }));
    } catch { /* keep last */ }
  };

  useEffect(() => {
    if (!friend) { setData(null); return undefined; }
    setData(null);
    load.current();
    const t = setInterval(() => { if (!document.hidden) load.current(); }, POLL_MS);
    return () => clearInterval(t);
  }, [friend?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // Your count ticks the moment you answer, before the server hears of it.
  useEffect(() => {
    const on = (e) => setData(d => (d ? { ...d, me: d.me + (e.detail || 1) } : d));
    window.addEventListener(ANSWERED_EVENT, on);
    return () => window.removeEventListener(ANSWERED_EVENT, on);
  }, []);

  if (!friend || !getToken()) return null;

  const turnOn = async () => {
    setBusy(true);
    try { await setLiveShare(true); await load.current(); } catch { /* stays */ }
    setBusy(false);
  };

  const me = data?.me ?? 0;
  const them = data?.them ?? 0;
  const ready = data && data.available && data.share && data.themShares;
  const total = Math.max(1, me + them);
  const lead = me === them ? 'Neck and neck' : me > them ? `You're ${me - them} ahead` : `${friend.username} is ${them - me} ahead`;

  return (
    <aside className={`stb${mini ? ' is-mini' : ''}`} aria-label={`Study tracker with ${friend.username}`}>
      <div className="stb-head">
        <span className="stb-title">📘 Study tracker</span>
        <span className="stb-btns">
          <button type="button" onClick={() => setMini(v => !v)} aria-label={mini ? 'Expand' : 'Minimise'} title={mini ? 'Expand' : 'Minimise'}>{mini ? '▢' : '–'}</button>
          <button type="button" onClick={() => trackFriend(null)} aria-label="Close study tracker" title="Close">✕</button>
        </span>
      </div>

      {!data ? (
        <p className="stb-note">Loading…</p>
      ) : !data.available ? (
        <p className="stb-note">The live counter isn't set up on the server yet.</p>
      ) : !data.share ? (
        <div className="stb-note">
          Turn on your live counter to compare with {friend.username}.
          <button type="button" className="stb-on" disabled={busy} onClick={turnOn}>{busy ? 'Turning on…' : 'Turn on'}</button>
        </div>
      ) : (
        <>
          <div className="stb-vs">
            <div className="stb-side is-me">
              <b>{me}</b>
              <small>You</small>
            </div>
            <span className="stb-x">vs</span>
            <div className="stb-side">
              <b>{data.themShares ? them : '—'}</b>
              <small title={friend.username}>{friend.username}</small>
            </div>
          </div>
          {!mini && (ready ? (
            <>
              <div className="stb-bar" aria-hidden="true">
                <i className="stb-bar-me" style={{ width: `${(me / total) * 100}%` }} />
              </div>
              <p className="stb-lead">{lead} today</p>
            </>
          ) : (
            <p className="stb-note">{friend.username} hasn't turned on their live counter yet, so their count is hidden.</p>
          ))}
        </>
      )}
    </aside>
  );
}
