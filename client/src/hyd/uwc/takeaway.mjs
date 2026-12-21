// Give calculations, exceptions and cases with nonspecific clues a direct
// teaching point instead of inferring the relationship from the stem.
const teachingPoints = {
  uwc_en293: 'Cholestyramine lowers LDL but can raise triglycerides by increasing VLDL production. Avoid bile acid resins when triglycerides are high.',
  uwc_en224: 'Red blood cells lack mitochondria, so they cannot use ketone bodies for energy.',
  uwc_im041: 'In hereditary angioedema, avoid ACE inhibitors such as captopril. They raise bradykinin and can trigger another attack.',
  uwc_mi079: 'A positive HLA-B*57:01 test rules out abacavir because of the risk of severe hypersensitivity.',
  uwc_mi163: 'Gonorrhea can recur because the bacteria change their pilus antigens, so earlier antibodies may no longer recognize them.',
  uwc_np098: 'Swelling and frothy urine suggest nephrotic syndrome. Subepithelial deposits or anti-PLA2R antibodies point to membranous nephropathy.',
  uwc_np185: 'For filtration fraction, divide GFR by renal plasma flow. Here, 100 ÷ 500 gives 20%.',
  uwc_np105: 'Convert renal blood flow to plasma flow by multiplying by (1 − hematocrit). Then divide GFR by plasma flow to get 0.1 ÷ 0.5 = 0.2.',
  uwc_pl180: 'At the end of a quiet breath out, the lung pulls inward and the chest wall pulls outward. Intrapleural pressure is about −5 cm H₂O.',
  uwc_ca148: 'If arterial and mixed venous oxygen contents are known, the Fick equation still needs whole-body oxygen consumption. Divide it by the difference in oxygen content to get cardiac output.',
  uwc_np008: 'Red urine and swelling weeks after a skin infection suggest poststreptococcal glomerulonephritis. Immune complexes injure the glomeruli.',
  uwc_np047: 'Palpable purpura on the buttocks and legs with joint pain suggests IgA vasculitis. The renal finding comes from mesangial IgA deposition.',
  uwc_ca006: 'A wider pressure–volume loop with unchanged filling and less blood left after contraction means stroke volume increased.',
  uwc_ca103: 'A wider pressure–volume loop with higher end-diastolic volume and unchanged end-systolic volume points to increased preload.',
};

const words = text => String(text || '').toLowerCase().match(/[a-z0-9α-ω]{4,}/g) || [];

// Prefer clues whose authored notes mention the tested concept or answer.
// Keep each quoted finding intact, including units, timing and negation.
export function takeaway(c, answer) {
  if (teachingPoints[c.id]) return { text: teachingPoints[c.id] };
  const terms = new Set(words(c.tag + ' ' + answer));
  const clues = new Map();
  for (const match of c.s.matchAll(/\*\*(.+?)\*\*/g)) {
    const raw = match[1];
    const clue = raw.trim().replace(/[.,;:]+$/, '');
    if (!clue || clues.has(clue) || /[.!?]\s+[A-Z]/.test(clue)) continue;
    // Don't reverse the meaning of a fragment whose negation is outside the bold text.
    if (/\b(no|not|without|denies|negative for|absence of)\s+$/i.test(c.s.slice(0, match.index))) continue;
    const hits = new Set(words(raw + ' ' + (c.w?.[raw] || '')).filter(w => terms.has(w)));
    const score = hits.size * 4 + (clue.length >= 8 ? 1 : 0) - (clue.length > 80 ? 3 : 0);
    clues.set(clue, { clue, score, index: match.index });
  }
  const ordered = [...clues.values()].sort((a, b) => b.score - a.score || b.index - a.index);
  const selected = ordered.slice(0, 2);
  if (selected.length === 2 && selected[0].clue.length + selected[1].clue.length > 115) selected.pop();
  const cue = selected.sort((a, b) => a.index - b.index).map(v => '“' + v.clue + '”').join(' and ');
  // Keep the ask for mechanism, treatment and exception questions. Without
  // it a drug causing a symptom could read like a recommendation to use it.
  const topic = c.tag?.replace(/: .*/, '');
  const direct = topic?.toLowerCase() === answer.toLowerCase() || /^(?:what is the )?(?:most likely )?diagnosis\?/i.test(c.ask);
  return { cue, topic: direct ? null : topic, ask: direct ? null : c.ask, answer };
}
