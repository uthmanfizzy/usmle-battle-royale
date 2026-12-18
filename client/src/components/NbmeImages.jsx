import StudyExport from './StudyExport';
import QuestionNotes from './QuestionNotes';
import { useEffect, useMemo, useRef, useState } from 'react';
import { HY_IMAGES, HY_IMAGE_SOURCES } from '../data/nbme/hyImages';
import { sfx } from '../minigameSfx';
import { load, save, MusicButton, DisplayMenu } from './nbmeShell';
import { useFaRatings, useMyFaRatings, FA_RATING_GROUPS, FA_RATINGS, FA_RATING_FILTERS } from './FARatings';
import './NbmeImages.css';

/**
 * HY NBME Images — every high-yield image from the NBME forms, the CMS forms
 * and the Free 120, one at a time. Each picture comes with a short question
 * stem; the student commits to an answer in their head, reveals it, then
 * rates how well they knew it with the same six recall ratings the HY Fun
 * banks use (saved in fa_question_ratings under mode 'nbme_images'), so they
 * can come back later to just their knowledge gaps.
 *
 * Keys: Space or Enter reveals, 1–6 rate, → or N goes on, Esc closes the zoom.
 */

const MODE = 'nbme_images';
const SEEN_KEY = 'nb_hyimg_seen_v1';
const SETUP_KEY = 'nb_hyimg_setup_v1';
const COUNTS = [10, 20, 40, 0];

const GROUPS = [
  { id: 'all', label: 'Everything', test: () => true },
  { id: 'nbme', label: 'NBME forms', test: s => s.startsWith('NBME') },
  { id: 'cms', label: 'CMS forms', test: s => s.startsWith('CMS') },
  { id: 'free', label: 'Free 120', test: s => s === 'Free 120' },
];

// The caption note adds nothing when it only repeats the answer.
const bare = t => t.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const sameText = (x, a) => !x || bare(a).includes(bare(x));

function shuffle(list) {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/** Pick which images to study. */
function Setup({ onStart, onBack, mine, seen, top }) {
  const [setup, setSetup] = useState(() => ({ group: 'all', sources: [], count: 20, byRating: [], order: 'shuffle', ...load(SETUP_KEY, {}) }));
  const set = (patch) => { const next = { ...setup, ...patch }; setSetup(next); save(SETUP_KEY, next); };
  const grp = GROUPS.find(g => g.id === setup.group) || GROUPS[0];
  const inGroup = HY_IMAGES.filter(q => grp.test(q.src) && (!setup.sources.length || setup.sources.includes(q.src)));
  const ratingOf = (id) => mine.ratings?.[id] || 'unrated';
  const pool = setup.byRating.length ? inGroup.filter(q => setup.byRating.includes(ratingOf(q.id))) : inGroup;
  const n = setup.count ? Math.min(setup.count, pool.length) : pool.length;
  const seenN = inGroup.filter(q => seen[q.id]).length;
  const toggleSource = (s) => { sfx.select(); set({ sources: setup.sources.includes(s) ? setup.sources.filter(x => x !== s) : [...setup.sources, s] }); };
  const toggleRating = (k) => { sfx.select(); set({ byRating: setup.byRating.includes(k) ? setup.byRating.filter(x => x !== k) : [...setup.byRating, k] }); };
  const visibleSources = HY_IMAGE_SOURCES.filter(s => grp.test(s));

  function start() {
    if (!n) return;
    let list = setup.order === 'shuffle' ? shuffle(pool) : pool.slice();
    if (setup.order === 'unseen') list = [...shuffle(pool.filter(q => !seen[q.id])), ...shuffle(pool.filter(q => seen[q.id]))];
    onStart(list.slice(0, n));
  }

  return (
    <div className="nb-page nbi">
      <div className="nb-topline">
        <button type="button" className="nb-back" onClick={onBack}>← NBME/CMS forms</button>
        {top}
      </div>
      <header className="nb-hero">
        <span className="nb-hero-badge" aria-hidden="true">🖼️</span>
        <span className="nb-eyebrow">Step 2 CK · Image recall</span>
        <h1>HY NBME <span className="nb-grad">Images</span></h1>
        <StudyExport modes="nbme_images" />
        <p>{HY_IMAGES.length} high-yield pictures from the NBME forms, the CMS forms and the Free 120. Read the stem, name your answer, reveal it, then rate how well you knew it.</p>
      </header>

      <section className="nbi-panel">
        <h2 className="nbi-h">Which images?</h2>
        <div className="nbi-chips" role="group" aria-label="Image set">
          {GROUPS.map(g => {
            const c = HY_IMAGES.filter(q => g.test(q.src)).length;
            return (
              <button key={g.id} type="button" className={`nbi-chip${setup.group === g.id ? ' is-on' : ''}`} aria-pressed={setup.group === g.id}
                onClick={() => { sfx.select(); set({ group: g.id, sources: [] }); }}>
                {g.label} <small>{c}</small>
              </button>
            );
          })}
        </div>
        <details className="nbi-more" open={setup.sources.length > 0}>
          <summary>Pick single forms {setup.sources.length ? <b>· {setup.sources.length} picked</b> : null}</summary>
          <div className="nbi-chips nbi-chips--small">
            {visibleSources.map(s => (
              <button key={s} type="button" className={`nbi-chip${setup.sources.includes(s) ? ' is-on' : ''}`} aria-pressed={setup.sources.includes(s)} onClick={() => toggleSource(s)}>
                {s} <small>{HY_IMAGES.filter(q => q.src === s).length}</small>
              </button>
            ))}
          </div>
        </details>
        <p className="nbi-note">{seenN} of {inGroup.length} seen on this device.</p>
      </section>

      <section className="nbi-panel">
        <h2 className="nbi-h">Study by your rating <span className="nbi-h-sub">optional</span></h2>
        {!mine.signedIn ? (
          <p className="nbi-note">Sign in to save ratings and study by them.</p>
        ) : (
          <>
            <div className="nbi-chips" role="group" aria-label="Rating filter">
              {FA_RATING_FILTERS.map(r => {
                const c = inGroup.filter(q => ratingOf(q.id) === r.key).length;
                return (
                  <button key={r.key} type="button" disabled={!c}
                    className={`nbi-chip nbi-chip--r-${r.key}${setup.byRating.includes(r.key) ? ' is-on' : ''}`}
                    aria-pressed={setup.byRating.includes(r.key)} onClick={() => toggleRating(r.key)}>
                    <span aria-hidden="true">{r.icon}</span> {r.label} <small>{c}</small>
                  </button>
                );
              })}
            </div>
            {mine.problem === 'missing_table' && <p className="nbi-warn">Ratings are not available yet: the database table needs updating.</p>}
          </>
        )}
      </section>

      <section className="nbi-panel nbi-panel--row">
        <div>
          <h2 className="nbi-h">How many?</h2>
          <div className="nbi-chips" role="group" aria-label="How many images">
            {COUNTS.map(c => (
              <button key={c} type="button" className={`nbi-chip${setup.count === c ? ' is-on' : ''}`} aria-pressed={setup.count === c} onClick={() => { sfx.select(); set({ count: c }); }}>
                {c || 'All'}
              </button>
            ))}
          </div>
        </div>
        <div>
          <h2 className="nbi-h">Order</h2>
          <div className="nbi-chips" role="group" aria-label="Order">
            {[['shuffle', 'Shuffled'], ['unseen', 'Unseen first'], ['form', 'By form']].map(([k, l]) => (
              <button key={k} type="button" className={`nbi-chip${setup.order === k ? ' is-on' : ''}`} aria-pressed={setup.order === k} onClick={() => { sfx.select(); set({ order: k }); }}>{l}</button>
            ))}
          </div>
        </div>
      </section>

      <div className="nbi-go">
        <button type="button" className="nb-btn nb-btn--go" disabled={!n} onClick={start}>
          {n ? <>Start {n} image{n === 1 ? '' : 's'} <span aria-hidden="true">→</span></> : 'No images match'}
        </button>
      </div>
    </div>
  );
}

/** One picture: stem, reveal, answer, rating. */
function Card({ q, idx, total, revealed, onReveal, onNext, onQuit, rating, onRate, signedIn, problem, top }) {
  const [zoom, setZoom] = useState(false);
  useEffect(() => { setZoom(false); }, [q.id]);
  useEffect(() => {
    function onKey(e) {
      if (e.target.closest?.('input, textarea, select')) return;
      if (e.key === 'Escape' && zoom) { setZoom(false); return; }
      if (!revealed && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); onReveal(); return; }
      if (revealed && /^[1-6]$/.test(e.key) && signedIn) { onRate(FA_RATINGS[Number(e.key) - 1].key); return; }
      if (revealed && (e.key === 'ArrowRight' || e.key === 'n' || e.key === 'Enter')) { e.preventDefault(); onNext(); }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [revealed, zoom, onReveal, onNext, onRate, signedIn]);

  return (
    <div className="nb-page nbi nbi-run">
      <div className="nb-topline">
        <button type="button" className="nb-back" onClick={onQuit}>← End</button>
        {top}
      </div>
      <div className="nbi-progress" aria-hidden="true"><i style={{ width: `${((idx + (revealed ? 1 : 0)) / total) * 100}%` }} /></div>
      <div className="nbi-meta">
        <span className="nbi-count">Image {idx + 1} of {total}</span>
        <span className="nbi-src">{q.src}</span>
      </div>
      <article className="nbi-card" key={q.id}>
        <button type="button" className="nbi-fig" onClick={() => { setZoom(true); sfx.pop(); }} aria-label="Enlarge the image">
          <img src={q.img} width={q.w} height={q.h} alt="Clinical image for this question" />
          <span className="nbi-zoom-hint" aria-hidden="true">⤢ Tap to enlarge</span>
        </button>
        <div className="nbi-body">
          <p className="nbi-stem">{q.stem}</p>
          {q.ask && <p className="nbi-ask">{q.ask}</p>}
          {!revealed ? (
            <div className="nbi-reveal-row">
              <p className="nbi-think">Say your answer, then check it.</p>
              <button type="button" className="nb-btn nb-btn--go" onClick={onReveal} autoFocus>Show answer <span className="nb-btn-sub">Space</span></button>
            </div>
          ) : (
            <div className="nbi-answer" role="region" aria-live="polite" aria-label="Answer">
              <span className="nbi-answer-k">Answer</span>
              <p className="nbi-answer-a">{q.a}</p>
              {!sameText(q.x, q.a) && <p className="nbi-answer-x">{q.x}</p>}
            </div>
          )}
        </div>
      </article>

      {revealed && (
        <div className="nbi-after">
          <QuestionNotes bank={MODE} id={q.id} />
          {signedIn ? (
            <div className="nbi-rate" role="group" aria-label="How well did you know this?">
              <span className="nbi-rate-head">How well did you know it?</span>
              {FA_RATING_GROUPS.map((g, gi) => (
                <div key={g.label} className={`nbi-rate-group nbi-rate-group--${gi ? 'had' : 'gap'}`}>
                  <span className="nbi-rate-label">{g.label}</span>
                  <div className="nbi-rate-row">
                    {g.items.map(it => {
                      const k = FA_RATINGS.findIndex(r => r.key === it.key) + 1;
                      return (
                        <button key={it.key} type="button" className={`nbi-rate-btn${rating === it.key ? ' is-on' : ''}`} aria-pressed={rating === it.key}
                          onClick={() => onRate(it.key)}>
                          <span aria-hidden="true">{it.icon}</span> {it.label} <kbd>{k}</kbd>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
              {problem === 'missing_table' && <span className="nbi-warn">Ratings are not saving yet: the fa_question_ratings table needs creating in the database.</span>}
              {problem === 'missing_mode' && <span className="nbi-warn">Ratings are not saving yet: the database does not accept this game mode yet.</span>}
              {problem === 'failed' && <span className="nbi-warn">That rating did not save. Check your connection.</span>}
            </div>
          ) : (
            <p className="nbi-note nbi-note--c">Sign in to rate each image and come back to your knowledge gaps.</p>
          )}
          <div className="nbi-next">
            <button type="button" className="nb-btn nb-btn--go" onClick={onNext}>{idx + 1 < total ? 'Next image' : 'Finish'} <span aria-hidden="true">→</span></button>
          </div>
        </div>
      )}

      {zoom && (
        <div className="nbi-lightbox" role="dialog" aria-modal="true" aria-label="Enlarged image" onClick={() => setZoom(false)}>
          <img src={q.img} alt="Enlarged clinical image" />
          <button type="button" className="nbi-lightbox-x" onClick={() => setZoom(false)} aria-label="Close">✕</button>
        </div>
      )}
    </div>
  );
}

function Done({ list, ratings, onAgain, onRetry, onBack, top }) {
  const counts = FA_RATINGS.map(r => ({ ...r, n: list.filter(q => ratings[q.id] === r.key).length })).filter(r => r.n);
  const gapKeys = ['knowledge_gap', 'careless_miss', 'lucky_guess'];
  const gaps = list.filter(q => gapKeys.includes(ratings[q.id]));
  return (
    <div className="nb-page nbi">
      <div className="nb-topline">
        <button type="button" className="nb-back" onClick={onBack}>← HY NBME Images</button>
        {top}
      </div>
      <header className="nb-hero">
        <span className="nb-hero-badge" aria-hidden="true">🏁</span>
        <span className="nb-eyebrow">Run complete</span>
        <h1>{list.length} image{list.length === 1 ? '' : 's'} <span className="nb-grad">reviewed</span></h1>
        <p>{counts.length ? 'Here is how you rated them.' : 'Rate images as you go to track what you still need to learn.'}</p>
      </header>
      {counts.length > 0 && (
        <div className="nbi-tally">
          {counts.map(c => <span key={c.key} className={`nbi-tally-chip nbi-chip--r-${c.key}`}><span aria-hidden="true">{c.icon}</span> {c.label} <b>{c.n}</b></span>)}
        </div>
      )}
      {gaps.length > 0 && (
        <section className="nbi-panel">
          <h2 className="nbi-h">To review <span className="nbi-h-sub">{gaps.length}</span></h2>
          <ul className="nbi-list">
            {gaps.map(q => (
              <li key={q.id}><img src={q.img} alt="" loading="lazy" /><span><b>{q.a}</b><small>{q.src}</small></span></li>
            ))}
          </ul>
        </section>
      )}
      <div className="nbi-go nbi-go--row">
        {gaps.length > 0 && <button type="button" className="nb-btn nb-btn--go" onClick={() => onRetry(gaps)}>Redo the {gaps.length} gap{gaps.length === 1 ? '' : 's'} <span aria-hidden="true">→</span></button>}
        <button type="button" className={`nb-btn ${gaps.length ? 'nb-btn--ghost' : 'nb-btn--go'}`} onClick={onAgain}>New run</button>
      </div>
    </div>
  );
}

export default function NbmeImages({ onBack, prefs, update }) {
  const [phase, setPhase] = useState('setup'); // setup | run | done
  const [list, setList] = useState([]);
  const [idx, setIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [seen, setSeen] = useState(() => load(SEEN_KEY, {}) || {});
  const mine = useMyFaRatings(MODE, phase === 'setup');
  const ids = useMemo(() => (phase === 'setup' ? null : list.map(q => q.id)), [phase, list]);
  const run = useFaRatings(MODE, ids);
  const top = <span className="nb-top-r"><MusicButton /><DisplayMenu prefs={prefs} update={update} /></span>;

  useEffect(() => { document.getElementById('root')?.scrollTo?.(0, 0); window.scrollTo(0, 0); }, [phase, idx]);

  function start(l) { lock.current = -1; setList(l); setIdx(0); setRevealed(false); setPhase('run'); sfx.next(); }
  function reveal() {
    if (revealed) return;
    setRevealed(true); sfx.sparkle();
    const q = list[idx];
    if (!seen[q.id]) { const s = { ...seen, [q.id]: Date.now() }; setSeen(s); save(SEEN_KEY, s); }
  }
  function next() {
    if (idx + 1 >= list.length) { setPhase('done'); sfx.complete(); return; }
    setIdx(i => i + 1); setRevealed(false); sfx.next();
  }
  const lock = useRef(-1);   // one rating advances once per image
  function rate(key) {
    if (lock.current === idx) return;
    lock.current = idx;
    const q = list[idx];
    run.rate(q.id, key); sfx.select();
    setTimeout(next, 380);
  }

  if (phase === 'run' && list[idx]) {
    return (
      <Card q={list[idx]} idx={idx} total={list.length} revealed={revealed} onReveal={reveal} onNext={next}
        onQuit={() => { setPhase(idx > 0 || revealed ? 'done' : 'setup'); if (!(idx > 0 || revealed)) sfx.next(); else { setList(l => l.slice(0, idx + (revealed ? 1 : 0))); sfx.complete(); } }}
        rating={run.ratings[list[idx].id]} onRate={rate} signedIn={run.signedIn} problem={run.problem} top={top} />
    );
  }
  if (phase === 'done') {
    return <Done list={list} ratings={run.ratings} top={top} onAgain={() => { setPhase('setup'); sfx.next(); }} onRetry={start} onBack={() => { setPhase('setup'); sfx.next(); }} />;
  }
  return <Setup onStart={start} onBack={onBack} mine={mine} seen={seen} top={top} />;
}
