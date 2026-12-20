export function recallPrompt({ items, exam, maxQs, focus, start = 0 }, rapid) {
  const selected = items.slice(start, start + maxQs);
  if (!selected.length) return '';
  const lines = [
    `Quiz me on these ${selected.length} Mehlman ${rapid ? 'rapid recall' : 'recall'} questions for ${exam}.`,
    'Ask one question at a time in order. Show my progress and wait for my response before revealing the answer.',
    'Accept equivalent wording. Give a brief correction and one sentence explaining the key concept, then continue.',
    'If I ask a follow-up, discuss it before resuming. Revisit missed concepts at the end.',
    'Use the answer key for checking only. Flag any ambiguous or inaccurate item.',
  ];
  if (focus.trim()) lines.push('My focus today is ' + focus.trim());
  let subject;
  selected.forEach((item, index) => {
    if (subject !== item.system) {
      subject = item.system;
      lines.push('', '## ' + subject);
    }
    lines.push(`${index + 1}. ${item.q} → ${item.a}`);
  });
  return lines.join('\n');
}
