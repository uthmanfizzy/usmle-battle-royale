import { useEffect, useMemo, useState } from 'react';
import { getToken } from '../../auth';
import { SERVER_URL } from '../../serverUrl';
import { useFriendsLive, useUnreadMessages, setLiveShare } from '../../liveQuestions';
import FriendChat from '../FriendChat';
import { useFriendRequests, FRIEND_REQUESTS_EVENT } from '../../friendRequests';
import { PanelHead } from './CelestialShell';
import './CelestialFriends.css';

const POLL_MS = 30000;

/**
 * Home page "Friends" panel (Celestial): who is studying right now and how
 * many questions each friend has answered today (live, when both sides share
 * — see liveQuestions.js), with a quick Message button. "All friends" opens
 * the Friends tab for requests, search and removal.
 */
export default function CelestialFriends({ user, onOpenFriends }) {
  const [friends, setFriends] = useState(null);   // null = loading
  const [presence, setPresence] = useState({});
  const [chatWith, setChatWith] = useState(null);
  const [turningOn, setTurningOn] = useState(false);
  const signedIn = Boolean(user?.id && getToken());
  const live = useFriendsLive(10000, signedIn);
  const unread = useUnreadMessages(20000);
  const reqs = useFriendRequests(signedIn ? user : null);
  const [reload, setReload] = useState(0);
  useEffect(() => {
    const r = () => setReload(n => n + 1);
    window.addEventListener(FRIEND_REQUESTS_EVENT, r);
    return () => window.removeEventListener(FRIEND_REQUESTS_EVENT, r);
  }, []);

  useEffect(() => {
    if (!signedIn) { setFriends([]); return; }
    let cancelled = false;
    fetch(`${SERVER_URL}/api/friends/${user.id}`)
      .then(r => r.json())
      .then(data => {
        if (cancelled) return;
        setFriends((Array.isArray(data) ? data : []).map(f => (f.user_id === user.id ? f.friend : f.requester)));
      })
      .catch(() => { if (!cancelled) setFriends([]); });
    return () => { cancelled = true; };
  }, [signedIn, user?.id, reload]);

  const idsKey = (friends || []).map(f => f.id).sort().join(',');
  useEffect(() => {
    if (!idsKey) return undefined;
    let cancelled = false;
    const poll = async () => {
      try {
        const res = await fetch(`${SERVER_URL}/api/users/online-status`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
          body: JSON.stringify({ userIds: idsKey.split(',') }),
        });
        const data = await res.json();
        if (!cancelled) setPresence(data || {});
      } catch { /* keep last */ }
    };
    poll();
    const t = setInterval(() => { if (!document.hidden) poll(); }, POLL_MS);
    return () => { cancelled = true; clearInterval(t); };
  }, [idsKey]);

  const rows = useMemo(() => (friends || []).map(f => {
    const p = presence[f.id] || {};
    const today = live.share ? live.friends[f.id]?.today ?? null : null;
    const idle = Boolean(p.online && p.idle && !p.inMatch);
    const studying = Boolean(p.online && !idle && p.studying?.label);
    const status = p.inMatch ? 'In a match'
      : idle ? (p.studying?.label ? `Idle · ${p.studying.label}` : 'Idle')
        : studying ? [p.studying.label, p.studying.detail].filter(Boolean).join(' · ')
          : p.online ? 'Online' : 'Offline';
    const kind = p.inMatch ? 'match' : idle ? 'idle' : studying ? 'studying' : p.online ? 'online' : 'offline';
    return { ...f, today, status, kind, active: p.inMatch || studying };
  }).sort((a, b) => (b.active - a.active) || ((b.today || 0) - (a.today || 0))
    || ((a.kind === 'offline') - (b.kind === 'offline')) || (a.username || '').localeCompare(b.username || '')),
  [friends, presence, live.friends, live.share]);

  const studyingNow = rows.filter(r => r.active).length;
  const groupTotal = live.share ? Object.values(live.friends).reduce((s, v) => s + (v.today || 0), 0) : 0;

  const turnOn = async () => {
    setTurningOn(true);
    try { await setLiveShare(true); await live.refresh(); } catch { /* button stays */ }
    setTurningOn(false);
  };

  if (!signedIn) return null;

  return (
    <section aria-labelledby="ch-friends" className="cs-panel ch-friends">
      <div className="cs-panel-in cf-in">
        <PanelHead id="ch-friends" title="Friends" onLink={onOpenFriends} linkLabel="All friends" />

        {reqs.requests.length > 0 && (
          <div className="cf-reqs">
            {reqs.requests.map(r => (
              <div key={r.id} className="cf-req">
                <span>👋 <b>{r.requester?.username || 'Someone'}</b> sent you a friend request</span>
                <span className="cf-req-btns">
                  <button type="button" className="cf-btn" onClick={() => reqs.accept(r.id)}>Accept</button>
                  <button type="button" className="cf-btn cf-btn--ghost" onClick={() => reqs.decline(r.id)}>Decline</button>
                </span>
              </div>
            ))}
          </div>
        )}

        {friends === null ? (
          <p className="cf-note">Loading…</p>
        ) : friends.length === 0 ? (
          <div className="cf-empty">
            <p>Study is easier together. Add friends to message them and see when they are studying.</p>
            <button type="button" className="cf-btn" onClick={onOpenFriends}>Add friends</button>
          </div>
        ) : (
          <>
            <p className="cf-summary">
              {studyingNow > 0
                ? <><b>{studyingNow}</b> friend{studyingNow === 1 ? ' is' : 's are'} studying right now</>
                : 'No friends studying right now. Be the first today!'}
              {live.share && <> · You: <b>{live.me}</b> today{groupTotal > 0 && <> · Friends: <b>{groupTotal}</b></>}</>}
            </p>

            {live.available && !live.share && !live.loading && (
              <div className="cf-optin">
                <span>📘 Turn on the live counter to see how many questions your friends answer today (they see yours too).</span>
                <button type="button" className="cf-btn" disabled={turningOn} onClick={turnOn}>{turningOn ? 'Turning on…' : 'Turn on'}</button>
              </div>
            )}

            <ul className="cf-list">
              {rows.slice(0, 6).map(f => (
                <li key={f.id} className={`cf-row cf-row--${f.kind}`}>
                  <span className="cf-av">
                    {f.avatar_url ? <img src={f.avatar_url} alt="" referrerPolicy="no-referrer" /> : (f.username?.[0]?.toUpperCase() || '?')}
                    <i className="cf-dot" aria-hidden="true" />
                  </span>
                  <span className="cf-main">
                    <span className="cf-name">{f.username}</span>
                    <span className="cf-status">{f.status}</span>
                  </span>
                  {f.today != null && (
                    <span className="cf-count" title={`${f.today} questions answered today`}>
                      <b>{f.today}</b><small>today</small>
                    </span>
                  )}
                  <button type="button" className="cf-msg" onClick={() => setChatWith(f)} aria-label={`Message ${f.username}`} title={`Message ${f.username}`}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H10l-5 4v-4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" /></svg>
                    {unread.counts[f.id] > 0 && <span className="cf-unread">{unread.counts[f.id] > 9 ? '9+' : unread.counts[f.id]}</span>}
                  </button>
                </li>
              ))}
            </ul>
            {rows.length > 6 && (
              <button type="button" className="cf-more" onClick={onOpenFriends}>+{rows.length - 6} more friends</button>
            )}
          </>
        )}
      </div>

      {chatWith && (
        <FriendChat
          me={user}
          friend={chatWith}
          liveToday={chatWith.today}
          onRead={unread.clear}
          onClose={() => { setChatWith(null); unread.refresh(); }}
        />
      )}
    </section>
  );
}
