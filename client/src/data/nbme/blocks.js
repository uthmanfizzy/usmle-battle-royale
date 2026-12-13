/**
 * Review insights kept apart from the question text: `concept` (the idea the
 * question tests, shown above the explanation), `clues` ([phrase, note]: the
 * first exact match of the phrase in the vignette becomes a tappable clue,
 * the note says what to think when you see it), `labClue` and `imageClue`.
 */
function insideClue(text, i) {
  const before = text.slice(0, i);
  return (before.match(/\{\{/g) || []).length > (before.match(/\}\}/g) || []).length;
}
function wrapClue(text, phrase, note) {
  if (!text) return null;
  let i = text.indexOf(phrase);
  while (i >= 0 && insideClue(text, i)) i = text.indexOf(phrase, i + 1);
  if (i < 0) return null;
  return `${text.slice(0, i)}{{${phrase}||${note}}}${text.slice(i + phrase.length)}`;
}
export function withInsights(questions, insights) {
  return questions.map((q) => {
    const m = insights[q.id];
    if (!m) return q;
    let { stem, stem2 } = q;
    for (const [phrase, note] of m.clues || []) {
      const a = wrapClue(stem, phrase, note);
      if (a) { stem = a; continue; }
      const b = wrapClue(stem2, phrase, note);
      if (b) stem2 = b;
    }
    return {
      ...q, stem, stem2,
      concept: m.concept ?? q.concept,
      labClue: m.labClue ?? q.labClue,
      imageClue: m.imageClue ?? q.imageClue,
    };
  });
}

/**
 * Blocks of 20, as the current NBME self-assessments are laid out. A form's
 * questions run in their original order (Block 1 of the old 4 × 50 layout is
 * questions 1–50, and so on), cut into blocks of BLOCK_SIZE.
 *
 * Block ids are s1, s2, … (the old 50-question blocks were b1–b4), so a run or
 * score saved under the old layout is not mistaken for one of the new blocks.
 */
export const BLOCK_SIZE = 20;
export function blocksOf(questions) {
  return Array.from({ length: Math.ceil(questions.length / BLOCK_SIZE) }, (_, i) => {
    const qs = questions.slice(i * BLOCK_SIZE, (i + 1) * BLOCK_SIZE);
    return { id: `s${i + 1}`, name: `Block ${i + 1}`, questions: qs };
  });
}
