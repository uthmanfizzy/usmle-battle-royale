/**
 * Build a Rapid system from a full HY Fun Qbank subject: one short vignette
 * per full-bank case, with that case's curated look-alikes as the three
 * distractors. A distractor's "why not" is the full bank's look-alike note
 * (or a `contrasts` override written for the shorter stem), and its "it
 * would be right if" line is that distractor's own Rapid vignette.
 *
 *   cases:     { caseId: [q (max 120 chars), takeaway, [3+ HY points]] }
 *   labels:    { caseId: shorter answer label } (optional)
 *   contrasts: { caseId: { otherId: why not, for this stem } } (optional)
 */
import { row } from './diseases/row.js';

export function fromBank(byId, cases, labels = {}, contrasts = {}) {
  const label = id => labels[id] || byId[id].name;
  return Object.entries(cases).map(([id, [q, k, hy]]) => {
    const { chapter, lookalikes } = byId[id];
    const options = Object.entries(lookalikes).map(([other, why]) => [
      label(other), contrasts[id]?.[other] || why, cases[other][0],
    ]);
    return row(id, chapter, q, label(id), k, hy, ...options);
  });
}
