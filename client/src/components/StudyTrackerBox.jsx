import { useEffect, useRef, useState } from 'react';
import { getToken, authFetch } from '../auth';
import { getTrackedFriend, onTrackedFriendChange, trackFriend, getSince, advanceSince, sinceValue, getTrackerView, setTrackerView } from '../studyTracker';
import { SERVER_URL } from '../serverUrl';
import { ANSWERED_EVENT, QUESTION_LENGTHS, setLiveShare } from '../liveQuestions';
import './StudyTrackerBox.css';

const POLL_MS = 5000;
const PRESENCE_MS = 15000;

/** "5m" / "2h 10m" */
const span = (ms) => {
  const m = Math.floor(ms / 60000);
  if (!Number.isFinite(m) || m < 1) return 'just now';
  return m < 60 ? `${m}m` : m < 60 * 24 ? `${Math.floor(m / 60)}h ${m % 60}m` : `${Math.floor(m / 1440)}d`;
};
const clock = (t) => new Date(t).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

/** The friend's presence line: online, what they're on, or when last seen. */
function presenceOf(p) {
  if (!p) return null;
  if (p.inMatch) return { kind: 'match', text: 'In a match', sub: p.gameMode ? String(p.gameMode).replace(/_/g, ' ') : null };
  if (p.online && p.studying?.label) {
    const what = [p.studying.label, p.studying.detail].filter(Boolean).join(' · ');
    const since = p.studying.since ? span(Date.now() - new Date(p.studying.since).getTime()) : null;
    return { kind: 'studying', text: 'Online · studying', sub: since && since !== 'just now' ? `${what} · ${since}` : what };
  }
  if (p.online) return { kind: 'online', text: 'Online', sub: 'Not studying right now' };
  const seen = p.lastSeen ? new Date(p.lastSeen).getTime() : 0;
  return { kind: 'offline', text: 'Offline', sub: seen ? `Last seen ${span(Date.now() - seen)}${span(Date.now() - seen) === 'just now' ? '' : ' ago'}` : null };
}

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

// Question lengths (see liveQuestions.js), shown under the totals so you can
// tell 40 one-liners from 40 full vignettes.
const LENGTH_ROWS = [
  { id: 'quick', icon: '⚡', label: 'Quick', hint: 'Rapid recall: Inner Circle Rapid Recall, Medworld Rapid, MedRx Rapid, HY Rapid' },
  { id: 'medium', icon: '📄', label: 'Medium', hint: 'Short vignettes: Medworld Concise, Inner Circle Clinical Application' },
  { id: 'long', icon: '📚', label: 'Long', hint: 'Full vignettes: Medworld Original, Inner Circle Challenge' },
];
const zeroKinds = () => ({ quick: 0, medium: 0, long: 0 });
const keepMax = (local, server) => {
  if (!server) return null;
  const out = zeroKinds();
  for (const k of QUESTION_LENGTHS) {
    const s = server[k] || 0;
    const l = local?.[k] || 0;
    out[k] = s < l && l - s <= 10 ? l : s;
  }
  return out;
};

/**
 * The Study Tracker: a small box in the top right of every page comparing
 * your questions today with one friend's, live. Opened from the friends
 * drop-down (right-click a friend → Study tracker); ✕ closes it.
 * Mounted once in main.jsx.
 */
export default function StudyTrackerBox() {
  const [friend, setFriend] = useState(getTrackedFriend);
  const [data, setData] = useState(null);   // { available, share, me, them, themShares, meKinds, themKinds }
  const [mini, setMini] = useState(false);
  const [busy, setBusy] = useState(false);
  const [view, setView] = useState(getTrackerView);     // 'start' | 'today'
  const [since, setSince] = useState(() => (friend ? getSince(friend.id) : null));
  const [presence, setPresence] = useState(null);
  const lastServerMe = useRef(0);
  const boxRef = useRef(null);
  const [pos, setPos] = useState(loadPos);
  const [dragging, setDragging] = useState(false);
  const drag = useRef(null);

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
  // Double-click the header: back to the default corner.
  const resetPos = (e) => {
    if (e.target.closest('button')) return;
    setPos(null);
    try { localStorage.removeItem(POS_KEY); } catch { /* private mode */ }
  };

  // A smaller window (or the box growing) must not push it off screen.
  useEffect(() => {
    if (!pos) return undefined;
    const fit = () => setPos(p => {
      if (!p) return p;
      const c = clampPos(p, boxRef.current);
      return c.x === p.x && c.y === p.y ? p : c;
    });
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, [pos === null, mini, friend?.id, Boolean(data)]); // eslint-disable-line react-hooks/exhaustive-deps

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
      // Running totals since the tracker opened (server counts only).
      if (j.share) {
        const mk = j.meKinds || null;
        const tk = f?.kinds || null;
        setSince(advanceSince(friend.id, {
          me: serverMe,
          them: f ? (f.today || 0) : null,
          me_quick: mk ? mk.quick || 0 : null, me_medium: mk ? mk.medium || 0 : null, me_long: mk ? mk.long || 0 : null,
          them_quick: tk ? tk.quick || 0 : null, them_medium: tk ? tk.medium || 0 : null, them_long: tk ? tk.long || 0 : null,
        }));
      }
      // Your own answers show at once (see the event below); the server
      // can lag a second behind, so never step backwards on the same day.
      setData(d => ({
        available: j.available !== false,
        share: Boolean(j.share),
        me: d && d.share && serverMe < d.me && d.me - serverMe <= 10 ? d.me : serverMe,
        them: f?.today || 0,
        themShares: Boolean(f),
        // null = the server doesn't keep the split yet (live-kinds-migration.sql).
        meKinds: keepMax(d?.meKinds, j.meKinds),
        themKinds: f?.kinds || null,
      }));
    } catch { /* keep last */ }
  };

  // Is the friend online, and what are they on? (Friends get the detail.)
  useEffect(() => {
    if (!friend) { setPresence(null); return undefined; }
    setPresence(null);
    let gone = false;
    const poll = async () => {
      const token = getToken();
      if (!token || document.hidden) return;
      try {
        const res = await fetch(`${SERVER_URL}/api/users/online-status`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body: JSON.stringify({ userIds: [friend.id] }),
        });
        const j = await res.json();
        if (!gone && res.ok) setPresence(j?.[friend.id] || null);
      } catch { /* keep last */ }
    };
    poll();
    const t = setInterval(poll, PRESENCE_MS);
    return () => { gone = true; clearInterval(t); };
  }, [friend?.id]);

  useEffect(() => {
    if (!friend) { setData(null); return undefined; }
    setData(null);
    setSince(getSince(friend.id));
    load.current();
    const t = setInterval(() => { if (!document.hidden) load.current(); }, POLL_MS);
    return () => clearInterval(t);
  }, [friend?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // Your count ticks the moment you answer, before the server hears of it.
  useEffect(() => {
    const on = (e) => setData(d => {
      if (!d) return d;
      const n = (typeof e.detail === 'object' ? e.detail?.n : e.detail) || 1;
      const kind = typeof e.detail === 'object' ? e.detail?.kind : null;
      const meKinds = d.meKinds && QUESTION_LENGTHS.includes(kind) ? { ...d.meKinds, [kind]: d.meKinds[kind] + n } : d.meKinds;
      return { ...d, me: d.me + n, meKinds };
    });
    window.addEventListener(ANSWERED_EVENT, on);
    return () => window.removeEventListener(ANSWERED_EVENT, on);
  }, []);

  if (!friend || !getToken()) return null;

  const turnOn = async () => {
    setBusy(true);
    try { await setLiveShare(true); await load.current(); } catch { /* stays */ }
    setBusy(false);
  };

  // Today's numbers, or the running totals since the tracker opened.
  const fromStart = view === 'start';
  const pick = (k, todayVal) => (fromStart ? sinceValue(since, k, todayVal) : todayVal);
  const me = pick('me', data?.me ?? 0);
  const them = pick('them', data?.them ?? 0);
  const meKinds = data?.meKinds ? Object.fromEntries(QUESTION_LENGTHS.map(k => [k, pick(`me_${k}`, data.meKinds[k] || 0)])) : null;
  const themKinds = data?.themKinds ? Object.fromEntries(QUESTION_LENGTHS.map(k => [k, pick(`them_${k}`, data.themKinds[k] || 0)])) : null;
  const ready = data && data.available && data.share && data.themShares;
  const total = Math.max(1, me + them);
  const lead = me === them ? 'Neck and neck' : me > them ? `You're ${me - them} ahead` : `${friend.username} is ${them - me} ahead`;
  const when = fromStart ? (since?.startedAt ? `since ${clock(since.startedAt)}` : 'since the start') : 'today';
  const pres = presenceOf(presence);
  const chooseView = (v) => { setView(v); setTrackerView(v); };

  return (
    <aside ref={boxRef} className={`stb${mini ? ' is-mini' : ''}${pos ? ' is-placed' : ''}${dragging ? ' is-dragging' : ''}`}
      style={pos ? { left: pos.x, top: pos.y } : undefined} aria-label={`Study tracker with ${friend.username}`}>
      <div className="stb-head" onPointerDown={onDragStart} onPointerMove={onDragMove} onPointerUp={onDragEnd} onPointerCancel={onDragEnd}
        onDoubleClick={resetPos} title="Drag to move · double-click to put it back">
        <span className="stb-title">📘 Study tracker</span>
        <span className="stb-btns">
          <button type="button" onClick={() => setMini(v => !v)} aria-label={mini ? 'Expand' : 'Minimise'} title={mini ? 'Expand' : 'Minimise'}>{mini ? '▢' : '–'}</button>
          <button type="button" onClick={() => trackFriend(null)} aria-label="Close study tracker" title="Close">✕</button>
        </span>
      </div>

      {pres && (
        <p className={`stb-pres is-${pres.kind}`} title={pres.sub || undefined}>
          <i className="stb-dot" aria-hidden="true" />
          <span className="stb-pres-t">{pres.text}</span>
          {pres.sub && !mini && <span className="stb-pres-s">{pres.sub}</span>}
        </p>
      )}

      {data && data.available && data.share && !mini && (
        <div className="stb-view" role="group" aria-label="Compare from">
          <button type="button" className={fromStart ? 'is-on' : ''} aria-pressed={fromStart} onClick={() => chooseView('start')}
            title={since?.startedAt ? `Counted from when you opened the tracker (${clock(since.startedAt)})` : 'Counted from when you opened the tracker'}>Since start</button>
          <button type="button" className={!fromStart ? 'is-on' : ''} aria-pressed={!fromStart} onClick={() => chooseView('today')}
            title="Counted from midnight">Today</button>
        </div>
      )}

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
              <p className="stb-lead">{lead} {when}</p>
              {meKinds && (
                <table className="stb-kinds" aria-label={`Questions ${when} by length`}>
                  <tbody>
                    {LENGTH_ROWS.map(r => {
                      const a = meKinds?.[r.id] || 0;
                      const b = themKinds?.[r.id] || 0;
                      return (
                        <tr key={r.id} title={r.hint}>
                          <td className={`stb-k-n is-me${a > b ? ' is-up' : ''}`}>{a}</td>
                          <th scope="row"><span aria-hidden="true">{r.icon}</span> {r.label}</th>
                          <td className={`stb-k-n${b > a ? ' is-up' : ''}`}>{themKinds ? b : '—'}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </>
          ) : (
            <p className="stb-note">{friend.username} hasn't turned on their live counter yet, so their count is hidden.</p>
          ))}
        </>
      )}
    </aside>
  );
}
