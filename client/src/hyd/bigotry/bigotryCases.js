/**
 * HY Bigotry · Qbank — "who walks in with what", as HY Fun Qbank cases.
 *
 * Built from the pattern list in epi/classicPatientData.js (one case per
 * pattern), so there is a single source to edit. Each case:
 *   s      the patient in one line, with the KEY words (ancestry, place or
 *          exposure) in **bold** and the finding after them
 *   w      what each bold clue tells you (opens on tap after answering)
 *   a      the diagnosis
 *   wrong  four other classic patterns, look-alikes first (same group), never
 *          two that share the key (canPair); each says whose pattern it is
 *   x      the teaching line;  hy  two recall cards: the setting, the finding
 *
 * Subjects are the three kinds of clue (Ancestry, Place & travel, Exposure &
 * job); wards are the disease groups inside each.
 */
import { CASES, CATEGORIES, keyOf, ageText, sexWord, canPair } from '../../epi/classicPatientData';

const GROUPS = {
  genetic: { name: 'Genetic', icon: '🧬', tint: '167, 139, 250' },
  storage: { name: 'Storage diseases', icon: '📦', tint: '196, 181, 253' },
  heme: { name: 'Blood', icon: '🩸', tint: '248, 113, 113' },
  onc: { name: 'Cancer', icon: '🎗️', tint: '244, 114, 182' },
  immune: { name: 'Immune & inflammatory', icon: '🛡️', tint: '125, 211, 252' },
  renal: { name: 'Kidney', icon: '🫘', tint: '255, 181, 71' },
  gi: { name: 'Gut & liver', icon: '🍽️', tint: '251, 191, 36' },
  neuro: { name: 'Brain & nerves', icon: '🧠', tint: '129, 140, 248' },
  skin: { name: 'Skin', icon: '🖐️', tint: '253, 186, 116' },
  pneumo: { name: 'Lungs', icon: '🫁', tint: '94, 234, 212' },
  tox: { name: 'Poisons', icon: '☠️', tint: '163, 230, 53' },
  fungi: { name: 'Fungi', icon: '🍄', tint: '214, 170, 110' },
  tick: { name: 'Ticks', icon: '🕷️', tint: '239, 68, 68' },
  bacteria: { name: 'Bacteria', icon: '🦠', tint: '74, 222, 128' },
  virus: { name: 'Viruses', icon: '🧫', tint: '56, 189, 248' },
  parasite: { name: 'Parasites & worms', icon: '🪱', tint: '250, 204, 21' },
  zoonosis: { name: 'Animals', icon: '🐾', tint: '251, 146, 60' },
};
const ORDER = Object.keys(GROUPS);

// A stable number per string: the same case always gets the same choices.
function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
const byHash = (seed) => (a, b) => hash(seed + a.id) - hash(seed + b.id);

const sentence = (t) => { const v = String(t).trim(); return /[.!?]$/.test(v) ? v : `${v}.`; };
// Lower-case the first letter only of an ordinary word (not 'HIV', not 'Ohio').
const lower1 = (t) => (/^[A-Z][a-z]/.test(t) && !PROPER.test(t) ? t.charAt(0).toLowerCase() + t.slice(1) : t);
const PROPER = /^(?:Ohio|Phoenix|Nantucket|Connecticut|North|South|Northern|Southern|Missouri|Hawaii|Haiti|Jamaica|Bihar|Alaska|Gulf|Equatorial|Puerto|Texas|Arizona|Kentucky|Lebanon|Iraq|India|Brazil|Mexico|Egypt|Africa|Asia|China|Korea|Vietnam|Finland|Japan|Bolivia|Nigeria|Uganda|Tanzania|Cameroon|Sierra|Pakistan|Philippines|Chinese|Japanese|Greek|Italian|Irish|Jewish|Native|Ashkenazi|African|Armenian|Turkish|Scandinavian|Korean|Navajo|Pima|White|Han|East|West|Southeast)\b/;

/** "A 35-year-old **African American** woman. Phoenix… . Finding." */
function stemOf(c) {
  const age = ageText(c);
  const article = /^[aeiou8]/i.test(age) || /^1[18]-/.test(age) ? 'An' : 'A';
  const parts = [];
  if (c.cat === 'ancestry') {
    parts.push(`${article} ${age} **${c.who}** ${sexWord(c)}${c.where ? ` (${c.where})` : ''}.`);
    if (c.exp) parts.push(sentence(c.exp));
  } else if (c.cat === 'place') {
    parts.push(`${article} ${age} ${c.who ? `${c.who} ` : ''}${sexWord(c)}.`);
    parts.push(`**${c.where}**.`);
    if (c.exp) parts.push(sentence(c.exp));
  } else {
    parts.push(`${article} ${age} ${c.who ? `${c.who} ` : ''}${sexWord(c)}${c.where ? ` (${c.where})` : ''}.`);
    parts.push(`**${c.exp}**.`);
  }
  parts.push(sentence(c.clue));
  return parts.join(' ');
}

/** Whose pattern a distractor is, for its why-not line. */
function ownerOf(d) {
  if (d.cat === 'ancestry') return `${d.who} patients`;
  return keyOf(d);
}

function wrongFor(c) {
  const others = CASES.filter(d => canPair(c, d));
  const seen = new Set([c.dx]);
  const pick = [];
  const take = (list) => {
    for (const d of list.sort(byHash(c.id))) {
      if (pick.length >= 4) return;
      if (seen.has(d.dx)) continue;
      seen.add(d.dx); pick.push(d);
    }
  };
  take(others.filter(d => d.group === c.group));         // look-alikes first
  take(others.filter(d => d.cat === c.cat));             // then the same kind of clue
  take(others.slice());                                  // then anything
  return Object.fromEntries(pick.map(d => [d.dx, `Classic for ${ownerOf(d)} — ${lower1(sentence(d.clue))}`]));
}

function noteFor(c) {
  const kind = c.cat === 'ancestry' ? 'Ancestry' : c.cat === 'place' ? 'Place' : 'Exposure';
  return `${kind} raises the odds: ${keyOf(c)} is the classic setting for ${c.dx}.`;
}

export const BIGOTRY_SUBJECTS = Object.entries(CATEGORIES).map(([id, cat]) => ({ id, name: cat.label, icon: cat.icon, open: true }));

export const BIGOTRY_CASES = CASES.map(c => ({
  id: `hb_${c.id}`,
  chapter: `hb-${c.cat}-${c.group}`,
  cat: c.cat,
  tag: keyOf(c),
  ask: 'Most likely diagnosis?',
  s: stemOf(c),
  w: { [c.cat === 'ancestry' ? c.who : c.cat === 'place' ? c.where : c.exp]: noteFor(c) },
  a: c.dx,
  wrong: wrongFor(c),
  x: c.why,
  // Two recall cards: name the disease's classic setting, then its finding.
  hy: [`${c.cat === 'ancestry' ? 'Who gets it' : c.cat === 'place' ? 'Where' : 'Exposure'}: ${keyOf(c)}`, `Typical finding: ${sentence(c.clue).replace(/\.$/, '')}`],
}));

/** Per subject: its cases and wards, in a fixed group order. */
export const BIGOTRY_DATA = Object.fromEntries(Object.keys(CATEGORIES).map(cat => {
  const cases = BIGOTRY_CASES.filter(c => c.cat === cat);
  const groups = ORDER.filter(g => cases.some(c => c.chapter === `hb-${cat}-${g}`));
  return [cat, {
    cases,
    chapters: groups.map(g => ({ id: `hb-${cat}-${g}`, name: GROUPS[g].name, icon: GROUPS[g].icon, tint: GROUPS[g].tint })),
  }];
}));

// "All files · mixed": every case in one shuffled pool across ancestry, place
// and exposure. Its wards are the groups across all three (copies filed under
// hb-all-<group>; ids unchanged, so progress and ratings are shared). Added
// after BIGOTRY_DATA is built so it is not a file of its own cases.
{
  const groupOf = (c) => c.chapter.slice(`hb-${c.cat}-`.length);
  const groups = ORDER.filter(g => BIGOTRY_CASES.some(c => groupOf(c) === g));
  BIGOTRY_DATA.all = {
    cases: BIGOTRY_CASES.map(c => ({ ...c, chapter: `hb-all-${groupOf(c)}` })),
    chapters: groups.map(g => ({ id: `hb-all-${g}`, name: GROUPS[g].name, icon: GROUPS[g].icon, tint: GROUPS[g].tint })),
  };
  BIGOTRY_SUBJECTS.unshift({ id: 'all', name: 'All files · mixed', icon: '🎲', open: true });
}


export const BIGOTRY_BY_ID = Object.fromEntries(BIGOTRY_CASES.map(c => [c.id, { ...c, name: c.a }]));
export const BIGOTRY_CHAPTERS = Object.values(BIGOTRY_DATA).flatMap(d => d.chapters);
