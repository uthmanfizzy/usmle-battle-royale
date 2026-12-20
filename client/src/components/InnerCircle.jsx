import StudyExport from './StudyExport';
import QuestionNotes from './QuestionNotes';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { SERVER_URL } from '../serverUrl';
import { sfx } from '../minigameSfx';
import SfxToggle from './SfxToggle';
import { useStudySession } from '../studySession';
import { useStudyActivity } from '../studyPresence';
import { useFaRatings, useMyFaRatings, FA_RATING_GROUPS, FA_RATINGS, FA_RATING_FILTERS } from './FARatings';
import './InnerCircle.css';

/**
 * Inner Circle — Story Mode's Step 2 CK campaign. Its Qbank is built for
 * learning rather than for looking like an exam:
 *
 *   • a reading column held to ~68 characters, set in Atkinson Hyperlegible
 *     (a typeface drawn for legibility) at a comfortable size and leading,
 *     with three reading themes and three text sizes the student can pick;
 *   • colour that means something — green/red only for right/wrong (always
 *     with a ✓/✗ so it never depends on colour alone), gold only for the
 *     line to remember;
 *   • the explanation one sentence per line, the key phrase marked, and a
 *     single "take-home" line boxed apart so it is the last thing read;
 *   • 30 seconds a question on a ring clock that can be paused at any time
 *     (button or P; the question is hidden while paused, and the clock
 *     also pauses itself if the tab is left);
 *   • any mix of systems and topics, or all of them, and "study by your rating" with the
 *     six recall ratings (fa_question_ratings, mode inner_circle).
 */

const SECONDS = 30;
const IMAGE_BONUS = 10;   // extra seconds on a picture question
const LETTERS = ['A', 'B', 'C', 'D', 'E'];
const COUNT_LABEL = { 0: 'All' };

// The three Inner Circle tracks. Each keeps its own ratings and study time
// (rating mode / study mode), so Clinical Application performance is tracked
// apart from Rapid Recall.
const TRACKS = [
  {
    id: 'rapid', label: 'Rapid Recall', icon: '⚡', lines: '1–2 lines', kind: 'Direct conceptual recall',
    purpose: 'Know the facts, diagnostic clues, thresholds, mechanisms and first-line treatments from Inner Circle.',
    seconds: SECONDS, mode: 'inner_circle',
  },
  {
    id: 'clinical', label: 'Clinical Application', icon: '🩺', lines: '3–5 lines', kind: 'Up to 7 with labs',
    purpose: 'Recognize diagnoses, interpret findings, distinguish close differentials and apply management principles.',
    seconds: 75, mode: 'inner_circle_ca',
  },
  {
    id: 'challenge', label: 'Challenge', icon: '🧩', lines: '7+ lines', kind: 'NBME-length, set by the case',
    purpose: 'Act on the findings that matter despite competing diagnoses, uncertainty and distracting details.',
    seconds: 120, mode: 'inner_circle_ch',
  },
];
const trackOf = (id) => TRACKS.find(t => t.id === id && !t.soon) || TRACKS[0];

// First Aid for the Step 2 CK-style system list; live ones come from the server.
const ALL_SYSTEMS = [
  ['endo', 'Endocrinology', '🦋'], ['cardio', 'Cardiology', '🫀'], ['pulm', 'Pulmonology', '🫁'],
  ['gi', 'Gastroenterology', '🍽️'], ['renal', 'Nephrology', '💧'], ['heme', 'Hematology & Oncology', '🩸'],
  ['micro', 'Microbiology & Infectious Disease', '🦠'], ['neuro', 'Neurology', '🧠'], ['psych', 'Psychiatry', '💭'],
  ['ob', 'Obstetrics', '🤰'], ['gyn', 'Gynecology', '🌸'], ['peds', 'Pediatrics', '🧸'],
  ['msk', 'Rheumatology & MSK', '🦴'], ['derm', 'Dermatology', '🧴'], ['ethics', 'Ethics & Biostatistics', '⚖️'],
].map(([id, name, icon]) => ({ id, name, icon }));

// ── Reading preferences (per device; a convenience, so failures are ignored) ──
const PREFS_KEY = 'mv_ic_prefs';
const THEMES = [
  { id: 'day', label: 'Day', swatch: '#fbf8f2' },
  { id: 'sepia', label: 'Sepia', swatch: '#f3e7cf' },
  { id: 'night', label: 'Night', swatch: '#151a2c' },
];
const SIZES = ['S', 'M', 'L'];
// Answer modes: classic = one pick, then the answer; retry = a wrong pick is
// marked with why it is wrong and the student picks again until right (the
// first pick is still what counts for the score).
const MODES = [
  { id: 'classic', label: 'One attempt', hint: 'Pick once, then see the answer' },
  { id: 'retry', label: 'Keep trying', hint: 'A wrong pick shows why it is wrong, then you choose again' },
];
function loadPrefs() {
  try {
    const p = JSON.parse(localStorage.getItem(PREFS_KEY) || '{}');
    return {
      theme: THEMES.some(t => t.id === p.theme) ? p.theme : 'day', size: [0, 1, 2].includes(p.size) ? p.size : 1,
      mode: MODES.some(m => m.id === p.mode) ? p.mode : 'classic',
      timed: p.timed !== false,
      track: trackOf(p.track).id,
    };
  } catch { return { theme: 'day', size: 1, mode: 'classic', timed: true, track: 'rapid' }; }
}
function savePrefs(p) { try { localStorage.setItem(PREFS_KEY, JSON.stringify(p)); } catch { /* not remembered */ } }

// One sentence per line: split after . ! ? (allowing a closing quote/bracket
// or the end of a == mark) where the next sentence starts with a capital,
// digit, quote or bracket (or a == mark).
const SENTENCE_BREAK = /(?<=[.!?](?:["”')]|==)*)\s+(?=(?:==)?["“(]?[A-Z0-9])/;

// One paragraph with ==key terms== picked out (why-wrong notes).
function Marked({ text }) {
  return String(text || '').split('==').map((p, i) => (
    !p ? null : i % 2 ? <mark key={i} className="ic-key">{p}</mark> : <span key={i}>{p}</span>
  ));
}

function Explanation({ text }) {
  let open = false;
  const lines = String(text || '').split(SENTENCE_BREAK).map(sentence => sentence.split('==').map((p, i) => {
    const gold = i === 0 ? open : (open = !open);
    if (!p) return null;
    return gold ? <mark key={i} className="ic-key">{p}</mark> : <span key={i}>{p}</span>;
  }));
  return (
    <div className="ic-expl">
      {lines.map((l, i) => <p key={i} className="ic-expl-line" style={{ '--i': i }}>{l}</p>)}
    </div>
  );
}

/**
 * A picture from the notes: under the stem (an image question) or under the
 * explanation. Click or Enter opens it full screen; Esc or a click closes it.
 */
function Figure({ src, alt, caption, className = '' }) {
  const [zoom, setZoom] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!zoom) return undefined;
    // While enlarged, keys belong to the picture: no answering or skipping behind it.
    const key = (e) => {
      e.stopPropagation();
      if (['Escape', 'Enter', ' '].includes(e.key)) { e.preventDefault(); setZoom(false); }
    };
    window.addEventListener('keydown', key, true);
    return () => window.removeEventListener('keydown', key, true);
  }, [zoom]);
  if (failed) return null;
  return (
    <figure className={`ic-fig ${className}`}>
      <button type="button" className="ic-fig-btn" onClick={() => setZoom(true)} aria-label={`Enlarge picture: ${alt}`}>
        <img src={src} alt={alt} loading="lazy" decoding="async" onError={() => setFailed(true)} />
        <span className="ic-fig-zoom" aria-hidden="true">⤢</span>
      </button>
      {caption && <figcaption>{caption}</figcaption>}
      {zoom && (
        <div className="ic-lightbox" role="dialog" aria-label={alt} onClick={() => setZoom(false)}>
          <img src={src} alt={alt} />
          <button type="button" className="ic-lightbox-x" aria-label="Close picture" autoFocus>✕</button>
        </div>
      )}
    </figure>
  );
}

/** The clock as a ring that empties; amber in the last 10 s. */
function RingClock({ msLeft, total = SECONDS, paused, done }) {
  const frac = Math.max(0, Math.min(1, msLeft / (total * 1000)));
  const r = 22;
  const c = 2 * Math.PI * r;
  const secs = Math.ceil(msLeft / 1000);
  const low = !done && secs <= 10;
  return (
    <div className={`ic-ring${low ? ' is-low' : ''}${paused ? ' is-paused' : ''}${done ? ' is-done' : ''}`}
      role="timer" aria-label={done ? 'Answered' : `${secs} seconds left${paused ? ', paused' : ''}`}>
      <svg viewBox="0 0 52 52" aria-hidden="true">
        <circle className="ic-ring-track" cx="26" cy="26" r={r} />
        <circle className="ic-ring-fill" cx="26" cy="26" r={r}
          strokeDasharray={c} strokeDashoffset={c * (1 - (done ? 0 : frac))} />
      </svg>
      <b>{done ? '✓' : paused ? 'II' : secs}</b>
    </div>
  );
}

function ReadingPrefs({ prefs, setPrefs }) {
  const set = (p) => { const next = { ...prefs, ...p }; setPrefs(next); savePrefs(next); sfx.select(); };
  return (
    <div className="ic-prefs" role="group" aria-label="Reading settings">
      <div className="ic-prefs-group" role="radiogroup" aria-label="Reading theme">
        {THEMES.map(t => (
          <button key={t.id} type="button" role="radio" aria-checked={prefs.theme === t.id} title={`${t.label} theme`}
            className={`ic-swatch${prefs.theme === t.id ? ' is-on' : ''}`} style={{ '--sw': t.swatch }}
            onClick={() => set({ theme: t.id })}>
            <span className="ic-sr">{t.label}</span>
          </button>
        ))}
      </div>
      <div className="ic-prefs-group" role="radiogroup" aria-label="Text size">
        {SIZES.map((s, i) => (
          <button key={s} type="button" role="radio" aria-checked={prefs.size === i} title={`Text size ${s}`}
            className={`ic-size ic-size--${i}${prefs.size === i ? ' is-on' : ''}`} onClick={() => set({ size: i })}>
            A
          </button>
        ))}
      </div>
    </div>
  );
}

// ── Opener ────────────────────────────────────────────────────────────────

// Picked topics are "system::topic" keys, so topics from several systems can
// be picked at once (and two systems may share a topic name).
const topicKey = (sysId, topic) => `${sysId}::${topic}`;

function TopicPicker({ system, topics, setTopics }) {
  const [open, setOpen] = useState(() => new Set());
  const has = (id) => topics.includes(topicKey(system.id, id));
  const toggleTopic = (id) => {
    sfx.select();
    const k = topicKey(system.id, id);
    setTopics(t => (t.includes(k) ? t.filter(x => x !== k) : [...t, k]));
  };
  const toggleSection = (sec) => {
    sfx.select();
    const ids = sec.topics.map(t => topicKey(system.id, t.id));
    const all = ids.every(k => topics.includes(k));
    setTopics(t => (all ? t.filter(x => !ids.includes(x)) : [...new Set([...t, ...ids])]));
  };
  const toggleOpen = (id) => setOpen(o => { const n = new Set(o); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  return (
    <div className="ic-sections">
      {system.sections.map((sec, si) => {
        const picked = sec.topics.filter(t => has(t.id)).length;
        const state = picked === 0 ? 'none' : picked === sec.topics.length ? 'all' : 'some';
        const isOpen = open.has(sec.id);
        return (
          <section key={sec.id} className={`ic-sec${isOpen ? ' is-open' : ''}`} style={{ '--i': si }}>
            <div className="ic-sec-head">
              <button type="button" className={`ic-check is-${state}`} role="checkbox"
                aria-checked={state === 'all' ? 'true' : state === 'some' ? 'mixed' : 'false'}
                aria-label={`All of ${sec.id}`} onClick={() => toggleSection(sec)}>
                <span aria-hidden="true">{state === 'all' ? '✓' : state === 'some' ? '–' : ''}</span>
              </button>
              <button type="button" className="ic-sec-title" aria-expanded={isOpen} onClick={() => toggleOpen(sec.id)}>
                <span className="ic-sec-name">{sec.id}</span>
                <span className="ic-sec-meta">
                  {picked ? `${picked} of ${sec.topics.length} topics` : `${sec.topics.length} topics`} · {sec.count} q
                </span>
                <span className="ic-sec-caret" aria-hidden="true">▾</span>
              </button>
            </div>
            {isOpen && (
              <div className="ic-topics" role="group" aria-label={`${sec.id} topics`}>
                {sec.topics.map(t => (
                  <button key={t.id} type="button" className={`ic-topic${has(t.id) ? ' is-on' : ''}`}
                    aria-pressed={has(t.id)} onClick={() => toggleTopic(t.id)}>
                    <span className="ic-topic-tick" aria-hidden="true">{has(t.id) ? '✓' : '+'}</span>
                    {t.id} <small>{t.count}</small>
                  </button>
                ))}
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}

function TrackPicker({ track, setTrack }) {
  return (
    <div className="ic-tracks" role="radiogroup" aria-label="Question type">
      {TRACKS.map((t, i) => {
        const on = track === t.id;
        return (
          <button key={t.id} type="button" role="radio" aria-checked={on} disabled={t.soon} style={{ '--i': i }}
            className={`ic-track${on ? ' is-on' : ''}${t.soon ? ' is-soon' : ''}`}
            onClick={() => { if (!on) { sfx.select(); setTrack(t.id); } }}>
            <span className="ic-track-icon" aria-hidden="true">{t.icon}</span>
            <span className="ic-track-body">
              <b className="ic-track-name">{t.label}{t.soon && <small className="ic-track-soon">Coming soon</small>}</b>
              <span className="ic-track-meta">{t.lines} · {t.kind}</span>
              <span className="ic-track-purpose"><b>Purpose:</b> {t.purpose}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

function Opener({ catalog, error, systems, setSystems, systemId, setSystemId, topics, setTopics, count, setCount, byRating, setByRating, mine, mode, setMode, timed, setTimed, track, setTrack, onStart, onExit }) {
  const T = trackOf(track);
  const clinical = T.id !== 'rapid';
  const challenge = T.id === 'challenge';
  const live = catalog?.systems || [];
  const system = live.find(s => s.id === systemId);
  const chosen = live.filter(s => systems.includes(s.id));
  const allTopics = system ? system.sections.flatMap(s => s.topics) : [];
  const mineHere = topics.filter(k => k.startsWith(`${systemId}::`));
  // The questions in play: for each chosen system, its picked topics, or the
  // whole system when none are picked.
  const poolIds = useMemo(() => chosen.flatMap(sys => {
    const picks = topics.filter(k => k.startsWith(`${sys.id}::`));
    if (!picks.length) return sys.ids;
    return sys.sections.flatMap(sec => sec.topics).filter(t => picks.includes(topicKey(sys.id, t.id))).flatMap(t => t.ids);
  }), [catalog, chosen.map(s => s.id).join(), topics]); // eslint-disable-line react-hooks/exhaustive-deps
  // A system tile adds or removes that system (at least one stays in).
  const toggleSystem = (id) => {
    sfx.select();
    setByRating([]);
    if (!systems.includes(id)) { setSystems([...systems, id]); setSystemId(id); return; }
    if (systems.length === 1) { setSystemId(id); return; }
    const rest = systems.filter(x => x !== id);
    setSystems(rest);
    setTopics(t => t.filter(k => !k.startsWith(`${id}::`)));
    if (systemId === id) setSystemId(rest[0]);
  };
  const title = chosen.length > 2 ? `${chosen.length} systems` : (chosen.map(s => s.name).join(' + ') || 'Endocrinology');
  const countFor = (key) => (key === 'unrated'
    ? poolIds.filter(id => !mine.ratings[id]).length
    : poolIds.filter(id => mine.ratings[id] === key).length);
  const pool = byRating.length ? byRating.reduce((n, k) => n + countFor(k), 0) : poolIds.length;
  const blockN = count && count < pool ? count : pool;
  const toggleRating = (key) => { sfx.select(); setByRating(r => (r.includes(key) ? r.filter(x => x !== key) : [...r, key])); };

  return (
    <div className="ic-opener">
      <aside className="ic-rail" aria-label="Systems">
        <span className="ic-eyebrow">SYSTEMS</span>
        <span className="ic-rail-hint">Tap to add or remove. Mix as many as you like.</span>
        {ALL_SYSTEMS.map((s, i) => {
          const l = live.find(x => x.id === s.id);
          const on = systems.includes(s.id);
          return (
            <button key={s.id} type="button" disabled={!l} style={{ '--i': i }}
              role="checkbox" aria-checked={on}
              className={`ic-rail-row${on ? ' is-on' : ''}${l ? '' : ' is-soon'}`}
              onClick={() => toggleSystem(s.id)}>
              <span className="ic-rail-icon" aria-hidden="true">{on ? '✓' : s.icon}</span>
              <span className="ic-rail-name">{s.name}</span>
              <b>{l ? l.count : 'soon'}</b>
            </button>
          );
        })}
      </aside>

      <div className="ic-setup">
        <TrackPicker track={T.id} setTrack={setTrack} />
        <span className="ic-eyebrow">STEP 2 CK · {T.label.toUpperCase()}</span>
        <h1 className="ic-title">{title}</h1>
        <StudyExport modes={T.mode} />
        {challenge ? (
          <p className="ic-lede">
            NBME-style Step 2 CK vignettes, as long as the case needs, with the histories, labs, imaging and
            incidental findings of a real chart. Some details decide the answer and some are there to distract: pick
            out what matters, weigh the competing diagnoses and choose what to do now. Each explanation names the
            decisive clues, the distracting findings, the closest wrong option and when each other option would be right.
          </p>
        ) : clinical ? (
          <p className="ic-lede">
            Step 2 CK-style vignettes that make you use each Inner Circle concept: the diagnosis, the next best step,
            the right test or the first-line treatment. Each explanation walks through the clinical reasoning, names
            the deciding clue and says when each wrong option would have been right. Missed one? Ask for a different
            scenario of the same concept.
          </p>
        ) : (
          <p className="ic-lede">
            Short clinical vignettes on every high-yield concept in the Inner Circle notes. Each answer includes
            a clear explanation in full sentences and one line to take home. Rate how well you knew each one, and
            come back to your knowledge gaps later.
          </p>
        )}
        {clinical && !live.length && catalog && <p className="ic-note">No {T.label} questions yet.</p>}

        <div className="ic-howto" aria-label="How it works">
          {timed ? <span><b>{T.seconds} s</b> per question</span> : <span><b>Untimed</b></span>}
          {clinical && !challenge && <span><b>Ask me again</b> · a new scenario, same concept</span>}
          {challenge && <span><b>Reasoning pathway</b> · decisive clues · distractors named</span>}
          {chosen.some(s => s.images > 0) && <span><b>{chosen.reduce((n, s) => n + (s.images || 0), 0)}</b> picture questions{timed && <> · <b>+10 s</b> each</>}</span>}
          <span><b>Pause</b> any time · <kbd>P</kbd></span>
          <span><kbd>1</kbd>–<kbd>5</kbd> answer · <kbd>Enter</kbd> next</span>
          <span className="ic-howto-mouse"><b>Right-click</b> an option to cross it out</span>
          {mode === 'retry' && <span><b>Keep trying</b> · your first pick is the one scored</span>}
        </div>

        {system && (
          <div className="ic-block">
            <div className="ic-block-head">
              <h2 className="ic-h2">Topics{chosen.length > 1 ? ` · ${system.name}` : ''}</h2>
              <span className="ic-hint">{mineHere.length ? `${mineHere.length} picked` : 'None picked = every topic'}</span>
              <div className="ic-block-actions">
                <button type="button" className="ic-link" onClick={() => { sfx.select(); setTopics(t => [...new Set([...t, ...allTopics.map(x => topicKey(systemId, x.id))])]); }}>Select all</button>
                <button type="button" className="ic-link" disabled={!mineHere.length} onClick={() => { sfx.select(); setTopics(t => t.filter(k => !k.startsWith(`${systemId}::`))); }}>Clear</button>
              </div>
            </div>
            {chosen.length > 1 && (
              <div className="ic-chips ic-sys-tabs" role="tablist" aria-label="Topics of which system">
                {chosen.map(s => {
                  const n = topics.filter(k => k.startsWith(`${s.id}::`)).length;
                  return (
                    <button key={s.id} type="button" role="tab" aria-selected={s.id === systemId}
                      className={`ic-chip${s.id === systemId ? ' is-on' : ''}`}
                      onClick={() => { sfx.select(); setSystemId(s.id); }}>
                      <span aria-hidden="true">{s.icon}</span> {s.name} <small>{n ? `${n} topics` : 'all'}</small>
                    </button>
                  );
                })}
              </div>
            )}
            <TopicPicker key={system.id} system={system} topics={topics} setTopics={setTopics} />
          </div>
        )}

        {system && (
          <div className="ic-block">
            <div className="ic-block-head">
              <h2 className="ic-h2">Study by your rating</h2>
              <span className="ic-hint">None picked = every question</span>
            </div>
            {!mine.signedIn ? (
              <p className="ic-note">Sign in, then rate questions under each explanation — you can come back to just your Knowledge Gaps.</p>
            ) : mine.problem === 'missing_table' ? (
              <p className="ic-note">Ratings are not being saved yet (the database table is missing), so there is nothing to filter by.</p>
            ) : (
              <div className="ic-chips" role="group" aria-label="Study by your rating">
                {FA_RATING_FILTERS.map(r => {
                  const n = countFor(r.key);
                  const on = byRating.includes(r.key);
                  return (
                    <button key={r.key} type="button" className={`ic-chip ic-chip--${r.key}${on ? ' is-on' : ''}`}
                      aria-pressed={on} disabled={!n && !on} onClick={() => toggleRating(r.key)}>
                      <span aria-hidden="true">{r.icon}</span> {r.label} <small>{n}</small>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        <div className="ic-block">
          <div className="ic-block-head"><h2 className="ic-h2">Questions per block</h2></div>
          <div className="ic-chips" role="radiogroup" aria-label="Questions per block">
            {(catalog?.counts || [10, 20, 40, 0]).map(n => (
              <button key={n} type="button" role="radio" aria-checked={count === n}
                className={`ic-chip ic-chip--count${count === n ? ' is-on' : ''}`}
                onClick={() => { sfx.select(); setCount(n); }}>
                {COUNT_LABEL[n] || n}
              </button>
            ))}
          </div>
        </div>

        <div className="ic-block">
          <div className="ic-block-head">
            <h2 className="ic-h2">Answer mode</h2>
            <span className="ic-hint">{MODES.find(m => m.id === mode)?.hint}</span>
          </div>
          <div className="ic-chips" role="radiogroup" aria-label="Answer mode">
            {MODES.map(m => (
              <button key={m.id} type="button" role="radio" aria-checked={mode === m.id}
                className={`ic-chip${mode === m.id ? ' is-on' : ''}`}
                onClick={() => { sfx.select(); setMode(m.id); }}>
                <span aria-hidden="true">{m.id === 'retry' ? '↻' : '①'}</span> {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="ic-block">
          <div className="ic-block-head">
            <h2 className="ic-h2">Question timer</h2>
            <span className="ic-hint">{timed ? `${T.seconds} seconds per question` : 'Work at your own pace'}</span>
          </div>
          <div className="ic-chips" role="group" aria-label="Question timer">
            {[true, false].map(enabled => (
              <button key={String(enabled)} type="button" aria-pressed={timed === enabled}
                className={`ic-chip${timed === enabled ? ' is-on' : ''}`}
                onClick={() => { sfx.select(); setTimed(enabled); }}>
                {enabled ? 'Timed' : 'Untimed'}
              </button>
            ))}
          </div>
        </div>

        {error && <p className="ic-error" role="alert">{error}</p>}
        <div className="ic-start-row">
          <button type="button" className="ic-start" disabled={!pool} onClick={onStart}>
            {pool ? <>Start block <span className="ic-start-n">{blockN} questions · ~{Math.max(1, Math.round((blockN * (challenge ? 240 : clinical ? 150 : 75)) / 60))} min</span></>
              : !catalog ? 'Loading…' : byRating.length ? 'No questions with that rating here' : 'No questions here yet'}
          </button>
          <button type="button" className="ic-link" onClick={onExit}>← Training Grounds</button>
        </div>
      </div>
    </div>
  );
}

// ── A question ────────────────────────────────────────────────────────────

function QuestionView({ timed, q, idx, total, results, picked, tries, onAnswer, onNext, paused, setPaused, rating, onAskAgain, again }) {
  const answered = picked !== null;
  const clinical = q.track === 'clinical' || q.track === 'challenge';
  // Picture questions get 10 extra seconds to look at the image; Clinical
  // Application and Challenge vignettes are longer, so each has its own clock.
  const base = clinical ? trackOf(q.track).seconds : SECONDS;
  const limit = q.image ? base + IMAGE_BONUS : base;
  const [msLeft, setMsLeft] = useState(limit * 1000);
  const [struck, setStruck] = useState(() => new Set());
  // After the answer, any option can be opened to read why it is (not) the answer.
  const [open, setOpen] = useState(() => new Set());
  const noteRef = useRef(null);
  const hasWhy = (i) => i === q.correct || !!q.why?.[i];
  const toggle = (i) => {
    if (!hasWhy(i)) return;
    sfx.select();
    setOpen(s => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n; });
  };
  const others = q.options.map((_, i) => i).filter(i => i !== q.correct && q.why?.[i]);
  const allOpen = others.length > 0 && others.every(i => open.has(i));
  // The clock reads the latest handler and pause state through refs, so a
  // re-render never restarts the 30 seconds and pausing banks the time left.
  const answerRef = useRef(onAnswer);
  answerRef.current = onAnswer;
  const pausedRef = useRef(paused);
  pausedRef.current = paused;
  useEffect(() => {
    if (!timed || answered) return undefined;
    let left = limit * 1000;
    let last = performance.now();
    let done = false;
    const t = setInterval(() => {
      const now = performance.now();
      if (!pausedRef.current) left -= now - last;
      last = now;
      setMsLeft(Math.max(0, left));
      if (left <= 0 && !done) { done = true; clearInterval(t); answerRef.current(-1); }
    }, 100);
    return () => clearInterval(t);
  }, [answered, limit, timed]);

  useEffect(() => {
    function key(e) {
      if (e.target.closest?.('input, textarea')) return;
      const k = e.key.toLowerCase();
      if (k === 'p' && !answered) { e.preventDefault(); setPaused(p => !p); return; }
      if (paused) return;
      const n = /^[1-5]$/.test(k) ? Number(k) - 1 : LETTERS.map(l => l.toLowerCase()).indexOf(k);
      if (!answered && n >= 0 && n < q.options.length) onAnswer(n);
      else if (answered && n >= 0 && n < q.options.length && /^[1-5]$/.test(k)) toggle(n);
      else if (answered && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onNext(); }
    }
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [answered, paused, onAnswer, onNext, setPaused, q]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!answered) return;
    // Your wrong pick (and earlier wrong tries) open by themselves.
    setOpen(new Set([...tries, picked].filter(i => i >= 0 && i !== q.correct && q.why?.[i])));
    setTimeout(() => noteRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 260);
  }, [answered]); // eslint-disable-line react-hooks/exhaustive-deps

  const right = answered && picked === q.correct;
  // Keep-trying mode: found the answer after one or more wrong picks.
  const late = right && tries.length > 0;
  const strike = (e, i) => {
    e.preventDefault();
    if (answered) return;
    setStruck(s => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n; });
  };
  return (
    <div className="ic-q">
      <div className="ic-q-top">
        <div className="ic-progress" aria-label={`Question ${idx + 1} of ${total}`}>
          {Array.from({ length: total }, (_, i) => {
            const r = results[i];
            const cls = r ? (r.right ? ' is-right' : ' is-wrong') : i === idx ? ' is-now' : '';
            return <span key={i} className={`ic-pip${cls}`} />;
          })}
        </div>
        <div className="ic-q-meta">
          {/* The topic often names the answer ("Factitious diarrhea"), so it
              stays hidden until the question is answered. */}
          <span className="ic-crumb">{q.section}{answered && <> <i aria-hidden="true">›</i> <b>{q.topic}</b></>}</span>
          <span className="ic-count">Question {idx + 1} <small>of {total}</small></span>
        </div>
        <div className="ic-clock">
          {timed && <RingClock msLeft={msLeft} total={limit} paused={paused} done={answered} />}
          {!answered && (
            <button type="button" className="ic-pause" onClick={() => { sfx.select(); setPaused(p => !p); }}
              aria-label={paused ? 'Resume' : 'Pause'} title={paused ? 'Resume (P)' : 'Pause (P)'}>
              {paused ? '▶' : '❚❚'}
            </button>
          )}
        </div>
      </div>

      <div className={`ic-card${paused ? ' is-hidden' : ''}`} aria-hidden={paused}>
        <p className={`ic-stem${clinical ? ' ic-stem--vignette' : ''}`}>{q.stem}</p>
        {q.image && <Figure key={q.id} src={q.image} alt={q.imageAlt || 'Question picture'} className="ic-fig--stem" />}
        {answered && others.length > 0 && (
          <div className="ic-opts-bar">
            <span>Click any option to see why it is or is not the answer.</span>
            <button type="button" className="ic-opts-all"
              onClick={() => { sfx.select(); setOpen(allOpen ? new Set() : new Set(others)); }}>
              {allOpen ? 'Hide all' : 'Show all'}
            </button>
          </div>
        )}
        <div className={`ic-options${answered ? ' is-answered' : ''}`} role="group" aria-label="Answer options">
          {q.options.map((o, i) => {
            const tried = tries.includes(i);
            const mine = i === picked || tried;
            let cls = '';
            if (answered) cls = i === q.correct ? ' is-right' : mine ? ' is-wrong' : ' is-other';
            else if (tried) cls = ' is-wrong';
            else if (struck.has(i)) cls = ' is-struck';
            const can = answered && hasWhy(i);
            const isOpen = (answered && open.has(i)) || (!answered && tried);
            const panel = `ic-why-${q.id}-${i}`;
            return (
              <div key={o} className={`ic-opt-wrap${isOpen ? ' is-open' : ''}`}>
                <button type="button" className={`ic-opt${cls}${can ? ' is-expandable' : ''}`} style={{ '--i': i }}
                  disabled={answered ? !can : paused || tried}
                  aria-expanded={can ? isOpen : undefined} aria-controls={can ? panel : undefined}
                  onClick={() => (answered ? toggle(i) : onAnswer(i))} onContextMenu={(e) => strike(e, i)}>
                  <span className="ic-opt-key">{LETTERS[i]}</span>
                  <span className="ic-opt-text">{o}</span>
                  <span className="ic-opt-end">
                    {answered && i === q.correct && <span className="ic-opt-mark" aria-label="correct answer">✓</span>}
                    {((answered && i === picked && i !== q.correct) || tried) && <span className="ic-opt-mark" aria-label="your answer, wrong">✗</span>}
                    {can && <span className="ic-opt-chev" aria-hidden="true">▾</span>}
                  </span>
                </button>
                {isOpen && (
                  <div id={panel} className={`ic-opt-why${i === q.correct ? ' is-right' : ''}`} role="note" aria-live="polite">
                    {i === q.correct ? (
                      <>
                        <b className="ic-why-tag">Why this is the answer</b>
                        <p><Marked text={q.takeHome} /> The full explanation is below.</p>
                      </>
                    ) : (
                      <>
                        <b className="ic-why-tag">{mine ? 'Why your pick is wrong' : 'Why this is wrong'}</b>
                        <p><Marked text={q.why?.[i] || 'Look again at the stem: one detail rules this option out. Try another answer.'} /></p>
                      </>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {paused && (
        <div className="ic-paused" role="dialog" aria-label="Paused">
          <span className="ic-paused-ring" aria-hidden="true" />
          <h2>Paused</h2>
          <p>{timed && `${Math.ceil(msLeft / 1000)} seconds left on this question. `}The question is hidden until you come back.</p>
          <button type="button" className="ic-start ic-start--sm" autoFocus onClick={() => { sfx.select(); setPaused(false); }}>
            Resume <kbd>P</kbd>
          </button>
        </div>
      )}

      {answered && (
        <section ref={noteRef} className={`ic-answer${right ? ' is-right' : ' is-wrong'}`} aria-live="polite">
          <header className="ic-answer-head">
            <span className="ic-verdict">
              {late ? `✓ Found it on try ${tries.length + 1}` : right ? '✓ Correct' : picked === -1 ? "⏱ Time's up" : '✗ Not quite'}
              {late && <small className="ic-verdict-note"> · scored as a miss</small>}
            </span>
            <span className="ic-answer-is">Answer: <b>{LETTERS[q.correct]}. {q.options[q.correct]}</b></span>
          </header>
          {q.track === 'challenge' && q.closest ? <ChallengeExplanation q={q} picked={picked} />
            : clinical ? <ClinicalExplanation q={q} picked={picked} /> : (
            <>
              <Explanation text={q.explanation} />
              {q.explanationImage && (
                <Figure src={q.explanationImage} alt={`Notes figure for ${q.topic}`} caption={`From the notes · ${q.topic}`} className="ic-fig--expl" />
              )}
              <div className="ic-takehome">
                <span className="ic-eyebrow">TAKE-HOME</span>
                <p>{q.takeHome}</p>
              </div>
              <span className="ic-source">Inner Circle notes · p. {q.page} · {q.topic}</span>
            </>
          )}
          {q.track === 'clinical' && (
            <div className="ic-again">
              {again?.queued ? (
                <p className="ic-again-note" role="status">✓ A different scenario on this concept is added at the end of the block.</p>
              ) : again?.none || !q.variants ? (
                <p className="ic-again-note">No other scenario for this concept yet.</p>
              ) : (
                <button type="button" className="ic-ghost ic-again-btn" disabled={again?.loading}
                  onClick={() => { sfx.select(); onAskAgain(q); }}>
                  ↻ {again?.loading ? 'Finding a new scenario…' : 'Ask me again: a new scenario, same concept'}
                </button>
              )}
              {again?.error && <p className="ic-warn">{again.error}</p>}
            </div>
          )}
          <QuestionNotes bank={rating.mode} id={q.id} question={q} source="Inner Circle" />
          <RatingBar q={q} rating={rating} onNext={onNext} />
          <button type="button" className="ic-start ic-next" onClick={onNext} autoFocus>
            {idx + 1 >= total ? 'See my results' : 'Next question'} <kbd>Enter</kbd>
          </button>
        </section>
      )}
    </div>
  );
}

/**
 * Clinical Application explanation, in the order the student needs it: the
 * answer, how the findings lead there, the one clue that decides it, why each
 * other option is wrong (and when it would be right), the take-away line and
 * where it is in the notes.
 */
function ClinicalExplanation({ q, picked }) {
  const SYSTEM_NAMES = Object.fromEntries(ALL_SYSTEMS.map(x => [x.id, x.name]));
  return (
    <div className="ic-ca">
      <section className="ic-ca-part">
        <h3 className="ic-ca-h">Correct answer</h3>
        <p className="ic-ca-answer"><b>{LETTERS[q.correct]}. {q.options[q.correct]}</b></p>
      </section>
      <section className="ic-ca-part">
        <h3 className="ic-ca-h">Clinical reasoning</h3>
        <Explanation text={q.reason} />
        {q.explanationImage && <Figure key={q.id} src={q.explanationImage} alt={`Notes figure for ${q.topic}`}
          caption={`From the notes · ${q.topic}`} className="ic-fig--expl" />}
      </section>
      {q.steps?.length > 0 && (
        <section className="ic-ca-part">
          <h3 className="ic-ca-h">Step by step</h3>
          <ol className="ic-ca-steps">
            {q.steps.map((st, i) => <li key={i} style={{ '--i': i }}>{st}</li>)}
          </ol>
        </section>
      )}
      <section className="ic-ca-part ic-ca-clue">
        <h3 className="ic-ca-h"><span aria-hidden="true">🔑</span> Decisive clue</h3>
        <p>{q.clue}</p>
      </section>
      {q.trap && (
        <section className="ic-ca-part ic-ca-trap">
          <h3 className="ic-ca-h"><span aria-hidden="true">⚠️</span> The trap</h3>
          <p>{q.trap}</p>
        </section>
      )}
      <section className="ic-ca-part">
        <h3 className="ic-ca-h">Why the other options are incorrect</h3>
        <ul className="ic-ca-why">
          {q.options.map((o, i) => (i === q.correct ? null : (
            <li key={o} className={i === picked ? 'is-mine' : ''}>
              <b>{LETTERS[i]}. {o}{i === picked && <small> · your answer</small>}</b>
              <span>{q.why?.[i]}</span>
            </li>
          )))}
        </ul>
      </section>
      <div className="ic-takehome">
        <span className="ic-eyebrow">INNER CIRCLE TAKEAWAY</span>
        <p>{q.takeHome}</p>
      </div>
      {q.verify && (
        <p className="ic-verify" role="note"><b>⚑ Verify:</b> {q.verify}</p>
      )}
      <span className="ic-source">
        Source: Inner Circle · {SYSTEM_NAMES[q.system] || q.system} · {q.section} · {q.topic} · p. {q.page}
      </span>
    </div>
  );
}

/**
 * Challenge explanation, NBME style, in seven parts: why the answer is the
 * best decision, the reasoning pathway, the decisive clues, the distracting
 * findings, the closest wrong option, when each other option becomes right,
 * and the takeaway. The two longer lists fold away so the screen stays calm.
 */
function ChallengeExplanation({ q, picked }) {
  const SYSTEM_NAMES = Object.fromEntries(ALL_SYSTEMS.map(x => [x.id, x.name]));
  const fold = (title, children, open = false) => (
    <details className="ic-ca-part ic-ca-fold" open={open}>
      <summary className="ic-ca-h">{title}</summary>
      {children}
    </details>
  );
  return (
    <div className="ic-ca">
      <section className="ic-ca-part">
        <h3 className="ic-ca-h">1 · Correct answer: why it is the best decision</h3>
        <p className="ic-ca-answer"><b>{LETTERS[q.correct]}. {q.options[q.correct]}</b></p>
        <Explanation text={q.reason} />
        {q.explanationImage && <Figure key={q.id} src={q.explanationImage} alt={`Notes figure for ${q.topic}`}
          caption={`From the notes · ${q.topic}`} className="ic-fig--expl" />}
      </section>
      {q.steps?.length > 0 && (
        <section className="ic-ca-part">
          <h3 className="ic-ca-h">2 · Clinical reasoning pathway</h3>
          <ol className="ic-ca-steps">
            {q.steps.map((st, i) => <li key={i} style={{ '--i': i }}>{st}</li>)}
          </ol>
        </section>
      )}
      <section className="ic-ca-part ic-ca-clue">
        <h3 className="ic-ca-h"><span aria-hidden="true">🔑</span> 3 · Decisive clues</h3>
        <p>{q.clue}</p>
      </section>
      {q.noise?.length > 0 && fold('4 · Distracting information', (
        <ul className="ic-ca-noise">{q.noise.map((n, i) => <li key={i}>{n}</li>)}</ul>
      ))}
      <section className="ic-ca-part ic-ca-trap">
        <h3 className="ic-ca-h"><span aria-hidden="true">⚖️</span> 5 · Closest incorrect option{q.near >= 0 && q.near !== null ? `: ${LETTERS[q.near]}. ${q.options[q.near]}` : ''}</h3>
        <p>{q.closest}</p>
      </section>
      {fold('6 · When the other options become correct', (
        <ul className="ic-ca-why">
          {q.options.map((o, i) => (i === q.correct ? null : (
            <li key={o} className={i === picked ? 'is-mine' : ''}>
              <b>{LETTERS[i]}. {o}{i === picked && <small> · your answer</small>}</b>
              <span>{q.why?.[i]}</span>
            </li>
          )))}
        </ul>
      ), picked !== q.correct && picked >= 0)}
      <div className="ic-takehome">
        <span className="ic-eyebrow">7 · HIGH-YIELD TAKEAWAY</span>
        <p>{q.takeHome}</p>
      </div>
      {q.verify && (
        <p className="ic-verify" role="note"><b>⚑ Verify against a current guideline:</b> {q.verify}</p>
      )}
      <span className="ic-source">
        Source: Inner Circle · {SYSTEM_NAMES[q.system] || q.system} · {q.section} · {q.topic} · p. {q.page}
      </span>
    </div>
  );
}

function RatingBar({ q, rating, onNext }) {
  const sql = { clinical: 'inner-circle-clinical-ratings-migration.sql', challenge: 'inner-circle-challenge-ratings-migration.sql' }[q.track] || 'inner-circle-ratings-migration.sql';
  if (!rating.signedIn) return <p className="ic-note">Sign in to rate your recall and build a Knowledge Gap list.</p>;
  const current = rating.ratings[q.id];
  return (
    <div className="ic-rate" role="group" aria-label="How well did you know this?">
      <span className="ic-rate-q">How well did you know it?</span>
      {FA_RATING_GROUPS.map(g => (
        <div key={g.label} className="ic-rate-group">
          <span className="ic-rate-label">{g.label}</span>
          <div className="ic-rate-row">
            {g.items.map(it => (
              <button key={it.key} type="button" aria-pressed={current === it.key}
                className={`ic-rate-btn ic-rate-btn--${it.key}${current === it.key ? ' is-on' : ''}`}
                onClick={() => { sfx.select(); rating.rate(q.id, it.key); setTimeout(onNext, 380); }}>
                <span aria-hidden="true">{it.icon}</span> {it.label}
              </button>
            ))}
          </div>
        </div>
      ))}
      {['missing_mode', 'missing_table'].includes(rating.problem) && <p className="ic-warn">Ratings are not saving yet — {sql} needs running in the database.</p>}
      {rating.problem === 'failed' && <p className="ic-warn">That rating did not save — check your connection.</p>}
    </div>
  );
}

// ── Results ───────────────────────────────────────────────────────────────

function Results({ results, ratings, onRetry, onAgain, onExit }) {
  const right = results.filter(r => r.right).length;
  const pct = results.length ? Math.round((right / results.length) * 100) : 0;
  const byTopic = {};
  results.forEach(r => {
    const t = (byTopic[r.q.topic] ||= { section: r.q.section, right: 0, total: 0 });
    t.total += 1; if (r.right) t.right += 1;
  });
  const missed = results.filter(r => !r.right);
  const tally = FA_RATINGS.map(r => ({ ...r, n: results.filter(x => ratings[x.q.id] === r.key).length })).filter(r => r.n);
  const C = 2 * Math.PI * 54;
  return (
    <div className="ic-results">
      <div className="ic-score">
        <div className="ic-score-ring" aria-label={`${pct}% correct`}>
          <svg viewBox="0 0 120 120" aria-hidden="true">
            <circle className="ic-ring-track" cx="60" cy="60" r="54" />
            <circle className="ic-score-fill" cx="60" cy="60" r="54" strokeDasharray={C} strokeDashoffset={C * (1 - pct / 100)} />
          </svg>
          <b>{pct}<small>%</small></b>
        </div>
        <p className="ic-score-line">{right} of {results.length} correct</p>
        {tally.length > 0 && (
          <div className="ic-tally" aria-label="Your ratings this block">
            {tally.map(t => <span key={t.key} className={`ic-chip ic-chip--${t.key} is-static`}><span aria-hidden="true">{t.icon}</span> {t.label} <small>{t.n}</small></span>)}
          </div>
        )}
        <div className="ic-score-actions">
          {missed.length > 0 && <button type="button" className="ic-start" onClick={() => onRetry(missed.map(m => m.q.id))}>Retry the {missed.length} I missed</button>}
          <button type="button" className={missed.length ? 'ic-ghost' : 'ic-start'} onClick={onAgain}>New block</button>
          <button type="button" className="ic-link" onClick={onExit}>← Training Grounds</button>
        </div>
      </div>

      <div className="ic-review">
        <h2 className="ic-h2">By topic</h2>
        <div className="ic-topic-bars">
          {Object.entries(byTopic).sort((a, b) => (a[1].right / a[1].total) - (b[1].right / b[1].total)).map(([t, v]) => (
            <div key={t} className="ic-bar">
              <span className="ic-bar-name">{t}</span>
              <span className="ic-bar-track"><span style={{ width: `${(v.right / v.total) * 100}%` }} /></span>
              <b>{v.right}/{v.total}</b>
            </div>
          ))}
        </div>

        <h2 className="ic-h2">{missed.length ? 'Your review sheet' : 'Nothing to review'}</h2>
        {missed.length ? (
          <ol className="ic-sheet">
            {missed.map(r => (
              <li key={r.q.id}>
                <span className="ic-sheet-topic">{r.q.topic} · p. {r.q.page}</span>
                <b>{r.q.options[r.q.correct]}</b>
                <p>{r.q.takeHome}</p>
              </li>
            ))}
          </ol>
        ) : <p className="ic-note">Every question right — not a single line to write down.</p>}
      </div>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────

export default function InnerCircle({ onExit }) {
  const exit = onExit || (() => { window.location.href = '/?story=1'; });
  const [prefs, setPrefs] = useState(loadPrefs);
  const T = trackOf(prefs.track);
  const RATING_MODE = T.mode;
  // One catalog per track, fetched the first time the track is opened.
  const [catalogs, setCatalogs] = useState({});
  const catalog = catalogs[T.id] || null;
  // "Ask me again" state per question id: { loading, queued, none, error }.
  const [again, setAgain] = useState({});
  const [error, setError] = useState('');
  // The systems in the block (one or more) and the one whose topics are shown.
  const [systems, setSystems] = useState(['endo']);
  const [systemId, setSystemId] = useState('endo');
  const [topics, setTopics] = useState([]);
  const [count, setCount] = useState(20);
  const [byRating, setByRating] = useState([]);
  const [phase, setPhase] = useState('opener'); // opener | run | results
  const [qs, setQs] = useState([]);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [results, setResults] = useState([]);
  const [paused, setPaused] = useState(false);
  // Keep-trying mode: the wrong options picked so far on this question.
  const [tries, setTries] = useState([]);
  const updatePrefs = changes => setPrefs(p => { const n = { ...p, ...changes }; savePrefs(n); return n; });
  const setTrack = (track) => {
    updatePrefs({ track });
    setTopics([]); setByRating([]); setError('');
  };

  const mineRaw = useMyFaRatings(RATING_MODE, phase === 'opener');
  // A rewritten question keeps the rating its concept's retired version had
  // (catalog.aliases: old id -> current id); the saved rows are never changed.
  const mine = useMemo(() => {
    const al = catalog?.aliases;
    if (!al || !mineRaw?.ratings) return mineRaw;
    const ratings = { ...mineRaw.ratings };
    for (const [old, now] of Object.entries(al)) if (ratings[old] && !ratings[now]) ratings[now] = ratings[old];
    return { ...mineRaw, ratings };
  }, [mineRaw, catalog]);
  const rating = useFaRatings(RATING_MODE, phase === 'opener' ? null : qs.map(x => x.id));
  // Study time counts only while a question or its explanation is on screen
  // and not paused.
  // Daily Activity: one session per block, labelled with the system's name
  // (eg 'Nephrology'), flushed on results, on leaving a block and on page exit.
  const chosenNames = (catalog?.systems || []).filter(s => systems.includes(s.id)).map(s => s.name);
  const systemName = chosenNames.length ? chosenNames.join(' + ') : null;
  const study = useStudySession({ mode: RATING_MODE, active: phase === 'run' && !paused, subject: systemName });
  useStudyActivity(phase === 'run' ? ({ clinical: 'Inner Circle · Clinical', challenge: 'Inner Circle · Challenge' }[T.id] || 'Inner Circle') : null, systemName, RATING_MODE);
  useEffect(() => { if (phase === 'results') study.flush(); }, [phase]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (catalogs[T.id]) return;
    fetch(`${SERVER_URL}/api/inner-circle/catalog${T.id === 'rapid' ? '' : `?track=${T.id}`}`)
      .then(r => r.json())
      .then(c => setCatalogs(m => ({ ...m, [T.id]: c })))
      .catch(() => setError('Could not reach the question bank. Check your connection and try again.'));
  }, [T.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // A track may not have every system yet: keep the picked systems to the
  // ones this track has (or its first one).
  useEffect(() => {
    const live = (catalog?.systems || []).map(x => x.id);
    if (!live.length) return;
    const keep = systems.filter(id => live.includes(id));
    if (keep.length === systems.length) return;
    const next = keep.length ? keep : [live[0]];
    setSystems(next);
    if (!next.includes(systemId)) setSystemId(next[0]);
  }, [catalog]); // eslint-disable-line react-hooks/exhaustive-deps

  // Leaving the tab mid-question pauses the clock.
  useEffect(() => {
    if (phase !== 'run') return undefined;
    const onVis = () => { if (document.hidden && picked === null) setPaused(true); };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, [phase, picked]);

  async function start(retryIds) {
    setError('');
    try {
      const chosen = (catalog?.systems || []).filter(s => systems.includes(s.id));
      const all = chosen.flatMap(s => s.ids);
      // One part per system: its picked topics (bare names), or [] = all of it.
      const parts = chosen.map(s => ({
        system: s.id,
        topics: topics.filter(k => k.startsWith(`${s.id}::`)).map(k => k.slice(s.id.length + 2)),
      }));
      let body;
      if (retryIds) {
        body = { parts: (catalog?.systems || []).map(s => ({ system: s.id, topics: [] })), count: 0, ids: retryIds };
      } else {
        const unrated = byRating.includes('unrated');
        const ids = byRating.length ? all.filter(id => byRating.includes(mine.ratings[id])) : [];
        if (byRating.length && !unrated && !ids.length) throw new Error('No questions here have that rating yet.');
        body = { parts, count, ids, unrated, rated: unrated ? all.filter(id => mine.ratings[id]) : [] };
      }
      body.track = T.id;
      const r = await fetch(`${SERVER_URL}/api/inner-circle/run`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
      });
      const d = await r.json();
      if (!d.questions?.length) throw new Error(byRating.length ? 'None of the questions with that rating are in the topics you picked.' : 'No questions came back.');
      study.flush();
      study.touch();
      setQs(d.questions); setIdx(0); setPicked(null); setTries([]); setResults([]); setPaused(false); setAgain({});
      setPhase('run');
      window.scrollTo(0, 0);
    } catch (err) { setError(err.message); if (retryIds) setPhase('opener'); }
  }

  const q = qs[idx];
  const answer = useCallback((i) => {
    if (!q || picked !== null || tries.includes(i)) return;
    // Keep trying: a wrong pick is marked (with why) and the question stays
    // open. The first pick is the one scored.
    if (prefs.mode === 'retry' && i >= 0 && i !== q.correct) {
      sfx.wrong();
      if (!tries.length) { setResults(rs => [...rs, { q, right: false }]); study.count(false, q.stem); }
      setTries(t => [...t, i]);
      return;
    }
    setPicked(i);
    setPaused(false);
    const right = i === q.correct;
    if (right) sfx.correct(); else sfx.wrong();
    if (!tries.length) { setResults(rs => [...rs, { q, right }]); study.count(right, q.stem); }
  }, [q, picked, tries, prefs.mode, study]);

  const next = useCallback(() => {
    study.touch();
    if (idx + 1 >= qs.length) { sfx.fanfare(); setPhase('results'); window.scrollTo(0, 0); return; }
    sfx.next();
    setIdx(i => i + 1); setPicked(null); setTries([]); setPaused(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [idx, qs.length, study]);

  // "Ask me again": a different scenario on the same concept, added to the
  // end of this block (never one already in it).
  const askAgain = useCallback(async (cur) => {
    setAgain(a => ({ ...a, [cur.id]: { loading: true } }));
    try {
      const r = await fetch(`${SERVER_URL}/api/inner-circle/again`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: cur.id, exclude: qs.map(x => x.id) }),
      });
      const d = await r.json();
      if (!d.question) { setAgain(a => ({ ...a, [cur.id]: { none: true } })); return; }
      setQs(list => [...list, d.question]);
      setAgain(a => ({ ...a, [cur.id]: { queued: true } }));
    } catch {
      setAgain(a => ({ ...a, [cur.id]: { error: 'Could not fetch a new scenario. Check your connection.' } }));
    }
  }, [qs]);

  const sysName = chosenNames.length > 2 ? `${chosenNames.length} systems` : (systemName || 'Endocrinology');
  // Back: from a block (or its results) to the topic list, from the topic list to Story Mode.
  const goBack = () => {
    sfx.select();
    if (phase === 'opener') { exit(); return; }
    if (phase === 'run') study.flush();
    setPhase('opener'); setPaused(false); window.scrollTo(0, 0);
  };
  return (
    <div className={`ic ic-theme--${prefs.theme} ic-size--${prefs.size}`}>
      <header className="ic-bar-top">
        <button type="button" className="ic-back" onClick={goBack}
          aria-label={phase === 'opener' ? 'Back to Training Grounds' : 'Back to the topic list'}
          title={phase === 'opener' ? 'Back to Training Grounds' : 'Back to the topic list'}>
          <span aria-hidden="true">←</span> <span className="ic-back-t">{phase === 'opener' ? 'Training Grounds' : 'Topics'}</span>
        </button>
        <button type="button" className="ic-brand" onClick={goBack}
          title={phase === 'opener' ? 'Back to Training Grounds' : 'Back to the topic list'}>
          <span className="ic-logo" aria-hidden="true"><i /><i /><i /></span>
          <span className="ic-brand-t"><b>INNER CIRCLE</b><small>{T.label} · {sysName}</small></span>
        </button>
        <div className="ic-bar-right">
          <ReadingPrefs prefs={prefs} setPrefs={setPrefs} />
          <SfxToggle className="ic-sfx" />
          {phase === 'run' && (
            <button type="button" className="ic-ghost ic-end" onClick={() => { if (results.length) setPhase('results'); else goBack(); }}>
              End block
            </button>
          )}
        </div>
      </header>

      <main className="ic-main">
        {phase === 'opener' && (
          <Opener catalog={catalog} error={error} systems={systems} setSystems={setSystems} systemId={systemId} setSystemId={setSystemId}
            topics={topics} setTopics={setTopics} count={count} setCount={setCount}
            byRating={byRating} setByRating={setByRating} mine={mine} mode={prefs.mode} setMode={mode => updatePrefs({ mode })}
            timed={prefs.timed} setTimed={timed => updatePrefs({ timed })}
            track={T.id} setTrack={setTrack}
            onStart={() => start()} onExit={exit} />
        )}
        {phase === 'run' && q && (
          <QuestionView timed={prefs.timed} key={q.id} q={q} idx={idx} total={qs.length} results={results}
            picked={picked} tries={tries} onAnswer={answer} onNext={next} paused={paused} setPaused={setPaused} rating={rating}
            onAskAgain={askAgain} again={again[q.id]} />
        )}
        {phase === 'results' && (
          <Results results={results} ratings={rating.ratings}
            onRetry={(ids) => start(ids)} onAgain={() => setPhase('opener')} onExit={exit} />
        )}
      </main>
    </div>
  );
}
