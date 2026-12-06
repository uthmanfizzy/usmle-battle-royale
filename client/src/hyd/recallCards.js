/**
 * HY Fun "Lock it in": each high-yield point is split into short facts, one
 * tap card each, so what the student checks is a word or a phrase, not a
 * paragraph.
 *
 * "Central DI: low ADH; high serum osmolality, dilute urine; …; treat with
 * desmopressin (DDAVP)" becomes
 *   Central DI · ___ ADH          → Low
 *   Central DI · ___ serum osmolality → High
 *   Central DI · ___ urine        → Dilute
 *   …
 *   Central DI · Treatment?       → Desmopressin (DDAVP)
 * A fact with no clear question shows its first words as the cue and hides
 * the rest: "The vascular type involves …" → "Type III collagen …".
 *
 * Each card: { key, prompt, answer, more }. key is the topic, prompt the cue
 * (null: recall it from the key alone), answer the short reveal, more an
 * optional reason shown small under the answer.
 */

// Capitalise only plain words: leave dsRNA, t(11;18), α-oxidation alone.
const cap = (s) => (s && /^[a-z][a-z ]/.test(s) ? s[0].toUpperCase() + s.slice(1) : s);
const balanced = (s) => s.split('(').length === s.split(')').length;
const trimEnd = (s) => s.replace(/[\s.;,:]+$/, '').trim();

// Split on ; and on sentence ends, never inside brackets or quotes; then on
// ", and …" when what follows is a statement of its own.
function clauses(text) {
  const out = [];
  let depth = 0, q = false, cur = '';
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '(' || ch === '[') depth++;
    else if ((ch === ')' || ch === ']') && depth) depth--;
    else if (ch === '"' || ch === '“' || ch === '”') q = !q;
    const end = !depth && !q && (ch === ';' || (ch === '.' && /^\s[A-Z0-9↑↓]/.test(text.slice(i + 1, i + 3)) && !/\b(e\.g|i\.e|vs|approx|St|Dr|spp|var|no)$/i.test(cur)));
    if (end) { if (cur.trim()) out.push(cur.trim()); cur = ''; } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out
    .flatMap(c => c.split(/,\s+(?:and|but|while|whereas)\s+(?=(?:the|it|its|this|they|these|[A-Z])[^,;()]{0,50}?\s(?:is|are|was|were|has|have|causes|gives|shows|needs|makes|means)\s)/))
    .map(trimEnd).filter(Boolean);
}

// The short answer and its reason: "Oral uridine, which bypasses the block"
// → "Oral uridine" + "which bypasses the block".
function shorten(a) {
  const m = /^(.{1,}?)(,\s+(?:so|which|because|meaning|since|so that|making|causing|leading to|giving|as it|as they)\b.*|\s+because\b.*)$/.exec(a);
  if (!m) return { answer: cap(trimEnd(a)), more: null };
  return { answer: cap(trimEnd(m[1])), more: cap(trimEnd(m[2].replace(/^[,\s]+/, ''))) };
}

// "low ADH" → "___ ADH" / "Low".
const DIR = /^(very low|very high|low|high|raised|elevated|increased|decreased|reduced|normal|absent|dilute|concentrated|↑+|↓+)\s+([^,;]{2,50})$/i;
const TREAT = /^(?:treat(?:ed)?(?: it)? with|treatment(?: is|:)|first[- ]line(?: treatment)? is|the cure is|cure is|managed with|management is)\s+(.{2,140})$/i;
const INHERIT = /^(.{2,60}?)\s+(?:is|are)\s+(?:most often |usually |mostly |typically )?(autosomal (?:dominant|recessive)|X-linked(?: recessive| dominant)?|mitochondrial)\b(.*)$/i;
// "Howell-Jolly bodies = asplenia", "C5–C9 deficiency → Neisseria".
const ARROW = /^(.{3,80}?)\s*(?:=|→|->)\s*(.{2,140})$/;
// "gut: duodenal atresia".
const SUBKEY = /^([A-Za-z0-9α-ωΑ-Ω][^:,;()]{1,32}):\s+(.{2,})$/;
const GENERIC = /^(main|use|uses|mechanism|side effects?|adverse|key|first|other|common|classic|treatment|toxicity|indications?|monitoring|causes?|signs?|symptoms?|labs?|diagnosis|test|risk|prognosis|complications?|onset|course|inheritance|histology|smear|marrow|blood|urine)\b/i;
// Cue = subject + first verb; the rest is the answer.
const VERBS = 'rises|rise|falls|fall|drops|increases|increase|decreases|decrease|improves|improve|worsens|responds to|respond to|is|are|was|were|causes|cause|gives|give|shows|show|needs|need|requires|require|involves|involve|includes|include|presents with|present with|leads to|lead to|makes|make|blocks|block|inhibits|inhibit|activates|activate|binds|bind|raises|raise|lowers|lower|has|have|affects|affect|means|mean|spares|spare|targets|target|produces|produce|secretes|secrete|contains|contain|must be|can cause|can be|may be|should be|is caused by|are caused by|is due to|are due to|is linked to|are linked to|is associated with|are associated with|is seen in|are seen in|is used for|are used for|is used in|is the|are the|separates|separate|distinguishes|distinguish|points to|suggests|predicts|occurs in|occur in';
const LEAD = new RegExp(`^(.{2,60}?)\\s+(${VERBS})\\s+(.{3,})$`);
// An answer must not start mid-phrase.
const BAD_START = /^(of|to|in|on|at|by|for|so|and|or|but|as|than|that|with|from|also|not only|is|are)\b/i;

function leadCard(key, f) {
  const m = LEAD.exec(f);
  if (!m || BAD_START.test(m[3]) || m[1].split(/\s+/).length > 7 || /[,"]/.test(m[1]) || (m[1].split('(').length !== m[1].split(')').length) || m[3].length < 3) return null;
  const s = shorten(m[3]);
  return { key, prompt: `${cap(m[1])} ${m[2]} …`, answer: s.answer, more: s.more };
}

function cardsFor(key, fact) {
  const f = fact.replace(/^(?:and|but|also)\s+/i, '');
  let m;
  if ((m = /^treat\s+(?:[^,;]{2,40}?\s+)?(?:urgently\s+|first\s+)?with\s+(.{2,140})$/i.exec(f)) || (m = TREAT.exec(f))) { const s = shorten(m[1]); return [{ key, prompt: 'Treatment?', answer: s.answer, more: s.more }]; }
  if ((m = /^(?:diagnose(?:d)?(?: it)? (?:with|by)|diagnosis is (?:by|with)?|confirm(?:ed)? (?:with|by)|the best (?:first )?test is|screen(?:ed)? with)\s+(.{2,140})$/i.exec(f))) { const s = shorten(m[1]); return [{ key, prompt: /^screen/i.test(f) ? 'Screening test?' : 'How is it diagnosed?', answer: s.answer, more: s.more }]; }
  // A list of lab directions gives one card each.
  const parts = f.split(/,\s+(?:and\s+)?(?![^()]*\))|\s+and\s+(?=(?:very )?(?:low|high|raised|normal|absent|dilute)\b)/i);
  if (parts.length >= 1 && parts.length <= 5 && parts.every(p => DIR.test(p) && !/[:=+]/.test(p))) {
    return parts.map(p => { const d = DIR.exec(p); return { key, prompt: `___ ${d[2]}`, answer: cap(d[1]), more: null }; });
  }
  if ((m = INHERIT.exec(f)) && m[1].split(/\s+/).length <= 6) {
    const card = { key, prompt: `${cap(m[1])}: inheritance?`, answer: cap(m[2]), more: null };
    const rest = m[3].trim();
    if (!rest) return [card];
    // "… recessive and usually fatal in childhood" / "… (FBN1 on chromosome 15)"
    const r = rest.replace(/^,?\s*(?:and\s+)?/, '');
    if (/^\(.*\)$/.test(r)) { card.more = r.slice(1, -1); return [card]; }
    const next = /^(?:is|are|was|were|causes|gives|has|usually|often|can)\b/.test(r) ? `${m[1]} ${/^(?:usually|often)\b/.test(r) ? 'is ' : ''}${r}` : null;
    if (next) return [card, ...cardsFor(key, next)];
    card.more = cap(r.replace(/^(?:so|which|with|from|due to)\s+/i, (w) => w)); return [card];
  }
  if ((m = SUBKEY.exec(f)) && !/\b(is|are)\b/.test(m[1])) {
    const s = shorten(m[2]);
    // A second topic of its own ("Folate deficiency: …" after "B12
    // deficiency: …") replaces the key; an aspect of the same topic
    // ("gut: …", "Treatment: …") is added to it.
    const own = /^[A-Z0-9α-ωΑ-Ω]/.test(m[1]) && !GENERIC.test(m[1]);
    return [{ key: own ? m[1] : `${key} · ${cap(m[1])}`, prompt: null, answer: s.answer, more: s.more }];
  }
  if ((m = ARROW.exec(f)) && balanced(m[1]) && m[1].split(/\s+/).length <= 10) {
    const s = shorten(m[2]);
    return [{ key, prompt: `${cap(m[1])} →`, answer: s.answer, more: s.more }];
  }
  const lead = leadCard(key, f);
  if (lead) return [lead];
  const s = shorten(f);
  // A long fact with no clear question: cue it at a natural break, a colon
  // ("Tertiary amine TCAs (more anticholinergic): …") or a linking word
  // ("Newborn with …", "Aedes mosquitoes plus …").
  if (s.answer.length > 45) {
    const c = /^([^:]{3,60}):\s+(.{3,})$/.exec(s.answer);
    if (c && balanced(c[1])) return [{ key, prompt: `${c[1]}:`, answer: cap(c[2]), more: s.more }];
    const w = s.answer.split(/\s+/);
    for (let n = 1; n <= 6 && n < w.length - 2; n++) {
      if (!/^(with|plus|after|before|in|from|on|during|via|without|despite|than)$/i.test(w[n])) continue;
      const head = w.slice(0, n + 1).join(' '), rest = w.slice(n + 1).join(' ');
      if (!balanced(head) || BAD_START.test(rest) || rest.length < 8) break;
      return [{ key, prompt: `${head} …`, answer: cap(rest), more: s.more }];
    }
  }
  return [{ key, prompt: null, answer: s.answer, more: s.more }];
}

/**
 * Cards for one high-yield point. `title` names the case's answer and is the
 * key when the point has no "Key:" of its own.
 */
export function recallCardsOf(h, title) {
  const m = /^([^:]{3,40}):\s+(.+)$/.exec(h);
  const ok = m && !/[,"]|\b(is|are|the mnemonic|remember)\b/i.test(m[1]);
  // A generic key ("Main use", "Mechanism") gets the answer's name in front.
  const key = ok ? (title && /^(main|use|uses|mechanism|side effects?|adverse|key|first|other|common|classic|treatment|toxicity|indications?|monitoring)\b/i.test(m[1]) ? `${title} · ${m[1]}` : m[1]) : (title || 'Key point');
  const body = ok ? m[2] : h;
  return clauses(body).flatMap(f => cardsFor(key, f));
}
