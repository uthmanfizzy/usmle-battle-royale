import StudyExport from '../StudyExport';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { getToken } from '../../auth';
import { SERVER_URL } from '../../serverUrl';
import { useStudySession } from '../../studySession';
import { useStudyActivity } from '../../studyPresence';
import {
  RATINGS, RATING_BY_KEY, previewInterval, describeInterval, usePrefs, ensureFont,
  sanitizeCardHtml, useCountUp, THEMES, BACKGROUNDS, FONTS,
} from './ankiCore';
import { sfx, configureSfx, startAmbient, stopAmbient } from './ankiSfx';
import { AmbientBackground, CursorTrail, confetti, surfaceHandlers, magneticHandlers, ripple } from './AnkiFx';
import './AnkiPage.css';

/**
 * Anki — Story Mode → Step 2 CK. The decks the admin imported (admin → Anki
 * Decks), studied as 3D flip cards. Each card is rated with the six recall
 * ratings; the rating is saved (so "study my Knowledge Gaps" works) and
 * drives the spaced-repetition schedule (server/anki/schedule.js).
 *
 * Screens: library → deck → study → summary. Everything the student might
 * want different (theme, background, motion, type, sound, session shape) is
 * in the Preferences drawer and remembered on this device.
 */

const authHeaders = () => {
  const t = getToken();
  return t ? { Authorization: `Bearer ${t}` } : {};
};

const BADGES = {
  streak5:  { icon: '🔥', title: 'On a roll',     text: '5 in a row you had.' },
  streak10: { icon: '⚡', title: 'Locked on',     text: '10 in a row you had.' },
  streak25: { icon: '🌟', title: 'Unbreakable',   text: '25 in a row you had.' },
  perfect:  { icon: '💎', title: 'Flawless',      text: 'Every card in the session, had.' },
  gapHunter:{ icon: '🎯', title: 'Gap hunter',    text: 'You named 5+ knowledge gaps. Now they are on the list.' },
  marathon: { icon: '🏃', title: 'Marathon',      text: '50 cards in one sitting.' },
};

export default function AnkiPage() {
  const [prefs, setPref, resetPrefs] = usePrefs();
  const step = useMemo(() => {
    const s = new URLSearchParams(window.location.search).get('step');
    return ['step1', 'step2', 'both'].includes(s) ? s : 'step2';
  }, []);
  const [view, setView] = useState({ name: 'library' });
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const motion = prefs.motion;

  // Sound settings follow the preferences.
  useEffect(() => {
    configureSfx({ enabled: prefs.sound, ui: prefs.uiSounds, volume: prefs.volume });
  }, [prefs.sound, prefs.uiSounds, prefs.volume]);
  // Ambient audio needs a user gesture before it may start.
  useEffect(() => {
    if (!(prefs.ambientAudio && prefs.sound)) { stopAmbient(); return undefined; }
    const go = () => startAmbient();
    go();
    window.addEventListener('pointerdown', go, { once: true });
    return () => window.removeEventListener('pointerdown', go);
  }, [prefs.ambientAudio, prefs.sound]);
  useEffect(() => () => stopAmbient(), []);
  useEffect(() => { ensureFont(prefs.font); }, [prefs.font]);

  /** Screen change with a whoosh and, where supported, a shared-element transition (21). */
  const go = useCallback((next, dir = 1) => {
    sfx.whoosh(dir);
    const apply = () => {
      setView(next);
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    if (motion === 'full' && document.startViewTransition) {
      document.documentElement.dataset.akDir = dir > 0 ? 'fwd' : 'back';
      document.startViewTransition(() => flushSync(apply));
    } else apply();
  }, [motion]);

  const style = {
    '--ak-card-size': `${prefs.fontSize}px`,
    '--ak-card-font': (FONTS.find(f => f.id === prefs.font) || FONTS[0]).css,
    '--ak-card-lh': prefs.lineHeight === 'relaxed' ? 1.7 : 1.45,
    '--ak-card-max': prefs.cardWidth === 'wide' ? '980px' : '720px',
  };

  return (
    <div
      className="ak-root"
      data-theme={prefs.theme}
      data-motion={motion}
      data-spotlight={prefs.spotlight ? 'on' : 'off'}
      data-tilt={prefs.tilt ? 'on' : 'off'}
      data-holo={prefs.holo ? 'on' : 'off'}
      style={style}
    >
      <AmbientBackground kind={prefs.background} motion={motion} />
      {prefs.cursorTrail && motion !== 'off' && <CursorTrail />}

      {view.name === 'library' && (
        <Library step={step} prefs={prefs} go={go} onSettings={() => setSettingsOpen(true)} onHelp={() => setHelpOpen(true)} />
      )}
      {view.name === 'deck' && (
        <DeckView deck={view.deck} prefs={prefs} setPref={setPref} go={go} onSettings={() => setSettingsOpen(true)} />
      )}
      {view.name === 'study' && (
        <Study
          key={view.key}
          deck={view.deck}
          options={view.options}
          prefs={prefs}
          go={go}
          onSettings={() => setSettingsOpen(true)}
          onHelp={() => setHelpOpen(true)}
          paused={settingsOpen || helpOpen}
        />
      )}
      {view.name === 'summary' && (
        <Summary deck={view.deck} result={view.result} options={view.options} prefs={prefs} go={go} />
      )}

      {settingsOpen && <Preferences prefs={prefs} setPref={setPref} reset={resetPrefs} onClose={() => setSettingsOpen(false)} />}
      {helpOpen && <Shortcuts onClose={() => setHelpOpen(false)} />}
    </div>
  );
}

// ── Shared bits ─────────────────────────────────────────────────────────────

function IconButton({ label, onClick, children, className = '' }) {
  return (
    <button
      type="button"
      className={`ak-icon-btn ${className}`}
      aria-label={label}
      title={label}
      onPointerEnter={() => sfx.hover()}
      onClick={(e) => { sfx.click(); onClick?.(e); }}
    >{children}</button>
  );
}

function Ring({ value, size = 64, stroke = 6, label, sub, className = '' }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(1, value || 0));
  return (
    <div className={`ak-ring ${className}`} style={{ width: size, height: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} aria-hidden="true">
        <circle className="ak-ring-track" cx={size / 2} cy={size / 2} r={r} strokeWidth={stroke} fill="none" />
        <circle
          className="ak-ring-fill" cx={size / 2} cy={size / 2} r={r} strokeWidth={stroke} fill="none"
          strokeDasharray={c} strokeDashoffset={c * (1 - v)} strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
      </svg>
      {(label != null || sub) && (
        <div className="ak-ring-text">
          {label != null && <b>{label}</b>}
          {sub && <small>{sub}</small>}
        </div>
      )}
    </div>
  );
}

function Stat({ value, label, tone, motion }) {
  const n = useCountUp(value || 0, { enabled: motion !== 'off' });
  return (
    <div className={`ak-stat${tone ? ` ak-stat--${tone}` : ''}`}>
      <b>{n.toLocaleString()}</b>
      <span>{label}</span>
    </div>
  );
}

function RatingBar({ ratings, total }) {
  const sum = RATINGS.reduce((s, r) => s + (ratings?.[r.key] || 0), 0);
  const denom = Math.max(total || 0, sum) || 1;
  return (
    <div className="ak-ratingbar" role="img" aria-label="How you rated this deck's cards">
      {RATINGS.map(r => {
        const n = ratings?.[r.key] || 0;
        return n ? <span key={r.key} className={`ak-rb ak-rb--${r.tone}`} style={{ '--w': `${(n / denom) * 100}%` }} title={`${r.label}: ${n}`} /> : null;
      })}
    </div>
  );
}

// ── Library ─────────────────────────────────────────────────────────────────

function Library({ step, prefs, go, onSettings, onHelp }) {
  const [state, setState] = useState({ loading: true, decks: [], error: null, reason: null, signedIn: false });
  useEffect(() => {
    let alive = true;
    fetch(`${SERVER_URL}/api/anki/decks?step=${step}`, { headers: authHeaders() })
      .then(r => r.json())
      .then(d => { if (alive) setState({ loading: false, decks: d.decks || [], error: d.error || null, reason: d.reason || null, signedIn: !!d.signedIn }); })
      .catch(() => { if (alive) setState({ loading: false, decks: [], error: 'Could not reach the server. Check your connection and try again.', reason: null }); });
    return () => { alive = false; };
  }, [step]);

  const totals = useMemo(() => state.decks.reduce((t, d) => ({
    due: t.due + (d.stats?.due || 0),
    fresh: t.fresh + (d.stats?.new || 0),
    seen: t.seen + (d.stats?.seen || 0),
    gaps: t.gaps + (d.stats?.ratings?.knowledge_gap || 0),
  }), { due: 0, fresh: 0, seen: 0, gaps: 0 }), [state.decks]);

  return (
    <div className="ak-screen ak-library">
      <header className="ak-topbar ak-reveal" style={{ '--i': 0 }}>
        <button type="button" className="ak-back" onClick={() => { sfx.click(); window.location.href = '/?story=1'; }} onPointerEnter={() => sfx.hover()}>
          <span aria-hidden="true">←</span> Training Grounds
        </button>
        <div className="ak-topbar-actions">
          <IconButton label="Keyboard shortcuts" onClick={onHelp}>⌨</IconButton>
          <IconButton label="Preferences" onClick={onSettings}>⚙</IconButton>
        </div>
      </header>

      <section className="ak-hero ak-reveal" style={{ '--i': 1 }}>
        <div className="ak-hero-orb" aria-hidden="true"><span /></div>
        <p className="ak-eyebrow">{step === 'step1' ? 'Step 1' : 'Step 2 CK'} · Spaced repetition</p>
        <h1 className="ak-title"><span className="ak-holo-text">Anki</span></h1>
        <p className="ak-tagline">Flip, rate honestly, and the deck comes back to you exactly when you are about to forget.</p>
        {state.signedIn && state.decks.length > 0 && (
          <div className="ak-hero-stats">
            <Stat value={totals.due} label="due now" tone="due" motion={prefs.motion} />
            <Stat value={totals.fresh} label="new" tone="new" motion={prefs.motion} />
            <Stat value={totals.seen} label="seen" motion={prefs.motion} />
            <Stat value={totals.gaps} label="knowledge gaps" tone="gap" motion={prefs.motion} />
          </div>
        )}
      </section>

      {!state.signedIn && !state.loading && state.decks.length > 0 && (
        <p className="ak-note ak-reveal" style={{ '--i': 2 }}>You are studying as a guest. <a href="/">Sign in</a> to save your ratings and schedule.</p>
      )}

      {state.loading && (
        <div className="ak-deck-grid">
          {[0, 1, 2].map(i => <div key={i} className="ak-deck ak-skeleton" style={{ '--i': i + 2 }} />)}
        </div>
      )}
      {!state.loading && state.error && <div className="ak-empty"><b>Something went wrong</b><p>{state.error}</p></div>}
      {!state.loading && !state.error && state.decks.length === 0 && (
        <div className="ak-empty ak-reveal" style={{ '--i': 2 }}>
          <span className="ak-empty-icon" aria-hidden="true">🗂️</span>
          <b>No decks yet</b>
          <p>{state.reason === 'missing_table'
            ? 'Anki is being set up. Check back soon.'
            : 'Decks appear here once they are imported. Check back soon.'}</p>
        </div>
      )}

      {!state.loading && state.decks.length > 0 && (
        <div className="ak-deck-grid">
          {state.decks.map((d, i) => (
            <DeckCard key={d.id} deck={d} index={i} prefs={prefs} onOpen={() => go({ name: 'deck', deck: d }, 1)} />
          ))}
        </div>
      )}
    </div>
  );
}

function DeckCard({ deck, index, prefs, onOpen }) {
  const s = deck.stats || {};
  const progress = deck.card_count ? (s.seen || 0) / deck.card_count : 0;
  const handlers = prefs.motion === 'full' ? surfaceHandlers({ tilt: prefs.tilt }) : {};
  return (
    <button
      type="button"
      className="ak-deck ak-surface ak-reveal"
      style={{ '--i': index + 2, '--deck': deck.color || undefined, viewTransitionName: `ak-deck-${deck.id}` }}
      onClick={() => { sfx.click(); onOpen(); }}
      onPointerEnter={() => sfx.hover()}
      {...handlers}
    >
      <span className="ak-sweep" aria-hidden="true" />
      <span className="ak-deck-top">
        <span className="ak-deck-icon" aria-hidden="true">{deck.icon || '🃏'}</span>
        <Ring value={progress} size={54} stroke={5} label={`${Math.round(progress * 100)}%`} />
      </span>
      <span className="ak-deck-name">{deck.name}</span>
      {deck.description && <span className="ak-deck-desc">{deck.description}</span>}
      <span className="ak-deck-counts">
        <span className="ak-chip ak-chip--due"><b>{(s.due || 0).toLocaleString()}</b> due</span>
        <span className="ak-chip ak-chip--new"><b>{(s.new || 0).toLocaleString()}</b> new</span>
        <span className="ak-chip"><b>{(deck.card_count || 0).toLocaleString()}</b> cards</span>
        {deck.mine && <span className="ak-chip ak-chip--mine" title="Cards you made with the floating 🃏 button">Yours</span>}
      </span>
      <RatingBar ratings={s.ratings} total={s.seen} />
      {/* 10 — expands on hover with what's inside and the call to action. */}
      <span className="ak-deck-more">
        <span>{(deck.subdecks || []).filter(x => !x.name.includes('::')).length || 'No'} sections · {(s.mature || 0).toLocaleString()} mature</span>
        <span className="ak-deck-cta">Open deck →</span>
      </span>
    </button>
  );
}

// ── Deck ────────────────────────────────────────────────────────────────────

function DeckView({ deck, prefs, setPref, go, onSettings }) {
  const s = deck.stats || {};
  const signedIn = !!getToken();
  const [subdeck, setSubdeck] = useState('');
  const [pile, setPile] = useState('smart');
  const subdecks = deck.subdecks || [];
  const start = (p = pile) => go({
    name: 'study', deck, key: Date.now(),
    options: { pile: p, subdeck, size: prefs.sessionSize, order: prefs.order },
  }, 1);

  const piles = [
    { key: 'smart', label: 'Due, then new', icon: '✨', count: (s.due || 0) + (s.new || 0) },
    { key: 'due', label: 'Due now', icon: '⏰', count: s.due || 0, needsAuth: true },
    { key: 'new', label: 'New only', icon: '🌱', count: s.new || 0 },
    { key: 'all', label: 'Whole deck', icon: '📚', count: deck.card_count || 0 },
  ];

  return (
    <div className="ak-screen ak-deckview">
      <header className="ak-topbar ak-reveal" style={{ '--i': 0 }}>
        <button type="button" className="ak-back" onClick={() => go({ name: 'library' }, -1)} onPointerEnter={() => sfx.hover()}>
          <span aria-hidden="true">←</span> All decks
        </button>
        <div className="ak-topbar-actions"><IconButton label="Preferences" onClick={onSettings}>⚙</IconButton></div>
      </header>

      <section className="ak-deck-hero ak-surface" style={{ '--deck': deck.color || undefined, viewTransitionName: `ak-deck-${deck.id}` }}>
        <span className="ak-deck-hero-icon" aria-hidden="true">{deck.icon || '🃏'}</span>
        <div className="ak-deck-hero-text">
          <h1>{deck.name}</h1>
          {deck.description && <p>{deck.description}</p>}
        </div>
        <div className="ak-deck-hero-stats">
          <Stat value={s.due} label="due" tone="due" motion={prefs.motion} />
          <Stat value={s.new} label="new" tone="new" motion={prefs.motion} />
          <Stat value={s.seen} label="seen" motion={prefs.motion} />
          <Stat value={s.mature} label="mature" tone="ltm" motion={prefs.motion} />
        </div>
      </section>

      <div className="ak-deck-layout">
        <section className="ak-panel ak-reveal" style={{ '--i': 1 }}>
          <h2>Start</h2>
          <StudyExport modes="anki" deck={deck} />
          <div className="ak-piles">
            {piles.map(p => (
              <button
                type="button" key={p.key}
                className={`ak-pile${pile === p.key ? ' is-on' : ''}`}
                disabled={p.needsAuth && !signedIn}
                aria-pressed={pile === p.key}
                onPointerEnter={() => sfx.hover()}
                onClick={() => { sfx.click(); setPile(p.key); }}
              >
                <span aria-hidden="true">{p.icon}</span>
                <span className="ak-pile-label">{p.label}</span>
                <b>{p.count.toLocaleString()}</b>
              </button>
            ))}
          </div>

          <h3>Study by rating</h3>
          {signedIn ? (
            <div className="ak-piles ak-piles--ratings">
              {RATINGS.map(r => {
                const n = s.ratings?.[r.key] || 0;
                return (
                  <button
                    type="button" key={r.key}
                    className={`ak-pile ak-pile--${r.tone}${pile === r.key ? ' is-on' : ''}`}
                    disabled={!n}
                    aria-pressed={pile === r.key}
                    onPointerEnter={() => sfx.hover()}
                    onClick={() => { sfx.click(); setPile(r.key); }}
                  >
                    <span aria-hidden="true">{r.icon}</span>
                    <span className="ak-pile-label">{r.label}</span>
                    <b>{n.toLocaleString()}</b>
                  </button>
                );
              })}
            </div>
          ) : <p className="ak-muted">Sign in to study the cards you rated, such as only your Knowledge Gaps.</p>}

          <div className="ak-session-opts">
            <label>
              <span>Cards</span>
              <select value={prefs.sessionSize} onChange={e => setPref({ sessionSize: Number(e.target.value) })}>
                {[10, 20, 30, 50, 100, 200].map(n => <option key={n} value={n}>{n}</option>)}
              </select>
            </label>
            <label>
              <span>Order</span>
              <select value={prefs.order} onChange={e => setPref({ order: e.target.value })}>
                <option value="deck">Deck order</option>
                <option value="random">Shuffled</option>
              </select>
            </label>
          </div>

          <button
            type="button"
            className="ak-cta ak-magnetic"
            onPointerEnter={() => sfx.hover()}
            onClick={(e) => { ripple(e); sfx.click(); start(); }}
            {...(prefs.motion === 'full' ? magneticHandlers() : {})}
          >
            <span>Start studying</span>
            <span aria-hidden="true">→</span>
          </button>
        </section>

        {subdecks.length > 0 && (
          <section className="ak-panel ak-reveal" style={{ '--i': 2 }}>
            <h2>Sections</h2>
            <div className="ak-subdecks" role="radiogroup" aria-label="Section">
              <button
                type="button" role="radio" aria-checked={subdeck === ''}
                className={`ak-subdeck${subdeck === '' ? ' is-on' : ''}`}
                onClick={() => { sfx.click(); setSubdeck(''); }}
              ><span>Whole deck</span><b>{(deck.card_count || 0).toLocaleString()}</b></button>
              {subdecks.map(sd => {
                const depth = sd.name.split('::').length - 1;
                return (
                  <button
                    type="button" role="radio" key={sd.name} aria-checked={subdeck === sd.name}
                    className={`ak-subdeck${subdeck === sd.name ? ' is-on' : ''}`}
                    style={{ '--depth': depth }}
                    onClick={() => { sfx.click(); setSubdeck(sd.name); }}
                  ><span>{sd.name.split('::').pop()}</span><b>{sd.count.toLocaleString()}</b></button>
                );
              })}
            </div>
          </section>
        )}

        {signedIn && (s.seen || 0) > 0 && (
          <section className="ak-panel ak-reveal" style={{ '--i': 3 }}>
            <h2>How you rated it</h2>
            <div className="ak-dist">
              {RATINGS.map(r => {
                const n = s.ratings?.[r.key] || 0;
                const pct = s.seen ? n / s.seen : 0;
                return (
                  <div key={r.key} className={`ak-dist-row ak-dist-row--${r.tone}`}>
                    <span>{r.icon} {r.label}</span>
                    <span className="ak-dist-track"><span style={{ '--w': `${pct * 100}%` }} /></span>
                    <b>{n.toLocaleString()}</b>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

// ── Study ───────────────────────────────────────────────────────────────────

let keySeq = 0;

function Study({ deck, options, prefs, go, onSettings, onHelp, paused }) {
  const signedIn = !!getToken();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [queue, setQueue] = useState([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [feedback, setFeedback] = useState(null); // 'good' | 'great' | 'miss' | null
  const [leaving, setLeaving] = useState(null);   // the card sliding out
  const [streak, setStreak] = useState(0);
  const [badge, setBadge] = useState(null);
  const [focus, setFocus] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const results = useRef([]);
  const best = useRef(0);
  const earned = useRef(new Set());
  const cardStart = useRef(Date.now());
  const sessionStart = useRef(Date.now());
  const busy = useRef(false);
  const backRef = useRef(null);

  const study = useStudySession({ mode: 'anki', active: !loading && !error, subject: deck.name.slice(0, 40) });
  useStudyActivity('Anki', deck.name, 'anki');

  useEffect(() => {
    const params = new URLSearchParams({ pile: options.pile, limit: String(options.size), order: options.order });
    if (options.subdeck) params.set('subdeck', options.subdeck);
    let alive = true;
    fetch(`${SERVER_URL}/api/anki/decks/${deck.id}/session?${params}`, { headers: authHeaders() })
      .then(async r => ({ ok: r.ok, d: await r.json().catch(() => ({})) }))
      .then(({ ok, d }) => {
        if (!alive) return;
        if (!ok) { setError(d.error || 'Could not load cards.'); setLoading(false); return; }
        setQueue((d.cards || []).map(c => ({ card: c, key: ++keySeq, requeued: false })));
        setLoading(false);
        cardStart.current = Date.now();
        sessionStart.current = Date.now();
      })
      .catch(() => { if (alive) { setError('Could not reach the server.'); setLoading(false); } });
    return () => { alive = false; };
  }, [deck.id, options]);

  useEffect(() => {
    const id = setInterval(() => setElapsed(Math.floor((Date.now() - sessionStart.current) / 1000)), 1000);
    return () => clearInterval(id);
  }, []);

  const item = queue[index];
  const total = queue.length;
  const done = Math.min(index, total);

  const front = useMemo(() => sanitizeCardHtml(item?.card.front_html), [item]);
  const back = useMemo(() => sanitizeCardHtml(item?.card.back_html), [item]);

  const finish = useCallback(() => {
    study.flush();
    go({ name: 'summary', deck, options, result: {
      results: results.current, bestStreak: best.current, seconds: Math.round((Date.now() - sessionStart.current) / 1000),
      badges: [...earned.current],
    } }, 1);
  }, [deck, options, go, study]);

  const flip = useCallback(() => {
    if (!item || flipped || busy.current) return;
    setFlipped(true);
    sfx.flip();
    setTimeout(() => sfx.reveal(), 160);
    study.touch();
    if (prefs.autoplayAudio) {
      setTimeout(() => backRef.current?.querySelector('audio')?.play().catch(() => {}), 350);
    }
  }, [item, flipped, prefs.autoplayAudio, study]);

  const award = useCallback((key) => {
    if (earned.current.has(key)) return;
    earned.current.add(key);
    setBadge(key);
    sfx.achievement();
    setTimeout(() => setBadge(b => (b === key ? null : b)), 2600);
  }, []);

  const rate = useCallback((key, e) => {
    if (!item || !flipped || busy.current) return;
    busy.current = true;
    if (e?.currentTarget) ripple(e);
    const r = RATING_BY_KEY[key];
    const ms = Date.now() - cardStart.current;
    results.current.push({ cardId: item.card.id, rating: key, ms, requeued: item.requeued });
    study.count(r.had, front);

    if (signedIn) {
      fetch(`${SERVER_URL}/api/anki/cards/${item.card.id}/rate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...authHeaders() },
        body: JSON.stringify({ rating: key }),
      }).catch(() => {});
    }

    // Feedback (12 success burst · 13 gentle shake) and the streak (28).
    if (r.had) {
      const n = streak + 1;
      setStreak(n);
      best.current = Math.max(best.current, n);
      const level = key === 'long_term_memory' ? 3 : key === 'fully_understood' ? 2 : 1;
      sfx.correct(level);
      if (n >= 3) setTimeout(() => sfx.streak(n), 180);
      setFeedback(level === 3 ? 'great' : 'good');
      if (n === 5) award('streak5');
      if (n === 10) award('streak10');
      if (n === 25) award('streak25');
    } else {
      setStreak(0);
      sfx.incorrect(key === 'knowledge_gap' ? 2 : 1);
      setFeedback('miss');
    }
    const gaps = results.current.filter(x => x.rating === 'knowledge_gap').length;
    if (gaps === 5) award('gapHunter');
    if (results.current.length === 50) award('marathon');

    // Learning step: a missed card comes back a few cards later this session.
    let nextQueue = queue;
    if (prefs.requeueMissed && (key === 'knowledge_gap' || key === 'careless_miss')) {
      const at = Math.min(queue.length, index + 1 + (key === 'knowledge_gap' ? 3 : 6));
      nextQueue = [...queue.slice(0, at), { card: { ...item.card }, key: ++keySeq, requeued: true }, ...queue.slice(at)];
    }

    const hold = prefs.motion === 'off' ? 60 : 420;
    setTimeout(() => {
      setFeedback(null);
      if (prefs.motion !== 'off') setLeaving({ ...item, flipped: true, front, back, verdict: r.had ? 'had' : 'miss' });
      setQueue(nextQueue);
      setFlipped(false);
      cardStart.current = Date.now();
      sfx.whoosh(1);
      if (index + 1 >= nextQueue.length) {
        if (results.current.length && results.current.every(x => RATING_BY_KEY[x.rating].had) && results.current.length >= 10) award('perfect');
        setTimeout(finish, prefs.motion === 'off' ? 0 : 380);
      } else {
        setIndex(index + 1);
      }
      setTimeout(() => { setLeaving(null); busy.current = false; }, prefs.motion === 'off' ? 0 : 460);
    }, hold);
  }, [item, flipped, signedIn, streak, award, queue, index, prefs.requeueMissed, prefs.motion, front, back, finish, study]);

  // Keyboard: Space/Enter flip, 1–6 rate, F focus, Esc leave, ? help, S settings.
  useEffect(() => {
    const onKey = (e) => {
      if (paused) return;
      if (e.target.closest?.('input, select, textarea, [contenteditable="true"]')) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if ((e.key === ' ' || e.key === 'Enter') && !flipped) { e.preventDefault(); flip(); return; }
      if (flipped && /^[1-6]$/.test(e.key)) { e.preventDefault(); rate(RATINGS[Number(e.key) - 1].key); return; }
      if (e.key === 'f' || e.key === 'F') setFocus(f => !f);
      else if (e.key === 'Escape') { if (results.current.length) finish(); else go({ name: 'deck', deck }, -1); }
      else if (e.key === '?') onHelp();
      else if (e.key === 's' || e.key === 'S') onSettings();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [paused, flipped, flip, rate, finish, go, deck, onHelp, onSettings]);

  const surface = prefs.motion === 'full' ? surfaceHandlers({ tilt: prefs.tilt, max: 4 }) : {};
  const mm = String(Math.floor(elapsed / 60)).padStart(2, '0');
  const ss = String(elapsed % 60).padStart(2, '0');

  return (
    <div className={`ak-screen ak-study${focus ? ' is-focus' : ''}`}>
      <header className="ak-study-bar">
        <IconButton label="End session" onClick={() => (results.current.length ? finish() : go({ name: 'deck', deck }, -1))}>✕</IconButton>
        <div className="ak-study-title">
          <span className="ak-study-deck">{deck.icon} {deck.name}</span>
          {item?.card.subdeck && <span className="ak-study-sub">{item.card.subdeck.split('::').join(' › ')}</span>}
        </div>
        <div className={`ak-streak${streak >= 3 ? ' is-hot' : ''}`} aria-label={`Streak ${streak}`} title="Cards in a row you had">
          <span className="ak-flame" aria-hidden="true">🔥</span>
          <b key={streak} className="ak-streak-n">{streak}</b>
        </div>
        <span className="ak-timer" aria-label="Time">{mm}:{ss}</span>
        <Ring value={total ? done / total : 0} size={42} stroke={4} label={`${done}`} sub={`/${total}`} className="ak-study-ring" />
        <IconButton label="Focus mode (F)" onClick={() => setFocus(f => !f)}>{focus ? '◱' : '◰'}</IconButton>
        <IconButton label="Preferences (S)" onClick={onSettings}>⚙</IconButton>
      </header>
      <div className="ak-progress" aria-hidden="true"><span style={{ '--p': total ? done / total : 0 }} /></div>

      {!signedIn && <p className="ak-note ak-note--slim">Guest session: ratings are not saved. <a href="/">Sign in</a> to keep your schedule.</p>}

      <main className="ak-stage">
        {loading && <div className="ak-card-shell"><div className="ak-card ak-skeleton ak-card--loading" /></div>}
        {!loading && error && <div className="ak-empty"><b>Could not start</b><p>{error}</p></div>}
        {!loading && !error && total === 0 && (
          <div className="ak-empty">
            <span className="ak-empty-icon" aria-hidden="true">🎉</span>
            <b>Nothing to study here</b>
            <p>No cards match this choice right now. Pick another pile or come back when cards are due.</p>
            <button type="button" className="ak-btn" onClick={() => go({ name: 'deck', deck }, -1)}>Back to the deck</button>
          </div>
        )}

        {leaving && (
          <div className={`ak-card-shell is-leaving is-leaving--${leaving.verdict}`} aria-hidden="true">
            <div className="ak-card is-flipped">
              <div className="ak-face ak-face--front"><div className="ak-content" dangerouslySetInnerHTML={{ __html: leaving.front }} /></div>
              <div className="ak-face ak-face--back"><div className="ak-content" dangerouslySetInnerHTML={{ __html: leaving.back }} /></div>
            </div>
          </div>
        )}

        {item && !loading && (
          <div key={item.key} className={`ak-card-shell is-entering${feedback ? ` is-${feedback}` : ''}`}>
            <div
              className={`ak-card ak-surface${flipped ? ' is-flipped' : ''}`}
              onClick={() => !flipped && flip()}
              role="button"
              tabIndex={-1}
              aria-label={flipped ? 'Answer' : 'Question. Press space to show the answer.'}
              {...surface}
            >
              <div className="ak-face ak-face--front">
                <span className="ak-face-label">{item.requeued ? 'Again' : item.card.state ? 'Review' : 'New'}</span>
                <div className="ak-content" dangerouslySetInnerHTML={{ __html: front }} />
                <span className="ak-tap-hint" aria-hidden="true">Tap the card to reveal</span>
              </div>
              <div className="ak-face ak-face--back">
                <span className="ak-face-label">Answer</span>
                <div className="ak-content ak-content--back" ref={backRef} dangerouslySetInnerHTML={{ __html: back }} />
                {prefs.showTags && item.card.tags?.length > 0 && (
                  <div className="ak-tags">{item.card.tags.slice(0, 8).map(t => <span key={t}>#{t.split('::').pop()}</span>)}</div>
                )}
              </div>
            </div>
            {feedback && feedback !== 'miss' && (
              <div className={`ak-burst ak-burst--${feedback}`} aria-hidden="true">
                <span className="ak-burst-check">✓</span>
                {Array.from({ length: 12 }).map((_, i) => <i key={i} style={{ '--a': `${i * 30}deg` }} />)}
              </div>
            )}
          </div>
        )}
      </main>

      {item && !loading && (
        <footer className="ak-controls">
          {!flipped ? (
            <button
              type="button"
              className="ak-cta ak-cta--reveal ak-magnetic"
              onClick={(e) => { ripple(e); flip(); }}
              onPointerEnter={() => sfx.hover()}
              {...(prefs.motion === 'full' ? magneticHandlers(0.18) : {})}
            >
              Show answer <kbd>Space</kbd>
            </button>
          ) : (
            <div className="ak-rate">
              {[false, true].map(had => (
                <div key={String(had)} className={`ak-rate-group ak-rate-group--${had ? 'had' : 'missed'}`}>
                  <span className="ak-rate-head">{had ? 'Had it' : 'Didn’t have it'}</span>
                  <div className="ak-rate-row">
                    {RATINGS.filter(r => r.had === had).map(r => {
                      const n = RATINGS.indexOf(r) + 1;
                      return (
                        <button
                          type="button" key={r.key}
                          className={`ak-rate-btn ak-rate-btn--${r.tone}`}
                          style={{ '--i': n }}
                          onPointerEnter={() => sfx.hover()}
                          onClick={(e) => rate(r.key, e)}
                        >
                          <span className="ak-rate-icon" aria-hidden="true">{r.icon}</span>
                          <span className="ak-rate-label">{r.label}</span>
                          {prefs.showIntervals && <span className="ak-rate-next">{describeInterval(previewInterval(item.card.state, r.key))}</span>}
                          <kbd>{n}</kbd>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </footer>
      )}

      {badge && (
        <div className="ak-badge-toast" role="status">
          <span className="ak-badge-medal" aria-hidden="true">{BADGES[badge].icon}</span>
          <span><b>{BADGES[badge].title}</b><small>{BADGES[badge].text}</small></span>
        </div>
      )}
    </div>
  );
}

// ── Summary ─────────────────────────────────────────────────────────────────

function Summary({ deck, result, options, prefs, go }) {
  const rs = result.results;
  const counts = Object.fromEntries(RATINGS.map(r => [r.key, rs.filter(x => x.rating === r.key).length]));
  const had = rs.filter(x => RATING_BY_KEY[x.rating].had).length;
  const pct = rs.length ? had / rs.length : 0;
  const gaps = counts.knowledge_gap + counts.careless_miss;
  const unique = new Set(rs.map(x => x.cardId)).size;
  const pctShown = useCountUp(Math.round(pct * 100), { enabled: prefs.motion !== 'off', duration: 1100 });

  useEffect(() => {
    sfx.complete();
    let stop = () => {};
    const t = setTimeout(() => {
      if (prefs.motion !== 'off' && rs.length) stop = confetti({ x: 0.5, y: 0.32 }, { count: pct >= 0.8 ? 200 : 110 });
    }, 250);
    return () => { clearTimeout(t); stop(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const again = (pile) => go({ name: 'study', deck, key: Date.now(), options: { ...options, pile } }, 1);
  const mm = Math.floor(result.seconds / 60);
  const ss = result.seconds % 60;

  return (
    <div className="ak-screen ak-summary">
      <section className="ak-summary-hero ak-reveal" style={{ '--i': 0 }}>
        <p className="ak-eyebrow">{deck.icon} {deck.name}</p>
        <h1 className="ak-title ak-title--sm"><span className="ak-holo-text">Session complete</span></h1>
        <div className="ak-summary-ring">
          <Ring value={pct} size={176} stroke={12} label={`${pctShown}%`} sub="had it" />
        </div>
        <div className="ak-hero-stats">
          <Stat value={unique} label="cards" motion={prefs.motion} />
          <Stat value={rs.length} label="ratings" motion={prefs.motion} />
          <Stat value={result.bestStreak} label="best streak" tone="new" motion={prefs.motion} />
          <div className="ak-stat"><b>{mm}:{String(ss).padStart(2, '0')}</b><span>time</span></div>
        </div>
      </section>

      {result.badges.length > 0 && (
        <section className="ak-badges ak-reveal" style={{ '--i': 1 }}>
          {result.badges.map((b, i) => (
            <div key={b} className="ak-badge" style={{ '--i': i }}>
              <span className="ak-badge-medal" aria-hidden="true">{BADGES[b].icon}</span>
              <b>{BADGES[b].title}</b>
              <small>{BADGES[b].text}</small>
            </div>
          ))}
        </section>
      )}

      <section className="ak-panel ak-reveal" style={{ '--i': 2 }}>
        <h2>Your ratings</h2>
        <div className="ak-dist">
          {RATINGS.map(r => (
            <div key={r.key} className={`ak-dist-row ak-dist-row--${r.tone}`}>
              <span>{r.icon} {r.label}</span>
              <span className="ak-dist-track"><span style={{ '--w': `${rs.length ? (counts[r.key] / rs.length) * 100 : 0}%` }} /></span>
              <b>{counts[r.key]}</b>
            </div>
          ))}
        </div>
        {gaps > 0 && (
          <p className="ak-muted">
            {gaps} {gaps === 1 ? 'card' : 'cards'} you missed {gaps === 1 ? 'comes' : 'come'} back within minutes. Hitting them again now, while they are fresh, is the quickest way to close the gap.
          </p>
        )}
      </section>

      <div className="ak-summary-actions ak-reveal" style={{ '--i': 3 }}>
        {getToken() && counts.knowledge_gap > 0 && (
          <button type="button" className="ak-cta" onClick={() => { sfx.click(); again('knowledge_gap'); }}>
            🧠 Review my Knowledge Gaps
          </button>
        )}
        <button type="button" className="ak-btn" onClick={() => { sfx.click(); again(options.pile === 'knowledge_gap' ? 'smart' : options.pile); }}>Another round</button>
        <button type="button" className="ak-btn ak-btn--ghost" onClick={() => go({ name: 'library' }, -1)}>All decks</button>
      </div>
    </div>
  );
}

// ── Preferences drawer ──────────────────────────────────────────────────────

function Preferences({ prefs, setPref, reset, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  return (
    <div className="ak-drawer-wrap" onClick={onClose}>
      <aside className="ak-drawer" role="dialog" aria-label="Preferences" onClick={e => e.stopPropagation()}>
        <header>
          <h2>Preferences</h2>
          <IconButton label="Close" onClick={onClose}>✕</IconButton>
        </header>

        <section>
          <h3>Look</h3>
          <div className="ak-themes">
            {THEMES.map(t => (
              <button type="button" key={t.id}
                className={`ak-theme-swatch${prefs.theme === t.id ? ' is-on' : ''}`}
                style={{ '--a': t.swatch[0], '--b': t.swatch[1] }}
                aria-pressed={prefs.theme === t.id}
                onClick={() => { sfx.click(); setPref({ theme: t.id }); }}
              ><span /><b>{t.label}</b></button>
            ))}
          </div>
          <span className="ak-field-label">Background</span>
          <Seg prefs={prefs} setPref={setPref} k="background" options={BACKGROUNDS} />
          <span className="ak-field-label">Motion</span>
          <Seg prefs={prefs} setPref={setPref} k="motion" options={[{ id: 'full', label: 'Full' }, { id: 'reduced', label: 'Calm' }, { id: 'off', label: 'Off' }]} />
          <Toggle prefs={prefs} setPref={setPref} k="spotlight" label="Spotlight" hint="Light follows your pointer over cards." />
          <Toggle prefs={prefs} setPref={setPref} k="tilt" label="3D tilt" hint="Cards lean toward your pointer." />
          <Toggle prefs={prefs} setPref={setPref} k="holo" label="Holographic sheen" hint="A soft rainbow glint on the flashcard." />
          <Toggle prefs={prefs} setPref={setPref} k="cursorTrail" label="Cursor trail" />
        </section>

        <section>
          <h3>Reading</h3>
          <span className="ak-field-label">Card font</span>
          <Seg prefs={prefs} setPref={setPref} k="font" options={FONTS} />
          <label className="ak-range">
            <span>Text size <b>{prefs.fontSize}px</b></span>
            <input type="range" min="14" max="30" step="1" value={prefs.fontSize} onChange={e => setPref({ fontSize: Number(e.target.value) })} />
          </label>
          <span className="ak-field-label">Line spacing</span>
          <Seg prefs={prefs} setPref={setPref} k="lineHeight" options={[{ id: 'normal', label: 'Compact' }, { id: 'relaxed', label: 'Relaxed' }]} />
          <span className="ak-field-label">Card width</span>
          <Seg prefs={prefs} setPref={setPref} k="cardWidth" options={[{ id: 'focused', label: 'Focused' }, { id: 'wide', label: 'Wide' }]} />
          <Toggle prefs={prefs} setPref={setPref} k="showTags" label="Show tags on the answer" />
        </section>

        <section>
          <h3>Learning</h3>
          <Toggle prefs={prefs} setPref={setPref} k="requeueMissed" label="Bring missed cards back this session" hint="Knowledge Gaps return 3 cards later, careless misses 6." />
          <Toggle prefs={prefs} setPref={setPref} k="showIntervals" label="Show next review on each rating" />
          <Toggle prefs={prefs} setPref={setPref} k="autoplayAudio" label="Play card audio on reveal" />
          <span className="ak-field-label">Cards per session</span>
          <Seg prefs={prefs} setPref={setPref} k="sessionSize" options={[10, 20, 30, 50, 100].map(n => ({ id: n, label: String(n) }))} />
          <span className="ak-field-label">Order</span>
          <Seg prefs={prefs} setPref={setPref} k="order" options={[{ id: 'deck', label: 'Deck order' }, { id: 'random', label: 'Shuffled' }]} />
        </section>

        <section>
          <h3>Sound</h3>
          <Toggle prefs={prefs} setPref={setPref} k="sound" label="Sound effects" />
          <label className="ak-range">
            <span>Volume <b>{Math.round(prefs.volume * 100)}%</b></span>
            <input type="range" min="0" max="1" step="0.05" value={prefs.volume}
              onChange={e => setPref({ volume: Number(e.target.value) })}
              onPointerUp={() => sfx.correct(1)} />
          </label>
          <Toggle prefs={prefs} setPref={setPref} k="uiSounds" label="Hover and click ticks" />
          <Toggle prefs={prefs} setPref={setPref} k="ambientAudio" label="Ambient atmosphere" hint="A quiet, warm pad under your study." />
        </section>

        <footer>
          <button type="button" className="ak-btn ak-btn--ghost" onClick={() => { sfx.click(); reset(); }}>Reset to defaults</button>
        </footer>
      </aside>
    </div>
  );
}

function Toggle({ prefs, setPref, k, label, hint }) {
  return (
    <label className="ak-toggle">
      <span><b>{label}</b>{hint && <small>{hint}</small>}</span>
      <input type="checkbox" checked={!!prefs[k]} onChange={e => { sfx.click(); setPref({ [k]: e.target.checked }); }} />
      <i aria-hidden="true" />
    </label>
  );
}

function Seg({ prefs, setPref, k, options }) {
  return (
    <div className="ak-seg" role="radiogroup">
      {options.map(o => (
        <button type="button" key={o.id} role="radio" aria-checked={prefs[k] === o.id}
          className={prefs[k] === o.id ? 'is-on' : ''}
          onClick={() => { sfx.click(); setPref({ [k]: o.id }); }}
        >{o.label}</button>
      ))}
    </div>
  );
}

function Shortcuts({ onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape' || e.key === '?') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  const rows = [
    ['Space / Enter', 'Show the answer'],
    ['1 · 2 · 3', 'Knowledge Gap · Careless Miss · Lucky Guess'],
    ['4 · 5 · 6', 'Somewhat Know · Fully Understood · Long-term Memory'],
    ['F', 'Focus mode'],
    ['S', 'Preferences'],
    ['Esc', 'End the session'],
    ['?', 'This list'],
  ];
  return (
    <div className="ak-drawer-wrap ak-drawer-wrap--center" onClick={onClose}>
      <div className="ak-modal" role="dialog" aria-label="Keyboard shortcuts" onClick={e => e.stopPropagation()}>
        <h2>Keyboard shortcuts</h2>
        <dl>{rows.map(([k, v]) => <div key={k}><dt><kbd>{k}</kbd></dt><dd>{v}</dd></div>)}</dl>
        <button type="button" className="ak-btn" onClick={onClose}>Got it</button>
      </div>
    </div>
  );
}
