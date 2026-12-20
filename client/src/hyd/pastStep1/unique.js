import duplicates from './duplicates.json' with { type: 'json' };

// One exam's Qbank: every question of that step's papers, repeats removed.
export function uniqueQuestions(papers, aliases = duplicates, step = 1) {
  const refs = [];
  for (const paper of papers) {
    if (paper.step !== step) continue;
    for (let index = 0; index < paper.count; index++) {
      const key = paper.id + '-' + index;
      if (!aliases[key]) refs.push({ paper, index, key });
    }
  }
  return refs;
}

// Keep original paper results independent. If a retained question hasn't
// been attempted, give credit for having studied another copy.
export function bankProgress(refs, results, aliases = duplicates) {
  const scores = { ...results };
  for (const [copy, key] of Object.entries(aliases)) {
    if (results[copy] != null && results[key] == null) {
      scores[key] = Math.max(scores[key] ?? 0, results[copy]);
    }
  }
  const unseen = [], missed = [];
  for (const ref of refs) {
    if (scores[ref.key] == null) unseen.push(ref);
    else if (scores[ref.key] === 0) missed.push(ref);
  }
  return { unseen, missed };
}

export async function loadBlock(refs) {
  const loads = new Map();
  for (const { paper } of refs) {
    if (!loads.has(paper)) loads.set(paper, paper.load());
  }
  return Promise.all(refs.map(async ({ paper, index, key }) => ({
    ...((await loads.get(paper))[index]), originalId: key, originalTitle: paper.title,
    ...(paper.pdf && { originalPdf: paper.pdf }),
  })));
}
