import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { getCachedUser } from '../auth';
import { SERVER_URL } from '../serverUrl';
import { useUnreadMessages } from '../liveQuestions';
import { useStudyTracker } from '../studyTracker';
import { useFriendRequests } from '../friendRequests';
import { useOverlayPrefs, setOverlayPref } from '../overlayPrefs';
import FriendsDropdown from './FriendsDropdown';
import FriendChat from './FriendChat';
import MessageToasts from './MessageToasts';
import './QuickMenu.css';

/**
 * The menu circle, on every page for signed-in students. Drag it anywhere
 * (the spot is kept in this browser; double-click puts it back). Tap it for:
 *   Friends        – the friends list (study requests, message, view all)
 *   Messages       – conversations, unread first
 *   Study tracker  – opens the Study Tracker box
 *   Flashcards     – opens the Flashcards box
 *   Tasks          – toggles the draggable Tasks button
 * Chats open inside the panel.
 */

export const OPEN_FLASHCARDS = 'mv-open-flashcards';
export const OPEN_STUDY_TRACKER = 'mv-open-study-tracker';

const POS_KEY = 'mv_quick_menu_pos_v1';
const SIZE = 42;
const MARGIN = 8;
const PANEL_W = 360;

function loadPos() {
  try {
    const p = JSON.parse(localStorage.getItem(POS_KEY) || 'null');
    return p && Number.isFinite(p.x) && Number.isFinite(p.y) ? p : null;
  } catch { return null; }
}
const clamp = (p) => ({
  x: Math.round(Math.min(Math.max(MARGIN, p.x), Math.max(MARGIN, window.innerWidth - SIZE - MARGIN))),
  y: Math.round(Math.min(Math.max(MARGIN, p.y), Math.max(MARGIN, window.innerHeight - SIZE - MARGIN))),
});
const defaultPos = () => clamp({ x: window.innerWidth - SIZE - 18, y: window.innerHeight - SIZE - 24 });

function Avatar({ p }) {
  return (
    <span className="fd-av">
      {p?.avatar_url ? <img src={p.avatar_url} alt="" referrerPolicy="no-referrer" /> : (p?.username?.[0]?.toUpperCase() || '?')}
    </span>
  );
}

/** Your conversations: friends with unread messages first. */
function Messages({ me, unread, onSelect }) {
  const [friends, setFriends] = useState(null);
  useEffect(() => {
    if (!me?.id) { setFriends([]); return undefined; }
    let off = false;
    fetch(`${SERVER_URL}/api/friends/${me.id}`)
      .then(r => r.json())
      .then(d => { if (!off) setFriends((Array.isArray(d) ? d : []).map(f => (f.user_id === me.id ? f.friend : f.requester)).filter(Boolean)); })
      .catch(() => { if (!off) setFriends([]); });
    return () => { off = true; };
  }, [me?.id]);
  const rows = (friends || []).slice().sort((a, b) =>
    (unread.counts[b.id] || 0) - (unread.counts[a.id] || 0) || (a.username || '').localeCompare(b.username || ''));
  return (
    <div className="fd" role="region" aria-label="Messages">
      <div className="fd-head"><span>Messages</span></div>
      <p className="fd-tip">Pick a friend to open your chat</p>
      <ul className="fd-list">
        {friends === null && <li className="fd-empty">Loading…</li>}
        {friends && !friends.length && <li className="fd-empty">Add friends to message them.</li>}
        {rows.map(f => (
          <li key={f.id}>
            <button type="button" className="fd-row qm-row" onClick={() => onSelect(f)}>
              <Avatar p={f} />
              <span className="fd-main">
                <span className="fd-name">{f.username}</span>
                <span className="fd-status">{unread.counts[f.id] ? `${unread.counts[f.id]} new` : 'Open chat'}</span>
              </span>
              {unread.counts[f.id] > 0 && <span className="fd-unread">{unread.counts[f.id]}</span>}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function QuickMenu() {
  const { pathname } = useLocation();
  const me = getCachedUser();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState('friends');
  const [chat, setChat] = useState(null);
  const [pos, setPos] = useState(() => loadPos() ? clamp(loadPos()) : defaultPos());
  const [dragging, setDragging] = useState(false);
  const drag = useRef(null);
  const unread = useUnreadMessages(20000);
  const study = useStudyTracker();
  const reqs = useFriendRequests(me);
  const prefs = useOverlayPrefs();

  const [viewport, setViewport] = useState(() => ({
    width: window.innerWidth, height: window.innerHeight, top: 0,
  }));
  // Stay on screen when the window changes size.
  useLayoutEffect(() => {
    const screen = window.visualViewport;
    const fit = () => {
      setViewport({
        width: window.innerWidth,
        height: screen?.height ?? window.innerHeight,
        top: screen?.offsetTop ?? 0,
      });
      setPos(p => loadPos() ? clamp(p) : defaultPos());
    };
    fit();
    window.addEventListener('resize', fit);
    screen?.addEventListener('resize', fit);
    screen?.addEventListener('scroll', fit);
    return () => {
      window.removeEventListener('resize', fit);
      screen?.removeEventListener('resize', fit);
      screen?.removeEventListener('scroll', fit);
    };
  }, []);

  const reply = (sender) => {
    setChat(sender);
    setTab('messages');
    setOpen(true);
  };
  const notifications = <MessageToasts onReply={reply} />;
  if (!me?.id || (pathname.startsWith('/admin') && !open)) return notifications;

  const toggleMenu = () => {
    setChat(null);
    setOpen(o => !o);
  };

  const onDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    drag.current = { id: e.pointerId, dx: e.clientX - pos.x, dy: e.clientY - pos.y, sx: e.clientX, sy: e.clientY, moved: false };
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* old browser */ }
  };
  const onMove = (e) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    if (!d.moved && Math.hypot(e.clientX - d.sx, e.clientY - d.sy) < 5) return;
    d.moved = true;
    setDragging(true);
    setPos(clamp({ x: e.clientX - d.dx, y: e.clientY - d.dy }));
  };
  const onUp = (e) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    setDragging(false);
    if (d.moved) {
      setPos(p => { try { localStorage.setItem(POS_KEY, JSON.stringify(p)); } catch { /* private mode */ } return p; });
    } else toggleMenu();
  };
  const resetPos = () => {
    try { localStorage.removeItem(POS_KEY); } catch { /* private mode */ }
    setPos(defaultPos());
  };

  const launch = (event) => { window.dispatchEvent(new Event(event)); setOpen(false); };
  const unreadTotal = Object.values(unread.counts).reduce((a, b) => a + b, 0);
  const badge = unreadTotal + reqs.requests.length + study.incoming.length;

  // Open the panel towards the roomier side of the circle.
  const right = pos.x + SIZE / 2 > viewport.width / 2;
  const below = pos.y + SIZE / 2 < viewport.top + viewport.height / 2;
  const width = Math.min(PANEL_W, viewport.width - 2 * MARGIN);
  const bottom = viewport.top + viewport.height;
  const start = Math.max(viewport.top + MARGIN, pos.y + SIZE + 10);
  const end = Math.min(bottom - MARGIN, pos.y - 10);
  const panelStyle = {
    left: Math.min(Math.max(MARGIN, right ? pos.x + SIZE - width : pos.x), viewport.width - width - MARGIN),
    width,
    ...(below ? { top: start, maxHeight: bottom - start - MARGIN }
      : { bottom: window.innerHeight - end, maxHeight: end - viewport.top - MARGIN }),
  };

  const TABS = [
    { id: 'friends', icon: '👥', label: 'Friends', count: reqs.requests.length },
    { id: 'messages', icon: '💬', label: 'Messages', count: unreadTotal },
    { id: 'study', icon: '📘', label: 'Study tracker', count: study.incoming.length, run: () => launch(OPEN_STUDY_TRACKER) },
    { id: 'cards', icon: '🃏', label: 'Flashcards', run: () => launch(OPEN_FLASHCARDS) },
    { id: 'tasks', icon: prefs.tasks ? '✅' : '◻️', label: 'Tasks', pressed: prefs.tasks,
      run: () => setOverlayPref('tasks', !prefs.tasks) },
  ];

  return (
    <>
      {notifications}
      <button type="button" className={`qm-fab${open ? ' is-open' : ''}${dragging ? ' is-dragging' : ''}`}
        style={{ left: pos.x, top: pos.y }}
        onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}
        onDoubleClick={resetPos}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleMenu(); } }}
        aria-expanded={open} aria-label={`Menu${badge ? `, ${badge} new` : ''}`}
        title="Menu · drag to move · double-click to put it back">
        <span className="qm-icon" aria-hidden="true">{open ? '✕' : '☰'}</span>
        {!open && badge > 0 && <b className="qm-badge">{badge > 99 ? '99+' : badge}</b>}
      </button>
      {open && (
        <div className="qm-panel" style={panelStyle} role="dialog" aria-label="Menu"
          onKeyDown={(e) => e.stopPropagation()} onKeyUp={(e) => e.stopPropagation()}>
          <nav className="qm-tabs">
            {TABS.map(t => (
              <button key={t.id} type="button" className={tab === t.id ? 'is-on' : ''}
                aria-pressed={t.run ? t.pressed : tab === t.id}
                title={t.id === 'tasks' ? 'Toggle floating Tasks button' : undefined}
                onClick={() => {
                  if (t.run) return t.run();
                  if (tab !== t.id) setChat(null);
                  setTab(t.id);
                }}>
                <span aria-hidden="true">{t.icon}</span>
                <small>{t.label}</small>
                {t.count > 0 && <b>{t.count}</b>}
              </button>
            ))}
          </nav>
          <div className="qm-body">
            {tab === 'friends'
              ? <FriendsDropdown inlineChat user={me} onClose={() => setOpen(false)} onViewAll={() => { window.location.href = '/dashboard?tab=friends'; }} />
              : chat
                ? <FriendChat key={chat.id} inline me={me} friend={chat} onRead={unread.clear}
                    onClose={() => { setChat(null); unread.refresh(); }} />
                : <Messages me={me} unread={unread} onSelect={setChat} />}
          </div>
          <div className="qm-prefs" role="group" aria-label="Show on screen">
            <span>Show on screen</span>
            <label><input type="checkbox" checked={prefs.cardCircle} onChange={e => setOverlayPref('cardCircle', e.target.checked)} /> Flashcards circle</label>
          </div>
        </div>
      )}
    </>
  );
}
