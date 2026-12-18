'use strict';

// Adapt one short recall to one ten-second differential. Leave the full
// question intact, including the figure, and never invent a distractor.
module.exports = function recallCyber(rows, originals) {
  const stems = new Set(originals.map(q => q.question.toLowerCase()));
  const result = [];
  for (const q of rows) {
    const stem = q.question.toLowerCase();
    if (q.exam !== 'S1' || q.question.length > 55 || q.answer.length > 26 || stems.has(stem)) continue;
    if (/\b(?:of the following|all of|none of|except|which of these)\b/i.test(q.question)) continue;
    const options = [q.answer, ...q.wrong];
    const candidates = q.wrong.filter(w =>
      w.length <= 26 && Math.abs(w.length - q.answer.length) <= Math.max(4, Math.min(w.length, q.answer.length) * 0.15) &&
      !/^(?:all|none|both) of |^(?:both|neither) [A-E] (?:and|nor)/i.test(w));
    if (!candidates.length) continue;
    // Prefer a comparison explicitly discussed in the rationale, then a
    // close length match. Ties keep the source's original order.
    const score = w => Math.abs(w.length - q.answer.length) -
      (w.length > 3 && q.explanation.toLowerCase().includes(w.toLowerCase()) ? 5 : 0);
    const other = candidates.sort((a,b) => score(a) - score(b))[0];
    const review = q.review && [q.review[0], q.review[options.indexOf(other)]];
    stems.add(stem);
    result.push({
      ...q, id: q.id.replace('PU-s1-', 'PU-s1-c-'), sourceId: q.id,
      wrong: [other], review, cyberOnly: true,
    });
  }
  return result;
};
