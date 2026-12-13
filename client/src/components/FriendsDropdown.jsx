import { useEffect, useRef, useState } from 'react';
import { getToken } from '../auth';
import { SERVER_URL } from '../serverUrl';
import { useFriendsLive, useUnreadMessages } from '../liveQuestions';
import { useStudyTracker, sendStudyRequest, cancelStudyRequest } from '../studyTracker';
import { useFriendRequests, FRIEND_REQUESTS_EVENT } from '../friendRequests';
import FriendChat from './FriendChat';
import './FriendsDropdown.css';

/**
 * The friends drop-down from the top bar's friends button. Lists friends with
 * their status (and questions today, when sharing). Right-click a friend — or
 * its ⋮ button, for touch screens — for: Send study request (they accept, then
 * the top-right Study Tracker box counts you both from that moment), Message,
 * View all friends.
 */
export default function FriendsDropdown({ user, onClose, onViewAll, inlineChat = false }) {
  const [friends, setFriends] = useState(null);
  const [presence, setPresence] = useState({});
  const [menu, setMenu] = useState(null);       // { friend, x, y }
  const [chatWith, setChatWith] = useState(null);
  const study = useStudyTracker();
  const [studyMsg, setStudyMsg] = useState('');
  const inSession = new Set((study.session?.members || []).map(m => m.id));
  const invited = new Set((study.session?.invites || []).map(i => i.id));
  const studyTag = (id) => (inSession.has(id) ? 'studying' : invited.has(id) ? 'request sent' : null);
  const live = useFriendsLive(10000, Boolean(user?.id));
  const unread = useUnreadMessages(20000);
  const panelRef = useRef(null);
  const reqs = useFriendRequests(user);
  const [reload, setReload] = useState(0);
  useEffect(() => {
    const r = () => setReload(n => n + 1);
    window.addEventListener(FRIEND_REQUESTS_EVENT, r);
    return () => window.removeEventListener(FRIEND_REQUESTS_EVENT, r);
  }, []);

  useEffect(() => {
    if (!user?.id) { setFriends([]); return; }
    let off = false;
    fetch(`${SERVER_URL}/api/friends/${user.id}`)
      .then(r => r.json())
      .then(d => { if (!off) setFriends((Array.isArray(d) ? d : []).map(f => (f.user_id === user.id ? f.friend : f.requester))); })
      .catch(() => { if (!off) setFriends([]); });
    return () => { off = true; };
  }, [user?.id, reload]);

  const idsKey = (friends || []).map(f => f.id).sort().join(',');
  useEffect(() => {
    if (!idsKey) return;
    let off = false;
    fetch(`${SERVER_URL}/api/users/online-status`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(getToken() ? { Authorization: `Bearer ${getToken()}` } : {}) },
      body: JSON.stringify({ userIds: idsKey.split(',') }),
    }).then(r => r.json()).then(d => { if (!off) setPresence(d || {}); }).catch(() => {});
    return () => { off = true; };
  }, [idsKey]);

  // The context menu closes on any click elsewhere, or Escape.
  useEffect(() => {
    if (!menu) return undefined;
    const close = (e) => { if (!e.target.closest('.fd-ctx')) setMenu(null); };
    const esc = (e) => { if (e.key === 'Escape') { e.stopPropagation(); setMenu(null); } };
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', esc, true);
    return () => { document.removeEventListener('mousedown', close); document.removeEventListener('keydown', esc, true); };
  }, [menu]);

  const openMenu = (e, friend) => {
    e.preventDefault();
    const box = panelRef.current.getBoundingClientRect();
    const x = (e.clientX || e.currentTarget.getBoundingClientRect().right) - box.left;
    const y = (e.clientY || e.currentTarget.getBoundingClientRect().bottom) - box.top;
    // In the menu circle's panel (which scrolls), float the menu over the
    // page at the click, kept inside the window, so nothing clips it.
    if (inlineChat) {
      const r = e.currentTarget.getBoundingClientRect();
      const cx = e.clientX || r.right, cy = e.clientY || r.bottom;
      setMenu({ friend, fixed: true, x: Math.max(8, Math.min(cx, window.innerWidth - 200)), y: Math.max(8, Math.min(cy, window.innerHeight - 190)) });
      return;
    }
    setMenu({ friend, x: Math.min(x, box.width - 190), y });
  };

  const statusOf = (f) => {
    const p = presence[f.id] || {};
    if (p.inMatch) return { kind: 'match', text: 'In a match' };
    if (p.online && p.idle) return { kind: 'idle', text: p.studying?.label ? `Idle · ${p.studying.label}` : 'Idle' };
    if (p.online && p.studying?.label) return { kind: 'studying', text: [p.studying.label, p.studying.detail].filter(Boolean).join(' · ') };
    if (p.online) return { kind: 'online', text: 'Online' };
    return { kind: 'offline', text: 'Offline' };
  };
  const rank = { studying: 0, match: 0, online: 1, idle: 2, offline: 3 };
  const rows = (friends || []).map(f => ({ ...f, st: statusOf(f), today: live.share ? live.friends[f.id]?.today : undefined }))
    .sort((a, b) => rank[a.st.kind] - rank[b.st.kind] || (b.today || 0) - (a.today || 0) || (a.username || '').localeCompare(b.username || ''));

  const requestStudy = async (f) => {
    setMenu(null);
    const s = await sendStudyRequest(f.id);
    setStudyMsg(s.error || `Study request sent to ${f.username}. Counting starts when they accept.`);
  };

  if (inlineChat && chatWith) {
    return (
      <FriendChat inline me={user} friend={chatWith}
        liveToday={live.share ? live.friends[chatWith.id]?.today ?? null : null}
        onRead={unread.clear} onClose={() => { setChatWith(null); unread.refresh(); }} />
    );
  }

  return (
    <div className="fd" ref={panelRef} role="dialog" aria-label="Friends">
      <div className="fd-head">
        <span>Friends</span>
        <button type="button" className="fd-all" onClick={() => { onClose?.(); onViewAll?.(); }}>View all</button>
      </div>
      {reqs.requests.length > 0 && (
        <div className="fd-reqs">
          <div className="fd-reqs-title">Friend requests ({reqs.requests.length})</div>
          {reqs.requests.map(r => (
            <div key={r.id} className="fd-req">
              <span className="fd-av">
                {r.requester?.avatar_url ? <img src={r.requester.avatar_url} alt="" referrerPolicy="no-referrer" /> : (r.requester?.username?.[0]?.toUpperCase() || '?')}
              </span>
              <span className="fd-name">{r.requester?.username || 'Someone'}</span>
              <button type="button" className="fd-accept" onClick={() => reqs.accept(r.id)}>Accept</button>
              <button type="button" className="fd-decline" onClick={() => reqs.decline(r.id)} aria-label={`Decline ${r.requester?.username || 'request'}`}>✕</button>
            </div>
          ))}
        </div>
      )}
      <p className="fd-tip">{studyMsg || 'Right-click a friend to send a study request'}</p>

      <ul className="fd-list">
        {friends === null && <li className="fd-empty">Loading…</li>}
        {friends && friends.length === 0 && (
          <li className="fd-empty">No friends yet. <button type="button" className="fd-link" onClick={() => { onClose?.(); onViewAll?.(); }}>Add some</button></li>
        )}
        {rows.map(f => (
          <li key={f.id}>
            <div className={`fd-row fd-row--${f.st.kind}${inSession.has(f.id) ? ' is-tracked' : ''}`}
              onContextMenu={(e) => openMenu(e, f)}
              onClick={(e) => openMenu(e, f)}
              role="button" tabIndex={0} aria-haspopup="menu"
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ' || e.key === 'ContextMenu') openMenu(e, f); }}>
              <span className="fd-av">
                {f.avatar_url ? <img src={f.avatar_url} alt="" referrerPolicy="no-referrer" /> : (f.username?.[0]?.toUpperCase() || '?')}
                <i className="fd-dot" aria-hidden="true" />
              </span>
              <span className="fd-main">
                <span className="fd-name">{f.username}{studyTag(f.id) && <em className="fd-tag">{studyTag(f.id)}</em>}</span>
                <span className="fd-status">{f.st.text}</span>
              </span>
              {f.today != null && <span className="fd-count" title="Questions today"><b>{f.today}</b> today</span>}
              {unread.counts[f.id] > 0 && <span className="fd-unread">{unread.counts[f.id]}</span>}
              <span className="fd-more" aria-hidden="true">⋮</span>
            </div>
          </li>
        ))}
      </ul>

      {menu && (
        <div className="fd-ctx" role="menu" style={{ position: menu.fixed ? 'fixed' : undefined, zIndex: menu.fixed ? 1700 : undefined, left: Math.max(8, menu.x), top: menu.y }}>
          <div className="fd-ctx-head">{menu.friend.username}</div>
          {inSession.has(menu.friend.id) ? (
            <button type="button" role="menuitem" disabled>📘 Studying together</button>
          ) : invited.has(menu.friend.id) ? (
            <button type="button" role="menuitem" onClick={() => { cancelStudyRequest(menu.friend.id); setStudyMsg(''); setMenu(null); }}>✕ Withdraw study request</button>
          ) : (
            <button type="button" role="menuitem" onClick={() => requestStudy(menu.friend)}>
              📘 {study.session?.startedAt ? 'Invite to study session' : 'Send study request'}
            </button>
          )}
          <button type="button" role="menuitem" onClick={() => { setChatWith(menu.friend); setMenu(null); }}>💬 Message</button>
          <button type="button" role="menuitem" onClick={() => { setMenu(null); onClose?.(); onViewAll?.(); }}>👥 View all friends</button>
        </div>
      )}

      {chatWith && (
        <FriendChat
          me={user}
          friend={chatWith}
          liveToday={live.share ? live.friends[chatWith.id]?.today ?? null : null}
          onRead={unread.clear}
          onClose={() => { setChatWith(null); unread.refresh(); }}
        />
      )}
    </div>
  );
}
