import StudyExport from './StudyExport';
import { Fragment, useState, useEffect, useRef, useCallback } from 'react';
import { getToken } from '../auth';
import { useStudyActivity } from '../studyPresence';
import { JOURNEY_SUBJECTS, JOURNEY_SECTIONS } from '../journeySubjects';
import { parseShortUrl, embedUrlStatic } from '../utils/shortEmbeds';
import ShortPlayer from './ShortPlayer';
import { getStarCount } from '../utils/journeyStars';
import './JourneyMode.css';
import { cachedImageMap, rememberImageMap } from '../utils/cachedImages';

import { SERVER_URL as SERVER } from '../serverUrl';

// Self-assessment offered on a level you've already completed. Deliberately
// phrased as revision states rather than grades — the score is already on the
// node; this is the bit a score can't tell you. Order is weakest first, which
// is also the order they render in. Keys must match the server's CHECK.
const JM_CONFIDENCE = [
  { key: 'needs_work',    label: 'Needs Work',    icon: '🔴' },
  { key: 'getting_there', label: 'Getting There', icon: '🟡' },
  { key: 'confident',     label: 'Confident',     icon: '🟢' },
];
/**
 * The six ratings a player gives a question under its explanation, offered
 * back as a way to replay a level: "just the ones I called a Knowledge Gap".
 * Weakest first, which is the order worth practising in. Keys must match the
 * server's CHECK on journey_question_ratings — and the labels match the
 * rating buttons, so the filter reads as the same vocabulary.
 */
const JOURNEY_RATING_PICKS = [
  { key: 'knowledge_gap',    label: 'Knowledge Gap',    icon: '🧠' },
  { key: 'careless_miss',    label: 'Careless Miss',    icon: '😅' },
  { key: 'lucky_guess',      label: 'Educational/Lucky Guess',      icon: '🍀' },
  { key: 'somewhat_know',    label: 'Somewhat Know',    icon: '🤔' },
  { key: 'fully_understood', label: 'Fully Understood', icon: '✅' },
  { key: 'long_term_memory', label: 'Long-term Memory', icon: '🗄️' },
  { key: 'unrated',          label: 'Not yet rated',    icon: '◻️' },
];

const ADMIN_KEY = 'usmle_admin_session';

// Admin-authenticated fetch — only ever used in editor mode (admin-only path).
function adminApi(path, options = {}) {
  return fetch(`${SERVER}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'x-admin-password': localStorage.getItem(ADMIN_KEY) || '',
      ...(options.headers || {}),
    },
  });
}

/**
 * Free practice's knowledge score, 0 to 1: the average of the ratings given,
 * where Knowledge Gap = 0, Lucky Guess = 0.25, Somewhat Know = 0.5,
 * Careless Miss = 0.75, Fully Understood = Long-term Memory = 1.
 * Red below 0.4, amber below 0.7, green from 0.7.
 */
function KnowledgeScore({ value, label }) {
  const v = Math.max(0, Math.min(1, Number(value) || 0));
  const tone = v >= 0.7 ? 'good' : v >= 0.4 ? 'mid' : 'low';
  return (
    <span
      className={`jm-kscore jm-kscore--${tone}`}
      title="Knowledge score: 0 = don't know it, 1 = know it fully (average of your ratings)"
    >
      {label && <span className="jm-kscore-label">{label}</span>}
      <span className="jm-kscore-bar" aria-hidden="true"><i style={{ width: `${Math.round(v * 100)}%` }} /></span>
      <b>{v.toFixed(2)}</b>
    </span>
  );
}

// Decorative compass rose for the map corner
function CompassRose() {
  return (
    <svg className="jm-compass" viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="50" cy="50" r="33" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 4" />
      <polygon points="50,6 55,45 50,50 45,45" fill="currentColor" />
      <polygon points="50,94 55,55 50,50 45,55" fill="currentColor" opacity="0.5" />
      <polygon points="6,50 45,45 50,50 45,55" fill="currentColor" opacity="0.5" />
      <polygon points="94,50 55,45 50,50 55,55" fill="currentColor" opacity="0.5" />
      <polygon points="22,22 46,46 50,50 44,44" fill="currentColor" opacity="0.3" />
      <polygon points="78,22 54,46 50,50 56,44" fill="currentColor" opacity="0.3" />
      <polygon points="22,78 46,54 50,50 44,56" fill="currentColor" opacity="0.3" />
      <polygon points="78,78 54,54 50,50 56,56" fill="currentColor" opacity="0.3" />
      <text x="50" y="20" textAnchor="middle" fontSize="11" fill="currentColor">N</text>
    </svg>
  );
}

// Last known per-subject progress, so the picker never opens blank. This is
// a copy of something the server owns, never the source of truth: it is shown
// for the moment before the request lands and overwritten by it. Everything is
// wrapped — a browser with storage blocked simply opens blank, as before.
const PROGRESS_CACHE = 'mr_journey_progress_v1:';

function readCachedProgress(username) {
  if (!username) return {};
  try {
    const raw = localStorage.getItem(PROGRESS_CACHE + username);
    const parsed = raw ? JSON.parse(raw) : null;
    return (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) ? parsed : {};
  } catch {
    return {};
  }
}

function writeCachedProgress(username, subjects) {
  if (!username) return;
  try {
    localStorage.setItem(PROGRESS_CACHE + username, JSON.stringify(subjects));
  } catch {
    /* storage full or blocked — the next visit just opens blank */
  }
}

export default function JourneyMode({
  username, onBack, onPlayLevel, journeyReentry, onReentryConsumed, onHome,
  editorMode = false,
  // Visual builder (editor only): draft panels + drag/edit/delete callbacks.
  editorElements = null, onElementMove, onElementText, onElementDelete,
  previewSubjectId = null,
  // Set when the player chose a route on the Story Menu card, which beats
  // the remembered habit for this visit.
  initialTrack = null,
}) {
  const [view,        setView]        = useState('subjects'); // 'subjects' | 'chapters' | 'levels'
  const [chapterIdx,  setChapterIdx]  = useState(0);          // which chapter the 'levels' view shows
  // The level just finished, so the map can open on IT rather than on
  // whatever comes next. Cleared the moment the player navigates by hand —
  // from then on the map goes back to opening where there is something to
  // play, which is the right answer to "I came here to study".
  const [justPlayed,  setJustPlayed]  = useState(null);
  const [subject,     setSubject]     = useState(null);       // entry from JOURNEY_SUBJECTS
  // Read by an in-flight track switch to tell whether the player is still on
  // the subject it was fetching for, without waiting on a re-render.
  const subjectIdRef = useRef(null);
  subjectIdRef.current = subject?.id ?? null;
  useStudyActivity(editorMode ? null : 'First Aid Journey', subject?.name || null, 'journey');
  /**
   * Which way through the Journey.
   *
   * 'full' is the Journey as it has always been and holds every question
   * written so far; 'rapid' is the shorter, more concise set. Same chapters,
   * same levels, same map — different questions, and progress kept apart, so
   * clearing a level the quick way does not mark it cleared the long way.
   *
   * Remembered per browser: which way you study is a habit, not a decision
   * to make again every time the page loads.
   */
  const [track, setTrack] = useState(() => {
    if (initialTrack === 'rapid' || initialTrack === 'full') return initialTrack;
    try { return localStorage.getItem('mv_journey_track') === 'rapid' ? 'rapid' : 'full'; }
    catch { return 'full'; }
  });
  const trackRef = useRef(track);
  trackRef.current = track;

  const [path,        setPath]        = useState(null);       // GET /api/journey/:subject response
  const [loading,     setLoading]     = useState(false);
  const [error,       setError]       = useState('');
  const [authExpired, setAuthExpired] = useState(false);
  const [confirmNode,  setConfirmNode]  = useState(null); // { kind, name, questionCount, bestPct, completed, levelKey, questionsUrl }
  const [confError,    setConfError]    = useState('');   // why a confidence rating failed to save
  // ── Attaching a link to a level from the map itself ───────────────────
  // Who may: the owner, by the password /admin stored in this browser, or a
  // signed-in moderator. The same pair the in-game picture authoring uses,
  // so holding admin permissions is enough either way.
  const [adminSession, setAdminSession] = useState(() => {
    try { return localStorage.getItem('usmle_admin_session'); } catch { return null; }
  });
  const [isModerator, setIsModerator] = useState(false);
  // The level's memory aid, while it is being edited. Null when the box is
  // closed; a string the moment it opens, so an author can clear one by
  // emptying it and saving.
  const [aidDraft, setAidDraft] = useState(null);
  const [aidBusy, setAidBusy]   = useState(false);
  const [aidError, setAidError] = useState('');
  // The author's link box, folded away until asked for. It is two inputs and
  // a button on a card that already carries the level's name, its score, a
  // confidence row, a memory aid, the order toggle and Play — open by default
  // it was the difference between a card that fits the screen and one that
  // does not.
  const [linksOpen, setLinksOpen] = useState(false);
  // A long mnemonic is shown three lines at a time. It is the content a
  // student came for, so it is not cut off for good — but at full length it
  // was the single tallest thing on the card.
  const [aidOpen, setAidOpen] = useState(false);
  const [linkDraft, setLinkDraft] = useState({ url: '', title: '' });
  const [linkBusy, setLinkBusy]   = useState(false);
  const [linkError, setLinkError] = useState('');
  useEffect(() => {
    const token = getToken();
    if (!token) { setIsModerator(false); return undefined; }
    let alive = true;
    fetch(`${SERVER}/api/me/permissions`, { headers: { Authorization: `Bearer ${token}` } })
      .then(r => (r.ok ? r.json() : null))
      .then(d => { if (alive) setIsModerator(!!d?.moderator); })
      .catch(() => {});   // fail closed: no flag, no controls
    return () => { alive = false; };
  }, []);
  const [videoModalOpen, setVideoModalOpen] = useState(false); // recommended-videos list, opened from the confirm card
  const [interstitial, setInterstitial] = useState(null); // null | { status: 'saving'|'complete'|'tryagain'|'save_failed', pct, threshold?, retryPayload? }
  const [bgUrl,       setBgUrl]       = useState(() => cachedImageMap('landing').journey_bg || null);       // admin-set backdrop (landing-images slot 'journey_bg')
  const [activeIds,   setActiveIds]   = useState(null);       // Set of active subject ids; null = not loaded → show all
  // { subjectId: { done, total } } for the picker's bars. Seeded from the
  // last visit so the cards open with the player's real figures instead of
  // appearing blank and filling in a moment later; the request below then
  // replaces it, usually before anyone notices. Keyed by username, so two
  // accounts sharing a browser never see each other's numbers.
  const [subjectProgress, setSubjectProgress] = useState(() => readCachedProgress(username));

  // Question order for a run: 'random' (the long-standing behaviour, kept as the
  // default) or 'sequential' — exactly as the level was authored. Stored per-user
  // in localStorage like the other player prefs (hints, highlight visibility), so
  // it sticks between sessions without needing a column on `users`.
  const [questionOrder, setQuestionOrder] = useState(() => {
    try { return localStorage.getItem('mr_journey_q_order') === 'sequential' ? 'sequential' : 'random'; }
    catch { return 'random'; }
  });
  function chooseQuestionOrder(v) {
    setQuestionOrder(v);
    try { localStorage.setItem('mr_journey_q_order', v); } catch {}
  }
  // Every play route (level, chapter boss, ultimate boss) funnels through the
  // confirm card, so tagging the URL here covers all three.
  const withOrder = (url) => `${url}${url.includes('?') ? '&' : '?'}order=${questionOrder}`;

  /**
   * Practising by what you said about a question last time.
   *
   * A level can be replayed as "just the ones I called a Knowledge Gap"
   * instead of the whole set — the point of rating them in the first place.
   * NOT remembered between levels: the default is always the whole level,
   * because a filter left on from an hour ago quietly shrinks every run
   * afterwards and looks like missing content.
   */
  const [ratingPick, setRatingPick] = useState('all');
  const [levelRatings, setLevelRatings] = useState(null);   // { counts, total, rated } | null

  /**
   * Campaign or free practice.
   *
   * 'campaign' is the Journey as built: the unlock chain decides what can be
   * tapped. 'free' asks the server for the map with the gates off and offers
   * practice by rating instead. Remembered per device, like the track —
   * which way someone studies is a habit, not a per-visit decision.
   */
  const [studyMode, setStudyMode] = useState(() => {
    try { return localStorage.getItem('mv_journey_mode') === 'free' ? 'free' : 'campaign'; }
    catch { return 'campaign'; }
  });
  const studyModeRef = useRef(studyMode);
  studyModeRef.current = studyMode;
  // Rating counts across the WHOLE subject, for the free-practice panel.
  const [ratingSummary, setRatingSummary] = useState(null);
  // Free practice: nothing on the map is gated, whatever the server says.
  const openAll = studyMode === 'free';
  // Every run goes out through here, so the question screen knows whether it
  // is free practice — where every question must be rated before moving on.
  const playLevel = (ctx) => onPlayLevel({ ...ctx, freePractice: studyModeRef.current === 'free' });
  // Bumped after a practice run: the answers just rated belong in different
  // buckets now, so the panel has to ask again.
  const [summaryNonce, setSummaryNonce] = useState(0);
  const withRating = (url) =>
    (ratingPick === 'all' ? url : `${url}${url.includes('?') ? '&' : '?'}rating=${ratingPick}`);

  // Admin-overridable UI text: { text_key: value }. Empty → every t() returns its default,
  // so with no overrides the page is byte-identical to the hardcoded version.
  const [overrides,   setOverrides]   = useState({});
  const [picker,      setPicker]      = useState(null);       // editor: inline editor target (text or chapter/level name)
  const [pickerBusy,  setPickerBusy]  = useState(false);
  const textDefaultsRef = useRef({});                         // text_key → default, recorded as t() renders
  const overridesRef    = useRef({});
  overridesRef.current  = overrides;

  // Custom panels: players fetch published ones; the editor passes its live draft.
  const [playerElements, setPlayerElements] = useState([]);
  const elements = editorMode ? (editorElements || []) : playerElements;
  const elementsLayerRef  = useRef(null);
  const dragRef           = useRef(null);
  const onElementMoveRef  = useRef(onElementMove);
  onElementMoveRef.current = onElementMove;

  // t(key, default): returns the admin override if present, else the original string.
  // Also records the default so the editor's "reset to default" can show/restore it.
  function t(key, def) {
    textDefaultsRef.current[key] = def;
    return Object.prototype.hasOwnProperty.call(overrides, key) ? overrides[key] : def;
  }
  // Edit-target attributes — only emitted in editor mode (normal render stays byte-identical).
  const ek = (key) => (editorMode ? { 'data-edit-key': key } : {});
  const en = (kind, id, label) =>
    (editorMode ? { 'data-edit-name': label, 'data-edit-kind': kind, 'data-edit-id': String(id) } : {});

  const frontierRef      = useRef(null);
  // Where to open a chapter's map. The frontier above is the next node in the
  // WHOLE subject, so it is usually in some other chapter — opening chapter 7
  // would scroll nowhere and land at the top. This one is always inside the
  // chapter being looked at.
  const scrollTargetRef  = useRef(null);
  const lastPlayedRef    = useRef(null); // { subject, levelKey, questionsUrl, levelLabel } — survives reentry for TRY AGAIN
  const onReentryConsumedRef = useRef(onReentryConsumed);
  onReentryConsumedRef.current = onReentryConsumed;

  useEffect(() => {
    fetch(`${SERVER}/api/landing-images`)
      .then(r => r.json())
      .then(d => { rememberImageMap('landing', d.images); setBgUrl(d.images?.journey_bg || null); })
      .catch(() => {}); // no backdrop → pure-parchment look
    fetch(`${SERVER}/api/game-settings`)
      .then(r => r.json())
      .then(d => { if (Array.isArray(d.journeyActiveSubjects)) setActiveIds(new Set(d.journeyActiveSubjects)); })
      .catch(() => {}); // on error every subject stays visible
    fetch(`${SERVER}/api/ui-text?page=journey`)
      .then(r => r.json())
      .then(d => setOverrides(d && typeof d === 'object' && !Array.isArray(d) ? d : {}))
      .catch(() => {}); // no overrides → hardcoded defaults
  }, []);

  const isActive = (id) => !activeIds || activeIds.has(id);

  // Per-subject level progress for the picker's bars. Signed-in only — an
  // anonymous visitor has no progress to show, and the cards render fine
  // without it, so a failure here is silent by design.
  useEffect(() => {
    const token = getToken();
    if (!token) return;
    let cancelled = false;
    fetch(`${SERVER}/api/journey/progress-summary`, { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json())
      .then(d => {
        if (cancelled || !d || typeof d.subjects !== 'object') return;
        setSubjectProgress(d.subjects);
        writeCachedProgress(username, d.subjects);
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, [username]);

  // The chapter list and level map take the SUBJECT's colour (the same rgb the
  // subject card uses), so Renal is water-blue, Cardiovascular red, and so on.
  // --jm-hi is a lighter tint of it for text and highlights on dark glass.
  const themeStyle = (() => {
    const rgb = subject?.rgb || '232, 176, 75';
    const [r, g, b] = rgb.split(',').map(n => parseInt(n, 10) || 0);
    const lift = (c) => Math.round(c + (255 - c) * 0.45);
    return { '--jm-subject-rgb': rgb, '--jm-hi': `rgb(${lift(r)}, ${lift(g)}, ${lift(b)})` };
  })();

  // Vivid admin backdrop with the parchment floating on top; absent → unchanged look
  const bgClass = bgUrl ? ' jm-screen--bg' : '';
  const bgLayer = bgUrl
    ? <div className="jm-bg" style={{ backgroundImage: `url(${bgUrl})` }} aria-hidden="true" />
    : null;

  // ── Switching Thorough ↔ Rapid, without the wait ────────────────────────
  //
  // Switching used to cost three things at once: the whole map vanished
  // behind a full-screen "Charting your journey…" spinner, it waited on the
  // server rebuilding the entire path from scratch, and then it dropped you
  // back on the chapter list even if you had been inside a chapter. For what
  // is, to the player, flipping a toggle.
  //
  // Now:
  //  - Every path fetched is kept, keyed by subject AND track, and the moment
  //    one track's map loads, the OTHER track's is fetched quietly behind it.
  //    So the first switch is normally already in memory, and is instant.
  //  - A cached map is shown at once and then refreshed in the background
  //    (stale-while-revalidate), so instant never means out of date for long.
  //  - With nothing cached, the current map stays on screen while the new one
  //    loads, and only the toggle says it is working.
  //  - You stay where you are. Chapters and levels are SHARED between the two
  //    tracks — only the questions, counts and progress differ — so the
  //    chapter you were in exists on the other side too.
  //
  // The cache cannot go stale in the way that would matter: progress is kept
  // per track, so playing Thorough never changes Rapid's map, and the track
  // you are actually playing is refetched by loadPath after every level.
  const pathCacheRef = useRef(new Map());
  const cacheKey = (subjId, trk, mode = studyModeRef.current) => `${subjId}:${trk}:${mode}`;
  const [trackSwitching, setTrackSwitching] = useState(false);

  // A bare fetch of one subject's map on one track. No state is touched, so
  // it is safe to fire and forget; the caller decides what to do with it.
  const fetchPathFor = useCallback(async (subjId, trk, mode = studyModeRef.current) => {
    const open = mode === 'free' ? '&open=1' : '';
    const res = await fetch(`${SERVER}/api/journey/${subjId}?track=${trk}${open}`, {
      headers: { Authorization: `Bearer ${getToken()}` },
    });
    if (res.status === 401) { const e = new Error('auth'); e.auth = true; throw e; }
    if (!res.ok) throw new Error(`Server error (${res.status})`);
    const data = await res.json();
    pathCacheRef.current.set(cacheKey(subjId, trk, mode), data);
    return data;
  }, []);

  // Warm the other track. Silent by design: a failure here only means the
  // switch will load normally rather than instantly.
  const prefetchOtherTrack = useCallback((subjId, trk) => {
    if (editorMode) return;
    const other = trk === 'rapid' ? 'full' : 'rapid';
    if (pathCacheRef.current.has(cacheKey(subjId, other))) return;
    fetchPathFor(subjId, other).catch(() => { /* loads normally on switch */ });
  }, [editorMode, fetchPathFor]);

  // Swap the map underneath whatever the player is looking at, keeping their
  // place. A chapter index past the end of the new map (it should not happen —
  // the chapters are shared — but a half-saved admin edit could do it) falls
  // back to the chapter list rather than rendering an empty chapter.
  const showPath = (data) => {
    setPath(data);
    const n = data?.chapters?.length || 0;
    setChapterIdx(i => {
      if (i >= n) { setView('chapters'); return 0; }
      return i;
    });
  };

  /**
   * Campaign ↔ free practice. The map itself has to come back from the
   * server, because which levels are open is decided there — doing it
   * client-side would leave the two answers free to disagree.
   */
  const pickStudyMode = (next) => {
    if (next === studyModeRef.current) return;
    studyModeRef.current = next;
    setStudyMode(next);
    try { localStorage.setItem('mv_journey_mode', next); } catch { /* private mode */ }
    setConfirmNode(null);
    setJustPlayed(null);
    if (!subject) return;
    const subjId = subject.id;
    const trk = trackRef.current;
    const cached = pathCacheRef.current.get(cacheKey(subjId, trk, next));
    // A cached map shows at once, but is always refreshed: ratings given since
    // it was fetched change what free practice shows as reviewed.
    if (cached) showPath(cached);
    else setTrackSwitching(true);
    fetchPathFor(subjId, trk, next)
      .then(data => { if (studyModeRef.current === next) showPath(data); })
      .catch(() => { /* leaves the current map up */ })
      .finally(() => { if (studyModeRef.current === next) setTrackSwitching(false); });
  };

  /**
   * A run drawn from the whole subject, filtered to one rating. Not a level,
   * so it records nothing — `isPractice` tells the reentry effect to skip
   * the completion POST the way a bonus round already does.
   */
  const startRatingPractice = (ratingKey, label) => {
    if (!subject) return;
    playLevel({
      subject,
      levelKey: null,
      questionsUrl: `${SERVER}/api/journey/practice?subject=${encodeURIComponent(subject.id)}`
        + `&track=${trackRef.current}&rating=${ratingKey}&limit=20`,
      questionOrder,
      levelLabel: `${label} · ${subject.label}`,
      isPractice: true,
    });
  };

  const pickTrack = (next) => {
    if (next === trackRef.current) return;
    trackRef.current = next;
    setTrack(next);
    try { localStorage.setItem('mv_journey_track', next); } catch { /* private mode */ }
    setConfirmNode(null);
    setJustPlayed(null);
    if (!subject) return;

    // Editor previews come from admin reads with no tracks; keep that path.
    if (editorMode) { loadPathRef.current?.(subject); return; }

    const subjId = subject.id;
    const cached = pathCacheRef.current.get(cacheKey(subjId, next));
    if (cached) showPath(cached);
    else setTrackSwitching(true);

    // Fresh either way — the cached copy is for speed, not for truth.
    fetchPathFor(subjId, next)
      .then(fresh => {
        // The player may have switched back, or left the subject, while this
        // was in flight. Only the request for what is on screen may land.
        if (trackRef.current !== next || subjectIdRef.current !== subjId) return;
        showPath(fresh);
      })
      .catch(err => {
        if (err?.auth) { setAuthExpired(true); return; }
        // A cached map is already showing, so a failed refresh costs nothing.
        // With nothing cached the old map is still up; say so plainly.
        if (!cached && trackRef.current === next) {
          setError('Could not switch to that question set. Check your connection.');
        }
      })
      .finally(() => { if (trackRef.current === next) setTrackSwitching(false); });
  };

  /**
   * The free-practice buckets for the subject on screen.
   *
   * Only in free practice, and only once a subject is open — the campaign
   * map never shows them, so fetching there would be work nobody asked for.
   * Cleared whenever the subject, track or mode changes so the counts can
   * never belong to a different set than the one being looked at.
   */
  useEffect(() => {
    if (editorMode || studyMode !== 'free' || !subject || !getToken()) { setRatingSummary(null); return undefined; }
    let live = true;
    fetch(`${SERVER}/api/journey/rating-summary?subject=${encodeURIComponent(subject.id)}&track=${track}`,
      { headers: { Authorization: `Bearer ${getToken()}` } })
      .then(r => (r.ok ? r.json() : null))
      .then(d => { if (live && d) setRatingSummary(d); })
      .catch(() => { /* the panel simply stays hidden */ });
    return () => { live = false; };
  }, [editorMode, studyMode, subject, track, summaryNonce]);

  const loadPath = useCallback(async (subj) => {
    setLoading(true);
    setError('');
    try {
      // Editor mode has no player token — build a faithful preview path from the
      // admin endpoints (same shape buildJourneyPath returns, minus progress).
      if (editorMode) {
        const data = await buildPreviewPath(subj.id);
        setPath(data);
        setSubject(subj);
        setView('chapters');
        setLoading(false);
        return data;
      }
      const trk = trackRef.current;
      const data = await fetchPathFor(subj.id, trk);
      setPath(data);
      setSubject(subj);
      setView('chapters');
      setLoading(false);
      // The map is up; now quietly fetch the other track's, so the first
      // Thorough ↔ Rapid switch is already in memory when it is pressed.
      prefetchOtherTrack(subj.id, trk);
      return data;
    } catch (err) {
      if (err?.auth) { setAuthExpired(true); setLoading(false); return null; }
      setError('Could not load the journey. Check your connection.');
    }
    setLoading(false);
    return null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editorMode, fetchPathFor, prefetchOtherTrack]);

  // pickTrack is declared above loadPath (it is used by the chooser, which
  // renders far below), so it reaches it through a ref rather than forcing a
  // reorder of two things that read better where they are.
  const loadPathRef = useRef(loadPath);
  loadPathRef.current = loadPath;

  // ----- Editor mode: preview-path builder + click-to-edit -----
  // Mirrors buildJourneyPath's output from admin reads so the preview renders the
  // real map (all nodes unlocked, no progress). Only called in editor mode.
  async function buildPreviewPath(subjectId) {
    const chRes  = await adminApi(`/admin/journey-chapters?subject=${encodeURIComponent(subjectId)}`);
    const chData = await chRes.json();
    const chapterRows = chData.chapters || [];

    let counts = { levels: {}, chapters: {}, bosses: {} };
    try {
      const cRes = await adminApi(`/admin/journey-counts?subject=${encodeURIComponent(subjectId)}`);
      if (cRes.ok) counts = await cRes.json();
    } catch { /* counts are cosmetic in preview */ }

    const chapters = [];
    for (const ch of chapterRows) {
      const lvRes  = await adminApi(`/admin/journey-levels?chapter_id=${ch.id}`);
      const lvData = await lvRes.json();
      const members = lvData.levels || [];
      if (members.length === 0) continue; // empty chapters don't appear on the real path
      const levels = members.map(l => ({
        level_key: l.id,
        name: l.name,
        question_count: counts.levels?.[l.id] || 0,
        completed: false,
        best_score_pct: 0,
        unlocked: true,
        video_url: l.video_url || null,
      }));
      const bossKey = `chapter:${ch.id}`;
      chapters.push({
        chapter: { id: ch.id, name: ch.name },
        levels,
        boss: {
          boss_key: bossKey,
          level_key: `boss:${ch.id}`,
          question_count: counts.bosses?.[bossKey] || 0,
          completed: false,
          best_score_pct: 0,
          unlocked: true,
          auto_skipped: false,
        },
      });
    }

    return {
      subject: subjectId,
      threshold: 50,
      chapters,
      ultimate: {
        boss_key: 'ultimate',
        level_key: 'boss:ultimate',
        question_count: counts.bosses?.['ultimate'] || 0,
        completed: false,
        best_score_pct: 0,
        unlocked: true,
        auto_skipped: false,
      },
      mastery: false,
    };
  }

  // Delegated click handler on the editor root: routes a click on a tagged element
  // to the right inline editor (UI-text key vs chapter/level name).
  function handleEditorClick(e) {
    const nameEl = e.target.closest('[data-edit-name]');
    if (nameEl) {
      e.preventDefault();
      e.stopPropagation();
      setPicker({
        type:  'name',
        kind:  nameEl.getAttribute('data-edit-kind'),
        id:    nameEl.getAttribute('data-edit-id'),
        label: nameEl.getAttribute('data-edit-name'),
        value: nameEl.getAttribute('data-edit-name'),
      });
      return;
    }
    const keyEl = e.target.closest('[data-edit-key]');
    if (keyEl) {
      e.preventDefault();
      e.stopPropagation();
      const key = keyEl.getAttribute('data-edit-key');
      const has = Object.prototype.hasOwnProperty.call(overridesRef.current, key);
      setPicker({
        type:    'text',
        textKey: key,
        value:   has ? overridesRef.current[key] : (textDefaultsRef.current[key] ?? keyEl.textContent),
        def:     textDefaultsRef.current[key] ?? keyEl.textContent,
        hasOverride: has,
      });
    }
  }

  async function savePicker() {
    if (!picker) return;
    setPickerBusy(true);
    try {
      if (picker.type === 'text') {
        const res = await adminApi('/admin/ui-text', {
          method: 'PUT',
          body: JSON.stringify({ page: 'journey', text_key: picker.textKey, value: picker.value }),
        });
        if (!res.ok) throw new Error('save failed');
        setOverrides(o => ({ ...o, [picker.textKey]: picker.value }));
        setPicker(null);
      } else {
        const endpoint = picker.kind === 'chapter' ? 'journey-chapters' : 'journey-levels';
        const res = await adminApi(`/admin/${endpoint}/${picker.id}`, {
          method: 'PUT',
          body: JSON.stringify({ name: picker.value }),
        });
        if (!res.ok) throw new Error('save failed');
        setPicker(null);
        if (subject) await loadPath(subject); // refresh names live
      }
    } catch {
      alert('Save failed — check your admin session and try again.');
    }
    setPickerBusy(false);
  }

  async function resetPicker() {
    if (!picker || picker.type !== 'text') return;
    setPickerBusy(true);
    try {
      const res = await adminApi('/admin/ui-text', {
        method: 'DELETE',
        body: JSON.stringify({ page: 'journey', text_key: picker.textKey }),
      });
      if (!res.ok) throw new Error('reset failed');
      setOverrides(o => { const n = { ...o }; delete n[picker.textKey]; return n; });
      setPicker(null);
    } catch {
      alert('Reset failed — check your admin session and try again.');
    }
    setPickerBusy(false);
  }

  // Inline editor popover — rendered inside each editor-mode screen root.
  function renderEditorPicker() {
    if (!editorMode || !picker) return null;
    return (
      <div className="jm-edit-overlay" onClick={() => !pickerBusy && setPicker(null)}>
        <div className="jm-edit-card" onClick={e => e.stopPropagation()}>
          <div className="jm-edit-head">
            {picker.type === 'name'
              ? `Edit ${picker.kind} name`
              : `Edit text · ${picker.textKey}`}
          </div>
          <textarea
            className="jm-edit-input"
            value={picker.value}
            autoFocus
            rows={2}
            onChange={e => setPicker(p => ({ ...p, value: e.target.value }))}
          />
          {picker.type === 'text' && (
            <div className="jm-edit-default">Default: “{picker.def}”</div>
          )}
          <div className="jm-edit-actions">
            <button className="jm-edit-save" disabled={pickerBusy} onClick={savePicker}>
              {pickerBusy ? 'Saving…' : 'Save'}
            </button>
            {picker.type === 'text' && picker.hasOverride && (
              <button className="jm-edit-reset" disabled={pickerBusy} onClick={resetPicker}>
                Reset to default
              </button>
            )}
            <button className="jm-edit-cancel" disabled={pickerBusy} onClick={() => setPicker(null)}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  const editorRootProps = editorMode ? { onClick: handleEditorClick } : {};

  // ----- Custom panels: drag mechanics (editor only) -----
  // Window-level listeners so a drag continues even if the pointer leaves the panel.
  const onPanelPointerMove = useCallback((e) => {
    const d = dragRef.current;
    if (!d) return;
    const dx = ((e.clientX - d.startX) / d.rect.width) * 100;
    const dy = ((e.clientY - d.startY) / d.rect.height) * 100;
    const x = Math.max(0, Math.min(100, d.startPosX + dx));
    const y = Math.max(0, Math.min(100, d.startPosY + dy));
    onElementMoveRef.current?.(d.id, x, y);
  }, []);
  const onPanelPointerUp = useCallback(() => {
    dragRef.current = null;
    window.removeEventListener('pointermove', onPanelPointerMove);
    window.removeEventListener('pointerup', onPanelPointerUp);
  }, [onPanelPointerMove]);
  const startPanelDrag = (e, el) => {
    const layer = elementsLayerRef.current;
    if (!layer) return;
    e.preventDefault();
    dragRef.current = {
      id: el.id ?? el._localId,
      startX: e.clientX, startY: e.clientY,
      startPosX: Number(el.pos_x) || 0, startPosY: Number(el.pos_y) || 0,
      rect: layer.getBoundingClientRect(),
    };
    window.addEventListener('pointermove', onPanelPointerMove);
    window.addEventListener('pointerup', onPanelPointerUp);
  };

  const renderPanel = (el) => {
    const id = el.id ?? el._localId;
    const style = { left: `${el.pos_x ?? 40}%`, top: `${el.pos_y ?? 40}%` };
    if (!editorMode) {
      return (
        <div key={id} className="jm-panel" style={style}>
          <div className="jm-panel-text">{el.text}</div>
        </div>
      );
    }
    return (
      <div key={id} className="jm-panel jm-panel--edit" style={style}>
        <div className="jm-panel-bar" onPointerDown={(e) => startPanelDrag(e, el)} title="Drag to move">
          <span className="jm-panel-grip" aria-hidden="true">⠿</span>
          <button
            className="jm-panel-del"
            title="Delete panel"
            onClick={() => onElementDelete?.(id)}
          >×</button>
        </div>
        <textarea
          className="jm-panel-input"
          value={el.text}
          placeholder="Panel text…"
          onChange={(e) => onElementText?.(id, e.target.value)}
        />
      </div>
    );
  };

  const renderElementsLayer = () => {
    // No layer at all when there's nothing to show and we're not editing →
    // player render stays byte-identical when a subject has no panels.
    if (!editorMode && elements.length === 0) return null;
    return (
      <div className={`jm-elements-layer${editorMode ? ' jm-elements-layer--edit' : ''}`} ref={elementsLayerRef}>
        {elements.map(renderPanel)}
      </div>
    );
  };

  // Open a chapter's map where the student actually is: their next level in
  // this chapter, or — if they have finished it — the last one they completed.
  // The same effect re-runs when `path` is replaced after a level is
  // completed, which is what puts the next level on screen afterwards.
  useEffect(() => {
    if (view !== 'levels' || !path) return;
    const target = scrollTargetRef.current || frontierRef.current;
    if (!target) return;
    const scroller = target.closest('.jm-path-scroll');
    if (!scroller) return;
    // Scroll ONLY the map's own scroller. scrollIntoView() walks every
    // scrollable ancestor on the way up — and an overflow:hidden box is still
    // scrollable programmatically, so the screen itself got nudged and took
    // the chapter header off the top with no scrollbar to bring it back.
    const t = target.getBoundingClientRect();
    const s = scroller.getBoundingClientRect();
    scroller.scrollTop += (t.top + t.height / 2) - (s.top + s.height / 2);
    // Belt and braces: if anything above has been scrolled (by this effect
    // before the fix, by a browser restoring a position, by an anchor jump),
    // put it back so the header is always on screen.
    for (let el = scroller.parentElement; el; el = el.parentElement) {
      if (el.scrollTop) el.scrollTop = 0;
    }
  }, [view, path, chapterIdx, justPlayed]);

  // Editor: jump straight to the requested subject's map so panels can be placed on it.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!editorMode || !previewSubjectId) return;
    // Already previewing this subject (e.g. drilled into a level map in text
    // mode): snap back to the chapter list — panels only render there.
    if (subject && subject.id === previewSubjectId) { setView('chapters'); return; }
    const subj = JOURNEY_SUBJECTS.find(s => s.id === previewSubjectId);
    if (subj) loadPath(subj);
  }, [editorMode, previewSubjectId]);

  // Player: fetch published panels for the open subject. Editor uses its draft
  // instead. Panels render on the CHAPTER LIST view (see renderElementsLayer
  // call sites) — the closest analog to the old all-at-once map.
  useEffect(() => {
    if (editorMode) return;
    if (view !== 'chapters' || !subject) { setPlayerElements([]); return; }
    let cancelled = false;
    fetch(`${SERVER}/api/journey-elements?subject=${encodeURIComponent(subject.id)}`)
      .then(r => r.json())
      .then(d => { if (!cancelled) setPlayerElements(Array.isArray(d.elements) ? d.elements : []); })
      .catch(() => { if (!cancelled) setPlayerElements([]); });
    return () => { cancelled = true; };
  }, [editorMode, view, subject]);

  // Re-entry after a journey game: POST completion, single source of truth for the refreshed path
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!journeyReentry) return;
    const reentry = journeyReentry; // local snapshot — App clears it on consume
    lastPlayedRef.current = {
      subject:     reentry.subject,
      levelKey:    reentry.levelKey,
      questionsUrl: reentry.questionsUrl,
      levelLabel:  reentry.levelLabel,
      wasMastery:  reentry.wasMastery,
      questionOrder: reentry.questionOrder,
    };
    onReentryConsumedRef.current();
    setJustPlayed(reentry.levelKey);

    // Which chapter does the just-played node live in? (-1 = ultimate boss /
    // unknown → land on the chapter list, which is where the ultimate lives)
    const chapterIndexForKey = (pathData, levelKey) => {
      if (!levelKey || levelKey === 'boss:ultimate') return -1;
      return (pathData?.chapters || []).findIndex(c =>
        c.boss?.level_key === levelKey || c.levels.some(l => l.level_key === levelKey));
    };
    const landOn = (pathData) => {
      // The chapter the level just played lives in, and no other. This used
      // to step forward to the next chapter when the one just finished had
      // nothing playable left, which meant the last level of a chapter was
      // the one level you never got to see yourself finish. The map opens on
      // the node that was just cleared instead; the chapter list is one press
      // away for anyone who wants to move on.
      const idx = chapterIndexForKey(pathData, reentry.levelKey);
      if (idx >= 0) { setChapterIdx(idx); setView('levels'); }
      else { setView('chapters'); }
    };

    if (reentry.pct === null) {
      // Quit mid-level: return to the same chapter's map, no POST
      loadPath(reentry.subject).then(data => { if (data) landOn(data); });
      return;
    }
    if (reentry.isPractice) {
      // A rating practice run is drawn from the whole subject, so there is no
      // one level it could have cleared: no POST, no progress, no unlock.
      // The ratings themselves may well have changed, so the panel is
      // refreshed — questions just re-rated belong in different buckets now.
      setSubject(reentry.subject);
      setSummaryNonce(n => n + 1);
      // In free practice a level's "done" comes from its ratings, which this
      // run has just changed — so the map is fetched again, not reused.
      if (studyModeRef.current === 'free') {
        landOn(path);
        loadPath(reentry.subject).then(data => { if (data) landOn(data); });
      } else {
        landOn(path);
      }
      return;
    }
    if (reentry.isBonus) {
      // Bonus rounds are a side reward, not a second progression track: no
      // POST to /api/journey/complete, no effect on progress/unlocks/mastery.
      // The path never changed, so land using what's already loaded rather
      // than refetching.
      setSubject(reentry.subject);
      landOn(path);
      setInterstitial({ status: 'bonus', pct: reentry.pct });
      return;
    }
    const pct = reentry.pct;
    setSubject(reentry.subject);
    landOn(path); // immediate best guess from the pre-play path (refined below)
    setInterstitial({ status: 'saving', pct });
    // POST is the single source of truth; loadPath only fires as fallback on POST failure
    fetch(`${SERVER}/api/journey/complete`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
      body: JSON.stringify({
        subject: reentry.subject.id, level_key: reentry.levelKey, score_pct: pct,
        seconds: reentry.seconds,   // active play time, for the activity log
        // Questions answered this attempt — Daily Activity counts them.
        questions: reentry.answered ?? null,
        // Which way through this was. The level_key stays the real level id
        // — videos, notes and images are all keyed by it — and the server
        // namespaces the progress row.
        track: reentry.track || trackRef.current,
        // Free practice: the map that comes back marks levels done by rating.
        open: studyModeRef.current === 'free',
      }),
    })
      .then(r => r.ok ? r.json() : Promise.reject(r.status))
      .then(data => {
        // Full Mastery fires only when the Ultimate Boss was just beaten AND mastery
        // flipped false→true this run (wasMastery captured pre-play survives the unmount)
        const justMastered = reentry.levelKey === 'boss:ultimate' && data.mastery && !reentry.wasMastery;
        setPath(data);
        landOn(data); // re-derive against the fresh path (indexes could shift)
        setInterstitial({
          status: justMastered ? 'mastery' : (data.passed ? 'complete' : 'tryagain'),
          pct,
          threshold: data.threshold || 50,
        });
      })
      .catch(() => {
        // Save failed: reload last-known path so the map isn't blank, show retry banner
        loadPath(reentry.subject).then(data => { if (data) landOn(data); });
        setInterstitial({
          status: 'save_failed',
          pct,
          retryPayload: {
            subject: reentry.subject.id, level_key: reentry.levelKey, score_pct: pct,
            seconds: reentry.seconds,
            questions: reentry.answered ?? null,
            // The retry must land on the same track the attempt was played on.
            track: reentry.track || trackRef.current,
            open: studyModeRef.current === 'free',
          },
        });
      });
  }, [journeyReentry]);

  const handleRetryPost = (payload) => {
    setInterstitial(prev => ({ ...prev, status: 'saving' }));
    fetch(`${SERVER}/api/journey/complete`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
      body: JSON.stringify(payload),
    })
      .then(r => r.ok ? r.json() : Promise.reject(r.status))
      .then(data => {
        const justMastered = payload.level_key === 'boss:ultimate' && data.mastery && !lastPlayedRef.current?.wasMastery;
        setPath(data);
        setInterstitial({
          status: justMastered ? 'mastery' : (data.passed ? 'complete' : 'tryagain'),
          pct: payload.score_pct,
          threshold: data.threshold || 50,
        });
      })
      .catch(() => {
        setInterstitial(prev => ({ ...prev, status: 'save_failed' }));
      });
  };

  // Out of the Journey in one press. The back button on each screen steps
  // up one level — level map to chapters to subjects to the story menu — so
  // leaving from the map took four presses to get somewhere that is one tap
  // from anywhere else in the app. Not shown in the admin's visual builder,
  // where navigating the site out from under the editor would lose the draft.
  const homeBtn = (onHome && !editorMode) ? (
    <button
      type="button"
      className="jm-home-btn"
      onClick={onHome}
      aria-label={t('nav.home', 'Dashboard')}
      title={t('nav.home', 'Dashboard')}
    >
      <span aria-hidden="true">⌂</span>
      <span className="jm-home-label">{t('nav.home', 'Dashboard')}</span>
    </button>
  ) : null;

  // ----- Guest gate: journey progress is per-account (editor mode bypasses it) -----
  if (!editorMode && (!getToken() || authExpired)) {
    return (
      <div className={`screen jm-screen${bgClass}`}>
        {bgLayer}
        <div className="jm-scroll-card">
          <span className="jm-scroll-icon">🚑</span>
          <h2 {...ek('gate.title')}>{t('gate.title', 'Sign in to begin your Journey')}</h2>
          <p {...ek('gate.subtitle')}>{t('gate.subtitle', 'Your progress through First Aid is saved to your account.')}</p>
          <button className="btn-start" onClick={onBack} {...ek('gate.back')}>{t('gate.back', '← Back')}</button>
        </div>
      </div>
    );
  }

  if (loading && !interstitial) {
    return (
      <div className={`screen jm-screen${bgClass}`}>
        {bgLayer}
        <div className="waiting-screen"><div className="spinner" /><p>{t('loading.text', 'Charting your journey…')}</p></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`screen jm-screen${bgClass}`}>
        {bgLayer}
        <div className="jm-scroll-card">
          <span className="jm-scroll-icon">🗺️</span>
          <h2 {...ek('error.title')}>{t('error.title', 'Lost the trail')}</h2>
          <p className="error-msg">{error}</p>
          {subject && <button className="btn-start" onClick={() => loadPath(subject)} {...ek('error.retry')}>{t('error.retry', 'Retry')}</button>}
          <button className="btn-secondary" onClick={() => { setError(''); setView('subjects'); }} {...ek('error.back')}>{t('error.back', '← Subjects')}</button>
        </div>
      </div>
    );
  }

  // ----- Subject select -----
  if (view === 'subjects') {
    return (
      <div className={`screen jm-screen${bgClass}${editorMode ? ' jm-editor' : ''}`} {...editorRootProps}>
        {bgLayer}
        <div className="jm-navbar">
          <button className="jm-back-btn" onClick={onBack} {...ek('subjects.back')}>{t('subjects.back', '← Back')}</button>
          {homeBtn}
        </div>
        <div className="jm-banner">
          <span className="jm-banner-flourish">⚕ ─────── ⚕</span>
          <h1 className="jm-title" {...ek('subjects.title')}>{t('subjects.title', 'First Aid Journey')}</h1>
          <StudyExport modes="journey,journey_boss" />
          <p className="jm-tagline" {...ek('subjects.tagline')}>{t('subjects.tagline', 'Choose a realm of medicine and chart your course')}</p>
        </div>
        <div className="jm-atlas">
          {JOURNEY_SECTIONS.map(sec => {
            // Deactivated subjects stay on the map, darkened and marked "Under
            // development", instead of vanishing. (The admin's journey editor
            // can still open them to build content.)
            const subjects = JOURNEY_SUBJECTS.filter(s => s.section === sec.id);
            return (
              <Fragment key={sec.id}>
                <div className="jm-section-header">
                  <span className="jm-section-fleur" aria-hidden="true">⚜</span>
                  <span className="jm-section-rule" aria-hidden="true" />
                  <h2 className="jm-section-title" {...ek(`section.${sec.id}`)}>{t(`section.${sec.id}`, sec.label)}</h2>
                  <span className="jm-section-rule" aria-hidden="true" />
                  <span className="jm-section-fleur" aria-hidden="true">⚜</span>
                </div>
                {subjects.length === 0 ? (
                  /* Mockup empty state for a fully admin-deactivated section
                     (previously the whole section silently vanished) */
                  <div className="jm-section-empty" {...ek(`section.${sec.id}.empty`)}>
                    {t(`section.${sec.id}.empty`, 'No subjects activated yet. Check back soon.')}
                  </div>
                ) : (
                  <div className="jm-subject-grid">
                    {subjects.map(s => {
                      const underDev = !isActive(s.id);
                      const prog = subjectProgress[s.id];
                      // Only once the totals are known AND there is something to
                      // complete — a bar reading 0/0 says nothing.
                      const hasProg = !!prog && prog.total > 0;
                      const pct = hasProg ? Math.round((prog.done / prog.total) * 100) : 0;
                      return (
                        <button
                          key={s.id}
                          className={`jm-subject-card${hasProg && pct === 100 ? ' jm-subject-card--done' : ''}${underDev ? ' jm-subject-card--dev' : ''}`}
                          disabled={underDev && !editorMode}
                          title={underDev ? `${s.label} is under development` : undefined}
                          onClick={() => loadPath(s)}
                          // The subject's own colour, fed to CSS once and used
                          // for the border, glow, icon and bar alike.
                          style={{ '--jm-subject-rgb': s.rgb }}
                        >
                          <span className="jm-subject-icon">{s.icon}</span>
                          <span className="jm-subject-label">{s.label}</span>
                          {underDev && <span className="jm-subject-dev">🔒 Under development</span>}
                          {hasProg && !underDev && (
                            <span className="jm-subject-progress">
                              <span className="jm-subject-bar" aria-hidden="true">
                                <span className="jm-subject-bar-fill" style={{ width: `${pct}%` }} />
                              </span>
                              <span className="jm-subject-prog-text">
                                {pct === 100 ? '✓ Complete' : `${prog.done} / ${prog.total} levels`}
                              </span>
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </Fragment>
            );
          })}
        </div>
        {renderEditorPicker()}
      </div>
    );
  }

  // ----- Pathway -----
  const threshold = path?.threshold || 50;
  const bonusThreshold = path?.bonus_threshold ?? 80;
  const chapters  = path?.chapters || [];
  const ultimate  = path?.ultimate;

  // Empty path: no chapters authored (or journey tables not migrated) — friendly, not an error
  if (chapters.length === 0 && !interstitial) {
    return (
      <div className={`screen jm-screen${bgClass}${editorMode ? ' jm-editor' : ''}`} {...editorRootProps}>
        {bgLayer}
        <div className="jm-scroll-card">
          <span className="jm-scroll-icon">{subject?.icon || '🗺️'}</span>
          <h2>{subject?.label}</h2>
          <p {...ek('empty.text')}>{t('empty.text', "This journey hasn't been charted yet — check back soon.")}</p>
          <button className="btn-start" onClick={() => setView('subjects')} {...ek('empty.back')}>{t('empty.back', '← Subjects')}</button>
        </div>
        {renderEditorPicker()}
      </div>
    );
  }

  // Progress counter: levels + bosses that actually require play (auto-skipped bosses excluded).
  // Free practice counts LEVELS reviewed (bosses are not rated), plus the
  // subject's knowledge score: the average of every rated question.
  let totalNodes = 0, doneNodes = 0, subjRated = 0, subjScoreSum = 0;
  for (const c of chapters) {
    totalNodes += c.levels.length;
    doneNodes  += c.levels.filter(l => l.completed).length;
    for (const l of c.levels) { subjRated += l.rating_rated || 0; subjScoreSum += l.rating_score_sum || 0; }
    if (!openAll && c.boss && !c.boss.auto_skipped) { totalNodes += 1; if (c.boss.completed) doneNodes += 1; }
  }
  if (!openAll && ultimate && !ultimate.auto_skipped) { totalNodes += 1; if (ultimate.completed) doneNodes += 1; }
  const subjScore = subjRated ? subjScoreSum / subjRated : null;

  // The frontier = first node that is unlocked but not completed (for auto-scroll + pulse)
  const frontierKey = (() => {
    for (const c of chapters) {
      for (const l of c.levels) {
        if (l.unlocked && !l.completed && l.question_count > 0) return l.level_key;
      }
      if (c.boss?.unlocked && !c.boss.completed && !c.boss.auto_skipped) return c.boss.level_key;
    }
    if (ultimate?.unlocked && !ultimate.completed && !ultimate.auto_skipped) return ultimate.level_key;
    return null;
  })();

  // The open chapter's own landing spot: its first playable-but-unfinished
  // node, else the last node finished in it. Null for a chapter that has
  // neither (nothing unlocked yet) — then the map opens at the top, which is
  // the only honest place for it.
  const chapterTargetKey = (() => {
    const c = chapters[chapterIdx];
    if (!c) return null;
    // Straight back from playing something in this chapter: that node, so the
    // map opens on the level that was just finished rather than on the next
    // one along. Only while it belongs to the chapter on screen — after that
    // the usual answer below is the right one.
    if (justPlayed && (c.boss?.level_key === justPlayed
        || c.levels.some(l => l.level_key === justPlayed))) {
      return justPlayed;
    }
    for (const l of c.levels) {
      if (l.unlocked && !l.completed && l.question_count > 0) return l.level_key;
    }
    if (c.boss?.unlocked && !c.boss.completed && !c.boss.auto_skipped) return c.boss.level_key;
    if (c.boss?.completed) return c.boss.level_key;
    const done = c.levels.filter(l => l.completed);
    return done.length ? done[done.length - 1].level_key : null;
  })();

  // Winding trail: nodes alternate left/right; a dashed hand-drawn segment leads into each node
  let slot = 0;
  let nodeCount = 0;
  const takeSide = () => (slot++ % 2 === 0 ? 'left' : 'right');

  // Connector segment leading INTO a node, colored by traversal state
  // (mockup: gold = passed, red = leads to the current node, dim = beyond)
  const trailSeg = (toSide, state = 'todo') => (
    <div className={`jm-trail-seg jm-trail-seg--${toSide} jm-trail-seg--${state}`} aria-hidden="true" />
  );

  // Either credential is accepted by the routes these calls reach. The
  // password is tried first because an owner who typed it is unambiguous,
  // but it is a value left in this browser by a past /admin login and the
  // server's password may well have changed since: when that happens every
  // write from here failed with 401 while the admin page, where the password
  // is typed afresh, kept working. So a rejected password is not the end of
  // it — the moderator token is tried next, and the stale password is thrown
  // away so it stops being offered.
  const tokenHeaders = () => {
    const token = getToken();
    return (token && isModerator) ? { Authorization: `Bearer ${token}` } : null;
  };
  const authorHeaders = () => {
    if (adminSession) return { 'x-admin-password': adminSession };
    return tokenHeaders();
  };
  const canEditLinks = !editorMode && (!!adminSession || !!tokenHeaders());

  // One request, with a second attempt on the other credential if the first
  // is refused.
  const authedFetch = async (url, options = {}) => {
    const first = authorHeaders();
    if (!first) return null;
    let res = await fetch(url, { ...options, headers: { ...(options.headers || {}), ...first } });
    if (res.status === 401 && adminSession) {
      const fallback = tokenHeaders();
      if (fallback) {
        res = await fetch(url, { ...options, headers: { ...(options.headers || {}), ...fallback } });
        if (res.ok) {
          // It was the password that was wrong, not the person.
          try { localStorage.removeItem('usmle_admin_session'); } catch { /* nothing to do */ }
          setAdminSession(null);
        }
      }
    }
    return res;
  };


  // One list, written to the open card and to the map behind it, so the
  // node's own video count agrees with what the card is showing.
  const applyLevelVideos = (levelKey, videos) => {
    setConfirmNode(n => (n && n.levelKey === levelKey ? { ...n, videos } : n));
    setPath(p => p && ({
      ...p,
      chapters: (p.chapters || []).map(c => ({
        ...c,
        levels: c.levels.map(l => (l.level_key === levelKey ? { ...l, videos } : l)),
      })),
    }));
  };

  const applyLevelAid = (levelKey, text) => {
    setConfirmNode(n => (n && n.levelKey === levelKey ? { ...n, memoryAid: text } : n));
    setPath(p => p && ({
      ...p,
      chapters: (p.chapters || []).map(c => ({
        ...c,
        levels: c.levels.map(l => (l.level_key === levelKey ? { ...l, memory_aid: text } : l)),
      })),
    }));
  };

  async function saveLevelAid() {
    if (!confirmNode || aidDraft === null) return;
    setAidBusy(true); setAidError('');
    try {
      const res = await authedFetch(`${SERVER}/api/journey-level-note/${confirmNode.levelKey}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: aidDraft }),
      });
      if (!res) { setAidError('Admin permissions required'); setAidBusy(false); return; }
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(res.status === 401
          ? 'Your saved admin password was not accepted — sign in again at /admin.'
          : (data.error || `Could not save (${res.status})`));
      }
      applyLevelAid(confirmNode.levelKey, data.memory_aid ?? null);
      setAidDraft(null);
    } catch (e) {
      setAidError(e.message || 'Could not save');
    }
    setAidBusy(false);
  }
  async function addLevelLink() {
    const url = linkDraft.url.trim();
    if (!url || !confirmNode) return;
    setLinkBusy(true); setLinkError('');
    try {
      const res = await authedFetch(`${SERVER}/admin/journey-level-videos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          level_id: confirmNode.levelKey,
          url,
          title: linkDraft.title.trim() || null,
          sort_order: (confirmNode.videos?.length || 0),
        }),
      });
      if (!res) { setLinkError('Admin permissions required'); setLinkBusy(false); return; }
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(res.status === 401
          ? 'Your saved admin password was not accepted — sign in again at /admin.'
          : (data.error || `Could not save (${res.status})`));
      }
      applyLevelVideos(confirmNode.levelKey, [
        ...(confirmNode.videos || []),
        { id: data.id, url: data.url, title: data.title },
      ]);
      setLinkDraft({ url: '', title: '' });
    } catch (e) {
      setLinkError(e.message || 'Could not save');
    }
    setLinkBusy(false);
  }

  async function removeLevelLink(id) {
    if (!confirmNode) return;
    setLinkBusy(true); setLinkError('');
    try {
      const res = await authedFetch(`${SERVER}/admin/journey-level-videos/${id}`, {
        method: 'DELETE',
      });
      if (!res) { setLinkError('Admin permissions required'); setLinkBusy(false); return; }
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(res.status === 401
          ? 'Your saved admin password was not accepted — sign in again at /admin.'
          : (data.error || `Could not remove (${res.status})`));
      }
      applyLevelVideos(confirmNode.levelKey,
        (confirmNode.videos || []).filter(v => v.id !== id));
    } catch (e) {
      setLinkError(e.message || 'Could not remove');
    }
    setLinkBusy(false);
  }

  const openConfirm = (node) => {
    setVideoModalOpen(false);
    setLinkError(''); setLinkDraft({ url: '', title: '' });
    setLinksOpen(false);
    setAidOpen(false);
    setAidDraft(null); setAidError('');
    setRatingPick('all');
    setLevelRatings(null);
    setConfirmNode(node);
    // How this player rated this level's questions, for the "practise what I
    // got wrong" row. Levels only — bosses are not rated. Fire and forget: a
    // failure (signed out, migration not run) simply means the row stays
    // hidden and the level plays whole, which is the old behaviour.
    if (node?.kind === 'level' && node.levelKey && getToken()) {
      fetch(`${SERVER}/api/journey/level-ratings?level_id=${encodeURIComponent(node.levelKey)}&track=${track}`,
        { headers: { Authorization: `Bearer ${getToken()}` } })
        .then(r => (r.ok ? r.json() : null))
        .then(d => { if (d && d.rated > 0) setLevelRatings(d); })
        .catch(() => {});
    }
  };
  const closeConfirm = () => { setVideoModalOpen(false); setConfirmNode(null); setConfError(''); };

  // Save the student's self-rated confidence for a completed level. Optimistic:
  // the card and the node update immediately, and a failure rolls both back —
  // a rating that silently didn't stick is worse than one that visibly didn't.
  async function setConfidence(levelKey, value) {
    const previous = confirmNode?.confidence ?? null;
    // Tapping the current rating again clears it.
    const next = previous === value ? null : value;
    setConfError('');
    setConfirmNode(c => (c ? { ...c, confidence: next } : c));
    setPath(p => p && ({
      ...p,
      chapters: p.chapters.map(ch => ({
        ...ch,
        levels: ch.levels.map(l => (l.level_key === levelKey ? { ...l, confidence: next } : l)),
      })),
    }));
    try {
      const res = await fetch(`${SERVER}/api/journey/confidence`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
        // subject is the JOURNEY_SUBJECTS object here, not an id — every other
        // call in this file sends subject.id, and sending the object would
        // stringify to "[object Object]" and save under a subject that the
        // subject-scoped read can never match.
        body: JSON.stringify({ subject: subject.id, level_key: levelKey, confidence: next }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.ok === false) {
        // Say WHY. The rollback below restores the previous state, which on its
        // own is indistinguishable from the button simply not working.
        throw new Error(
          data.needs_migration
            ? 'Not set up yet — run the journey_level_confidence migration in schema.sql.'
            : (data.error || `Couldn’t save (HTTP ${res.status}).`)
        );
      }
    } catch (err) {
      setConfError(err.message || 'Couldn’t save.');
      setConfirmNode(c => (c ? { ...c, confidence: previous } : c));
      setPath(p => p && ({
        ...p,
        chapters: p.chapters.map(ch => ({
          ...ch,
          levels: ch.levels.map(l => (l.level_key === levelKey ? { ...l, confidence: previous } : l)),
        })),
      }));
    }
  }

  const renderLevelNode = (l, li) => {
    const side       = takeSide();
    const showSeg    = nodeCount > 0;
    nodeCount += 1;
    const empty      = l.question_count === 0;
    const isFrontier = l.level_key === frontierKey;
    const isTarget   = l.level_key === chapterTargetKey;
    // A locked level opens too. It cannot be played — the card hides the
    // play controls and says why — but "what is in here, and is there
    // anything to watch first" is a fair question to ask before you have
    // earned it. A level with no questions at all still has nothing to
    // show, so it stays shut.
    const tappable   = !empty;
    const stars      = l.completed ? getStarCount(l.best_score_pct) : 0;
    const cls = [
      'jm-node', 'jm-node--level',
      !l.unlocked && !openAll ? 'jm-node--locked' : '',
      l.completed ? 'jm-node--done' : '',
      isFrontier ? 'jm-node--frontier' : '',
      empty ? 'jm-node--empty' : '',
      // Self-rated confidence tints a completed node so weak areas are
      // findable at a glance. Only on completed levels — it is the only place
      // it can be set, and an unrated node keeps the normal "done" look.
      l.completed && l.confidence ? `jm-node--conf-${l.confidence}` : '',
    ].join(' ');
    const segState = l.completed ? 'done' : isFrontier ? 'current' : 'todo';
    const hasBonus = (l.bonus_question_count || 0) > 0;
    return (
      <Fragment key={l.level_key}>
        {showSeg && trailSeg(side, segState)}
        <div
          className={`jm-node-row jm-node-row--${side}`}
          ref={(el) => {
            if (isFrontier) frontierRef.current = el;
            if (isTarget) scrollTargetRef.current = el;
          }}
        >
          <button
            className={cls}
            disabled={!tappable}
            onClick={editorMode ? undefined : () => openConfirm({
              kind: 'level', name: l.name, questionCount: l.question_count,
              bestPct: l.best_score_pct, completed: l.completed,
              levelKey: l.level_key,
              unlocked: l.unlocked || openAll,
              memoryAid: l.memory_aid || null,
              videos: l.videos || [],
              questionsUrl: `${SERVER}/api/journey-questions?level_id=${l.level_key}&track=${track}`,
              bonusQuestionCount: l.bonus_question_count || 0,
              bonusUnlocked: !!l.bonus_unlocked,
              confidence: l.confidence || null,
            })}
          >
            <span className="jm-node-face">
              {!l.unlocked && !openAll ? '🔒' : (li + 1)}
            </span>
            {l.completed && <span className="jm-node-badge" aria-hidden="true">✓</span>}
            {/* Earned, not just authored: a star only shows once THIS player's
                best score has cleared the bonus threshold, so it reads as a
                reward rather than an ad for content they can't reach yet. */}
            {hasBonus && l.bonus_unlocked && <span className="jm-node-bonus-badge" aria-hidden="true">⭐</span>}
          </button>
          <div className="jm-node-caption">
            <span className="jm-node-name" {...en('level', l.level_key, l.name)}>{l.name}</span>
            {/* Free practice counts a level done by rating, not score, so it
                shows how many questions are rated as known instead of stars. */}
            {openAll && !empty && typeof l.rating_total === 'number' ? (
              <span className="jm-node-review">
                <span className={`jm-node-known${l.completed ? ' is-done' : ''}`} title="Questions you have rated in this level">
                  {l.completed ? '✓ Fully reviewed' : `${l.rating_rated || 0}/${l.rating_total} reviewed`}
                </span>
                {l.rating_score != null && <KnowledgeScore value={l.rating_score} />}
              </span>
            ) : l.completed && <span className="jm-node-stars">{'★'.repeat(stars)}{'☆'.repeat(Math.max(0, 3 - stars))}</span>}
            {empty && <span className="jm-node-tag" {...ek('tag.uncharted')}>{t('tag.uncharted', 'Uncharted')}</span>}
          </div>
        </div>
      </Fragment>
    );
  };

  const renderBossNode = (boss, label, big, labelKey) => {
    const side       = big ? 'center' : takeSide();
    const showSeg    = nodeCount > 0;
    nodeCount += 1;
    // A chapter without a boss renders nothing here, rather than a node
    // standing in for one that does not exist.
    if (!boss) return null;
    const isFrontier = boss.level_key === frontierKey;
    const isTarget   = boss.level_key === chapterTargetKey;
    const tappable   = (boss.unlocked || openAll) && !boss.auto_skipped && boss.question_count > 0;
    const stars      = boss.completed ? getStarCount(boss.best_score_pct) : 0;
    const cls = [
      'jm-node', big ? 'jm-node--ultimate' : 'jm-node--boss',
      !boss.unlocked && !openAll ? 'jm-node--locked' : '',
      boss.completed ? 'jm-node--done' : '',
      isFrontier ? 'jm-node--frontier' : '',
      boss.auto_skipped ? 'jm-node--skipped' : '',
    ].join(' ');
    const segState = (boss.completed || boss.auto_skipped) ? 'done' : isFrontier ? 'current' : 'todo';
    return (
      <Fragment key={boss.level_key}>
        {showSeg && trailSeg(side, segState)}
        <div
          className={`jm-node-row jm-node-row--${side}`}
          ref={(el) => {
            if (isFrontier) frontierRef.current = el;
            if (isTarget) scrollTargetRef.current = el;
          }}
        >
          <button
            className={cls}
            disabled={!tappable}
            onClick={editorMode ? undefined : () => openConfirm({
              kind: big ? 'ultimate' : 'boss', name: label, questionCount: boss.question_count,
              bestPct: boss.best_score_pct, completed: boss.completed,
              levelKey: boss.level_key,
              unlocked: boss.unlocked || openAll,
              questionsUrl: `${SERVER}/api/boss-questions?subject=${subject?.id}&boss_key=${boss.boss_key}`,
            })}
          >
            <span className="jm-node-face">
              {boss.auto_skipped ? '💨' : (!boss.unlocked && !openAll) ? '🔒' : big ? '👑' : '💀'}
            </span>
            {boss.completed && <span className="jm-node-badge" aria-hidden="true">✓</span>}
          </button>
          <div className="jm-node-caption">
            <span className="jm-node-name" {...(labelKey ? ek(labelKey) : {})}>{label}</span>
            {boss.auto_skipped && <span className="jm-node-tag" {...ek('tag.bypassed')}>{t('tag.bypassed', 'BYPASSED')}</span>}
            {boss.completed && <span className="jm-node-stars">{'★'.repeat(stars)}{'☆'.repeat(Math.max(0, 3 - stars))}</span>}
          </div>
        </div>
      </Fragment>
    );
  };

  // Per-chapter progress stats (same computation the old inline banner used).
  // In free practice: levels fully reviewed, and the chapter's knowledge
  // score weighted by how many questions each level has rated.
  const chapterStats = (c) => {
    if (openAll) {
      const chTotal = c.levels.length;
      const chDone = c.levels.filter(l => l.completed).length;
      const rated = c.levels.reduce((n, l) => n + (l.rating_rated || 0), 0);
      const sum = c.levels.reduce((n, l) => n + (l.rating_score_sum || 0), 0);
      return { chTotal, chDone, chComplete: chTotal > 0 && chDone === chTotal, chScore: rated ? sum / rated : null };
    }
    const countsBoss = !!c.boss && !c.boss.auto_skipped;
    const chTotal = c.levels.length + (countsBoss ? 1 : 0);
    const chDone  = c.levels.filter(l => l.completed).length
                  + (countsBoss && c.boss.completed ? 1 : 0);
    return { chTotal, chDone, chComplete: chTotal > 0 && chDone === chTotal };
  };

  // Shared overlays (confirm / interstitial / celebration / editor picker),
  // rendered inside whichever of the two views below is active
  const overlays = (
    <>

      {confirmNode && (() => {
        // eslint-disable-next-line no-unused-vars
        const nodeLocked = confirmNode.unlocked === false;
        return (
        <div className="jm-confirm-overlay" onClick={closeConfirm}>
          <div className="jm-confirm-card" onClick={e => e.stopPropagation()}>
            {/* The seal was decoration in the corner of the card. It is the
                one thing up there, in the place a close button goes, so it is
                the close button — tapping outside the card and the Cancel
                button at the bottom both still work, this just means the
                obvious target does the obvious thing. */}
            <button
              type="button"
              className="jm-confirm-seal"
              onClick={closeConfirm}
              aria-label="Close and go back to the levels"
              title="Back to the levels"
            >✕</button>
            <span className="jm-confirm-kind">
              {confirmNode.kind === 'ultimate' ? '👑 Ultimate Boss' : confirmNode.kind === 'boss' ? '💀 Chapter Boss' : '🎯 Level'}
            </span>
            <h3 className="jm-confirm-name">{confirmNode.name}</h3>
            <div className="jm-confirm-stats">
              <span>{confirmNode.questionCount} question{confirmNode.questionCount === 1 ? '' : 's'}</span>
              {confirmNode.bestPct > 0 && <span>Best: {confirmNode.bestPct}%</span>}
            </div>
            {nodeLocked ? (
              <p className="jm-confirm-locked">
                🔒 Locked — clear an earlier level in this chapter to open it.
              </p>
            ) : openAll ? (
              // Nothing is waiting to be unlocked in free practice, so
              // promising a threshold here would describe a rule that is not
              // running. Scores are still kept — the level still counts as
              // cleared — it just is not the key to anything.
              <p className="jm-confirm-threshold">🎯 Free practice — rate every question as you go. The level is fully reviewed once every question has a rating, and its knowledge score (0 = don't know it, 1 = know it fully) is the average of those ratings.</p>
            ) : (
              <p className="jm-confirm-threshold">Pass with ≥{threshold}% to unlock the next {confirmNode.kind === 'level' ? 'level' : 'stage'}</p>
            )}

            {/* Self-rated confidence, on completed levels only — before you've
                played it you have nothing to rate. Purely descriptive: it
                colours the node on the map so weak areas are easy to find
                again, and never affects progress, unlocks or scoring. */}
            {confirmNode.completed && confirmNode.kind === 'level' && (
              <div className="jm-confirm-conf">
                <span className="jm-confirm-conf-label">How well do you know this?</span>
                <div className="jm-conf-row" role="group" aria-label="Your confidence on this level">
                  {JM_CONFIDENCE.map(c => (
                    <button
                      key={c.key}
                      type="button"
                      className={`jm-conf-btn jm-conf-btn--${c.key}${confirmNode.confidence === c.key ? ' is-on' : ''}`}
                      aria-pressed={confirmNode.confidence === c.key}
                      onClick={() => setConfidence(confirmNode.levelKey, c.key)}
                      title={confirmNode.confidence === c.key ? 'Tap again to clear' : c.label}
                    >
                      <span aria-hidden="true">{c.icon}</span> {c.label}
                    </button>
                  ))}
                </div>
                {confError && <span className="jm-conf-error">{confError}</span>}
              </div>
            )}

            {/* How to remember it. Shown to everybody when there is one —
                it is the reason the box exists — and editable in place by
                anyone who can write to the bank. Above the play button on
                purpose: it is meant to be read before the level, not found
                afterwards. */}
            {(confirmNode.memoryAid || (canEditLinks && confirmNode.kind === 'level')) && (
              <div className="jm-aid">
                <span className="jm-aid-head">
                  <span aria-hidden="true">🧠</span> How to remember this
                </span>

                {aidDraft === null ? (
                  <>
                    {confirmNode.memoryAid ? (
                      <>
                        <p className={`jm-aid-text${aidOpen ? ' is-open' : ''}`}>
                          {confirmNode.memoryAid}
                        </p>
                        {/* Only worth offering when there is more to see. */}
                        {confirmNode.memoryAid.length > 110 && (
                          <button
                            type="button"
                            className="jm-aid-more"
                            onClick={() => setAidOpen(o => !o)}
                          >{aidOpen ? 'Show less' : 'Show more'}</button>
                        )}
                      </>
                    ) : <p className="jm-aid-empty">Nothing here yet.</p>}
                    {canEditLinks && confirmNode.kind === 'level' && (
                      <button
                        type="button"
                        className="jm-aid-edit"
                        onClick={() => { setAidError(''); setAidDraft(confirmNode.memoryAid || ''); }}
                      >{confirmNode.memoryAid ? 'Edit' : '+ Add one'}</button>
                    )}
                  </>
                ) : (
                  <>
                    <textarea
                      className="jm-aid-input"
                      value={aidDraft}
                      disabled={aidBusy}
                      rows={4}
                      placeholder="A mnemonic, a rule of thumb, the thing that makes it stick…"
                      onChange={e => setAidDraft(e.target.value)}
                    />
                    <div className="jm-aid-actions">
                      <button
                        type="button"
                        className="btn-secondary jm-aid-save"
                        disabled={aidBusy}
                        onClick={saveLevelAid}
                      >{aidBusy ? 'Saving…' : 'Save'}</button>
                      <button
                        type="button"
                        className="jm-aid-cancel"
                        disabled={aidBusy}
                        onClick={() => { setAidDraft(null); setAidError(''); }}
                      >Cancel</button>
                    </div>
                  </>
                )}
                {aidError && <span className="jm-aid-error">{aidError}</span>}
              </div>
            )}

            {/* Practise by what you said last time. Only once this player has
                actually rated something here — on a fresh level there is
                nothing to filter by and the row would be six dead buttons. */}
            {!nodeLocked && levelRatings && (
              <div className="jm-confirm-ratings">
                <span className="jm-confirm-order-label">Which questions</span>
                <div className="jm-rating-row" role="group" aria-label="Which questions">
                  <button
                    type="button"
                    className={`jm-rating-btn${ratingPick === 'all' ? ' jm-rating-btn--on' : ''}`}
                    aria-pressed={ratingPick === 'all'}
                    onClick={() => setRatingPick('all')}
                  >All <span>{levelRatings.total}</span></button>
                  {JOURNEY_RATING_PICKS.map(r => {
                    const n = levelRatings.counts?.[r.key] || 0;
                    if (!n) return null;   // nothing rated that way: no button to press
                    return (
                      <button
                        key={r.key}
                        type="button"
                        className={`jm-rating-btn jm-rating-btn--${r.key}${ratingPick === r.key ? ' jm-rating-btn--on' : ''}`}
                        aria-pressed={ratingPick === r.key}
                        onClick={() => setRatingPick(r.key)}
                      >{r.icon} {r.label} <span>{n}</span></button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Question order — read at PLAY time, so switching here applies to
                this run without reopening the card. */}
            {!nodeLocked && (
            <div className="jm-confirm-order">
              <span className="jm-confirm-order-label" {...ek('confirm.orderLabel')}>
                {t('confirm.orderLabel', 'Question order')}
              </span>
              <div className="jm-order-toggle" role="group" aria-label="Question order">
                <button
                  type="button"
                  className={`jm-order-btn${questionOrder === 'sequential' ? ' jm-order-btn--on' : ''}`}
                  aria-pressed={questionOrder === 'sequential'}
                  onClick={() => chooseQuestionOrder('sequential')}
                  {...ek('confirm.orderInOrder')}
                >{t('confirm.orderInOrder', '📖 In order')}</button>
                <button
                  type="button"
                  className={`jm-order-btn${questionOrder === 'random' ? ' jm-order-btn--on' : ''}`}
                  aria-pressed={questionOrder === 'random'}
                  onClick={() => chooseQuestionOrder('random')}
                  {...ek('confirm.orderRandom')}
                >{t('confirm.orderRandom', '🎲 Random')}</button>
              </div>
            </div>
            )}
            {confirmNode.videos?.length > 0 && (
              <button
                type="button"
                className="btn-secondary jm-confirm-video-btn"
                onClick={() => setVideoModalOpen(true)}
                {...ek('confirm.watchVideos')}
              >{t('confirm.watchVideos', `📺 Watch Recommended Video${confirmNode.videos.length === 1 ? '' : 's'}`)}</button>
            )}
            {!nodeLocked && (
            <button
              className="btn-start jm-confirm-play"
              onClick={() => {
                playLevel({
                  subject,
                  levelKey:    confirmNode.levelKey,
                  questionsUrl: withRating(withOrder(confirmNode.questionsUrl)),
                  // "In order" means as AUTHORED — which covers the A/B/C/D
                  // order too, not just the question sequence. SoloGame
                  // otherwise reshuffles the options on every appearance.
                  questionOrder,
                  levelLabel:  confirmNode.name,
                  wasMastery:  !!path?.mastery, // pre-play snapshot → drives Full Mastery flip
                });
                closeConfirm();
              }}
              {...ek('confirm.play')}
            >{t('confirm.play', '▶ PLAY')}</button>
            )}

            {/* Bonus is level-only (kind check) and only worth showing once
                the admin has actually authored some. */}
            {!nodeLocked && confirmNode.kind === 'level' && confirmNode.bonusQuestionCount > 0 && (
              confirmNode.bonusUnlocked ? (
                <button
                  type="button"
                  className="btn-secondary jm-confirm-bonus-btn"
                  onClick={() => {
                    playLevel({
                      subject,
                      levelKey:    confirmNode.levelKey,
                      questionsUrl: withOrder(`${confirmNode.questionsUrl}&bonus=1`),
                      questionOrder,
                      levelLabel:  `⭐ ${confirmNode.name} — Bonus`,
                      wasMastery:  !!path?.mastery,
                      isBonus:     true,
                    });
                    closeConfirm();
                  }}
                  {...ek('confirm.bonusPlay')}
                >{t('confirm.bonusPlay', `⭐ Play ${confirmNode.bonusQuestionCount} Bonus Question${confirmNode.bonusQuestionCount === 1 ? '' : 's'}`)}</button>
              ) : (
                <p className="jm-confirm-bonus-locked" {...ek('confirm.bonusLocked')}>
                  {t('confirm.bonusLocked',
                    `⭐ Score over ${bonusThreshold}% to unlock ${confirmNode.bonusQuestionCount} bonus question${confirmNode.bonusQuestionCount === 1 ? '' : 's'}`)}
                </p>
              )
            )}

            {/* Attaching a link without leaving the map. Shown only to
                someone who can write one, and on levels — a boss card has no
                level id to hang a video on. It works on a locked level too,
                which is often exactly when the reading gets added. */}
            {canEditLinks && confirmNode.kind === 'level' && !linksOpen && (
              <button
                type="button"
                className="jm-linkbox-open"
                onClick={() => setLinksOpen(true)}
              >
                🔗 Links on this level
                {confirmNode.videos?.length > 0 && ` (${confirmNode.videos.length})`}
              </button>
            )}
            {canEditLinks && confirmNode.kind === 'level' && linksOpen && (
              <div className="jm-linkbox">
                <span className="jm-linkbox-head">
                  Links on this level
                  <button
                    type="button"
                    className="jm-linkbox-close"
                    onClick={() => setLinksOpen(false)}
                    aria-label="Close the link box"
                  >✕</button>
                </span>
                {(confirmNode.videos || []).length > 0 && (
                  <ul className="jm-linkbox-list">
                    {confirmNode.videos.map(v => (
                      <li key={v.id || v.url}>
                        <span className="jm-linkbox-url" title={v.url}>{v.title || v.url}</span>
                        {v.id && (
                          <button
                            type="button"
                            className="jm-linkbox-del"
                            disabled={linkBusy}
                            onClick={() => removeLevelLink(v.id)}
                            title="Take this link off the level"
                          >✕</button>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
                <input
                  className="jm-linkbox-input"
                  type="url"
                  placeholder="Paste a YouTube, Shorts, TikTok or Reels link"
                  value={linkDraft.url}
                  disabled={linkBusy}
                  onChange={e => setLinkDraft(d => ({ ...d, url: e.target.value }))}
                  onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addLevelLink(); } }}
                />
                <input
                  className="jm-linkbox-input"
                  type="text"
                  placeholder="Title (optional)"
                  value={linkDraft.title}
                  disabled={linkBusy}
                  onChange={e => setLinkDraft(d => ({ ...d, title: e.target.value }))}
                  onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addLevelLink(); } }}
                />
                <button
                  type="button"
                  className="btn-secondary jm-linkbox-add"
                  disabled={linkBusy || !linkDraft.url.trim()}
                  onClick={addLevelLink}
                >{linkBusy ? 'Saving…' : '+ Add link'}</button>
                {linkError && <span className="jm-linkbox-error">{linkError}</span>}
              </div>
            )}

          </div>
        </div>
        );
      })()}

      {videoModalOpen && confirmNode?.videos?.length > 0 && (
        <div className="jm-video-modal-overlay" onClick={() => setVideoModalOpen(false)}>
          <div className="jm-video-modal-card" onClick={e => e.stopPropagation()}>
            <div className="jm-video-modal-head">
              <h3 {...ek('confirm.watchVideosTitle')}>{t('confirm.watchVideosTitle', '📺 Recommended Videos')}</h3>
              <button
                type="button"
                className="jm-video-modal-close"
                onClick={() => setVideoModalOpen(false)}
                aria-label="Close"
              >✕</button>
            </div>
            <p className="jm-confirm-video-msg" {...ek('confirm.watchVideosMsg')}>
              {t('confirm.watchVideosMsg', 'Watch these before answering the questions.')}
            </p>
            <div className="jm-video-modal-list">
              {confirmNode.videos.map(v => {
                const parsed = parseShortUrl(v.url);
                // A Short, a TikTok and a Reel are all 9:16; a normal YouTube
                // video is not. The url is the only thing that says which,
                // which is why the parser now carries it.
                const vertical = !!parsed.vertical;
                const src = parsed.error ? null : embedUrlStatic(parsed.platform, parsed.video_id);
                return (
                  <div className="jm-video-modal-item" key={v.id}>
                    {v.title && <p className="jm-video-modal-item-title">{v.title}</p>}
                    {parsed.platform === 'youtube' && !parsed.error ? (
                      // Our controls instead of YouTube's — see ShortPlayer.
                      <ShortPlayer
                        videoId={parsed.video_id}
                        vertical={vertical}
                        title={v.title || 'Recommended video'}
                      />
                    ) : src ? (
                      <div className={`jm-confirm-video-frame${vertical ? ' jm-confirm-video-frame--vertical' : ''}`}>
                        <iframe
                          src={src}
                          title={v.title || 'Recommended video'}
                          frameBorder="0"
                          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      </div>
                    ) : (
                      <a
                        className="jm-confirm-video-link"
                        href={v.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >▶ Open the video</a>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {interstitial && (
        <div className="jm-interstitial-overlay">
          <div className="jm-interstitial-card">
            {interstitial.status === 'saving' && (
              <>
                <div className="spinner" />
                <p className="jm-interstitial-msg">{t('inter.saving', 'Saving progress…')}</p>
              </>
            )}
            {interstitial.status === 'complete' && (
              <>
                <span className="jm-interstitial-icon">⭐</span>
                <h2 className="jm-interstitial-heading" {...ek('inter.complete.title')}>{t('inter.complete.title', 'Level Complete!')}</h2>
                <p className="jm-interstitial-score">
                  {interstitial.pct}%{' '}
                  <span className="jm-interstitial-stars">
                    {'★'.repeat(getStarCount(interstitial.pct))}
                    {'☆'.repeat(Math.max(0, 3 - getStarCount(interstitial.pct)))}
                  </span>
                </p>
                <button className="btn-start" onClick={() => setInterstitial(null)} {...ek('inter.continue')}>{t('inter.continue', 'Continue')}</button>
              </>
            )}
            {interstitial.status === 'bonus' && (
              <>
                <span className="jm-interstitial-icon">⭐</span>
                <h2 className="jm-interstitial-heading" {...ek('inter.bonus.title')}>{t('inter.bonus.title', 'Bonus Round Complete!')}</h2>
                {/* No stars, no pass/fail language — bonus doesn't grade you,
                    it's just a treat for having already passed. */}
                <p className="jm-interstitial-score">{interstitial.pct}% correct</p>
                <button className="btn-start" onClick={() => setInterstitial(null)} {...ek('inter.bonus.continue')}>{t('inter.bonus.continue', 'Continue')}</button>
              </>
            )}
            {interstitial.status === 'tryagain' && (
              <>
                <span className="jm-interstitial-icon">⚔</span>
                <h2 className="jm-interstitial-heading" {...ek('inter.tryagain.title')}>{t('inter.tryagain.title', 'Not quite…')}</h2>
                <p className="jm-interstitial-score">{interstitial.pct}% — need {interstitial.threshold}% to pass</p>
                <button
                  className="btn-start"
                  onClick={() => { setInterstitial(null); playLevel(lastPlayedRef.current); }}
                  {...ek('inter.retry')}
                >{t('inter.retry', 'Retry Level')}</button>
                <button className="btn-secondary" onClick={() => setInterstitial(null)} {...ek('inter.backmap')}>{t('inter.backmap', 'Back to Map')}</button>
              </>
            )}
            {interstitial.status === 'save_failed' && (
              <>
                <span className="jm-interstitial-icon">⚠</span>
                <h2 className="jm-interstitial-heading" {...ek('inter.savefail.title')}>{t('inter.savefail.title', 'Score not saved')}</h2>
                <p className="jm-interstitial-score">{interstitial.pct}%</p>
                <p className="jm-interstitial-msg" {...ek('inter.savefail.msg')}>{t('inter.savefail.msg', 'Check your connection and try again.')}</p>
                <button className="btn-start" onClick={() => handleRetryPost(interstitial.retryPayload)} {...ek('inter.retrysave')}>{t('inter.retrysave', 'Retry Save')}</button>
                <button className="btn-secondary" onClick={() => setInterstitial(null)} {...ek('inter.dismiss')}>{t('inter.dismiss', 'Dismiss')}</button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Full Mastery: full-screen celebration when the Ultimate Boss is first conquered */}
      {interstitial?.status === 'mastery' && (
        <div className="jm-celebration-overlay" role="dialog" aria-label="Full Mastery achieved">
          <div className="jm-confetti" aria-hidden="true">
            {Array.from({ length: 28 }).map((_, i) => (
              <span key={i} className={`jm-confetti-piece jm-confetti-piece--${i % 4}`} />
            ))}
          </div>
          <span className="jm-celebration-glow" aria-hidden="true" />
          <div className="jm-celebration-card">
            <span className="jm-celebration-rays" aria-hidden="true" />
            <span className="jm-celebration-trophy">🏆</span>
            <p className="jm-celebration-flourish" aria-hidden="true">⚕ ─────── ⚕</p>
            <h2 className="jm-celebration-heading" {...ek('celebrate.title')}>{t('celebrate.title', 'Full Mastery Achieved')}</h2>
            <p className="jm-celebration-subject">{subject?.icon} {subject?.label}</p>
            <p className="jm-celebration-score">Ultimate Boss defeated · {interstitial.pct}%</p>
            <button className="btn-start jm-celebration-btn" onClick={() => setInterstitial(null)} {...ek('celebrate.continue')}>{t('celebrate.continue', 'Continue')}</button>
          </div>
        </div>
      )}

      {renderEditorPicker()}
    </>
  );

  // ----- Chapter list ('chapters') — mockup chapter rows + Ultimate card -----
  if (view === 'chapters') {
    const ult = ultimate;
    const ultTappable = ult && (ult.unlocked || openAll) && !ult.auto_skipped && ult.question_count > 0;
    const ultStars = ult?.completed ? getStarCount(ult.best_score_pct) : 0;
    return (
      <div className={`screen jm-screen jm-screen--chapters jm-themed${bgClass}${editorMode ? ' jm-editor' : ''}`} style={themeStyle} {...editorRootProps}>
        {bgLayer}
        <div className="jm-path-header">
          <div className="jm-navbar">
            <button className="jm-back-btn" onClick={() => { setJustPlayed(null); setView('subjects'); setPath(null); setConfirmNode(null); }} {...ek('path.back')}>
              {t('path.back', '← Subjects')}
            </button>
            {homeBtn}
          </div>
          <span className="jm-path-subject"><span className="jm-path-icon" aria-hidden="true">{subject?.icon}</span>{subject?.label}</span>
          <span className="jm-path-progress">
            <span className="jm-progress-track" aria-hidden="true">
              <span
                className="jm-progress-fill"
                style={{ width: `${totalNodes ? Math.round((doneNodes / totalNodes) * 100) : 0}%` }}
              />
            </span>
            <span className="jm-progress-label">{doneNodes}/{totalNodes}{openAll ? ' reviewed' : ''}</span>
            {openAll && subjScore != null && <KnowledgeScore value={subjScore} label="Knowledge" />}
          </span>
        </div>

        {/* Desktop: the study controls sit in a side column beside the
            chapter list (JourneyMode.css .jm-body); on a phone they stack
            above it as before. */}
        <div className="jm-body">
        <aside className="jm-controls" aria-label="Study options">
        {/* ── Which way through ─────────────────────────────────────────
            Same chapters and same levels either way; what changes is the
            questions and, deliberately, the progress. A level cleared the
            quick way is not marked cleared the long way — two passes at the
            same material is the point of having both, and one marking off
            the other would quietly remove the second.

            Above the chapters rather than on each one, because it is a
            decision about the whole run. */}
        <div
          className={`jm-track${trackSwitching ? ' is-switching' : ''}`}
          role="group"
          aria-label="How to study this"
          aria-busy={trackSwitching}
        >
          <button
            type="button"
            className={`jm-track-btn${track === 'full' ? ' is-on' : ''}`}
            aria-pressed={track === 'full'}
            onClick={() => pickTrack('full')}
          >
            <span className="jm-track-name">📖 Thorough</span>
            <span className="jm-track-sub">The full question set</span>
          </button>
          <button
            type="button"
            className={`jm-track-btn${track === 'rapid' ? ' is-on' : ''}`}
            aria-pressed={track === 'rapid'}
            onClick={() => pickTrack('rapid')}
          >
            <span className="jm-track-name">⚡ Rapid</span>
            <span className="jm-track-sub">Shorter, more concise</span>
          </button>
        </div>

        {/* ── Campaign or free practice ─────────────────────────────────
            The same map, read two ways. Campaign is the Journey as built:
            levels open as you clear them, which gives the material an order
            and a sense of ground gained. Free practice unlocks everything
            and practises by the player's OWN ratings instead — the right
            mode for revision, where "what did I keep getting wrong" matters
            more than where you are on the path.

            Progress is recorded either way: a level cleared in free
            practice counts in campaign too. They are two doors into one
            Journey, not two save files. */}
        <div className="jm-mode" role="group" aria-label="How to work through this">
          <button
            type="button"
            className={`jm-mode-btn${studyMode === 'campaign' ? ' is-on' : ''}`}
            aria-pressed={studyMode === 'campaign'}
            onClick={() => pickStudyMode('campaign')}
          >
            <span className="jm-track-name">📜 Campaign</span>
            <span className="jm-track-sub">Levels unlock as you pass them</span>
          </button>
          <button
            type="button"
            className={`jm-mode-btn${studyMode === 'free' ? ' is-on' : ''}`}
            aria-pressed={studyMode === 'free'}
            onClick={() => pickStudyMode('free')}
          >
            <span className="jm-track-name">🎯 Free practice</span>
            <span className="jm-track-sub">Everything open, practise by rating</span>
          </button>
        </div>

        {/* Free practice only: the whole subject, split by what the player
            said about each question. Hidden until something has been rated —
            before that it is a row of zeroes offering nothing. */}
        {studyMode === 'free' && ratingSummary && ratingSummary.rated > 0 && (
          <div className="jm-practice">
            <p className="jm-practice-title">Practise by how it felt</p>
            <p className="jm-practice-sub">
              Drawn from all of {subject?.label} — {ratingSummary.rated} rated of {ratingSummary.total}.
            </p>
            <div className="jm-practice-row">
              {JOURNEY_RATING_PICKS.map(r => {
                const n = ratingSummary.counts?.[r.key] || 0;
                if (!n) return null;
                return (
                  <button
                    key={r.key}
                    type="button"
                    className={`jm-practice-btn jm-rating-btn--${r.key}`}
                    onClick={() => startRatingPractice(r.key, r.label)}
                  >
                    <span className="jm-practice-icon" aria-hidden="true">{r.icon}</span>
                    <span className="jm-practice-name">{r.label}</span>
                    <span className="jm-practice-n">{n}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        </aside>

        <div className={`jm-chapters-scroll${trackSwitching ? ' is-switching' : ''}`}>
          <div className="jm-chapter-list">
            <p className="jm-chapters-tagline" {...ek('chapters.tagline')}>{t('chapters.tagline', 'Choose a chapter to begin.')}</p>
            {/* The Metabolic Pathway Navigator used to sit here, above
                Biochemistry's chapters. It has moved to Training Grounds →
                Minigames, where it reads as what it is: its own small game
                rather than part of this campaign. The route it opens
                (/pathway-navigator) is unchanged. */}
            {chapters.map((c, ci) => {
              const { chTotal, chDone, chComplete, chScore } = chapterStats(c);
              return (
                <button
                  key={c.chapter.id}
                  type="button"
                  className={`jm-chapter-row${chComplete ? ' jm-chapter-row--done' : ''}`}
                  style={{ '--i': ci }}
                  onClick={(e) => {
                    // editor: clicking the chapter NAME opens the inline
                    // name editor (root handler) instead of navigating
                    if (editorMode && e.target.closest('[data-edit-name]')) return;
                    setJustPlayed(null);
                    setChapterIdx(ci);
                    setView('levels');
                  }}
                >
                  <span className="jm-chapter-row-num">{chComplete ? '✓' : ci + 1}</span>
                  <span className="jm-chapter-row-text">
                    <span className="jm-chapter-row-name" {...en('chapter', c.chapter.id, c.chapter.name)}>{c.chapter.name}</span>
                    <span className="jm-chapter-row-progress">
                      {c.levels.length} level{c.levels.length === 1 ? '' : 's'} · {openAll
                        ? (chComplete ? 'Fully reviewed' : `${chDone}/${chTotal} reviewed`)
                        : (chComplete ? 'Complete' : `${chDone}/${chTotal} completed`)}
                      {openAll && chScore != null && <KnowledgeScore value={chScore} />}
                    </span>
                    <span className="jm-chapter-row-bar" aria-hidden="true">
                      <span style={{ width: `${chTotal ? Math.round((chDone / chTotal) * 100) : 0}%` }} />
                    </span>
                  </span>
                  <span className="jm-chapter-row-arrow" aria-hidden="true">→</span>
                </button>
              );
            })}

            {/* Ultimate Boss + Mastery plaque: subject-level content that sits
                BEYOND all chapters (it gates on every chapter boss), so it
                lives here rather than inside any single chapter's map */}
            {ultimate && (
              <div className="jm-ultimate-card">
                <button
                  type="button"
                  className={`jm-ultimate-btn${ultimate.completed ? ' jm-ultimate-btn--done' : ''}${!ultimate.unlocked && !openAll ? ' jm-ultimate-btn--locked' : ''}`}
                  disabled={!ultTappable}
                  onClick={editorMode ? undefined : () => openConfirm({
                    kind: 'ultimate', name: t('ultimate.label', 'ULTIMATE BOSS'),
                    questionCount: ultimate.question_count, bestPct: ultimate.best_score_pct,
                    completed: ultimate.completed, levelKey: ultimate.level_key,
                    unlocked: ultimate.unlocked || openAll,
                    questionsUrl: `${SERVER}/api/boss-questions?subject=${subject?.id}&boss_key=${ultimate.boss_key}`,
                  })}
                >
                  <span className="jm-ultimate-face">{ultimate.auto_skipped ? '💨' : (!ultimate.unlocked && !openAll) ? '🔒' : '👑'}</span>
                  <span className="jm-ultimate-text">
                    <span className="jm-ultimate-name" {...ek('ultimate.label')}>{t('ultimate.label', 'ULTIMATE BOSS')}</span>
                    <span className="jm-ultimate-sub">
                      {!ultimate.unlocked && !openAll
                        ? t('ultimate.locked', 'Clear every chapter boss to face it')
                        : ultimate.completed
                          ? <>Defeated {'★'.repeat(ultStars)}{'☆'.repeat(Math.max(0, 3 - ultStars))}</>
                          : t('ultimate.ready', 'The final trial awaits')}
                    </span>
                  </span>
                </button>
                <div className={`jm-mastery ${path?.mastery ? 'jm-mastery--earned' : ''}`}>
                  <span className="jm-mastery-icon">🏆</span>
                  <span className="jm-mastery-text" {...ek('mastery.title')}>{t('mastery.title', 'FULL MASTERY')}</span>
                  <span className="jm-mastery-sub">{path?.mastery ? `${subject?.label} conquered!` : t('mastery.sub.locked', 'Defeat the Ultimate Boss to claim it')}</span>
                </div>
              </div>
            )}
          </div>
        </div>
        </div>

        {renderElementsLayer()}
        {overlays}
      </div>
    );
  }

  // ----- Per-chapter level map ('levels') — mockup zig-zag path -----
  const curIdx   = Math.min(chapterIdx, chapters.length - 1);
  const current  = chapters[curIdx];
  const curStats = chapterStats(current);
  return (
    <div className={`screen jm-screen jm-screen--path jm-themed${bgClass}${editorMode ? ' jm-editor' : ''}`} style={themeStyle} {...editorRootProps}>
      {bgLayer}
      <div className="jm-path-header">
        <div className="jm-navbar">
          <button className="jm-back-btn" onClick={() => { setJustPlayed(null); setView('chapters'); setConfirmNode(null); }} {...ek('levels.back')}>
            {t('levels.back', '← Chapters')}
          </button>
          {homeBtn}
        </div>
        <span className="jm-path-subject"><span className="jm-path-icon" aria-hidden="true">{subject?.icon}</span>Chapter {curIdx + 1} · {current.chapter.name}</span>
        <span className="jm-path-progress">
          <span className="jm-progress-track" aria-hidden="true">
            <span
              className="jm-progress-fill"
              style={{ width: `${curStats.chTotal ? Math.round((curStats.chDone / curStats.chTotal) * 100) : 0}%` }}
            />
          </span>
          <span className="jm-progress-label">{curStats.chDone}/{curStats.chTotal}{openAll ? ' reviewed' : ''}</span>
          {openAll && curStats.chScore != null && <KnowledgeScore value={curStats.chScore} label="Knowledge" />}
        </span>
      </div>

      <div className="jm-path-scroll">
        <div className="jm-map">
          <CompassRose />
          <div className="jm-path">
            {current.levels.map(renderLevelNode)}
            {renderBossNode(current.boss, `${current.chapter.name} ${t('boss.suffix', 'Boss')}`, false)}
          </div>
        </div>
      </div>

      {overlays}
    </div>
  );
}
