// Only copy fields visible before submitting. Clue annotations can reveal answers.
function visible(value) {
  return String(value ?? '').replace(/\{\{(.*?)\|\|.*?\}\}/gs, '$1').trim();
}

export function questionText(form, blocks) {
  return blocks.flatMap(block => block.questions.map((q, i) => [
    [form.name, block.name, 'Question ' + (q.sourceNumber ?? i + 1)].join(' · '),
    visible(q.stem),
    ...(q.labs || []).map(([label, value]) => [visible(label), visible(value)].filter(Boolean).join(' — ')),
    visible(q.stem2),
    q.image ? '[See original figure]' : '',
    visible(q.ask),
    ...q.options.map((option, j) => String.fromCharCode(65 + j) + ') ' + visible(option.t)),
  ].filter(Boolean).join('\n'))).join('\n\n');
}
