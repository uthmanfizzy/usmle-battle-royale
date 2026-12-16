import QuestionNotes from './QuestionNotes';
import { usePauseHold } from '../questionShare';
import { useStudyActivity } from '../studyPresence';
import { noteAnswered } from '../liveQuestions';
import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useGameSettings } from '../contexts/GameSettingsContext';
import { useTheme } from '../theme';
import * as audio from '../audio';
import { rapidSfx } from '../rapidFireSfx';
import RapidFireDecor from './RapidFireDecor';
import ExplanationText from './ExplanationText';
import ExplanationHighlightToolbar from './ExplanationHighlightToolbar';
import { parseRichText } from '../utils/parseRichText';
import { renderStem, toStemVisibleText, stemSummaryFragments } from '../utils/renderStem';
import { buildOptionTable, extractColumns } from '../utils/optionTable';
import Calculator from './Calculator';
import LabValues from './LabValues';
import { shuffleQuestionOptions } from '../utils/shuffleOptions';
import { normalizeOptionImages, withOptionImage } from '../utils/optionImages';
import { normalizeStemImages, MAX_STEM_IMAGES } from '../utils/stemImages';
import { normalizeExplanationImages, MAX_EXPLANATION_IMAGES } from '../utils/explanationImages';
import { runKeyFor, loadRun, saveRun, clearRun, restoreOrder } from '../utils/runSave';
import { useScrollToTopOnChange } from '../utils/useScrollToTopOnChange';
import { toVisibleText, resolveHighlights, normalizeHighlightRow, captureContext, cutVisibleRange, cutByQuote, unwrapVisibleRange, unwrapByQuote } from '../utils/explanationHighlights';
import { getToken } from '../auth';
import './SoloGameJourney.css';
import { JOURNEY_THEMES, loadJourneyTheme, saveJourneyTheme } from '../journeyThemes';
import './SoloGameMedworld.css';

const LABELS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];

// A pseudo field name for the "add another picture" slot. Only the client uses
// it: the real write is the whole explanation_images list, so the server never
// sees this string — it is just how the armed-slot machinery (which is keyed by
// field) tells "replace picture #1" apart from "append one".
const EXPL_IMAGE_ADD = 'explanation_image_add';
// A picture option's slot carries which option it is for. The index in the
// field name is the DISPLAY position; saveDevImage turns it back into the
// author index through the shuffle's permutation, because that is the only
// thing the database row knows about.
// Appending a stem figure rather than replacing figure #1. Same trick as
// EXPL_IMAGE_ADD: the armed-slot machinery is keyed by field name, so a second
// name is all it takes to tell "replace" from "add one".
const STEM_IMAGE_ADD = 'stem_image_add';
const OPTION_IMAGE_PREFIX = 'option_image:';
const optionImageField = (displayIdx) => `${OPTION_IMAGE_PREFIX}${displayIdx}`;
const optionImageIndex = (field) => {
  const m = new RegExp(`^${OPTION_IMAGE_PREFIX}(\\d+)$`).exec(field || '');
  return m ? Number.parseInt(m[1], 10) : null;
};
import { SERVER_URL } from '../serverUrl';
import { ReportIssueDialog } from './QuestionIssues';

// Self-assessment buckets shown below the explanation on every Medworld
// Adventure question — same five categories and exact value strings as HY
// Flashcards' own rating picker, kept identical for a familiar UX. Order
// here is the order the buttons render in.
// Two rows of three, and they are not an arbitrary six: the top row is the
// ways a question can go wrong, the bottom row the ways it can go right, and
// each row runs left to right from least to most confident. Laid out as a
// grid in that order, the row you want is the row you are already in.
const MEDWORLD_RATING_GROUPS = [
  {
    id: 'missed',
    label: 'Didn’t have it',
    items: [
      { key: 'knowledge_gap',    label: 'Knowledge Gap', icon: '🧠' },
      { key: 'careless_miss',    label: 'Careless Miss', icon: '😅' },
      { key: 'lucky_guess',      label: 'Educational/Lucky Guess',   icon: '🍀' },
    ],
  },
  {
    id: 'knew',
    label: 'Had it',
    items: [
      { key: 'somewhat_know',    label: 'Somewhat Know',    icon: '🤔' },
      { key: 'fully_understood', label: 'Fully Understood', icon: '✅' },
      { key: 'long_term_memory', label: 'Long-term Memory', icon: '🗄️' },
    ],
  },
];

// The flat list the rest of the file still works from, built from the groups
// so the two can never disagree about which ratings exist.
const MEDWORLD_RATINGS = MEDWORLD_RATING_GROUPS.flatMap(g => g.items);

// Strip a single baked-in letter prefix ("A. ", "B) ", "C: " …) from stored
// option text so the DISPLAY letter we prepend doesn't produce "B. C. text".
// Display-only — never touches answer-check logic.
function stripLetterPrefix(text) {
  return String(text ?? '').replace(/^\s*[A-J][.):]\s+/, '');
}

// Tell the server this main-bank question has now been met.
//
// Multiplayer records exposure server-side (it grades there), but Solo and
// Training Grounds grade ENTIRELY on the client — the server ships whole
// questions and only ever hears back an aggregate percentage — so this call is
// the only way it learns which individual questions were served.
//
// Sends `_supabase_id`, the questions.id UUID. Anything without one is skipped,
// which is exactly the right filter: the local questions.js fallback has no id,
// and so does Journey, whose levels play through this same component but come
// from journey_questions and track themselves via journey_progress.
//
// Fire-and-forget and guest-guarded, same contract as postStudyTime below — the
// run never waits on it and a failure is invisible to the player.
function postQuestionSeen(q, { answered, correct }) {
  const questionId = q?._supabase_id;
  if (!questionId) return;
  const token = getToken();
  if (!token) return; // guests are never tracked
  fetch(`${SERVER_URL}/api/questions/seen`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ seen: [{ question_id: questionId, answered, correct }] }),
  }).catch(() => {});
}

// Medworld only: the self-assessment rating chosen below the
// explanation. Fire-and-forget, same contract as postQuestionSeen — a lost
// rating never blocks advancing (the button that triggers this has already
// advanced by the time the request settles).
function postQuestionRating(q, rating) {
  const questionId = q?._supabase_id;
  if (!questionId) return Promise.resolve({ ok: false, reason: 'no_question_id' });
  const token = getToken();
  if (!token) return Promise.resolve({ ok: false, reason: 'not_signed_in' });
  return fetch(`${SERVER_URL}/api/medworld-questions/${questionId}/rate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ rating }),
  })
    .then(r => r.json())
    .catch(() => ({ ok: false, reason: 'network' }));
}

// First Aid Journey: the same six ratings, stored against the journey (or
// boss) question's own UUID — see journey-question-ratings-migration.sql.
function postJourneyRating(q, rating, source) {
  const questionId = q?.id;
  if (!questionId) return Promise.resolve({ ok: false, reason: 'no_question_id' });
  const token = getToken();
  if (!token) return Promise.resolve({ ok: false, reason: 'not_signed_in' });
  return fetch(`${SERVER_URL}/api/journey-questions/${encodeURIComponent(questionId)}/rate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ rating, source }),
  })
    .then(r => r.json())
    .catch(() => ({ ok: false, reason: 'network' }));
}

const JOURNEY_RATING_ERROR_TEXT = {
  missing_table:   'Ratings are not saving yet — the journey_question_ratings table needs creating in the database.',
  not_signed_in:   'Sign in to save your ratings — this one was not stored.',
  no_question_id:  'This question has no id, so its rating cannot be stored.',
  network:         'Could not reach the server — that rating was not saved.',
};
const journeyRatingErrorText = reason =>
  JOURNEY_RATING_ERROR_TEXT[reason] || 'That rating was not saved.';

// Medworld only: put this question's explanation aside to read later,
// or take it back off the shelf. Deliberately NOT a rating — see
// medworld_saved_explanations in schema.sql — and deliberately not fire-and-
// forget either: unlike a rating, this button does not advance the question,
// so there is nothing to lose by waiting for the answer and everything to
// gain from telling the student it did not save.
function postSaveExplanation(q, saved) {
  const questionId = q?._supabase_id;
  if (!questionId) return Promise.resolve({ ok: false, reason: 'no_question_id' });
  const token = getToken();
  if (!token) return Promise.resolve({ ok: false, reason: 'not_signed_in' });
  return fetch(`${SERVER_URL}/api/medworld-questions/${questionId}/save-explanation`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: JSON.stringify({ saved }),
  })
    .then(r => r.json())
    .catch(() => ({ ok: false, reason: 'network' }));
}

const SAVE_EXPL_ERROR_TEXT = {
  missing_table:        'Not saved — the medworld_saved_explanations table is missing from the database.',
  missing_unique_index: 'Not saved — medworld_saved_explanations is missing its (user_id, question_id) unique index.',
  not_signed_in:        'Sign in to keep a question for later.',
  no_question_id:       'This question has no bank id, so it cannot be kept.',
  network:              'Could not reach the server — that one was not kept.',
};
const saveExplErrorText = reason =>
  SAVE_EXPL_ERROR_TEXT[reason] || 'That one was not kept, so it will not be on your shelf.';

// A rating that does not save is worse than one that fails loudly: the student
// keeps rating, the review piles stay empty, and nothing ever says why. Every
// reason here used to present as silence.
const RATING_ERROR_TEXT = {
  missing_table:        'Ratings are not saving — the medworld_question_ratings table is missing from the database.',
  missing_unique_index: 'Ratings are not saving — medworld_question_ratings is missing its (user_id, question_id) unique index.',
  missing_column:       'Ratings are not saving — a column is missing from medworld_question_ratings.',
  unknown_question:     'This question is not in the main bank, so its rating cannot be stored.',
  bad_rating_value:     'Ratings are not saving — the database is rejecting this rating value.',
  not_signed_in:        'Sign in to save your ratings — this one was not stored.',
  no_question_id:       'This question has no bank id, so its rating cannot be stored.',
  network:              'Could not reach the server — that rating was not saved.',
};
const ratingErrorText = reason =>
  RATING_ERROR_TEXT[reason] || 'That rating was not saved, so your review piles will be missing it.';

function getHi(subject) {
  try { return parseInt(localStorage.getItem(`usmle-hs-${subject}`) || '0', 10); } catch { return 0; }
}
function saveHi(subject, score) {
  try { localStorage.setItem(`usmle-hs-${subject}`, String(score)); } catch {}
}

/**
 * Dev-mode-only image slot, rendered under the stem and under the explanation
 * during play. Drop a file on it, or click it to arm and Ctrl+V — the paste
 * listener lives in SoloGame so a paste works from anywhere on the page, not
 * only while this element happens to hold focus.
 *
 * Purely presentational: the upload/save is SoloGame's uploadDevImage.
 */
// The bucket takes JPG/PNG/WEBP up to 5MB. A picture from a phone is often
// neither: iOS shares HEIC, and a full-resolution photo is several times the
// limit. Anything that isn't already a small JPG/PNG/WEBP is re-drawn through a
// canvas as a JPEG, scaled so its longest side is at most 2000px — which is far
// more than a question image ever needs, and gets a 12MP photo comfortably
// under the limit. If the browser cannot decode the file at all (an Android
// browser handed a HEIC), the original is returned and the upload reports the
// real reason rather than silently doing nothing.
const UPLOAD_MAX_BYTES = 5 * 1024 * 1024;
const UPLOAD_MAX_EDGE = 2000;
async function prepareImageForUpload(file) {
  const fine = ['image/jpeg', 'image/png', 'image/webp'].includes(file.type)
    && file.size <= UPLOAD_MAX_BYTES;
  if (fine) return file;
  try {
    const bitmap = typeof createImageBitmap === 'function'
      ? await createImageBitmap(file)
      : await new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = URL.createObjectURL(file);
      });
    const w = bitmap.width || bitmap.naturalWidth;
    const h = bitmap.height || bitmap.naturalHeight;
    if (!w || !h) throw new Error('no size');
    const scale = Math.min(1, UPLOAD_MAX_EDGE / Math.max(w, h));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(w * scale);
    canvas.height = Math.round(h * scale);
    canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close?.();
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.88));
    if (!blob) throw new Error('encode failed');
    const name = (file.name || 'photo').replace(/\.[^.]+$/, '') + '.jpg';
    return new File([blob], name, { type: 'image/jpeg' });
  } catch {
    return file; // let the normal checks below report what is wrong
  }
}

function DevImageSlot({ field, label, qid, armed, busy, message, currentUrl, onArm, onFile, reusable = [], onReuse, libraryName = 'chapter', onPickingChange, holding = false, onResume }) {
  const [over, setOver] = useState(false);
  const [picking, setPicking] = useState(false);
  const fileRef = useRef(null);
  // Phones have neither drag-and-drop nor Ctrl+V, so the hint has to say
  // something that is actually true on the device in hand.
  const coarse = typeof window !== 'undefined'
    && typeof window.matchMedia === 'function'
    && window.matchMedia('(pointer: coarse)').matches;
  // The game holds its timer while the picture list is open.
  useEffect(() => { onPickingChange?.(field, picking); }, [picking, field]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => onPickingChange?.(field, false), [field]); // eslint-disable-line react-hooks/exhaustive-deps
  const state = busy ? 'busy' : message?.kind === 'ok' ? 'ok' : message?.kind === 'err' ? 'err' : '';

  return (
    <div className="dev-imgslot-wrap">
    <div
      className={`dev-imgslot${armed ? ' is-armed' : ''}${over ? ' is-over' : ''}${state ? ` is-${state}` : ''}`}
      onClick={onArm}
      onDragOver={e => { e.preventDefault(); e.stopPropagation(); if (!busy) setOver(true); }}
      onDragLeave={e => { e.preventDefault(); e.stopPropagation(); setOver(false); }}
      onDrop={e => {
        e.preventDefault(); e.stopPropagation(); setOver(false);
        if (busy) return;
        const file = e.dataTransfer?.files?.[0];
        // qid pins the write to the question this slot belongs to.
        if (file) onFile(field, file, qid);
      }}
      title={`${label} image — drop a file, or click then Ctrl+V`}
    >
      <span className="dev-imgslot-icon" aria-hidden="true">
        {busy ? '⏳' : state === 'ok' ? '✓' : state === 'err' ? '⚠' : currentUrl ? '🖼' : '📷'}
      </span>
      <span className="dev-imgslot-text">
        {busy ? 'Uploading…' : message?.text || `${label} image`}
      </span>
      {/* Only one slot can receive a paste at a time, so say which. */}
      <span className="dev-imgslot-hint">
        {coarse ? 'tap Photo →' : armed ? 'Ctrl+V here' : 'click to arm'}
      </span>
      {holding && armed && (
        <button
          type="button"
          className="dev-imgslot-hold"
          onClick={e => { e.stopPropagation(); setPicking(false); onResume?.(); }}
          title="The game timer is paused while you add a picture. Click to resume it."
        >
          ⏸ Timer paused · Resume
        </button>
      )}
      {/* Pick a picture from the device. The only way in on a phone, where
          there is no drag-and-drop and no Ctrl+V: `accept="image/*"` with no
          `capture` opens the photo library (with the camera as an option). */}
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        hidden
        onChange={e => {
          const file = e.target.files?.[0];
          e.target.value = '';           // same photo twice in a row still fires
          if (file) onFile(field, file, qid);
        }}
      />
      <button
        type="button"
        className="dev-imgslot-pick"
        disabled={busy}
        onClick={e => { e.stopPropagation(); onArm?.(); fileRef.current?.click(); }}
        title="Choose a picture from this device"
      >
        📱 Photo
      </button>
      {/* Reuse an image already on another question in this set, instead of
          uploading the same file again. */}
      {reusable.length > 0 && (
        <button
          type="button"
          className="dev-imgslot-reuse"
          onClick={e => { e.stopPropagation(); setPicking(p => !p); }}
          title="Use an image already on another question in this level"
        >
          {picking ? '✕' : `♻ ${reusable.length}`}
        </button>
      )}
    </div>

    {picking && (
      <div className="dev-imgpick" onClick={e => e.stopPropagation()}>
        <div className="dev-imgpick-head">
          Click one to use it for this {label.toLowerCase()} — images already in this
          set, plus the {libraryName}&apos;s library
        </div>
        <div className="dev-imgpick-grid">
          {reusable.map(img => (
            <button
              key={img.url}
              type="button"
              className={`dev-imgpick-item${img.url === currentUrl ? ' is-current' : ''}`}
              onClick={() => { setPicking(false); onReuse(field, img.url, qid); }}
              title={img.url === currentUrl ? 'Already used here' : img.url}
            >
              <img src={img.url} alt="" loading="lazy" onError={e => { e.target.style.visibility = 'hidden'; }} />
              {/* How many questions in this set already point at this file —
                  the reuse count is the whole reason this picker exists. A
                  library image has no uses yet, so it says where it came from
                  instead of showing a meaningless "0×". */}
              <span className={`dev-imgpick-uses${img.source === 'library' ? ' is-library' : ''}`}>
                {img.source === 'library' ? '📚' : `${img.uses}×`}
              </span>
            </button>
          ))}
        </div>
      </div>
    )}
    </div>
  );
}

export default function SoloGame({ subject, username, difficulty, onBack, onTryAgain, onChangeSubject, onBackToTopics, topicId, questionsUrl, onComplete, levelLabel, isJourney, providedQuestions, shuffleOptions = true, medworldSkin = false, examTheme = null, uwaRemainingToday = 0, uwaCompletionLabel = null, uwaReview = false, onBankRating, studySubjectName = null, journeyMustRate = false, reportBank = null }) {
  // Questions that cannot be left until they are rated: the exam skin always,
  // and the First Aid Journey in free practice.
  const mustRate = medworldSkin || (isJourney && journeyMustRate);
  // Tell friends what this run is. Declared first so it runs whatever the
  // component returns below.
  const prettySubject = studySubjectName
    || (subject && subject !== 'all' ? String(subject).replace(/[_-]+/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) : null);
  useStudyActivity(
    medworldSkin ? (examTheme?.label || 'Question Bank')
      : isJourney ? 'First Aid Journey'
      : topicId ? 'Training Grounds'
      : 'Solo Practice',
    medworldSkin ? (levelLabel || prettySubject)
      : [prettySubject, levelLabel].filter(Boolean).join(' · ') || null,
    medworldSkin ? (examTheme?.id || 'question_bank') : isJourney ? 'journey' : topicId ? 'training' : 'solo',
  );
  const { settings } = useGameSettings();
  const { study: studyPref } = useTheme();   // Layer 1 chrome renders only when study mode is on
  // Journey ALWAYS renders the full study-layout chrome (burger menu, header
  // timer/hearts, footer with pause + calculator + arrows) regardless of the
  // study preference — but skinned VIBRANT via .jm-vibrant, not the light study
  // look. SoloGameJourney.css replicates the layout rules (which normally live
  // behind html[data-study="on"]) under .jm-vibrant and overrides the study
  // colours at higher specificity. Solo/training still respect the preference.
  // Medworld renders the same chrome for the same reason — the exam
  // layout IS the mockup's layout (item counter, timer, prev/pause/next footer,
  // Lab Values + Calculator), so it only needs re-skinning, not rebuilding.
  const study = (isJourney || medworldSkin) ? true : studyPref;
  // Per-mode skin gates: SoloGameJourney.css / SoloGameMedworld.css apply solely
  // under their class, so solo/training/BR keep their normal (dark or study) look.
  // The exam skin is shared by every question-bank mode; examTheme is what
  // makes a Saudi MLE block green instead of Medworld blue. Absent, it renders
  // exactly as it always did.
  // Journey's colour theme: the student's own pick, remembered between
  // sessions. It only ever restates background and accent tokens — see
  // journeyThemes.js and the theme blocks in SoloGameJourney.css.
  const [jmTheme, setJmTheme] = useState(loadJourneyTheme);
  const pickJourneyTheme = (id) => { saveJourneyTheme(id); setJmTheme(id); };

  // Mehlman Rapid Fire: its own arcade sounds and hit effects on top of the
  // exam skin (paint in RapidFire.css). Every other bank is untouched.
  const rfMode = medworldSkin && examTheme?.id === 'mehlman_rapid_fire';
  const rfModeRef = useRef(rfMode);
  rfModeRef.current = rfMode;
  // The last verdict, keyed so each answer replays its burst animation.
  const [rfFx, setRfFx] = useState(null);

  const screenClass = `screen solo-screen${isJourney ? ' jm-vibrant' : ''}${medworldSkin ? ' uw-exam' : ''}` +
    (medworldSkin && examTheme ? ` uw-theme-${examTheme.id}` : '') +
    (isJourney ? ` jm-theme-${jmTheme}` : '');

  // The study LAYOUT rules live behind html[data-study="on"], which follows the
  // user's preference. Journey duplicates them under .jm-vibrant; this mode
  // instead turns the attribute on for the length of the session and puts it
  // back afterwards, so there is one copy of the layout rather than three.
  useEffect(() => {
    if (!medworldSkin) return;
    const root = document.documentElement;
    const had = root.dataset.study;
    root.dataset.study = 'on';
    return () => {
      if (had) root.dataset.study = had;
      else delete root.dataset.study;
    };
  }, [medworldSkin]);

  // Hard mode and easy mode each use their own admin-configured timer / explanation
  // time / hide-explanations setting (falling back to legacy generic keys, then literals).
  // Medworld gets its own fixed, exam-paced timings instead — it always runs
  // with difficulty="easy", so it would otherwise share (and be skewed by) whatever
  // admins configure for easy mode across Solo/Training.
  const isHardMode = difficulty === 'hard';
  // First Aid Journey is the teaching mode: its stems are long and its
  // explanations are the point of the mode, so both phases get a fixed bonus on
  // top of whatever is configured for the difficulty. Bonuses rather than
  // overrides, so admin-configured timings still move them.
  const JOURNEY_QUESTION_BONUS_S    = 10;
  const JOURNEY_EXPLANATION_BONUS_S = 20;
  // Medworld gets 10s more on both phases than the exam skin's base.
  const UWA_BONUS_S = (medworldSkin && (!examTheme || examTheme.id === 'medworld')) ? 10 : 0;
  // A bank's own clocks, in order of who gets the last word:
  //   1. the admin's override for this bank (Games tab), if set
  //   2. the bank's own default in questionBankModes.js
  //   3. the exam skin's, which is what every bank had before any of this
  // An override of 0 or nonsense is not an override — it falls through rather
  // than handing someone a zero-second question.
  const bankOverride = (medworldSkin && examTheme?.id)
    ? (settings.questionBankTimers || {})[examTheme.id] || {}
    : {};
  const pickSeconds = (over, own) => {
    const o = Number(over);
    if (Number.isFinite(o) && o > 0) return o;
    const d = Number(own);
    return Number.isFinite(d) && d > 0 ? d : null;
  };
  const bankQuestionSeconds = medworldSkin
    ? pickSeconds(bankOverride.questionSeconds, examTheme?.questionSeconds)
    : null;
  const bankExplanationSeconds = medworldSkin
    ? pickSeconds(bankOverride.explanationSeconds, examTheme?.explanationSeconds)
    : null;
  const defaultTimer = (medworldSkin
    ? (bankQuestionSeconds ?? (70 + UWA_BONUS_S))
    : isHardMode
      ? (settings.hardModeTimer || 30)
      : (settings.easyModeTimer || settings.timerDefault || 20)
  ) + (isJourney ? JOURNEY_QUESTION_BONUS_S : 0);
  const defaultLives = isJourney ? 5 : (settings.battleRoyaleLives || 3);
  const maxLives = defaultLives;   // heart slots shown = max lives for this mode (5 in journey)
  const explanationTime = (medworldSkin
    ? (bankExplanationSeconds ?? (75 + UWA_BONUS_S))
    : isHardMode
      ? (settings.hardModeExplanationTime || 20)
      : (settings.easyModeExplanationTime || settings.explanationTime || 5)
  ) + (isJourney ? JOURNEY_EXPLANATION_BONUS_S : 0);
  const hideExplanations = isHardMode
    ? !!settings.hardModeHideExplanations
    : !!settings.easyModeHideExplanations;

  const [questions, setQuestions] = useState([]);
  const [qIdx, setQIdx] = useState(0);
  // Reset the view to the top on each new question (keyed on the index, so
  // answering/timer ticks don't retrigger it). Attach to the gameplay root.
  const screenRef = useScrollToTopOnChange(qIdx);
  const [lives, setLives] = useState(defaultLives);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState(defaultTimer);
  // Pause (Training Grounds + First Aid Journey only — never plain solo, and Battle
  // Royale uses GameRoom not SoloGame). Freezes the countdown + covers the question.
  const canPause = isJourney || !!topicId || !!questionsUrl || !!providedQuestions;
  const [isPaused, setIsPaused] = useState(false);
  const shareHold = usePauseHold();   // a friend's shared question is open over the game
  // "Report & skip" (MW Original): the question being reported, while the
  // dialog is open. Holds the question clock like a pause does.
  const [reportQ, setReportQ] = useState(null);   // { id, subject, snippet, skipping }
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [bonusPoints, setBonusPoints] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  // Exam skin only: items flagged for review. Session-scoped — surfaced on the
  // results screen rather than persisted, since there is no review pass yet.
  const [marked, setMarked] = useState(() => new Set());
  // Walking away mid-level used to cost you the level. The position is kept
  // so Home is a pause rather than a loss — see utils/runSave.js for what is
  // stored and why Medworld is left out of it.
  const runKey = useMemo(
    () => runKeyFor({ medworldSkin, questionsUrl, subject, topicId, difficulty }),
    [medworldSkin, questionsUrl, subject, topicId, difficulty],
  );
  const [resumed, setResumed] = useState(false);
  // Exam skin only: "End Block" asks for confirmation first — a stray tap used
  // to lose the rest of the block instantly, with no way back.
  const [showEndBlockConfirm, setShowEndBlockConfirm] = useState(false);
  // Ended by hand rather than by running out of questions — the summary says
  // so instead of claiming the block was completed.
  const [endedEarly, setEndedEarly] = useState(false);
  // Frozen at the end: the refs keep moving (study-time flushes), and a
  // summary that changes while being read is worse than no summary.
  const [runStats, setRunStats] = useState(null);
  // Exam skin only: has the CURRENT question been rated yet? Gates advancing —
  // see ratedRef below.
  const [rated, setRated] = useState(false);
  // Exam skin only: has the explanation's countdown run out on a question that
  // still hasn't been rated? At that point the question is closed — reading on
  // changes nothing — so the rating row becomes the only thing left to do.
  const [explanationExpired, setExplanationExpired] = useState(false);
  // Exam skin only: set when the server reports a rating did NOT save, so the
  // failure is visible during the run instead of only showing up later as
  // review piles that are inexplicably empty.
  const [ratingSaveError, setRatingSaveError] = useState('');
  // The shelf: whether THIS question's explanation is kept for later, and
  // what went wrong if the last attempt did not stick. Per question — reset
  // below whenever the question changes.
  // Which option's picture slot is expanded, by display index. The slot is
  // a full-width bar and four of them buried the options themselves, so it
  // collapses to a button on the right of the option and opens on demand.
  const [optImgOpen, setOptImgOpen] = useState(null);
  const [savedExpl, setSavedExpl] = useState(false);
  const [savedExplBusy, setSavedExplBusy] = useState(false);
  const [savedExplError, setSavedExplError] = useState('');
  // Exam skin only: is the explanation countdown currently held? explPausedLeft
  // is the remaining seconds frozen at the moment it was held — it cannot tick
  // down while held, so there is nothing to keep updating.
  const [explPaused, setExplPaused] = useState(false);
  // A figure opened for a proper look. Holds the url and which one it was, so
  // the viewer can say so.
  const [zoomImg, setZoomImg] = useState(null);   // { url, label } | null
  const [explPausedLeft, setExplPausedLeft] = useState(0);
  const [finalScore, setFinalScore] = useState(0);
  const [finalBestStreak, setFinalBestStreak] = useState(0);
  const [isNewHi, setIsNewHi] = useState(false);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState('');
  const [showCalculator, setShowCalculator] = useState(false);
  const [showLabValues, setShowLabValues] = useState(false);
  // Options struck out by hand while working through a question. Elimination
  // is how these are answered, and holding four maybes in your head is the
  // part that wastes time. Per question, and never sent anywhere — this is a
  // working surface, not an answer.
  const [crossed, setCrossed] = useState(() => new Set());
  const toggleCrossed = (label) => setCrossed(prev => {
    const next = new Set(prev);
    if (next.has(label)) next.delete(label); else next.add(label);
    return next;
  });
  const [noQuestionsFound, setNoQuestionsFound] = useState(false);
  const [noQuestionsMessage, setNoQuestionsMessage] = useState('');

  // Explanation highlighting. `highlights` holds the current question's stored
  // highlights (client shape: { start, end, color, scope, ... }) — official (global)
  // + the user's own (private). Stage 2 adds developer mode: an admin authoring
  // OFFICIAL highlights everyone sees.
  const [highlights, setHighlights] = useState([]);
  const explContainerRef = useRef(null);
  const stemContainerRef = useRef(null);
  // Highlight-visibility filter (display only): 'official' | 'own' | 'both'. Saved
  // per-user in localStorage; persists across sessions. Creating highlights is
  // unaffected by this — it only filters what is SHOWN.
  const [hlVisibility, setHlVisibility] = useState(() => {
    try {
      const v = localStorage.getItem('mr_hl_visibility');
      return v === 'official' || v === 'own' ? v : 'both';
    } catch { return 'both'; }
  });
  function setHighlightVisibility(v) {
    setHlVisibility(v);
    try { localStorage.setItem('mr_hl_visibility', v); } catch {}
  }
  // Question-stem hints visibility (display only, per-user). Default OFF.
  const [showHints, setShowHints] = useState(() => {
    try { return localStorage.getItem('mr_show_hints') === 'true'; } catch { return false; }
  });
  function setShowHintsPref(v) {
    setShowHints(v);
    try { localStorage.setItem('mr_show_hints', String(v)); } catch {}
  }
  // Background-music on/off (per-user pref, default ON). Controls whether the game
  // music plays; the pause state still overrides it (paused → music paused).
  const [musicOn, setMusicOn] = useState(() => {
    try { return localStorage.getItem('mr_music_on') !== 'false'; } catch { return true; }
  });
  function setMusicPref(v) {
    setMusicOn(v);
    try { localStorage.setItem('mr_music_on', String(v)); } catch {}
  }
  // When dev mode is active (admin entered via the panel), official-highlight
  // authoring defaults ON globally — no per-screen re-toggle needed. The per-screen
  // toggle still works (it just flips this for the current screen).
  const [devHlMode, setDevHlMode] = useState(() => {
    try {
      if (localStorage.getItem('mr_dev_mode_active') === '1') return true;
      return localStorage.getItem('mr_dev_highlight_mode') === 'true';
    } catch { return false; }
  });
  // Admin session = the admin password stored by /admin login (AdminApp sets
  // localStorage['usmle_admin_session']). It enables developer-mode (official)
  // highlighting. Kept in state so the in-game unlock takes effect immediately.
  const [adminSession, setAdminSession] = useState(() => {
    try { return localStorage.getItem('usmle_admin_session'); } catch { return null; }
  });
  // `?dev=1` in the URL surfaces an in-game unlock so an admin can enable developer
  // mode in ANY play tab without first visiting /admin in that browser.
  const devParam = (() => {
    try { return new URLSearchParams(window.location.search).has('dev'); } catch { return false; }
  })();
  function unlockDevMode() {
    let pw = '';
    try { pw = window.prompt('Enter admin password to enable Developer Mode (author OFFICIAL highlights):') || ''; } catch {}
    if (!pw) return;
    try { localStorage.setItem('usmle_admin_session', pw); } catch {}
    setAdminSession(pw);
    setDevHlMode(true);
    try { localStorage.setItem('mr_dev_highlight_mode', 'true'); } catch {}
  }

  // Moderator = a signed-in account the owner has granted the flag to. It buys
  // exactly two powers: authoring OFFICIAL highlights, and pulling a bad question
  // out of circulation mid-game. The server re-checks both — this only decides
  // whether the controls render.
  const [isModerator, setIsModerator] = useState(false);
  // Why the server says no, when it does. Only ever shown to someone who is
  // signed in and finds official authoring missing.
  const [modReason, setModReason] = useState(null);
  // Transient reason a highlight failed to save. Without this the optimistic
  // row is simply removed again and the highlight appears to flicker away.
  const [hlError, setHlError] = useState('');
  useEffect(() => {
    const token = getToken();
    if (!token) { setIsModerator(false); return; }
    let alive = true;
    fetch(`${SERVER_URL}/api/me/permissions`, { headers: { Authorization: `Bearer ${token}` } })
      .then(r => (r.ok ? r.json() : null))
      .then(d => {
        if (!alive) return;
        setIsModerator(!!d?.moderator);
        setModReason(d?.reason || null);
      })
      .catch(() => {});   // fail closed: no flag, no controls
    return () => { alive = false; };
  }, []);

  // Flagging a question as wanting an edit. Separate from retiring on
  // purpose: this one leaves the question in play.
  const [needsUpdateState, setNeedsUpdateState] = useState(null); // null | 'saving' | 'done'
  const [needsUpdateError, setNeedsUpdateError] = useState('');

  // Retiring a question mid-game.
  const [retireState, setRetireState] = useState(null);   // null | 'saving' | 'done'
  const [retireError, setRetireError] = useState('');
  // Journey levels and bosses are SEPARATE tables (journey_questions,
  // boss_questions) with their own UUID id space — a journey/boss question's
  // id never matches anything in `questions.question_id`, so retiring it
  // through the main-bank route always 404'd with "Question not found". This
  // is the one signal available client-side to tell them apart: questionsUrl
  // is the fetch URL JourneyMode hands SoloGame, and it names its own endpoint.
  // Everything else (plain subject Solo, Training Grounds by topic, Medworld
  // Adventure's providedQuestions) reads from the main `questions` table.
  const retireEndpoint = questionsUrl?.includes('boss-questions')
    ? 'boss-questions'
    : questionsUrl?.includes('journey-questions')
      ? 'journey-questions'
      : 'questions';

  // One click, no dialog. There was a window.prompt for an optional reason here,
  // and it made the button look broken: Chrome returns null from prompt() when
  // it suppresses dialogs (after one has been dismissed, and in embedded
  // contexts), which this read as "cancelled" and silently did nothing.
  // Retiring is reversible from the admin Permissions tab, so a confirm step
  // buys nothing either.
  function retireQuestion(questionId) {
    if (!questionId || retireState === 'saving') return;
    setRetireState('saving');
    // Send BOTH credentials when we have them. moderatorFrom tries the password
    // first and falls through to the JWT, so this survives a stale or wrong
    // usmle_admin_session in localStorage — which previously sent only the bad
    // password and 403'd a user who was a perfectly good moderator.
    const token = getToken();
    const headers = { 'Content-Type': 'application/json' };
    if (adminSession) headers['x-admin-password'] = adminSession;
    if (token)        headers['Authorization'] = `Bearer ${token}`;
    fetch(`${SERVER_URL}/api/${retireEndpoint}/${encodeURIComponent(questionId)}/retire`, {
      method: 'POST', headers, body: JSON.stringify({}),
    })
      .then(async (r) => {
        if (r.ok) return r.json();
        // Say WHY it failed, on screen. A generic "try again" on a permission
        // or lookup error just sends the moderator round the same loop.
        let detail = `HTTP ${r.status}`;
        try { const e = await r.json(); detail = e.error || detail; } catch {}
        throw new Error(detail);
      })
      .then(() => setRetireState('done'))
      .catch(err => {
        console.error('[retire] failed:', err.message);
        setRetireError(err.message);
        setRetireState(null);
      });
  }
  function flagNeedsUpdate(questionId) {
    if (!questionId || needsUpdateState === 'saving') return;
    setNeedsUpdateState('saving');
    setNeedsUpdateError('');
    const token = getToken();
    const headers = { 'Content-Type': 'application/json' };
    if (adminSession) headers['x-admin-password'] = adminSession;
    if (token)        headers['Authorization'] = `Bearer ${token}`;
    fetch(`${SERVER_URL}/api/${retireEndpoint}/${encodeURIComponent(questionId)}/needs-update`, {
      method: 'POST', headers, body: JSON.stringify({}),
    })
      .then(async (r) => {
        if (r.ok) return r.json();
        let detail = `HTTP ${r.status}`;
        try { const e = await r.json(); detail = e.error || detail; } catch {}
        throw new Error(detail);
      })
      .then(() => setNeedsUpdateState('done'))
      .catch(err => {
        console.error('[needs-update] failed:', err.message);
        setNeedsUpdateError(err.message);
        setNeedsUpdateState(null);
      });
  }

  // Reset the banner when the question changes.
  useEffect(() => { setRetireState(null); setRetireError(''); }, [qIdx]);
  useEffect(() => { setNeedsUpdateState(null); setNeedsUpdateError(''); }, [qIdx]);

  // Layer 1/2 (study mode only): explanation pane layout, time-spent, burger menu
  const [explLayout, setExplLayout] = useState(() => localStorage.getItem('mr_solo_expl_layout') || 'right');
  // Where the answer options sit: under the stem (how it has always been) or
  // beside it. Defaults to 'below' so nobody's screen rearranges itself —
  // this is an option, not a redesign.
  const [optLayout, setOptLayout] = useState(() => localStorage.getItem('mr_solo_opt_layout') || 'below');
  // The summarised question: 'off', 'replace' (instead of the stem) or
  // 'beside' (a third pane, for a wide monitor). Off by default — a summary of
  // a question nobody has bolded is an empty box.
  const [summaryLayout, setSummaryLayout] = useState(
    () => localStorage.getItem('mr_solo_summary') || 'off');
  // Escape hatch for 'replace': the full stem, this question only. Without it,
  // a summary that turns out to be missing the one detail you needed is a
  // dead end.
  const [showFullStem, setShowFullStem] = useState(false);
  const [timeSpent, setTimeSpent] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  function setLayout(value) {
    setExplLayout(value);
    localStorage.setItem('mr_solo_expl_layout', value);
    setMenuOpen(false);
  }
  function setOptionLayout(value) {
    setOptLayout(value);
    localStorage.setItem('mr_solo_opt_layout', value);
    setMenuOpen(false);
  }
  function setSummaryMode(value) {
    setSummaryLayout(value);
    localStorage.setItem('mr_solo_summary', value);
    setShowFullStem(false);
    setMenuOpen(false);
  }
  // Close the burger dropdown on outside click (no-op unless menu is open → study only)
  useEffect(() => {
    if (!menuOpen) return;
    function onDocClick(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    }
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [menuOpen]);

  const timerRef      = useRef(null);
  const timeLeftRef   = useRef(defaultTimer);
  const revealedRef   = useRef(false);
  const pausedRef     = useRef(false);
  const livesRef      = useRef(defaultLives);
  const scoreRef      = useRef(0);
  const streakRef     = useRef(0);
  const bestStreakRef = useRef(0);
  const qIdxRef       = useRef(0);
  const questionsRef  = useRef([]);
  const skipTimerRef  = useRef(null);
  // Set while a picture is holding the explanation countdown open. Lives up
  // here with the other advance refs because the per-question cleanup below
  // clears it, and that effect runs before the hold effect is declared.
  const imgHeldExplRef = useRef(false);
  const skipActionRef = useRef(null);
  // Holds the shuffled clone of the current question. Computed once per appearance
  // (keyed by qIdx + base identity) during render; processAnswer reads the SAME
  // object so the answer-check and the displayed correct answer never disagree.
  const shuffledQRef       = useRef({ qIdx: -1, base: null, q: null });
  const correctCountRef    = useRef(0);
  const completionFiredRef = useRef(false);
  const onCompleteRef      = useRef(onComplete);
  const runKeyRef          = useRef(null);  // kept current below, for the end of the run
  const activeSecondsRef   = useRef(0);     // sum of per-question active time (s): answering + explanation
  const revealedAtRef      = useRef(0);     // Date.now() when the explanation was shown, for the line below
  const answeredCountRef   = useRef(0);     // questions answered or timed out this run
  // Ledger of what has ALREADY been posted to /api/study-time this run. Study
  // time is now banked per question rather than once at game-over, so these
  // track the high-water mark and every post sends only the delta above it.
  const sentSecondsRef     = useRef(0);
  const sentQuestionsRef   = useRef(0);
  const runLoggedRef       = useRef(false); // activity_sessions row written for this run
  // This run's own id. Sent with every progress post so the server updates one
  // timeline row rather than adding one per post, and so the placeholder can be
  // removed when the mode's own completion endpoint writes the real row.
  const runIdRef = useRef(null);
  if (!runIdRef.current) {
    runIdRef.current = (typeof crypto !== 'undefined' && crypto.randomUUID)
      ? crypto.randomUUID()
      : `run-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  }
  // Exam skin only. ratedRef mirrors `rated` state but is readable synchronously
  // from doAdvance's closure (avoids a stale-closure read of the state value).
  // doAdvanceRef holds the CURRENT question's doAdvance closure independently of
  // skipActionRef/skipTimerRef, which doAdvance nulls out at its own first line —
  // rate() needs a handle that survives that so it can trigger the same advance
  // logic (explanation-time accounting, game-over check, etc.) after the auto
  // timer has already fired and paused on an unrated question.
  const ratedRef      = useRef(false);
  const doAdvanceRef  = useRef(null);
  const rateRowRef    = useRef(null);   // scrolled to when the explanation timer expires unrated
  // Exam skin only: the explanation countdown is a one-shot timeout, not a
  // ticking interval, so "pausing" it means disarming and re-arming rather than
  // freezing a tick. explDeadlineRef is when it will fire while running;
  // explRemainingRef is what was left at the moment it was held.
  // explPausedMsRef accumulates held time so it can be taken back off the
  // study-time total — a held explanation is not time spent reading.
  const explDeadlineRef   = useRef(0);
  const explRemainingRef  = useRef(0);
  const explPausedMsRef   = useRef(0);
  const explPauseStartRef = useRef(0);

  revealedRef.current = revealed;
  pausedRef.current = isPaused; // extended with the picture hold below, once that state exists
  livesRef.current = lives;
  scoreRef.current = score;
  streakRef.current = streak;
  bestStreakRef.current = bestStreak;
  qIdxRef.current = qIdx;
  questionsRef.current = questions;
  onCompleteRef.current = onComplete;
  runKeyRef.current = runKey;

  // Bank whatever active study seconds have accrued since the last post. Called
  // after EVERY question completes, plus on early exit / unmount / pagehide —
  // so a run that's abandoned, backgrounded or killed keeps every question it
  // actually finished instead of losing the lot at game-over.
  //
  // Sends the DELTA, not the running total: add_study_time is additive, so
  // re-sending the total would credit the same seconds again on each call. The
  // ledger advances by the rounded amount actually sent, so the sub-second
  // remainder carries into the next flush rather than being dropped.
  //
  // Guests (no token) never post, same check as App's handleTrainingComplete.
  // Fire-and-forget: errors are swallowed and the UI never waits on it. Kept in
  // a ref (like onCompleteRef) so processAnswer's useCallback sees the latest.
  const postStudyTime = (useKeepalive = false) => {
    const seconds = Math.round(activeSecondsRef.current - sentSecondsRef.current);
    if (seconds <= 0) return;
    const token = getToken();
    if (!token) return; // guests don't record study time
    // Only feeds the server's per-question ceiling (185s each) — it is not
    // stored. Floored at 1 because a flush can land mid-question, carrying
    // that question's leftover explanation time with no NEW question answered;
    // a 0 there would cap the whole post away.
    const questions = Math.max(1, answeredCountRef.current - sentQuestionsRef.current);
    sentSecondsRef.current += seconds;
    sentQuestionsRef.current = answeredCountRef.current;
    fetch(`${SERVER_URL}/api/study-time`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        seconds,
        questions,
        date: new Date().toLocaleDateString('en-CA'), // local YYYY-MM-DD
      }),
      ...(useKeepalive ? { keepalive: true } : {}),
    }).catch(() => {});
  };
  const postStudyTimeRef = useRef(postStudyTime);
  postStudyTimeRef.current = postStudyTime;

  // Best-effort flush so an abandoned run still credits its time. Two triggers,
  // both funnelled through postStudyTime so studyTimeSentRef keeps it to one send:
  //  - unmount cleanup: soft exits (Journey Home sets phase state, React unmounts
  //    normally) — this was already correct and is unchanged.
  //  - 'pagehide': HARD exits (solo/training Home runs window.location.href,
  //    which never unmounts React, so cleanup alone silently lost the time).
  // sendBeacon would be the more reliable unload transport, but it cannot set
  // an Authorization header and /api/study-time authenticates via Bearer — so
  // per the endpoint's existing contract we keep fetch(keepalive) instead.
  // Saving only at the end loses everything when a session is KILLED rather
  // than closed: swiped away on a phone, force-closed, a crash, a flat battery.
  // None of those fire pagehide or unmount. So the run also saves itself every
  // 45 seconds, and whenever it is backgrounded — at worst 45 seconds of a run
  // is lost instead of the whole thing.
  useEffect(() => {
    const save = (keepalive) => {
      postStudyTimeRef.current(keepalive);
      if (completionFiredRef.current || answeredCountRef.current === 0) return;
      const total = answeredCountRef.current;
      const c     = correctCountRef.current;
      logRunSessionRef.current(total ? Math.round((c / total) * 100) : 0);
    };
    const id = setInterval(() => save(false), 45000);
    // 'hidden' is the last moment a phone reliably gives a web page before the
    // browser may be killed in the background without any further event.
    const onHide = () => { if (document.hidden) save(true); };
    document.addEventListener('visibilitychange', onHide);
    return () => {
      clearInterval(id);
      document.removeEventListener('visibilitychange', onHide);
    };
  }, []);

  useEffect(() => {
    const finish = () => {
      postStudyTimeRef.current(true);
      // Teardown deliberately does NOT go through endRunEarly: that can fire
      // onComplete, which sets state on the parent (and for Medworld navigates) —
      // unsafe from an unmount cleanup. The timeline row is the part that would
      // otherwise be lost, and logRunSession is a plain fire-and-forget POST.
      // Its own runLoggedRef keeps pagehide-then-unmount to a single row.
      if (completionFiredRef.current || answeredCountRef.current === 0) return;
      const total = answeredCountRef.current;
      const c     = correctCountRef.current;
      logRunSessionRef.current(total ? Math.round((c / total) * 100) : 0);
    };
    const onPageHide = () => finish();
    window.addEventListener('pagehide', onPageHide);
    return () => {
      window.removeEventListener('pagehide', onPageHide);
      finish();
    };
  }, []);

  // Which activity_sessions.game_mode this run belongs to. Derived rather than
  // passed: every distinguishing prop is already here, and the two call sites
  // (App.jsx, MedworldAdventure.jsx) would otherwise both need a new prop that
  // could drift out of step with the skin flags they already send.
  // examTheme carries the bank's own activity mode, so a Saudi MLE block is not
  // logged (and shown on Daily Activity) as Medworld. Falls back to the
  // original value, which is also what Medworld itself still uses.
  const activityMode = medworldSkin ? (examTheme?.activityMode || 'question_bank_practice')
    : isJourney ? 'journey'
    : topicId ? 'training_grounds'
    : 'solo';

  // Write ONE activity_sessions row for this run, so it appears on the Daily
  // Activity timeline. Deliberately hits the side-effect-free /api/study-session
  // rather than the per-mode completion endpoints: those also award progress
  // (Journey unlocks/mastery, the Training Grounds >=85% folder tick), and an
  // abandoned run must never bank those. keepalive because the Home button
  // navigates with window.location.href, which would otherwise cancel this.
  const logRunSession = (pct) => {
    const seconds = Math.round(activeSecondsRef.current);
    if (seconds <= 0) return;
    const token = getToken();
    if (!token) return; // guests don't record activity
    runLoggedRef.current = true;
    fetch(`${SERVER_URL}/api/study-session`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        game_mode: activityMode,
        subject,
        pct,
        seconds,
        // Answered, not served: a block of forty left after six is six
        // questions of work, and that is what the day should show.
        questions: answeredCountRef.current,
        level_label: levelLabel || null,
        // Repeat posts for the same run replace each other rather than piling
        // up, which is what makes saving mid-run safe.
        run_id: runIdRef.current,
      }),
      keepalive: true,
    }).catch(() => {});
  };

  // The placeholder row this run has been keeping up to date. Dropped when the
  // run ends properly, because the mode's completion endpoint then writes the
  // real row and two entries for one run would be wrong.
  const dropRunSession = () => {
    if (!runLoggedRef.current) return;
    const token = getToken();
    if (!token) return;
    runLoggedRef.current = false;
    fetch(`${SERVER_URL}/api/study-session/run/${encodeURIComponent(runIdRef.current)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
      keepalive: true,
    }).catch(() => {});
  };
  const dropRunSessionRef = useRef(dropRunSession);
  dropRunSessionRef.current = dropRunSession;
  const logRunSessionRef = useRef(logRunSession);
  logRunSessionRef.current = logRunSession;

  // Every early exit (Home, End Block) funnels through here so leaving mid-run
  // records exactly what was actually done: the outstanding study seconds, and
  // one timeline entry scored against what was ANSWERED so far rather than the
  // full block size. completionFiredRef is the same guard natural game-over
  // uses, so finishing normally and then leaving cannot double-post.
  function endRunEarly() {
    postStudyTimeRef.current(true);
    if (completionFiredRef.current || answeredCountRef.current === 0) return;
    completionFiredRef.current = true;
    const total = answeredCountRef.current;
    const c     = correctCountRef.current;
    const pct   = total ? Math.round((c / total) * 100) : 0;
    // Medworld's own completion handler writes its activity row AND the
    // daily-block bookkeeping the mode depends on, so it stays the owner of
    // that path. Journey/Training deliberately do NOT go through onComplete
    // here — theirs carries progress the player hasn't earned.
    if (medworldSkin && onCompleteRef.current) {
      dropRunSessionRef.current();
      onCompleteRef.current({ correct: c, total, pct, activeSeconds: activeSecondsRef.current });
      return;
    }
    logRunSessionRef.current(pct);
  }
  const endRunEarlyRef = useRef(endRunEarly);
  endRunEarlyRef.current = endRunEarly;

  function confirmEndBlock() {
    setShowEndBlockConfirm(false);
    endRunEarly();
    // Nothing answered means nothing to show, so that case leaves as before.
    if (answeredCountRef.current === 0) { onBack(); return; }
    setRunStats({
      answered: answeredCountRef.current,
      correct: correctCountRef.current,
      seconds: Math.round(activeSecondsRef.current),
      marked: marked.size,
    });
    setFinalScore(scoreRef.current);
    setFinalBestStreak(bestStreakRef.current);
    setEndedEarly(true);
    setGameOver(true);
    audio.stopGameMusic();
  }

  // In-game Home. Solo/Training exit via window.location.href, which never
  // unmounts React — so without this the run's tail was only ever caught by the
  // 'pagehide' study-time flush, and never produced a timeline entry at all.
  function handleHome() {
    endRunEarly();
    onBack();
  }

  // ── Dev-mode inline image authoring ───────────────────────────────────────
  // Drop or paste an image straight onto the question you are playing. Writes
  // to whichever table this game is reading from — retireEndpoint already
  // works that out (main bank / journey level / boss), and all three admin PUT
  // routes take image_url and explanation_image_url.
  //
  // Auth is the admin password already held for official-highlight authoring:
  // same credential, same trust level, no second login on the play page.
  // The armed target carries the QUESTION it was armed for, not just the field.
  // Explanations auto-advance: without this, starting a paste on an explanation
  // and having the timer roll over mid-upload would write the image onto the
  // NEXT question's stem — silently, and to the wrong row in the database.
  const [devImgArmed, setDevImgArmed] = useState({ field: 'image_url', qid: null });
  // The chapter's image library (Journey only): pictures dropped in from the
  // admin panel that belong to no level or question yet.
  const [chapterImages, setChapterImages] = useState([]);
  const [devImgBusy,  setDevImgBusy]  = useState(null);        // field currently uploading
  // Adding a picture mid-game holds the game clock. Held while: a picture slot
  // has been clicked (the admin is off finding/copying an image), a slot's
  // picture list is open, or an upload/save is in flight. Released when the
  // picture is saved or fails, the question changes, or Resume is clicked.
  const [imgArmHold,  setImgArmHold]  = useState(false);
  const [imgPicking,  setImgPicking]  = useState({});           // { [field]: true } while a list is open
  const onImgPickingChange = useCallback((field, open) => {
    setImgPicking(prev => (!!prev[field] === open ? prev : { ...prev, [field]: open }));
  }, []);
  // ── Look back at the previous question (First Aid Journey) ────────────────
  // Ten seconds with the question just answered, then straight back. The clock
  // is held meanwhile — the point is to re-read something, not to be punished
  // for it — and the countdown is what stops it becoming a way to sit on a
  // question indefinitely.
  const PEEK_SECONDS = 10;
  const [peekIdx, setPeekIdx] = useState(null);   // which question is being looked at
  const [peekLeft, setPeekLeft] = useState(0);    // seconds remaining
  // What was answered where, so a look back shows the choice as well as the
  // question. Only what the look-back needs: { [qIdx]: { label, correct } }.
  const [answerLog, setAnswerLog] = useState({});
  useEffect(() => {
    if (peekIdx === null) return undefined;
    setPeekLeft(PEEK_SECONDS);
    const id = setInterval(() => {
      setPeekLeft(s => {
        if (s <= 1) { setPeekIdx(null); return 0; }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [peekIdx]);
  // Never left open across a question change.
  useEffect(() => { setPeekIdx(null); }, [qIdx]);

  const devImgHolding = imgArmHold || !!devImgBusy || Object.values(imgPicking).some(Boolean)
    || peekIdx !== null;
  // The question countdown's interval skips ticks while this is true, so a
  // picture hold freezes it exactly like the pause button (without the cover).
  pausedRef.current = isPaused || devImgHolding || !!reportQ || shareHold;
  const [devImgMsg,   setDevImgMsg]   = useState(null);        // { field, kind: 'ok'|'err', text }
  // Every picture this explanation carries, in reading order: [{ url, pos }].
  // `pos` is where one sits in the explanation — 0 (the default) above the
  // first paragraph, 1 after it, and so on — so two pictures can illustrate
  // two different paragraphs. Dragged into place by an author with
  // permissions; everyone else just sees them where they were left.
  const [explImages, setExplImages] = useState([]);
  // Which picture is mid-drag (an index), or null. An index rather than a flag
  // because the drop zones have to move THAT picture, not "the" picture.
  const [dragImgIdx, setDragImgIdx] = useState(null);
  // The stem picture's url, if it failed to load. A player never sees a broken
  // picture — it is hidden, as it always was. Someone who can edit images is
  // told instead, because a picture that will not load is the one most worth
  // removing, and hiding it would hide the button that removes it. Held as the
  // url rather than a flag so moving to another question clears it by itself.
  const [stemImgFailed, setStemImgFailed] = useState(null);
  // Every figure on this question's stem, in order. Figure #1 is mirrored to
  // image_url server-side, so a one-figure question behaves exactly as before.
  const [stemImages, setStemImages] = useState([]);
  // A sound the question is about — a murmur, a breath sound. One per
  // question: a stem wanting two different sounds is two questions.
  const [stemAudio, setStemAudio] = useState(null);
  const [audioBusy, setAudioBusy] = useState(false);
  const [audioMsg, setAudioMsg] = useState(null);   // { kind, text }
  const audioInputRef = useRef(null);
  const stemImagesRef = useRef(stemImages);
  stemImagesRef.current = stemImages;
  const explImagesRef = useRef(explImages);
  explImagesRef.current = explImages;


  // Show the new image immediately. Matched BY ID rather than by index, since
  // the game may have advanced while the upload was in flight. The patched
  // object goes into both the questions array and the shuffle memo so their
  // identities still match — otherwise the next render sees a new base and
  // reshuffles the options underneath the player mid-question.
  // Which table this run's questions live in, for the image endpoints.
  const imageTable = retireEndpoint.replace('-', '_');

  // Journey hands SoloGame its questions URL with the level id in the query, so
  // that string is where the current level — and therefore the chapter whose
  // image library to offer — is recoverable from.
  const journeyLevelId = useMemo(() => {
    if (!questionsUrl) return null;
    try { return new URL(questionsUrl, window.location.origin).searchParams.get('level_id'); }
    catch { return null; }
  }, [questionsUrl]);

  // Credentials for the image endpoints. The owner password when this browser
  // has it, otherwise the signed-in user's token — the server accepts either,
  // so a moderator with admin permissions is never asked to type the password
  // again just to attach a picture. Returns null when we have neither, which
  // is the only case that should refuse.
  const imageAuthHeaders = useCallback(() => {
    if (adminSession) return { 'x-admin-password': adminSession };
    const token = getToken();
    if (token && isModerator) return { Authorization: `Bearer ${token}` };
    return null;
  }, [adminSession, isModerator]);

  // Several fields in ONE call, because setQuestions does not update
  // questionsRef synchronously: two calls in the same tick would both start
  // from the same stale row and the first patch would be lost.
  const applyDevFields = useCallback((fields, qid) => {
    const arr = questionsRef.current;
    const idx = arr.findIndex(x => x.id === qid);
    if (idx === -1) return;
    // ONE patched object shared by the array and the memo — two separate copies
    // would differ by identity and trip the memo's reshuffle check.
    const patched = { ...arr[idx], ...fields };
    setQuestions(qs => qs.map((x, i) => (i === idx ? patched : x)));
    const memo = shuffledQRef.current;
    if (memo.q && memo.base?.id === qid) {
      shuffledQRef.current = { ...memo, base: patched, q: { ...memo.q, ...fields } };
    }
  }, []);

  const applyDevImage = useCallback(
    (field, url, qid) => applyDevFields({ [field]: url }, qid),
    [applyDevFields]);

  const applyStemImages = useCallback((list, qid) => {
    applyDevFields({ stem_images: list, image_url: list[0] ?? null }, qid);
  }, [applyDevFields]);

  // The picture list, with picture #1 mirrored into the legacy single field so
  // anything still reading that one url agrees with the list.
  const applyExplImages = useCallback((list, qid) => {
    applyDevFields({
      explanation_images: list,
      explanation_image_url: list[0]?.url ?? null,
      explanation_image_pos: list[0]?.pos ?? null,
    }, qid);
  }, [applyDevFields]);

  // ── Cutting text out of a question, mid-game ──────────────────────────
  // The selection arrives in VISIBLE offsets, the same ones highlights use.
  // cutVisibleRange maps them back through the stored string's markup, so a
  // word taken out of a **bold** phrase leaves the phrase bold and a span
  // emptied completely takes its tags with it. It returns null rather than
  // guess if the offsets do not fit the text — a stale selection writes
  // nothing at all.
  //
  // Highlights are NOT rewritten here. Their own stored offsets would all
  // shift, and silently moving another author's highlights to approximately
  // the right place is worse than leaving them to be re-made; the resolver
  // already drops a highlight whose context no longer matches.
  const [textCutMsg, setTextCutMsg] = useState(null);   // { kind, text }
  /**
   * Take bold / italic / underline off part of the question's own text.
   *
   * The toolbar's ✕ used to remove saved highlight rows and nothing else, so
   * a question that arrived with "**most likely**" written into it could not
   * be unbolded at all — there was no row to remove, and so no button.
   *
   * This is the other half: it rewrites the stored string, with the same
   * three-way mapping cutQuestionText uses, for the same reason. Finding no
   * markup is not a failure — the selection was formatted by a highlight row
   * the toolbar has already removed, and there is simply nothing to save.
   */
  const unformatQuestionText = useCallback(async (region, start, end, visible) => {
    const target = questionsRef.current[qIdxRef.current];
    const headers = imageAuthHeaders();
    if (!target?.id || !headers) return;
    const field = region === 'question' ? 'question' : 'explanation';
    const raw = String(target[field] ?? '');

    let next = null;
    if (visible === raw) {
      next = null;                       // no markup in it at all
    } else if (visible === toVisibleText(raw)) {
      next = unwrapVisibleRange(raw, start, end);
    } else {
      next = unwrapByQuote(raw, visible.slice(start, end));
    }
    if (next === null || next === raw) return;   // nothing of ours to take off

    const before = raw;
    applyDevFields({ [field]: next }, target.id);
    try {
      const res = await fetch(
        `${SERVER_URL}/api/question-text/${encodeURIComponent(target.id)}?table=${imageTable}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', ...headers },
        body: JSON.stringify({ field, text: next }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || `Save failed (${res.status})`);
      undoStackRef.current.push({
        kind: 'text', field, before, label: 'Formatting put back',
      });
      setTextCutMsg({ kind: 'ok', text: 'Formatting removed' });
      setTimeout(() => setTextCutMsg(null), 1800);
    } catch (err) {
      applyDevFields({ [field]: before }, target.id);
      setTextCutMsg({ kind: 'err', text: err.message || 'Could not save' });
      setTimeout(() => setTextCutMsg(null), 4200);
    }
  }, [applyDevFields, imageAuthHeaders, imageTable]);

  const cutQuestionText = useCallback(async (region, start, end, visible) => {
    const target = questionsRef.current[qIdxRef.current];
    const headers = imageAuthHeaders();
    if (!target?.id || !headers) return;
    const field = region === 'question' ? 'question' : 'explanation';
    const raw = String(target[field] ?? '');

    // How this region's renderer relates to the stored string, worked out
    // from what is actually on screen rather than assumed. Reading it the
    // wrong way round moves the cut by the width of whatever the renderer
    // added or removed before it, which is how a sentence gets taken out
    // four characters off.
    //
    // Three forms, tried in order of how exactly they can be mapped:
    //
    //   the stored string itself     a stem of plain prose on one line, where
    //                                what is stored is what is shown
    //   the markup-parsed form       an explanation, where "**bold**" is four
    //                                characters the student never sees
    //   neither                      a stem with more than one line, a lab
    //                                box or a table in it. Its renderer joins
    //                                lines with <br>, trims lab rows apart and
    //                                drops table separators, and rebuilds its
    //                                text as it goes without keeping the
    //                                positions it came from — so there is no
    //                                offset arithmetic left to do. The words
    //                                themselves are looked for instead.
    //
    // The last of those is why this used to refuse: nearly every real stem
    // runs to more than one line, and a multi-line stem is in none of the two
    // forms that were being checked.
    let next = null;
    if (visible === raw) {
      next = raw.slice(0, start) + raw.slice(end);
    } else if (visible === toVisibleText(raw)) {
      next = cutVisibleRange(raw, start, end);
    } else {
      next = cutByQuote(
        raw,
        visible.slice(start, end),
        visible.slice(Math.max(0, start - 60), start),
        visible.slice(end, end + 60),
      );
    }
    if (next === null) {
      setTextCutMsg({
        kind: 'err',
        text: 'Could not find that exactly once in the question — select a little more and try again.',
      });
      setTimeout(() => setTextCutMsg(null), 4200);
      return;
    }
    if (field === 'question' && next.trim() === '') {
      setTextCutMsg({ kind: 'err', text: 'A question cannot be left with no text.' });
      setTimeout(() => setTextCutMsg(null), 3200);
      return;
    }
    // On screen first, saved after: a failed write puts it back, which is
    // visible, rather than leaving the player reading text the bank no longer
    // has.
    const before = raw;
    applyDevFields({ [field]: next }, target.id);
    try {
      const res = await fetch(
        `${SERVER_URL}/api/question-text/${encodeURIComponent(target.id)}?table=${imageTable}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', ...headers },
        body: JSON.stringify({ field, text: next }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || `Save failed (${res.status})`);
      undoStackRef.current.push({
        kind: 'text', field, before, label: 'Text put back',
      });
      setTextCutMsg({ kind: 'ok', text: 'Removed' });
      setTimeout(() => setTextCutMsg(null), 1800);
    } catch (err) {
      applyDevFields({ [field]: before }, target.id);
      setTextCutMsg({ kind: 'err', text: err.message || 'Could not save' });
      setTimeout(() => setTextCutMsg(null), 3600);
    }
  }, [imageAuthHeaders, imageTable, applyDevFields]);

  const devImgFail = useCallback((field, text) => {
    setDevImgBusy(null);
    setImgArmHold(false);
    setDevImgMsg({ field, kind: 'err', text });
    setTimeout(() => setDevImgMsg(null), 3200);
  }, []);

  // Point a question's image field at a URL. Shared by "upload a new file" and
  // "reuse one already on another question in this set" — reuse is just this
  // step without the upload, which is the whole point: one stored image, many
  // questions, no duplicate uploads.
  // Writes the whole list in one go — how a move, a removal, an added picture
  // and a reorder all save. Shown first and written after: a failed write only
  // means the list is back as it was on the next load, which is visible and
  // harmless.
  const saveExplImages = useCallback(async (list, qid) => {
    const target = qid
      ? questionsRef.current.find(x => x.id === qid)
      : questionsRef.current[qIdxRef.current];
    if (!target?.id) return;
    const headers = imageAuthHeaders();
    if (!headers) return;
    setExplImages(list);
    applyExplImages(list, target.id);
    try {
      const res = await fetch(`${SERVER_URL}/api/question-image/${encodeURIComponent(target.id)}?table=${imageTable}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', ...headers },
        body: JSON.stringify({ explanation_images: list }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || `Save failed (${res.status})`);
      // The server kept only picture #1 because the column it needs is not
      // there. With one picture nothing is lost; with more, the rest are
      // about to vanish from the screen when the poll reads the row back —
      // which is exactly the "I moved it and it disappeared" report. Said
      // plainly, with the migration to run.
      if (data.list_saved === false && list.length > 1) {
        setTextCutMsg({
          kind: 'err',
          text: 'Only the first picture could be saved — the explanation_images column is missing in Supabase.',
        });
        setTimeout(() => setTextCutMsg(null), 6000);
      }
    } catch (err) {
      setTextCutMsg({ kind: 'err', text: err.message || 'Could not save the pictures' });
      setTimeout(() => setTextCutMsg(null), 5000);
    }
  }, [imageAuthHeaders, imageTable, applyExplImages]);

  const saveStemImages = useCallback(async (list, qid) => {
    const headers = imageAuthHeaders();
    if (!qid || !headers) return { ok: false };
    setStemImages(list);
    applyStemImages(list, qid);
    try {
      const res = await fetch(
        `${SERVER_URL}/api/question-image/${encodeURIComponent(qid)}?table=${imageTable}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', ...headers },
        body: JSON.stringify({ stem_images: list }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || `Save failed (${res.status})`);
      // Said plainly rather than discovered later: without the column only
      // figure #1 is kept, and the next poll would quietly drop the rest.
      if (data.stem_list_saved === false && list.length > 1) {
        return { ok: true, partial: true };
      }
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err.message || 'Failed' };
    }
  }, [imageAuthHeaders, imageTable, applyStemImages]);

  // Attaching (or clearing) the question's sound. Rides the same image
  // endpoint and the same permission: it is the same job — put a piece of
  // media on a question — and a second endpoint would be this code with a
  // different noun.
  const saveStemAudio = useCallback(async (url, qid) => {
    const headers = imageAuthHeaders();
    if (!qid || !headers) return;
    setAudioBusy(true);
    setAudioMsg(null);
    try {
      const res = await fetch(
        `${SERVER_URL}/api/question-image/${encodeURIComponent(qid)}?table=${imageTable}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', ...headers },
        body: JSON.stringify({ field: 'stem_audio_url', url }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.reason === 'missing_column'
          ? 'Audio needs the stem_audio_url column — run the migration in server/schema.sql'
          : (data.error || `Save failed (${res.status})`));
      }
      setStemAudio(url);
      applyDevFields({ stem_audio_url: url }, qid);
      setAudioMsg({ kind: 'ok', text: url ? 'Audio attached' : 'Audio removed' });
      setTimeout(() => setAudioMsg(null), 2500);
    } catch (err) {
      setAudioMsg({ kind: 'err', text: err.message || 'Failed' });
      setTimeout(() => setAudioMsg(null), 6000);
    }
    setAudioBusy(false);
  }, [imageAuthHeaders, imageTable, applyDevFields]);

  const uploadStemAudio = useCallback(async (file, qid) => {
    if (!file) return;
    if (!file.type?.startsWith('audio/')) {
      setAudioMsg({ kind: 'err', text: 'Audio files only' });
      setTimeout(() => setAudioMsg(null), 4000);
      return;
    }
    const headers = imageAuthHeaders();
    if (!headers) {
      setAudioMsg({ kind: 'err', text: 'Admin permissions required' });
      return;
    }
    setAudioBusy(true);
    setAudioMsg(null);
    try {
      // 15MB, matching the server. Checked here too so a 40MB file is refused
      // before it is read and base64'd rather than after.
      if (file.size > 15 * 1024 * 1024) throw new Error('That file is too big (max 15MB)');
      const base64 = await new Promise((resolve, reject) => {
        const r = new FileReader();
        r.onload = () => resolve(r.result);
        r.onerror = reject;
        r.readAsDataURL(file);
      });
      const up = await fetch(`${SERVER_URL}/admin/upload-audio`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...headers },
        body: JSON.stringify({ base64, filename: file.name || 'audio', mimeType: file.type }),
      });
      const upData = await up.json().catch(() => ({}));
      if (!up.ok) throw new Error(upData.error || `Upload failed (${up.status})`);
      setAudioBusy(false);
      await saveStemAudio(upData.url, qid);
    } catch (err) {
      setAudioMsg({ kind: 'err', text: err.message || 'Failed' });
      setTimeout(() => setAudioMsg(null), 6000);
      setAudioBusy(false);
    }
  }, [imageAuthHeaders, saveStemAudio]);

  const saveDevImage = useCallback(async (field, url, qid) => {
    // Resolve the question the slot/paste was aimed at, NOT whatever happens to
    // be on screen now — an explanation can auto-advance mid-flight.
    const target = qid
      ? questionsRef.current.find(x => x.id === qid)
      : questionsRef.current[qIdxRef.current];
    if (!target?.id) return devImgFail(field, 'Question gone');
    if (!imageAuthHeaders()) return devImgFail(field, 'Admin permissions required');

    // The add-another slot is the same upload aimed at the END of the list
    // rather than at picture #1, so it sends the list instead of one field.
    const appending = field === EXPL_IMAGE_ADD;
    if (appending) {
      const list = normalizeExplanationImages(target);
      if (list.length >= MAX_EXPLANATION_IMAGES) {
        return devImgFail(field, `That's the limit — ${MAX_EXPLANATION_IMAGES} pictures`);
      }
      setDevImgMsg(null);
      setDevImgBusy(field);
      // A new picture joins the one before it rather than jumping to the top,
      // which is almost always where an author wants it.
      const next = [...list, { url, pos: list[list.length - 1]?.pos ?? 0 }];
      await saveExplImages(next, target.id);
      setDevImgBusy(null);
      setImgArmHold(false);
      setDevImgMsg({ field, kind: 'ok', text: 'Added' });
      setTimeout(() => setDevImgMsg(null), 2000);
      return;
    }

    // Another figure for the stem.
    if (field === STEM_IMAGE_ADD) {
      const list = normalizeStemImages(target);
      if (list.length >= MAX_STEM_IMAGES) {
        return devImgFail(field, `That's the limit — ${MAX_STEM_IMAGES} figures`);
      }
      if (!url) return;
      setDevImgMsg(null);
      setDevImgBusy(field);
      const r = await saveStemImages([...list, url], target.id);
      setDevImgBusy(null);
      setImgArmHold(false);
      if (!r.ok) return devImgFail(field, r.error || 'Failed');
      setDevImgMsg({
        field,
        kind: r.partial ? 'err' : 'ok',
        text: r.partial ? 'Only figure #1 saved — stem_images column missing' : 'Added',
      });
      setTimeout(() => setDevImgMsg(null), r.partial ? 6000 : 2000);
      return;
    }

    // A picture for ONE option. The whole list is written, because the column
    // is one array — so it is rebuilt from the row as it stands rather than
    // from anything held on screen, and a second author's picture on another
    // option is not wiped by this save.
    const optDisplayIdx = optionImageIndex(field);
    if (optDisplayIdx !== null) {
      const order = shuffledQRef.current.order || [];
      const authorIdx = order[optDisplayIdx];
      if (authorIdx === undefined) return devImgFail(field, 'That option is gone');
      setDevImgMsg(null);
      setDevImgBusy(field);
      try {
        const next = withOptionImage(normalizeOptionImages(target), authorIdx, url);
        const res = await fetch(
          `${SERVER_URL}/api/question-image/${encodeURIComponent(target.id)}?table=${imageTable}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json', ...imageAuthHeaders() },
          body: JSON.stringify({ option_images: next }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(data.reason === 'missing_column'
            ? 'Picture options need the option_images column — run the migration in server/schema.sql'
            : (data.error || `Save failed (${res.status})`));
        }
        // What the row actually holds now, not what we hoped it would.
        const saved = Array.isArray(data.option_images) ? data.option_images : next;
        applyDevFields({ option_images: saved }, target.id);
        setDevImgBusy(null);
        setImgArmHold(false);
        setDevImgMsg({ field, kind: 'ok', text: url ? 'Saved' : 'Removed' });
        setTimeout(() => setDevImgMsg(null), 2000);
      } catch (err) {
        devImgFail(field, err.message || 'Failed');
      }
      return;
    }

    setDevImgMsg(null);
    setDevImgBusy(field);
    try {
      // The image-only endpoint, not PUT /admin/<table>/:id — that one rewrites
      // the whole record, and a moderator needs to attach a picture without
      // being handed full question editing along with it.
      const res = await fetch(
        `${SERVER_URL}/api/question-image/${encodeURIComponent(target.id)}?table=${imageTable}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', ...imageAuthHeaders() },
        body: JSON.stringify({ field, url }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || `Save failed (${res.status})`);
      if (field === 'explanation_image_url') {
        // The server replaced picture #1 and kept the rest; mirror that here
        // rather than guessing, so the on-screen list matches the row.
        const list = Array.isArray(data.explanation_images)
          ? normalizeExplanationImages(data)
          : normalizeExplanationImages({ explanation_image_url: url });
        setExplImages(list);
        applyExplImages(list, target.id);
      } else {
        applyDevImage(field, url, target.id);
      }
      setDevImgBusy(null);
      setImgArmHold(false);
      setDevImgMsg({ field, kind: 'ok', text: 'Saved' });
      setTimeout(() => setDevImgMsg(null), 2000);
    } catch (err) {
      devImgFail(field, err.message || 'Failed');
    }
  }, [imageAuthHeaders, imageTable, applyDevImage, applyDevFields, applyExplImages,
      saveExplImages, saveStemImages, devImgFail]);


  const uploadDevImage = useCallback(async (field, file, qid) => {
    if (!file || !file.type?.startsWith('image/')) return devImgFail(field, 'Images only');
    if (!imageAuthHeaders()) return devImgFail(field, 'Admin permissions required');

    setDevImgMsg(null);
    setDevImgBusy(field);
    try {
      // A photo straight off a phone is usually neither small enough nor in a
      // format the bucket takes: iPhones hand over HEIC, and a 12MP shot is
      // well past the 5MB limit. Both are fixed here rather than refused.
      const prepared = await prepareImageForUpload(file);
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(prepared.type)) {
        return devImgFail(field, `Can't read ${(prepared.type || 'that file').replace('image/', '')} here — save it as JPG first`);
      }
      if (prepared.size > UPLOAD_MAX_BYTES) return devImgFail(field, 'That picture is too big (max 5MB)');
      const base64 = await new Promise((resolve, reject) => {
        const r = new FileReader();
        r.onload = () => resolve(r.result);
        r.onerror = reject;
        r.readAsDataURL(prepared);
      });
      file = prepared;
      const upRes = await fetch(`${SERVER_URL}/admin/upload-image`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...imageAuthHeaders() },
        // A pasted screenshot has no filename; the server only uses it for the
        // storage key's suffix, so any stable name works.
        body: JSON.stringify({ base64, filename: file.name || 'pasted.png', mimeType: file.type }),
      });
      const upData = await upRes.json().catch(() => ({}));
      if (!upRes.ok) throw new Error(upData.error || `Upload failed (${upRes.status})`);
      await saveDevImage(field, upData.url, qid);
    } catch (err) {
      devImgFail(field, err.message || 'Failed');
    }
  }, [imageAuthHeaders, saveDevImage, devImgFail]);

  // Every distinct image already used by the questions in THIS run — which is
  // exactly "the other questions in this level/topic". Built from the questions
  // already in memory, so the picker costs no extra request. Deduped by URL:
  // the same file reused across five questions is one entry, with the count.
  const reusableDevImages = useMemo(() => {
    const byUrl = new Map();
    for (const item of questions) {
      // Every explanation picture, not just the first — reuse exists so one
      // stored file can serve many questions, and an explanation's second
      // picture is just as reusable as its first.
      const urls = [
        ...normalizeExplanationImages(item).map(img => img.url),
        // A picture already used as an option is as reusable as any other —
        // often more so, since a set of four slides tends to recur.
        ...normalizeOptionImages(item),
        ...normalizeStemImages(item),
      ];
      for (const url of urls) {
        if (!url) continue;
        const entry = byUrl.get(url) || { url, uses: 0, source: 'in-use' };
        entry.uses += 1;
        byUrl.set(url, entry);
      }
    }
    // Chapter library images sit alongside the in-use ones. A library picture
    // already attached to a question keeps its use count and stays in the
    // in-use group rather than appearing twice.
    for (const img of chapterImages) {
      if (byUrl.has(img.url)) continue;
      byUrl.set(img.url, { url: img.url, uses: 0, source: 'library' });
    }
    return [...byUrl.values()].sort((a, b) =>
      (b.uses - a.uses) || (a.source === b.source ? 0 : a.source === 'in-use' ? -1 : 1));
  }, [questions, chapterImages]);

  // Ctrl+V anywhere on the page while dev mode is on. Recomputed from state
  // rather than reusing `authoringOfficial` below, because that is derived
  // AFTER this component's early returns — a hook depending on it would run
  // conditionally. Same inputs, so the two never disagree.
  const devImageAuthoring = (!!adminSession || isModerator) && devHlMode;

  // Read the armed target through a ref so the listener below doesn't need
  // re-binding every time it changes.
  const devImgArmedRef = useRef(devImgArmed);
  devImgArmedRef.current = devImgArmed;

  useEffect(() => {
    if (!devImageAuthoring) return;
    const onPaste = (e) => {
      // Ignore pastes aimed at a real input — a dev typing into a field should
      // still get normal paste behaviour.
      const t = e.target;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
      const items = e.clipboardData?.items || [];
      for (const item of items) {
        if (item.type?.startsWith('image/')) {
          const file = item.getAsFile();
          if (file) {
            e.preventDefault();
            const { field, qid } = devImgArmedRef.current;
            uploadDevImage(field, file, qid);
          }
          return;
        }
      }
    };
    document.addEventListener('paste', onPaste);
    return () => document.removeEventListener('paste', onPaste);
  }, [devImageAuthoring, uploadDevImage]);

  // Point Ctrl+V at whichever half is actually on screen: the stem while the
  // question is live, the explanation once it is revealed. Clicking either slot
  // still overrides this.
  useEffect(() => {
    setDevImgArmed({
      field: revealed ? 'explanation_image_url' : 'image_url',
      qid: questionsRef.current[qIdxRef.current]?.id ?? null,
    });
  }, [revealed, qIdx]);

  // Stable per-question id (survives the option shuffle — shuffle keeps `id`).
  const currentQid = questions[qIdx]?.id;

  // Each question brings its own pictures, each with its own position.
  useEffect(() => {
    const row = questionsRef.current[qIdxRef.current];
    setExplImages(normalizeExplanationImages(row));
    setDragImgIdx(null);
  }, [qIdx, currentQid]);

  useEffect(() => { setOptImgOpen(null); setShowFullStem(false); }, [qIdx, currentQid]);

  useEffect(() => {
    const row = questionsRef.current[qIdxRef.current];
    setStemImages(normalizeStemImages(row));
    setStemAudio(row?.stem_audio_url || null);
    setAudioMsg(null);
    setAudioBusy(false);
  }, [qIdx, currentQid]);

  // The shelf state belongs to the question, not the screen. Questions pulled
  // from the shelf itself arrive already marked, so the button offers to take
  // them off rather than to save what is plainly already saved.
  useEffect(() => {
    const row = questionsRef.current[qIdxRef.current];
    setSavedExpl(!!row?._saved_explanation);
    setSavedExplBusy(false);
    setSavedExplError('');
  }, [qIdx, currentQid]);

  // Fetch this question's highlights on question LOAD (not gated behind reveal) so
  // the stem's official bold/italic format spans (region='question') — the hints —
  // are available DURING the question and toggle live with "Show hints". Explanation
  // highlights come down in the same payload; they just aren't shown until reveal.
  // Soft auth: a logged-in user also gets their own highlights (Bearer); guests get
  // the official ones. Degrades silently to [] on any error / missing table.
  useEffect(() => {
    setHighlights([]); // clear stale highlights from the previous question
    if (!currentQid) return;
    let cancelled = false;
    const token = getToken();
    const headers = token ? { Authorization: `Bearer ${token}` } : {};
    fetch(`${SERVER_URL}/api/questions/${encodeURIComponent(currentQid)}/highlights`, { headers })
      .then(r => (r.ok ? r.json() : { highlights: [] }))
      .then(data => { if (!cancelled) setHighlights((data.highlights || []).map(normalizeHighlightRow)); })
      .catch(() => { if (!cancelled) setHighlights([]); });
    return () => { cancelled = true; };
  }, [currentQid]);

  // An image attached from the admin panel in another tab appears here without
  // reloading the game. Two columns per request, and ONLY while dev authoring
  // is on — a normal player never makes this call, which matters on an account
  // that has already been taken down by egress once. Skips hidden tabs.
  useEffect(() => {
    if (!devImageAuthoring || !currentQid) return;
    let cancelled = false;
    const tick = async () => {
      if (document.hidden) return;
      try {
        const res = await fetch(
          `${SERVER_URL}/api/question-image/${encodeURIComponent(currentQid)}?table=${imageTable}`);
        if (!res.ok || cancelled) return;
        const data = await res.json();
        if (cancelled) return;
        const local = questionsRef.current.find(x => x.id === currentQid);
        // ONE patch for the whole tick: applyDevFields reads a ref that
        // setQuestions has not updated yet, so two calls would lose the first.
        const patch = {};
        // Absent key = the server told us nothing about this field, which is
        // not the same as telling us it is empty.
        if (Object.prototype.hasOwnProperty.call(data, 'image_url')) {
          const incoming = data.image_url ?? null;
          if (incoming !== (local?.image_url ?? null)) patch.image_url = incoming;
        }
        if (Array.isArray(data.explanation_images)) {
          const incoming = normalizeExplanationImages(data);
          // A poll that comes back with FEWER pictures than are on screen is
          // not news, it is a loss — the row was read before a save landed,
          // or the save could not keep them. Either way, deleting an author's
          // picture from under them on a timer is the worst possible answer,
          // so the poll only ever adds or amends, never shortens. A genuine
          // removal still shows: it goes through the list the author edited.
          if (incoming.length < explImagesRef.current.length) {
            // nothing to do — keep what is on screen
          } else if (JSON.stringify(incoming) !== JSON.stringify(explImagesRef.current)) {
            setExplImages(incoming);
            patch.explanation_images = incoming;
            patch.explanation_image_url = incoming[0]?.url ?? null;
            patch.explanation_image_pos = incoming[0]?.pos ?? null;
          }
        } else if (Object.prototype.hasOwnProperty.call(data, 'explanation_image_url')) {
          // A server without the list column still answers with the one url.
          const incoming = data.explanation_image_url ?? null;
          if (incoming !== (local?.explanation_image_url ?? null)) {
            patch.explanation_image_url = incoming;
            const list = normalizeExplanationImages({
              explanation_image_url: incoming,
              explanation_image_pos: data.explanation_image_pos,
            });
            patch.explanation_images = list;
            setExplImages(list);
          }
        }
        if (Object.prototype.hasOwnProperty.call(data, 'stem_audio_url')) {
          const incoming = data.stem_audio_url ?? null;
          if (incoming !== (local?.stem_audio_url ?? null)) {
            patch.stem_audio_url = incoming;
            setStemAudio(incoming);
          }
        }
        if (data.stem_images_readable !== false && Array.isArray(data.stem_images)) {
          const incoming = normalizeStemImages(data);
          // Never SHORTENS: a poll that comes back with fewer figures than are
          // on screen read the row before a save landed, and deleting an
          // author's figure on a timer is the worst possible answer. A real
          // removal still shows — it goes through the list the author edited.
          if (incoming.length >= stemImagesRef.current.length
              && JSON.stringify(incoming) !== JSON.stringify(stemImagesRef.current)) {
            setStemImages(incoming);
            patch.stem_images = incoming;
            patch.image_url = incoming[0] ?? null;
          }
        }
        // Only when the server could actually read the column. Without it
        // the answer is "I cannot see any", which must not be mistaken for
        // "there are none" and used to clear what was just attached.
        if (data.option_images_readable !== false && Array.isArray(data.option_images)) {
          const incoming = normalizeOptionImages(data);
          const held = normalizeOptionImages(local);
          if (JSON.stringify(incoming) !== JSON.stringify(held)) {
            patch.option_images = incoming;
          }
        }
        if (Object.keys(patch).length) applyDevFields(patch, currentQid);
      } catch { /* transient — the next tick retries */ }
    };
    tick();
    const id = setInterval(tick, 8000);
    return () => { cancelled = true; clearInterval(id); };
  }, [devImageAuthoring, currentQid, imageTable, applyDevFields]);

  // Journey only: the chapter's image library, for the in-game picker. The
  // level id is the one handle this component has on where it is in the
  // journey — the server walks level → chapter from it.
  // Medworld / Saudi MLE use the bank's per-subject library instead.
  const bankLibraryUrl = medworldSkin && subject && subject !== 'all'
    ? `${SERVER_URL}/api/question-bank-images?mode=${encodeURIComponent(examTheme?.id || 'medworld')}&subject=${encodeURIComponent(subject)}`
    : null;
  useEffect(() => {
    const libraryUrl = journeyLevelId
      ? `${SERVER_URL}/api/journey-chapter-images?level_id=${encodeURIComponent(journeyLevelId)}`
      : bankLibraryUrl;
    if (!devImageAuthoring || !libraryUrl) { setChapterImages([]); return; }
    let cancelled = false;
    fetch(libraryUrl)
      .then(r => (r.ok ? r.json() : { images: [] }))
      .then(d => { if (!cancelled) setChapterImages(Array.isArray(d.images) ? d.images : []); })
      .catch(() => { if (!cancelled) setChapterImages([]); });
    return () => { cancelled = true; };
  }, [devImageAuthoring, journeyLevelId, bankLibraryUrl]);

  // Stop lobby music on mount; stop game music on unmount.
  useEffect(() => {
    audio.stopBgMusic();
    return () => audio.stopGameMusic();
  }, []);

  // Background music plays only when ENABLED (burger Music toggle) AND NOT paused,
  // while the game is live. One effect covers mount-start, pause/resume, and the
  // on/off toggle: music-off → silent; paused → silent; otherwise → playing.
  useEffect(() => {
    if (loading || gameOver) return;
    if (musicOn && !isPaused) audio.startGameMusic();
    else audio.stopGameMusic();
  }, [musicOn, isPaused, loading, gameOver]);

  useEffect(() => {
    // Pre-fetched pool (Medworld): play exactly this array and skip the
    // fetch entirely. The caller owns the selection — which questions, in which
    // order — so nothing here re-derives it.
    //
    // One door for every fetched set: if there is a run to come back to,
    // the questions are put back in the order they were served and the
    // player lands on the one they left. Anything that no longer lines up
    // starts clean rather than dropping them on the wrong question.
    const startRun = (fetched) => {
      const saved = runKey ? loadRun(runKey) : null;
      if (saved) {
        const { questions: ordered, idx, ok } = restoreOrder(fetched, saved);
        if (ok) {
          setQuestions(ordered);
          setQIdx(idx);
          setScore(saved.score || 0);
          setLives(typeof saved.lives === 'number' ? saved.lives : defaultLives);
          setBestStreak(saved.bestStreak || 0);
          // No state behind these two, so they are set directly; the rest
          // are mirrored into their refs on the next render.
          answeredCountRef.current = saved.answered || 0;
          correctCountRef.current  = saved.correct || 0;
          setResumed(true);
          return;
        }
        clearRun(runKey);
      }
      setQuestions(fetched);
    };

    // The array reference MUST be stable across renders (MedworldAdventure holds it
    // in state, set once per session start); a freshly-built array every render
    // would re-fire this effect and reset the run mid-question.
    if (providedQuestions) {
      if (providedQuestions.length === 0) {
        setNoQuestionsFound(true);
        setNoQuestionsMessage('No unseen questions left for this subject. You have finished the bank!');
        setLoading(false);
        return;
      }
      startRun(providedQuestions);
      setLoading(false);
      return;
    }

    let url = questionsUrl || (topicId
      ? `${SERVER_URL}/api/questions?topic_id=${topicId}`
      : `${SERVER_URL}/api/questions?subject=${subject}`);

    // Add difficulty filter to ensure strict filtering
    if (difficulty && !questionsUrl) {
      url += `&difficulty=${difficulty}`;
    }

    // Signed in? Say so. Every url here points at our own server, and the
    // Journey's "just my Knowledge Gaps" filter needs to know whose ratings
    // to read — without this the server sees an anonymous request and serves
    // the whole level, silently ignoring the filter the player chose.
    const authToken = getToken();
    fetch(url, authToken ? { headers: { Authorization: `Bearer ${authToken}` } } : undefined)
      .then(r => r.json())
      .then(data => {
        const questions = data.questions || [];

        // DEBUG: Check what fields the question object actually has
        if (questions.length > 0) {
          console.log('[SoloGame] First question structure:', {
            hasOptions: 'options' in questions[0],
            hasChoices: 'choices' in questions[0],
            optionsValue: questions[0].options,
            choicesValue: questions[0].choices,
            correctValue: questions[0].correct,
            allKeys: Object.keys(questions[0])
          });
        }

        // Check if empty or server indicated no questions
        if (questions.length === 0 || data.empty) {
          setNoQuestionsFound(true);
          setNoQuestionsMessage(
            data.message || `No ${difficulty || ''} questions found for this selection. Try a different topic or difficulty.`
          );
          setLoading(false);
          return;
        }

        startRun(questions);
        setLoading(false);
      })
      .catch(() => {
        setFetchError('Failed to load questions. Check your connection.');
        setLoading(false);
      });
    // runKey is derived from the same four inputs, so it cannot change on
    // its own; listing it would only re-run this effect on its own identity.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subject, topicId, difficulty, questionsUrl, providedQuestions]);

  // The position, written each time the run reaches a new question — which
  // is also the only honest moment to write it. The counters at that point
  // cover everything BEFORE this question, so coming back re-asks it whole
  // rather than resuming half way through one and counting it twice.
  //
  // Nothing is written on the way out. Home does not need to save: the last
  // write already describes exactly the question being left.
  useEffect(() => {
    if (!runKey) return;
    if (gameOver) { clearRun(runKey); return; }
    if (loading || !questions.length) return;
    saveRun(runKey, {
      ids: questions.map(q => q.id),
      idx: qIdx,
      score: scoreRef.current,
      lives,
      bestStreak: bestStreakRef.current,
      answered: answeredCountRef.current,
      correct: correctCountRef.current,
    });
  }, [runKey, qIdx, lives, questions, loading, gameOver]);

  // Said once, then out of the way.
  useEffect(() => {
    if (!resumed) return undefined;
    const id = setTimeout(() => setResumed(false), 4200);
    return () => clearTimeout(id);
  }, [resumed]);

  const processAnswerRef = useRef(null);

  /**
   * The end of a block, however it was reached: the last question answered,
   * lives gone, or the last question skipped past.
   *
   * Pulled out of doAdvance so skipping can finish a block too. It was the
   * only copy of this and inlining a second one would have meant two places
   * to keep the XP, the high score and the completion handler in step.
   */
  const finishBlock = useCallback((score, bestStreak) => {
    if (rfModeRef.current) rapidSfx.fanfare();
    audio.stopGameMusic();
    const hi    = getHi(subject);
    const newHi = score > hi;
    if (newHi) saveHi(subject, score);
    setFinalScore(score);
    setFinalBestStreak(bestStreak);
    setIsNewHi(newHi);
    setGameOver(true);
    // Cleared HERE rather than in the save effect below, which is keyed
    // on gameOver. For Journey and Training the completion handler
    // changes the parent's phase, and that update lands in this same
    // batch — so the parent re-renders without this component and it
    // unmounts before any effect of its own could run. The save of the
    // finished run survived, and the next attempt at that level resumed
    // into it, ended on the first answer, and saved itself again: the
    // same level repeating until the fortnight's expiry ran out.
    clearRun(runKeyRef.current);
    if (!completionFiredRef.current) {
      completionFiredRef.current = true;
      // Skipped questions are not graded. They were never answered and are
      // deliberately not marked as met, so counting them against the score
      // would be a verdict on facts you have not been asked yet — and the
      // percentage would fall for using the feature as intended.
      const asked  = questionsRef.current.length;
      const graded = Math.max(0, asked - skippedCountRef.current);
      const c = correctCountRef.current;
      const pct = graded ? Math.round((c / graded) * 100) : 0;
      if (onCompleteRef.current) {
        // Journey / question bank / training all write their own row from
        // their completion endpoint, so the in-progress one goes.
        dropRunSessionRef.current();
        onCompleteRef.current({
          correct: c, total: graded, pct,
          activeSeconds: activeSecondsRef.current,
          skipped: skippedCountRef.current,
          // Answered, not served — for the day's question count. The
          // completion endpoints write the activity row, so they need it.
          answered: answeredCountRef.current,
        });
      } else {
        // Plain Solo has no completion handler, so nothing else would ever
        // write its activity row — it was the one mode absent from the
        // Daily Activity timeline even when finished properly.
        logRunSessionRef.current(pct);
      }
    }
  }, [subject]);
  // doAdvance is built inside processAnswer's closure, which is memoised on
  // its own deps; reaching finishBlock through a ref keeps that closure from
  // going stale without widening those deps.
  const finishBlockRef = useRef(finishBlock);
  finishBlockRef.current = finishBlock;

  /**
   * Pass over a question without answering it.
   *
   * Offered only where the mode asks for it — rapid fire, where being stuck
   * is the wrong outcome and the two ways out were both bad: guessing marks
   * a fact you have never met as met and scores it wrong, and waiting costs
   * thirty seconds of a mode whose whole promise is pace.
   *
   * A skip is deliberately NOT an answer. Nothing is graded, the streak is
   * neither broken nor extended, and — the part that matters — the question
   * is not reported as seen, so it is still in the bank and comes round in a
   * later set. The seconds already spent looking at it are still banked as
   * study time, because they were.
   */
  // Per mode, not per bank: the flag lives on the mode's own config, so
  // turning it on elsewhere later is one line there rather than a condition
  // here that names one bank.
  const canSkip = medworldSkin && !!examTheme?.allowSkip;
  const skippedCountRef = useRef(0);
  const [skipNote, setSkipNote] = useState('');
  const handleSkipQuestion = useCallback((note) => {
    // Only from the question itself. Once the explanation is up the question
    // has been answered and there is nothing left to skip past.
    if (revealedRef.current || gameOver) return;
    if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }

    const spent = Math.max(0, defaultTimer - timeLeftRef.current);
    activeSecondsRef.current += spent;
    postStudyTimeRef.current();
    skippedCountRef.current += 1;
    if (rfModeRef.current) rapidSfx.whoosh();
    setSkipNote(typeof note === 'string' ? note : 'Skipped — it will come round again');
    setTimeout(() => setSkipNote(''), 2000);

    const nextIdx = qIdxRef.current + 1;
    if (nextIdx >= questionsRef.current.length) {
      finishBlockRef.current(scoreRef.current, bestStreakRef.current);
      return;
    }
    revealedRef.current = false;
    setRevealed(false);
    setSelected(null);
    setBonusPoints(0);
    setQIdx(nextIdx);
  }, [defaultTimer, gameOver]);

  const processAnswer = useCallback((label) => {
    if (revealedRef.current) return;
    if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }

    // Use the SAME shuffled clone that render produced for this appearance, so the
    // letter check matches what the player actually saw. Fall back to the raw
    // question only if the ref is somehow out of sync.
    const q = (shuffledQRef.current && shuffledQRef.current.qIdx === qIdxRef.current && shuffledQRef.current.q)
      ? shuffledQRef.current.q
      : questionsRef.current[qIdxRef.current];
    if (!q) return;

    revealedRef.current = true;
    revealedAtRef.current = Date.now(); // explanation is on screen from this instant
    setRevealed(true);
    setSelected(label);
    // Exam skin only: a fresh question always starts unrated and with its
    // explanation deadline unexpired, regardless of what the previous
    // question's state left behind.
    ratedRef.current = false;
    setRated(false);
    setExplanationExpired(false);
    // ...and with the explanation timer running, never inheriting a hold from
    // the question before it.
    explPausedMsRef.current = 0;
    explPauseStartRef.current = 0;
    setExplPaused(false);

    // q.correct is now stored as letter (A, B, C...), label is also letter
    console.log('[SoloGame] Answer check:', {
      submittedLabel: label,
      qCorrect: q.correct,
      match: label === q.correct
    });
    const correct = label === q.correct;
    // Recorded for the look-back, which shows what was picked here.
    setAnswerLog(prev => ({ ...prev, [qIdxRef.current]: { label, correct } }));
    // Additive: a timeout (label === null) still counts as SEEN, just not answered.
    // Skipped entirely during a review pass (uwaReview) — reviewing an
    // already-rated question must never move the 3,659-question completion
    // total or the daily pace, and this POST is the only thing that would.
    if (!uwaReview) postQuestionSeen(q, { answered: label !== null, correct });
    // Friends' live counter: a real answer, not a timeout or a review pass.
    // Medworld Original (the full-length vignettes) counts as a LONG question.
    if (!uwaReview && label !== null) noteAnswered(1, medworldSkin && (!examTheme || examTheme.id === 'medworld') ? 'long' : null);
    const tl = timeLeftRef.current;
    setTimeSpent(defaultTimer - tl);   // Layer 1: additive only — no flow/timer/scoring change
    // Study time, answering phase: inherently capped at defaultTimer, so an
    // idle/backgrounded question can't log a huge value. The EXPLANATION phase
    // is added separately in doAdvance below, once we know how long it was
    // actually on screen (auto-advance vs an early manual skip both end there).
    activeSecondsRef.current += (defaultTimer - tl);
    answeredCountRef.current += 1;
    let newLives = livesRef.current;
    let newScore = scoreRef.current;
    let newStreak = streakRef.current;
    let newBest = bestStreakRef.current;
    let bonus = 0;

    if (correct) {
      correctCountRef.current += 1;
      bonus = Math.floor(tl * 5);
      newScore += 100 + bonus;
      newStreak += 1;
      if (newStreak > newBest) newBest = newStreak;
      if (rfModeRef.current) {
        rapidSfx.correct(newStreak);
        if (newStreak >= 3 && (newStreak === 3 || newStreak === 5 || newStreak % 5 === 0)) rapidSfx.combo();
        setRfFx({ id: Date.now(), kind: 'correct', streak: newStreak, points: 100 + bonus });
      } else audio.playCorrect();
    } else {
      // A question bank is not a survival game: in the exam skin a wrong answer
      // costs nothing but the mark, and the block runs to its last item. Without
      // this, a player's daily set could end three questions in.
      if (!medworldSkin) newLives = Math.max(0, newLives - 1);
      newStreak = 0;
      if (rfModeRef.current) {
        if (label !== null) rapidSfx.wrong(); else rapidSfx.timeout();
        setRfFx({ id: Date.now(), kind: label === null ? 'timeout' : 'wrong', streak: 0, points: 0 });
      } else if (label !== null) audio.playWrong();
      if (newLives === 0) audio.playEliminated();
    }

    setBonusPoints(bonus);
    setLives(newLives);
    setScore(newScore);
    setStreak(newStreak);
    setBestStreak(newBest);

    const fromIdx  = qIdxRef.current;
    const nextIdx  = fromIdx + 1;
    const exhausted = nextIdx >= questionsRef.current.length;

    // Has this closure already moved the run on? `nextIdx` is fixed at the
    // moment the answer was processed, so a second run of the SAME closure
    // would set the index back to where it pointed then.
    let spent = false;

    const doAdvance = () => {
      // ── Whose advance is this? ───────────────────────────────────────────
      //
      // This closure belongs to one question and carries that question's
      // nextIdx. Two paths re-arm a timer from doAdvanceRef, which is only
      // reassigned when a question is ANSWERED — so between arriving at a
      // question and answering it, doAdvanceRef still holds the previous
      // question's closure:
      //
      //   • releasing a picture that was holding the explanation
      //     (imgHeldExplRef survived the question change), and
      //   • resuming a held explanation countdown.
      //
      // Either could fire while a later question was on screen and call
      // setQIdx with a stale number — which is exactly the reported
      // "it randomly brings me back to a previous question". Only the exam
      // skin was spared, because its unrated guard returns before the jump.
      //
      // Guarding here rather than at each call site is deliberate: it covers
      // every present path and any future one, and it is the only place that
      // knows which question the closure was built for.
      if (spent || qIdxRef.current !== fromIdx) return;
      // Exam skin only: an unrated question never advances on its own — the
      // explanation timer expiring just stops here rather than moving on, and
      // the rating row is the only way to actually leave. rate() calls
      // doAdvanceRef.current() directly once a rating is picked, re-entering
      // this same closure.
      //
      // The question is CLOSED at this point — reading further changes nothing
      // — so rather than silently stalling on an explanation the player can no
      // longer act on, bring the rating row to them: flag the deadline (the
      // prompt and the row restyle) and scroll it into view.
      if (mustRate && !ratedRef.current) {
        setExplanationExpired(true);
        rateRowRef.current?.scrollIntoView({
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
          block: 'center',
        });
        return;
      }
      spent = true;
      skipTimerRef.current  = null;
      skipActionRef.current = null;
      // Explanation phase: however long it was actually on screen, whether the
      // timeout fired naturally or the player hit Next early. revealedAtRef is
      // stamped the instant the explanation appears, a few lines up. Clamped to
      // the delay auto-advance itself uses — a tab left open and walked away
      // from can't inflate this past what the UI ever intended to show, same
      // spirit as the answer phase being capped at defaultTimer.
      // Held time is not reading time, so the pause button can't be used to
      // inflate study hours. Counts a hold that is still open too — Next and
      // rate() can both advance while the timer is paused.
      const heldMs = explPausedMsRef.current
        + (explPauseStartRef.current ? Date.now() - explPauseStartRef.current : 0);
      const explanationSecs = (Date.now() - revealedAtRef.current - heldMs) / 1000;
      activeSecondsRef.current += Math.max(0, Math.min(explanationSecs, explanationDelay / 1000));
      // This question is finished — bank its time NOW rather than waiting for
      // game-over. A run that's later abandoned, backgrounded or force-closed
      // keeps every question up to this point instead of losing all of them.
      postStudyTimeRef.current();
      if (newLives === 0 || exhausted) {
        finishBlockRef.current(newScore, newBest);
      } else {
        if (rfModeRef.current) rapidSfx.whoosh();
        revealedRef.current = false;
        setRevealed(false);
        setSelected(null);
        setBonusPoints(0);
        setQIdx(nextIdx);
      }
    };

    skipActionRef.current = doAdvance;
    doAdvanceRef.current  = doAdvance;
    // Use admin-configured explanation display time (hard/easy mode specific) + 2.5s buffer
    const explanationDelay = explanationTime * 1000 + 2500;
    explRemainingRef.current = explanationDelay;
    explDeadlineRef.current  = Date.now() + explanationDelay;
    skipTimerRef.current  = setTimeout(doAdvance, explanationDelay);
  }, [subject, explanationTime]);

  processAnswerRef.current = processAnswer;

  useEffect(() => {
    if (loading || gameOver || questions.length === 0) return;

    timeLeftRef.current = defaultTimer;
    setTimeLeft(defaultTimer);
    setIsPaused(false); // new question always starts unpaused

    timerRef.current = setInterval(() => {
      if (pausedRef.current) return; // frozen while paused — no time lost
      timeLeftRef.current -= 1;
      setTimeLeft(timeLeftRef.current);
      if (timeLeftRef.current <= 5 && timeLeftRef.current > 0) {
        if (rfModeRef.current) rapidSfx.tick(timeLeftRef.current); else audio.playTick();
      }
      if (timeLeftRef.current <= 0) {
        clearInterval(timerRef.current);
        timerRef.current = null;
        processAnswerRef.current(null);
      }
    }, 1000);

    return () => { if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; } };
  }, [qIdx, loading, gameOver, questions.length, defaultTimer]);

  // Escape closes the figure viewer, like every other overlay here.
  useEffect(() => {
    if (!zoomImg) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setZoomImg(null); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [zoomImg]);

  useEffect(() => {
    if (devImgHolding) {
      // Explanation on screen and its auto-advance armed: hold it.
      if (revealed && skipTimerRef.current && !explPauseStartRef.current) {
        clearTimeout(skipTimerRef.current);
        skipTimerRef.current = null;
        explRemainingRef.current = Math.max(0, explDeadlineRef.current - Date.now());
        explPauseStartRef.current = Date.now();
        imgHeldExplRef.current = true;
      }
      return;
    }
    if (imgHeldExplRef.current) {
      imgHeldExplRef.current = false;
      explPausedMsRef.current += Date.now() - explPauseStartRef.current;
      explPauseStartRef.current = 0;
      const left = Math.max(0, explRemainingRef.current);
      explDeadlineRef.current = Date.now() + left;
      const fn = doAdvanceRef.current;
      if (fn) skipTimerRef.current = setTimeout(fn, left);
    }
  }, [devImgHolding, revealed]);

  // A new question never inherits a hold from the last one — nor the timer,
  // nor the flag that says a picture is holding the explanation. The guard
  // inside doAdvance already makes a stale fire harmless; this stops one
  // being armed in the first place, so a question is never silently sitting
  // on a countdown it did not start.
  useEffect(() => {
    setImgArmHold(false);
    imgHeldExplRef.current = false;
    return () => {
      if (skipTimerRef.current) {
        clearTimeout(skipTimerRef.current);
        skipTimerRef.current = null;
      }
    };
  }, [qIdx]);

  // ...nor anyone's crossings-out from it.
  useEffect(() => { setCrossed(new Set()); }, [qIdx]);

  function handleSkip() {
    if (skipTimerRef.current) { clearTimeout(skipTimerRef.current); skipTimerRef.current = null; }
    const fn = skipActionRef.current;
    if (fn) { skipActionRef.current = null; fn(); }
  }

  // Exam skin only: hold / release the explanation countdown, so a long
  // explanation can be read without the deadline closing the question mid-read.
  // Re-arms with exactly what was left, so a hold costs no time either way.
  // skipActionRef is deliberately untouched — Next still works while held.
  // Returns the new held state, or null when there was nothing to hold or
  // release — the caller needs to know, because the paused SCREEN follows it.
  function toggleExplPause() {
    if (imgHeldExplRef.current) return null;   // held for a picture — Resume on the slot releases it
    if (explPauseStartRef.current) {
      explPausedMsRef.current += Date.now() - explPauseStartRef.current;
      explPauseStartRef.current = 0;
      const left = Math.max(0, explRemainingRef.current);
      explDeadlineRef.current = Date.now() + left;
      // doAdvanceRef, not skipActionRef: it is the handle guaranteed not to
      // have been nulled, same reason rate() uses it.
      const fn = doAdvanceRef.current;
      if (fn) skipTimerRef.current = setTimeout(fn, left);
      setExplPaused(false);
      return false;
    }
    if (!skipTimerRef.current) return null;   // already fired — nothing left to hold
    clearTimeout(skipTimerRef.current);
    skipTimerRef.current = null;
    explRemainingRef.current = Math.max(0, explDeadlineRef.current - Date.now());
    explPauseStartRef.current = Date.now();
    setExplPausedLeft(Math.ceil(explRemainingRef.current / 1000));
    setExplPaused(true);
    return true;
  }

  /**
   * The Pause key, wherever you are in a question.
   *
   * On the question it covers the stem and options. On the explanation it used
   * to only hold the countdown, leaving the screen exactly as it was — so
   * pressing Pause looked like it had done nothing. It now puts the paused
   * screen up there too, and holds the countdown behind it.
   *
   * The explanation's own "Pause timer" button is a different promise — stop
   * the page moving on WHILE I READ — so that one stays hold-only and covers
   * nothing.
   */
  function togglePause() {
    if (!revealed) { setIsPaused(v => !v); return; }
    const held = toggleExplPause();
    // null = nothing to hold (the countdown had already fired, or a picture
    // is holding it); the screen still pauses, there is just no clock to stop.
    setIsPaused(held === null ? !isPaused : held);
  }

  // Exam skin only: rating IS the advance action, same as HY Flashcards' own
  // rate() — there is no separate Next button once revealed. Posts the rating
  // (independent of postQuestionSeen/uwaReview — a rating never affects the
  // 3,659 completion total either way, it is purely the student's own
  // judgement) then re-enters the SAME doAdvance closure the auto-timer
  // already paused on, via doAdvanceRef rather than skipActionRef (which
  // doAdvance's own early-return left unconsumed, still pointing at itself,
  // but going through the same ref two different call sites use would be
  // fragile — doAdvanceRef is the one guaranteed not to have been nulled).
  function rate(ratingKey) {
    if (ratedRef.current) return; // ignore a double-tap while already advancing
    ratedRef.current = true;
    setRated(true);
    const q = (shuffledQRef.current && shuffledQRef.current.qIdx === qIdxRef.current && shuffledQRef.current.q)
      ? shuffledQRef.current.q
      : questionsRef.current[qIdxRef.current];
    // First Aid Journey: rating is optional there (the explanation timer still
    // moves on by itself), so picking one saves it and then does exactly what
    // Next does.
    if (!medworldSkin) {
      postJourneyRating(q, ratingKey, retireEndpoint === 'boss-questions' ? 'boss' : 'journey').then(r => {
        if (r && r.ok === false) setRatingSaveError(journeyRatingErrorText(r.reason));
      });
      // doAdvanceRef, not handleSkip: in free practice a Next pressed before
      // rating has already used up skipActionRef, and the rating must still
      // be able to move on.
      if (skipTimerRef.current) { clearTimeout(skipTimerRef.current); skipTimerRef.current = null; }
      doAdvanceRef.current?.();
      return;
    }
    // The bank page survives a block ending, including a pending last rating.
    if (onBankRating) onBankRating(q?._supabase_id, ratingKey);
    else postQuestionRating(q, ratingKey).then(r => {
      if (r && r.ok === false) setRatingSaveError(ratingErrorText(r.reason));
    });
    if (skipTimerRef.current) { clearTimeout(skipTimerRef.current); skipTimerRef.current = null; }
    doAdvanceRef.current?.();
  }

  // Keep this explanation for later, or stop keeping it. Does NOT advance the
  // question and does not touch the rating — the two are independent on
  // purpose, since the usual reason to shelve something is that you are about
  // to rate it and move on without having read it.
  async function toggleSavedExpl() {
    if (savedExplBusy) return;
    const q = (shuffledQRef.current && shuffledQRef.current.qIdx === qIdxRef.current && shuffledQRef.current.q)
      ? shuffledQRef.current.q
      : questionsRef.current[qIdxRef.current];
    const next = !savedExpl;
    setSavedExplBusy(true);
    setSavedExplError('');
    // Shown as done straight away; put back if the server disagrees. The
    // alternative is a button that sits there doing nothing over a slow
    // connection, which reads as broken.
    setSavedExpl(next);
    const r = await postSaveExplanation(q, next);
    setSavedExplBusy(false);
    if (r && r.ok === false) {
      setSavedExpl(!next);
      setSavedExplError(saveExplErrorText(r.reason));
      return;
    }
    // Remembered on the question so coming back to it mid-block (the look-back,
    // a Previous) shows what was actually done.
    const row = questionsRef.current[qIdxRef.current];
    if (row) row._saved_explanation = next;
  }

  // Exam skin, explanation time up: the explanation just vanished and the page
  // got shorter, so bring the question back into view — the player sees what
  // they answered (and whether it was right) before rating it.
  const timeUpNow = medworldSkin && explanationExpired && !rated;
  useEffect(() => {
    if (!timeUpNow) return;
    const card = screenRef.current?.querySelector('.question-card');
    card?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [timeUpNow]);

  // ── Taking one back ────────────────────────────────────────────────────
  //
  // Highlighting is a hand-eye action and it goes wrong: the wrong colour,
  // the wrong words, a bold you meant to put somewhere else. Until now the
  // only way back was to select the same text again and find the ✕, which is
  // fiddly precisely when you have just been imprecise.
  //
  // Each marking pushes a way to reverse itself. Two kinds:
  //
  //   'highlight'  a saved row — undone by deleting it. It may still be in
  //                flight when Ctrl+Z arrives, so the entry is a live object
  //                the POST fills in, and an undo that beats the response
  //                marks it cancelled for the response to honour.
  //   'text'       a change to the question's own stored string (taking bold
  //                off, or cutting words out) — undone by writing back what
  //                was there before.
  //
  // Per question: the stack is cleared when the run moves on, because the
  // ids belong to the question that is gone and "undo" ought to mean
  // something you can still see.
  const undoStackRef = useRef([]);
  const [undoMsg, setUndoMsg] = useState('');
  useEffect(() => { undoStackRef.current = []; }, [qIdx]);

  const sayUndone = useCallback((text) => {
    setUndoMsg(text);
    setTimeout(() => setUndoMsg(''), 2200);
  }, []);

  // Put the question's stored text back to what it was. Used only by undo —
  // it deliberately does not push anything onto the stack of its own.
  const restoreQuestionField = useCallback(async (field, text) => {
    const target = questionsRef.current[qIdxRef.current];
    const headers = imageAuthHeaders();
    if (!target?.id || !headers) return false;
    applyDevFields({ [field]: text }, target.id);
    try {
      const res = await fetch(
        `${SERVER_URL}/api/question-text/${encodeURIComponent(target.id)}?table=${imageTable}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', ...headers },
        body: JSON.stringify({ field, text }),
      });
      if (!res.ok) throw new Error(`Save failed (${res.status})`);
      return true;
    } catch {
      return false;
    }
  }, [applyDevFields, imageAuthHeaders, imageTable]);

  const undoLastMark = useCallback(() => {
    const stack = undoStackRef.current;
    const entry = stack.pop();
    if (!entry) return false;

    if (entry.kind === 'highlight') {
      // Off the screen first, whatever happens to the request.
      setHighlights(hs => hs.filter(h => h.id !== entry.id && h.id !== entry.tmpId));
      if (entry.id) {
        const token = getToken();
        const headers = {};
        if (entry.scope === 'official' && adminSession) headers['x-admin-password'] = adminSession;
        if (token) headers['Authorization'] = `Bearer ${token}`;
        fetch(`${SERVER_URL}/api/questions/${encodeURIComponent(entry.qid)}/highlights/${encodeURIComponent(entry.id)}`, {
          method: 'DELETE', headers,
        }).catch(() => {});
      } else {
        // Still saving. The response handler checks this and deletes the row
        // the moment it knows its id, so an undo can never lose a race with
        // the network and leave the mark behind.
        entry.cancelled = true;
      }
      sayUndone(entry.label || 'Highlight removed');
      return true;
    }

    if (entry.kind === 'text') {
      restoreQuestionField(entry.field, entry.before).then(okWrite => {
        sayUndone(okWrite ? (entry.label || 'Undone') : 'Couldn’t undo — the save failed');
      });
      return true;
    }
    return false;
  }, [adminSession, restoreQuestionField, sayUndone]);

  useEffect(() => {
    const onKey = (e) => {
      const z = (e.key === 'z' || e.key === 'Z');
      if (!z || !(e.ctrlKey || e.metaKey) || e.shiftKey || e.altKey) return;
      // Never steal undo from somewhere text is actually being typed.
      const el = e.target;
      if (el && (el.isContentEditable
        || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName || ''))) return;
      if (!undoStackRef.current.length) return;
      e.preventDefault();
      undoLastMark();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [undoLastMark]);

  if (loading) {
    return (
      <div className={screenClass}>
        <div className="waiting-screen"><div className="spinner" /><p>Loading questions…</p></div>
      </div>
    );
  }

  if (fetchError) {
    return (
      <div className={screenClass}>
        <div className="solo-card"><p className="error-msg">{fetchError}</p><button className="btn-start" onClick={onBack}>Back</button></div>
      </div>
    );
  }

  if (noQuestionsFound) {
    return (
      <div className={`no-questions-screen${isJourney ? ' jm-vibrant' : ''}`}>
        <div className="no-questions-card">
          <span className="no-questions-icon">📭</span>
          <h3>No Questions Available</h3>
          <p>{noQuestionsMessage}</p>
          <button className="no-questions-back-btn" onClick={onBack}>
            ← Go Back
          </button>
        </div>
      </div>
    );
  }

  // Rendered in BOTH returns below: a rating can fail on the last question of
  // a block, where the results screen is the only thing left to show it on.
  const ratingErrorBanner = ratingSaveError ? (
    <div className="uw-rating-error" role="alert">
      <span className="uw-rating-error-icon" aria-hidden="true">⚠</span>
      <span className="uw-rating-error-text">{ratingSaveError}</span>
      <button
        type="button"
        className="uw-rating-error-x"
        onClick={() => setRatingSaveError('')}
        aria-label="Dismiss"
      >×</button>
    </div>
  ) : null;
  if (gameOver) {
    return (
      <div className={screenClass}>
        {ratingErrorBanner}
        <div className="solo-gameover">
          {/* "Game Over" is a survival-game word, and nothing was survived here
              — the block simply ran out of items. */}
          <h2>{medworldSkin ? (endedEarly ? 'Block Ended' : 'Block Complete') : 'Game Over'}</h2>
          {medworldSkin && marked.size > 0 && (
            <p className="sgo-level-label">
              ⚑ {marked.size} item{marked.size === 1 ? '' : 's'} marked for review
            </p>
          )}
          {levelLabel && <p className="sgo-level-label">{levelLabel}</p>}
          {isNewHi && <div className="new-hi-badge">🏆 New High Score!</div>}

          {/* How the run actually went: answered, how many right, and how long
              it took. Score and streak are a game's measures; these are the
              ones a question bank is judged on. */}
          {runStats && (
            <div className="sgo-stats sgo-stats--run">
              <div className="sgo-stat">
                <span className="sgo-val">{runStats.answered}</span>
                <span className="sgo-label">Answered</span>
              </div>
              <div className="sgo-stat">
                <span className="sgo-val">{runStats.correct}</span>
                <span className="sgo-label">Correct</span>
              </div>
              <div className="sgo-stat">
                <span className="sgo-val">
                  {runStats.answered ? Math.round((runStats.correct / runStats.answered) * 100) : 0}%
                </span>
                <span className="sgo-label">Accuracy</span>
              </div>
              <div className="sgo-stat">
                <span className="sgo-val">
                  {Math.floor(runStats.seconds / 60)}m {runStats.seconds % 60}s
                </span>
                <span className="sgo-label">Time</span>
              </div>
              {runStats.answered > 0 && (
                <div className="sgo-stat">
                  <span className="sgo-val">
                    {Math.round(runStats.seconds / runStats.answered)}s
                  </span>
                  <span className="sgo-label">Per question</span>
                </div>
              )}
            </div>
          )}

          <div className="sgo-stats">
            <div className="sgo-stat">
              <span className="sgo-val">{finalScore}</span>
              <span className="sgo-label">Score</span>
            </div>
            <div className="sgo-stat">
              <span className="sgo-val">{finalBestStreak}</span>
              <span className="sgo-label">Best Streak</span>
            </div>
            <div className="sgo-stat">
              <span className="sgo-val">{getHi(subject)}</span>
              <span className="sgo-label">High Score</span>
            </div>
          </div>
          {onTryAgain      && <button className="btn-start"    onClick={onTryAgain}>Try Again</button>}
          {onBackToTopics  && <button className="btn-secondary" onClick={onBackToTopics}>Back to Topics</button>}
          <button className="btn-secondary" onClick={onBack}>
            {medworldSkin ? 'Back to subjects' : 'Home'}
          </button>
        </div>
      </div>
    );
  }

  const baseQ = questions[qIdx];
  if (!baseQ) return null;

  // Shuffle options + remap correct ONCE per appearance (keyed by qIdx + base
  // identity). Re-renders from the timer don't change qIdx, so the memo stays
  // stable — no reshuffle mid-question. A fresh question (or refetch) gets a fresh
  // order. This shuffled clone drives both render AND processAnswer (via the ref).
  // shuffleOptions=false serves the choices exactly as authored (Journey's "In
  // order"). The ref is still populated the same way so processAnswer and the
  // render keep reading one identical object — only the ordering differs.
  if (shuffledQRef.current.qIdx !== qIdx || shuffledQRef.current.base !== baseQ) {
    const identity = (baseQ.options || []).map((_, i) => i);
    const { options, correct, order } = shuffleOptions
      ? shuffleQuestionOptions(baseQ.options || [], baseQ.correct)
      : { options: baseQ.options || [], correct: baseQ.correct, order: identity };
    // `order` is kept because picture options are stored per AUTHOR index.
    // Reading them by display position would hand the student picture A under
    // option C the moment the shuffle moved anything.
    shuffledQRef.current = { qIdx, base: baseQ, q: { ...baseQ, options, correct }, order: order || identity };
  }
  const q = shuffledQRef.current.q;
  // Picture options stay on the BASE question in author order; what is on
  // screen is derived. That way the 8-second poll, which patches the base, can
  // never disagree with what is rendered.
  const optionOrder = shuffledQRef.current.order || [];
  const baseOptionImages = normalizeOptionImages(shuffledQRef.current.base);
  const optionImageAt = (displayIdx) => baseOptionImages[optionOrder[displayIdx]] ?? null;

  // ── Explanation highlighting (per-user + official) ──────────────────────────
  const loggedIn = !!getToken();
  // Admin session (the admin password) enables developer mode. The server is the
  // real gate — this only decides whether the toggle/UI shows. `adminSession` is
  // state (above), so the in-game `?dev=1` unlock reflects immediately.
  // A granted moderator counts the same as an admin session for these controls.
  const isAdminSession = !!adminSession || isModerator;
  // Authoring OFFICIAL (global) highlights only when an admin has dev mode ON.
  const authoringOfficial = isAdminSession && devHlMode;
  // The toolbar is usable by logged-in students (private) and admins (official).
  const canHighlight = loggedIn || isAdminSession;

  function toggleDevHlMode() {
    setDevHlMode(prev => {
      const next = !prev;
      try { localStorage.setItem('mr_dev_highlight_mode', String(next)); } catch {}
      return next;
    });
  }

  // Comparison questions ("renal plasma flow, GFR, then filtration fraction")
  // render as a table instead of three prose answers that have to be held in
  // the head at once. Null for every ordinary question, which is most of them.
  // Plain calls, not hooks: this runs after the component's early returns, and
  // it has to see the options in the order they are DISPLAYED (they may have
  // been shuffled). Both are small string operations on five short strings.
  const optionTable = buildOptionTable(q?.question || '', (q?.options || []).map(stripLetterPrefix));
  // The author's "Columns:" line is instruction to the renderer, not part of
  // the question, so it never reaches the screen.
  const stemText = extractColumns(q?.question || '').stem;

  // Region-split (MANDATORY): explanation offsets and stem ('question') offsets live
  // in DIFFERENT visible-text spaces — mixing them would mis-anchor. Resolve each
  // against its own visible string (drift-resilient).
  const explVisibleText = q.explanation ? toVisibleText(q.explanation) : '';
  const stemVisibleText = q.question ? toStemVisibleText(q.question) : '';
  const explRows     = highlights.filter(h => (h.region || 'explanation') === 'explanation');
  const questionRows = highlights.filter(h => h.region === 'question');

  // Explanation: resolve + apply the per-user official/own/both visibility filter.
  const resolvedHighlights = resolveHighlights(explVisibleText, explRows);
  const displayHighlights = resolvedHighlights.filter(h => {
    if (hlVisibility === 'official') return h.scope === 'official';
    if (hlVisibility === 'own')      return h.scope === 'user';
    return true; // 'both'
  });

  // The summarised question: the stem reduced to what was emphasised, from
  // BOTH sources of bold — **markers** typed in, and official bold spans
  // authored over it. Derived rather than stored, so it cannot go stale
  // against a question that was edited.
  const summaryFragments = (study && summaryLayout !== 'off')
    ? stemSummaryFragments(q?.question || '', questionRows)
    : [];

  // Stem hints: official region='question'. Hidden unless "Show hints" is ON; the
  // dev-mode author always sees them (so they can author/verify).
  const resolvedStem = resolveHighlights(stemVisibleText, questionRows);
  const stemDisplayHighlights = (showHints || authoringOfficial) ? resolvedStem : [];

  // Create a highlight or format span in a given region. Format spans + question
  // hints are official (server gates to admin); explanation colour follows dev mode.
  function handleCreateHighlight(region, payload) {
    if (!q?.id) return;
    const token = getToken();
    const isFormat = payload.format != null;
    const official = isFormat || region === 'question' || authoringOfficial;
    if (official && !isAdminSession) return; // official authoring needs admin/moderator
    if (!official && !token) return;         // students need a token for their own
    const tmpId = `tmp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const optimistic = {
      id: tmpId, start: payload.start, end: payload.end,
      color: payload.color ?? null, format: payload.format ?? null, region,
      quote: payload.quote, prefix: payload.prefix, suffix: payload.suffix,
      created_at: new Date().toISOString(), scope: official ? 'official' : 'user',
    };
    setHighlights(hs => [...hs, optimistic]);
    // A live entry: the POST below fills in the real id, and an undo that
    // arrives first sets `cancelled` for it to honour.
    const undoEntry = {
      kind: 'highlight', region, tmpId, id: null, qid: q.id,
      scope: official ? 'official' : 'user', cancelled: false,
      label: isFormat
        ? `${payload.format === 'bold' ? 'Bold' : 'Italic'} undone`
        : 'Highlight undone',
    };
    undoStackRef.current.push(undoEntry);
    const headers = { 'Content-Type': 'application/json' };
    // Both when available — the server tries the password, then the JWT, so a
    // stale stored password can't lock out a genuine moderator.
    if (official && adminSession) headers['x-admin-password'] = adminSession;
    if (token) headers['Authorization'] = `Bearer ${token}`;
    const body = {
      start_offset: payload.start, end_offset: payload.end,
      region, scope: official ? 'official' : 'user',
      quote: payload.quote, prefix: payload.prefix, suffix: payload.suffix,
    };
    if (isFormat) body.format = payload.format; else body.color = payload.color;
    fetch(`${SERVER_URL}/api/questions/${encodeURIComponent(q.id)}/highlights`, {
      method: 'POST', headers, body: JSON.stringify(body),
    })
      .then(async (r) => {
        if (r.ok) return r.json();
        // Surface the server's reason instead of failing silently.
        let detail = `HTTP ${r.status}`;
        try { const e = await r.json(); detail = e.detail || e.error || detail; } catch {}
        console.error(`[highlight save] failed (${region}, ${isFormat ? `format=${payload.format}` : `color=${payload.color}`}):`, detail);
        // Say WHY on screen. The rollback below makes a failure look exactly
        // like "the highlight flashed and vanished", which is impossible to
        // diagnose from the game — a foreign-key rejection on a Journey/boss
        // question in particular has nothing to do with what the user did.
        setHlError(
          /foreign key/i.test(detail)
            ? 'Highlights aren’t enabled for this question type yet — run the explanation_highlights migration in schema.sql.'
            // The database still lists the original four colours; the colour
            // itself is fine, the constraint just has not been widened yet.
            : /color_check/i.test(detail)
              ? 'This colour isn’t allowed by the database yet — run the explanation_highlights colour migration at the end of schema.sql.'
              : `Couldn’t save highlight — ${detail}`
        );
        setTimeout(() => setHlError(''), 6000);
        return null;
      })
      .then(data => {
        if (data?.highlight) {
          undoEntry.id = data.highlight.id;
          if (undoEntry.cancelled) {
            // Undone while it was still saving. The row exists now, so it has
            // to be deleted rather than merely forgotten.
            setHighlights(hs => hs.filter(h => h.id !== tmpId && h.id !== undoEntry.id));
            const token2 = getToken();
            const h2 = {};
            if (official && adminSession) h2['x-admin-password'] = adminSession;
            if (token2) h2['Authorization'] = `Bearer ${token2}`;
            fetch(`${SERVER_URL}/api/questions/${encodeURIComponent(q.id)}/highlights/${encodeURIComponent(undoEntry.id)}`, {
              method: 'DELETE', headers: h2,
            }).catch(() => {});
            return;
          }
          setHighlights(hs => hs.map(h => (h.id === tmpId ? normalizeHighlightRow(data.highlight) : h)));
        } else {
          setHighlights(hs => hs.filter(h => h.id !== tmpId)); // roll back on failure
          // It never happened, so there is nothing to take back.
          undoStackRef.current = undoStackRef.current.filter(x => x !== undoEntry);
        }
      })
      .catch((err) => {
        console.error('[highlight save] network error:', err);
        setHlError('Couldn’t save highlight — network error.');
        setTimeout(() => setHlError(''), 6000);
        setHighlights(hs => hs.filter(h => h.id !== tmpId));
        undoStackRef.current = undoStackRef.current.filter(x => x !== undoEntry);
      });
  }

  function handleRemoveRange(region, start, end) {
    const token = getToken();
    const pool = region === 'question' ? stemDisplayHighlights : displayHighlights;
    const targets = pool.filter(
      h => h.start < end && h.end > start && !String(h.id).startsWith('tmp-')
    );
    const deletable = targets.filter(
      h => (h.scope === 'user' && token) || (h.scope === 'official' && isAdminSession)
    );
    if (!deletable.length) return;
    const ids = deletable.map(h => h.id);
    setHighlights(hs => hs.filter(h => !ids.includes(h.id)));
    // A highlight the selection only PARTLY covers is rebuilt from what is
    // left: the row itself has one range, so trimming means dropping it and
    // re-creating the piece before and/or after the erased part. Erasing three
    // words out of a paragraph used to take the whole paragraph with them.
    const visible = region === 'question' ? stemVisibleText : explVisibleText;
    const leftovers = [];
    deletable.forEach(h => {
      const headers = {};
      if (h.scope === 'official' && adminSession) headers['x-admin-password'] = adminSession;
      if (token) headers['Authorization'] = `Bearer ${token}`;
      fetch(`${SERVER_URL}/api/questions/${encodeURIComponent(q.id)}/highlights/${encodeURIComponent(h.id)}`, {
        method: 'DELETE', headers,
      }).catch(() => {});

      const piece = (from, to) => {
        // One character of highlight left behind is noise, not a remainder.
        if (to - from < 2) return;
        leftovers.push({
          start: from,
          end: to,
          color: h.color ?? undefined,
          format: h.format ?? undefined,
          ...captureContext(visible, from, to, 30),
        });
      };
      if (h.start < start) piece(h.start, start);
      if (h.end > end) piece(end, h.end);
    });
    // After the deletes are away, so a re-created piece cannot be caught by the
    // removal it came from.
    leftovers.forEach(p => handleCreateHighlight(region, p));
  }

  const pct = (timeLeft / defaultTimer) * 100;
  const tier = timeLeft > 10 ? 'green' : timeLeft > 5 ? 'yellow' : 'red';

  // Exam skin, explanation time expired, still unrated: the question is closed,
  // so the stem, the options and the explanation are all withdrawn and only the
  // rating row is left (see .uw-timeup in SoloGameMedworld.css). Hiding the
  // content — rather than trying to pin the scroll position — is what actually
  // makes it unreachable: the rating row is the LAST element on the page, so
  // there is no way to scroll it to the top and push the question off-screen,
  // and a scroll lock would still leave the stem sitting in view above it.
  const timeUpLock = medworldSkin && explanationExpired && !rated;

  // Both image endpoints now take EITHER the owner password or a moderator's
  // token, so holding admin permissions is enough — a moderator used to see the
  // slot render and then be told to go and find the owner password. The unlock
  // is only offered to someone who has neither credential.
  const canWriteImages = authoringOfficial && !!imageAuthHeaders();
  const needsImageUnlock = authoringOfficial && !imageAuthHeaders();
  const imageUnlockNotice = needsImageUnlock && (
    <button type="button" className="dev-imgslot-unlock" onClick={unlockDevMode}>
      🔑 Enter the admin password to add images
    </button>
  );

  return (
    <div className={`${screenClass}${timeUpLock ? ' uw-timeup' : ''}`} ref={screenRef}>
      {rfMode && <RapidFireDecor variant="game" />}
      {rfMode && rfFx && (
        <div key={rfFx.id} className={`rf-burst rf-burst--${rfFx.kind}`} aria-hidden="true">
          <span className="rf-burst-flash" />
          <span className="rf-burst-ring" />
          <span className="rf-burst-text">
            {rfFx.kind === 'correct' ? `+${rfFx.points}` : rfFx.kind === 'timeout' ? 'TIME!' : 'MISS'}
          </span>
          {rfFx.kind === 'correct' && rfFx.streak >= 2 && (
            <span className="rf-burst-combo">{rfFx.streak >= 3 ? '🔥 ' : ''}{rfFx.streak} STREAK</span>
          )}
        </div>
      )}
      {/* A cut is a write to the question bank, so it says so — and says
          when it did not land, rather than leaving the author to guess from
          text that reappears on the next question. */}
      {textCutMsg && (
        <div className={`sg-textcut sg-textcut--${textCutMsg.kind}`} role="status">
          {textCutMsg.text}
        </div>
      )}
      {resumed && (
        <div className="sg-resumed" role="status">
          Picked up where you left off — question {qIdx + 1}
        </div>
      )}
      {ratingErrorBanner}

      {/* Developer-mode unlock: only when ?dev=1 is in the URL and not yet unlocked.
          Lets an admin enable official-highlight authoring from any play tab. */}
      {devParam && !isAdminSession && (
        <button type="button" className="dev-hl-unlock" onClick={unlockDevMode}>
          🔧 Enable Developer Mode
        </button>
      )}
      {/* Fixed, so it is seen wherever on the page the selection was made. */}
      {hlError && <div className="hl-error-toast">{hlError}</div>}
      {/* Ctrl+Z said out loud. An undo that changes something off-screen —
          a highlight further up the explanation — would otherwise look like
          the key did nothing at all. */}
      {undoMsg && <div className="sg-undo-toast" role="status">↶ {undoMsg}</div>}
      {/* Skipping moves the screen on, so without a word it is hard to tell
          a skip from an accidental answer. Shares the undo toast's placement,
          which is already clear of the error toast below it. */}
      {skipNote && <div className="sg-undo-toast" role="status">⏭ {skipNote}</div>}
      {reportQ && (
        <ReportIssueDialog
          bank={reportBank}
          questionId={reportQ.id}
          subject={reportQ.subject}
          snippet={reportQ.snippet}
          // Skip only if the question it was opened on is still unanswered.
          skipping={reportQ.skipping && !revealedRef.current}
          onCancel={() => setReportQ(null)}
          onSent={() => {
            const skip = reportQ.skipping && !revealedRef.current;
            setReportQ(null);
            if (skip) handleSkipQuestion('Reported — skipped, not scored');
            else { setSkipNote('Reported — thanks, an admin will review it'); setTimeout(() => setSkipNote(''), 2000); }
          }}
        />
      )}
      {!study && (
        <div className="solo-topbar">
          {levelLabel && <span className="topbar-level-label">{levelLabel}</span>}
          <span className="topbar-round">Q {qIdx + 1}</span>
          <span className="topbar-score">🏅 {score} pts</span>
          <div className="lives-bar">
            {Array.from({ length: maxLives }, (_, k) => k + 1).map(i => (
              <span key={i} className={`heart-icon ${i > lives ? 'dead' : ''}`}>
                {i <= lives ? '❤️' : '🖤'}
              </span>
            ))}
          </div>
        </div>
      )}

      {!study && streak >= 2 && <div className="streak-badge">🔥 {streak} streak!</div>}

      {/* The exam skin is always the full-width sheet of the mockup: the
          explanation appears BELOW the item after answering rather than taking
          half the width while the stem is still being read. */}
      {/* The look-back itself: the earlier question, read-only, over the top of
          the live one. Read-only on purpose — it is a reminder, not a second
          attempt, so nothing here can change a score. */}
      {peekIdx !== null && questions[peekIdx] && (() => {
        const pq = questions[peekIdx];
        const log = answerLog[peekIdx] || {};
        return (
          <div className="jm-peek" onClick={() => setPeekIdx(null)}>
            <div className="jm-peek-card" onClick={e => e.stopPropagation()}>
              <div className="jm-peek-head">
                <span className="jm-peek-title">Question {peekIdx + 1}</span>
                <span className="jm-peek-clock" aria-live="polite">
                  back in {peekLeft}s
                </span>
                <button type="button" className="jm-peek-close" onClick={() => setPeekIdx(null)}>
                  Back to my question
                </button>
              </div>
              <div className="jm-peek-body">
                <div className="jm-peek-stem stem-text">{renderStem(pq.question)}</div>
                <ul className="jm-peek-options">
                  {(pq.options || []).map((opt, i) => {
                    const letter = String.fromCharCode(65 + i);
                    const isCorrect = letter === pq.correct;
                    const isYours = letter === log.label;
                    return (
                      <li
                        key={letter}
                        className={`jm-peek-opt${isCorrect ? ' is-correct' : ''}${isYours && !isCorrect ? ' is-yours' : ''}`}
                      >
                        <span className="jm-peek-letter">{letter}</span>
                        <span>{stripLetterPrefix(opt)}</span>
                        {isCorrect && <span className="jm-peek-tag">correct</span>}
                        {isYours && <span className="jm-peek-tag">you picked</span>}
                      </li>
                    );
                  })}
                </ul>
                <QuestionNotes bank={retireEndpoint} id={pq.id} question={pq} />
                {pq.explanation && (
                  <div className="jm-peek-expl">
                    <ExplanationText text={pq.explanation} />
                  </div>
                )}
              </div>
              <div className="jm-peek-foot">
                Your question is paused while you look.
              </div>
            </div>
          </div>
        );
      })()}

      {/* A figure, full size. Click anywhere or press Escape to put it back.
          The image is capped to the window rather than scaled up past its own
          resolution, so a small figure does not turn into a blurry poster. */}
      {zoomImg && (
        <div
          className="sg-zoom"
          role="dialog"
          aria-modal="true"
          aria-label={zoomImg.label}
          onClick={() => setZoomImg(null)}
        >
          {/* The picture's own pixel size, handed to the stylesheet so it
              can grow a small figure without blowing it up past the point
              where there is any detail left to see. */}
          <img
            className="sg-zoom-img"
            src={zoomImg.url}
            alt={zoomImg.label}
            onLoad={e => {
              const el = e.currentTarget;
              if (!el.naturalWidth || !el.naturalHeight) return;
              el.style.setProperty('--sg-nat-w', `${el.naturalWidth}px`);
              el.style.setProperty('--sg-nat-h', `${el.naturalHeight}px`);
            }}
          />
          <div className="sg-zoom-bar">
            <span>{zoomImg.label}</span>
            <button type="button" className="sg-zoom-close" onClick={() => setZoomImg(null)}>Close ✕</button>
          </div>
        </div>
      )}

      {/* Paused during the explanation: the explanation sits in its own pane
          beside or below the question, so the in-card overlay below would
          leave half the screen readable. This one covers the lot. */}
      {canPause && isPaused && revealed && (
        <div className="pause-overlay pause-overlay--full">
          <div className="pause-overlay-inner">
            <div className="pause-overlay-icon">⏸</div>
            <div className="pause-overlay-title">Paused</div>
            {explPaused && explPausedLeft > 0 && (
              <div className="pause-overlay-sub">{explPausedLeft}s left on the explanation</div>
            )}
            <button type="button" className="pause-resume-btn" onClick={togglePause}>
              ▶ Resume
            </button>
          </div>
        </div>
      )}

      {/* The question bank follows the same preference as everything else
          now. It used to be pinned to "below" — the menu offered the choice,
          because the menu is the study header's and the exam skin renders
          that header, but picking "right" did nothing. */}
      <div
        className="solo-body"
        data-expl-layout={study ? explLayout : undefined}
        data-opt-layout={study ? optLayout : undefined}
        data-summary-layout={study && summaryLayout !== 'off' ? summaryLayout : undefined}
      >
        {study && (
          <div className="study-header">
            <div className="shd-left">
              <div className="study-menu" ref={menuRef}>
                <button
                  className="shd-burger"
                  onClick={() => setMenuOpen(o => !o)}
                  title="Menu"
                  aria-expanded={menuOpen}
                >
                  ☰
                </button>
                {menuOpen && (
                  <div className="study-menu-panel">
                    <div className="smp-title">Explanation</div>
                    <button
                      className={`smp-opt ${explLayout === 'right' ? 'smp-active' : ''}`}
                      onClick={() => setLayout('right')}
                    >
                      Explanation: Right
                    </button>
                    <button
                      className={`smp-opt ${explLayout === 'below' ? 'smp-active' : ''}`}
                      onClick={() => setLayout('below')}
                    >
                      Explanation: Below
                    </button>
                    <div className="smp-title">Summary</div>
                    <button
                      className={`smp-opt ${summaryLayout === 'off' ? 'smp-active' : ''}`}
                      onClick={() => setSummaryMode('off')}
                    >
                      Summary: Off
                    </button>
                    <button
                      className={`smp-opt ${summaryLayout === 'replace' ? 'smp-active' : ''}`}
                      onClick={() => setSummaryMode('replace')}
                    >
                      Summary: Instead of the question
                    </button>
                    <button
                      className={`smp-opt ${summaryLayout === 'beside' ? 'smp-active' : ''}`}
                      onClick={() => setSummaryMode('beside')}
                    >
                      Summary: Beside the explanation
                    </button>
                    <div className="smp-title">Answers</div>
                    <button
                      className={`smp-opt ${optLayout === 'right' ? 'smp-active' : ''}`}
                      onClick={() => setOptionLayout('right')}
                    >
                      Answers: Right of question
                    </button>
                    <button
                      className={`smp-opt ${optLayout === 'below' ? 'smp-active' : ''}`}
                      onClick={() => setOptionLayout('below')}
                    >
                      Answers: Below question
                    </button>
                    <div className="smp-title">Highlights</div>
                    <button
                      className={`smp-opt ${hlVisibility === 'official' ? 'smp-active' : ''}`}
                      onClick={() => setHighlightVisibility('official')}
                    >
                      Official only
                    </button>
                    <button
                      className={`smp-opt ${hlVisibility === 'own' ? 'smp-active' : ''}`}
                      onClick={() => setHighlightVisibility('own')}
                    >
                      My own only
                    </button>
                    <button
                      className={`smp-opt ${hlVisibility === 'both' ? 'smp-active' : ''}`}
                      onClick={() => setHighlightVisibility('both')}
                    >
                      Both
                    </button>
                    <div className="smp-title">Question hints</div>
                    <button
                      className={`smp-opt ${showHints ? 'smp-active' : ''}`}
                      onClick={() => setShowHintsPref(true)}
                    >
                      Show hints
                    </button>
                    <button
                      className={`smp-opt ${!showHints ? 'smp-active' : ''}`}
                      onClick={() => setShowHintsPref(false)}
                    >
                      Hide hints
                    </button>
                    {isJourney && (
                      <>
                        <div className="smp-title">Theme</div>
                        <div className="jm-theme-grid">
                          {JOURNEY_THEMES.map(t => (
                            <button
                              key={t.id}
                              type="button"
                              className={`jm-theme-opt${jmTheme === t.id ? ' is-on' : ''}`}
                              onClick={() => pickJourneyTheme(t.id)}
                              aria-pressed={jmTheme === t.id}
                            >
                              <span className="jm-theme-chip" style={{ background: t.swatch[0] }} aria-hidden="true">
                                <i style={{ background: t.swatch[1] }} />
                                <b style={{ background: t.swatch[2] }} />
                              </span>
                              <span className="jm-theme-name">{t.name}</span>
                            </button>
                          ))}
                        </div>
                      </>
                    )}

                    <div className="smp-title">Music</div>
                    <button
                      className={`smp-opt ${musicOn ? 'smp-active' : ''}`}
                      onClick={() => setMusicPref(true)}
                    >
                      Music: On
                    </button>
                    <button
                      className={`smp-opt ${!musicOn ? 'smp-active' : ''}`}
                      onClick={() => setMusicPref(false)}
                    >
                      Music: Off
                    </button>
                  </div>
                )}
              </div>
              <div className="shd-meta">
                <span className="stb-count">Item {qIdx + 1} of {questions.length}</span>
                {isJourney && levelLabel && <span className="stb-id">{levelLabel}</span>}
                {medworldSkin && q?.id && <span className="stb-id">Question Id: {q.id}</span>}
              </div>
              {medworldSkin && (
                <button
                  type="button"
                  className={`uw-mark${marked.has(qIdx) ? ' is-marked' : ''}`}
                  onClick={() => setMarked(m => {
                    const next = new Set(m);
                    if (next.has(qIdx)) next.delete(qIdx); else next.add(qIdx);
                    return next;
                  })}
                  title="Mark this item for review"
                >
                  <span className="uw-mark-flag" aria-hidden="true">⚑</span>
                  Mark
                </button>
              )}
              {medworldSkin && reportBank && q?.id && (
                <button
                  type="button"
                  className="uw-mark qi-trigger"
                  onClick={() => setReportQ({
                    id: q.id,
                    subject: q.subject || subject || null,
                    snippet: String(q.question || '').replace(/<[^>]+>/g, ' '),
                    skipping: !revealed,
                  })}
                  title={revealed ? 'Report a problem with this question' : 'Faulty question (missing image, cut-off text…)? Report it and skip it — not scored'}
                >
                  ⚠ {revealed ? 'Report' : 'Report & skip'}
                </button>
              )}
            </div>
            <div className="shd-center">
              {!revealed && (
                <div className="timer-wrap">
                  <div className={`timer-number ${tier}`}>{timeLeft}s</div>
                  <div className="timer-track">
                    <div className={`timer-fill ${tier}`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              )}
            </div>
            <div className="shd-right">
              {/* No hearts in the exam skin — they would be lying, since a wrong
                  answer costs nothing here. End Block replaces them. */}
              {rfMode && (
                <div className="rf-hud" aria-label={`Score ${score}, streak ${streak}`}>
                  <span className="rf-hud-score"><small>Score</small><b key={score}>{score.toLocaleString()}</b></span>
                  <span className={`rf-hud-streak${streak >= 3 ? ' is-hot' : ''}`} title={`${streak} in a row`}>
                    <span aria-hidden="true">{streak >= 3 ? '🔥' : '⚡'}</span><b key={streak}>{streak}</b>
                  </span>
                </div>
              )}
              {medworldSkin ? (
                <button type="button" className="uw-endblock" onClick={() => setShowEndBlockConfirm(true)} title={uwaReview ? 'End this review' : 'End this block'}>
                  <span className="uw-endblock-icon" aria-hidden="true">⬢</span>
                  {uwaReview ? 'End Review' : 'End Block'}
                </button>
              ) : (
                <>
                  {streak >= 2 && (
                    <span className="study-streak-pill" title={`${streak} in a row`}>
                      <span className="ssp-flame">🔥</span>{streak}
                    </span>
                  )}
                  <div className="lives-bar">
                    {Array.from({ length: maxLives }, (_, k) => k + 1).map(i => (
                      <span key={i} className={`heart-icon ${i > lives ? 'dead' : ''}`}>
                        {i <= lives ? '❤️' : '🖤'}
                      </span>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* End Block confirm — live remaining-today is uwaRemainingToday (the
            adventure's daily pace still owed as of this block's START) minus
            what THIS block has answered so far, so it stays accurate as the
            block plays without another server round trip. */}
        {medworldSkin && showEndBlockConfirm && (
          <div className="uw-endblock-overlay" onClick={() => setShowEndBlockConfirm(false)}>
            <div className="uw-endblock-card" onClick={e => e.stopPropagation()}>
              <h3 className="uw-endblock-title">{uwaReview ? 'End this review?' : 'End this block?'}</h3>
              <p className="uw-endblock-msg">
                {(() => {
                  // A review pass never touches the daily pace (uwaReview skips
                  // postQuestionSeen entirely), so the remaining-today math
                  // below would be true but misleading here — say so plainly
                  // instead, echoing the "doesn't count" guarantee the pile
                  // picker already promises.
                  if (uwaReview) {
                    return "Reviewing doesn't count toward today's pace or your overall progress — end whenever you like.";
                  }
                  const remaining = Math.max(0, uwaRemainingToday - answeredCountRef.current);
                  if (remaining === 0) {
                    return "You've already hit today's goal — nice work! Ending now won't change that.";
                  }
                  return uwaCompletionLabel
                    ? <>You'll have <strong>{remaining}</strong> question{remaining === 1 ? '' : 's'} left today to stay on pace to finish by <strong>{uwaCompletionLabel}</strong>.</>
                    : <>You'll have <strong>{remaining}</strong> question{remaining === 1 ? '' : 's'} left to hit today's goal.</>;
                })()}
              </p>
              <div className="uw-endblock-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowEndBlockConfirm(false)}>
                  Keep Going
                </button>
                <button type="button" className="btn-start uw-endblock-confirm-btn" onClick={confirmEndBlock}>
                  {uwaReview ? 'End Review' : 'End Block'}
                </button>
              </div>
            </div>
          </div>
        )}

        {!study && !revealed && (
          <div className="timer-wrap">
            <div className={`timer-number ${tier}`}>{timeLeft}s</div>
            <div className="timer-track">
              <div className={`timer-fill ${tier}`} style={{ width: `${pct}%` }} />
            </div>
          </div>
        )}

        <div className="question-card">
          {/* Look back at the question before this one (Journey only), for ten
              seconds. Offered from the second question onwards, and only once
              that previous question has actually been answered. */}
          {isJourney && qIdx > 0 && peekIdx === null && answerLog[qIdx - 1] && (
            <button
              type="button"
              className="jm-peek-btn"
              onClick={() => setPeekIdx(qIdx - 1)}
              title="Look at the previous question for 10 seconds — your timer pauses"
            >
              ← Last question · 10s
            </button>
          )}
          {/* Pause (Training + Journey only, during the question countdown). NON-STUDY:
              in-flow, right-aligned above the stem so it never overlaps the question.
              STUDY: rendered in the footer between the prev/next arrows (below). */}
          {!study && canPause && !revealed && !isPaused && (
            <button
              type="button"
              className="pause-btn"
              style={{ position: 'static', display: 'block', width: 'fit-content', marginLeft: 'auto', marginBottom: '10px' }}
              onClick={() => setIsPaused(true)}
              title="Pause"
            >
              ⏸ Pause
            </button>
          )}
          {/* Pause overlay — covers stem + options so you can't read/answer while paused */}
          {/* The exam layout's card is a narrow centred column, so an overlay
              inside it reads as off-centre against a footer that spans the
              page: there the paused screen covers the window instead. */}
          {canPause && isPaused && !revealed && (
            <div className={`pause-overlay${medworldSkin ? ' pause-overlay--full' : ''}`}>
              <div className="pause-overlay-inner">
                <div className="pause-overlay-icon">⏸</div>
                <div className="pause-overlay-title">Paused</div>
                <button
                  type="button"
                  className="pause-resume-btn"
                  onClick={() => setIsPaused(false)}
                >
                  ▶ Resume
                </button>
              </div>
            </div>
          )}
          {/* 'replace' swaps the stem for its summary. The full question is
              one tap away and comes back by itself on the next question — a
              summary that turns out to be missing the one detail you needed
              must not be a dead end. */}
          {study && summaryLayout === 'replace' && !showFullStem ? (
            <div className="sg-summary sg-summary--inline">
              <div className="sg-summary-head">
                <span className="sg-summary-label">Summary</span>
                <button
                  type="button"
                  className="sg-summary-toggle"
                  onClick={() => setShowFullStem(true)}
                >
                  Show the full question
                </button>
              </div>
              {summaryFragments.length ? (
                <ul className="sg-summary-list">
                  {summaryFragments.map((f, i) => <li key={i}>{f}</li>)}
                </ul>
              ) : (
                <>
                  <p className="sg-summary-empty">
                    Nothing is marked in bold on this question, so there is nothing to
                    summarise. Showing the full question instead.
                  </p>
                  <div className="stem-text" ref={stemContainerRef}>
                    {renderStem(stemText, { highlights: stemDisplayHighlights })}
                  </div>
                </>
              )}
            </div>
          ) : (
            <>
              {study && summaryLayout === 'replace' && showFullStem && (
                <button
                  type="button"
                  className="sg-summary-toggle sg-summary-toggle--back"
                  onClick={() => setShowFullStem(false)}
                >
                  ← Back to the summary
                </button>
              )}
              <div className="stem-text" ref={stemContainerRef}>
                {renderStem(stemText, { highlights: stemDisplayHighlights })}
              </div>
            </>
          )}
          {/* Stem hint authoring toolbar — admin + dev mode only; official region='question'.
              v1 rejects selections that touch a lab box or table (prose-only authoring). */}
          {authoringOfficial && (
            <ExplanationHighlightToolbar
              containerRef={stemContainerRef}
              highlights={stemDisplayHighlights}
              onCreate={(p) => handleCreateHighlight('question', p)}
              onRemoveRange={(s, e) => handleRemoveRange('question', s, e)}
              onDeleteText={canWriteImages ? ((s, e, v) => cutQuestionText('question', s, e, v)) : null}
              onUnformat={canWriteImages ? ((s, e, v) => unformatQuestionText('question', s, e, v)) : null}
              allowFormat={true}
              rejectSelector=".lab-values-box, .stem-table"
            />
          )}
          {/* The question's sound. Above the figures and below the stem: it is
              part of the question, and a player who has to hear it should not
              have to go looking past the pictures for it. The browser's own
              controls rather than ours — scrubbing a murmur back and forth is
              exactly what they are for, and a custom bar would be a worse one. */}
          {stemAudio && (
            <div className="sg-stem-audio">
              <span className="sg-stem-audio-label" aria-hidden="true">🔊 Listen</span>
              {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
              <audio className="sg-stem-audio-el" src={stemAudio} controls preload="metadata" />
              {canWriteImages && (
                <button
                  type="button"
                  className="sg-stem-audio-del"
                  title="Take the audio off this question"
                  disabled={audioBusy}
                  onClick={() => saveStemAudio(null, q?.id)}
                >
                  ✕
                </button>
              )}
            </div>
          )}
          {canWriteImages && (
            <div className="sg-audio-slot">
              <input
                ref={audioInputRef}
                type="file"
                accept="audio/*"
                hidden
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  e.target.value = '';
                  if (file) uploadStemAudio(file, q?.id);
                }}
              />
              <button
                type="button"
                className="sg-audio-btn"
                disabled={audioBusy}
                onClick={() => { setImgArmHold(true); audioInputRef.current?.click(); }}
              >
                {audioBusy ? '⏳ Uploading…' : stemAudio ? '🔊 Replace audio' : '🔊 Attach audio'}
              </button>
              {audioMsg && (
                <span className={`sg-audio-msg is-${audioMsg.kind}`}>{audioMsg.text}</span>
              )}
            </div>
          )}

          {/* Every figure on the stem, not just the first. A question with one
              renders exactly as it always did; the list is what makes a second
              possible at all. */}
          {stemImages.map((src, i) => (
            <div
              key={src}
              className={`game-question-image${canWriteImages ? ' is-editable' : ''}${stemImgFailed === src ? ' is-broken' : ''}`}
            >
              {stemImgFailed === src ? (
                <span className="sg-stem-img-gone">This picture didn&apos;t load</span>
              ) : (
                <img
                  src={src}
                  alt={stemImages.length > 1 ? `Question figure ${i + 1}` : 'Question'}
                  className="sg-zoomable"
                  title="Click to enlarge"
                  style={{maxWidth:'100%', maxHeight:'300px', borderRadius:'8px', margin:'12px auto', display:'block'}}
                  onClick={() => setZoomImg({
                    url: src,
                    label: stemImages.length > 1 ? `Question figure ${i + 1}` : 'Question figure',
                  })}
                  onError={e => {
                    if (canWriteImages) setStemImgFailed(src);
                    else e.target.style.display = 'none';
                  }}
                />
              )}
              {stemImages.length > 1 && (
                <span className="sg-stem-img-n" aria-hidden="true">{i + 1}</span>
              )}
              {canWriteImages && (
                <button
                  type="button"
                  className="rr-expl-img-del sg-stem-img-del"
                  title={stemImages.length > 1
                    ? `Take figure ${i + 1} off the question`
                    : 'Take this picture off the question'}
                  onClick={(e) => {
                    e.stopPropagation();
                    saveStemImages(stemImages.filter((_, n) => n !== i), q?.id);
                  }}
                >
                  ✕
                </button>
              )}
            </div>
          ))}
          {needsImageUnlock && imageUnlockNotice}
          {canWriteImages && (
            <DevImageSlot
              field="image_url"
              label="Stem"
              qid={q?.id}
              armed={devImgArmed.field === 'image_url'}
              busy={devImgBusy === 'image_url'}
              message={devImgMsg?.field === 'image_url' ? devImgMsg : null}
              currentUrl={q?.image_url}
              onArm={() => { setDevImgArmed({ field: 'image_url', qid: q?.id ?? null }); setImgArmHold(true); }}
              onFile={uploadDevImage}
              reusable={reusableDevImages}
              onReuse={saveDevImage}
              libraryName={medworldSkin ? 'subject' : 'chapter'}
              onPickingChange={onImgPickingChange}
              holding={devImgHolding}
              onResume={() => { setImgArmHold(false); setImgPicking({}); }}
            />
          )}
          {/* Add ANOTHER figure. Only once there is one to add to — on an empty
              stem the slot above is the one to use, and two empty slots side
              by side is a choice nobody wants to make. */}
          {canWriteImages && stemImages.length > 0 && stemImages.length < MAX_STEM_IMAGES && (
            <DevImageSlot
              field={STEM_IMAGE_ADD}
              label={`Stem · add figure ${stemImages.length + 1}`}
              qid={q?.id}
              armed={devImgArmed.field === STEM_IMAGE_ADD}
              busy={devImgBusy === STEM_IMAGE_ADD}
              message={devImgMsg?.field === STEM_IMAGE_ADD ? devImgMsg : null}
              currentUrl={null}
              onArm={() => { setDevImgArmed({ field: STEM_IMAGE_ADD, qid: q?.id ?? null }); setImgArmHold(true); }}
              onFile={uploadDevImage}
              reusable={reusableDevImages}
              onReuse={saveDevImage}
              libraryName={medworldSkin ? 'subject' : 'chapter'}
              onPickingChange={onImgPickingChange}
              holding={devImgHolding}
              onResume={() => { setImgArmHold(false); setImgPicking({}); }}
            />
          )}

          {/* Calculator button - appears below question */}
          <button
            className="calculator-toggle-btn"
            onClick={() => setShowCalculator(!showCalculator)}
            title="Toggle Calculator"
          >
            🧮 {showCalculator ? 'Hide' : 'Show'} Calculator
          </button>

          {/* Lab Values button - sits alongside the calculator button */}
          <button
            className="lab-values-toggle-btn"
            onClick={() => setShowLabValues(s => !s)}
            title="Toggle Lab Values"
          >
            🧪 {showLabValues ? 'Hide' : 'Show'} Lab Values
          </button>

          {/* Calculator inline - between question and answers on mobile */}
          {showCalculator && <Calculator onClose={() => setShowCalculator(false)} />}

          <div
            className={`options${optionTable ? ' options--table' : ''}`}
            style={optionTable ? { '--opt-cols': optionTable.rows[0].length } : undefined}
          >
            {/* Column headers, once, above the rows. Written by the author as
                "Columns: RPF | GFR | FF", or read out of the stem itself —
                either "listed as A, B, then C" or "…A, B and C, in that
                order". A table is only built when these are known: a row of
                bare arrows under no headings cannot be read at all. */}
            {optionTable?.headers && (
              <div className="opt-thead" aria-hidden="true">
                <span className="opt-label" />
                {optionTable.headers.map((h, i) => (
                  <span className="opt-col" key={i} title={h.full}>{h.short}</span>
                ))}
              </div>
            )}
            {q.options.map((opt, i) => {
              const label = LABELS[i];
              const isMine = selected === label;
              // Compare letter to letter (q.correct is now "A", "B", "C"...)
              const isRight = revealed && label === q.correct;
              const isWrong = revealed && isMine && label !== q.correct;
              const cells = optionTable?.rows[i];
              const isCrossed = crossed.has(label);
              // A picture option. Null for the ordinary kind, which is all of
              // them until an author attaches one.
              const optImg = optionImageAt(i);
              const optText = stripLetterPrefix(opt);
              return (
                <div className={`sg-optwrap${optImg ? ' has-img' : ''}${optImgOpen === i ? ' is-imgopen' : ''}`} key={i}>
                <button
                  className={['option-btn', isMine ? 'selected' : '', isRight ? 'correct' : '', isWrong ? 'wrong' : '', isCrossed ? 'is-crossed' : ''].join(' ')}
                  // A struck-out option cannot be answered by accident: the
                  // first click on one takes the line off again.
                  onClick={() => (isCrossed ? toggleCrossed(label) : processAnswer(label))}
                  // Right-click is how this is done in the real thing.
                  onContextMenu={(e) => { if (!revealed) { e.preventDefault(); toggleCrossed(label); } }}
                  disabled={revealed}
                >
                  <span className="opt-label">{label}</span>
                  {cells ? (
                    // The arrow is what the eye compares down a column; the
                    // words it came from stay readable to screen readers and
                    // on hover, so nothing is lost by the shorthand.
                    // The arrow is what the eye compares down a column; the
                    // word underneath is the answer itself. Both are shown —
                    // the exams print the words, and an arrow alone asks the
                    // reader to hold a key in their head. The word is dropped
                    // only when the author wrote an arrow in the first place,
                    // where repeating it would be noise.
                    cells.map((c, ci) => (
                      <span className="opt-col" key={ci} title={c.text}>
                        <span className="opt-arrow" aria-hidden="true">{c.arrow}</span>
                        {c.text && c.text !== c.arrow
                          ? <span className="opt-word">{c.text}</span>
                          : <span className="sr-only">{c.text}</span>}
                      </span>
                    ))
                  ) : optImg ? (
                    // The text is KEPT beside the picture: it is what a screen
                    // reader reads out and what the explanation refers to. An
                    // option with no text shows the picture alone.
                    <span className="opt-text opt-text--img">
                      <img
                        className="opt-img sg-zoomable"
                        src={optImg}
                        alt={optText ? `Option ${label}: ${optText}` : `Option ${label}`}
                        title="Click to enlarge"
                        onClick={(e) => {
                          // Enlarging must not answer the question.
                          e.stopPropagation();
                          setZoomImg({ url: optImg, label: `Option ${label}` });
                        }}
                        onError={(e) => { e.target.style.display = 'none'; }}
                      />
                      {optText && <span className="opt-imgtext">{optText}</span>}
                    </span>
                  ) : (
                    <span className="opt-text">{optText}</span>
                  )}
                  {/* The control, for anyone not reaching for right-click —
                      and the only way to do it on a phone. */}
                  {!revealed && (
                    <span
                      role="button"
                      tabIndex={0}
                      className="opt-cross"
                      aria-label={`${isCrossed ? 'Restore' : 'Cross out'} option ${label}`}
                      aria-pressed={isCrossed}
                      title={isCrossed ? 'Bring this option back' : 'Cross this option out'}
                      onClick={(e) => { e.stopPropagation(); toggleCrossed(label); }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          e.stopPropagation();
                          toggleCrossed(label);
                        }
                      }}
                    >
                      {isCrossed ? '↺' : '✕'}
                    </span>
                  )}
                </button>
                {/* The author's controls sit OUTSIDE the option button — a
                    button inside a button is invalid, and more to the point a
                    click meant for the picture slot would answer the question.
                    Only an admin/moderator in dev mode sees any of this. */}
                {canWriteImages && (optImgOpen === i ? (
                  <div className="sg-optimg-tools">
                    {optImg && (
                      <button
                        type="button"
                        className="rr-expl-img-del sg-optimg-del"
                        title={`Take the picture off option ${label}`}
                        onClick={() => saveDevImage(optionImageField(i), null, q?.id)}
                      >
                        ✕
                      </button>
                    )}
                    <DevImageSlot
                      field={optionImageField(i)}
                      label={`Option ${label}`}
                      qid={q?.id}
                      armed={devImgArmed.field === optionImageField(i)}
                      busy={devImgBusy === optionImageField(i)}
                      message={devImgMsg?.field === optionImageField(i) ? devImgMsg : null}
                      currentUrl={optImg}
                      onArm={() => { setDevImgArmed({ field: optionImageField(i), qid: q?.id ?? null }); setImgArmHold(true); }}
                      onFile={uploadDevImage}
                      reusable={reusableDevImages}
                      onReuse={saveDevImage}
                      libraryName={medworldSkin ? 'subject' : 'chapter'}
                      onPickingChange={onImgPickingChange}
                      holding={devImgHolding}
                      onResume={() => { setImgArmHold(false); setImgPicking({}); }}
                    />
                    <button
                      type="button"
                      className="sg-optimg-close"
                      title="Close the picture slot"
                      onClick={() => { setOptImgOpen(null); setImgArmHold(false); setImgPicking({}); }}
                    >
                      ✕
                    </button>
                  </div>
                ) : (
                  // Collapsed: one small button at the end of the option row.
                  // Opening it also ARMS it, so Ctrl+V works the moment it is
                  // open rather than needing a second click on the bar.
                  <button
                    type="button"
                    className={`sg-optimg-btn${optImg ? ' has-img' : ''}`}
                    title={optImg
                      ? `Option ${label} has a picture — click to change or remove it`
                      : `Add a picture to option ${label}`}
                    aria-label={optImg
                      ? `Change the picture on option ${label}`
                      : `Add a picture to option ${label}`}
                    onClick={() => {
                      setOptImgOpen(i);
                      setDevImgArmed({ field: optionImageField(i), qid: q?.id ?? null });
                      setImgArmHold(true);
                    }}
                  >
                    {optImg ? '🖼' : '📷'}
                  </button>
                ))}
                </div>
              );
            })}
          </div>
        </div>

        {study && revealed && (
          <div className={`study-result-strip ${selected === q.correct ? 'is-correct' : 'is-wrong'}`}>
            <span className="srs-mark">{selected === q.correct ? '✓ Correct' : '✗ Incorrect'}</span>
            {timeSpent != null && <span className="srs-time">Time spent: {timeSpent}s</span>}
            {/* Reuses rr-skip-btn so every skin's existing theming (base/Journey/
                Medworld) applies for free; .srs-next-btn only adds the push to the
                far right (the strip is already a flex row in every skin). Same
                handler as the button below the explanation — this is just a
                closer way to reach it without scrolling past the explanation
                first. Omitted in the exam skin: rating (below the explanation)
                is the only way to advance there, so a shortcut past it would
                defeat the point. */}
            {!medworldSkin && (
              <button className="rr-skip-btn srs-next-btn" onClick={handleSkip}>Next Question →</button>
            )}
          </div>
        )}

        {study && !revealed && (
          <div className="study-expl-placeholder">Answer to reveal the explanation</div>
        )}

        {/* The summary as its own pane. Placed by the grid in study.css, which
            only gives it a column when the window is wide enough to carry one
            — this is the long-monitor layout, and on anything narrower it
            falls in under the explanation rather than squeezing both. */}
        {study && summaryLayout === 'beside' && (
          <aside className="sg-summary sg-summary--pane" aria-label="Question summary">
            <div className="sg-summary-head">
              <span className="sg-summary-label">Summary</span>
            </div>
            {summaryFragments.length ? (
              <ul className="sg-summary-list">
                {summaryFragments.map((f, i) => <li key={i}>{f}</li>)}
              </ul>
            ) : (
              <p className="sg-summary-empty">
                Nothing is marked in bold on this question yet.
              </p>
            )}
          </aside>
        )}

        {revealed && (
          <div className={`round-result ${selected === q.correct ? 'correct-bg' : 'wrong-bg'}`}>
            <div className="rr-header">
              <span className="rr-icon">{selected === q.correct ? '✅' : '❌'}</span>
              <span className={`rr-label ${selected === q.correct ? 'correct' : 'wrong'}`}>
                {selected === null
                  ? "TIME'S UP!"
                  : selected === q.correct
                    ? `CORRECT! +${100 + bonusPoints} pts`
                    : 'WRONG!'}
              </span>
            </div>
            <div className="rr-explanation">
              <strong>Correct answer: {q.correct}. {stripLetterPrefix(q.options[q.correct.charCodeAt(0) - 65])}</strong>
              {!hideExplanations && (
                <ExplanationText
                  text={q.explanation}
                  highlights={displayHighlights}
                  containerRef={explContainerRef}
                  images={explImages
                    .map((img, i) => ({ img, i }))
                    .sort((a, b) => (a.img.pos - b.img.pos) || (a.i - b.i))
                    .map(({ img, i }, n) => ({
                    key: `${img.url}-${i}`,
                    at: img.pos,
                    node: (
                      <span
                        className={`rr-expl-img-wrap${canWriteImages ? ' is-movable' : ''}${dragImgIdx === i ? ' is-dragging' : ''}`}
                        draggable={canWriteImages}
                        onDragStart={(e) => {
                          if (!canWriteImages) return;
                          setDragImgIdx(i);
                          e.dataTransfer.effectAllowed = 'move';
                          // Firefox needs something on the transfer or the drag
                          // never starts.
                          try { e.dataTransfer.setData('text/plain', 'explanation-image'); } catch { /* ignore */ }
                        }}
                        onDragEnd={() => setDragImgIdx(null)}
                        title={canWriteImages ? 'Drag me anywhere in the explanation' : undefined}
                      >
                        <img
                          src={img.url}
                          alt={explImages.length > 1 ? `Explanation figure ${n + 1}` : 'Explanation'}
                          className="rr-explanation-img sg-zoomable"
                          title="Click to enlarge"
                          onClick={() => {
                            if (dragImgIdx !== null) return;
                            setZoomImg({
                              url: img.url,
                              label: explImages.length > 1
                                ? `Explanation figure ${n + 1} of ${explImages.length}`
                                : 'Explanation figure',
                            });
                          }}
                          onError={e => { e.target.style.display = 'none'; }}
                        />
                        {/* Which picture this is, once there is more than one —
                            otherwise the explanation refers to "the figure" and
                            nobody can tell which. */}
                        {explImages.length > 1 && (
                          <span className="rr-expl-img-num">Figure {n + 1}</span>
                        )}
                        {canWriteImages && <span className="rr-expl-img-grip" aria-hidden="true">⠿ drag</span>}
                        {canWriteImages && (
                          <button
                            type="button"
                            className="rr-expl-img-del"
                            title="Take this picture off the explanation"
                            onClick={(e) => {
                              e.stopPropagation();
                              saveExplImages(explImages.filter((_, k) => k !== i), q?.id);
                            }}
                          >
                            ✕
                          </button>
                        )}
                      </span>
                    ),
                  }))
                  }
                  renderGap={canWriteImages && dragImgIdx !== null ? (i) => (
                    <span
                      className="rr-expl-drop"
                      onDragOver={(e) => { e.preventDefault(); e.currentTarget.classList.add('is-over'); }}
                      onDragLeave={(e) => e.currentTarget.classList.remove('is-over')}
                      onDrop={(e) => {
                        e.preventDefault();
                        e.currentTarget.classList.remove('is-over');
                        const moved = dragImgIdx;
                        setDragImgIdx(null);
                        const img = explImages[moved];
                        if (!img || img.pos === i) return;
                        saveExplImages(
                          explImages.map((it, k) => (k === moved ? { ...it, pos: i } : it)),
                          q?.id,
                        );
                      }}
                    >
                      Drop the picture here
                    </span>
                  ) : null}
                />
              )}
              {!hideExplanations && <QuestionNotes bank={retireEndpoint} id={q.id} question={q} />}
              {!hideExplanations && canHighlight && (
                <ExplanationHighlightToolbar
                  containerRef={explContainerRef}
                  highlights={displayHighlights}
                  onCreate={(p) => handleCreateHighlight('explanation', p)}
                  onRemoveRange={(s, e) => handleRemoveRange('explanation', s, e)}
                  onDeleteText={(authoringOfficial && canWriteImages)
                    ? ((s, e, v) => cutQuestionText('explanation', s, e, v))
                    : null}
                  onUnformat={(authoringOfficial && canWriteImages)
                    ? ((s, e, v) => unformatQuestionText('explanation', s, e, v))
                    : null}
                  allowFormat={authoringOfficial}
                />
              )}
              {/* A signed-in user who was told they have admin, but whom the
                  server does not see as a moderator, gets the actual reason.
                  Highlights still work for them — privately — which is what
                  made this so hard to tell apart from being broken. */}
              {!hideExplanations && !isAdminSession && loggedIn && modReason && modReason !== 'not_granted' && (
                <p className="dev-hl-why" role="status">
                  {modReason === 'missing_column'
                    ? 'Your highlights are saving as private ones. Official highlights need the users.is_admin column, which is missing from the database — run the moderator block in server/schema.sql.'
                    : 'Your highlights are saving as private ones. The server could not read your permissions just now.'}
                </p>
              )}
              {!hideExplanations && isAdminSession && (
                <div className="dev-hl-bar">
                  <span className="dev-hl-bar-label">🛠️ Developer Mode</span>
                  <button
                    type="button"
                    className={`dev-hl-toggle ${authoringOfficial ? 'on' : ''}`}
                    onClick={toggleDevHlMode}
                    title="Toggle developer mode: author OFFICIAL (global) highlights vs personal"
                  >
                    {authoringOfficial
                      ? '✏️ ON — new highlights are OFFICIAL (everyone sees them)'
                      : '👤 OFF — new highlights are personal · tap to author OFFICIAL'}
                  </button>
                </div>
              )}
              {isAdminSession && (
                <div className="mod-retire-bar">
                  {retireState === 'done' ? (
                    <span className="mod-retire-done">
                      ✅ Pulled from circulation — it will not be served again. Restore it from
                      the admin Permissions tab if that was a mistake.
                    </span>
                  ) : (
                    <>
                      <button
                        type="button"
                        className="mod-retire-btn"
                        disabled={retireState === 'saving'}
                        onClick={() => retireQuestion(q.id)}
                        title="Pull this question out of circulation for review"
                      >
                        {retireState === 'saving' ? 'Removing…' : '🚫 Flag as a bad question'}
                      </button>
                      {retireError && <span className="mod-retire-err">Couldn&apos;t remove it — {retireError}</span>}
                    </>
                  )}

                  {/* The softer flag: this question is worth answering, it just
                      wants an edit. Keeping it in play is the whole point —
                      retiring a question over a typo costs students the
                      question to save an author a scroll. */}
                  {needsUpdateState === 'done' ? (
                    <span className="mod-needsup-done">
                      ✏️ Flagged for an update — it stays in play, and shows up in the
                      admin Question Manager under “Needs an update”.
                    </span>
                  ) : (
                    <>
                      <button
                        type="button"
                        className="mod-needsup-btn"
                        disabled={needsUpdateState === 'saving'}
                        onClick={() => flagNeedsUpdate(q.id)}
                        title="Mark this question as wanting an edit, without taking it out of circulation"
                      >
                        {needsUpdateState === 'saving' ? 'Flagging…' : '✏️ Needs an update'}
                      </button>
                      {q?.needs_update_at && needsUpdateState !== 'done' && (
                        <span className="mod-needsup-already">Already flagged</span>
                      )}
                      {needsUpdateError && (
                        <span className="mod-retire-err">Couldn&apos;t flag it — {needsUpdateError}</span>
                      )}
                    </>
                  )}
                </div>
              )}
              {needsImageUnlock && imageUnlockNotice}
              {canWriteImages && (
                <DevImageSlot
                  field="explanation_image_url"
                  label={explImages.length > 1 ? 'Explanation · figure 1' : 'Explanation'}
                  qid={q?.id}
                  armed={devImgArmed.field === 'explanation_image_url'}
                  busy={devImgBusy === 'explanation_image_url'}
                  message={devImgMsg?.field === 'explanation_image_url' ? devImgMsg : null}
                  currentUrl={explImages[0]?.url}
                  onArm={() => { setDevImgArmed({ field: 'explanation_image_url', qid: q?.id ?? null }); setImgArmHold(true); }}
                  onFile={uploadDevImage}
                  reusable={reusableDevImages}
                  onReuse={saveDevImage}
                  libraryName={medworldSkin ? 'subject' : 'chapter'}
                  onPickingChange={onImgPickingChange}
                  holding={devImgHolding}
                  onResume={() => { setImgArmHold(false); setImgPicking({}); }}
                />
              )}
              {/* A second slot that ADDS rather than replaces, so an
                  explanation can carry several figures. Only once it has one —
                  with none, the slot above is the way in. */}
              {canWriteImages && explImages.length > 0 && explImages.length < MAX_EXPLANATION_IMAGES && (
                <DevImageSlot
                  field={EXPL_IMAGE_ADD}
                  label={`Add figure ${explImages.length + 1}`}
                  qid={q?.id}
                  armed={devImgArmed.field === EXPL_IMAGE_ADD}
                  busy={devImgBusy === EXPL_IMAGE_ADD}
                  message={devImgMsg?.field === EXPL_IMAGE_ADD ? devImgMsg : null}
                  onArm={() => { setDevImgArmed({ field: EXPL_IMAGE_ADD, qid: q?.id ?? null }); setImgArmHold(true); }}
                  onFile={uploadDevImage}
                  reusable={reusableDevImages}
                  onReuse={saveDevImage}
                  libraryName={medworldSkin ? 'subject' : 'chapter'}
                  onPickingChange={onImgPickingChange}
                  holding={devImgHolding}
                  onResume={() => { setImgArmHold(false); setImgPicking({}); }}
                />
              )}
            </div>
            {!hideExplanations && q.why_others_wrong && (
              <div className="why-wrong-box">
                <div className="why-wrong-header">
                  <span className="why-wrong-icon">❌</span>
                  <h4 className="why-wrong-title">Why Are The Other Options Wrong?</h4>
                </div>
                <div className="explanation-rich why-wrong-content">
                  {parseRichText(q.why_others_wrong)}
                </div>
              </div>
            )}
            {/* Exam skin: rating replaces the Next button entirely — picking a
                rating IS the advance action (rate()), same as HY Flashcards.
                An unrated question also never auto-advances (doAdvance's own
                guard), so this row is the only way off the screen. */}
            {medworldSkin ? (
              <div
                ref={rateRowRef}
                className={`uw-rate-row${explanationExpired && !rated ? ' uw-rate-row--due' : ''}`}
                role="group"
                aria-label="Rate your recall"
              >
                <div className="uw-rate-head">
                  <p className="uw-rate-prompt" aria-live="polite">
                    {rated
                      ? '✓ Rated — advancing…'
                      : explanationExpired
                        ? '⏱ Time’s up — rate your recall to continue'
                        : 'Rate your recall to continue'}
                  </p>
                  {/* Hold the explanation countdown. Long explanations were
                      running out mid-read, and the deadline closes the question.
                      Pointless once it has fired or the question is rated, so it
                      goes away then rather than sitting there inert. */}
                  {/* Keep it for later. Deliberately up here with Pause and
                      NOT among the rating buttons below: it is not a judgement
                      about what you know, it does not advance the question, and
                      putting it in that row would make it look like a sixth
                      way to answer. Stays available after the timer has run
                      out, which is exactly when it is most wanted. */}
                  {/* Neither of these is a rating, so they are kept together
                      on their own side of the row rather than drifting about
                      between the prompt and the edge. */}
                  <div className="uw-rate-tools">
                    <button
                      type="button"
                      className={`uw-savelater${savedExpl ? ' is-on' : ''}`}
                      onClick={toggleSavedExpl}
                      disabled={savedExplBusy}
                      aria-pressed={savedExpl}
                      title={savedExpl
                        ? 'Take this off your Read Later shelf'
                        : "Keep this explanation to read later — it'll be waiting on the system menu"}
                    >
                      {savedExplBusy ? '…' : savedExpl ? '🔖 Kept for later' : '🔖 Read later'}
                    </button>
                    {!rated && !explanationExpired && (
                      <button
                        type="button"
                        className={`uw-expl-pause${explPaused ? ' is-held' : ''}`}
                        onClick={toggleExplPause}
                        aria-pressed={explPaused}
                        title={explPaused ? 'Resume the explanation timer' : 'Pause the explanation timer'}
                      >
                        {explPaused ? `▶ Resume · ${explPausedLeft}s left` : '⏸ Pause timer'}
                      </button>
                    )}
                  </div>
                </div>
                {savedExplError && (
                  <p className="uw-savelater-err" role="alert">{savedExplError}</p>
                )}
                <div className="uw-rate-groups">
                  {MEDWORLD_RATING_GROUPS.map(g => (
                    <div className={`uw-rate-group uw-rate-group--${g.id}`} key={g.id}>
                      <span className="uw-rate-group-label" aria-hidden="true">{g.label}</span>
                      <div className="uw-rate-buttons" role="group" aria-label={g.label}>
                        {g.items.map(r => (
                          <button
                            key={r.key}
                            type="button"
                            className={`uw-rate-btn uw-rate-btn--${r.key}`}
                            disabled={rated}
                            onClick={() => rate(r.key)}
                          >
                            <span className="uw-rate-btn-icon" aria-hidden="true">{r.icon}</span>
                            <span className="uw-rate-btn-label">{r.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <>
              {/* First Aid Journey: the same six ratings as Medworld.
                  Optional here — picking one saves it and moves on, Next
                  below still skips without rating. */}
              {isJourney && (
                <div
                  ref={mustRate ? rateRowRef : undefined}
                  className={`uw-rate-row jm-rate-row${mustRate && explanationExpired && !rated ? ' jm-rate-row--due' : ''}`}
                  role="group"
                  aria-label="Rate your recall"
                >
                  <div className="uw-rate-head">
                    <p className="uw-rate-prompt" aria-live="polite">
                      {rated
                        ? '✓ Rated — moving on…'
                        : mustRate
                          ? (explanationExpired ? '⏱ Rate this question to continue' : 'Rate this question to continue')
                          : 'How well did you know this one?'}
                    </p>
                  </div>
                  <div className="uw-rate-groups">
                    {MEDWORLD_RATING_GROUPS.map(g => (
                      <div className={`uw-rate-group uw-rate-group--${g.id}`} key={g.id}>
                        <span className="uw-rate-group-label" aria-hidden="true">{g.label}</span>
                        <div className="uw-rate-buttons" role="group" aria-label={g.label}>
                          {g.items.map(r => (
                            <button
                              key={r.key}
                              type="button"
                              className={`uw-rate-btn uw-rate-btn--${r.key}`}
                              disabled={rated}
                              onClick={() => rate(r.key)}
                            >
                              <span className="uw-rate-btn-icon" aria-hidden="true">{r.icon}</span>
                              <span className="uw-rate-btn-label">{r.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              <div className="rr-skip-row">
                {canPause && (
                  <button
                    type="button"
                    className={`rr-skip-btn rr-pause-btn${explPaused ? ' is-held' : ''}`}
                    onClick={toggleExplPause}
                    aria-pressed={explPaused}
                    title={explPaused ? 'Resume and let it move on by itself' : 'Stop it moving on while you read'}
                  >
                    {explPaused ? `▶ Resume · ${explPausedLeft}s left` : '⏸ Pause'}
                  </button>
                )}
                {/* Free practice has no way past a question but rating it. */}
                {!mustRate && (
                  <button className="rr-skip-btn" onClick={handleSkip}>{isJourney ? 'Next without rating →' : 'Next Question →'}</button>
                )}
              </div>
              </>
            )}
          </div>
        )}

        {study && (
          <div className="study-statusbar">
            <div className="ssb-left">
              <button className="ssb-home" onClick={handleHome} title="Home">⌂ <span className="ssb-btn-label">Home</span></button>
            </div>
            <div className="ssb-arrows">
              <button className="stb-arrow" disabled title="Previous (not available)">←</button>
              {/* Pause sits BETWEEN the arrows (training/journey only, during the
                  question countdown): [← prev] [⏸ pause] [next →]. */}
              {/* One button for both: it stays in place while paused and
                  becomes ▶, so resuming is the same tap in the same spot
                  rather than a control to go looking for. */}
              {canPause && (
                <button
                  className={`stb-arrow stb-pause${(isPaused || (revealed && explPaused)) ? ' is-held' : ''}`}
                  onClick={togglePause}
                  title={revealed
                    ? (explPaused ? 'Resume the explanation timer' : 'Pause while you read the explanation')
                    : (isPaused ? 'Resume' : 'Pause')}
                  aria-pressed={isPaused || (revealed && explPaused)}
                >
                  {(isPaused || (revealed && explPaused)) ? '▶' : '⏸'}
                </button>
              )}
              {/* One slot, two jobs. While the question is up and the mode
                  allows it, this is Skip; once the explanation is showing it
                  is Next, as it always was. Modes without skipping keep the
                  arrow disabled until there is something to move on from. */}
              {canSkip && !revealed ? (
                <button
                  className="stb-arrow stb-skip"
                  onClick={handleSkipQuestion}
                  title="Skip this one — it won't be scored, and you'll see it again"
                >
                  ⏭ <span className="stb-btn-label">Skip</span>
                </button>
              ) : (
                <button
                  className="stb-arrow stb-next"
                  onClick={handleSkip}
                  disabled={!revealed}
                  title="Next question"
                >
                  →
                </button>
              )}
            </div>
            <div className="ssb-right">
              <button
                className="ssb-calc"
                onClick={() => setShowCalculator(s => !s)}
                title="Toggle Calculator"
              >
                🧮 <span className="ssb-btn-label">Calculator</span>
              </button>
              <button
                className="ssb-calc ssb-lab"
                onClick={() => setShowLabValues(s => !s)}
                title="Toggle Lab Values"
              >
                🧪 <span className="ssb-btn-label">Lab Values</span>
              </button>
            </div>
          </div>
        )}

        {/* Lab Values reference overlay — independent of game/timer/scoring,
            available in all modes (solo / training / journey) */}
        {/* The stem as plain text: the panel opens on the values THIS question
            mentions, so it needs to read it. Explanation included once it is on
            screen, since a value can first appear there. */}
        {showLabValues && (
          <LabValues
            onClose={() => setShowLabValues(false)}
            questionText={[toStemVisibleText(q?.question || ''), revealed ? (q?.explanation || '') : ''].join(' ')}
          />
        )}
      </div>
    </div>
  );
}
