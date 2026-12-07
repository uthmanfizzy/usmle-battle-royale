import { FA_RATING_GROUPS, FA_RATINGS, FA_RATING_FILTERS } from './FARatings';
import './EthicsRate.css';

/**
 * Shared by Amboss HY Ethics and Kaplan 100 HY Ethics: the six recall ratings
 * (saved in fa_question_ratings under 'amboss_ethics' / 'kaplan_ethics') and
 * the "study by rating" picker on each hub. Colours come from the page via
 * --er-accent (r, g, b), so it sits in either theme.
 */

// Ratings that mean "not solid yet": served first by "Weakest first".
export const WEAK = ['knowledge_gap', 'careless_miss', 'lucky_guess', 'somewhat_know'];
const ORDER = Object.fromEntries(['knowledge_gap', 'careless_miss', 'lucky_guess', 'unrated', 'somewhat_know', 'fully_understood', 'long_term_memory'].map((k, i) => [k, i]));
export const weakRank = (rating) => ORDER[rating || 'unrated'];

export function RateBar({ id, current, onRate, problem, signedIn }) {
  return (
    <div className="er-rate" role="group" aria-label="How well did you know this?">
      <p className="er-rate-head">How well did you know it?</p>
      {!signedIn && <p className="er-warn">Sign in to save ratings and study by them later.</p>}
      {signedIn && FA_RATING_GROUPS.map(g => (
        <div key={g.label} className="er-rate-group">
          <span className="er-rate-label">{g.label}</span>
          <div className="er-rate-row">
            {g.items.map(it => (
              <button key={it.key} type="button" className={`er-rate-btn${current === it.key ? ' is-on' : ''}`}
                aria-pressed={current === it.key} onClick={() => onRate(id, it.key)}>
                <span aria-hidden="true">{it.icon}</span> {it.label}
              </button>
            ))}
          </div>
        </div>
      ))}
      {problem === 'missing_table' && <p className="er-warn">Ratings are not saving yet: the fa_question_ratings table needs creating in the database.</p>}
      {problem === 'missing_mode' && <p className="er-warn">Ratings are not saving yet: the database does not accept this game mode yet.</p>}
      {problem === 'failed' && <p className="er-warn">That rating did not save. Check your connection.</p>}
    </div>
  );
}

/** Small chip showing a saved rating (rulebook, summaries). */
export function RateChip({ rating }) {
  const r = FA_RATINGS.find(x => x.key === rating);
  if (!r) return null;
  return <span className={`er-chip${WEAK.includes(rating) ? ' is-weak' : ''}`}><span aria-hidden="true">{r.icon}</span> {r.label}</span>;
}

/**
 * Hub panel: pick ratings, see how many cases each holds, start a session of
 * them, or take the weakest first.
 */
export function StudyByRating({ ids, ratings, picked, onPick, onStart, onWeakest, signedIn, problem, noun = 'cases' }) {
  if (!signedIn) {
    return <section className="er-study"><h3>Study by your ratings</h3><p className="er-muted">Sign in, rate {noun} after you answer them, and you can study by rating here.</p></section>;
  }
  const count = (k) => ids.filter(id => (ratings[id] || 'unrated') === k).length;
  const pool = ids.filter(id => picked.includes(ratings[id] || 'unrated'));
  const rated = ids.filter(id => ratings[id]).length;
  return (
    <section className="er-study">
      <h3>Study by your ratings</h3>
      <p className="er-muted">{rated}/{ids.length} {noun} rated. Pick ratings to drill just those {noun}.</p>
      <div className="er-study-chips">
        {FA_RATING_FILTERS.map(f => {
          const n = count(f.key);
          const on = picked.includes(f.key);
          return (
            <button key={f.key} type="button" className={`er-filter${on ? ' is-on' : ''}`} disabled={!n} aria-pressed={on}
              onClick={() => onPick(on ? picked.filter(k => k !== f.key) : [...picked, f.key])}>
              <span aria-hidden="true">{f.icon}</span> {f.label} <b>{n}</b>
            </button>
          );
        })}
      </div>
      <div className="er-study-go">
        <button type="button" className="er-go" disabled={!pool.length} onClick={() => onStart(pool)}>
          {pool.length ? `Study ${pool.length} ${pool.length === 1 ? noun.replace(/s$/, '') : noun}` : `Pick ratings above`}
        </button>
        <button type="button" className="er-ghost" disabled={!rated} onClick={onWeakest}>Weakest first (12)</button>
      </div>
      {problem === 'missing_table' && <p className="er-warn">Ratings are not available yet: the database table needs creating.</p>}
      {problem === 'failed' && <p className="er-warn">Could not load your ratings. Check your connection.</p>}
    </section>
  );
}
