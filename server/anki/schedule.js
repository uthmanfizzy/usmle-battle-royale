'use strict';
/**
 * Spaced repetition driven by the six recall ratings every MedVale study mode
 * already uses. The rating is both the student's honest self-assessment
 * (kept, so they can study "my Knowledge Gaps" later) and the scheduling
 * grade, SM-2 style:
 *
 *   Didn't have it                     Had it
 *   knowledge_gap   again in 1 min     somewhat_know     short step up
 *   careless_miss   again in 10 min    fully_understood  × ease
 *   lucky_guess     tomorrow           long_term_memory  × ease × 1.3, ease up
 *
 * A "didn't have it" rating on a card that had grown an interval is a lapse:
 * the interval resets and the ease drops, so the card comes back often until
 * it sticks again.
 */

const RATINGS = ['knowledge_gap', 'careless_miss', 'lucky_guess', 'somewhat_know', 'fully_understood', 'long_term_memory'];
const MISSED = new Set(['knowledge_gap', 'careless_miss', 'lucky_guess']);

const MIN_EASE = 1.3;
const MAX_EASE = 3.2;
const START_EASE = 2.5;
const MAX_INTERVAL = 365 * 3;
const MINUTE = 60 * 1000;
const DAY = 24 * 60 * MINUTE;

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const round2 = (v) => Math.round(v * 100) / 100;

/**
 * Next state for a card. `prev` is the stored row or null for a new card:
 * { interval_days, ease, reps, lapses }.
 */
function schedule(prev, rating, now = Date.now()) {
  if (!RATINGS.includes(rating)) throw new Error(`Unknown rating ${rating}`);
  const interval = Number(prev?.interval_days) || 0;
  let ease = Number(prev?.ease) || START_EASE;
  const reps = (Number(prev?.reps) || 0) + 1;
  let lapses = Number(prev?.lapses) || 0;
  let next; // days; fractions are minutes for the learning steps

  switch (rating) {
    case 'knowledge_gap':
      next = 1 / 1440; ease -= 0.2; break;
    case 'careless_miss':
      next = 10 / 1440; ease -= 0.1; break;
    case 'lucky_guess':
      next = 1; ease -= 0.15; break;
    case 'somewhat_know':
      next = interval >= 1 ? Math.max(interval + 1, interval * 1.2) : 1; ease -= 0.05; break;
    case 'fully_understood':
      next = interval >= 1 ? Math.max(interval + 1, interval * ease) : 3; break;
    case 'long_term_memory':
      next = interval >= 1 ? Math.max(interval + 2, interval * ease * 1.3) : 7; ease += 0.15; break;
    default: next = 1;
  }
  if (MISSED.has(rating) && interval >= 1) lapses += 1;

  ease = round2(clamp(ease, MIN_EASE, MAX_EASE));
  next = Math.min(next, MAX_INTERVAL);
  // Spread reviews a little so a day's cards don't all land on one minute.
  const fuzz = next >= 3 ? 1 + (Math.random() * 0.1 - 0.05) : 1;
  const intervalDays = round2(next * fuzz) || next;
  return {
    rating,
    interval_days: intervalDays,
    ease,
    reps,
    lapses,
    due_at: new Date(now + intervalDays * DAY).toISOString(),
  };
}

/** Human label for an interval, for the rating buttons' "next review" hint. */
function describeInterval(days) {
  if (days < 1 / 24) return `${Math.max(1, Math.round(days * 1440))}m`;
  if (days < 1) return `${Math.round(days * 24)}h`;
  if (days < 30) return `${Math.round(days)}d`;
  if (days < 365) return `${Math.round(days / 30)}mo`;
  return `${(days / 365).toFixed(1)}y`;
}

module.exports = { schedule, describeInterval, RATINGS, MISSED, START_EASE };
