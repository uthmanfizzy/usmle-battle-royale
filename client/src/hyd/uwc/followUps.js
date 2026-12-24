import review from './caseReview.js';
import cards from './relatedCards.js';
import sources from './relatedSources.js';

// The case list drives practice and the ID index drives review. Apply the
// same source links to both without changing the shared Rapid case objects.
export function withFollowUps(c) {
  if (c.tested?.length || c.extraFact) return c;
  if (review[c.src]) return { ...c, extraFact: review[c.src] };
  const tested = sources[c.src]?.map(link => {
    if (typeof link === 'string') return [cards[link], link];
    const [ref, choice] = link;
    const reason = c.wrong[choice];
    const contrast = reason ? ' **In the original case:** ' + reason : '';
    return ['**Compare another choice** · ' + cards[ref] + contrast, ref];
  });
  return { ...c, tested };
}
