export function formStudyMode(id) {
  if (id.endsWith('-concise')) return 'cms_concise';
  return id.startsWith('cms-') ? 'cms_forms' : 'nbme';
}

// Older saves lack a counted list. In Learn, a selection is only a draft.
// In Exam, remember even choices later cleared by crossing an option out.
export function countedQuestions(saved, learn) {
  const previous = learn ? saved?.locked : saved?.answers;
  return new Set(saved?.counted ?? Object.keys(previous || {}));
}
