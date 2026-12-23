import { relatedTakeaways } from '../uwc/takeaway.mjs';
import { diseasePointRuns } from './diseases/highlights.mjs';

// A Rapid gastro id is independent of the Concise numbering. Only follow
// explicit case links. Keep exception questions and negative comparisons intact.
export function followUps(item, system) {
  const cards = [];
  const contrasts = [];
  for (const [choice, why] of Object.entries(item.why)) {
    const when = item.when[choice];
    if (when) cards.push({ question: 'When would “' + choice + '” fit?', answer: when });
    else if (why) contrasts.push({ question: 'Why doesn’t “' + choice + '” fit this case?', answer: why });
  }

  // Use the complete one-line Rapid question for a related Concise case.
  // A shortened cue alone may omit the detail needed to answer it.
  const source = system.byId?.[item.from];
  if (source) {
    for (const point of relatedTakeaways(source, Object.values(system.byId))) {
      if (!point.caseId) continue;
      const other = system.items.find(r => r.from === point.caseId);
      if (!other || other.q === item.q) continue;
      const answer = other.a || system.byId[point.caseId].a;
      if (answer !== item.a) cards.push({ question: other.q, answer });
    }
  }
  cards.push(...contrasts);
  return cards;
}

const words = /[\p{L}\d]+(?:[-/][\p{L}\d]+)*/gu;
const ignore = /^(?:about|after|before|cause[sd]?|common|during|first|often|other|their|these|those|there|which|where|because|patient|patients|usually|would|should|could|through|between|without|results?|normal|disease|syndrome|increased?|decreased?|positive|negative|associated|presents?|occurs?|leads?|treatment|important|typically|rather|likely|classically|characteristic|especially|following|produces?|called|early|later|damage|changes?|levels?|clinical|found|shows?|involves?|against|another|toward|graded|inactivates|activates|integrates|surface|reassure|normalizes|weeks|months|years|cells|disorder|minutes|hours|several|effect|effects|involving|mainly|either|always|never)$/i;
const qualifier = /\b(?:(?:does|do|is|are|can|should) not|no|not|without|absent|lack of|absence of|negative for|low|high|increased|decreased|reduced|normal|positive|negative|elevated) $/i;

// Prefer the answer and phrases repeated in the authored takeaway. Limit
// emphasis, preserve qualifiers and keep the original text byte for byte.
export function lessonRuns(text, item) {
  const candidates = [];
  function add(start, end, priority) {
    let prefix;
    while ((prefix = text.slice(0, start).match(qualifier))) start -= prefix[0].length;
    candidates.push({ start, end, priority });
  }
  const lower = text.toLowerCase();
  const answer = item.a.toLowerCase();
  const at = lower.indexOf(answer);
  if (at >= 0 && answer.length >= 3 && answer.length <= 56 &&
      !/\w/.test(text[at - 1] || '') && !/\w/.test(text[at + answer.length] || '')) add(at, at + answer.length, 4);

  const key = ' ' + (item.a + ' · ' + item.k).toLowerCase().replace(/[^\p{L}\d /-]+/gu, ' ') + ' ';
  const generic = /^(?:the|and|for|with|from|that|are|this|can|has|its|into|due|but|not|how|through|what|about|more|than|which|toward|seen|common|graded|abrupt|these|most|very|often|when|usually|cause|causes|virus)$/i;
  for (const m of text.matchAll(/\b(?:Fc receptors?|Fab arms|Ig[GAMDE]|opsonization|[Ep]\d{1,2}|Rb|D2 receptors?|CA 19-9|low ferritin|high TIBC|very low ferritin)\b/g)) {
    add(m.index, m.index + m[0].length, 3);
  }
  const tokens = [...text.matchAll(words)];
  for (let i = 0; i < tokens.length; i++) {
    const start = tokens[i].index;
    for (let n = Math.min(3, tokens.length - i); n > 0; n--) {
      const last = tokens[i + n - 1];
      const end = last.index + last[0].length;
      const phrase = lower.slice(start, end);
      if (phrase.length > 48 || /[^\p{L}\d /-]/u.test(phrase) || !key.includes(' ' + phrase + ' ')) continue;
      if (n === 1 && (phrase.length < 5 || ignore.test(phrase))) continue;
      if (n > 1 && (tokens[i][0].length < 3 || last[0].length < 3 || generic.test(tokens[i][0]) || generic.test(last[0]) || ignore.test(last[0]))) continue;
      add(start, end, n === 1 ? 1 : 3);
      break;
    }
  }
  let offset = 0;
  for (const run of diseasePointRuns(text)) {
    if (run.highlight && !/^(?:II|III|IV|VI|VII|VIII|IX|XI|XII)$/.test(run.text)) add(offset, offset + run.text.length, 2);
    offset += run.text.length;
  }
  const chosen = [];
  for (const part of candidates.sort((a, b) => b.priority - a.priority || (b.end - b.start) - (a.end - a.start))) {
    if (chosen.some(c => part.start <= c.end + 1 && part.end >= c.start - 1)) continue;
    chosen.push(part);
    if (chosen.length === 2) break;
  }
  const runs = [];
  let cursor = 0;
  for (const { start, end } of chosen.sort((a, b) => a.start - b.start)) {
    if (start > cursor) runs.push({ text: text.slice(cursor, start) });
    runs.push({ text: text.slice(start, end), highlight: true });
    cursor = end;
  }
  if (cursor < text.length) runs.push({ text: text.slice(cursor) });
  return runs;
}
