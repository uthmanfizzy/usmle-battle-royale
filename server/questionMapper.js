/**
 * questionMapper — single source of truth for question shape transforms.
 *
 * Shapes:
 *   DB row (Supabase `questions` table): { question_id, category, choices, correct, ... }
 *   Internal (questionBank entries):     { id, subject, options, correct, ... }
 *   Public (sent to clients pre-answer): { id, question, options } — NEVER includes
 *     `correct`, `explanation`, or `why_others_wrong`.
 *
 * WIRE CONTRACT — intentionally overloaded, do not unify:
 *   - `result.correct` is a BOOLEAN: did this player answer correctly.
 *   - `question.correct` (internal) and `result.correctAnswer` are a LETTER (A–H):
 *     the answer key.
 *   These coexist in every answer-result payload. Renaming either is a breaking
 *   wire-format change across all game-mode clients.
 */

// Medworld was once tagged "uworld_adventure" (and its Buzz Fun bank "uworld").
// Question packs saved before the rename, and browser tabs still running the old
// page, can still send the old ids, so every bank id that comes in goes through
// currentModeId. Safe to delete once no old packs are left to import.
const RENAMED_MODE_IDS = { uworld_adventure: 'medworld', uworld: 'medworld' };
const currentModeId = (m) => (typeof m === 'string' && RENAMED_MODE_IDS[m]) || m;
const currentGameModes = (list) => (Array.isArray(list) ? [...new Set(list.map(currentModeId))] : list);

/**
 * Explanation pictures — one list, however many images.
 *
 * STORAGE SHAPE: `explanation_images` is a JSONB array of { url, pos }, where
 * `pos` is which paragraph gap the picture sits in (0 = above the first
 * paragraph, 1 = after it, and so on) — the same meaning the old single
 * `explanation_image_pos` column had.
 *
 * THE LEGACY COLUMNS ARE A MIRROR, NOT A SECOND SOURCE OF TRUTH:
 * `explanation_image_url` / `explanation_image_pos` always hold picture #1, so
 * every reader written before this (other game modes, the row thumbnails in
 * the admin list, any cached payload) keeps showing the first picture instead
 * of nothing. When the list is present it WINS — so anything that writes the
 * legacy column alone must go through mergeExplanationImages(), or its change
 * would be invisible behind a stale list.
 *
 * A row whose list is empty but whose legacy column is set is a pre-migration
 * row: it reads back as a one-picture list, which is exactly what it is.
 *
 * The client keeps an identical copy at client/src/utils/explanationImages.js —
 * keep the two in sync.
 */

// Enough for any explanation that is still an explanation, and a cap means a
// bad payload can't push an unbounded array into a JSONB column.
const MAX_EXPLANATION_IMAGES = 8;

/**
 * Picture options — when the ANSWERS are images and the student picks the
 * right picture, not the right sentence.
 *
 * STORAGE SHAPE: `option_images` is a JSONB array positionally aligned to
 * `choices`: entry i is option i's picture, or null where that option has
 * none. A question may mix the two — three words and one histology slide is a
 * perfectly ordinary question — so a null is a real value here, not an
 * absence, and the array keeps its holes.
 *
 * Trailing nulls ARE dropped: they say nothing that the array's end does not,
 * and keeping them would store a four-null array for every question that has
 * no pictures at all.
 *
 * THE OPTION TEXT IS NOT REPLACED. A picture option still carries its text,
 * which is what a screen reader reads out and what the explanation refers to;
 * the picture sits with it. An option whose text is empty shows the picture
 * alone.
 *
 * ORDER IS NOT STABLE. Options are shuffled per appearance, so this array has
 * to be shuffled with them — see shuffleQuestionOptions, which returns the
 * permutation for exactly this reason. Anything that reorders options and
 * forgets this hands the student picture A under option C.
 */
// Options are labelled A–H elsewhere in this file; ten is past any real
// question and still bounds the column.
const MAX_OPTION_IMAGES = 10;

/**
 * Row (or anything row-shaped) -> [url|null, ...]. Accepts { url } objects as
 * well as bare strings, since that is the shape explanation pictures use and
 * a hand-written payload tends to copy it. Anything that is not an http(s)
 * url becomes null rather than being dropped: dropping would shift every
 * later picture onto the wrong option.
 */
function normalizeOptionImages(row) {
  const raw = row && row.option_images;
  if (!Array.isArray(raw)) return [];
  const out = raw.slice(0, MAX_OPTION_IMAGES).map((item) => {
    const url = typeof item === 'string' ? item : (item && item.url);
    return url && /^https?:\/\//i.test(String(url)) ? String(url) : null;
  });
  while (out.length && out[out.length - 1] === null) out.pop();
  return out;
}

/** The update record for a picture-option list. An empty list clears it. */
function optionImagesToDb(list) {
  return { option_images: list && list.length ? list : null };
}

function clampImagePos(v) {
  const n = Number.parseInt(v, 10);
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(99, n));
}

/**
 * Row (or anything row-shaped) -> [{ url, pos }]. Accepts a list of plain URL
 * strings too, since that is what a hand-written payload tends to send.
 */
function normalizeExplanationImages(row) {
  const out = [];
  const raw = row && row.explanation_images;
  if (Array.isArray(raw)) {
    for (const item of raw) {
      const url = typeof item === 'string' ? item : (item && item.url);
      if (!url || typeof url !== 'string' || !url.trim()) continue;
      out.push({ url: url.trim(), pos: clampImagePos(typeof item === 'string' ? 0 : item.pos) });
      if (out.length >= MAX_EXPLANATION_IMAGES) break;
    }
  }
  if (out.length === 0 && row && row.explanation_image_url) {
    out.push({
      url: String(row.explanation_image_url).trim(),
      pos: clampImagePos(row.explanation_image_pos),
    });
  }
  return out;
}

/**
 * The three columns to write for a list. Picture #1 is mirrored into the
 * legacy pair; an empty list clears all three.
 */
function explanationImagesToDb(images) {
  const list = normalizeExplanationImages({ explanation_images: images });
  return {
    explanation_images: list.length ? list : null,
    explanation_image_url: list[0] ? list[0].url : null,
    explanation_image_pos: list[0] ? list[0].pos : null,
  };
}

/**
 * What the picture list becomes after a write. `body` is a request body (or any
 * partial update); `existing` is the row as it stands.
 *
 *   explanation_images present  -> it IS the new list, in full
 *   explanation_image_url alone -> replaces picture #1 and keeps the rest;
 *                                  null/'' drops picture #1 only
 *   neither                     -> unchanged
 *
 * The middle case is what keeps every single-picture control — the admin row
 * drop zones, the in-game slot — working against a row that now holds several.
 */
function mergeExplanationImages(existing, body) {
  const has = (k) => body && Object.prototype.hasOwnProperty.call(body, k);
  if (has('explanation_images')) {
    return normalizeExplanationImages({ explanation_images: body.explanation_images });
  }
  const list = normalizeExplanationImages(existing);
  if (!has('explanation_image_url')) {
    // A bare position update still moves picture #1.
    if (has('explanation_image_pos') && list.length) {
      const next = [...list];
      next[0] = { ...next[0], pos: clampImagePos(body.explanation_image_pos) };
      return next;
    }
    return list;
  }
  const url = body.explanation_image_url;
  if (!url) return list.slice(1);
  const pos = has('explanation_image_pos')
    ? body.explanation_image_pos
    : (list[0] ? list[0].pos : 0);
  const next = [...list];
  next[0] = { url: String(url), pos: clampImagePos(pos) };
  return normalizeExplanationImages({ explanation_images: next });
}

/**
 * DB row -> internal question. Verbatim lift of the loadQuestions() mapping.
 */
function fromDb(row) {
  return {
    id: row.question_id,
    subject: row.category,
    difficulty: row.difficulty || 'easy',
    question: row.question,
    options: row.choices,
    correct: row.correct,
    explanation: row.explanation || '',
    why_others_wrong: row.why_others_wrong || undefined,
    explanation_image_url: row.explanation_image_url || undefined,
    explanation_images: normalizeExplanationImages(row),
    explanation_image_pos: row.explanation_image_pos ?? undefined,
    // Omitted rather than sent as [] when there are none, so the overwhelming
    // majority of questions carry no extra bytes for this.
    option_images: normalizeOptionImages(row).length ? normalizeOptionImages(row) : undefined,
    game_modes: currentGameModes(row.game_modes) || ['battle_royale', 'speed_race', 'trivia_pursuit'],
    image_url: row.image_url || undefined,
    // A sound the question is about — a murmur, a breath sound.
    stem_audio_url: row.stem_audio_url || undefined,
    // Every figure on the stem, figure #1 included. Omitted when there is at
    // most one, so an ordinary question carries no extra bytes.
    stem_images: normalizeStemImages(row).length > 1 ? normalizeStemImages(row) : undefined,
    tower_floor: row.tower_floor || undefined,
    topic_id: row.topic_id || undefined,
    buzz_type: row.buzz_type || undefined,
    question_type: row.question_type || 'mcq',
    // Flagged for an edit — shown to a moderator in game so they can see at a
    // glance which questions are already on someone's list.
    needs_update_at: row.needs_update_at || undefined,
    needs_update_note: row.needs_update_note || undefined,
    _supabase_id: row.id, // Keep Supabase UUID for updates
  };
}

/**
 * Internal question -> Supabase update record. Verbatim lift of the admin
 * update endpoint's record. NOTE: matches current behavior exactly — it does
 * NOT write `question_type` (admin edits to question type do not persist
 * today; fix separately, not in a pure refactor) and does not write
 * `question_id` (the row key is matched by `id`/`question_id` at the call
 * site, not rewritten).
 */
function toDb(question) {
  return {
    question: question.question,
    choices: question.options,
    correct: question.correct,
    explanation: question.explanation,
    why_others_wrong: question.why_others_wrong || null,
    // All three picture columns at once: the merged object this is built from
    // may carry the list, the legacy url alone, or both.
    ...explanationImagesToDb(mergeExplanationImages(question, question)),
    category: question.subject,
    difficulty: question.difficulty || 'easy',
    game_modes: currentGameModes(question.game_modes) || ['battle_royale', 'speed_race', 'trivia_pursuit'],
    image_url: question.image_url || null,
    tower_floor: question.tower_floor || null,
    topic_id: question.topic_id || null,
    buzz_type: question.buzz_type || null,
    updated_at: new Date().toISOString(),
  };
}

/**
 * Internal question -> the safe pre-answer shape sent to clients.
 *
 * This is the common core of all five question-emit sites:
 * `{ id, question, options, image_url }`. Mode-specific extras (round,
 * timeLimit, buzz_type, suddenDeath, trivia context, ...) differ per site and
 * stay at the call site, spread alongside this:
 *
 *   io.to(lobby.id).emit('new_question', {
 *     ...toPublicQuestion(q),
 *     round, timeLimit, alivePlayers,
 *   });
 *
 * Guarantee: `correct` / `explanation` / `why_others_wrong` can never leak
 * pre-answer through this function.
 */
function toPublicQuestion(q) {
  return {
    id: q.id, question: q.question, options: q.options, image_url: q.image_url || null,
    ...(q.stem_audio_url ? { stem_audio_url: q.stem_audio_url } : {}),
    // Pre-answer and safe: a figure says nothing about which option is right.
    ...(Array.isArray(q.stem_images) && q.stem_images.length > 1
      ? { stem_images: q.stem_images } : {}),
    // Pre-answer and safe: which picture goes with which option says nothing
    // about which one is right. Without it the live modes would show a
    // picture-option question as four blank-looking choices.
    ...(Array.isArray(q.option_images) && q.option_images.length
      ? { option_images: q.option_images } : {}),
  };
}

/**
 * Build an answer-result payload. The one place where boolean `correct` and
 * letter `correctAnswer` legitimately coexist (see wire contract above).
 *
 * `explanation` is intentionally NOT defaulted from `q` because every site
 * has its own policy (hard-mode hiding, trivia sends it raw, speed race omits
 * it entirely) — pass it via `extras` where the mode sends one.
 */
function answerResultPayload({ isCorrect, q, extras = {} }) {
  return {
    correct: isCorrect,
    correctAnswer: q.correct,
    ...extras,
  };
}

/**
 * Raw imported question (admin bulk import / Question Parser) -> internal
 * shape. Collapses the alias swamp in one place:
 *   options:  raw.options || raw.choices   (with "A." / "b)" prefix stripping)
 *   correct:  raw.correct || raw.answer || raw.correct_letter
 *             - single letter A–H: kept as the letter if within options range
 *             - answer text: converted to its letter if it matches an option
 *             - anything unresolvable defaults to 'A' (current behavior)
 *   subject:  raw.category || raw.subject || defaultCategory || 'general'
 *
 * Verbatim lift of the bulk-import normalization. Caller is responsible for:
 * skipping rows with no question text, generating question_id, and resolving
 * topic_id (async DB lookup).
 *
 * NOTE (bug-compatible): text-form correct answers are uppercased before
 * being compared to options, so text matching only succeeds for options
 * stored in uppercase. Preserved as-is; fix separately if ever.
 */
function normalizeImport(raw, { defaultCategory, defaultDifficulty } = {}) {
  // Normalize category - use provided, fall back to passed default, or use 'general'
  let subject = raw.category || raw.subject || defaultCategory || 'general';
  if (subject) subject = subject.toLowerCase().trim();

  // Get options from either field name, accept any array length
  const rawOptions = raw.options || raw.choices || [];
  const options = Array.isArray(rawOptions) && rawOptions.length > 0
    ? rawOptions.map(o => String(o).replace(/^[A-Za-z][.)]\s*/, '').trim())
    : ['Option A', 'Option B', 'Option C', 'Option D']; // Default if no options

  // Use provided difficulty or default; only 'easy' | 'hard' allowed
  let difficulty = raw.difficulty || defaultDifficulty || 'easy';
  difficulty = difficulty.toLowerCase().trim();
  if (difficulty !== 'hard') difficulty = 'easy';

  // Handle correct answer - resolve aliases, store as LETTER
  const rawCorrect = String(raw.correct || raw.answer || raw.correct_letter || '').trim().toUpperCase();
  let correct;
  if (!rawCorrect) {
    correct = 'A';
  } else if (rawCorrect.length === 1 && rawCorrect >= 'A' && rawCorrect <= 'J') {
    const letterIndex = rawCorrect.charCodeAt(0) - 65; // A=0, B=1, C=2, ...
    correct = (letterIndex >= 0 && letterIndex < options.length) ? rawCorrect : 'A';
  } else {
    // Text format - convert to letter by finding which option matches
    const matchIndex = options.findIndex(opt => opt === rawCorrect);
    correct = matchIndex >= 0 ? String.fromCharCode(65 + matchIndex) : 'A';
  }

  const game_modes = Array.isArray(raw.game_modes) && raw.game_modes.length > 0
    ? currentGameModes(raw.game_modes)
    : ['battle_royale', 'speed_race', 'trivia_pursuit'];

  return {
    question: raw.question.trim(),
    subject,
    options,
    correct,
    difficulty,
    explanation: raw.explanation || raw.rationale || '',
    why_others_wrong: raw.why_others_wrong || raw.whyOthersWrong || raw.why_wrong || '',
    game_modes,
    image_url: raw.image_url || null,
    tower_floor: (raw.tower_floor != null && !isNaN(parseInt(raw.tower_floor))) ? parseInt(raw.tower_floor) : null,
    buzz_type: (raw.buzz_type && game_modes.includes('buzz_fun')) ? raw.buzz_type : null,
  };
}

/**
 * Question-stem pictures — one list, however many figures.
 *
 * A plain array of URL strings: an explanation has paragraphs for a picture to
 * sit between, a stem is one block with its figures beneath it, so there is no
 * position to store.
 *
 * image_url stays as a MIRROR of figure #1 so every reader written before this
 * — the live multiplayer modes, the admin thumbnails, any cached payload —
 * keeps showing the first figure rather than nothing. The list wins where it
 * exists, so a write touching only image_url must go through mergeStemImages()
 * or it would vanish behind a stale list.
 *
 * The client keeps an identical copy at client/src/utils/stemImages.js.
 */
const MAX_STEM_IMAGES = 8;

const cleanStemUrl = (item) => {
  const url = typeof item === 'string' ? item : (item && item.url);
  if (!url || typeof url !== 'string') return null;
  const trimmed = url.trim();
  return /^https?:\/\//i.test(trimmed) ? trimmed : null;
};

function normalizeStemImages(row) {
  const out = [];
  const raw = row && row.stem_images;
  if (Array.isArray(raw)) {
    for (const item of raw) {
      const url = cleanStemUrl(item);
      if (url && !out.includes(url)) out.push(url);
      if (out.length >= MAX_STEM_IMAGES) break;
    }
  }
  if (!out.length) {
    const legacy = cleanStemUrl(row && row.image_url);
    if (legacy) out.push(legacy);
  }
  return out;
}

function stemImagesToDb(list) {
  const urls = (list || []).map(cleanStemUrl).filter(Boolean).slice(0, MAX_STEM_IMAGES);
  return { stem_images: urls.length ? urls : null, image_url: urls[0] || null };
}

function mergeStemImages(existing, body) {
  const has = (k) => body && Object.prototype.hasOwnProperty.call(body, k);
  if (has('stem_images')) return normalizeStemImages({ stem_images: body.stem_images });
  const list = normalizeStemImages(existing);
  if (!has('image_url')) return list;
  const url = cleanStemUrl(body.image_url);
  if (!url) return list.slice(1);
  const next = [...list];
  next[0] = url;
  return normalizeStemImages({ stem_images: next });
}

/**
 * Anti-memorization option shuffle. PURE: returns a NEW options array in a fresh
 * random order plus the REMAPPED correct letter that points at the SAME option
 * which was correct before. Never mutates the input array.
 *
 *   shuffleQuestionOptions(['a','b','c','d'], 'B')
 *     -> { options: ['c','b','a','d'], correct: 'B' }   // 'B' still indexes 'b'
 *
 * SCORING CONTRACT: the returned `correct` letter ALWAYS indexes the same option
 * text that `correctLetter` indexed in the input. Callers MUST check answers
 * against the returned `correct`, never against the pre-shuffle letter — checking
 * against the stale letter silently scores the wrong option.
 *
 * The client keeps an identical copy at client/src/utils/shuffleOptions.js — keep
 * the two in sync.
 */
function shuffleQuestionOptions(options, correctLetter) {
  const opts = Array.isArray(options) ? options : [];
  // Fewer than 2 options: nothing meaningful to shuffle; return a copy unchanged.
  if (opts.length < 2) return { options: [...opts], correct: correctLetter, order: opts.map((_, i) => i) };
  // Choices that are only figure labels ("A", "B", … or "1", "2", … pointing at a labelled
  // image or table) are keyed to that figure: shuffled, "C" would no longer
  // mean the figure's C. They keep their authored order.
  if (opts.every(o => /^\s*([A-J]|[1-9]|10)\s*$/.test(String(o ?? '')))) {
    return { options: [...opts], correct: correctLetter, order: opts.map((_, i) => i) };
  }

  const correctIdx = String(correctLetter || 'A').trim().toUpperCase().charCodeAt(0) - 65;

  // Fisher-Yates over indices so we can track where the correct option lands.
  const order = opts.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }

  const newOptions    = order.map(i => opts[i]);
  const newCorrectPos = order.indexOf(correctIdx);
  // Out-of-range original index falls back to 'A' (matches normalizeImport's
  // default-to-A behavior); never emit a letter past the options length.
  const correct = String.fromCharCode(65 + (newCorrectPos >= 0 ? newCorrectPos : 0));
  // `order` is the permutation itself: order[newIndex] = oldIndex. Anything
  // else stored per option — a picture, today — has to be moved through it,
  // and the only alternative is every caller re-deriving it by matching text,
  // which breaks the moment two options read the same.
  return { options: newOptions, correct, order };
}

/**
 * Clone a question with its options shuffled and `correct` remapped. Returns a
 * NEW object — the canonical questionBank entry is never mutated. Use this once
 * per serve/appearance so every appearance gets a fresh order while the stored
 * question keeps its canonical pre-shuffle letter.
 */
function withShuffledOptions(q) {
  if (!q) return q;
  const { options, correct, order } = shuffleQuestionOptions(q.options || [], q.correct);
  const out = { ...q, options, correct };
  // Picture options travel with their option. Read through `order` so a hole
  // stays a hole; the list is re-normalized so trailing nulls do not build up
  // across appearances.
  if (Array.isArray(q.option_images) && q.option_images.length) {
    out.option_images = normalizeOptionImages({
      option_images: (order || options.map((_, i) => i)).map(i => q.option_images[i] ?? null),
    });
  }
  return out;
}

module.exports = {
  MAX_EXPLANATION_IMAGES, clampImagePos, normalizeExplanationImages,
  explanationImagesToDb, mergeExplanationImages,
  MAX_OPTION_IMAGES, normalizeOptionImages, optionImagesToDb,
  MAX_STEM_IMAGES, normalizeStemImages, stemImagesToDb, mergeStemImages,
  fromDb, toDb, toPublicQuestion, answerResultPayload, normalizeImport, shuffleQuestionOptions, withShuffledOptions,
  RENAMED_MODE_IDS, currentModeId, currentGameModes };
