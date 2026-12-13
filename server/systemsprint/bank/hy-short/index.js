'use strict';

/**
 * Psychosis HY mode: short versions of the Past USMLE questions. The full
 * papers (HY Fun, client/src/hyd/pastStep1) keep their long explanations;
 * Psychosis has 10 s on an explanation, so here each question gets
 *   [short explanation, [HY point, HY point?], shorter stem?]
 * keyed by its position in the paper (the n in PU-<paper>-<nnn>).
 * A question with no row here plays with its full text.
 */
const PAPERS = ['s1-2023-04', 's1-2023-06', 's1-2023-07', 's2-2023-07', 's2-2023-07-28'];

const byId = new Map();
for (const paper of PAPERS) {
  let rows;
  try { rows = require(`./${paper}`); } catch { continue; }
  for (const [n, row] of Object.entries(rows)) {
    byId.set(`PU-${paper}-${String(n).padStart(3, '0')}`, { x: row[0], hy: row[1] || [], q: row[2] || null });
  }
}

module.exports = byId;
