import { useEffect, useRef, useState } from 'react';
import { getToken, authFetch } from '../auth';
import { getTrackedFriend, onTrackedFriendChange, trackFriend } from '../studyTracker';
import { ANSWERED_EVENT, QUESTION_LENGTHS, setLiveShare } from '../liveQuestions';
import './StudyTrackerBox.css';

const POLL_MS = 5000;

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

  useEffect(() => {
    if (!friend) { setData(null); return undefined; }
    setData(null);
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

  const me = data?.me ?? 0;
  const them = data?.them ?? 0;
  const ready = data && data.available && data.share && data.themShares;
  const total = Math.max(1, me + them);
  const lead = me === them ? 'Neck and neck' : me > them ? `You're ${me - them} ahead` : `${friend.username} is ${them - me} ahead`;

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
              {data.meKinds && (
                <table className="stb-kinds" aria-label="Questions today by length">
                  <tbody>
                    {LENGTH_ROWS.map(r => {
                      const a = data.meKinds?.[r.id] || 0;
                      const b = data.themKinds?.[r.id] || 0;
                      return (
                        <tr key={r.id} title={r.hint}>
                          <td className={`stb-k-n is-me${a > b ? ' is-up' : ''}`}>{a}</td>
                          <th scope="row"><span aria-hidden="true">{r.icon}</span> {r.label}</th>
                          <td className={`stb-k-n${b > a ? ' is-up' : ''}`}>{data.themKinds ? b : '—'}</td>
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
