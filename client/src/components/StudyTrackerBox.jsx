import { setTrackerHidden, subscribeTrackerVisibility, trackerHidden } from '../trackerVisibility.mjs';
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { getToken, getCachedUser } from '../auth';
import { SERVER_URL } from '../serverUrl';
import { ANSWERED_EVENT, QUESTION_LENGTHS, useFriendsLive } from '../liveQuestions';
import { trackerRows } from '../studyTrackerRows.mjs';
import {
  useStudyTracker, openStudyTracker, sendStudyRequest, answerStudyRequest, cancelStudyRequest, leaveStudySession, restartStudySession,
} from '../studyTracker';
import { OPEN_STUDY_TRACKER } from './QuickMenu';
import './StudyTrackerBox.css';

const PRESENCE_MS = 15000;
const clock = (t) => new Date(t).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
const ordinal = (n) => `${n}${['th', 'st', 'nd', 'rd'][(n % 100 > 10 && n % 100 < 14) ? 0 : n % 10] || 'th'}`;

// Where the box sits once dragged ({ x, y } = its top-left, in px). Saved in
// this browser; null = the default top-right corner.
const POS_KEY = 'mv_study_tracker_pos_v1';
const MARGIN = 6;
function loadPos() {
  try {
    const p = JSON.parse(localStorage.getItem(POS_KEY) || 'null');
    return p && Number.isFinite(p.x) && Number.isFinite(p.y) ? p : null;
  } catch { return null; }
}
/** Keep the whole box on screen. */
function clampPos(p, el) {
  const w = el?.offsetWidth || 236;
  const h = el?.offsetHeight || 120;
  return {
    x: Math.round(Math.min(Math.max(MARGIN, p.x), Math.max(MARGIN, window.innerWidth - w - MARGIN))),
    y: Math.round(Math.min(Math.max(MARGIN, p.y), Math.max(MARGIN, window.innerHeight - h - MARGIN))),
  };
}

// Question lengths (see liveQuestions.js), so 40 one-liners and 40 full
// vignettes don't look the same.
const LENGTHS = [
  { id: 'quick', icon: '⚡', label: 'Quick', hint: 'Quick: rapid recall (MW Rapid, MedRx Rapid, Inner Circle Rapid Recall, HY Fun Rapid)' },
  { id: 'medium', icon: '📄', label: 'Medium', hint: 'Medium: short vignettes (CMS Concise, MW Concise, Inner Circle CA, HY Diseases, HY Pathology, HY Pharmacology)' },
  { id: 'long', icon: '📚', label: 'Long', hint: 'Long: full vignettes including CMS Forms and NBME' },
];

function Avatar({ p }) {
  return (
    <span className="stb-av">
      {p?.avatar_url ? <img src={p.avatar_url} alt="" referrerPolicy="no-referrer" /> : (p?.username?.[0]?.toUpperCase() || '?')}
    </span>
  );
}

/** Your friends who could be invited (not already in or asked). */
function InvitePicker({ me, session, onClose }) {
  const [friends, setFriends] = useState(null);
  const [busy, setBusy] = useState('');
  const [msg, setMsg] = useState('');
  useEffect(() => {
    if (!me?.id) { setFriends([]); return undefined; }
    let off = false;
    fetch(`${SERVER_URL}/api/friends/${me.id}`)
      .then(r => r.json())
      .then(d => { if (!off) setFriends((Array.isArray(d) ? d : []).map(f => (f.user_id === me.id ? f.friend : f.requester)).filter(Boolean)); })
      .catch(() => { if (!off) setFriends([]); });
    return () => { off = true; };
  }, [me?.id]);
  const taken = new Set([...(session?.members || []).map(m => m.id), ...(session?.invites || []).map(i => i.id)]);
  const list = (friends || []).filter(f => !taken.has(f.id));
  const invite = async (f) => {
    setBusy(f.id); setMsg('');
    const s = await sendStudyRequest(f.id);
    setBusy('');
    if (s.error) setMsg(s.error); else onClose();
  };
  return (
    <div className="stb-pick" role="dialog" aria-label="Invite a friend">
      <div className="stb-pick-head">
        <span>Invite a friend</span>
        <button type="button" onClick={onClose} aria-label="Close">✕</button>
      </div>
      {friends === null && <p className="stb-note">Loading…</p>}
      {friends && list.length === 0 && <p className="stb-note">{friends.length ? 'All your friends are already in or invited.' : 'Add friends first to study together.'}</p>}
      <ul>
        {list.map(f => (
          <li key={f.id}>
            <button type="button" disabled={Boolean(busy)} onClick={() => invite(f)}>
              <Avatar p={f} /> <span className="stb-pick-name">{f.username}</span>
              <em>{busy === f.id ? 'Sending…' : 'Invite'}</em>
            </button>
          </li>
        ))}
      </ul>
      {msg && <p className="stb-err">{msg}</p>}
    </div>
  );
}

// Two looks for a running session, picked with the ◐ button and kept in this
// browser: 'board' = everyone ranked; 'classic' = the original You vs friend
// face-off (big numbers, tug-of-war bar, quick/medium/long table).
const LOOK_KEY = 'mv_study_tracker_look';
const loadLook = () => { try { return localStorage.getItem(LOOK_KEY) === 'classic' ? 'classic' : 'board'; } catch { return 'board'; } };

/** The classic presence line for the friend you're up against. */
function presenceLine(p) {
  if (!p) return null;
  if (p.inMatch) return { kind: 'match', text: 'In a match', sub: p.gameMode ? String(p.gameMode).replace(/_/g, ' ') : null };
  if (p.online && p.idle) return { kind: 'idle', text: 'Idle', sub: p.studying?.label ? `Left ${p.studying.label} open` : 'Site open in the background' };
  if (p.online && p.studying?.label) return { kind: 'studying', text: 'Online · studying', sub: [p.studying.label, p.studying.detail].filter(Boolean).join(' · ') };
  if (p.online) return { kind: 'online', text: 'Online', sub: 'Not studying right now' };
  return { kind: 'offline', text: 'Offline', sub: null };
}

/**
 * The Study Tracker box (top right, every page). It appears when someone
 * sends you a study request (Accept / Decline) and, once a request is
 * accepted, compares everyone's questions since that moment, live. Anyone in
 * the session can invite another friend. Mounted once in main.jsx.
 */
export default function StudyTrackerBox() {
  const me = getCachedUser();
  return <Tracker key={me?.id} me={me} />;
}

function useTrackerPreference(userId, name) {
  const key = `mv_study_tracker_${name}:${userId}`;
  const [value, setValue] = useState(() => {
    try { return localStorage.getItem(key) === '1'; } catch { return false; }
  });
  const update = useCallback(next => {
    setValue(next);
    try { localStorage.setItem(key, next ? '1' : '0'); } catch { /* private mode */ }
  }, [key]);
  return [value, update];
}

function Tracker({ me }) {
  const st = useStudyTracker();
  const [mini, setMini] = useTrackerPreference(me?.id, 'mini');
  const [today, setToday] = useTrackerPreference(me?.id, 'today');
  const [shown, setShown] = useState(false);   // opened from the menu circle with no session
  const [picking, setPicking] = useState(false);
  const [busy, setBusy] = useState(false);
  const [presence, setPresence] = useState({});
  const [look, setLook] = useState(loadLook);
  const [mine, setMine] = useState(null);     // { count, kinds } shown ahead of the server
  const boxRef = useRef(null);
  const [pos, setPos] = useState(loadPos);
  const [dragging, setDragging] = useState(false);
  const drag = useRef(null);

  useEffect(() => {
    const show = () => {
      setTrackerHidden(me?.id, null);
      setMini(false);
      setShown(true);
      openStudyTracker();
    };
    window.addEventListener(OPEN_STUDY_TRACKER, show);
    return () => window.removeEventListener(OPEN_STUDY_TRACKER, show);
  }, [me?.id, setMini]);

  const session = st.session;
  const started = Boolean(session?.startedAt);
  const myId = me?.id;
  const hidden = useSyncExternalStore(subscribeTrackerVisibility, () => trackerHidden(myId, st));
  const visible = !hidden && Boolean(session || st.incoming.length || shown);
  const hide = () => {
    setShown(false);
    setPicking(false);
    setTrackerHidden(myId, st);
  };
  // Warm the daily snapshot on sign-in. Switching periods only changes the
  // refresh cadence, so it never clears results while a new poll is pending.
  const live = useFriendsLive(today && visible ? 5000 : 30000, Boolean(myId));
  const showingDay = today && live.ready;
  const period = today ? 'today' : started ? `since ${clock(session.startedAt)}` : '';
  const others = (session?.members || []).filter(m => m.id !== myId);
  const otherKey = others.map(m => m.id).sort().join(',');

  // Drag by the header (mouse, touch or pen). Buttons in the header still click.
  const onDragStart = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    if (e.target.closest('button')) return;
    const box = boxRef.current;
    if (!box) return;
    const r = box.getBoundingClientRect();
    drag.current = { dx: e.clientX - r.left, dy: e.clientY - r.top, id: e.pointerId };
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* old browser */ }
    setDragging(true);
    e.preventDefault();
  };
  const onDragMove = (e) => {
    const d = drag.current;
    if (!d || e.pointerId !== d.id) return;
    setPos(clampPos({ x: e.clientX - d.dx, y: e.clientY - d.dy }, boxRef.current));
  };
  const onDragEnd = (e) => {
    const d = drag.current;
    if (!d || e.pointerId !== d.id) return;
    drag.current = null;
    setDragging(false);
    setPos(p => {
      if (p) { try { localStorage.setItem(POS_KEY, JSON.stringify(p)); } catch { /* private mode */ } }
      return p;
    });
  };
  const resetPos = (e) => {
    if (e.target.closest('button')) return;
    setPos(null);
    try { localStorage.removeItem(POS_KEY); } catch { /* private mode */ }
  };
  useEffect(() => {
    if (!visible || !pos) return undefined;
    const fit = () => setPos(p => {
      if (!p) return p;
      const c = clampPos(p, boxRef.current);
      return c.x === p.x && c.y === p.y ? p : c;
    });
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [visible, pos === null, mini, today, showingDay, picking, look, session?.id, st.incoming.length]); // eslint-disable-line react-hooks/exhaustive-deps

  // Who in the session is online right now.
  useEffect(() => {
    if (!visible || !otherKey) { setPresence({}); return undefined; }
    let gone = false;
    const poll = async () => {
      const token = getToken();
      if (!token || document.hidden) return;
      try {
        const res = await fetch(`${SERVER_URL}/api/users/online-status`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body: JSON.stringify({ userIds: otherKey.split(',') }),
        });
        const j = await res.json();
        if (!gone && res.ok) setPresence(j || {});
      } catch { /* keep last */ }
    };
    poll();
    const t = setInterval(poll, PRESENCE_MS);
    return () => { gone = true; clearInterval(t); };
  }, [visible, otherKey]);

  // Your count ticks the moment you answer, before the server hears of it;
  // the server can lag a few seconds, so never step backwards.
  const serverMe = session?.members?.find(m => m.id === myId);
  useEffect(() => {
    setMine(m => {
      if (!serverMe) return null;
      const fresh = { count: serverMe.count, kinds: { ...serverMe.kinds }, since: session?.startedAt };
      // A restart moves startedAt: take the server's zeroed count at once.
      if (!m || m.since !== session?.startedAt || serverMe.count >= m.count || m.count - serverMe.count > 10) return fresh;
      return m;
    });
  }, [serverMe?.count, session?.id, session?.startedAt]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!started) return undefined;
    const on = (e) => setMine(m => {
      if (!m) return m;
      const n = (typeof e.detail === 'object' ? e.detail?.n : e.detail) || 1;
      const kind = typeof e.detail === 'object' ? e.detail?.kind : null;
      return { ...m, count: m.count + n, kinds: QUESTION_LENGTHS.includes(kind) ? { ...m.kinds, [kind]: (m.kinds[kind] || 0) + n } : m.kinds };
    });
    window.addEventListener(ANSWERED_EVENT, on);
    return () => window.removeEventListener(ANSWERED_EVENT, on);
  }, [started]);

  if (!getToken() || !st.loaded || !visible) return null;

  const act = async (fn) => { setBusy(true); await fn(); setBusy(false); };
  const members = started ? session.members : (me ? [me] : []);
  const rows = trackerRows(members, myId, mine?.since === session?.startedAt ? mine : null, today ? live : null);
  const hasScores = today ? showingDay && Boolean(session || shown) : started;
  const missingDaily = showingDay && started && rows.length < members.length;
  const top = Math.max(1, ...rows.map(r => r.count));
  const myRank = rows.findIndex(r => r.id === myId) + 1;
  let lead = '';
  if (started && rows.length === 2) {
    const [a, b] = [rows.find(r => r.id === myId), rows.find(r => r.id !== myId)];
    if (a && b) lead = a.count === b.count ? 'Neck and neck' : a.count > b.count ? `You're ${a.count - b.count} ahead` : `${b.username} is ${b.count - a.count} ahead`;
  } else if (started && rows.length > 2) {
    lead = rows[0].count === rows[1].count && myRank <= 2 ? 'Tied for the lead' : `You're ${ordinal(myRank)} of ${rows.length}`;
  }
  const waitingFor = (session?.invites || []).map(i => i.username);
  const switchLook = () => setLook(l => {
    const next = l === 'classic' ? 'board' : 'classic';
    try { localStorage.setItem(LOOK_KEY, next); } catch { /* private mode */ }
    return next;
  });
  // Classic look: you against the strongest of the others.
  const meRow = rows.find(r => r.id === myId) || { count: 0, kinds: {} };
  const rival = rows.find(r => r.id !== myId) || null;
  const rest = rows.filter(r => r.id !== myId && r !== rival);
  const classicLead = !rival ? '' : meRow.count === rival.count ? 'Neck and neck'
    : meRow.count > rival.count ? `You're ${meRow.count - rival.count} ahead` : `${rival.username} is ${rival.count - meRow.count} ahead`;
  const rivalPres = rival ? presenceLine(presence[rival.id]) : null;

  return (
    <aside ref={boxRef} className={`stb${mini ? ' is-mini' : ''}${pos ? ' is-placed' : ''}${dragging ? ' is-dragging' : ''}`}
      style={pos ? { left: pos.x, top: pos.y } : undefined} aria-label="Study tracker">
      <div className="stb-head" onPointerDown={onDragStart} onPointerMove={onDragMove} onPointerUp={onDragEnd} onPointerCancel={onDragEnd}
        onDoubleClick={resetPos} title="Drag to move · double-click to put it back">
        <span className="stb-title">{mini ? (today ? 'Today' : 'Session') : '📘 Study tracker'}</span>
        <span className="stb-btns">
          {started && !mini && (
            <button type="button" onClick={switchLook} aria-label="Switch tracker look"
              title={look === 'classic' ? 'Switch to the leaderboard look' : 'Switch to the classic look'}>◐</button>
          )}
          <button type="button" onClick={() => { setPicking(false); setMini(!mini); }} aria-label={mini ? 'Expand' : 'Minimise'} title={mini ? 'Expand' : 'Minimise'}>{mini ? '▢' : '–'}</button>
          <button type="button" onClick={hide}
            aria-label={started ? 'Hide tracker and keep counting' : 'Hide study tracker'}
            title={started ? 'Keep counting in the background. Rejoin from the Quick Menu.' : 'Hide study tracker'}>✕</button>
        </span>
      </div>

      {!mini && (session || shown) && (
        <div className="stb-period" role="group" aria-label="Count questions from">
          <button type="button" aria-pressed={!today} onClick={() => setToday(false)}>This session</button>
          <button type="button" aria-pressed={today} onClick={() => setToday(true)}>Today</button>
        </div>
      )}
      {today && (session || shown) && !showingDay && (
        <p className="stb-note">{live.loading ? 'Loading today…' : 'Daily totals unavailable'}</p>
      )}
      {mini && st.incoming.length > 0 && (
        <p className="stb-note">{st.incoming.length} study {st.incoming.length === 1 ? 'request' : 'requests'}</p>
      )}
      {!mini && st.incoming.map(r => (
        <div key={r.sessionId} className="stb-req" role="alert">
          <Avatar p={r.from} />
          <p>
            <b>{r.from?.username}</b> wants to study together
            {r.members.filter(n => n !== r.from?.username).length > 0 && <> with {r.members.filter(n => n !== r.from?.username).join(', ')}</>}.
            {session && <small> Accepting leaves your current session.</small>}
          </p>
          <div className="stb-req-btns">
            <button type="button" className="stb-on" disabled={busy} onClick={() => act(() => answerStudyRequest(r.sessionId, true))}>Accept</button>
            <button type="button" className="stb-off" disabled={busy} onClick={() => act(() => answerStudyRequest(r.sessionId, false))}>Decline</button>
          </div>
        </div>
      ))}

      {session && !started && !mini && (
        <p className="stb-note">
          Waiting for {waitingFor.join(', ') || 'a reply'} to accept. Counting starts when they do.
        </p>
      )}

      {hasScores && look === 'classic' && rival && (
        <>
          {!mini && rivalPres && (
            <p className={`stb-pres is-${rivalPres.kind}`} title={rivalPres.sub || undefined}>
              <i className="stb-dot" aria-hidden="true" />
              <span className="stb-pres-t">{rivalPres.text}</span>
              {rivalPres.sub && <span className="stb-pres-s">{rivalPres.sub}</span>}
            </p>
          )}
          <div className="stb-vs">
            <div className="stb-side is-me"><b>{meRow.count}</b><small>You</small></div>
            <span className="stb-x">vs</span>
            <div className="stb-side"><b>{rival.count}</b><small title={rival.username}>{rival.username}</small></div>
          </div>
          {!mini && (
            <>
              <div className="stb-bar" aria-hidden="true">
                <i className="stb-bar-me" style={{ width: `${(meRow.count / Math.max(1, meRow.count + rival.count)) * 100}%` }} />
              </div>
              <p className="stb-lead">{classicLead} <span>{period}</span></p>
              <table className="stb-kinds" aria-label="Questions by length">
                <tbody>
                  {LENGTHS.map(k => {
                    const a = meRow.kinds?.[k.id] ?? null;
                    const b = rival.kinds?.[k.id] ?? null;
                    return (
                      <tr key={k.id} title={k.hint}>
                        <td className={`stb-k-n is-me${a > b ? ' is-up' : ''}`}>{a ?? '—'}</td>
                        <th scope="row"><span aria-hidden="true">{k.icon}</span> {k.label}</th>
                        <td className={`stb-k-n${b > a ? ' is-up' : ''}`}>{b ?? '—'}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {rest.length > 0 && (
                <p className="stb-note stb-small">Also in: {rest.map(r => `${r.username} ${r.count}`).join(' · ')}</p>
              )}
              {waitingFor.length > 0 && <p className="stb-note stb-small">Invited: {waitingFor.join(', ')} (waiting)</p>}
            </>
          )}
        </>
      )}

      {hasScores && (look !== 'classic' || !rival) && (
        <>
          {!mini && lead && <p className="stb-lead">{lead} <span>{period}</span></p>}
          <ol className="stb-board">
            {(mini ? rows.slice(0, 3) : rows).map(r => {
              const p = presence[r.id];
              const on = r.id === myId || p?.online;
              const idle = r.id !== myId && p?.online && p?.idle && !p?.inMatch;
              const what = r.id === myId ? null : p?.inMatch ? 'In a match' : idle ? 'Idle' : p?.online && p?.studying?.label ? p.studying.label : p?.online ? 'Online' : 'Offline';
              return (
                <li key={r.id} className={r.id === myId ? 'is-me' : ''}>
                  <span className="stb-who" title={what || undefined}>
                    <i className={`stb-dot${on ? ' is-on' : ''}${idle ? ' is-idle' : ''}${p?.inMatch ? ' is-match' : ''}`} aria-hidden="true" />
                    <span className="stb-name">{r.id === myId ? 'You' : r.username}</span>
                    <b>{r.count}</b>
                  </span>
                  {!mini && (
                    <>
                      <span className="stb-meter" aria-hidden="true"><i style={{ width: `${(r.count / top) * 100}%` }} /></span>
                      <span className="stb-kinds-row">
                        {LENGTHS.map(k => <span key={k.id} title={k.hint}>{k.icon} {r.kinds?.[k.id] ?? '—'}</span>)}
                        {what && <em>{what}</em>}
                      </span>
                    </>
                  )}
                </li>
              );
            })}
          </ol>
          {!mini && waitingFor.length > 0 && <p className="stb-note stb-small">Invited: {waitingFor.join(', ')} (waiting)</p>}
        </>
      )}

      {!mini && missingDaily && (
        <p className="stb-note stb-small">Daily totals are visible only between friends who both share their counts.</p>
      )}
      {!mini && !session && shown && !st.incoming.length && !today && (
        <p className="stb-note">Not studying with anyone yet. Invite a friend: counting starts when they accept.</p>
      )}

      {(session || shown) && !mini && (
        <div className="stb-actions">
          <button type="button" className="stb-invite" onClick={() => setPicking(v => !v)}>＋ Invite</button>
          {(session?.invites || []).filter(i => i.from === myId).map(i => (
            <button key={i.id} type="button" className="stb-off" disabled={busy} onClick={() => act(() => cancelStudyRequest(i.id))}
              title={`Withdraw the request to ${i.username}`}>Cancel {i.username}</button>
          ))}
          {started && !today && (
            <button type="button" className="stb-off" disabled={busy} title="Reset everyone's count to 0 and start again from now"
              onClick={() => { if (confirm('Restart the counter? Everyone in this session goes back to 0.')) act(restartStudySession); }}>↻ Restart</button>
          )}
          {started && <button type="button" className="stb-off" disabled={busy} onClick={() => {
            if (confirm('Leave this study session? Your session count will be removed. Use × to hide the tracker and keep counting instead.')) {
              act(leaveStudySession);
            }
          }}>Leave</button>}
        </div>
      )}
      {!mini && picking && (session || shown) && <InvitePicker me={me} session={session} onClose={() => setPicking(false)} />}
      {st.error && !mini && <p className="stb-err">{st.error}</p>}
    </aside>
  );
}
