/**
 * CMS Concise: a shortened vignette (`stem`, with one tappable clue), a
 * one-line high-yield explanation and a take-home line for each question,
 * laid over the full CMS form. The key, choices, labs, images, second stem
 * paragraph and question IDs stay the full form's, so recall ratings are
 * shared, while the concise form's own ID keeps its runs and scores apart.
 * The full question stays reachable as `original`.
 */
export function conciseOf(original, concise) {
  return original.map(block => ({
    ...block,
    questions: block.questions.map(q => ({ ...q, ...concise[q.id], original: q })),
  }));
}
