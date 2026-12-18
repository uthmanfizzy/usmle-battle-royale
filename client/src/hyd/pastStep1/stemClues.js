import { sentences } from './explanation.js';

// Only join a phrase to a sentence from this same recall. Never borrow a
// finding or a diagnosis from a different patient's vignette.
const skip = new Set(('the and for but are with that from has have had having his her him she you they their this these those also when after before which what where why who how most likely best next step cause causes finding findings diagnosis mechanism treatment disease patient patients man woman boy girl child male female adult person people year years old months days ago history presents comes reports seen exam examination shows show shown given following normal results study test drug condition type due because into would could should there about more than been will does during high low increased decreased increases decreases change first second third only other symptoms problem problems present right left loss side level levels pain blood cells cell associated may can one two three line back anterior posterior lateral medial weeks month period puts gives leads used use common says taking taken').split(' '));

function tokens(text) {
  return Array.from(text.matchAll(/[\p{L}\p{N}]+(?:[-’'][\p{L}\p{N}]+)*/gu), m => ({
    key: m[0].toLowerCase(), start: m.index, end: m.index + m[0].length,
    useful: !skip.has(m[0].toLowerCase()) && (/^[A-Z][A-Z0-9]+$/.test(m[0]) || (m[0].length >= 4 && /\p{L}/u.test(m[0]) && !/-old$/i.test(m[0]))),
  }));
}

function fallback(text, words) {
  // A terse flashcard may have no words in common with its rationale.
  // Use the first clinical clause and keep trailing prompts outside the link.
  const clause = text.split(/[;?\n]|\.\s+(?=[A-Z])|,\s+|\s+(?=(?:which|what|where|why|how|diagnosis|mechanism|treatment|cause|next step)\b)/i)[0];
  const first = words.findIndex(w => w.useful && w.start < clause.length);
  if (first >= 0) {
    let start = first;
    if (start && /^(no|not|without|low|high|normal|increased|decreased|right|left|loss|severe)$/.test(words[start - 1].key)) start--;
    let end = first;
    while (end + 1 < words.length && words[end + 1].end <= clause.length && end - start < 5) {
      if (/^(is|are|has|have|had|does|was|were|that|which|when|causes|cause|enters|assesses|works|starts|inhibits|blocks|first|presents|leads|gives|results|shows|increases|decreases|binds|affects|suggests|occurs|produces|acts|drains|receives|becomes|forms|treats|indicates|means|due|most|what|drug|diagnosis|treatment|mechanism)$/.test(words[end+1].key)) break;
      end++;
    }
    while (end > first && /^(a|an|the|is|in|of|for|to|with|at|and|or|has|by|on|are|is|that|from|due|it)$/.test(words[end].key)) end--;
    return { start: words[start].start, end: words[end].end };
  }
  const word = words.find(w => w.useful) || words.slice().sort((a,b) => b.key.length - a.key.length)[0];
  return word ? { start: word.start, end: word.end } : { start: 0, end: text.length };
}

export function stemClues(q, questionKey = '', reviewFacts) {
  const words = tokens(q.q);
  const lines = sentences(q.why);
  const split = questionKey.lastIndexOf('-');
  const extra = reviewFacts?.papers[questionKey.slice(0, split)]?.[questionKey.slice(split + 1)];
  // Only include supplemental text about the correct answer, never a
  // distractor or another related topic, in a short clue's pop-up.
  if (lines.length === 1 && q.why.length < 80 && extra?.[1] === 0) {
    lines.push(...sentences(reviewFacts.facts[extra[0]]));
  }
  const candidates = [];
  for (const [index, note] of lines.entries()) {
    const terms = tokens(note);
    for (const [i, word] of words.entries()) {
      for (let j = 0; j < terms.length; j++) {
        if (terms[j].key !== word.key) continue;
        let length = 1;
        while (length < 6 && words[i + length] && words[i + length].key === terms[j + length]?.key &&
          !/[,;.!?]/.test(q.q.slice(words[i + length - 1].end, words[i + length].start))) length++;
        const phrase = words.slice(i, i + length);
        if (!phrase.some(w => w.useful) || /^(a|an|the|with|for|from|by|and|or|of|to|in|at|is|has|are|which|that|as|on)$/.test(word.key)) continue;
        while (length > 1 && /^(a|an|the|is|has|are|of|in|to|with|from|and|or|for|by|at|that|as|on)$/.test(phrase[length - 1].key)) length--;
        let start = word.start;
        if (i && /^(no|not|without|low|high|normal|increased|decreased|right|left)$/.test(words[i-1].key)
          && !q.q.slice(words[i-1].end, start).trim()) start = words[i-1].start;
        if (!phrase.slice(0,length).some(w => w.useful)) continue;
        let end = phrase[length - 1].end;
        if (/^[+-](?:[.,;\s?]|$)/.test(q.q.slice(end))) end++;
        candidates.push({ start, end, index, score: length * 10 + Math.min(14, end - start) });
      }
    }
  }
  const selected = [];
  const seen = new Set();
  for (const c of candidates.sort((a,b) => b.score - a.score)) {
    const label = q.q.slice(c.start, c.end).toLowerCase();
    if (seen.has(label) || selected.some(x => x.index === c.index || (x.start <= c.end && c.start <= x.end))) continue;
    seen.add(label);
    selected.push(c);
    if (selected.length === 3) break;
  }
  if (!selected.length) selected.push({ ...fallback(q.q, words), index: 0 });
  return selected.sort((a,b) => a.start - b.start).map(({start, end, index}) => {
    // Pair short fragments with the actual answer so "CD21." has context.
    const note = lines[index];
    const detail = selected.length === 1 && note.length < 80 && lines.length > 1
      ? lines.slice(Math.max(0, index - 1), index === 0 ? 2 : index + 1)
      : [note];
    return { start, end, detail, answer: q.o[q.a] };
  });
}
