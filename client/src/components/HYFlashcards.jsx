import StudyExport from './StudyExport';
import { useState, useEffect, useRef, useCallback } from 'react';
import { getToken, fetchMe, getCachedUser } from '../auth';
import * as audio from '../audio';
import { useStudyActivity } from '../studyPresence';
import './HYFlashcards.css';

import { SERVER_URL } from '../serverUrl';

// Fisher-Yates — cards arrive in authored (sort_order) order; shuffle is opt-in.
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// The four self-assessment buckets a card can be rated into after flipping.
// Order here is the order the buttons render in.
const HY_RATINGS = [
  { key: 'knowledge_gap',    label: 'Knowledge Gap',    icon: '🧠' },
  { key: 'careless_miss',    label: 'Careless Miss',    icon: '😅' },
  { key: 'lucky_guess',      label: 'Educational/Lucky Guess',      icon: '🍀' },
  { key: 'somewhat_know',    label: 'Somewhat Know',    icon: '🤔' },
  { key: 'fully_understood', label: 'Fully Understood', icon: '✅' },
];

/**
 * The appearances a student can pick between. `light` selects the shared
 * light base in the CSS (.is-light); `swatch` is [paper, accent], drawn as the
 * little two-tone dot in the picker. Every id here needs a matching
 * .hyf-t-<id> block in HYFlashcards.css.
 */
const HYF_THEMES = [
  { id: 'midnight',  name: 'Midnight',  light: false, swatch: ['#0b0710', '#e8b04b'] },
  { id: 'slate',     name: 'Slate',     light: false, swatch: ['#14181c', '#a3b8cd'] },
  { id: 'royal',     name: 'Royal',     light: false, swatch: ['#07122a', '#66aeff'] },
  { id: 'forest',    name: 'Forest',    light: false, swatch: ['#06140d', '#7ed694'] },
  { id: 'mocha',     name: 'Mocha',     light: false, swatch: ['#16100c', '#dca064'] },
  { id: 'nebula',    name: 'Nebula',    light: false, swatch: ['#120a1e', '#c494ff'] },
  { id: 'parchment', name: 'Parchment', light: true,  swatch: ['#f7f2e7', '#a4701a'] },
  { id: 'arctic',    name: 'Arctic',    light: true,  swatch: ['#eef3f9', '#1665b0'] },
  { id: 'rose',      name: 'Rosewater', light: true,  swatch: ['#fdf1f4', '#ba2c64'] },
  { id: 'contrast',  name: 'Contrast',  light: false, swatch: ['#000000', '#ffd65c'] },
];
const HYF_DEFAULT_THEME = 'midnight';

/** The classes that dress a .hyf-page in one appearance. */
function themeClasses(themeId) {
  const t = HYF_THEMES.find(x => x.id === themeId) || HYF_THEMES[0];
  return ` hyf-t-${t.id}${t.light ? ' is-light' : ''}`;
}

/** Reads the stored choice, including the 'light'/'dark' the old two-way
 *  toggle wrote — a student who had picked light keeps a light page. */
function storedTheme() {
  const v = localStorage.getItem('hyf-theme');
  if (v === 'light') return 'parchment';
  if (HYF_THEMES.some(t => t.id === v)) return v;
  return HYF_DEFAULT_THEME;
}

/**
 * /hy-flashcards — subject/topic picker, then a straight-through card flipper.
 *
 * Deliberately NOT built on SoloGame (that's for timed MCQ with lives/scoring,
 * neither of which applies here) or on AnKingMode's spaced-repetition engine
 * (this content has no per-user review schedule — an admin authors a fixed
 * deck, a student browses it front-to-back). This is its own small component
 * for its own small interaction: flip, read, next.
 */
export default function HYFlashcards() {
  const [deck, setDeck] = useState(null);           // { subject, subjectName, topicId, topicName, cards }
  useStudyActivity('HY Flashcards',
    deck ? [deck.subjectName, deck.topicName].filter(Boolean).join(' · ') || null : null,
    'hy_flashcards');
  const [user, setUser] = useState(getCachedUser);
  const [menu, setMenu] = useState(null);           // null = loading, [] = loaded-but-empty never happens (always all active subjects)
  const [menuError, setMenuError] = useState(false);
  const [openSubject, setOpenSubject] = useState(null); // subject id whose bucket list is expanded
  const [theme, setTheme] = useState(storedTheme);
  const pickTheme = (id) => {
    localStorage.setItem('hyf-theme', id);
    setTheme(id);
  };
  const themeClass = themeClasses(theme);

  // Own study track ("Quest Log", a lo-fi chiptune loop in audio.js), distinct
  // from the quiz-show music every other mode uses, since flashcard review
  // isn't timed or competitive. Plays for as long as this page is mounted.
  const [musicOn, setMusicOn] = useState(() => localStorage.getItem('hyf-music') !== 'off');
  const toggleMusic = () => setMusicOn(m => {
    const next = !m;
    localStorage.setItem('hyf-music', next ? 'on' : 'off');
    return next;
  });
  useEffect(() => {
    if (musicOn) audio.startStudyMusic();
    else audio.stopStudyMusic();
    return () => audio.stopStudyMusic();
  }, [musicOn]);

  const [order, setOrder] = useState('inorder');    // 'inorder' | 'random'
  const [openChapter, setOpenChapter] = useState(null); // chapter id whose topic list is expanded

  // Set the instant a bucket is clicked, cleared once a pile is chosen (which
  // hands off to `deck`) or the student backs out. Holds every card in the
  // bucket WITH this user's rating attached, so the pile picker can show
  // counts without a second round trip per pile.
  const [pendingBucket, setPendingBucket] = useState(null); // { subject, topicId, topicName, cards }

  // Same own-identity guard the other signed-in pages use.
  useEffect(() => {
    if (!getToken()) { window.location.href = '/'; return; }
    fetchMe().then(me => { if (me) setUser(me); });
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch(`${SERVER_URL}/api/hy-flashcards/menu`)
      .then(r => r.json())
      .then(d => { if (!cancelled) setMenu(d.subjects || []); })
      .catch(() => { if (!cancelled) { setMenu([]); setMenuError(true); } });
    return () => { cancelled = true; };
  }, []);

  function startDeck(subject, topicId, topicName, cards) {
    if (cards.length === 0) return;
    setDeck({
      subject: subject.id,
      subjectName: subject.name,
      topicId,
      topicName,
      cards: order === 'random' ? shuffle(cards) : cards,
    });
  }

  // Fetches the bucket's cards AND this user's ratings for them in one go, so
  // the pile picker (below) has everything it needs to show counts without
  // a fetch per pile. Ratings are requireAuth'd; the page already redirects
  // guests away at the top, so a token always exists here.
  // chapterId is only used when there is no topicId — it selects a chapter's
  // OWN cards (those an admin filed straight under the chapter rather than
  // under one of its topics).
  async function openBucket(subject, topicId, topicName, chapterId = null) {
    const qs = new URLSearchParams({ subject: subject.id });
    if (topicId) qs.set('topic_id', topicId);
    else if (chapterId) qs.set('chapter_id', chapterId);
    const params = qs.toString();
    const token = getToken();
    const [cardsRes, ratingsRes] = await Promise.all([
      fetch(`${SERVER_URL}/api/hy-flashcards?${params}`).catch(() => null),
      token
        ? fetch(`${SERVER_URL}/api/hy-flashcards/ratings?${params}`, { headers: { Authorization: `Bearer ${token}` } }).catch(() => null)
        : Promise.resolve(null),
    ]);
    const cardsData = cardsRes ? await cardsRes.json().catch(() => ({})) : {};
    const ratingsData = ratingsRes ? await ratingsRes.json().catch(() => ({})) : {};
    const ratingsMap = ratingsData.ratings || {};
    const cards = (cardsData.cards || []).map(c => ({ ...c, at: ratingsData.ratedAt?.[c.id], rating: ratingsMap[c.id] || null }));
    if (cards.length === 0) return;
    setPendingBucket({ subject, topicId, topicName, cards, ratingsLoaded: ratingsRes?.ok && !!ratingsData.ratings });
  }

  if (deck) {
    return (
      <Player
        deck={deck}
        onExit={() => setDeck(null)}
        theme={theme}
        onPickTheme={pickTheme}
        musicOn={musicOn}
        onToggleMusic={toggleMusic}
      />
    );
  }

  if (pendingBucket) {
    return (
      <PilePicker
        bucket={pendingBucket}
        onChoose={(cards) => {
          startDeck(pendingBucket.subject, pendingBucket.topicId, pendingBucket.topicName, cards);
          setPendingBucket(null);
        }}
        onBack={() => setPendingBucket(null)}
        theme={theme}
        onPickTheme={pickTheme}
        musicOn={musicOn}
        onToggleMusic={toggleMusic}
      />
    );
  }

  return (
    <div className={`hyf-page${themeClass}`}>
      <div className="hyf-topbar">
        <a className="hyf-wordmark" href="/dashboard">MEDVALE</a>
        <div className="hyf-topbar-right">
          <MusicToggle musicOn={musicOn} onToggle={toggleMusic} />
          <ThemePicker theme={theme} onPick={pickTheme} />
          <div className="hyf-avatar" title={user?.username || 'Player'}>
            {user?.avatar_url
              ? <img src={user.avatar_url} alt={user.username} referrerPolicy="no-referrer" />
              : <span>{user?.username?.[0]?.toUpperCase() || '?'}</span>}
          </div>
        </div>
      </div>

      <div className="hyf-headrow">
        <button type="button" className="hyf-back" onClick={() => { window.location.href = '/?story=1'; }}>
          ← Back
        </button>
        <h1 className="hyf-title">⭐ HY Flashcards</h1>
        <div />
      </div>

      <div className="hyf-col">
        <p className="hyf-intro">High-yield rapid review. Pick a subject, then a deck.</p>

        <div className="hyf-order-toggle" role="group" aria-label="Card order">
          <button
            type="button"
            className={`hyf-order-btn${order === 'inorder' ? ' is-on' : ''}`}
            onClick={() => setOrder('inorder')}
          >📖 In order</button>
          <button
            type="button"
            className={`hyf-order-btn${order === 'random' ? ' is-on' : ''}`}
            onClick={() => setOrder('random')}
          >🎲 Random</button>
        </div>

        {menu === null && <p className="hyf-empty">Loading subjects…</p>}
        {menuError && <p className="hyf-empty">Couldn&apos;t load subjects — check your connection.</p>}

        <div className="hyf-subjects">
          {(menu || []).map(s => {
            const isOpen = openSubject === s.id;
            const hasCards = s.total_count > 0;
            return (
              <div key={s.id} className={`hyf-subject${isOpen ? ' is-open' : ''}${hasCards ? '' : ' is-empty'}`}>
                <button
                  type="button"
                  className="hyf-subject-head"
                  disabled={!hasCards}
                  onClick={() => { setOpenSubject(isOpen ? null : s.id); setOpenChapter(null); }}
                >
                  <span className="hyf-subject-icon" aria-hidden="true">{s.icon}</span>
                  <span className="hyf-subject-name">{s.name}</span>
                  <span className="hyf-subject-count">
                    {hasCards ? `${s.total_count} card${s.total_count === 1 ? '' : 's'}` : 'No cards yet'}
                  </span>
                  {hasCards && <span className="hyf-subject-caret" aria-hidden="true">{isOpen ? '▾' : '▸'}</span>}
                </button>

                {isOpen && hasCards && (
                  <div className="hyf-decks">
                    {/* "Study All" is the broad option — every card in the
                        subject regardless of chapter/topic, matching the same
                        GET /api/hy-flashcards?subject= (no topic_id) call
                        Training Grounds' "study whole folder" mirrors. */}
                    <button className="hyf-deck" onClick={() => openBucket(s, null, null)}>
                      <span className="hyf-deck-name">Study All — {s.name}</span>
                      <span className="hyf-deck-sub">
                        {s.total_count} card{s.total_count === 1 ? '' : 's'}
                        {s.chapters.length > 0 ? ' across all chapters' : ''}
                      </span>
                    </button>
                    {/* Chapters — only ones with content show up at all (see
                        the menu endpoint). A chapter can hold cards two ways:
                        its own (filed straight under the chapter) and its
                        topics'. Both appear when it expands. */}
                    {s.chapters.map(ch => {
                      const chOpen = openChapter === ch.id;
                      return (
                        <div key={ch.id} className={`hyf-chapter${chOpen ? ' is-open' : ''}`}>
                          <button
                            type="button"
                            className="hyf-chapter-head"
                            onClick={() => setOpenChapter(chOpen ? null : ch.id)}
                          >
                            <span className="hyf-chapter-name">📂 {ch.name}</span>
                            <span className="hyf-chapter-caret" aria-hidden="true">{chOpen ? '▾' : '▸'}</span>
                          </button>
                          {chOpen && (
                            <div className="hyf-topics">
                              {/* The chapter's own cards, when an admin filed
                                  any straight under it rather than under a
                                  topic. Absent when there are none, same rule
                                  the topics below follow. */}
                              {ch.direct_count > 0 && (
                                <button className="hyf-deck" onClick={() => openBucket(s, null, ch.name, ch.id)}>
                                  <span className="hyf-deck-name">📄 {ch.name} — chapter cards</span>
                                  <span className="hyf-deck-sub">{ch.direct_count} card{ch.direct_count === 1 ? '' : 's'} not in a topic</span>
                                </button>
                              )}
                              {/* Per-topic decks — only topics an admin has
                                  actually put cards under show up here, per
                                  the original ask: "if there is a topic made
                                  then they can do the HY Flashcards of that". */}
                              {ch.topics.map(t => (
                                <button key={t.id} className="hyf-deck hyf-deck--topic" onClick={() => openBucket(s, t.id, t.name)}>
                                  <span className="hyf-deck-name">{t.name}</span>
                                  <span className="hyf-deck-sub">{t.count} card{t.count === 1 ? '' : 's'}</span>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/**
 * The appearance picker — a palette button with a popover of swatches. A
 * popover rather than a cycling button because ten appearances would take ten
 * taps to get round, and you cannot see what you are cycling towards.
 */
function ThemePicker({ theme, onPick }) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  // Click-away and Escape, both only while it is open.
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => { if (!wrapRef.current || !wrapRef.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const current = HYF_THEMES.find(t => t.id === theme) || HYF_THEMES[0];

  return (
    <div className="hyf-theme-wrap" ref={wrapRef}>
      <button
        type="button"
        className="hyf-theme-toggle"
        onClick={() => setOpen(o => !o)}
        title={`Appearance: ${current.name}`}
        aria-label={`Appearance: ${current.name}. Change it`}
        aria-expanded={open}
      >🎨</button>
      {open && (
        <div className="hyf-theme-pop" role="listbox" aria-label="Appearance">
          <span className="hyf-theme-pop-title">Appearance</span>
          <div className="hyf-theme-grid">
            {HYF_THEMES.map(t => (
              <button
                key={t.id}
                type="button"
                role="option"
                aria-selected={t.id === current.id}
                className={`hyf-theme-opt${t.id === current.id ? ' is-on' : ''}`}
                onClick={() => { onPick(t.id); setOpen(false); }}
              >
                <span className="hyf-theme-chip" style={{ background: t.swatch[0] }}>
                  <span style={{ background: t.swatch[1] }} />
                </span>
                <span className="hyf-theme-opt-name">{t.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function MusicToggle({ musicOn, onToggle }) {
  return (
    <button
      type="button"
      className="hyf-theme-toggle"
      onClick={onToggle}
      title={musicOn ? 'Mute study music' : 'Unmute study music'}
      aria-label={musicOn ? 'Mute study music' : 'Unmute study music'}
    >
      {musicOn ? '🎵' : '🔇'}
    </button>
  );
}

/**
 * "Which pile do you want to study?" — shown after picking a bucket, before
 * any cards are shown. Built entirely from cards already fetched (each
 * carrying this user's rating or null), so every count is free — no per-pile
 * round trip. A pile with zero cards is disabled rather than hidden, so a
 * student can see at a glance that e.g. they have no Careless Misses left.
 */
function PilePicker({ bucket, onChoose, onBack, theme, onPickTheme, musicOn, onToggleMusic }) {
  const cards = bucket.cards;
  const countFor = (key) => {
    if (key === null) return cards.length;
    if (key === 'unrated') return cards.filter(c => !c.rating).length;
    return cards.filter(c => c.rating === key).length;
  };
  const cardsFor = (key) => {
    if (key === null) return cards;
    if (key === 'unrated') return cards.filter(c => !c.rating);
    return cards.filter(c => c.rating === key);
  };

  const piles = [
    { key: null, label: 'Study All', icon: '📚' },
    ...HY_RATINGS,
    { key: 'unrated', label: 'Not Yet Rated', icon: '◻️' },
  ];

  return (
    <div className={`hyf-page${themeClasses(theme)}`}>
      <div className="hyf-headrow">
        <button type="button" className="hyf-back" onClick={onBack}>← Back</button>
        <h1 className="hyf-title">{bucket.topicName || bucket.subject.name}</h1>
        <div className="hyf-headrow-right">
          <MusicToggle musicOn={musicOn} onToggle={onToggleMusic} />
          <ThemePicker theme={theme} onPick={onPickTheme} />
        </div>
      </div>
      <StudyExport modes="hy_flashcards" items={cards.filter(c=>bucket.ratingsLoaded || c.rating).map(c=>({mode:'hy_flashcards',id:c.id,rating:c.rating,at:c.at,q:c.front,a:c.back,system:bucket.subject.name,topic:bucket.topicName}))} />

      <div className="hyf-col">
        <p className="hyf-intro">
          Choose which cards to study — restudying lets you focus on, say, just the
          ones you marked a Careless Miss last time.
        </p>
        <div className="hyf-pile-list">
          {piles.map(p => {
            const count = countFor(p.key);
            const disabled = count === 0;
            return (
              <button
                key={p.key ?? 'all'}
                type="button"
                className={`hyf-deck hyf-pile${disabled ? ' is-disabled' : ''}`}
                disabled={disabled}
                onClick={() => onChoose(cardsFor(p.key))}
              >
                <span className="hyf-deck-name">{p.icon} {p.label}</span>
                <span className="hyf-deck-sub">{count} card{count === 1 ? '' : 's'}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/** The actual flip-through session. Its own tiny component so the flip/index
 * state resets cleanly every time a new deck is opened (mounted fresh). */
function Player({ deck, onExit, theme, onPickTheme, musicOn, onToggleMusic }) {
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  // Set for the single render in which we move to another card. Flipping back
  // to the front is a half-second rotation, so without this the NEXT card's
  // answer swings past the screen on the way round — a free peek. The card
  // turns to its front instantly instead, and the animation is restored a
  // frame later so tapping to reveal still flips properly.
  const [swapping, setSwapping] = useState(false);
  const [seenCount, setSeenCount] = useState(0);   // cards actually flipped to their back
  const [done, setDone] = useState(false);

  const seenRef = useRef(new Set());
  const sentRef = useRef(false);

  // Active study time, summed per-card and capped at 60s each — a card left
  // open while the student is AFK (or the tab is backgrounded) can't inflate
  // the total past a minute for that card. Same cap-per-phase approach
  // SoloGame uses for its answer/explanation phases.
  const activeSecondsRef = useRef(0);
  const cardStartRef = useRef(Date.now());
  const bankCardTime = useCallback(() => {
    const spent = (Date.now() - cardStartRef.current) / 1000;
    activeSecondsRef.current += Math.max(0, Math.min(spent, 60));
    cardStartRef.current = Date.now();
  }, []);

  const card = deck.cards[idx];
  const total = deck.cards.length;

  // Local copy of ratings, seeded from what the pile picker already fetched.
  // Kept separately from `deck` (a prop) so rating a card during THIS session
  // updates its button state immediately if the student goes back to it via
  // Previous, without needing to mutate the parent's data.
  const [ratings, setRatings] = useState(() => Object.fromEntries(deck.cards.map(c => [c.id, c.rating || null])));

  function postRating(cardId, rating) {
    const token = getToken();
    if (!token) return; // guests can't reach this page at all, but stay defensive
    fetch(`${SERVER_URL}/api/hy-flashcards/${cardId}/rate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ rating }),
    }).catch(() => {}); // fire-and-forget — a lost rating never blocks the deck
  }

  // Rating a card doubles as "seen" (same as flipping — you can't rate
  // without having flipped) and advances, so the flow is: flip, read,
  // rate-and-move-on in one tap.
  function rate(ratingKey) {
    setRatings(prev => ({ ...prev, [card.id]: ratingKey }));
    postRating(card.id, ratingKey);
    next();
  }

  const postSession = useCallback((useKeepalive = false) => {
    if (sentRef.current) return;
    bankCardTime(); // catch whatever card was on screen when the session ended
    const reviewed = seenRef.current.size;
    if (reviewed === 0) return;
    sentRef.current = true;
    const token = getToken();
    if (!token) return;
    fetch(`${SERVER_URL}/api/hy-flashcards/session-complete`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        subject: deck.subject,
        topic_id: deck.topicId,
        cards_reviewed: reviewed,
        duration_seconds: Math.round(activeSecondsRef.current),
        date: new Date().toLocaleDateString('en-CA'),
      }),
      ...(useKeepalive ? { keepalive: true } : {}),
    }).catch(() => {});
  }, [deck, bankCardTime]);

  // Same hard-exit safety net SoloGame/AnKing use: 'pagehide' catches a full
  // navigation (Home button sets window.location), unmount cleanup catches a
  // soft phase change.
  useEffect(() => {
    const onPageHide = () => postSession(true);
    window.addEventListener('pagehide', onPageHide);
    return () => {
      window.removeEventListener('pagehide', onPageHide);
      postSession(true);
    };
  }, [postSession]);

  // Toggles both ways — it used to only ever flip TO the back and silently do
  // nothing on a second tap, which broke the "Tap to flip back" hint on the
  // back face. "Seen" is still recorded only the first time it flips to the
  // back, so flipping back and forth doesn't inflate anything.
  function flip() {
    setFlipped(f => {
      const next = !f;
      if (next && !seenRef.current.has(idx)) {
        seenRef.current.add(idx);
        setSeenCount(seenRef.current.size);
      }
      return next;
    });
  }

  // Move to another card with the flip animation switched off for that one
  // render, then switch it back on once the browser has painted the front.
  const goTo = useCallback((move) => {
    setSwapping(true);
    setFlipped(false);
    move();
  }, []);

  useEffect(() => {
    if (!swapping) return;
    // Two frames: the first paints the un-rotated card, the second re-enables
    // the transition. Re-enabling in the same frame would animate after all.
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => { raf2 = requestAnimationFrame(() => setSwapping(false)); });
    // A backgrounded tab gets no frames at all, which would leave the flip
    // animation switched off until the student came back to it.
    const fallback = setTimeout(() => setSwapping(false), 120);
    return () => { cancelAnimationFrame(raf1); cancelAnimationFrame(raf2); clearTimeout(fallback); };
  }, [swapping]);

  function next() {
    bankCardTime();
    if (idx + 1 >= total) { setDone(true); postSession(); return; }
    goTo(() => setIdx(i => i + 1));
  }
  function prev() {
    if (idx === 0) return;
    bankCardTime();
    goTo(() => setIdx(i => i - 1));
  }

  if (done) {
    return (
      <div className={`hyf-page hyf-page--center${themeClasses(theme)}`}>
        <div className="hyf-done-card">
          <span className="hyf-done-icon" aria-hidden="true">🎉</span>
          <h2>Deck Complete!</h2>
          <p className="hyf-done-sub">{deck.topicName || deck.subjectName}</p>
          <p className="hyf-done-count">{seenCount} of {total} cards reviewed</p>
          <div className="hyf-done-actions">
            <button className="btn-start" onClick={() => { setIdx(0); setFlipped(false); setDone(false); seenRef.current = new Set(); setSeenCount(0); activeSecondsRef.current = 0; cardStartRef.current = Date.now(); sentRef.current = false; }}>
              Study Again
            </button>
            <button className="btn-secondary" onClick={onExit}>Back to Subjects</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`hyf-page hyf-page--player${themeClasses(theme)}`}>
      <div className="hyf-player-head">
        <button type="button" className="hyf-back" onClick={onExit}>← Exit</button>
        <span className="hyf-player-title">{deck.topicName || `${deck.subjectName} — All`}</span>
        <div className="hyf-player-right">
          <span className="hyf-player-count">{idx + 1} / {total}</span>
          <MusicToggle musicOn={musicOn} onToggle={onToggleMusic} />
          <ThemePicker theme={theme} onPick={onPickTheme} />
        </div>
      </div>

      <div className="hyf-card-wrap">
        <div className={`hyf-flip${flipped ? ' is-flipped' : ''}${swapping ? ' is-swapping' : ''}`} onClick={flip}>
          <div className="hyf-flip-inner">
            <div className="hyf-face hyf-face--front">
              <span className="hyf-face-label">QUESTION</span>
              <p className="hyf-face-text">{card.front}</p>
              <span className="hyf-face-hint">Tap to reveal</span>
            </div>
            <div className="hyf-face hyf-face--back">
              <span className="hyf-face-label">ANSWER</span>
              <p className="hyf-face-text">{card.back}</p>
              {card.explanation && (
                <div className="hyf-face-explanation">
                  <span className="hyf-face-label">EXPLANATION</span>
                  <p className="hyf-face-expl-text">{card.explanation}</p>
                </div>
              )}
              <span className="hyf-face-hint">Tap to flip back</span>
            </div>
          </div>
        </div>
      </div>

      {flipped ? (
        <div className="hyf-rate-row" role="group" aria-label="Rate your recall">
          {HY_RATINGS.map(r => (
            <button
              key={r.key}
              type="button"
              className={`hyf-rate-btn hyf-rate-btn--${r.key}${ratings[card.id] === r.key ? ' is-current' : ''}`}
              onClick={() => rate(r.key)}
            >
              <span aria-hidden="true">{r.icon}</span> {r.label}
            </button>
          ))}
        </div>
      ) : (
        <p className="hyf-flip-reminder">Flip the card to rate your recall</p>
      )}

      <div className="hyf-player-nav">
        <button type="button" className="btn-secondary" onClick={prev} disabled={idx === 0}>← Previous</button>
        {/* Rating IS the "next" action once flipped — Skip covers changing
            your mind and moving on without judging this card at all. */}
        {!flipped && (
          <button type="button" className="btn-secondary" onClick={next}>{idx + 1 >= total ? 'Finish (skip) ✓' : 'Skip →'}</button>
        )}
      </div>
    </div>
  );
}
