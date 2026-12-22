// These are separate teaching cases. Match the full choice, never a phrase
// within a choice (e.g. "avoid aspirin" must not match "aspirin").
import diseases from '../../hyd/banks/diseases';
import pathology from '../../hyd/banks/patho';
import pharm from '../../hyd/banks/pharm';

const normalize = text => text.toLowerCase().replace(/[’']/g, '').trim();
const examples = new Map();
for (const bank of [diseases, pathology, pharm]) {
  for (const { cases } of Object.values(bank.data)) {
    for (const c of cases) {
      const card = bank.cards?.[c.id] || c;
      const answer = c.a || c.name;
      if (!answer || !card.s || !card.x || c.cols || c.requiresFigure || c.labs?.length) continue;
      const key = normalize(answer);
      if (key.length < 4 || examples.has(key)) continue;
      const contrasts = Object.entries(c.lookalikes || {}).flatMap(([id, note]) => {
        const other = bank.byId[id];
        return other?.name && typeof note === 'string' ? [[other.name, note]] : [];
      });
      examples.set(key, { stem: card.s, ask: c.ask || bank.ask, answer, explanation: card.x, contrasts });
    }
  }
}
export function exampleFor(label) {
  return examples.get(normalize(label));
}
