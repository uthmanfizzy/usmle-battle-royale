console.log('PORT env var is:', process.env.PORT);

const express    = require('express');
const { recordKind } = require('./social/answerKinds');
const http       = require('http');
const { Server } = require('socket.io');
const cors       = require('cors');
const compression = require('compression');
const session    = require('express-session');
const passport   = require('passport');
const { Strategy: GoogleStrategy } = require('passport-google-oauth20');
const jwt        = require('jsonwebtoken');
const fs         = require('fs');
const { shrinkImage, BACKGROUND: BG_IMAGE } = require('./imageShrink');
const path       = require('path');
const multer     = require('multer');
const AdmZip     = require('adm-zip');
const os         = require('os');
const { attachStoryWorld } = require('./storyWorld');
const { fromDb, toDb, toPublicQuestion, answerResultPayload, normalizeImport, withShuffledOptions,
  RENAMED_MODE_IDS, currentModeId, currentGameModes,
  MAX_OPTION_IMAGES, normalizeOptionImages, optionImagesToDb,
  MAX_STEM_IMAGES, normalizeStemImages, stemImagesToDb, mergeStemImages,
        normalizeExplanationImages, explanationImagesToDb, mergeExplanationImages,
        MAX_EXPLANATION_IMAGES } = require('./questionMapper');
const ankingScheduler = require('./ankingScheduler');

// Use sql.js - pure JavaScript SQLite, no native compilation needed
const initSqlJs = require('sql.js');

// ── Supabase (optional — game works without it) ────────────────────────────────

let supabase = null;
if (process.env.SUPABASE_URL && (process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY)) {
  try {
    supabase = require('./supabase');
    console.log('[Supabase] Connected');
  } catch (e) {
    console.warn('[Supabase] Failed to init:', e.message);
  }
}

// ── Fire-and-forget write logging ──────────────────────────────────────────────
// supabase-js RESOLVES with { error } instead of throwing, so `await supabase
// .from(x).update(y)` with no destructuring swallows every failure in silence.
// That is exactly how game_history lost every row from 2026-04-24 (a missing
// game_mode column) while XP kept incrementing and nothing logged.
//
// Wrap writes whose result is otherwise unused: the failure becomes visible in
// the logs, control flow is unchanged (never throws), and the error is returned
// for callers that want to branch on it.
async function logWrite(label, query) {
  const { error } = await query;
  if (error) console.error(`[db] ${label} failed —`, error.message);
  return error || null;
}

// ── Constants ──────────────────────────────────────────────────────────────────

const PORT       = process.env.PORT       || 3002;
// Never fall back to a string in this (public) repository: anyone could sign
// tokens for any account with it. Unset -> a random per-boot secret (everyone
// is signed out on restart, but nothing can be forged).
const JWT_SECRET = process.env.JWT_SECRET || require('crypto').randomBytes(48).toString('hex');
if (!process.env.JWT_SECRET) console.warn('[security] JWT_SECRET is not set — using a random per-boot secret. Set it in Railway so logins survive restarts.');
const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';
const SERVER_URL = process.env.SERVER_URL || `http://localhost:${PORT}`;

// ── Multer setup for Anki imports ──────────────────────────────────────────────

const storage = multer.diskStorage({
  destination: os.tmpdir(),
  filename: (req, file, cb) => cb(null, `anki-${Date.now()}.apkg`)
});
const ankiUpload = multer({
  storage,
  limits: { fileSize: 500 * 1024 * 1024 }, // 500MB max
  fileFilter: (req, file, cb) => {
    if (file.originalname.endsWith('.apkg') || file.mimetype === 'application/zip') {
      cb(null, true);
    } else {
      cb(new Error('Only .apkg files allowed'));
    }
  }
});

// ── Express setup ──────────────────────────────────────────────────────────────

const app = express();

// Manual CORS headers - MUST be first middleware
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS, PATCH');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization, x-admin-password, x-admin-key');
  // No Allow-Credentials: auth is a Bearer header, never a cookie, so no
  // cross-site request needs credentials — and '*' with credentials is unsafe.
  // Basic hardening headers for every API response.
  res.header('X-Content-Type-Options', 'nosniff');
  res.header('X-Frame-Options', 'DENY');
  res.header('Referrer-Policy', 'no-referrer');
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  next();
});

// CORS configuration - allow all origins
const corsOptions = {
  origin: function(origin, callback) {
    callback(null, true);
  },
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS", "PATCH"],
  allowedHeaders: ["Content-Type", "Authorization", "x-admin-password", "x-admin-key", "x-note-device"],
  credentials: false
};

app.use(cors(corsOptions));
app.options('*', cors(corsOptions));

app.set('trust proxy', 1); // needed for secure cookies behind Railway's proxy
app.use(compression()); // gzip compress all responses
app.use(express.json({ limit: '10mb' }));

// Medworld's API used to live under /api/uworld-questions/. A tab still running
// the old page keeps calling those addresses until it reloads, so they are
// answered by the new routes rather than failing.
const OLD_MEDWORLD_API = '/api/uworld-questions/';
app.use((req, _res, next) => {
  if (req.url.startsWith(OLD_MEDWORLD_API)) req.url = '/api/medworld-questions/' + req.url.slice(OLD_MEDWORLD_API.length);
  next();
});

// Simple per-IP rate limit for endpoints that write on a user's behalf, so a
// script can't hammer them. In-memory: fine for this single instance.
const rateBuckets = new Map();
function rateLimit(max, windowMs) {
  return (req, res, next) => {
    const key = req.ip + '|' + req.baseUrl + req.route?.path;
    const now = Date.now();
    const b = rateBuckets.get(key);
    if (!b || now > b.resetAt) { rateBuckets.set(key, { count: 1, resetAt: now + windowMs }); return next(); }
    if (++b.count > max) return res.status(429).json({ error: 'Too many requests. Slow down.' });
    next();
  };
}
setInterval(() => { const now = Date.now(); for (const [k, b] of rateBuckets) if (now > b.resetAt) rateBuckets.delete(k); }, 10 * 60 * 1000).unref?.();

// Clans are closed while under development. Every write to them is refused
// here: the clan routes trusted user ids from the request body (so anyone
// could post as, kick, promote or run a clan as someone else), and quest
// completion minted coins/gems/XP for every member. Reads stay open.
app.use('/api/clans', (req, res, next) => {
  if (req.method === 'GET' || req.method === 'OPTIONS') return next();
  res.status(403).json({ success: false, error: 'Clans are under development.' });
});

// Cache static assets
app.use((req, res, next) => {
  if (req.url.match(/\.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2)$/)) {
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  }
  next();
});

app.use(session({
  secret: process.env.SESSION_SECRET || require('crypto').randomBytes(48).toString('hex'),
  resave: false,
  saveUninitialized: true, // must be true so OAuth state is saved before the redirect
  cookie: { secure: true, sameSite: 'none', maxAge: 15 * 60 * 1000 }, // cross-origin OAuth
}));
app.use(passport.initialize());
app.use(passport.session());

// ── Clan Perks by Level ────────────────────────────────────────────────────────

const CLAN_PERKS = {
  1: [],
  2: [{ icon: '🔄', text: '+5% Clan XP Boost' }],
  3: [{ icon: '🔄', text: '+10% Clan XP Boost' }, { icon: '🪙', text: '+10% Gold from Battles' }],
  4: [{ icon: '🔄', text: '+10% Clan XP Boost' }, { icon: '🪙', text: '+20% Gold from Battles' }, { icon: '⚔️', text: '+5% Damage in Clan Wars' }],
  5: [{ icon: '🔄', text: '+10% Clan XP Boost' }, { icon: '🪙', text: '+20% Gold from Battles' }, { icon: '⚔️', text: '+5% Damage in Clan Wars' }, { icon: '📋', text: '+1 Extra Daily Quest' }],
  6: [{ icon: '🔄', text: '+15% Clan XP Boost' }, { icon: '🪙', text: '+25% Gold from Battles' }, { icon: '⚔️', text: '+10% Damage in Clan Wars' }, { icon: '📋', text: '+2 Extra Daily Quests' }, { icon: '💎', text: '+5% Gem Drop Rate' }],
  7: [{ icon: '🔄', text: '+20% Clan XP Boost' }, { icon: '🪙', text: '+30% Gold from Battles' }, { icon: '⚔️', text: '+15% Damage in Clan Wars' }, { icon: '📋', text: '+2 Extra Daily Quests' }, { icon: '💎', text: '+10% Gem Drop Rate' }, { icon: '🛡', text: '+10% Defense Bonus' }],
};

const getClanPerks = (level) => {
  const clampedLevel = Math.min(Math.max(level || 1, 1), 7);
  return CLAN_PERKS[clampedLevel] || [];
};

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: true,
    methods: ['GET', 'POST'],
    credentials: true
  },
});

// ── Question bank from Supabase (with fallback to local file) ──────────────────

let questionBank = [];

// Do the retirement columns exist yet? Optimistic until a query proves otherwise
// (see loadQuestionsFromDB), so the feature works the moment the migration runs
// without needing a redeploy. Postgres 42703 = undefined_column; PostgREST also
// reports unknown columns as PGRST204 / "does not exist".
let hasRetirement = true;
// `column`, when given, also matches a message naming that column — the two
// code checks cover PostgREST and Postgres between them, and the retirement
// clauses are this helper's original, narrower use.
function isMissingColumn(error, column = null) {
  if (!error) return false;
  const msg = `${error.message || ''} ${error.details || ''}`.toLowerCase();
  return error.code === '42703' || error.code === 'PGRST204' ||
         (!!column && msg.includes(column.toLowerCase()) && msg.includes('does not exist')) ||
         (msg.includes('retired_at') && msg.includes('does not exist')) ||
         (msg.includes('column') && msg.includes('retired'));
}

// explanation_images (questions / journey_questions / boss_questions) — the
// JSONB list that lets ONE explanation carry several pictures. Same
// deploy-order safety as the flags above, but it matters more here because
// this one is written, not just read: until the migration runs, a write
// naming the column fails the WHOLE row, which would turn "add a picture"
// into "your edit was lost". So a write that trips on it drops the column and
// goes again, and the legacy explanation_image_url mirror means picture #1
// still saves. The extra pictures are the only thing that waits for the SQL.
let hasExplanationImages = true;

function isMissingExplanationImages(error) {
  if (!error) return false;
  const msg = `${error.message || ''} ${error.details || ''}`.toLowerCase();
  return msg.includes('explanation_images');
}

// Strip the column when we already know it isn't there, so the common
// pre-migration case costs one request rather than two.
function withoutExplImages(record) {
  if (hasExplanationImages || !record || !('explanation_images' in record)) return record;
  const rest = { ...record };
  delete rest.explanation_images;
  return rest;
}

// stem_images: several figures on one question. Same deploy-order safety as
// the others, but with a legacy column to fall back on — image_url still
// holds figure #1 — so until the migration runs a single figure saves exactly
// as it always did and only the extra ones wait.
let hasStemImages = true;

function isMissingStemImages(error) {
  if (!error) return false;
  const msg = `${error.message || ''} ${error.details || ''}`.toLowerCase();
  return msg.includes('stem_images');
}

// option_images: the pictures that ARE the answers. Same deploy-order
// safety, with one difference that matters — the explanation list has a legacy
// single-url column to fall back on, and this has nothing. Until the migration
// runs there is NOWHERE to put a picture option, so a write is reported as
// refused rather than quietly dropped: silently accepting it would show the
// author a saved picture that vanishes on the next poll.
let hasOptionImages = true;

function isMissingOptionImages(error) {
  if (!error) return false;
  const msg = `${error.message || ''} ${error.details || ''}`.toLowerCase();
  return msg.includes('option_images');
}

// Run a question write, dropping explanation_images and retrying once if the
// column has not been migrated yet. `run` takes the record to send.
async function questionWrite(record, run) {
  let res = await run(withoutExplImages(record));
  if (res && res.error && isMissingExplanationImages(res.error)) {
    hasExplanationImages = false;
    console.warn('[explanation_images] column missing — saving picture #1 only. Run the migration at the end of server/schema.sql.');
    res = await run(withoutExplImages(record));
  }
  return res;
}

// journey_questions and boss_questions get the SAME retired_at/by/reason columns,
// via their own migration (they are not part of the `questions` table, so the
// main hasRetirement flag says nothing about them). Same deploy-order safety:
// optimistic until a query proves the columns are missing.
let hasJourneyRetirement = true;
let hasBossRetirement = true;

// journey_questions.is_bonus — same deploy-order safety. Optimistic until a
// query proves it missing.
let hasJourneyBonus = true;

// hy_flashcards.explanation — same deploy-order safety, for the same reason:
// selecting an unknown column fails the WHOLE query, which would empty a
// student's deck rather than just omitting the explanation section.
let hasHyExplanation = true;

// hy_flashcards.chapter_id — lets a card sit DIRECTLY in a chapter instead of
// having to live under a topic. Deploy-order safety: until the migration runs,
// every chapter_id filter and write is skipped so the existing topic/General
// buckets keep working exactly as before.
//
// Unlike the flags above this one is NOT a one-way ratchet, and that matters:
// those describe columns that were migrated long ago, whereas this migration
// gets run against a server that is already up. A flag that only ever flipped
// true -> false would latch on the first pre-migration query and then keep
// reporting "not migrated" for the life of the process — so running the SQL
// would appear to do nothing until the dyno happened to restart. It re-probes
// instead: cheaply on a throttle for the common paths, and unconditionally
// whenever someone explicitly asks for a chapter bucket (rare, and exactly
// when a stale "not migrated" would be most confusing).
let hasHyChapterId = true;
let hyChapterProbeAt = 0;
const HY_CHAPTER_REPROBE_MS = 60_000;

// `force` is for requests that name a chapter outright — always worth one real
// attempt, so the feature lights up the moment the migration lands.
function shouldTryHyChapter(force = false) {
  if (hasHyChapterId) return true;
  if (!force && Date.now() - hyChapterProbeAt < HY_CHAPTER_REPROBE_MS) return false;
  hyChapterProbeAt = Date.now();
  return true;
}
function noteHyChapterMissing() {
  if (hasHyChapterId) console.warn('[hy-flashcards] chapter_id column not present — run the migration in schema.sql');
  hasHyChapterId = false;
  hyChapterProbeAt = Date.now();
}
function noteHyChapterPresent() {
  if (!hasHyChapterId) console.log('[hy-flashcards] chapter_id column detected — chapter buckets enabled');
  hasHyChapterId = true;
}

// When this process came up — pairs with /health's commit to tell "the deploy
// landed" apart from "the deploy landed but the old process is still serving".
const SERVER_STARTED_AT = new Date().toISOString();

let questionsLastLoaded = 0;
const QUESTIONS_CACHE_TTL = 5 * 60 * 1000; // 5 minutes — how often the cheap count probe runs
// How often the bank is re-downloaded in full regardless of the probe. Only a
// backstop: every write path already keeps the served bank correct on its own —
// single edits/deletes patch it in place, bulk writes call
// forceRefreshQuestions(), and the probe catches anything that changes the row
// count. This exists purely for changes made OUTSIDE the app (editing a row
// straight in the Supabase dashboard), which is rare enough not to be worth
// re-downloading 2 MB every hour for.
const QUESTION_FULL_RELOAD_MS = 6 * 60 * 60 * 1000; // 6 hours

// Load questions from Supabase, fall back to local file
/**
 * Fall back to the bundled questions.js — but ONLY when there is nothing better
 * already in memory.
 *
 * A reload that fails must never downgrade a good bank. This is not theoretical:
 * when Supabase hit its egress quota and started answering 402, the periodic
 * refresh threw, swapped the live 817-question bank for the 46-question local
 * placeholder file, and kept serving that. Worse than stale — the local file
 * only covers 7 subjects, so a request for one it lacks (Pulmonology,
 * Immunology, …) fell through to "serve the whole pool" and handed players
 * questions from the wrong subject entirely.
 *
 * Slightly stale questions beat 46 placeholders and wrong-subject content, so
 * on any failure we keep what we have and just log it.
 */
function useLocalQuestionsFallback(reason) {
  if (questionBank.length > 0) {
    console.warn(`[Questions] ${reason} — KEEPING the ${questionBank.length} questions already in memory.`);
    return;
  }
  questionBank = [...require('./questions')];
  console.log(`[Questions] ${reason} and nothing cached — using local questions.js (${questionBank.length}).`);
}

async function loadQuestionsFromDB() {
  if (!supabase) {
    console.log('[Questions] Supabase not available, using local questions.js');
    questionBank = [...require('./questions')];
    return;
  }

  try {
    // Retired questions are out of circulation everywhere. questionBank feeds
    // every multiplayer mode plus Solo/Training Grounds, so filtering here is
    // the single choke point that keeps a flagged question out of play.
    //
    // Deploy-order safety: this ships before the ALTER TABLE is run, and an
    // unknown column fails the WHOLE select — which would silently drop the app
    // back to the tiny local questions.js. So on a missing column we flip
    // hasRetirement off and retry unfiltered. Nothing is retired yet in that
    // state, so serving everything is exactly right.
    //
    // PAGED. A plain select stops at PostgREST's 1000-row cap and returns HTTP
    // 200 with no hint that anything is missing. The bank crossed 1000, so every
    // question past row 1000 (ordered by question_id) was silently never loaded
    // — never served in any mode — and a newly imported question, which takes
    // the next id in its subject, landed straight past the cut.
    // question_id is unique, so ordering by it keeps pages stable.
    let data, error;
    try {
      data = await pageRows(() => supabase
        .from('questions').select('*').is('retired_at', null).order('question_id'));
      hasRetirement = true;
    } catch (err) {
      if (!isMissingColumn(err)) throw err;
      hasRetirement = false;
      console.warn('[Questions] retired_at column not present — run the migration in schema.sql');
      data = await pageRows(() => supabase.from('questions').select('*').order('question_id'));
    }

    if (data && data.length > 0) {
      // Transform Supabase format to internal format
      questionBank = data.map(fromDb);
      questionsLastLoaded = Date.now();
      console.log(`[Questions] Loaded ${questionBank.length} questions from Supabase`);
    } else {
      useLocalQuestionsFallback('No questions returned from Supabase');
    }
  } catch (err) {
    console.error('[Questions] Error loading from Supabase:', err.message);
    useLocalQuestionsFallback('load failed');
  }
}

// Refresh questions cache if stale
async function refreshQuestionsIfNeeded() {
  if (Date.now() - questionsLastLoaded > QUESTIONS_CACHE_TTL) {
    await loadQuestionsFromDB();
  }
}

/**
 * Cheap "did the bank change?" probe, used by the periodic refresh instead of
 * re-downloading the whole table.
 *
 * head: true makes PostgREST return the row count in a Content-Range header and
 * NO rows at all — a few hundred bytes against ~2 MB for the full select. The
 * blind reload this replaces pulled all 817 rows every 5 minutes forever,
 * whether or not anything had changed and whether or not anyone was online:
 * ~17.8 GB of Supabase egress a month, essentially all of it waste.
 *
 * A count only catches adds/deletes/retires, not an in-place text edit — so it
 * is a fast path, not a replacement for reloading. The hourly full reload below
 * is the backstop that catches everything else, and admin writes already call
 * forceRefreshQuestions() for immediate effect.
 *
 * Returns null when the count can't be determined, which the caller treats as
 * "assume changed" and reloads — failing toward correctness, not staleness.
 */
async function questionCountFromDB() {
  if (!supabase) return null;
  try {
    let q = supabase.from('questions').select('id', { count: 'exact', head: true });
    if (hasRetirement) q = q.is('retired_at', null);
    const { count, error } = await q;
    if (error) return null;
    return typeof count === 'number' ? count : null;
  } catch { return null; }
}

// Force refresh questions cache
async function forceRefreshQuestions() {
  await loadQuestionsFromDB();
}

// DEPRECATED: No longer writes to file - now uses Supabase
function persistQuestions() {
  console.warn('[Questions] persistQuestions() is deprecated - questions now stored in Supabase');
}

// ── Category ID helpers ────────────────────────────────────────────────────────

const SUBJECT_PREFIXES = {
  cardiology: 'CA', neurology: 'NE', pharmacology: 'PH',
  microbiology: 'MI', biochemistry: 'BC', biostatistics: 'BS',
  pathology: 'PT', all: 'AL', scan_master: 'SM',
  // Coming soon subjects
  pulmonology: 'PL', nephrology: 'NP', gastroenterology: 'GI',
  endocrinology: 'EN', haematology: 'HM', haematology_oncology: 'HO', immunology: 'IM',
  musculoskeletal: 'MS', dermatology: 'DR', reproductive: 'OB',
  psychiatry: 'PS', ophthalmology: 'OP', ent: 'ET',
  genetics: 'GC', anatomy: 'AN',
};

function nextQuestionId(subject) {
  const prefix = SUBJECT_PREFIXES[subject] || 'GN';
  const nums = questionBank
    .filter(q => q.subject === subject)
    // Plain PREFIX-NNN only: a retry id like "GI-004_1757790000000" must not
    // read as question number 1757790000000.
    .map(q => { const m = String(q.id).match(/^[A-Z]+-(\d+)$/); return m ? parseInt(m[1]) : 0; });
  const max = nums.length > 0 ? Math.max(...nums) : 0;
  return `${prefix}-${String(max + 1).padStart(3, '0')}`;
}

// The in-memory bank excludes retired questions, which still hold their ids in
// the table — so nextQuestionId can hand out an id that is already taken. This
// asks the TABLE (retired rows included) for the next free PREFIX-NNN.
async function nextFreeQuestionIdFromDb(subject) {
  const prefix = SUBJECT_PREFIXES[subject] || 'GN';
  const rows = await pageRows(() => supabase
    .from('questions').select('question_id').like('question_id', `${prefix}-%`).order('question_id'));
  let max = 0;
  const idRe = new RegExp(`^${prefix}-(\\d+)(?:_\\d+)?$`);
  for (const r of rows) {
    const m = String(r.question_id).match(idRe);
    if (m) max = Math.max(max, parseInt(m[1]));
  }
  return `${prefix}-${String(max + 1).padStart(3, '0')}`;
}

// ── Game settings ──────────────────────────────────────────────────────────────

// The skins the Minigames shelf can wear. Mirrors MINIGAMES_THEMES in
// client/src/components/MinigamesPage.jsx.
const MINIGAMES_THEMES = ['default', 'arcade'];
// The Murmurs minigame's sound ids. Mirrors MURMURS in client/src/murmur/murmurData.js.
const MURMUR_IDS = ['normal', 'as', 'hcm', 'mr', 'mvp', 'tr', 'vsd', 'asd', 'ps', 'ar', 'ms', 'pda', 's3', 's4', 'rub'];

let gameSettings = {
  // legacy compat
  hardModeEnabled: false,
  step2Enabled: false,
  timerDuration: 20,
  startingLives: 3,
  // Easy Mode settings
  easyModeTimer: 30,
  easyModeExplanationTime: 15,
  easyModeHideExplanations: false,
  easyModeDescription: 'Perfect for learning. Questions present straightforward clinical scenarios with detailed explanations to build your foundation.',
  easyModeLabel: 'Easy Mode',
  // Hard Mode settings
  hardModeTimer: 30,  // HARDCODED: 30 seconds for hard mode (not used, see line 760)
  hardModeExplanationTime: 20,  // HARDCODED: 20 seconds explanation (not used, see lines 682, 860, 870, 879)
  hardModeHideExplanations: false,
  hardModeDescription: 'For advanced students. Questions present concepts in tricky and complex clinical scenarios that challenge your deeper understanding.',
  hardModeLabel: 'Hard Mode',
  // Section 1: Question settings
  timerDefault: 20,
  timerSpeedRace: 10,
  timerMedathon: 25,
  timerTriviaPursuit: 25,
  timerScanMaster: 25,
  explanationTime: 5,
  speedRaceQuestions: 20,
  battleRoyaleMaxQ: 0,
  minQuestionsPerCategory: 5,
  // Section 2: Lives & difficulty
  battleRoyaleLives: 3,
  suddenDeathTrigger: 2,
  suddenDeathTimer: 5,
  towerFloorLives: 3,
  bossTolerance: 0,
  journeyThreshold: 50,  // First Aid Journey: % score needed to complete a level (>= passes)
  // Dashboard UI shell: false = current dashboard (default), true = new
  // bottom-nav shell (Home · Stats · Shorts · Play). Admin-toggleable.
  useNewDashboard: false,
  // Which skin the Minigames shelf wears: 'default' or 'arcade'. A string
  // rather than a boolean because a third skin is the likely next ask, and
  // 'arcadeEnabled: false' would then have to be read as "some other one".
  minigamesTheme: 'default',
  // First Aid Journey: which of the 16 hardcoded journey subjects players see
  // (ids mirror client/src/journeySubjects.js; default = all active)
  journeyActiveSubjects: [
    'biochemistry', 'immunology', 'microbiology', 'pathology', 'pharmacology', 'public_health',
    'cardiovascular', 'endocrine', 'gastrointestinal', 'heme_onc', 'msk_skin', 'neuro_special',
    'psychiatry', 'renal', 'reproductive', 'respiratory',
  ],
  // Per-bank clocks, keyed by mode id:
  //   { mehlman_rapid_fire: { questionSeconds: 30, explanationSeconds: 30 } }
  // A bank ABSENT here, or a field absent from its entry, keeps the default
  // in client/src/questionBankModes.js — so this starts empty and nothing
  // changes until an admin actually sets one.
  questionBankTimers: {},
  // Which subjects each question-bank mode shows, keyed by mode id:
  // { medworld: ['cardiology', ...], saudi_mle: [...] }.
  // A mode ABSENT here falls back to the global subjects.active flag, so
  // nothing changes until an admin configures that mode — and each bank can
  // then show a different set without a second copy of the subject list.
  questionBankSubjects: {},
  // Subjects a bank does NOT show, keyed by mode id. The companion to the
  // include list above, and the right primitive for "take this one out":
  // an include list has to be rewritten every time a NEW subject is added or
  // the new one silently never appears, while an exclude list keeps meaning
  // what it says.
  //
  // Both apply — include first, then exclude — so the admin panel can write
  // them as complements and ticking a subject back on actually brings it
  // back.
  //
  // Medworld ships without Anatomy, Genetics & Embryology and
  // Haematology. Haematology & Oncology is a DIFFERENT subject and stays.
  // Only this bank: the same three are untouched in Saudi MLE, ORE/LDS,
  // Mehlman and everywhere else.
  questionBankHiddenSubjects: {
    medworld: ['anatomy', 'genetics', 'haematology'],
  },
  // Section 3: Lobby
  maxPlayersPerLobby: 10,
  minPlayersToStart: 2,
  maxBotsPerLobby: 3,
  lobbyAutoStart: 0,
  allowGuests: true,
  allowQuickJoin: true,
  // Section 4: XP & Progression
  xpFirst: 100,
  xpSecond: 70,
  xpThird: 50,
  xpOther: 25,
  xpPerCorrect: 5,
  xpDailyChallenge: 50,
  xpPerLevel: 500,
  streakBonusMultiplier: 2,
  // Section 5: Game Mode toggles
  modesBattleRoyale: true,
  modesSpeedRace: true,
  modesTriviaPursuit: true,
  modesScanMaster: true,
  modesTower: true,
  dailyChallengeEnabled: true,
  weeklyTournamentEnabled: false,
  powerUpsEnabled: true,
  // Section 6: Maintenance
  maintenanceMode: false,
  maintenanceMessage: '',
  maxConcurrentLobbies: 0,
  // Section 7: UI
  showStreakCounter: true,
  showPlayerCount: true,
  showCorrectAnswer: true,
  showGameLeaderboard: true,
  soundEffectsEnabled: true,
  backgroundMusicEnabled: true,
  // Section 9: Landing Page
  navbarBlurEnabled: true,
  hero_bg_dim_enabled: false,  // OFF by default - no dimming
  hero_bg_dim_opacity: 40,
  // Section 8: Tower / Story Mode
  towerQuestionsNormal: 3,
  towerQuestionsChallenge: 5,
  towerQuestionsBoss: 10,
  towerQuestionTimer: 20,
  towerXpNormal: 30,
  towerXpChallenge: 60,
  towerXpBoss: 150,
  towerXpPerfectBonus: 20,
  towerXpZoneBonus: 200,
  towerTotalFloors: 100,
  towerChallengeInterval: 5,
  towerBossInterval: 10,
  // Zone customisation
  towerZone1Name: 'The Basement',
  towerZone1Desc: 'Deep beneath the hospital, the foundations of biochemistry echo through stone walls. Master the basics or be buried here forever.',
  towerZone2Name: 'The Laboratory',
  towerZone2Desc: 'Culture plates and microscopes everywhere. Invisible enemies lurk in every petri dish. Identify them or be consumed.',
  towerZone3Name: 'The Ward',
  towerZone3Desc: 'Medication carts line the hallways. Every drug interaction, every mechanism — your patients depend on your knowledge.',
  towerZone4Name: 'The Clinic',
  towerZone4Desc: 'Neurological exams await. Reflex hammers and MRI films are scattered across darkened examination rooms.',
  towerZone5Name: 'The Cardio Unit',
  towerZone5Desc: 'ECG tracings paper the walls. The rhythms of the heart are your language here. One misread and the case collapses.',
  towerZone6Name: 'The Research Floor',
  towerZone6Desc: 'Whiteboards covered in p-values and confidence intervals. The numbers tell the truth — if you know how to read them.',
  towerZone7Name: 'The GI Tract',
  towerZone7Desc: 'The gut is more complex than it appears. Motility disorders, inflammatory conditions, and neoplasms hide behind everyday symptoms.',
  towerZone8Name: 'The Lungs',
  towerZone8Desc: 'Breath by breath, the pulmonary floor tests your knowledge of obstruction, restriction, infection and beyond. Every wheeze has a reason.',
  towerZone9Name: 'The Reproductive System',
  towerZone9Desc: 'Obstetrics and reproductive medicine collide at the upper floors. From conception to complications — nothing here is straightforward.',
  towerZone10Name: 'The Summit',
  towerZone10Desc: 'The final ten floors. Boss encounters on every level. Only legends reach the top.',
};

// ── Persist / load game settings via Supabase ─────────────────────────────────

async function loadSettingsFromDB() {
  if (!supabase) return;
  try {
    const { data, error } = await supabase
      .from('game_settings')
      .select('key, value');

    if (error) {
      console.warn('[Settings] Load error:', error.message);
      return;
    }

    if (data && data.length > 0) {
      // Reconstruct gameSettings from key-value pairs
      const loadedSettings = {};
      for (const row of data) {
        try {
          // Try to parse as JSON first (for objects/arrays/booleans/numbers)
          loadedSettings[row.key] = JSON.parse(row.value);
        } catch {
          // If parse fails, use as string
          loadedSettings[row.key] = row.value;
        }
      }

      // Normalize keys: handle snake_case -> camelCase migration
      if (loadedSettings.hard_mode_timer !== undefined && loadedSettings.hardModeTimer === undefined) {
        loadedSettings.hardModeTimer = loadedSettings.hard_mode_timer;
      }
      if (loadedSettings.hard_mode_explanation_time !== undefined && loadedSettings.hardModeExplanationTime === undefined) {
        loadedSettings.hardModeExplanationTime = loadedSettings.hard_mode_explanation_time;
      }

      // Per-bank settings saved before Medworld's rename are keyed by its old
      // id. Move them to the new one (questionBankSubjects, questionBankTimers,
      // questionBankHiddenSubjects, ...); the next save persists the new keys.
      for (const value of Object.values(loadedSettings)) {
        if (!value || typeof value !== 'object' || Array.isArray(value)) continue;
        for (const [oldId, newId] of Object.entries(RENAMED_MODE_IDS)) {
          if (!(oldId in value)) continue;
          if (!(newId in value)) value[newId] = value[oldId];
          delete value[oldId];
        }
      }

      gameSettings = { ...gameSettings, ...loadedSettings };

      // One-time migration: journey unlock threshold default dropped 80 → 50.
      // persistSettingsToDB() writes EVERY key, so an old default of 80 is
      // almost certainly persisted — migrate it once. The marker (also
      // persisted) makes any later admin choice stick, including 80 again.
      if (Number(gameSettings.journeyThreshold) === 80 && !gameSettings.journeyThresholdMigrated50) {
        gameSettings.journeyThreshold = 50;
        gameSettings.journeyThresholdMigrated50 = true;
        await persistSettingsToDB();
        console.log('[Settings] Migrated journeyThreshold 80 → 50 (one-time default change)');
      }

      console.log(`[Settings] Loaded ${data.length} settings from Supabase`);
      console.log('[Settings] Sample values:', {
        hardModeEnabled: gameSettings.hardModeEnabled,
        hardModeTimer: gameSettings.hardModeTimer,
        hardModeExplanationTime: gameSettings.hardModeExplanationTime,
        timerDefault: gameSettings.timerDefault,
      });
    } else {
      console.log('[Settings] No settings found in Supabase, using defaults');
    }
  } catch (err) {
    console.warn('[Settings] Load failed:', err.message);
  }
}

async function persistSettingsToDB() {
  if (!supabase) return null;

  try {
    // Convert gameSettings object to array of key-value pairs
    const rows = Object.entries(gameSettings).map(([key, value]) => ({
      key,
      value: typeof value === 'string' ? value : JSON.stringify(value),
      updated_at: new Date().toISOString()
    }));

    // Upsert all settings (key is the unique identifier)
    const { error } = await supabase
      .from('game_settings')
      .upsert(rows, { onConflict: 'key' });

    if (error) {
      console.error('[Settings] Persist error:', error.message);
      return error;
    }

    console.log(`[Settings] Persisted ${rows.length} settings to Supabase`);
    return null;
  } catch (err) {
    console.error('[Settings] Persist failed:', err.message);
    return err;
  }
}

// ── In-memory stats (server-lifetime counters) ────────────────────────────────

let totalGamesPlayed = 0;
const registeredPlayers = new Set();

// ── In-memory game state ──────────────────────────────────────────────────────

const lobbies         = new Map(); // lobbyId → lobby

// MedJinx lives in its own directory (server/medjinx): the game loop, the
// answer matcher and the question bank. It is handed the few things it needs
// from here rather than reaching in for them. The functions are declared
// further down and hoisted; `supabase` is read through a getter because it
// can be null until the client is built.
const medjinx = require('./medjinx/game')({
  io, lobbies,
  shuffle:      (arr) => shuffle(arr),
  awardXP:      (lobby, sorted) => awardXP(lobby, sorted),
  lobbyPayload: (lobby) => lobbyPayload(lobby),
  getSupabase:  () => supabase,
});
// Scan Master: its own directory too (server/scanmaster) — an admin-curated
// image bank, the match loop and the bots. Same hand-over as MedJinx.
const scanMaster = require('./scanmaster/game')({
  io, lobbies,
  shuffle:      (arr) => shuffle(arr),
  awardXP:      (lobby, sorted) => awardXP(lobby, sorted),
  lobbyPayload: (lobby) => lobbyPayload(lobby),
  getSupabase:  () => supabase,
  getSeconds:   () => gameSettings.timerScanMaster,
});
// Clue Ladder: name the disease in as few clues as you can. Its own
// directory (server/clueladder) — the bank is code, run its check.js.
const clueLadder = require('./clueladder/game')({
  io, lobbies,
  shuffle:      (arr) => shuffle(arr),
  awardXP:      (lobby, sorted) => awardXP(lobby, sorted),
  lobbyPayload: (lobby) => lobbyPayload(lobby),
  getSupabase:  () => supabase,   // Picture Ladder: figures from FA Images
});
// System Sprint: rapid-fire HY questions on one system (server/systemsprint).
// The bank is code, run its check.js.
const sprintSecret = process.env.JWT_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY || JWT_SECRET;
const systemSprint = require('./systemsprint/game')({
  secret: sprintSecret,
  store: require('./systemsprint/checkpoints').createStore(
    process.env.SUPABASE_SERVICE_ROLE_KEY && supabase?.storage, sprintSecret
  ),
  io, lobbies,
  shuffle:      (arr) => shuffle(arr),
  awardXP:      (lobby, sorted) => awardXP(lobby, sorted),
  lobbyPayload: (lobby) => lobbyPayload(lobby),
  // Image mode's figures, imported through Admin (never in this repo).
  getImageUrls: () => gameSettings.psychosisImages || {},
});
// Railway replaces the process during deploys. Close transports first so
// disconnect handlers freeze the clocks, then drain outstanding writes.
process.once('SIGTERM', () => {
  const deadline = setTimeout(() => process.exit(0), 4000);
  io.close();
  systemSprint.flush().finally(() => {
    clearTimeout(deadline);
    process.exit(0);
  });
});

const globalLeaderboard = new Map(); // username → { wins, gamesPlayed, highScore }

// ── Admin auth ─────────────────────────────────────────────────────────────────

// The owner password comes from the environment ONLY. It used to be written
// here, and this repository is public — so it was readable by anyone. Unset ->
// the admin panel is closed (fail closed) rather than open to a known value.
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || '';
if (!ADMIN_PASSWORD) console.warn('[security] ADMIN_PASSWORD is not set — the admin panel is locked until it is.');

// Constant-time comparison, plus a per-IP limit on WRONG passwords so the
// owner password can't be brute-forced through any admin endpoint.
const adminFailures = new Map(); // ip -> { count, resetAt }
const ADMIN_FAIL_LIMIT = 20;
const ADMIN_FAIL_WINDOW_MS = 15 * 60 * 1000;
function adminLockedOut(req) {
  const rec = adminFailures.get(req.ip);
  if (!rec) return false;
  if (Date.now() > rec.resetAt) { adminFailures.delete(req.ip); return false; }
  return rec.count >= ADMIN_FAIL_LIMIT;
}
// Counts DISTINCT wrong passwords, not requests. The admin panel fires many
// requests at once, so a browser still holding an old saved password would
// otherwise lock its owner out within a single page load. Brute force needs
// many different guesses, which this still stops.
function noteAdminFailure(req, given) {
  const now = Date.now();
  const tag = require('crypto').createHash('sha256').update(String(given)).digest('hex');
  let rec = adminFailures.get(req.ip);
  if (!rec || now > rec.resetAt) { rec = { count: 0, seen: new Set(), resetAt: now + ADMIN_FAIL_WINDOW_MS }; adminFailures.set(req.ip, rec); }
  if (!rec.seen.has(tag)) { rec.seen.add(tag); rec.count += 1; }
}
function isOwnerPassword(req) {
  const given = req.headers['x-admin-password'];
  if (!ADMIN_PASSWORD || typeof given !== 'string' || !given) return false;
  if (adminLockedOut(req)) return false;
  const a = Buffer.from(given);
  const b = Buffer.from(ADMIN_PASSWORD);
  const ok = a.length === b.length && require('crypto').timingSafeEqual(a, b);
  if (!ok) noteAdminFailure(req, given);
  return ok;
}

function adminAuth(req, res, next) {
  if (adminLockedOut(req)) return res.status(429).json({ error: 'Too many attempts. Try again later.' });
  if (!isOwnerPassword(req)) return res.status(401).json({ error: 'Unauthorized' });
  next();
}

// Same gate as adminAuth, but a signed-in moderator (users.is_admin) passes too,
// so someone who already holds admin permissions is never asked to retype the
// owner password mid-game. moderatorFrom is declared below — a function
// declaration, so it is hoisted and callable from here.
async function moderatorAuth(req, res, next) {
  const mod = await moderatorFrom(req);
  if (!mod.ok) return res.status(401).json({ error: 'Unauthorized' });
  req.moderator = mod;
  next();
}

// ── JWT helpers ────────────────────────────────────────────────────────────────

function verifyToken(token) {
  try { return jwt.verify(token, JWT_SECRET); }
  catch { return null; }
}

function requireAuth(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth?.startsWith('Bearer ')) return res.status(401).json({ error: 'Unauthorized' });
  const decoded = verifyToken(auth.slice(7));
  if (!decoded) return res.status(401).json({ error: 'Invalid or expired token' });
  req.userId = decoded.userId;
  next();
}

/**
 * Who is asking, if anyone — for routes that are PUBLIC but do more when they
 * know the player, like the Journey's level questions narrowing to the ones
 * that person rated a Knowledge Gap. A missing or stale token is not an
 * error here: it just means no personalisation, so guests and signed-out
 * players keep getting the whole level rather than a 401.
 */
function optionalAuth(req, _res, next) {
  const auth = req.headers.authorization;
  if (auth?.startsWith('Bearer ')) {
    const decoded = verifyToken(auth.slice(7));
    if (decoded) req.userId = decoded.userId;
  }
  next();
}

// ── Per-user moderator permission ─────────────────────────────────────────────
// Two ways to be trusted, deliberately kept separate:
//   OWNER      — the x-admin-password header. Unlocks the whole admin panel,
//                including granting/revoking the flag below. Unchanged.
//   MODERATOR  — a signed-in user with users.is_admin. Deliberately NOT panel
//                access: official highlights, question notes and retiring a
//                bad question. Nothing here can reach settings, users, imports
//                or anything else, so a compromised moderator account can only
//                affect question content — and retiring is reversible.
//
// Never trust a client-supplied flag: the token carries only a userId, so the
// permission is read from the row every time.
async function moderatorFrom(req) {
  if (req.headers['x-admin-password'] && isOwnerPassword(req)) {
    return { ok: true, userId: null, via: 'owner' };
  }
  const auth = req.headers.authorization;
  const decoded = auth?.startsWith('Bearer ') ? verifyToken(auth.slice(7)) : null;
  if (!decoded || !supabase) return { ok: false };
  try {
    const { data, error } = await supabase
      .from('users').select('is_admin').eq('id', decoded.userId).maybeSingle();
    // Column missing (migration not run yet) or lookup failed → not a moderator.
    // Fail CLOSED: never widen permission because a check errored.
    //
    // The REASON is carried out now. Failing closed is right, but it made
    // "the column was never created" and "you simply were not granted it"
    // identical from the outside — and the first is a database job while the
    // second is a two-click one. Nothing here changes who passes.
    if (error) {
      const missing = /is_admin/i.test(`${error.message || ''} ${error.details || ''}`)
        || error.code === '42703';
      return { ok: false, userId: decoded.userId, reason: missing ? 'missing_column' : 'lookup_failed' };
    }
    if (!data) return { ok: false, userId: decoded.userId, reason: 'no_user_row' };
    if (!data.is_admin) return { ok: false, userId: decoded.userId, reason: 'not_granted' };
    return { ok: true, userId: decoded.userId, via: 'moderator' };
  } catch (err) {
    return { ok: false, userId: decoded.userId, reason: 'lookup_failed' };
  }
}

// ── Passport Google OAuth ──────────────────────────────────────────────────────

passport.serializeUser((user, done) => done(null, user.id));

// Session is only used for the OAuth handshake — no need to re-fetch from DB
passport.deserializeUser((id, done) => done(null, { id }));

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  passport.use(new GoogleStrategy(
    {
      clientID:     process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL:  'https://usmle-battle-royale-production.up.railway.app/auth/google/callback',
    },
    async (accessToken, refreshToken, profile, done) => {
      if (!supabase) {
        // No DB — return a minimal user object so auth still works end-to-end
        return done(null, {
          id: profile.id,
          google_id: profile.id,
          email: profile.emails?.[0]?.value,
          username: profile.displayName,
          avatar_url: profile.photos?.[0]?.value,
        });
      }
      try {
        const googleId  = profile.id;
        const email     = profile.emails?.[0]?.value ?? null;
        const avatarUrl = profile.photos?.[0]?.value ?? null;

        // Upsert: create user on first login, refresh email/avatar on subsequent logins.
        // username is NOT included so existing usernames are never overwritten.
        const { data: user, error: upsertErr } = await supabase
          .from('users')
          .upsert(
            { google_id: googleId, email, avatar_url: avatarUrl },
            { onConflict: 'google_id', ignoreDuplicates: false }
          )
          .select('*')
          .single();

        if (upsertErr) return done(upsertErr);
        if (!user) return done(new Error('Failed to create or retrieve user record'));

        done(null, user);
      } catch (err) { done(err); }
    }
  ));
  console.log('[Auth] Google OAuth strategy registered');
} else {
  console.warn('[Auth] GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET not set — OAuth disabled');
}

// ── Lobby ID generation ────────────────────────────────────────────────────────

const ID_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function generateLobbyId() {
  let id;
  do {
    id = Array.from({ length: 6 }, () => ID_CHARS[Math.floor(Math.random() * ID_CHARS.length)]).join('');
  } while (lobbies.has(id));
  return id;
}

function makeLobby(hostSocketId, subject = 'all', gameMode = 'battle_royale', difficulty = 'easy') {
  const id = generateLobbyId();
  const lobby = {
    id,
    hostId: hostSocketId,
    createdAt: Date.now(),
    status: 'waiting',
    subject,
    gameMode,
    difficulty,  // 'easy' or 'hard'
    openToQuickJoin: true,
    players:       new Map(),
    questionQueue: [],
    questionIdx:   -1,
    round:         0,
    timer:         null,
    answers:       new Map(),
    correctCounts: new Map(),
    // Speed Race
    raceCorrects:      null,
    raceFinishedOrder: [],
    raceTimer:         null,
    // Trivia Pursuit
    triviaPlayerOrder:      [],
    triviaTurnIdx:          0,
    triviaWedges:           null,
    triviaPositions:        null,
    triviaCurrentPlayerId:  null,
    triviaCurrentCategory:  null,
    triviaCurrentQuestion:  null,
    triviaIsHQ:             false,
    triviaCanEarnWedge:     false,
    triviaIsFinalQuestion:  false,
    // PvP Duel (initialized in startPvpDuel)
    duelHp:          null,   // socketId → current HP
    duelDamage:      null,   // socketId → cumulative damage dealt
    duelCorrects:    null,   // socketId → correct answers landed
    duelAnswerTimes: null,   // socketId → server-received timestamp (per round)
    duelPlacements:  null,   // socketId → final placement (set by endPvpDuel; draw = both 1)
  };
  lobbies.set(id, lobby);
  return lobby;
}

// ── Lobby helpers ──────────────────────────────────────────────────────────────

function alivePlayers(lobby) {
  return [...lobby.players.values()].filter(p => p.alive);
}

function lobbyPayload(lobby) {
  return {
    lobbyId:         lobby.id,
    hostId:          lobby.hostId,
    status:          lobby.status,
    subject:         lobby.subject,
    gameMode:        lobby.gameMode,
    openToQuickJoin: lobby.openToQuickJoin !== false,
    // Carried for every mode, so the player who JOINS sees what they are
    // walking into — which questions, which systems — and not just the host
    // who chose it. The duel-only fields are ignored by the other modes.
    duelOptions:     lobby.duelOptions || null,
    // MedJinx has its own settings (rounds, clock, systems) and none of the
    // question-source ones above.
    medjinxOptions:  lobby.gameMode === 'medjinx'
      ? medjinx.sanitizeOptions(lobby.medjinxOptions)
      : null,
    // Scan Master: which systems, how many pictures.
    scanOptions:     lobby.gameMode === 'scan_master'
      ? scanMaster.sanitizeOptions(lobby.scanOptions)
      : null,
    // Clue Ladder: which systems, how many cases, how long a case lasts.
    clOptions:       lobby.gameMode === 'clue_ladder'
      ? clueLadder.sanitizeOptions(lobby.clOptions)
      : null,
    // System Sprint: which system, which exam, how many questions.
    ssOptions:       lobby.gameMode === 'system_sprint'
      ? { ...systemSprint.sanitizeOptions(lobby.ssOptions), picks: systemSprint.picksOf(lobby) }
      : null,
    players:         [...lobby.players.values()].map(p => ({
      id: p.id, username: p.username, clanTag: p.clanTag || null,
      lives: p.lives, score: p.score, alive: p.alive, isBot: p.isBot || false,
    })),
  };
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function clearTimer(lobby) {
  if (lobby.timer) { clearTimeout(lobby.timer); lobby.timer = null; }
}

// Duels used to start themselves the moment a second player arrived. They no
// longer do: the host presses Start, like every other mode.
//
// Auto-start made the lobby unusable as a lobby — the host could not finish
// choosing a pool, a chapter or the systems, because the duel began the
// instant somebody walked in. It also meant quick join could not be allowed
// anywhere near a duel, since joining one WAS entering a ranked match.
//
// Kept as a no-op function rather than deleted so every call site stays a
// single, obvious line that says "a second player arrived" — and so nothing
// silently resurrects the behaviour.
function maybeAutoStartDuel(_lobby) { /* the host starts the duel now */ }

// ── Power-up system ────────────────────────────────────────────────────────────

const POWERUP_POOL = ['50_50', 'extra_time', 'skip', 'freeze', 'double_xp'];

function assignPowerups(lobby) {
  lobby.playerPowerups   = new Map();
  lobby.usedPowerupThisQ = new Set();
  lobby.frozenPlayers    = new Map();
  lobby.pendingDoubleXp  = new Set();
  lobby.powerupXpBonus   = new Map();
  for (const p of lobby.players.values()) {
    if (p.isBot) continue;
    const picks = shuffle([...POWERUP_POOL]).slice(0, 2);
    lobby.playerPowerups.set(p.id, picks);
  }
}

// ── Answer checking helper ─────────────────────────────────────────────────────

function isAnswerCorrect(submittedAnswer, question) {
  console.log('[isAnswerCorrect] Input:', {
    submittedAnswer,
    questionCorrect: question?.correct
  });

  if (!submittedAnswer || !question || !question.correct) {
    console.log('[isAnswerCorrect] Missing data, returning false');
    return false;
  }

  // Both should now be letters (A, B, C...) - simple comparison
  const result = submittedAnswer.trim().toUpperCase() === String(question.correct).trim().toUpperCase();
  console.log('[isAnswerCorrect] Result:', result);
  return result;
}

// ── Streak helpers ─────────────────────────────────────────────────────────────

function updateStreak(lobby, playerId, correct) {
  if (!lobby.streaks)       lobby.streaks       = new Map();
  if (!lobby.bonusCorrects) lobby.bonusCorrects = new Map();
  const old       = lobby.streaks.get(playerId) || 0;
  const newStreak = correct ? old + 1 : 0;
  lobby.streaks.set(playerId, newStreak);
  if (correct && newStreak >= 3) {
    lobby.bonusCorrects.set(playerId, (lobby.bonusCorrects.get(playerId) || 0) + 1);
  }
  return { streak: newStreak, onFire: correct && newStreak === 3 };
}

function streakSnapshot(lobby) {
  const out = {};
  if (!lobby.streaks) return out;
  for (const [id, s] of lobby.streaks) out[id] = s;
  return out;
}

// ── Game flow ──────────────────────────────────────────────────────────────────

// ── Buzz Fun ───────────────────────────────────────────────────────────────────

const BUZZ_FUN_ROUNDS = 30;
// The built-in card bank (server/buzzfun): high-yield buzzwords by subject.
const { BUZZ_BANK, BUZZ_MEDWORLD_BANK, BUZZ_BANKS } = require('./buzzfun');

/**
 * Buzz Fun's own pool: the built-in cards plus any an admin has tagged
 * buzz_fun (an admin card wins over a built-in one with the same clue), then
 * narrowed to the subjects the host picked — the match-settings systems row,
 * or the lobby's single subject. Narrowing is skipped if it would leave too
 * few cards for a game.
 *
 * With the host's bank set to "medworld" (duelOptions.buzzBank) the pool is the
 * Medworld Buzz Fun cards instead — one per Medworld question — and
 * admin cards are left out.
 */
function buzzFunOwnPool(lobby) {
  const opts = lobby.duelOptions ? sanitizeDuelOptions(lobby.duelOptions) : null;
  let pool;
  if (opts && opts.buzzBank === 'medworld') {
    pool = [...BUZZ_MEDWORLD_BANK];
  } else {
    const admin = questionBank.filter(q => (q.game_modes || []).includes('buzz_fun'));
    const seen = new Set(admin.map(q => String(q.question || '').trim().toLowerCase()));
    pool = [...admin, ...BUZZ_BANK.filter(c => !seen.has(c.question.trim().toLowerCase()))];
  }
  const chosen = opts ? opts.subjects : [];
  const want = new Set(chosen.length ? chosen : (lobby.subject && lobby.subject !== 'all' ? [String(lobby.subject).toLowerCase()] : []));
  if (want.size) {
    const narrowed = pool.filter(q => want.has(String(q.subject || '').toLowerCase()));
    if (narrowed.length >= MATCH_POOL_MIN) pool = narrowed;
  }
  return pool;
}

// ── Cards got wrong recently ────────────────────────────────────────────────
// A card counts as missed when a player answered it wrong or let the clock
// run out; answering it right later clears it. Each browser keeps its own
// list (client buzzSeen.js, sent with buzz_seen_today) and the server keeps
// one per signed-in account (in memory, like the seen-today lists). The
// "review wrong cards" run (duelOptions.buzzWrongDays) plays the cards anyone
// in the room missed in the last N days.
const BUZZ_WRONG_DAY_CHOICES = [1, 3, 7, 14];
const BUZZ_WRONG_KEEP_MS = 14 * 86400000;
const BUZZ_WRONG_MAX = 3000;
const buzzWrongByUser = new Map();   // userId -> Map(cardId -> missedAt ms)

function buzzWrongPrune(map) {
  const cutoff = Date.now() - BUZZ_WRONG_KEEP_MS;
  for (const [id, at] of map) if (at < cutoff) map.delete(id);
  while (map.size > BUZZ_WRONG_MAX) map.delete(map.keys().next().value);
}
function buzzUserWrong(userId) {
  if (!userId) return null;
  let m = buzzWrongByUser.get(userId);
  if (!m) { m = new Map(); buzzWrongByUser.set(userId, m); }
  return m;
}
// After a card: remember a miss, or clear it on a right answer.
function buzzNoteResult(p, id, correct) {
  if (p.isBot || id == null) return;
  const key = String(id);
  if (!(p.buzzWrong instanceof Map)) p.buzzWrong = new Map();
  const mine = buzzUserWrong(io.sockets.sockets.get(p.id)?.userId);
  for (const m of [p.buzzWrong, mine]) {
    if (!m) continue;
    if (correct) m.delete(key);
    else { m.delete(key); m.set(key, Date.now()); buzzWrongPrune(m); }
  }
}
// Every card a human in the lobby missed in the last `days` days.
function buzzLobbyWrong(lobby, days) {
  const cutoff = Date.now() - days * 86400000;
  const all = new Set();
  for (const p of lobby.players.values()) {
    if (p.isBot) continue;
    const mine = buzzUserWrong(io.sockets.sockets.get(p.id)?.userId);
    for (const m of [p.buzzWrong, mine]) {
      if (!(m instanceof Map)) continue;
      for (const [id, at] of m) if (at >= cutoff) all.add(id);
    }
  }
  return all;
}
// The review pool: this bank's cards (strictly the chosen systems, if any)
// that someone here missed recently.
function buzzFunWrongPool(lobby, days) {
  const opts = lobby.duelOptions ? sanitizeDuelOptions(lobby.duelOptions) : null;
  const wrong = buzzLobbyWrong(lobby, days);
  if (!wrong.size) return [];
  let pool;
  if (opts && opts.buzzBank === 'medworld') {
    pool = [...BUZZ_MEDWORLD_BANK];
  } else {
    const admin = questionBank.filter(q => (q.game_modes || []).includes('buzz_fun'));
    const seen = new Set(admin.map(q => String(q.question || '').trim().toLowerCase()));
    pool = [...admin, ...BUZZ_BANK.filter(c => !seen.has(c.question.trim().toLowerCase()))];
  }
  const chosen = new Set(opts ? opts.subjects : []);
  return pool.filter(q => wrong.has(String(q.id))
    && (!chosen.size || chosen.has(String(q.subject || '').toLowerCase())));
}

/**
 * How long a card stays up: twenty seconds, every card (fifteen felt rushed). (Eight was too short
 * to read a long clue; a length-based 10–18 s made the clock unpredictable.)
 * Speed still pays: the bonus is measured against this clock.
 */
const BUZZ_FUN_SECONDS = 20;
function buzzFunSeconds() { return BUZZ_FUN_SECONDS; }

// A topic-focused match plays every card in the chosen topics (up to this
// many), rather than a random 30 across everything.
const BUZZ_FUN_TOPIC_MAX = 60;
const BUZZ_SECTION_HEADSUP_MS = 3200;

/**
 * When the host picked topics: one section per topic, IN THE ORDER PICKED,
 * each shuffled inside itself. If the topics add up to more than
 * BUZZ_FUN_TOPIC_MAX, every section is trimmed in proportion so the last one
 * is not starved. Returns null when no usable topics were chosen.
 */
function buzzFunSections(lobby, pool) {
  const chosen = lobby.duelOptions ? sanitizeDuelOptions(lobby.duelOptions).topics : [];
  if (!chosen.length) return null;
  const groups = chosen
    .map(key => {
      const [subject, topic] = key.split('::');
      const cards = pool.filter(q => String(q.subject || '').toLowerCase() === subject && q.topic === topic);
      return { key, subject, topic, cards: shuffle(cards) };
    })
    .filter(g => g.cards.length);
  if (!groups.length) return null;
  const total = groups.reduce((n, g) => n + g.cards.length, 0);
  // The host's card count caps the run (0 = every card); unset keeps the
  // default topic cap.
  const want = lobby.duelOptions ? sanitizeDuelOptions(lobby.duelOptions).buzzCards : null;
  const cap = want === 0 ? Infinity : (want || BUZZ_FUN_TOPIC_MAX);
  const scale = total > cap ? cap / total : 1;
  const queue = [];
  const list = groups.map((g, i) => {
    const take = Math.max(1, Math.floor(g.cards.length * scale));
    const cards = g.cards.slice(0, take).map(c => ({ ...c, buzzSection: i }));
    queue.push(...cards);
    return { index: i, key: g.key, topic: g.topic, subject: g.subject, count: cards.length };
  });
  return { queue, list };
}

// ── Cards already had today ─────────────────────────────────────────────────
// Each player's browser keeps the card ids it was shown today (client
// buzzSeen.js) and sends them on joining a Buzz Fun lobby (buzz_seen_today);
// the server also remembers them per signed-in account, which covers a second
// device. In memory only: a restart forgets, the browser's copy does not.
// "Today" is the player's own calendar day, as their browser reports it.
const BUZZ_SEEN_MAX = 3000;
// userId -> { day, ids: Set, prevDay, prevIds: Set } (today and yesterday)
const buzzSeenByUser = new Map();

function buzzDayOf(v) {
  return typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : new Date().toISOString().slice(0, 10);
}
// The calendar day before a YYYY-MM-DD day.
function buzzDayBefore(day) {
  const d = new Date(`${day}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}
function buzzUserEntry(userId, day) {
  if (!userId) return null;
  let e = buzzSeenByUser.get(userId);
  if (!e || e.day !== day) {
    // A new day: yesterday's list is kept as "yesterday", older ones go.
    const prev = e && e.day === buzzDayBefore(day) ? e.ids : new Set();
    e = { day, ids: new Set(), prevDay: buzzDayBefore(day), prevIds: prev };
    buzzSeenByUser.set(userId, e);
  }
  return e;
}
function buzzUserSeen(userId, day) { return buzzUserEntry(userId, day)?.ids || null; }
function buzzUserSeenYesterday(userId, day) { return buzzUserEntry(userId, day)?.prevIds || null; }
function addBuzzSeen(set, id) {
  set.add(id);
  if (set.size > BUZZ_SEEN_MAX) set.delete(set.values().next().value);
}
// Every card one player has had today (and yesterday too, when asked), from
// either record.
function buzzPlayerSeen(p, into = new Set(), withYesterday = false) {
  for (const id of p.buzzSeen || []) into.add(id);
  const uid = io.sockets.sockets.get(p.id)?.userId;
  const day = buzzDayOf(p.buzzSeenDay);
  for (const id of buzzUserSeen(uid, day) || []) into.add(id);
  if (withYesterday) {
    for (const id of p.buzzSeenPrev || []) into.add(id);
    for (const id of buzzUserSeenYesterday(uid, day) || []) into.add(id);
  }
  return into;
}
// Every card a human in the lobby has had today (and yesterday, when asked).
function buzzLobbySeen(lobby, withYesterday = false) {
  const all = new Set();
  for (const p of lobby.players.values()) {
    if (!p.isBot) buzzPlayerSeen(p, all, withYesterday);
  }
  return all;
}
// What "the bank" means for this run, in words: the topic(s) when the host
// focused on topics, else the system(s) the cards come from.
function buzzScopeLabel(lobby, cards) {
  const opts = lobby.duelOptions ? sanitizeDuelOptions(lobby.duelOptions) : null;
  if (opts && opts.topics.length) {
    const names = opts.topics.map(k => k.split('::')[1]).filter(Boolean);
    return names.length === 1 ? names[0] : `these ${names.length} topics`;
  }
  const names = opts && opts.buzzBank === 'medworld' ? BUZZ_MEDWORLD_SUBJECT_NAMES : BUZZ_SUBJECT_NAMES;
  const subs = [...new Set(cards.map(q => String(q.subject || '').toLowerCase()).filter(Boolean))];
  if (!subs.length || subs.length > 3) return 'this selection';
  const words = subs.map(x => names[x] || x.charAt(0).toUpperCase() + x.slice(1));
  return words.length === 1 ? words[0] : `${words.slice(0, -1).join(', ')} and ${words[words.length - 1]}`;
}
// Cards in this run's bank a player has not had today (results screen).
function buzzLeftFor(lobby, p) {
  const sc = lobby.buzzScope;
  if (!sc || p.isBot) return null;
  const seen = buzzPlayerSeen(p, new Set(), !!sc.withYesterday);
  const left = sc.ids.filter(id => !seen.has(id)).length;
  return { left, total: sc.ids.length, label: sc.label, replay: !!sc.replay, withYesterday: !!sc.withYesterday };
}
// The card on screen now counts as had, for everyone in the room.
function markBuzzCardSeen(lobby, q) {
  if (!q || q.id == null) return;
  const id = String(q.id);
  for (const p of lobby.players.values()) {
    if (p.isBot) continue;
    if (!(p.buzzSeen instanceof Set)) p.buzzSeen = new Set();
    addBuzzSeen(p.buzzSeen, id);
    const uid = io.sockets.sockets.get(p.id)?.userId;
    const mine = buzzUserSeen(uid, buzzDayOf(p.buzzSeenDay));
    if (mine) addBuzzSeen(mine, id);
  }
}

function startBuzzFun(lobby) {
  // Reviewing the cards missed in the last few days, or a normal run.
  const wrongDays = lobby.duelOptions ? sanitizeDuelOptions(lobby.duelOptions).buzzWrongDays : 0;
  // The host's chosen questions, or Buzz Fun's own.
  let pool = wrongDays ? buzzFunWrongPool(lobby, wrongDays) : matchPoolOr(lobby, buzzFunOwnPool(lobby));
  if (pool.length < 1) {
    io.to(lobby.id).emit('error', {
      message: wrongDays
        ? `No cards got wrong in the last ${wrongDays} days${lobby.duelOptions?.subjects?.length ? ' in these systems' : ''}. Pick another system or a longer window.`
        : 'No Buzz Fun questions available. Add some via the admin panel.',
    });
    return;
  }
  // Leave out what the room has already had today (on unless the host turned
  // it off). If that is everything, replay the lot rather than refuse to
  // start, and say so.
  // fullPool is the whole selection before today's cards come out: the
  // "bank" the cards-left count is measured against.
  const fullPool = pool;
  // A review run plays the missed cards even if they came up today.
  const skipSeen = !wrongDays && (!lobby.duelOptions || sanitizeDuelOptions(lobby.duelOptions).buzzSkipSeen);
  // Also leave out yesterday's cards (off unless the host turns it on).
  const withYesterday = skipSeen && !!lobby.duelOptions && sanitizeDuelOptions(lobby.duelOptions).buzzSkipYesterday;
  const whenWords = withYesterday ? 'today or yesterday' : 'today';
  let replay = false;
  if (skipSeen) {
    const seen = buzzLobbySeen(lobby, withYesterday);
    if (seen.size) {
      const fresh = pool.filter(q => !seen.has(String(q.id)));
      if (fresh.length) pool = fresh;
      else replay = true;
    }
  }

  lobby.status          = 'buzz_fun_question';
  lobby.round           = 0;
  lobby.streaks         = new Map();
  lobby.buzzFirstCorrect = null;
  lobby.buzzAnswerTimes  = new Map();
  lobby.buzzTimerStart   = 0;
  // Per-player tallies for the results screen.
  lobby.buzzStats        = new Map();

  const sections = buzzFunSections(lobby, pool);
  if (sections) {
    lobby.questionQueue = sections.queue;
    lobby.buzzSections  = sections.list;
  } else {
    const shuffled = shuffle(pool);
    // The host's card count (0 = all of them); unset keeps the default 30.
    const want = lobby.duelOptions ? sanitizeDuelOptions(lobby.duelOptions).buzzCards : null;
    // A review run plays every missed card unless the host set a number.
    const count = want === 0 || (wrongDays && want == null) ? shuffled.length : (want || BUZZ_FUN_ROUNDS);
    lobby.questionQueue = shuffled.slice(0, Math.min(count, shuffled.length));
    lobby.buzzSections  = null;
  }
  lobby.questionIdx   = -1;

  // Skipping today's cards: how far through the bank this run takes the room.
  lobby.buzzScope = null;
  let buzzStartNotice = null;
  if (wrongDays) {
    const run = lobby.questionQueue.length;
    buzzStartNotice = run < pool.length
      ? `Reviewing ${run} of the ${pool.length} cards missed in the last ${wrongDays} days.`
      : `Reviewing the ${run} card${run === 1 ? '' : 's'} missed in the last ${wrongDays} days. Get one right and it leaves the list.`;
  }
  if (skipSeen) {
    const opts = lobby.duelOptions ? sanitizeDuelOptions(lobby.duelOptions) : null;
    const topicKeys = new Set(sections && opts ? opts.topics : []);
    const scopeCards = topicKeys.size
      ? fullPool.filter(q => topicKeys.has(`${String(q.subject || '').toLowerCase()}::${q.topic}`))
      : fullPool;
    const label = buzzScopeLabel(lobby, scopeCards);
    lobby.buzzScope = { ids: [...new Set(scopeCards.map(q => String(q.id)))], label, replay, withYesterday };
    const run = lobby.questionQueue.length;
    if (replay) {
      buzzStartNotice = `You have already finished every card in ${label} ${whenWords}, so they are coming round again.`;
    } else {
      const seen = buzzLobbySeen(lobby, withYesterday);
      const freshLeft = lobby.buzzScope.ids.filter(id => !seen.has(id)).length;
      const after = Math.max(0, freshLeft - run);
      buzzStartNotice = after === 0
        ? `Last ${run} card${run === 1 ? '' : 's'} left in ${label}. Finish these and you have done the whole bank!`
        : `${freshLeft} cards left in ${label}. This run plays ${run}, leaving ${after}.`;
    }
  }

  for (const p of lobby.players.values()) { p.score = 0; p.alive = true; p.lives = 3; }
  lobby.buzzLastSection = null;
  lobby.buzzLastResults = null;
  lobby.buzzLastAnswer  = new Map();

  io.to(lobby.id).emit('game_start', { gameMode: 'buzz_fun', message: 'Buzz Fun begins!' });
  // After game_start, so it shows over the game screen.
  if (buzzStartNotice) io.to(lobby.id).emit('buzz_notice', { message: buzzStartNotice });
  // Each human gets a private key to take their seat back after a dropped
  // connection (see buzz_rejoin). A new socket has a new id, so without it a
  // phone that slept for a second was out of the match for good.
  for (const p of lobby.players.values()) {
    if (p.isBot) continue;
    p.rejoinKey = require('crypto').randomBytes(16).toString('hex');
    io.sockets.sockets.get(p.id)?.emit('buzz_rejoin_key', { lobbyId: lobby.id, key: p.rejoinKey });
  }
  setTimeout(() => nextBuzzFunQuestion(lobby), 1500);
}

function nextBuzzFunQuestion(lobby, { headsUpShown = false } = {}) {
  lobby.questionIdx++;
  if (lobby.questionIdx >= lobby.questionQueue.length) { endGame(lobby, 'questions_exhausted'); return; }

  // A new topic section starts here: say so, and give it a moment before
  // the card (the card's own clock does not start until it is shown).
  const sections = lobby.buzzSections;
  const cur = lobby.questionQueue[lobby.questionIdx];
  const prev = lobby.questionQueue[lobby.questionIdx - 1];
  if (sections && !headsUpShown && cur && cur.buzzSection != null
      && (!prev || prev.buzzSection !== cur.buzzSection)) {
    const sec = sections[cur.buzzSection];
    lobby.status = 'buzz_fun_section';
    // Kept, so a player who reconnects during the heads-up sees it too.
    lobby.buzzLastSection = {
      index: sec.index, total: sections.length,
      topic: sec.topic, subject: sec.subject,
      subjectName: BUZZ_SUBJECT_NAMES[sec.subject] || sec.subject,
      count: sec.count,
      next: sections[sec.index + 1] ? sections[sec.index + 1].topic : null,
    };
    io.to(lobby.id).emit('buzz_section', lobby.buzzLastSection);
    lobby.questionIdx--;   // the same card, served after the heads-up
    lobby.timer = setTimeout(() => nextBuzzFunQuestion(lobby, { headsUpShown: true }), BUZZ_SECTION_HEADSUP_MS);
    return;
  }

  lobby.round++;
  lobby.status            = 'buzz_fun_question';
  lobby.answers.clear();
  lobby.buzzFirstCorrect  = null;
  lobby.buzzAnswerTimes   = new Map();
  lobby.buzzTimerStart    = Date.now();

  // Shuffle + remap once per serve on a clone in the queue slot; processBuzzFunAnswers
  // re-reads the same slot, so emit, correct-check, and bots share one order.
  const q         = lobby.questionQueue[lobby.questionIdx] = withShuffledOptions(lobby.questionQueue[lobby.questionIdx]);
  const timeLimit = buzzFunSeconds(q);
  lobby.buzzTimeLimit = timeLimit;

  lobby.buzzLastResults = null;
  lobby.buzzLastAnswer  = new Map();
  io.to(lobby.id).emit('new_question', buzzQuestionPayload(lobby, timeLimit));
  markBuzzCardSeen(lobby, q);

  lobby.timerEnd = Date.now() + timeLimit * 1000;
  lobby.timer    = setTimeout(() => processBuzzFunAnswers(lobby), timeLimit * 1000);
  scheduleBotAnswers(lobby, q, timeLimit);
}

// The card as it goes out — also what a reconnecting player is sent again,
// with whatever is left of the clock as its timeLimit.
function buzzQuestionPayload(lobby, timeLimit) {
  const q = lobby.questionQueue[lobby.questionIdx];
  return {
    ...toPublicQuestion(q),
    round: lobby.round, timeLimit, alivePlayers: lobby.players.size,
    buzz_type: q.buzz_type || 'BUZZWORD',
    // Shown on the card as a chip; says nothing about which option is right.
    topic: q.topic || null,
    subject: q.subject || null,
    totalRounds: lobby.questionQueue.length,
    // Which section this card is in, for the HUD ("Section 2 of 3").
    section: (lobby.buzzSections && q.buzzSection != null)
      ? { index: q.buzzSection, total: lobby.buzzSections.length, topic: lobby.buzzSections[q.buzzSection].topic }
      : null,
  };
}

function processBuzzFunAnswers(lobby) {
  if (lobby.status !== 'buzz_fun_question') return;
  clearTimer(lobby);
  lobby.status = 'buzz_fun_reviewing';

  const q       = lobby.questionQueue[lobby.questionIdx];
  const results = [];

  for (const player of lobby.players.values()) {
    const answer     = lobby.answers.get(player.id);
    const correct    = isAnswerCorrect(answer, q);
    const answerTime = lobby.buzzAnswerTimes.get(player.id) ?? null;

    let pointsEarned = 0;
    if (correct) {
      pointsEarned = 100;
      if (answerTime !== null) {
        const speedBonus = Math.round(50 * Math.max(0, 1 - answerTime / ((lobby.buzzTimeLimit || 8) * 1000)));
        pointsEarned += speedBonus;
      }
      if (lobby.buzzFirstCorrect === player.id) pointsEarned += 50;
      player.score += pointsEarned;
    }

    const sr = updateStreak(lobby, player.id, correct);
    results.push({ id: player.id, username: player.username, answered: answer !== undefined, correct, lives: 3, alive: true, streak: sr.streak });
    if (lobby.buzzStats) {
      const st = lobby.buzzStats.get(player.id) || { correct: 0, answered: 0, bestStreak: 0, firsts: 0, fastestMs: null, topics: {} };
      if (answer !== undefined) st.answered++;
      if (correct) {
        st.correct++;
        if (lobby.buzzFirstCorrect === player.id) st.firsts++;
        if (answerTime !== null && (st.fastestMs === null || answerTime < st.fastestMs)) st.fastestMs = answerTime;
      }
      st.bestStreak = Math.max(st.bestStreak, sr.streak || 0);
      const tk = q.topic || 'Mixed';
      const tt = st.topics[tk] || (st.topics[tk] = { correct: 0, total: 0 });
      tt.total++;
      if (correct) tt.correct++;
      lobby.buzzStats.set(player.id, st);
    }
    trackPlayerAnswer(player.id, q, { answered: answer !== undefined, correct });
    buzzNoteResult(player, q.id, correct);

    const explanation = (lobby.difficulty === 'hard' ? gameSettings.hardModeHideExplanations : gameSettings.easyModeHideExplanations)
      ? ''
      : (q.explanation || '');
    const sock = io.sockets.sockets.get(player.id);
    const payload = answerResultPayload({
      isCorrect: correct, q,
      extras: {
        lives: 3, alive: true,
        score: player.score, explanation,
        streak: sr.streak, onFire: sr.onFire, pointsEarned,
        // So the browser can keep its own list of missed cards.
        buzzCard: { id: q.id == null ? null : String(q.id), subject: String(q.subject || '').toLowerCase(), bank: lobby.duelOptions?.buzzBank === 'medworld' ? 'medworld' : 'vanilla' },
      },
    });
    if (!player.isBot && lobby.buzzLastAnswer) lobby.buzzLastAnswer.set(player.id, payload);
    if (sock) sock.emit('answer_result', payload);
  }

  const snapshot = [...lobby.players.values()].map(p => ({
    id: p.id, username: p.username, lives: 3, score: p.score, alive: true,
    streak: lobby.streaks?.get(p.id) || 0,
  }));

  const explanation = (lobby.difficulty === 'hard' ? gameSettings.hardModeHideExplanations : gameSettings.easyModeHideExplanations)
    ? ''
    : (q.explanation || '');
  lobby.buzzLastResults = {
    results, correctAnswer: q.correct, explanation, eliminated: [], players: snapshot,
  };
  io.to(lobby.id).emit('round_results', lobby.buzzLastResults);

  const explanationDelay = lobby.difficulty === 'hard'
    ? (gameSettings.hardModeHideExplanations ? 2500 : 22000)  // HARDCODED: 20s explanation + 2s buffer
    : (gameSettings.easyModeHideExplanations ? 2500 : ((gameSettings.easyModeExplanationTime || gameSettings.explanationTime || 5) * 1000 + 2000));
  // The wait is a backstop, not a sentence: when every human player has
  // pressed Next it moves on (bots never vote, so they are not counted, and
  // a solo player moves on at once). See skip_explanation.
  const last = lobby.questionIdx >= lobby.questionQueue.length - 1;
  scheduleDuelAdvance(
    lobby,
    last ? () => endGame(lobby, 'questions_exhausted') : () => nextBuzzFunQuestion(lobby),
    explanationDelay,
    true,
  );
  io.to(lobby.id).emit('duel_skip_votes', { votes: 0, need: buzzHumans(lobby) });
}

// The players whose vote a Buzz Fun skip needs: everyone but the bots, and
// anyone whose connection has dropped (they cannot vote until they are back).
function buzzHumans(lobby) {
  return Math.max(1, [...lobby.players.values()].filter(p => !p.isBot && !p.disconnectedAt).length);
}

// Players who can still answer this card (a dropped connection cannot).
function buzzConnectedCount(lobby) {
  return [...lobby.players.values()].filter(p => !p.disconnectedAt).length;
}

const BUZZ_REJOIN_GRACE_MS = 60 * 1000;

// Move a Buzz Fun seat from one socket id to another. Everything per-player
// on the lobby is a Map or Set keyed by socket id, so all of it moves.
function rebindBuzzPlayer(lobby, oldId, newId) {
  const p = lobby.players.get(oldId);
  if (!p) return;
  lobby.players.delete(oldId);
  p.id = newId;
  lobby.players.set(newId, p);
  for (const v of Object.values(lobby)) {
    if (v === lobby.players) continue;
    if (v instanceof Map && v.has(oldId)) { v.set(newId, v.get(oldId)); v.delete(oldId); }
    else if (v instanceof Set && v.has(oldId)) { v.delete(oldId); v.add(newId); }
  }
  if (lobby.hostId === oldId) lobby.hostId = newId;
  if (lobby.buzzFirstCorrect === oldId) lobby.buzzFirstCorrect = newId;
  // The stored results name players by id; the client finds itself by id.
  const r = lobby.buzzLastResults;
  if (r) for (const list of [r.results, r.players]) for (const row of list || []) if (row.id === oldId) row.id = newId;
}

// Everything a reconnecting Buzz Fun player needs to be back where the match
// is: the card (with what is left of its clock), the verdict and explanation,
// or the section heads-up — and the pause, if they were paused.
function sendBuzzState(lobby, socket) {
  socket.emit('lobby_update', lobbyPayload(lobby));
  const now = Date.now();
  if (lobby.status === 'buzz_fun_section' && lobby.buzzLastSection) {
    socket.emit('buzz_section', lobby.buzzLastSection);
  } else if (lobby.status === 'buzz_fun_question' && lobby.questionQueue[lobby.questionIdx]) {
    const leftMs = lobby.buzzPause ? lobby.buzzPause.remaining : Math.max(0, (lobby.timerEnd || now) - now);
    const mine = lobby.answers.get(socket.id);
    socket.emit('new_question', {
      ...buzzQuestionPayload(lobby, Math.max(1, Math.ceil(leftMs / 1000))),
      ...(mine !== undefined ? { alreadyAnswered: true, myAnswer: mine } : {}),
    });
  } else if (lobby.status === 'buzz_fun_reviewing' && lobby.buzzLastResults) {
    const mine = lobby.buzzLastAnswer?.get(socket.id);
    if (mine) socket.emit('answer_result', mine);
    socket.emit('round_results', lobby.buzzLastResults);
    socket.emit('duel_skip_votes', { votes: lobby.duelSkipVotes ? lobby.duelSkipVotes.size : 0, need: buzzHumans(lobby) });
  }
  if (lobby.buzzPause) {
    socket.emit('buzz_pause', { paused: true, phase: lobby.buzzPause.phase, remainingMs: lobby.buzzPause.remaining });
  }
}

/**
 * The questions a lobby's match will be played from, when its host chose.
 *
 * Every mode used to be locked to its own tag on the bank: a Medathon was
 * Medathon's questions and nothing else. The host picks now — any bank tag,
 * everything at once, or the First Aid Journey (Thorough or Rapid), which
 * lives in Supabase rather than in memory and so needs fetching.
 *
 * Sets lobby.matchPool, or leaves it null for "this mode's own questions".
 * Too thin a pool is left null as well: a mode falling back to what it
 * always played is a better answer than four questions and a dead round.
 */
const MATCH_POOL_MIN = 5;

async function resolveMatchPool(lobby) {
  lobby.matchPool = null;
  // Buzz Fun always plays its own cards; only its systems can be narrowed
  // (buzzFunOwnPool). A source left over from another mode's lobby, or sent
  // by a hand-made request, is ignored rather than honoured.
  if (lobby.gameMode === 'buzz_fun') return;
  // Nothing chosen at all. Not the same as choosing: the sanitizer's default
  // source is the DUEL's pool, which would be the wrong bank to hand a
  // Medathon whose host never opened the settings.
  if (!lobby.duelOptions) return;
  const opts = sanitizeDuelOptions(lobby.duelOptions);
  if (opts.source === MATCH_DEFAULT_SOURCE) return;

  let pool;
  if (opts.source === DUEL_JOURNEY_SOURCE) {
    pool = await journeyDuelPool(opts, opts.journeyTrack).catch(() => []);
  } else if (opts.source === 'all') {
    pool = questionBank.slice();
  } else if (hyFun.SOURCES.includes(opts.source)) {
    pool = hyFun.poolFor(opts.source);
  } else {
    pool = questionBank.filter(q => (q.game_modes || []).includes(opts.source));
  }

  // Narrowed by system, the same way a duel is. The Journey has no systems —
  // it is organised by chapter, which is already the choice for that source.
  if (opts.subjects.length && opts.source !== DUEL_JOURNEY_SOURCE) {
    const want = new Set(opts.subjects);
    const narrowed = pool.filter(q => want.has(String(q.subject || '').toLowerCase()));
    if (narrowed.length >= MATCH_POOL_MIN) pool = narrowed;
  }

  if (pool.length >= MATCH_POOL_MIN) lobby.matchPool = pool;
  else console.warn(`[match] ${lobby.id}: '${opts.source}' had ${pool.length} questions — playing the mode's own.`);
}

// What a mode should actually play: the host's choice when there is one,
// otherwise the pool that mode has always built for itself.
function matchPoolOr(lobby, ownPool) {
  return Array.isArray(lobby.matchPool) && lobby.matchPool.length >= MATCH_POOL_MIN
    ? lobby.matchPool
    : ownPool;
}

function startGame(lobby) {
  // Wall-clock start for the activity log. Set here, above the mode dispatch,
  // because this is the ONLY entry point into any mode's start function — so
  // one assignment covers all six modes. Read by awardXP at game over.
  lobby.sessionStartedAt = Date.now();

  // A duel resolves its own pool inside startPvpDuel, where the fallback is
  // reported to both players; every other mode resolves it here first. The
  // await is real only for the Journey, which is a Supabase round trip —
  // everything else settles on the spot.
  if (lobby.gameMode !== 'pvp_duel') {
    // The resolve is asynchronous, so the lobby is briefly still 'waiting'
    // and a second Start would run the whole thing twice.
    if (lobby.starting) return;
    lobby.starting = true;
    resolveMatchPool(lobby).then(() => startGameWithPool(lobby)).catch(() => startGameWithPool(lobby));
    return;
  }
  return startGameWithPool(lobby);
}

// Buzz Fun can be played solo; every other mode needs a second player (a
// bot counts).
// Clue Ladder can be played alone too: the score is your own attempt count.
// System Sprint too: most correct answers is a score you can chase alone.
const minPlayersFor = (lobby) => (['buzz_fun', 'clue_ladder', 'system_sprint'].includes(lobby.gameMode) ? 1 : 2);

function startGameWithPool(lobby) {
  lobby.starting = false;
  // Everyone may have left while the pool was being fetched.
  if (lobby.players.size < minPlayersFor(lobby)) return;
  if (lobby.gameMode === 'speed_race')     return startSpeedRace(lobby);
  if (lobby.gameMode === 'trivia_pursuit') return startTriviaPursuit(lobby);
  if (lobby.gameMode === 'buzz_fun')       return startBuzzFun(lobby);
  if (lobby.gameMode === 'pvp_duel')       return startPvpDuel(lobby);
  if (lobby.gameMode === 'medathon')       return startMedathon(lobby);
  if (lobby.gameMode === 'medjinx')        return medjinx.start(lobby);
  if (lobby.gameMode === 'scan_master')    return scanMaster.start(lobby);
  if (lobby.gameMode === 'clue_ladder')    return clueLadder.start(lobby);
  if (lobby.gameMode === 'system_sprint')  return systemSprint.start(lobby);

  // ── Battle Royale & Scan Master ────────────────────────────────────────────
  // Guard: Scan Master needs image questions
  if (lobby.gameMode === 'scan_master') {
    const imagePool = questionBank.filter(q => q.image_url && (q.game_modes || []).includes('scan_master'));
    if (imagePool.length < 1) {
      io.to(lobby.id).emit('error', { message: 'No image questions available yet. Add some via the admin panel.' });
      return;
    }
  }

  lobby.status        = 'question';
  lobby.round         = 0;
  lobby.correctCounts = new Map();
  lobby.streaks       = new Map();
  lobby.bonusCorrects = new Map();
  lobby.suddenDeath   = false;
  assignPowerups(lobby);

  let pool;
  if (lobby.gameMode === 'scan_master') {
    // Scan Master is images — that IS the mode. A chosen pool is honoured
    // only for the questions in it that have one, and only if there are
    // enough of them to play.
    const own = questionBank.filter(q => q.image_url && (q.game_modes || []).includes('scan_master'));
    const picked = (lobby.matchPool || []).filter(q => q.image_url);
    pool = picked.length >= MATCH_POOL_MIN ? picked : own;
  } else {
    const brPool = matchPoolOr(lobby, questionBank.filter(q => (q.game_modes || ['battle_royale']).includes('battle_royale')));
    const raw = lobby.subject === 'all'
      ? brPool
      : brPool.filter(q => q.subject === lobby.subject);
    pool = raw.length >= 5 ? raw : brPool;
  }
  lobby.questionQueue = shuffle(pool);
  lobby.questionIdx   = -1;

  const lives = gameSettings.startingLives;
  for (const p of lobby.players.values()) {
    p.lives = lives; p.score = 0; p.alive = true;
  }

  io.to(lobby.id).emit('game_start', { gameMode: lobby.gameMode, message: 'Battle begins!' });
  for (const [pid, pups] of lobby.playerPowerups) {
    const sock = io.sockets.sockets.get(pid);
    if (sock) sock.emit('powerup_assigned', { powerups: pups });
  }
  setTimeout(() => nextQuestion(lobby), 1500);
}

function nextQuestion(lobby) {
  lobby.questionIdx++;

  if (lobby.questionIdx >= lobby.questionQueue.length) {
    endGame(lobby, 'questions_exhausted');
    return;
  }

  const alive = alivePlayers(lobby);
  if (alive.length <= 1) { endGame(lobby, 'last_standing'); return; }

  lobby.round++;
  lobby.status = 'question';
  lobby.answers.clear();
  if (lobby.usedPowerupThisQ) lobby.usedPowerupThisQ.clear();
  if (lobby.frozenPlayers)   lobby.frozenPlayers.clear();

  // Shuffle options + remap correct ONCE per serve, on a clone stored back in the
  // queue slot (canonical questionBank entry is never mutated). processAnswers
  // re-reads this same slot, so emit, the correct-check, and bots all use the
  // identical shuffled order. All players see one order.
  const q         = lobby.questionQueue[lobby.questionIdx] = withShuffledOptions(lobby.questionQueue[lobby.questionIdx]);
  // Per-question difficulty timer (server-authoritative): each question uses the
  // admin per-difficulty timer matching ITS OWN difficulty. This single value drives
  // the new_question emit, lobby.timerEnd, the round-advance setTimeout, and bot
  // scheduling below, so server/clients/bots all sync to the same duration.
  const timeLimit = lobby.suddenDeath ? gameSettings.suddenDeathTimer
    : lobby.gameMode === 'scan_master' ? gameSettings.timerScanMaster
    : (q.difficulty === 'hard' ? gameSettings.hardModeTimer : gameSettings.easyModeTimer);

  io.to(lobby.id).emit('new_question', {
    ...toPublicQuestion(q),
    round: lobby.round, timeLimit, alivePlayers: alive.length,
    suddenDeath: lobby.suddenDeath || false,
  });

  lobby.timerEnd = Date.now() + timeLimit * 1000;
  lobby.timer    = setTimeout(() => processAnswers(lobby), timeLimit * 1000);
  scheduleBotAnswers(lobby, q, timeLimit);
}

function processAnswers(lobby) {
  if (lobby.status !== 'question') return;
  clearTimer(lobby);
  lobby.status = 'reviewing';

  const q          = lobby.questionQueue[lobby.questionIdx];
  const eliminated = [];
  const results    = [];

  for (const player of lobby.players.values()) {
    if (!player.alive) continue;

    const answer      = lobby.answers.get(player.id);
    const frozenUntil = lobby.frozenPlayers?.get(player.id);
    const isFrozen    = frozenUntil && Date.now() < frozenUntil;
    const isSkip      = answer === '__skip__' || isFrozen;

    let correct = false;
    let streak  = lobby.streaks?.get(player.id) || 0;
    let onFire  = false;

    if (!isSkip) {
      const isCorrectAnswer = isAnswerCorrect(answer, q);
      const sr = updateStreak(lobby, player.id, isCorrectAnswer);
      streak  = sr.streak;
      onFire  = sr.onFire;
      correct = isCorrectAnswer;
    }

    // A skipped/frozen/timed-out player still SAW the question; only a real
    // submission counts as an attempt.
    trackPlayerAnswer(player.id, q, { answered: !isSkip && answer !== undefined, correct });

    if (correct && lobby.pendingDoubleXp?.has(player.id)) {
      lobby.powerupXpBonus.set(player.id, (lobby.powerupXpBonus.get(player.id) || 0) + XP_PER_CORRECT);
      lobby.pendingDoubleXp.delete(player.id);
    }

    if (lobby.suddenDeath) {
      if (!correct && !isSkip) {
        player.lives = 0;
        player.alive = false;
        eliminated.push(player.username);
      }
    } else {
      if (correct) {
        player.score += 100;
        lobby.correctCounts.set(player.id, (lobby.correctCounts.get(player.id) || 0) + 1);
      } else if (!isSkip) {
        player.lives = Math.max(0, player.lives - 1);
        if (player.lives === 0) { player.alive = false; eliminated.push(player.username); }
      }
    }

    results.push({
      id: player.id, username: player.username,
      answered: answer !== undefined, correct, lives: player.lives, alive: player.alive,
      streak,
    });

    const sock = io.sockets.sockets.get(player.id);
    if (sock) {
      const explanation = (lobby.difficulty === 'hard' ? gameSettings.hardModeHideExplanations : gameSettings.easyModeHideExplanations)
        ? ''
        : (q.explanation || '');
      sock.emit('answer_result', answerResultPayload({
        isCorrect: correct, q,
        extras: {
          lives: player.lives, alive: player.alive,
          score: player.score, explanation,
          streak, onFire,
        },
      }));
    }
  }

  const snapshot = [...lobby.players.values()].map(p => ({
    id: p.id, username: p.username, lives: p.lives, score: p.score, alive: p.alive,
    streak: lobby.streaks?.get(p.id) || 0,
  }));

  const explanation = (lobby.difficulty === 'hard' ? gameSettings.hardModeHideExplanations : gameSettings.easyModeHideExplanations)
    ? ''
    : (q.explanation || '');
  io.to(lobby.id).emit('round_results', {
    results, correctAnswer: q.correct, explanation, eliminated, players: snapshot,
  });

  const alive = alivePlayers(lobby);

  if (alive.length <= 1) {
    const explanationDelay = lobby.difficulty === 'hard'
      ? (gameSettings.hardModeHideExplanations ? 3000 : 22000)  // HARDCODED: 20s explanation + 2s buffer
      : (gameSettings.easyModeHideExplanations ? 2500 : ((gameSettings.easyModeExplanationTime || gameSettings.explanationTime || 5) * 1000 + 2000));
    setTimeout(() => endGame(lobby, 'last_standing'), explanationDelay);
    return;
  }

  // Trigger sudden death when exactly 2 players remain for the first time
  if (alive.length === 2 && !lobby.suddenDeath) {
    lobby.suddenDeath = true;
    const explanationDelay = lobby.difficulty === 'hard'
      ? (gameSettings.hardModeHideExplanations ? 3000 : 22000)  // HARDCODED: 20s explanation + 2s buffer
      : (gameSettings.easyModeHideExplanations ? 2500 : ((gameSettings.easyModeExplanationTime || gameSettings.explanationTime || 5) * 1000 + 2000));
    // Emit announcement after round results have been shown, then give 3s for the screen
    setTimeout(() => io.to(lobby.id).emit('sudden_death'), explanationDelay);
    setTimeout(() => nextQuestion(lobby), explanationDelay + 3000);
    return;
  }

  const explanationDelay = lobby.difficulty === 'hard'
    ? (gameSettings.hardModeHideExplanations ? 2500 : 22000)  // HARDCODED: 20s explanation + 2s buffer
    : (gameSettings.easyModeHideExplanations ? 2500 : ((gameSettings.easyModeExplanationTime || gameSettings.explanationTime || 5) * 1000 + 2000));
  setTimeout(() => nextQuestion(lobby), explanationDelay);
}

function endGame(lobby, reason) {
  lobby.status = 'game_over';
  clearTimer(lobby);
  totalGamesPlayed++;

  const all   = [...lobby.players.values()];
  const alive = alivePlayers(lobby);

  const sorted = [...all].sort((a, b) => {
    if (a.alive !== b.alive) return b.alive ? 1 : -1;
    if (b.score  !== a.score) return b.score - a.score;
    return b.lives - a.lives;
  });

  const winner = alive.length >= 1 ? sorted[0] : null;

  for (const p of all) {
    const e = globalLeaderboard.get(p.username) ?? { wins: 0, gamesPlayed: 0, highScore: 0 };
    e.gamesPlayed++;
    if (winner && p.username === winner.username) e.wins++;
    if (p.score > e.highScore) e.highScore = p.score;
    globalLeaderboard.set(p.username, e);
  }

  const leaderboard = sorted.map((p, i) => ({
    rank: i + 1, username: p.username, score: p.score, lives: p.lives, alive: p.alive,
    // Buzz Fun's own tallies (accuracy, streak, first buzzes, topics) for its results screen.
    ...(lobby.gameMode === 'buzz_fun' && lobby.buzzStats ? { isBot: !!p.isBot, buzz: lobby.buzzStats.get(p.id) || null, buzzLeft: buzzLeftFor(lobby, p) } : {}),
  }));

  const globalLB = [...globalLeaderboard.entries()]
    .map(([username, data]) => ({ username, ...data }))
    .sort((a, b) => b.wins !== a.wins ? b.wins - a.wins : b.highScore - a.highScore)
    .slice(0, 10);

  io.to(lobby.id).emit('game_over', {
    gameMode: lobby.gameMode,
    winner: winner ? { username: winner.username, score: winner.score } : null,
    leaderboard, globalLeaderboard: globalLB, reason,
    ...(lobby.gameMode === 'buzz_fun' ? { totalCards: lobby.round || 0 } : {}),
  });

  // Award XP to authenticated players (fire-and-forget)
  awardXP(lobby, sorted).catch(err => console.error('[awardXP]', err.message));
}

// ── PvP Duel (1v1) ─────────────────────────────────────────────────────────────
// Self-contained mode (speed-race precedent): own start/loop/end, own game_over
// emit. Does NOT route through endGame() — its lives/score comparators don't
// apply to an HP duel. Bots are unsupported here (they never answer duel rounds).

const PVP_DUEL_STARTING_HP    = 100;
const PVP_DUEL_DAMAGE_PER_HIT = 5;
// A duel question gets this much longer than the same question would get
// anywhere else. A duel is read-and-decide against another person rather
// than against the clock, and the shared easy/hard timers are set for a
// Battle Royale pace — which left no room to actually think before someone
// struck. Added to whichever timer the question's difficulty picks, so
// changing those in the admin still moves the duel with them.
const PVP_DUEL_EXTRA_SECONDS  = 30;

/**
 * What the host gets to decide before a duel starts.
 *
 *   source  where the questions come from — any question-bank tag, the duel's
 *           own pool, or 'all' for the whole bank. Whitelisted, never passed
 *           through: it goes straight into a game_modes containment filter.
 *   winBy   'hp'     — fight until somebody reaches zero (the original)
 *           'rounds' — a fixed number of questions, most damage wins
 *   rounds  how many, when winBy is 'rounds'
 *
 * Defaults reproduce the duel exactly as it behaved before any of this, so a
 * lobby created by an older client plays the same game it always did.
 */
// Computed WHEN USED, not at module load. QUESTION_BANK_MODE_IDS is a const
// declared ~2,200 lines further down this file, so spreading it here at the
// top level runs inside its temporal dead zone and throws
// "Cannot access 'QUESTION_BANK_MODE_IDS' before initialization" — which takes
// the whole server down on boot rather than failing at the one call site.
//
// A function call is the cheap fix; the alternative is moving one of two
// unrelated blocks across the file to satisfy an ordering rule.
// 'first_aid_journey' is not a tag on the main bank like the others — its
// questions live in journey_questions, keyed by level, and are fetched when
// the duel starts rather than filtered out of the in-memory bank.
const DUEL_JOURNEY_SOURCE = 'first_aid_journey';
// "Whatever this mode normally plays." The one source every mode understands,
// and the default for every lobby that is not a duel: a Medathon host who
// touches nothing still gets Medathon's own questions. A duel reads it as its
// own pool, which is what its default always was.
const MATCH_DEFAULT_SOURCE = 'default';
// HY Diseases, HY Pathology and HY Pharmacology: client-code banks, served
// from server/hyfun/pool.json rather than filtered out of questionBank.
const hyFun = require('./hyfun');
const duelSources = () => [
  MATCH_DEFAULT_SOURCE, 'pvp_duel', 'battle_royale', 'all', DUEL_JOURNEY_SOURCE, ...QUESTION_BANK_MODE_IDS, ...hyFun.SOURCES,
];
const DUEL_WIN_BY = ['hp', 'rounds'];
const DUEL_ROUNDS_MIN = 3;
const DUEL_ROUNDS_MAX = 30;

// A duel holds exactly two. Named once so the join, the quick-join and the
// bot button cannot drift apart about it.
const PVP_DUEL_MAX_PLAYERS = 2;

// How many systems a host may mix. Generous — the point is "pick a few" —
// but bounded, so a hand-made payload cannot hand the filter a huge list.
const DUEL_MAX_SUBJECTS = 40;

const DEFAULT_DUEL_OPTIONS = {
  // "This mode's own questions". A duel reads it as its own pool, which is
  // what its default has always been; every other mode reads it as the bank
  // it has always played. An options payload that omits the source therefore
  // cannot silently repoint a match at the duel bank.
  source: MATCH_DEFAULT_SOURCE,
  winBy: 'hp',
  rounds: 10,
  // [] means every system. Listing them is how a host narrows it, and a list
  // of more than one is how they mix.
  subjects: [],
  // How a First Aid Journey match is narrowed: subject, then a chapter
  // inside it, then a level inside that. Null at any step means "all of
  // them from here down". Only read when source is 'first_aid_journey'.
  journeySubject: null,
  chapterId: null,
  levelId: null,
  // Which way through the Journey the questions come from: 'full' is
  // Thorough, 'rapid' is the short set. Same split the Journey itself plays
  // by, so a match can be set to either.
  journeyTrack: 'full',
  // The ability dock and mana bar in the duel HUD. They are display-only
  // today, which is exactly why being able to switch them off matters: an
  // inert row of buttons is worse than no row at all if you do not want it.
  powers: true,
  // Whether the explanation is sent at all between rounds. Off makes the
  // duel a rapid exchange; on, either player can call the wait short.
  explanations: true,
};

function sanitizeDuelOptions(raw) {
  const o = raw && typeof raw === 'object' ? raw : {};
  const source = duelSources().includes(o.source) ? o.source : DEFAULT_DUEL_OPTIONS.source;
  const winBy = DUEL_WIN_BY.includes(o.winBy) ? o.winBy : DEFAULT_DUEL_OPTIONS.winBy;
  const n = Number.parseInt(o.rounds, 10);
  const rounds = Number.isFinite(n)
    ? Math.max(DUEL_ROUNDS_MIN, Math.min(DUEL_ROUNDS_MAX, n))
    : DEFAULT_DUEL_OPTIONS.rounds;
  // Normalised the same way question subjects are stored, deduped, and
  // capped. Anything that is not a string simply falls out.
  const subjects = Array.isArray(o.subjects)
    ? [...new Set(o.subjects
        .filter(s => typeof s === 'string')
        .map(s => s.trim().toLowerCase())
        .filter(Boolean))].slice(0, DUEL_MAX_SUBJECTS)
    : [];
  // Which Journey chapter, when the source is the Journey. Null is every
  // chapter. Only meaningful for that source; carried regardless so switching
  // source and back does not silently lose the choice.
  const oneId = (v) => (typeof v === 'string' && v.trim() ? v.trim().slice(0, 64) : null);
  const chapterId = oneId(o.chapterId);
  const levelId = oneId(o.levelId);
  // The Journey's own subject key, normalised like every other subject id.
  const journeySubject = typeof o.journeySubject === 'string' && o.journeySubject.trim()
    ? o.journeySubject.trim().toLowerCase().slice(0, 64)
    : null;
  // Explicitly false turns them off; anything else keeps the default on, so
  // an older client that sends neither field behaves as it always did.
  const powers = o.powers !== false;
  const explanations = o.explanations !== false;
  const journeyTrack = journeyTrackOf(o.journeyTrack);
  // Buzz Fun topics, as "subject::Topic" keys, IN THE ORDER PICKED — the order
  // is the point (sections are dealt in it), so it is deduped but not sorted.
  const topics = Array.isArray(o.topics)
    ? [...new Set(o.topics
        .filter(t => typeof t === 'string' && t.includes('::'))
        .map(t => t.trim().slice(0, 100)))].slice(0, 40)
    : [];
  // Buzz Fun's card bank: the original ("vanilla") decks, or the cards made
  // from Medworld questions. Anything else is vanilla.
  const askedBank = currentModeId(o.buzzBank);
  const buzzBank = BUZZ_BANKS.includes(askedBank) ? askedBank : 'vanilla';
  // Buzz Fun: how many cards the host wants. null = the default (30 mixed,
  // up to 60 in topic focus); 0 = every card available; otherwise 5–300.
  const bc = Number.parseInt(o.buzzCards, 10);
  const buzzCards = o.buzzCards == null || o.buzzCards === '' || !Number.isFinite(bc)
    ? null
    : (bc <= 0 ? 0 : Math.max(5, Math.min(300, bc)));
  // Buzz Fun: leave out the cards the players have already had today. On
  // unless the host turns it off, so a second run of 30 is 30 new cards.
  const buzzSkipSeen = o.buzzSkipSeen !== false;
  // ...and yesterday's as well. Off unless the host turns it on.
  const buzzSkipYesterday = buzzSkipSeen && o.buzzSkipYesterday === true;
  // Buzz Fun: play only the cards missed in the last N days (0 = a normal run).
  const buzzWrongDays = BUZZ_WRONG_DAY_CHOICES.includes(Number(o.buzzWrongDays)) ? Number(o.buzzWrongDays) : 0;
  return { source, winBy, rounds, subjects, journeySubject, chapterId, levelId, journeyTrack, powers, explanations, topics, buzzBank, buzzCards, buzzSkipSeen, buzzSkipYesterday, buzzWrongDays };
}

/**
 * Every playable question in a Journey chapter, shaped like a bank question.
 *
 * Two hops, because the Journey is chapters → levels → questions and there
 * is no column joining a question straight to a chapter. With no chapter
 * given it takes the lot.
 *
 * Returns [] for anything that goes wrong — a missing table, an empty
 * chapter, no Supabase at all. The caller treats an empty pool the same way
 * it treats a bank tag that is too thin to play: it falls back and says so,
 * rather than refusing to start a duel two people are waiting on.
 */
async function journeyDuelPool({ journeySubject = null, chapterId = null, levelId = null } = {}, track = 'full') {
  if (!supabase) return [];
  const want = journeyTrackOf(track);
  try {
    // Narrowed from the bottom up, because each step is more specific than
    // the one above it: a level IS a chapter's level and a chapter IS a
    // subject's chapter, so the narrowest choice made is the only one that
    // needs asking about.
    let levelIds;
    if (levelId) {
      levelIds = [levelId];
    } else {
      let chapterIds = null;
      if (chapterId) {
        chapterIds = [chapterId];
      } else if (journeySubject) {
        // Every chapter of that subject. Without this, "Biochemistry, every
        // chapter" would have drawn from the whole Journey.
        const { data: chaps, error: chapErr } = await supabase
          .from('journey_chapters').select('id').eq('subject', journeySubject);
        if (chapErr) throw chapErr;
        chapterIds = (chaps || []).map(c => c.id).filter(Boolean);
        if (!chapterIds.length) return [];
      }
      let levelQuery = supabase.from('journey_levels').select('id');
      if (chapterIds) levelQuery = levelQuery.in('chapter_id', chapterIds);
      const { data: levels, error: levelErr } = await levelQuery;
      if (levelErr) throw levelErr;
      levelIds = (levels || []).map(l => l.id).filter(Boolean);
    }
    if (!levelIds.length) return [];

    let qQuery = supabase
      .from('journey_questions')
      .select('id, level_id, question, options, correct, explanation, why_others_wrong, image_url')
      .in('level_id', levelIds);
    // Thorough or Rapid — the same split the Journey itself plays by. Only
    // where the column exists; without the migration there is one undivided
    // set and both choices draw from it, which is what the Journey does too.
    if (journeyTrackReady()) qQuery = qQuery.eq('track', want);
    // Same deploy-order safety the rest of this file uses: an unknown column
    // fails the whole select, so the retirement filter is applied only where
    // it is known to exist and dropped on the one failure that proves it is
    // not there.
    if (hasJourneyRetirement) qQuery = qQuery.is('retired_at', null);
    let { data, error } = await qQuery;
    if (error && isMissingColumn(error, 'track')) {
      // No track column: one undivided set, and both choices draw from it
      // rather than this returning nothing at all.
      journeyTrackMissing('play');
      let untracked = supabase
        .from('journey_questions')
        .select('id, level_id, question, options, correct, explanation, why_others_wrong, image_url')
        .in('level_id', levelIds);
      if (hasJourneyRetirement) untracked = untracked.is('retired_at', null);
      ({ data, error } = await untracked);
    }
    if (error && isMissingColumn(error)) {
      hasJourneyRetirement = false;
      let plain = supabase
        .from('journey_questions')
        .select('id, level_id, question, options, correct, explanation, why_others_wrong, image_url')
        .in('level_id', levelIds);
      if (journeyTrackReady()) plain = plain.eq('track', want);
      ({ data, error } = await plain);
    }
    if (error) throw error;

    return (data || [])
      // A question with no options cannot be duelled over, and one bad row
      // should not take the whole chapter down with it.
      .filter(q => q && q.question && Array.isArray(q.options) && q.options.length >= 2 && q.correct)
      .map(q => ({
        id: q.id,
        subject: 'first_aid_journey',
        difficulty: 'easy',
        question: q.question,
        options: q.options,
        correct: q.correct,
        explanation: q.explanation || '',
        why_others_wrong: q.why_others_wrong || undefined,
        image_url: q.image_url || undefined,
        game_modes: ['pvp_duel'],
        _journey: true,
      }));
  } catch (err) {
    console.warn('[duel] journey pool unavailable —', err.message);
    return [];
  }
}

function startPvpDuel(lobby) {
  const opts = sanitizeDuelOptions(lobby.duelOptions);
  // The Journey's questions are not in the in-memory bank, so this one source
  // needs a round trip before the duel can be built. Everything else goes
  // straight through, exactly as before.
  if (opts.source === DUEL_JOURNEY_SOURCE) {
    journeyDuelPool(opts, opts.journeyTrack)
      .then(pool => beginPvpDuel(lobby, pool))
      .catch(() => beginPvpDuel(lobby, []));
    return;
  }
  beginPvpDuel(lobby, null);
}

function beginPvpDuel(lobby, journeyPool) {
  // The lobby may have emptied while the pool was being fetched.
  if (lobby.players.size < 2) return;
  lobby.round           = 0;
  lobby.duelHp          = new Map();
  lobby.duelDamage      = new Map();
  lobby.duelCorrects    = new Map();
  lobby.duelAnswerTimes = new Map();
  lobby.duelPlacements  = null;
  for (const p of lobby.players.values()) {
    lobby.duelHp.set(p.id, PVP_DUEL_STARTING_HP);
    lobby.duelDamage.set(p.id, 0);
    lobby.duelCorrects.set(p.id, 0);
    p.alive = true; p.score = 0;
  }

  // Pool: whichever bank the host picked. Falling back is deliberate and
  // layered — a duel that cannot find five questions in the chosen source is
  // still a duel, and refusing to start would be a worse answer than playing
  // from the general pool. The fallback is REPORTED, not silent: the clients
  // are told which source actually ran.
  const opts = lobby.duelOptions = sanitizeDuelOptions(lobby.duelOptions);
  const taggedWith = (tag) => questionBank.filter(q => (q.game_modes || []).includes(tag));
  const brPool = questionBank.filter(q => (q.game_modes || ['battle_royale']).includes('battle_royale'));

  // A Journey duel's pool arrived with the call; every other source is a tag
  // on the bank already in memory.
  // 'default' means "this mode's own questions", which for a duel is the duel
  // pool it has always drawn from.
  const srcTag = opts.source === MATCH_DEFAULT_SOURCE ? 'pvp_duel' : opts.source;
  const chosen = journeyPool
    ? journeyPool
    : srcTag === 'all' ? questionBank.slice() : taggedWith(srcTag);
  let usedSource = srcTag;
  let base = chosen;
  if (base.length < 5) {
    base = brPool.length >= 5 ? brPool : questionBank.slice();
    usedSource = brPool.length >= 5 ? 'battle_royale' : 'all';
  }

  // Which systems. An empty list is every system — the host either did not
  // narrow it or deliberately chose the lot. Several is a mix, which is the
  // whole reason this is a list and not the single lobby.subject it replaces.
  //
  // Falling back is the same promise the source makes above: a duel that
  // cannot find five questions in the chosen systems plays from the wider
  // pool rather than refusing to start, and says which systems actually ran.
  // The Journey's questions have no system of their own — they are organised
  // by chapter, which IS the choice for that source. Narrowing by system on
  // top of it would filter every one of them out.
  const wanted = new Set(journeyPool ? [] : opts.subjects);
  const bySubject = wanted.size
    ? base.filter(q => wanted.has(String(q.subject || '').toLowerCase()))
    : (lobby.subject === 'all' ? base : base.filter(q => q.subject === lobby.subject));
  const enough = bySubject.length >= 5;
  lobby.duelUsedSubjects = enough ? [...wanted] : [];
  const raw = bySubject;
  let queue = shuffle(enough ? raw : base);
  // A fixed-length duel takes exactly that many questions. HP duels keep the
  // whole pool: they end when somebody falls, not when the pool runs dry.
  if (opts.winBy === 'rounds') queue = queue.slice(0, opts.rounds);
  lobby.questionQueue = queue;
  lobby.questionIdx   = -1;
  lobby.duelUsedSource = usedSource;
  lobby.duelTotalRounds = opts.winBy === 'rounds' ? queue.length : null;

  lobby.status = 'pvp_duel_question';
  io.to(lobby.id).emit('game_start', {
    gameMode: 'pvp_duel', message: 'Duel begins!', startingHp: PVP_DUEL_STARTING_HP,
    duelOptions: opts,
    // What the pool ACTUALLY was. When it differs from what was asked for,
    // the client says so rather than leaving the host to wonder why a Medworld
    // duel is serving Battle Royale questions.
    duelSource: usedSource,
    // What the systems filter actually came to. Empty either because the host
    // chose every system or because what they chose was too thin to play —
    // the client says which, rather than leaving them to wonder.
    duelSubjects: lobby.duelUsedSubjects,
    duelSubjectsAsked: opts.subjects,
    totalRounds: lobby.duelTotalRounds,
  });
  setTimeout(() => nextPvpDuelQuestion(lobby), 1500);
}

function duelHpSnapshot(lobby) {
  const hp = {};
  for (const p of lobby.players.values()) hp[p.id] = lobby.duelHp?.get(p.id) ?? PVP_DUEL_STARTING_HP;
  return hp;
}

function nextPvpDuelQuestion(lobby) {
  lobby.questionIdx++;
  if (lobby.questionIdx >= lobby.questionQueue.length) return endPvpDuel(lobby, 'questions_exhausted');
  if (lobby.players.size < 2) return endPvpDuel(lobby, 'forfeit');

  lobby.round++;
  lobby.status = 'pvp_duel_question';
  lobby.answers.clear();
  lobby.duelAnswerTimes.clear();

  // Same shuffle-once-into-the-slot pattern as Battle Royale: emit, grading,
  // and both clients all see the identical shuffled order.
  const q = lobby.questionQueue[lobby.questionIdx] = withShuffledOptions(lobby.questionQueue[lobby.questionIdx]);
  const baseLimit = q.difficulty === 'hard' ? gameSettings.hardModeTimer : gameSettings.easyModeTimer;
  const timeLimit = (Number(baseLimit) || 0) + PVP_DUEL_EXTRA_SECONDS;

  io.to(lobby.id).emit('new_question', {
    ...toPublicQuestion(q),
    round: lobby.round, timeLimit, alivePlayers: lobby.players.size,
    duelHp: duelHpSnapshot(lobby),
    totalRounds: lobby.duelTotalRounds,
  });

  lobby.timerEnd = Date.now() + timeLimit * 1000;
  lobby.timer    = setTimeout(() => processPvpDuelAnswers(lobby), timeLimit * 1000);
  scheduleDuelBotAnswers(lobby, q, timeLimit, baseLimit);
}

/**
 * The bot's turn at a duel question.
 *
 * A duel had no bot path at all, so the Add Bot button was refused outright
 * — which left a mode you could not practise alone. This is the same shape
 * Battle Royale's bots use: a reaction delay by difficulty, then an answer
 * that is right with that difficulty's accuracy.
 *
 * The delay matters more here than anywhere else in the game. A duel's whole
 * mechanic is who answers correctly FIRST, so a bot that replied instantly
 * would win every round it knew and the human would never land a strike.
 *
 * Which is why the delay is SCALED to the duel's longer clock. BOT_REACTION_MS
 * is in fixed milliseconds — a hard bot answers in 3 to 8 seconds whatever
 * the question time is. Handing the human thirty more seconds while the bot
 * kept replying at second five would not have made the duel easier, only
 * longer: the bot would take every strike it knew and the extra time would
 * buy nothing but the chance to answer at all. Scaling by how much longer
 * the duel's clock is than the base one keeps a bot exactly as fast,
 * relative to the time available, as it was before.
 */
function scheduleDuelBotAnswers(lobby, q, timeLimitSec, baseLimitSec = timeLimitSec) {
  const bots = [...lobby.players.values()].filter(p => p.isBot);
  // Guarded so a zero or missing base cannot turn the delay into NaN and
  // schedule the bot's answer for the heat death of the universe.
  const stretch = baseLimitSec > 0 ? timeLimitSec / baseLimitSec : 1;
  for (const bot of bots) {
    const roundAtSchedule = lobby.round;
    setTimeout(() => {
      // The round must still be the one this was scheduled for: a question
      // answered early moves on, and a late timer would otherwise drop an
      // answer into the NEXT question on the bot's behalf.
      if (lobby.status !== 'pvp_duel_question' || lobby.round !== roundAtSchedule) return;
      if (lobby.answers.has(bot.id)) return;
      const correct = Math.random() < BOT_ACCURACY[bot.difficulty];
      lobby.answers.set(bot.id, correct ? q.correct : randomWrongAnswer(q.correct));
      lobby.duelAnswerTimes.set(bot.id, Date.now());
      io.to(lobby.id).emit('answer_count', { answered: lobby.answers.size, total: lobby.players.size });
      if (lobby.answers.size >= lobby.players.size) {
        clearTimer(lobby);
        setTimeout(() => processPvpDuelAnswers(lobby), 600);
      }
    }, Math.min(
      botReactionDelay(bot.difficulty, timeLimitSec) * stretch,
      // Never past the clock itself: a scaled delay must still land while
      // the question is up, or the bot simply never answers.
      Math.max(0, (timeLimitSec - 0.6) * 1000),
    ));
  }
}

function processPvpDuelAnswers(lobby) {
  if (lobby.status !== 'pvp_duel_question') return;
  clearTimer(lobby);
  lobby.status = 'pvp_duel_reviewing';

  const q  = lobby.questionQueue[lobby.questionIdx];
  const ps = [...lobby.players.values()];

  const graded = ps.map(p => ({
    p,
    answer:  lobby.answers.get(p.id),
    correct: isAnswerCorrect(lobby.answers.get(p.id), q),
    at:      lobby.duelAnswerTimes.get(p.id) ?? Infinity,
  }));
  for (const g of graded) {
    if (g.correct) lobby.duelCorrects.set(g.p.id, (lobby.duelCorrects.get(g.p.id) || 0) + 1);
    trackPlayerAnswer(g.p.id, q, { answered: g.answer !== undefined, correct: g.correct });
  }

  // First correct (by server-received timestamp) deals the damage — exactly
  // one strike per round, even when both answered correctly.
  let striker = null;
  const correctOnes = graded.filter(g => g.correct).sort((a, b) => a.at - b.at);
  if (correctOnes.length > 0 && ps.length === 2) {
    striker = correctOnes[0].p;
    const victim = ps.find(p => p.id !== striker.id);
    lobby.duelHp.set(victim.id, Math.max(0, (lobby.duelHp.get(victim.id) || 0) - PVP_DUEL_DAMAGE_PER_HIT));
    lobby.duelDamage.set(striker.id, (lobby.duelDamage.get(striker.id) || 0) + PVP_DUEL_DAMAGE_PER_HIT);
  }

  // The host's choice first, then the difficulty's own setting. Either one
  // saying "no explanation" means none is sent — the text never leaves the
  // server, so turning it off is not merely a client-side hide.
  const duelOpts = lobby.duelOptions || DEFAULT_DUEL_OPTIONS;
  const hideExplanation = !duelOpts.explanations
    || (lobby.difficulty === 'hard' ? gameSettings.hardModeHideExplanations : gameSettings.easyModeHideExplanations);
  const explanation = hideExplanation ? '' : (q.explanation || '');

  for (const g of graded) {
    const sock = io.sockets.sockets.get(g.p.id);
    if (!sock) continue;
    const hp = lobby.duelHp.get(g.p.id) ?? 0;
    const opponent = ps.find(p => p.id !== g.p.id);
    sock.emit('answer_result', answerResultPayload({
      isCorrect: g.correct, q,
      extras: {
        hp,
        opponentHp: opponent ? (lobby.duelHp.get(opponent.id) ?? 0) : 0,
        struck: striker ? g.p.id === striker.id : false,
        damageDealt: lobby.duelDamage.get(g.p.id) || 0,
        alive: hp > 0,
        explanation,
      },
    }));
  }

  const snapshot = ps.map(p => ({
    id: p.id, username: p.username,
    hp: lobby.duelHp.get(p.id) ?? 0,
    damage: lobby.duelDamage.get(p.id) || 0,
    alive: (lobby.duelHp.get(p.id) ?? 0) > 0,
  }));
  io.to(lobby.id).emit('round_results', {
    results: graded.map(g => ({
      id: g.p.id, username: g.p.username,
      answered: g.answer !== undefined, correct: g.correct,
      hp: lobby.duelHp.get(g.p.id) ?? 0,
    })),
    correctAnswer: q.correct, explanation,
    striker: striker ? striker.username : null,
    // What the strike cost, so the client can SHOW the figure rather than
    // keeping its own copy of the constant and drifting away from this one.
    damage: striker ? PVP_DUEL_DAMAGE_PER_HIT : 0,
    eliminated: [],
    players: snapshot,
  });

  const explanationDelay = hideExplanation
    ? 2500
    : (lobby.difficulty === 'hard'
        ? 22000
        : ((gameSettings.easyModeExplanationTime || gameSettings.explanationTime || 5) * 1000 + 2000));

  // A fixed-length duel can still end early on a knockout: reaching zero is
  // decisive whatever the format, and playing out the remaining questions
  // against a corpse would be theatre.
  const anyDead = ps.some(p => (lobby.duelHp.get(p.id) ?? 0) <= 0);
  const roundsDone = lobby.duelTotalRounds != null
    && lobby.questionIdx + 1 >= lobby.duelTotalRounds;
  const after = anyDead
    ? () => endPvpDuel(lobby, 'hp_zero')
    : roundsDone
      ? () => endPvpDuel(lobby, 'rounds_complete')
      : () => nextPvpDuelQuestion(lobby);
  // Scheduled through a handle rather than a bare setTimeout, so both players
  // agreeing can bring it forward — see skip_explanation.
  scheduleDuelAdvance(lobby, after, explanationDelay, !hideExplanation);
}

// ── Moving on from the explanation ───────────────────────────────────────
//
// The wait between rounds used to be a fixed timeout nobody could shorten:
// two players who had both finished reading sat looking at each other for
// the rest of it. The timeout is still the backstop — it is what happens if
// one of them is still reading — but when everyone still in the duel has
// said they are done, it fires early.
//
// A vote, not a button: one player skipping would take the explanation away
// from the other, which is the opposite of what it is for.
function scheduleDuelAdvance(lobby, fn, delay, skippable) {
  clearDuelAdvance(lobby);
  lobby.duelAdvanceFn = fn;
  lobby.duelSkipVotes = skippable ? new Set() : null;
  lobby.duelAdvanceTimer = setTimeout(() => runDuelAdvance(lobby), delay);
  lobby.duelAdvanceEnd = Date.now() + delay;
}

function runDuelAdvance(lobby) {
  const fn = lobby.duelAdvanceFn;
  clearDuelAdvance(lobby);
  if (fn) fn();
}

function clearDuelAdvance(lobby) {
  lobby.buzzPause = null;
  if (lobby.duelAdvanceTimer) clearTimeout(lobby.duelAdvanceTimer);
  lobby.duelAdvanceTimer = null;
  lobby.duelAdvanceFn = null;
  lobby.duelSkipVotes = null;
}

function endPvpDuel(lobby, reason) {
  if (lobby.status === 'game_over') return;
  lobby.status = 'game_over';
  clearTimer(lobby);
  // Whatever was scheduled for the end of the explanation is moot now, and a
  // forfeit can arrive while one is pending.
  clearDuelAdvance(lobby);
  totalGamesPlayed++;

  const ps = [...lobby.players.values()];
  let winner = null;
  let draw   = false;

  // Somebody gave up. That settles it, whatever the HP bars say — and both
  // players are still here to be told.
  const forfeiter = lobby.duelForfeitedBy
    ? ps.find(p => p.id === lobby.duelForfeitedBy)
    : null;
  if (forfeiter && ps.length === 2) {
    winner = ps.find(p => p.id !== forfeiter.id);
  } else if (ps.length === 1) {
    // Opponent left mid-duel — remaining player wins by forfeit
    winner = ps[0];
  } else if (ps.length === 2 && !forfeiter) {
    const [a, b] = ps;
    const hpA = lobby.duelHp?.get(a.id) ?? 0;
    const hpB = lobby.duelHp?.get(b.id) ?? 0;
    if (hpA <= 0 || hpB <= 0) {
      winner = hpA <= 0 ? (hpB <= 0 ? null : b) : a;
    } else {
      // Pool exhausted: most damage dealt → most correct answers → draw
      const dA = lobby.duelDamage?.get(a.id) || 0;
      const dB = lobby.duelDamage?.get(b.id) || 0;
      if (dA !== dB) winner = dA > dB ? a : b;
      else {
        const cA = lobby.duelCorrects?.get(a.id) || 0;
        const cB = lobby.duelCorrects?.get(b.id) || 0;
        if (cA !== cB) winner = cA > cB ? a : b;
        else draw = true;
      }
    }
  }

  const sorted = winner ? [winner, ...ps.filter(p => p.id !== winner.id)] : ps;

  // Placements for awardXP: winner 1 / loser 2; a draw is placement 1 for both.
  // The alive flag doubles as "won" so awardXP's isWinner check (placement===1
  // && alive) credits games_won only to a real winner — never on a draw.
  lobby.duelPlacements = new Map();
  sorted.forEach((p, i) => lobby.duelPlacements.set(p.id, draw ? 1 : i + 1));
  for (const p of ps) p.alive = winner ? p.id === winner.id : false;

  const duelResults = sorted.map(p => {
    const placement = lobby.duelPlacements.get(p.id);
    const corrects  = lobby.duelCorrects?.get(p.id) || 0;
    // Mirrors awardXP's math for this mode (no powerup/bonus sources in duels)
    const xpEarned  = (XP_BY_PLACEMENT[placement] ?? XP_FALLBACK) + corrects * XP_PER_CORRECT;
    return {
      id: p.id, username: p.username,
      hp: Math.max(0, lobby.duelHp?.get(p.id) ?? 0),
      damageDealt: lobby.duelDamage?.get(p.id) || 0,
      correctAnswers: corrects,
      placement, xpEarned,
      isGuest: p.isGuest || false,
    };
  });

  io.to(lobby.id).emit('game_over', {
    gameMode: 'pvp_duel',
    winner: winner ? { username: winner.username, id: winner.id } : null,
    draw, reason, duelResults,
    // WHICH of them forfeited. "Your opponent forfeited" and "you forfeited"
    // are the same event seen from two chairs, and the screen should say the
    // right one to each.
    forfeitedBy: forfeiter ? { id: forfeiter.id, username: forfeiter.username } : null,
  });

  awardXP(lobby, sorted).catch(err => console.error('[awardXP]', err.message));
}

// ── XP system ─────────────────────────────────────────────────────────────────

const XP_BY_PLACEMENT = { 1: 100, 2: 70, 3: 50 };
const XP_FALLBACK     = 25;
const XP_PER_CORRECT  = 5;

/**
 * One study session, written the way every study mode writes it: an
 * activity_sessions row for Daily Activity plus a credit to study_time_daily
 * (the Study Time stat). Fail soft — logged, never thrown — so a tracking
 * failure never costs a player their XP or their result screen.
 */
async function logStudySession({
  userId, gameMode, subject = null, seconds, questions = null,
  outcomeType = null, scorePct = null, isWin = null,
  endedAtMs = Date.now(), studyDate = null, creditStudyTime = true,
}) {
  if (!supabase || !userId) return;
  const duration = Math.max(0, Math.round(seconds || 0));
  try {
    const { error } = await sessionWrite({
      user_id:              userId,
      game_mode:            gameMode,
      subject,
      journey_chapter_name: null,
      journey_level_name:   null,
      outcome_type:         outcomeType,
      score_pct:            scorePct,
      is_win:               isWin,
      duration_seconds:     duration,
      questions_answered:   questions,
      started_at:           new Date(endedAtMs - duration * 1000).toISOString(),
      ended_at:             new Date(endedAtMs).toISOString(),
    }, (r) => supabase.from('activity_sessions').insert(r));
    if (error) console.error(`[activity_sessions] ${gameMode} insert failed —`, error.message);
  } catch (err) {
    console.error(`[activity_sessions] ${gameMode} insert threw —`, err.message);
  }
  if (!creditStudyTime || duration <= 0) return;
  try {
    const { error } = await supabase.rpc('add_study_time', {
      p_user_id: userId,
      p_date:    studyDate || resolveLocalDate(null),
      p_seconds: duration,
    });
    if (error) console.warn(`[${gameMode}] add_study_time failed —`, error.message);
  } catch (err) {
    console.warn(`[${gameMode}] add_study_time threw —`, err.message);
  }
}

// The socket owner's local YYYY-MM-DD right now, from the timezone offset the
// client sent on connect (getTimezoneOffset minutes); null when unknown.
function socketLocalDate(sock) {
  if (!sock || !Number.isFinite(sock.tzOffset)) return null;
  return new Date(Date.now() - sock.tzOffset * 60000).toISOString().slice(0, 10);
}

// MedJinx is free-recall study, so its match time counts as study time (the
// other live modes are games first and stay out of it). Capped at what the
// rounds could really take: answering + intro + the reveal read.
const MEDJINX_MAX_SECONDS_PER_ROUND = 60 + 4 + 16 + 10;
// Study Time credit for the other live modes: a question plus its reveal.
const ONLINE_STUDY_SECONDS_PER_QUESTION = 75;
// A Clue Ladder case: the longest clock (180 s) plus its intro and reveal.
const CLUE_LADDER_MAX_SECONDS_PER_CASE = 180 + 3 + 11;
const ONLINE_STUDY_FALLBACK_CAP = 30 * 60;

async function awardXP(lobby, sorted) {
  if (!supabase) return;

  // Activity-log timing, computed once so every player in this match gets
  // identical started_at/ended_at/duration rather than per-row clock drift.
  // startGame stamps sessionStartedAt for every mode; the fallback keeps
  // duration at 0 (never null) if a lobby somehow ended without starting.
  const endedAtMs       = Date.now();
  const startedAtMs     = lobby.sessionStartedAt || endedAtMs;
  const startedAtIso    = new Date(startedAtMs).toISOString();
  const endedAtIso      = new Date(endedAtMs).toISOString();
  const durationSeconds = Math.max(0, Math.round((endedAtMs - startedAtMs) / 1000));

  for (let i = 0; i < sorted.length; i++) {
    const player = sorted[i];
    const sock   = io.sockets.sockets.get(player.id);
    if (!sock?.userId) continue; // skip unauthenticated players

    // pvp_duel overrides placement so a draw awards both players 1st-place XP
    const placement = lobby.duelPlacements?.get(player.id) ?? (i + 1);
    const baseXp    = XP_BY_PLACEMENT[placement] ?? XP_FALLBACK;
    let correctCount = 0;
    if (lobby.gameMode === 'speed_race') {
      correctCount = lobby.raceCorrects?.get(player.id) || 0;
    } else if (lobby.gameMode === 'trivia_pursuit') {
      correctCount = (lobby.triviaWedges?.get(player.id) || new Set()).size * 2;
    } else if (lobby.gameMode === 'pvp_duel') {
      correctCount = lobby.duelCorrects?.get(player.id) || 0;
    } else if (lobby.gameMode === 'medathon') {
      correctCount = lobby.medathonCorrects?.get(player.id) || 0;
    } else {
      correctCount = lobby.correctCounts?.get(player.id) || 0;
    }
    const bonusCorrects = lobby.bonusCorrects?.get(player.id) || 0;
    const powerupBonus  = lobby.powerupXpBonus?.get(player.id) || 0;
    const totalXp   = baseXp + correctCount * XP_PER_CORRECT + bonusCorrects * XP_PER_CORRECT + powerupBonus;

    try {
      // Fetch current stats
      const { data: user } = await supabase
        .from('users')
        .select('xp, level, games_played, games_won')
        .eq('id', sock.userId)
        .single();

      if (!user) continue;

      const newXp      = user.xp + totalXp;
      const newLevel   = Math.floor(newXp / 500) + 1;
      const isWinner   = placement === 1 && player.alive;

      // Update user stats
      await logWrite('users.update (match xp/level/games)', supabase.from('users').update({
        xp:          newXp,
        level:       newLevel,
        games_played: user.games_played + 1,
        games_won:   isWinner ? user.games_won + 1 : user.games_won,
      }).eq('id', sock.userId));

      // Increment clan total_xp if user is in a clan
      if (user.clan_id) {
        const { data: clan } = await supabase.from('clans').select('total_xp').eq('id', user.clan_id).single();
        if (clan) {
          await logWrite('clans.update (total_xp)', supabase.from('clans').update({ total_xp: (clan.total_xp || 0) + totalXp }).eq('id', user.clan_id));
        }
      }

      // Record game history. MUST check the returned error: supabase-js resolves
      // with { error } instead of throwing, so an unchecked insert fails silently.
      // A missing game_mode column did exactly that here — every write was lost
      // from 2026-04-24 until the column was added, while XP kept incrementing.
      const { error: histErr } = await supabase.from('game_history').insert({
        user_id:         sock.userId,
        lobby_id:        lobby.id,
        subject:         lobby.subject,
        game_mode:       lobby.gameMode || 'battle_royale',
        placement,
        xp_earned:       totalXp,
        correct_answers: correctCount,
        total_questions: lobby.questionIdx + 1,
        // Non-zero only for pvp_duel; every other mode has no duelDamage map
        damage_dealt:    lobby.duelDamage?.get(player.id) || 0,
      });
      // Logged, never thrown: XP/mastery/quests below must still run.
      if (histErr) {
        console.error(`[game_history] insert failed for ${player.username} —`, histErr.message);
      }

      // Update subject mastery
      if (lobby.subject !== 'all') {
        await upsertMastery(sock.userId, lobby.subject, lobby.questionIdx + 1, correctCount);
      }

      // Update quest progress
      await updateQuestProgress(sock.userId, 'play_game', 1);
      if (correctCount > 0) {
        await updateQuestProgress(sock.userId, 'correct_answer', correctCount);
      }
      if (isWinner && lobby.gameMode === 'battle_royale') {
        await updateQuestProgress(sock.userId, 'win_battle_royale', 1);
      }
      if (isWinner && lobby.gameMode === 'speed_race') {
        await updateQuestProgress(sock.userId, 'win_speed_race', 1);
      }
      await updateQuestProgress(sock.userId, 'game_mode', 1);

      // ── Daily activity log (Phase 1: multiplayer modes only) ─────────────
      // Purely additive — game_history, XP, mastery and quests above are
      // untouched. Isolated in its own try/catch AND checking the returned
      // error, because supabase-js RESOLVES with { error } on a DB failure
      // rather than throwing: without both, a bad insert here would either
      // pass silently or cost the player their XP row. Journey/Training/Solo
      // are deliberately not wired yet (separate phases).
      try {
        const row = {
          user_id:              sock.userId,   // guests already skipped above
          game_mode:            lobby.gameMode || 'battle_royale', // as game_history
          subject:              lobby.subject,
          journey_chapter_name: null,          // not applicable to multiplayer
          journey_level_name:   null,
          // Every multiplayer mode resolves a real winner via placement 1
          // (endGame's alive/score/lives sort, or duelPlacements), so they are
          // all win_loss — none is accuracy-only.
          outcome_type:         'win_loss',
          is_win:               isWinner,      // same value that drives games_won
          duration_seconds:     durationSeconds,
          // What the player got through. The study modes have reported this
          // since the column existed; the live modes never did, so a match
          // showed its minutes on Daily Activity with no questions beside
          // them. Null rather than 0 where nothing was counted, so a row
          // says nothing instead of claiming none.
          questions_answered:   lobby.answeredCounts?.get(player.id) ?? null,
          started_at:           startedAtIso,
          ended_at:             endedAtIso,
        };
        // Through sessionWrite, so a database without the questions_answered
        // column still gets the ROW: losing the count is a shame, losing the
        // timeline entry over it would be worse.
        const { error: actErr } = await sessionWrite(row, (r) =>
          supabase.from('activity_sessions').insert(r));
        // The match's questions go on the player's live counter for friends.
        if (row.questions_answered > 0) social.addAnswered(sock.userId, row.questions_answered, { date: socketLocalDate(sock), tz: sock.tzOffset, kinds: lobby.answeredKinds?.get(player.id) });
        if (actErr) {
          console.error(`[activity_sessions] insert failed for ${player.username} —`, actErr.message);
        }
      } catch (actEx) {
        console.error(`[activity_sessions] insert threw for ${player.username} —`, actEx.message);
      }

      // Every live match is study, so it also counts on Study Time: the
      // match's length, capped by what the player actually got through
      // (MedJinx rounds have their own, longer cap). A mode that does not
      // count answers is capped at ONLINE_STUDY_FALLBACK_CAP instead.
      if (durationSeconds > 0) {
        const answered = lobby.answeredCounts?.get(player.id);
        const perItem = lobby.gameMode === 'medjinx' ? MEDJINX_MAX_SECONDS_PER_ROUND
          : lobby.gameMode === 'clue_ladder' ? CLUE_LADDER_MAX_SECONDS_PER_CASE
          : ONLINE_STUDY_SECONDS_PER_QUESTION;
        const cap = Number.isFinite(answered) ? Math.max(1, answered) * perItem : ONLINE_STUDY_FALLBACK_CAP;
        const credit = Math.min(durationSeconds, cap);
        try {
          const { error: stErr } = await supabase.rpc('add_study_time', {
            p_user_id: sock.userId,
            p_date:    resolveLocalDate(socketLocalDate(sock)),
            p_seconds: credit,
          });
          if (stErr) console.warn(`[${lobby.gameMode}] add_study_time failed —`, stErr.message);
        } catch (stEx) {
          console.warn(`[${lobby.gameMode}] add_study_time threw —`, stEx.message);
        }
      }

      console.log(`[XP] ${player.username} +${totalXp} XP (placement ${placement}, level ${newLevel})`);
    } catch (err) {
      console.error(`[XP] Error for ${player.username}:`, err.message);
    }
  }
}

async function upsertMastery(userId, subject, attempted, correct) {
  const { data: existing } = await supabase
    .from('subject_mastery')
    .select('*').eq('user_id', userId).eq('subject', subject).single();

  if (existing) {
    const newAttempted = existing.questions_attempted + attempted;
    const newCorrect   = existing.questions_correct   + correct;
    await logWrite('subject_mastery.update', supabase.from('subject_mastery').update({
      questions_attempted: newAttempted,
      questions_correct:   newCorrect,
      mastery_percent:     Math.round((newCorrect / newAttempted) * 100),
    }).eq('id', existing.id));
  } else {
    await logWrite('subject_mastery.insert', supabase.from('subject_mastery').insert({
      user_id: userId, subject,
      questions_attempted: attempted,
      questions_correct:   correct,
      mastery_percent:     attempted > 0 ? Math.round((correct / attempted) * 100) : 0,
    }));
  }
}

// ── Question exposure tracking (user_question_seen) ────────────────────────────
// One row per (user, main-bank question): the "have I met this question before"
// memory that question delivery — a plain Fisher-Yates shuffle over questionBank
// in every mode — has never had. Purely additive: nothing here gates, delays, or
// alters scoring, timing, or which question is served.
//
// KEYED ON questions.id (UUID), NOT questions.question_id ('BS-011'). The table's
// FK is user_question_seen.question_id -> questions(id), while the internal
// question shape INVERTS those names (fromDb: `id` = the TEXT business key,
// `_supabase_id` = the UUID). So `_supabase_id` is the only correct value to
// write; passing `q.id` fails with 'invalid input syntax for type uuid'.
//
// That FK is also what keeps the wrong banks out: journey_questions and
// anking_cards rows do not exist in `questions`, so their ids are rejected by
// Postgres even if a caller tried — and both already have their own tracking
// (journey_progress, anking_review_state/_log). Questions coming from the local
// questions.js fallback carry no _supabase_id and are skipped for the same reason.
const QUESTION_SEEN_TABLE = 'user_question_seen';

/**
 * Record that `userId` has now met `question`. Fail-soft by construction: it
 * never throws and is never awaited by game code, so a tracking failure logs and
 * leaves the round untouched (same discipline as the activity_sessions insert).
 *
 * `answered` distinguishes a real submission from a timeout/skip — the player saw
 * the question either way, which is what "seen" means, but only one of those is
 * an attempt. Re-answering an already-seen question overwrites the row with the
 * latest verdict (composite PK on user_id+question_id).
 */
async function recordQuestionSeen(userId, question, { answered, correct }) {
  if (!supabase || !userId) return;          // no DB, or a guest — never a row
  const questionId = question?._supabase_id; // main-bank questions only (see above)
  if (!questionId) return;
  try {
    await logWrite(`${QUESTION_SEEN_TABLE}.upsert`, supabase
      .from(QUESTION_SEEN_TABLE)
      .upsert({
        user_id:     userId,
        question_id: questionId,
        answered:    !!answered,
        correct:     !!correct,
        seen_at:     new Date().toISOString(),
      }, { onConflict: 'user_id,question_id', ignoreDuplicates: !answered }));
  } catch (err) {
    console.error(`[${QUESTION_SEEN_TABLE}] upsert threw —`, err.message);
  }
}

/**
 * Lobby-player variant. Resolves the user the same way awardXP does
 * (`io.sockets.sockets.get(id)?.userId`), so bots — which have no socket at all —
 * and guests — which have a socket but no userId — both fall out silently.
 *
 * Deliberately NOT awaited at any call site: exposure tracking must never sit in
 * front of a player's answer being graded and emitted.
 *
 * ── A match does not spend a question bank ──────────────────────────────
 *
 * A question that belongs to a bank — Medworld, Saudi MLE, Mehlman
 * Rapid Fire, ORE/LDS, OET — is NOT recorded here, because this table is
 * what those banks mean by "met": it drives the unseen pool, the completion
 * total and the daily pace. Since online modes can be pointed at a bank's
 * questions, a Medathon or a duel was quietly spending the Medworld
 * plan — questions you raced through once, against a clock, with no
 * explanation and no rating, were being struck off a bank you had not
 * actually studied. The bank is a syllabus; a match is not a study session
 * of it.
 *
 * Everything else still records. A Battle Royale question belongs to no
 * bank, so nothing is spent by writing it down, and it keeps feeding the
 * "every question ever served to you" pile and the Saudi MLE leaderboard.
 *
 * Mastery is untouched either way: subject_mastery is its own table, written
 * on the awardXP path, so a match still counts for everything it counted for
 * on the Progress page.
 *
 * QUESTION_BANK_MODE_IDS is declared much further down this file. Reading it
 * HERE is safe because it is read when a match runs, not when the module
 * loads — the distinction that took the server down once before (see
 * duelSources).
 */
function isQuestionBankQuestion(question) {
  const modes = question?.game_modes;
  if (!Array.isArray(modes)) return false;
  return modes.some(m => QUESTION_BANK_MODE_IDS.includes(m));
}

function trackPlayerAnswer(playerId, question, { answered, correct }) {
  const sock = io.sockets.sockets.get(playerId);
  const userId = sock?.userId;
  if (!userId) return;

  // How many questions this player actually got through, for the day's
  // activity row. Counted BEFORE the bank gate below on purpose: the two
  // are different books. "You answered 38 questions in a duel today" is
  // true and worth showing on Daily Activity; "those 38 are struck off the
  // Medworld syllabus" is not. A match should show its work without
  // spending a bank's plan.
  if (answered) {
    const lobby = lobbies.get(sock.lobbyId);
    if (lobby) {
      if (!lobby.answeredCounts) lobby.answeredCounts = new Map();
      recordKind(lobby, playerId, question?.question);
      lobby.answeredCounts.set(playerId, (lobby.answeredCounts.get(playerId) || 0) + 1);
    }
  }

  if (isQuestionBankQuestion(question)) return;
  void recordQuestionSeen(userId, question, { answered, correct });
}

// ── Speed Race ─────────────────────────────────────────────────────────────────

const SPEED_RACE_TIMEOUT = 10 * 60 * 1000; // 10 min

function emitRaceProgress(lobby) {
  const progress = [...lobby.players.values()].map(p => ({
    id:       p.id,
    username: p.username,
    correct:  lobby.raceCorrects.get(p.id) || 0,
    streak:   lobby.streaks?.get(p.id) || 0,
    finished: lobby.raceFinishedOrder.includes(p.id),
    position: lobby.raceFinishedOrder.includes(p.id)
                ? lobby.raceFinishedOrder.indexOf(p.id) + 1 : null,
  }));
  io.to(lobby.id).emit('race_progress', { progress, goal: gameSettings.speedRaceQuestions });
}

function startSpeedRace(lobby) {
  lobby.status            = 'speed_race';
  lobby.raceCorrects      = new Map();
  lobby.raceFinishedOrder = [];
  lobby.speedPlayers      = new Map(); // playerId → { idx, timer, botTimer, finished }
  lobby.streaks           = new Map();
  lobby.bonusCorrects     = new Map();
  assignPowerups(lobby);

  for (const p of lobby.players.values()) {
    lobby.raceCorrects.set(p.id, 0);
    p.lives = 3; p.score = 0; p.alive = true;
    lobby.speedPlayers.set(p.id, { idx: 0, timer: null, botTimer: null, finished: false, timerEnd: 0, usedPowerupThisQ: false });
  }

  const srBank = matchPoolOr(lobby, questionBank.filter(q => (q.game_modes || ['speed_race']).includes('speed_race')));
  const pool = lobby.subject === 'all'
    ? srBank
    : srBank.filter(q => q.subject === lobby.subject);
  lobby.questionQueue = shuffle(pool.length >= 5 ? pool : srBank);

  io.to(lobby.id).emit('game_start', { gameMode: 'speed_race' });
  for (const [pid, pups] of lobby.playerPowerups) {
    const sock = io.sockets.sockets.get(pid);
    if (sock) sock.emit('powerup_assigned', { powerups: pups });
  }

  lobby.raceTimer = setTimeout(() => {
    if (lobby.status === 'speed_race') endSpeedRace(lobby, 'time_up');
  }, SPEED_RACE_TIMEOUT);

  setTimeout(() => {
    for (const p of lobby.players.values()) sendSpeedQuestion(lobby, p.id);
    emitRaceProgress(lobby);
  }, 1500);
}

function sendSpeedQuestion(lobby, playerId) {
  if (lobby.status !== 'speed_race') return;
  const player = lobby.players.get(playerId);
  const state  = lobby.speedPlayers?.get(playerId);
  if (!player || !state || state.finished) return;

  // Per-player shuffle: store the shuffled clone on THIS player's state so
  // advanceSpeedPlayer checks against the exact order this player saw. Don't write
  // the shared queue slot — another player may be mid-question on the same index.
  const q         = withShuffledOptions(lobby.questionQueue[state.idx % lobby.questionQueue.length]);
  state.currentQ  = q;
  const timeLimit = gameSettings.timerSpeedRace;

  if (!player.isBot) {
    const sock = io.sockets.sockets.get(playerId);
    if (sock) {
      sock.emit('new_question', {
        ...toPublicQuestion(q),
        round: state.idx + 1, timeLimit, alivePlayers: lobby.players.size,
      });
    }
  }

  clearTimeout(state.timer);
  state.timerEnd         = Date.now() + timeLimit * 1000;
  state.usedPowerupThisQ = false;
  state.timer            = setTimeout(() => advanceSpeedPlayer(lobby, playerId, null), timeLimit * 1000);

  if (player.isBot) {
    clearTimeout(state.botTimer);
    const delay = botReactionDelay(player.difficulty, timeLimit);
    state.botTimer = setTimeout(() => {
      const correct = Math.random() < BOT_ACCURACY[player.difficulty];
      advanceSpeedPlayer(lobby, playerId, correct ? q.correct : randomWrongAnswer(q.correct));
    }, delay);
  }
}

function advanceSpeedPlayer(lobby, playerId, answer) {
  if (lobby.status !== 'speed_race') return;
  const player = lobby.players.get(playerId);
  const state  = lobby.speedPlayers?.get(playerId);
  if (!player || !state || state.finished) return;

  clearTimeout(state.timer);
  clearTimeout(state.botTimer);
  state.timer = null;
  state.botTimer = null;

  // Check against the exact shuffled question this player was served (set in
  // sendSpeedQuestion); fall back to the canonical slot only if missing.
  const q      = state.currentQ || lobby.questionQueue[state.idx % lobby.questionQueue.length];
  const isSkip = answer === '__skip__';
  const isCorrectAnswer = !isSkip && answer !== null && isAnswerCorrect(answer, q);
  const correct = isCorrectAnswer;

  // Tracked against `q` — the per-player shuffled clone this player was actually
  // served — so the recorded verdict matches the order they saw.
  trackPlayerAnswer(playerId, q, { answered: !isSkip && answer !== null, correct });
  const { streak, onFire } = isSkip
    ? { streak: lobby.streaks?.get(playerId) || 0, onFire: false }
    : updateStreak(lobby, playerId, isCorrectAnswer);

  if (correct) {
    if (lobby.pendingDoubleXp?.has(playerId)) {
      lobby.powerupXpBonus.set(playerId, (lobby.powerupXpBonus.get(playerId) || 0) + XP_PER_CORRECT);
      lobby.pendingDoubleXp.delete(playerId);
    }
    const n = (lobby.raceCorrects.get(playerId) || 0) + 1;
    lobby.raceCorrects.set(playerId, n);
    player.score = n;

    if (n >= gameSettings.speedRaceQuestions && !lobby.raceFinishedOrder.includes(playerId)) {
      lobby.raceFinishedOrder.push(playerId);
      state.finished = true;
      emitRaceProgress(lobby);
      setTimeout(() => endSpeedRace(lobby, 'goal_reached'), 500);
      return;
    }
  }

  if (!player.isBot) {
    const sock = io.sockets.sockets.get(playerId);
    if (sock) {
      sock.emit('answer_result', answerResultPayload({
        isCorrect: correct, q,
        extras: {
          lives: 3, alive: true,
          score: lobby.raceCorrects.get(playerId) || 0,
          streak, onFire,
        },
      }));
    }
  }

  emitRaceProgress(lobby);
  state.idx++;
  setTimeout(() => sendSpeedQuestion(lobby, playerId), 150);
}

function endSpeedRace(lobby, reason) {
  if (lobby.status === 'game_over') return;
  lobby.status = 'game_over';

  if (lobby.speedPlayers) {
    for (const state of lobby.speedPlayers.values()) {
      clearTimeout(state.timer);
      clearTimeout(state.botTimer);
    }
  }
  clearTimer(lobby);
  if (lobby.raceTimer) { clearTimeout(lobby.raceTimer); lobby.raceTimer = null; }

  const sorted = [...lobby.players.values()].sort((a, b) => {
    const ai = lobby.raceFinishedOrder.indexOf(a.id);
    const bi = lobby.raceFinishedOrder.indexOf(b.id);
    if (ai !== -1 && bi !== -1) return ai - bi;
    if (ai !== -1) return -1;
    if (bi !== -1) return 1;
    return (lobby.raceCorrects.get(b.id) || 0) - (lobby.raceCorrects.get(a.id) || 0);
  });

  const podium = sorted.map((p, i) => ({
    rank: i + 1, id: p.id, username: p.username,
    correctCount: lobby.raceCorrects.get(p.id) || 0,
    finished: lobby.raceFinishedOrder.includes(p.id),
  }));

  const winner = podium.length > 0
    ? { username: podium[0].username, score: podium[0].correctCount } : null;

  io.to(lobby.id).emit('game_over', { gameMode: 'speed_race', winner, podium, reason });
  awardXP(lobby, sorted).catch(err => console.error('[awardXP speed_race]', err.message));
}


// ── Medathon ─────────────────────────────────────────────────────────────────
// A marathon race through the whole of medicine: five questions from each
// system, answered at your own pace. Everyone is served the SAME questions in
// the SAME order — it is a race, so the field has to be identical — but each
// player moves through it independently, the way Speed Race does.
//
// Scoring: a correct answer is worth MEDATHON_BASE_POINTS plus up to
// MEDATHON_SPEED_BONUS more, scaled by how much of the clock was left. Wrong
// and timed-out answers score nothing. Final placement is by points, so
// answering well matters first and answering fast breaks the tie.
//
// No explanations anywhere: a player is told right or wrong, and on a wrong
// answer which option was right. That is the mode's whole feedback contract.
const MEDATHON_PER_SYSTEM  = 5;
const MEDATHON_BASE_POINTS = 100;
const MEDATHON_SPEED_BONUS = 60;
const MEDATHON_TIMEOUT     = 40 * 60 * 1000;
// How long the client has to play its opening before question one is sent.
// The animation itself is 11.55s (MEDATHON_INTRO_MS in
// client/src/components/MedathonIntro.jsx), and the GET READY count that
// follows it is another 3s (MedathonGame.jsx). Raise either and you must
// raise this with them, or question one opens behind a countdown and the
// speed bonus starts paying out for a cutscene.
const MEDATHON_OPENING_MS  = 15000;
// How long the verdict stays on screen before the next question. A wrong
// answer gets longer because there is a correct option to read.
const MEDATHON_GAP_RIGHT = 1100;
const MEDATHON_GAP_WRONG = 2200;

// The fifteen systems, in running order. `subjects` are the question-bank
// subject ids that count as that system — the bank has grown several spellings
// over time (haematology / hematology / heme_onc), and the journey taxonomy
// uses its own ids again, so each system accepts all of them.
const MEDATHON_SYSTEMS = [
  { id: 'cardio',      name: 'Cardiovascular',      short: 'Cardio',    icon: '❤️', subjects: ['cardiology', 'cardiovascular', 'cardio'] },
  { id: 'pulm',        name: 'Pulmonary',           short: 'Pulm',      icon: '🫁', subjects: ['pulmonology', 'respiratory', 'pulmonary', 'pulm'] },
  { id: 'renal',       name: 'Renal',               short: 'Renal',     icon: '💧', subjects: ['nephrology', 'renal', 'kidney'] },
  { id: 'gi',          name: 'Gastrointestinal',    short: 'GI',        icon: '🫃', subjects: ['gastroenterology', 'gastrointestinal', 'gi'] },
  { id: 'neuro',       name: 'Neurology',           short: 'Neuro',     icon: '🧠', subjects: ['neurology', 'neuro', 'neuro_special'] },
  { id: 'msk',         name: 'Musculoskeletal',     short: 'MSK',       icon: '🦴', subjects: ['musculoskeletal', 'msk', 'msk_skin', 'rheumatology', 'orthopedics'] },
  { id: 'derm',        name: 'Dermatology',         short: 'Derm',      icon: '🩹', subjects: ['dermatology', 'derm', 'skin'] },
  { id: 'heme_onc',    name: 'Heme / Onc',          short: 'Heme/Onc',  icon: '🩸', subjects: ['haematology_oncology', 'haematology', 'hematology', 'heme_onc', 'oncology', 'hematology_oncology'] },
  { id: 'immuno',      name: 'Immunology',          short: 'Immuno',    icon: '🛡️', subjects: ['immunology', 'immuno'] },
  { id: 'endo',        name: 'Endocrine',           short: 'Endo',      icon: '🦋', subjects: ['endocrinology', 'endocrine', 'endo'] },
  { id: 'repro',       name: 'Reproductive',        short: 'Repro',     icon: '👶', subjects: ['reproductive', 'obstetrics', 'gynecology', 'obgyn', 'reproductive_obstetrics'] },
  { id: 'psych',       name: 'Behavioural / Psych', short: 'Psych',     icon: '🗣️', subjects: ['psychiatry', 'psych', 'behavioral', 'behavioural', 'behavioral_science'] },
  { id: 'multisystem', name: 'Multisystem',         short: 'Multi',     icon: '🩺', subjects: ['multisystem', 'general', 'pathology', 'pharmacology', 'biochemistry', 'genetics', 'anatomy'] },
  { id: 'biostats',    name: 'Biostats / Ethics',   short: 'Biostats',  icon: '📊', subjects: ['biostatistics', 'biostats', 'ethics', 'public_health', 'epidemiology'] },
  { id: 'micro',       name: 'Microbiology',        short: 'Micro',     icon: '🦠', subjects: ['microbiology', 'micro', 'infectious_disease'] },
];

function medathonTimeLimit() {
  return Number(gameSettings.timerMedathon) || 25;
}

const medathonSubjectKey = (v) => String(v || '').toLowerCase().trim().replace(/[\s&/-]+/g, '_');

/**
 * The post-match review.
 *
 * The mode shows no explanations while it is running; this is where they
 * live. One copy of the question list — everyone raced the same run — plus
 * each player's own answers against it, so a racer can read back their own
 * race AND anyone else's from the same match. The correct answer is stored as
 * TEXT because each player saw the options in their own shuffled order.
 */
function buildMedathonReview(lobby, ranked) {
  const letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const questions = (lobby.medathonQueue || []).map((entry, i) => {
    const q = entry.q;
    const ci = letters.indexOf(String(q.correct || '').trim().toUpperCase());
    return {
      i,
      system: entry.sys.name,
      systemShort: entry.sys.short,
      systemIcon: entry.sys.icon,
      question: q.question,
      correctAnswer: ci >= 0 ? (q.options?.[ci] ?? null) : (q.correct ?? null),
      explanation: q.explanation || '',
      imageUrl: q.image_url || null,
    };
  });

  const players = ranked.map((p, i) => {
    const st = lobby.medathonPlayers?.get(p.id);
    return {
      id: p.id,
      username: p.username,
      isBot: Boolean(p.isBot),
      isGuest: Boolean(p.isGuest),
      rank: i + 1,
      score: st?.score || 0,
      correct: st?.correct || 0,
      answered: st?.answered || 0,
      totalMs: st?.totalMs || 0,
      answers: st?.log || [],
      events: st?.events || [],
    };
  });

  return { matchId: lobby.id, total: questions.length, playedAt: new Date().toISOString(), questions, players };
}

/**
 * Keep the review so it can be opened again after the tab is closed.
 *
 * Best-effort by design: if the table has not been created yet the match
 * still finishes and everyone still gets their review in the game_over
 * payload — only the later lookup is unavailable, and the log says so.
 */
async function saveMedathonReview(review) {
  if (!supabase) return;
  try {
    const { error } = await supabase.from('medathon_matches').insert({
      match_id:  review.matchId,
      total:     review.total,
      played_at: review.playedAt,
      questions: review.questions,
      players:   review.players,
    });
    if (error) console.error('[medathon_matches] insert failed —', error.message);
  } catch (err) {
    console.error('[medathon_matches] insert threw —', err.message);
  }
}

/**
 * Pick the run: up to five real questions per system, the systems in a
 * different order every race.
 *
 * The order used to be the order of the list, so every Medathon opened on
 * the same system and closed on the same one, and a player who had sat a
 * few knew what was coming before the count finished. Shuffling the systems
 * as well as the questions inside them means the stage list is new each
 * time; shuffle() copies, so the list itself is untouched and the preview
 * built from it further down still reads in its own order.
 *
 * A system the bank cannot fill is SHORTENED rather than padded with
 * something else — a question shown under "Cardio" is a cardiology question
 * or it is not there at all. A system with nothing at all is skipped, so the
 * stage list the client draws is always the truth about what is coming.
 */
// The bank a Medathon races over when nobody has chosen one.
function medathonOwnPool() {
  return questionBank.filter(q => {
    const tags = q.game_modes || [];
    return tags.length === 0 || tags.includes('medathon') || tags.includes('battle_royale');
  });
}

function buildMedathonRun(pool = medathonOwnPool()) {
  const used   = new Set();
  const queue  = [];
  const stages = [];

  for (const sys of shuffle(MEDATHON_SYSTEMS)) {
    const aliases = sys.subjects;
    const picked  = shuffle(
      pool.filter(q => !used.has(q.id) && aliases.includes(medathonSubjectKey(q.subject))),
    ).slice(0, MEDATHON_PER_SYSTEM);
    if (picked.length === 0) continue;
    stages.push({
      id: sys.id, name: sys.name, short: sys.short, icon: sys.icon,
      from: queue.length, count: picked.length,
    });
    for (const q of picked) { used.add(q.id); queue.push({ q, sys, stage: stages.length - 1 }); }
  }
  return { queue, stages };
}

function medathonRow(lobby, player) {
  const st = lobby.medathonPlayers?.get(player.id);
  const stageIdx = st && lobby.medathonQueue[Math.min(st.idx, lobby.medathonQueue.length - 1)]?.stage;
  return {
    id: player.id,
    username: player.username,
    isBot: Boolean(player.isBot),
    isGuest: Boolean(player.isGuest),
    score: st?.score || 0,
    correct: st?.correct || 0,
    answered: st?.answered || 0,
    finished: Boolean(st?.finished),
    system: lobby.medathonStages?.[stageIdx]?.short || null,
    systemIcon: lobby.medathonStages?.[stageIdx]?.icon || null,
  };
}

// Points first, then correct answers, then the fastest total time: the same
// order endMedathon ranks by, so the live positions never disagree with the
// final table.
function medathonSort(lobby) {
  return [...lobby.players.values()].sort((a, b) => {
    const sa = lobby.medathonPlayers?.get(a.id), sb = lobby.medathonPlayers?.get(b.id);
    return (sb?.score || 0) - (sa?.score || 0)
        || (sb?.correct || 0) - (sa?.correct || 0)
        || (sa?.totalMs || 0) - (sb?.totalMs || 0);
  });
}

function emitMedathonProgress(lobby) {
  if (!lobby.medathonPlayers) return;
  const players = medathonSort(lobby).map((p, i) => ({ ...medathonRow(lobby, p), place: i + 1 }));
  io.to(lobby.id).emit('medathon_progress', { players, total: lobby.medathonQueue.length });
}

function startMedathon(lobby) {
  // The race is fifteen systems, so a chosen pool has to HAVE systems. One
  // that does not — the First Aid Journey is organised by chapter, and its
  // questions carry no system — would build an empty run, so the Medathon
  // falls back to its own bank rather than refusing to start.
  const own = medathonOwnPool();
  let run = buildMedathonRun(matchPoolOr(lobby, own));
  if (run.queue.length === 0 && lobby.matchPool) {
    console.warn(`[medathon] ${lobby.id}: the chosen questions map to no system — racing the usual bank.`);
    run = buildMedathonRun(own);
  }
  const { queue, stages } = run;
  if (queue.length === 0) {
    io.to(lobby.id).emit('error', { message: 'No questions available for the Medathon yet. Add some via the admin panel.' });
    return;
  }

  lobby.status          = 'medathon';
  lobby.medathonQueue   = queue;
  lobby.medathonStages  = stages;
  lobby.medathonPlayers = new Map();
  lobby.medathonCorrects = new Map();

  for (const p of lobby.players.values()) {
    p.lives = 3; p.score = 0; p.alive = true;
    lobby.medathonPlayers.set(p.id, {
      idx: 0, score: 0, correct: 0, answered: 0, totalMs: 0,
      timer: null, botTimer: null, finished: false, currentQ: null, askedAt: 0,
      // Per-question record for the post-match review.
      log: [],
      // What the browser could see of their attention during the match.
      events: [],
    });
    lobby.medathonCorrects.set(p.id, 0);
  }

  io.to(lobby.id).emit('game_start', { gameMode: 'medathon' });
  lobby.medathonOpensAt = Date.now() + MEDATHON_OPENING_MS;
  io.to(lobby.id).emit('medathon_setup', {
    stages,
    total: queue.length,
    timeLimit: medathonTimeLimit(),
    basePoints: MEDATHON_BASE_POINTS,
    maxSpeedBonus: MEDATHON_SPEED_BONUS,
    // How long question one is being held for, so the client can run its
    // count down to land on it instead of guessing.
    startsIn: MEDATHON_OPENING_MS,
  });

  lobby.medathonTimer = setTimeout(() => {
    if (lobby.status === 'medathon') endMedathon(lobby, 'time_up');
  }, MEDATHON_TIMEOUT);

  // Held back for the opening: the screen switches off, a string is struck,
  // the shoji door opens and the camera walks through it. None of that may
  // eat into question one, because a Medathon pays a bonus for answering
  // fast — a cutscene would be deciding the score. Must stay at or above the
  // client sequence (MEDATHON_INTRO_MS in client/src/components/
  // MedathonIntro.jsx), with enough left over for the waiting screen to
  // settle before the first question lands.
  setTimeout(() => {
    if (lobby.status !== 'medathon') return;
    for (const p of lobby.players.values()) sendMedathonQuestion(lobby, p.id);
    emitMedathonProgress(lobby);
  }, MEDATHON_OPENING_MS);
}

// What a Medathon question looks like on the wire. Shared by the first
// send and by a resend, so a recovered question is the same question.
function medathonQuestionPayload(lobby, playerId, timeLimit) {
  const state = lobby.medathonPlayers.get(playerId);
  const entry = lobby.medathonQueue[state.idx];
  const stage = lobby.medathonStages[entry.stage];
  const posInStage = state.idx - stage.from + 1;
  return {
    ...toPublicQuestion(state.currentQ),
    round: state.idx + 1,
    timeLimit,
    alivePlayers: lobby.players.size,
    medathon: {
      index: state.idx + 1,
      total: lobby.medathonQueue.length,
      stageIndex: entry.stage + 1,
      stageTotal: lobby.medathonStages.length,
      stagePos: posInStage,
      stageCount: stage.count,
      newStage: posInStage === 1,
      system: stage.name,
      systemShort: stage.short,
      systemIcon: stage.icon,
      systemId: stage.id,
      score: state.score,
      correct: state.correct,
    },
  };
}

// Send the question this player is already on, again. For the case where the
// first one never arrived — a socket that reconnected, a dropped frame, a
// tab that was asleep — which otherwise leaves them watching a spinner while
// the server times them out of question after question.
//
// The clock is NOT restarted: what goes out is what is LEFT of it. A resend
// that handed back time would be worth points, because a Medathon pays a
// bonus for answering fast.
function resendMedathonQuestion(lobby, playerId) {
  const player = lobby.players.get(playerId);
  const state  = lobby.medathonPlayers?.get(playerId);
  if (!player || player.isBot || !state || state.finished || !state.currentQ) return false;
  if (!lobby.medathonQueue[state.idx]) return false;
  const sock = io.sockets.sockets.get(playerId);
  if (!sock) return false;
  const left = Math.max(
    1,
    Math.ceil(medathonTimeLimit() - (Date.now() - state.askedAt) / 1000),
  );
  sock.emit('new_question', medathonQuestionPayload(lobby, playerId, left));
  return true;
}

function sendMedathonQuestion(lobby, playerId) {
  if (lobby.status !== 'medathon') return;
  const player = lobby.players.get(playerId);
  const state  = lobby.medathonPlayers?.get(playerId);
  if (!player || !state || state.finished) return;

  const entry = lobby.medathonQueue[state.idx];
  if (!entry) return finishMedathonPlayer(lobby, playerId);

  // Per-player shuffle held on this player's own state, so the verdict is
  // checked against the exact order this player was shown (Speed Race
  // precedent — never write the shared queue slot, someone else is on it).
  const q = withShuffledOptions(entry.q);
  state.currentQ = q;
  state.askedAt  = Date.now();
  const timeLimit = medathonTimeLimit();

  if (!player.isBot) {
    const sock = io.sockets.sockets.get(playerId);
    if (sock) sock.emit('new_question', medathonQuestionPayload(lobby, playerId, timeLimit));
  }

  clearTimeout(state.timer);
  state.timer = setTimeout(() => advanceMedathonPlayer(lobby, playerId, null), timeLimit * 1000);

  if (player.isBot) {
    clearTimeout(state.botTimer);
    const delay = botReactionDelay(player.difficulty, timeLimit);
    state.botTimer = setTimeout(() => {
      const correct = Math.random() < BOT_ACCURACY[player.difficulty];
      advanceMedathonPlayer(lobby, playerId, correct ? q.correct : randomWrongAnswer(q.correct));
    }, delay);
  }
}

function advanceMedathonPlayer(lobby, playerId, answer) {
  if (lobby.status !== 'medathon') return;
  const player = lobby.players.get(playerId);
  const state  = lobby.medathonPlayers?.get(playerId);
  if (!player || !state || state.finished) return;

  clearTimeout(state.timer);
  clearTimeout(state.botTimer);
  state.timer = null;
  state.botTimer = null;

  const q         = state.currentQ || lobby.medathonQueue[state.idx]?.q;
  const timeLimit = medathonTimeLimit();
  const elapsed   = Math.max(0, Date.now() - (state.askedAt || Date.now()));
  const answered  = answer !== null && answer !== '__skip__';
  const isCorrect = answered && isAnswerCorrect(answer, q);

  // The clock that was left when the answer landed, as a fraction. A timeout
  // is zero by construction, so it can never earn a bonus.
  const leftFrac   = Math.max(0, Math.min(1, 1 - elapsed / (timeLimit * 1000)));
  const speedBonus = isCorrect ? Math.round(MEDATHON_SPEED_BONUS * leftFrac) : 0;
  const points     = isCorrect ? MEDATHON_BASE_POINTS + speedBonus : 0;

  trackPlayerAnswer(playerId, q, { answered, correct: isCorrect });

  const letters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const textOf = (letter) => {
    const i = letters.indexOf(String(letter || '').trim().toUpperCase());
    return i >= 0 && q?.options ? (q.options[i] ?? null) : null;
  };
  state.log.push({
    i: state.idx,
    picked: answered ? (textOf(answer) ?? String(answer)) : null,
    correct: isCorrect,
    ms: elapsed,
    points,
  });

  state.answered++;
  state.totalMs += elapsed;
  if (isCorrect) {
    state.correct++;
    state.score += points;
    lobby.medathonCorrects.set(playerId, state.correct);
  }
  player.score = state.score;

  if (!player.isBot) {
    const sock = io.sockets.sockets.get(playerId);
    if (sock) {
      sock.emit('answer_result', answerResultPayload({
        isCorrect, q,
        extras: {
          lives: 3, alive: true,
          score: state.score,
          points, speedBonus,
          correctCount: state.correct,
          answeredCount: state.answered,
          index: state.idx + 1,
          total: lobby.medathonQueue.length,
          timedOut: !answered,
        },
      }));
    }
  }

  emitMedathonProgress(lobby);

  state.idx++;
  if (state.idx >= lobby.medathonQueue.length) {
    setTimeout(() => finishMedathonPlayer(lobby, playerId), isCorrect ? MEDATHON_GAP_RIGHT : MEDATHON_GAP_WRONG);
    return;
  }
  setTimeout(() => sendMedathonQuestion(lobby, playerId), isCorrect ? MEDATHON_GAP_RIGHT : MEDATHON_GAP_WRONG);
}

function finishMedathonPlayer(lobby, playerId) {
  const state = lobby.medathonPlayers?.get(playerId);
  if (!state || state.finished) return;
  state.finished = true;
  state.finishedAt = Date.now();
  emitMedathonProgress(lobby);

  const sock = io.sockets.sockets.get(playerId);
  if (sock) sock.emit('medathon_finished', { score: state.score, correct: state.correct, total: lobby.medathonQueue.length });

  const everyone = [...lobby.medathonPlayers.values()].every(st => st.finished);
  if (everyone) setTimeout(() => endMedathon(lobby, 'all_finished'), 800);
}

function endMedathon(lobby, reason) {
  if (lobby.status === 'game_over') return;
  lobby.status = 'game_over';

  if (lobby.medathonPlayers) {
    for (const st of lobby.medathonPlayers.values()) {
      clearTimeout(st.timer);
      clearTimeout(st.botTimer);
    }
  }
  clearTimer(lobby);
  if (lobby.medathonTimer) { clearTimeout(lobby.medathonTimer); lobby.medathonTimer = null; }

  const sorted = medathonSort(lobby);
  const podium = sorted.map((p, i) => {
    const st = lobby.medathonPlayers?.get(p.id);
    return {
      rank: i + 1, id: p.id, username: p.username,
      isGuest: Boolean(p.isGuest), isBot: Boolean(p.isBot),
      score: st?.score || 0,
      correctCount: st?.correct || 0,
      answered: st?.answered || 0,
      finished: Boolean(st?.finished),
    };
  });
  const winner = podium.length > 0
    ? { username: podium[0].username, score: podium[0].score, correctCount: podium[0].correctCount }
    : null;

  // game_history records "questions this match had"; for a per-player race
  // that is the length of the run everybody was served.
  lobby.questionIdx = Math.max(0, (lobby.medathonQueue?.length || 1) - 1);

  const review = buildMedathonReview(lobby, sorted);
  io.to(lobby.id).emit('game_over', {
    gameMode: 'medathon', winner, podium, reason,
    total: lobby.medathonQueue?.length || 0,
    stages: lobby.medathonStages || [],
    review,
  });
  void saveMedathonReview(review);
  awardXP(lobby, sorted).catch(err => console.error('[awardXP medathon]', err.message));
}

// ── Trivia Pursuit (Board Game) ──────────────────────────────────────────────

const TRIVIA_CATS      = ['cardiology','neurology','pharmacology','microbiology','biochemistry','biostatistics'];
const TRIVIA_BOARD_SIZE = 36;

// 6 sectors × 6 spaces; sector i starts with HQ for TRIVIA_CATS[i]
const TRIVIA_BOARD = (() => {
  const b = [];
  for (let s = 0; s < 6; s++)
    for (let i = 0; i < 6; i++)
      b.push({ category: TRIVIA_CATS[(s + i) % 6], isHQ: i === 0 });
  return b;
})();

// ── Bot system ────────────────────────────────────────────────────────────────

const BOT_NAMES = [
  'Dr. Neural', 'Dr. Cortex', 'Dr. Synapse', 'Dr. Axon',
  'Dr. Dendrite', 'Dr. Medulla', 'Dr. Thalamus', 'Dr. Hypothalamus',
  'Dr. Cerebrum', 'Dr. Ventricle', 'Dr. Cochlea', 'Dr. Retina',
];

const BOT_ACCURACY = { easy: 0.40, hard: 0.85, expert: 0.95 };

// Reaction time [minMs, maxMs] — capped to (timeLimit - 500ms) at call site
const BOT_REACTION_MS = {
  easy:   [12000, 18000],
  hard:   [3000,  8000],
  expert: [1000,  3000],
};

function randomWrongAnswer(correct) {
  const opts = ['A', 'B', 'C', 'D'].filter(o => o !== correct);
  return opts[Math.floor(Math.random() * opts.length)];
}

function botReactionDelay(difficulty, timeLimitSec) {
  const [minMs, maxMs] = BOT_REACTION_MS[difficulty] || [5000, 10000];
  const raw = Math.floor(Math.random() * (maxMs - minMs) + minMs);
  return Math.min(raw, (timeLimitSec - 0.6) * 1000);
}

function scheduleBotAnswers(lobby, q, timeLimitSec) {
  const bots = [...lobby.players.values()].filter(p => p.isBot && p.alive);
  for (const bot of bots) {
    const delay = botReactionDelay(bot.difficulty, timeLimitSec);
    setTimeout(() => {
      if (lobby.status !== 'question') return;
      if (lobby.answers.has(bot.id)) return;
      const correct    = Math.random() < BOT_ACCURACY[bot.difficulty];
      const botAnswer  = correct ? q.correct : randomWrongAnswer(q.correct);
      lobby.answers.set(bot.id, botAnswer);
      // In sudden death a wrong answer triggers immediate processing
      if (lobby.suddenDeath && !correct) {
        clearTimer(lobby);
        setTimeout(() => processAnswers(lobby), 200);
        return;
      }
      const alive        = alivePlayers(lobby);
      const answeredCount = [...lobby.answers.keys()].filter(id => lobby.players.get(id)?.alive).length;
      io.to(lobby.id).emit('answer_count', { answered: answeredCount, total: alive.length });
      if (answeredCount >= alive.length) { clearTimer(lobby); setTimeout(() => processAnswers(lobby), 600); }
    }, delay);
  }
}


function triviaWedgeSnapshot(lobby) {
  const state = {};
  if (!lobby.triviaWedges) return state;
  for (const [sid, ws] of lobby.triviaWedges) {
    const p = lobby.players.get(sid);
    if (p) state[sid] = { username: p.username, wedges: [...ws] };
  }
  return state;
}

function triviaPositionSnapshot(lobby) {
  const pos = {};
  if (!lobby.triviaPositions) return pos;
  for (const [sid, position] of lobby.triviaPositions) pos[sid] = position;
  return pos;
}

function buildTurnPayload(lobby) {
  const order = lobby.triviaPlayerOrder;
  return {
    currentPlayerId: lobby.triviaCurrentPlayerId,
    currentUsername: lobby.players.get(lobby.triviaCurrentPlayerId)?.username || '?',
    round:       lobby.round,
    wedgeState:  triviaWedgeSnapshot(lobby),
    positions:   triviaPositionSnapshot(lobby),
    playerOrder: order.map(id => {
      const p = lobby.players.get(id);
      return { id, username: p?.username || '?' };
    }),
  };
}

function startTriviaPursuit(lobby) {
  lobby.status             = 'trivia_roll';
  lobby.round              = 0;
  lobby.triviaWedges       = new Map();
  lobby.triviaPositions    = new Map();
  lobby.triviaTurnIdx      = 0;
  lobby.triviaCurrentPlayerId  = null;
  lobby.triviaCurrentCategory  = null;
  lobby.triviaCurrentQuestion  = null;
  lobby.triviaIsHQ             = false;
  lobby.triviaCanEarnWedge     = false;
  lobby.triviaIsFinalQuestion  = false;
  lobby.streaks                = new Map();
  lobby.bonusCorrects          = new Map();

  const players = [...lobby.players.values()];
  lobby.triviaPlayerOrder = shuffle(players.map(p => p.id));

  for (const p of players) {
    lobby.triviaWedges.set(p.id, new Set());
    lobby.triviaPositions.set(p.id, 0);
    p.lives = 3; p.score = 0; p.alive = true;
  }

  io.to(lobby.id).emit('game_start', { gameMode: 'trivia_pursuit' });
  setTimeout(() => nextTriviaTurn(lobby), 1500);
}

function nextTriviaTurn(lobby) {
  if (lobby.status === 'game_over') return;

  lobby.round++;
  lobby.answers = new Map();
  lobby.triviaIsFinalQuestion = false;

  const order  = lobby.triviaPlayerOrder;
  const sid    = order[lobby.triviaTurnIdx % order.length];
  const player = lobby.players.get(sid);

  if (!player) {
    lobby.triviaTurnIdx++;
    setTimeout(() => nextTriviaTurn(lobby), 200);
    return;
  }

  lobby.triviaCurrentPlayerId = sid;

  // If player already has all wedges → send final question
  const playerWedges = lobby.triviaWedges.get(sid) || new Set();
  if (playerWedges.size >= TRIVIA_CATS.length) {
    lobby.status            = 'trivia_question';
    lobby.triviaIsFinalQuestion = true;

    io.to(lobby.id).emit('trivia_turn', { ...buildTurnPayload(lobby), phase: 'final_question' });

    setTimeout(() => {
      if (lobby.status !== 'trivia_question') return;
      // Shuffle + remap on a clone; processTriviaAnswer checks against
      // lobby.triviaCurrentQuestion, the same shuffled object emitted + used by bots.
      const q = withShuffledOptions(questionBank[Math.floor(Math.random() * questionBank.length)]);
      lobby.triviaCurrentQuestion = q;
      lobby.triviaCurrentCategory = q.subject;
      lobby.triviaCanEarnWedge    = false;

      io.to(lobby.id).emit('trivia_question', {
        question: toPublicQuestion(q),
        category: q.subject, isHQ: false, canEarnWedge: false,
        isFinalQuestion: true, round: lobby.round, timeLimit: gameSettings.timerTriviaPursuit,
        wedgeState: triviaWedgeSnapshot(lobby),
      });
      if (player?.isBot) {
        lobby.timer = setTimeout(() => {
          if (lobby.status !== 'trivia_question') return;
          const correct = Math.random() < BOT_ACCURACY[player.difficulty];
          processTriviaAnswer(lobby, correct ? q.correct : randomWrongAnswer(q.correct));
        }, botReactionDelay(player.difficulty, gameSettings.timerTriviaPursuit));
      } else {
        lobby.timer = setTimeout(() => processTriviaAnswer(lobby, null), gameSettings.timerTriviaPursuit * 1000);
      }
    }, 1500);
    return;
  }

  // Regular roll turn
  lobby.status = 'trivia_roll';
  io.to(lobby.id).emit('trivia_turn', { ...buildTurnPayload(lobby), phase: 'roll' });

  if (player.isBot) {
    // Bot auto-rolls after a short dramatic pause
    lobby.timer = setTimeout(() => {
      if (lobby.status !== 'trivia_roll') return;
      handleTriviaRoll(lobby);
    }, 1200 + Math.floor(Math.random() * 1300));
  } else {
    // Auto-skip if human player goes idle for 30s
    lobby.timer = setTimeout(() => {
      if (lobby.status !== 'trivia_roll') return;
      lobby.triviaTurnIdx++;
      setTimeout(() => nextTriviaTurn(lobby), 300);
    }, 30000);
  }
}

function handleTriviaRoll(lobby) {
  clearTimer(lobby);
  if (lobby.status !== 'trivia_roll') return;

  const dice   = Math.floor(Math.random() * 6) + 1;
  const sid    = lobby.triviaCurrentPlayerId;
  const oldPos = lobby.triviaPositions?.get(sid) ?? 0;
  const newPos = (oldPos + dice) % TRIVIA_BOARD_SIZE;

  lobby.triviaPositions.set(sid, newPos);
  lobby.status = 'trivia_question';

  const space = TRIVIA_BOARD[newPos];
  lobby.triviaCurrentCategory = space.category;
  lobby.triviaIsHQ            = space.isHQ;

  const playerWedges   = lobby.triviaWedges.get(sid) || new Set();
  const canEarnWedge   = space.isHQ && !playerWedges.has(space.category);
  lobby.triviaCanEarnWedge = canEarnWedge;

  io.to(lobby.id).emit('trivia_rolled', {
    currentPlayerId: sid, dice, oldPosition: oldPos, newPosition: newPos,
    category: space.category, isHQ: space.isHQ, canEarnWedge,
    positions: triviaPositionSnapshot(lobby),
  });

  // Send question after movement animation
  setTimeout(() => {
    if (lobby.status !== 'trivia_question') return;
    // The host's chosen questions if they picked a set; otherwise the
    // trivia-tagged bank — and if nothing carries that tag, the general
    // pool. It used to be the tag alone, so an untagged bank handed this
    // turn `undefined` and the game broke on its first question.
    const ownBank = questionBank.filter(q => (q.game_modes || []).includes('trivia_pursuit'));
    const generalBank = questionBank.filter(q => (q.game_modes || ['battle_royale']).includes('battle_royale'));
    const tpBank = matchPoolOr(lobby, ownBank.length >= 20 ? ownBank : (generalBank.length ? generalBank : questionBank));
    const pool = tpBank.filter(q => q.subject === space.category);
    // Shuffle + remap on a clone; processTriviaAnswer checks against
    // lobby.triviaCurrentQuestion, the same shuffled object emitted + used by bots.
    const q    = withShuffledOptions(pool.length > 0
      ? pool[Math.floor(Math.random() * pool.length)]
      : tpBank[Math.floor(Math.random() * tpBank.length)]);
    lobby.triviaCurrentQuestion = q;

    io.to(lobby.id).emit('trivia_question', {
      question: toPublicQuestion(q),
      category: space.category, isHQ: space.isHQ, canEarnWedge,
      isFinalQuestion: false, round: lobby.round, timeLimit: gameSettings.timerTriviaPursuit,
      wedgeState: triviaWedgeSnapshot(lobby),
    });
    const botP = lobby.players.get(sid);
    if (botP?.isBot) {
      lobby.timer = setTimeout(() => {
        if (lobby.status !== 'trivia_question') return;
        const correct = Math.random() < BOT_ACCURACY[botP.difficulty];
        processTriviaAnswer(lobby, correct ? q.correct : randomWrongAnswer(q.correct));
      }, botReactionDelay(botP.difficulty, gameSettings.timerTriviaPursuit));
    } else {
      lobby.timer = setTimeout(() => processTriviaAnswer(lobby, null), gameSettings.timerTriviaPursuit * 1000);
    }
  }, 1800);
}

function processTriviaAnswer(lobby, answer) {
  clearTimer(lobby);
  if (lobby.status !== 'trivia_question') return;

  const { triviaCurrentPlayerId: sid, triviaCurrentCategory: category,
          triviaCurrentQuestion: q,   triviaCanEarnWedge: canEarnWedge,
          triviaIsFinalQuestion: isFinalQuestion, triviaIsHQ: isHQ } = lobby;

  if (!q) { lobby.triviaTurnIdx++; setTimeout(() => nextTriviaTurn(lobby), 300); return; }

  const correct   = answer !== null && isAnswerCorrect(answer, q);
  let earnedWedge = false;

  const { streak, onFire } = updateStreak(lobby, sid, correct);

  // Only the player whose turn it is ever answers a Trivia Pursuit question.
  trackPlayerAnswer(sid, q, { answered: answer !== null && answer !== undefined, correct });

  if (correct && canEarnWedge) {
    const wedges = lobby.triviaWedges.get(sid);
    if (wedges && !wedges.has(category)) {
      wedges.add(category);
      earnedWedge = true;
      const p = lobby.players.get(sid);
      if (p) p.score = wedges.size;
    }
  }

  const wedgeState   = triviaWedgeSnapshot(lobby);
  const playerWedges = lobby.triviaWedges.get(sid);
  const allWedges    = playerWedges && playerWedges.size >= TRIVIA_CATS.length;

  lobby.status = 'trivia_result';

  io.to(lobby.id).emit('trivia_answer_result', {
    playerId: sid,
    ...answerResultPayload({
      isCorrect: correct, q,
      extras: {
        explanation: q.explanation,
        earnedWedge, category, isHQ, canEarnWedge, isFinalQuestion, allWedges, wedgeState,
        streak, onFire, streaks: streakSnapshot(lobby),
      },
    }),
  });

  if (correct && isFinalQuestion) {
    setTimeout(() => endTriviaPursuit(lobby, sid), 3000);
    return;
  }

  lobby.triviaTurnIdx++;
  setTimeout(() => nextTriviaTurn(lobby), 4500);
}

function endTriviaPursuit(lobby, winnerId) {
  if (lobby.status === 'game_over') return;
  lobby.status = 'game_over';
  clearTimer(lobby);

  const sorted = [...lobby.players.values()].sort((a, b) =>
    (lobby.triviaWedges?.get(b.id) || new Set()).size -
    (lobby.triviaWedges?.get(a.id) || new Set()).size
  );

  const winPlayer = lobby.players.get(winnerId);
  const winner    = winPlayer ? { username: winPlayer.username, score: TRIVIA_CATS.length } : null;

  const players = sorted.map((p, i) => ({
    rank: i + 1, id: p.id, username: p.username,
    wedgeCount: (lobby.triviaWedges?.get(p.id) || new Set()).size,
    wedges:     [...(lobby.triviaWedges?.get(p.id) || new Set())],
  }));

  io.to(lobby.id).emit('game_over', { gameMode: 'trivia_pursuit', winner, players });
  awardXP(lobby, sorted).catch(err => console.error('[awardXP trivia]', err.message));
}

// ── Socket.io — attach userId from JWT on connect ─────────────────────────────

io.use((socket, next) => {
  // The player's timezone, so study time from a live match lands on their
  // own calendar day (see socketLocalDate).
  const tz = Number(socket.handshake.auth?.tzOffset);
  if (Number.isFinite(tz) && Math.abs(tz) <= 14 * 60) socket.tzOffset = tz;
  const token = socket.handshake.auth?.token;
  if (token) {
    const decoded = verifyToken(token);
    if (decoded?.userId) { socket.userId = decoded.userId; socket.tokenUserId = decoded.userId; }
  }
  next(); // always allow — guests have no userId
});

// ── Socket handlers ────────────────────────────────────────────────────────────

// Track online users
const onlineUsers = new Map(); // userId -> socketId

// ── Friend game invites ────────────────────────────────────────────────────────
// Every signed-in socket sits in a `user_<id>` room, so an invite reaches every
// tab the friend has open, whichever socket happens to be in onlineUsers.

// Online game modes an admin can switch on and off (Admin → Online Games).
// Stored in gameSettings.game_modes_config as { modeId: { enabled, image } },
// the same map the Play page reads. A mode the admin has never set falls back
// to its default here, which must match comingSoon in client/src/onlineModes.js.
const ONLINE_MODE_IDS = [
  'battle_royale', 'speed_race', 'scan_master', 'clue_ladder', 'system_sprint', 'buzz_fun',
  'medathon', 'medjinx', 'trivia_pursuit', 'hy_blitz', 'clinical_dungeon', 'pvp_duel', 'minigame_haven',
];
const ONLINE_MODES_OFF_BY_DEFAULT = new Set(['battle_royale']);
function modeEnabled(modeId) {
  const set = gameSettings.game_modes_config?.[modeId]?.enabled;
  return typeof set === 'boolean' ? set : !ONLINE_MODES_OFF_BY_DEFAULT.has(modeId);
}
const MODE_OFF_ERROR = 'This game is turned off right now.';

// How many players a waiting lobby of this mode can hold (Infinity = uncapped).
function lobbyCapacity(gameMode) {
  if (gameMode === 'pvp_duel') return PVP_DUEL_MAX_PLAYERS;
  if (gameMode === 'medjinx') return medjinx.MAX_PLAYERS;
  if (gameMode === 'scan_master') return scanMaster.MAX_PLAYERS;
  if (gameMode === 'clue_ladder') return clueLadder.MAX_PLAYERS;
  if (gameMode === 'system_sprint') return systemSprint.MAX_PLAYERS;
  return Infinity;
}

// userId → the lobby one of their sockets is in. Read from the lobbies
// themselves, so it holds whichever tab is in the room.
function lobbiesByUser() {
  const out = new Map();
  for (const lobby of lobbies.values()) {
    for (const sid of lobby.players.keys()) {
      const uid = io.sockets.sockets.get(sid)?.userId;
      if (uid && (!out.has(uid) || lobby.status !== 'waiting')) out.set(uid, lobby);
    }
  }
  return out;
}

// areFriends(a, b) is defined further down (hoisted).

// Sends `fromUserId`'s lobby invite to `toUserId`. The sender must be in the
// (still waiting) lobby and be friends with the one they invite.
const inviteCooldown = new Map(); // `${from}:${to}` → last sent (ms)
async function sendLobbyInvite(fromUserId, toUserId, lobby) {
  if (!fromUserId) return { ok: false, error: 'Sign in to invite friends.' };
  if (!lobby) return { ok: false, error: 'You are not in a lobby.' };
  if (lobby.status !== 'waiting') return { ok: false, error: 'The match has already started.' };
  if (!modeEnabled(lobby.gameMode)) return { ok: false, error: MODE_OFF_ERROR };
  const inLobby = [...lobby.players.keys()].some(sid => io.sockets.sockets.get(sid)?.userId === fromUserId);
  if (!inLobby) return { ok: false, error: 'You are not in that lobby.' };
  if (lobby.players.size >= lobbyCapacity(lobby.gameMode)) return { ok: false, error: 'The lobby is full.' };
  if (!(await areFriends(fromUserId, toUserId))) return { ok: false, error: 'You can only invite friends.' };

  const room = io.sockets.adapter.rooms.get(`user_${toUserId}`);
  if (!room || room.size === 0) return { ok: false, error: 'That friend is offline.' };

  const key = `${fromUserId}:${toUserId}`;
  const last = inviteCooldown.get(key) || 0;
  if (Date.now() - last < 10 * 1000) return { ok: false, error: 'Invite already sent — give them a moment.' };
  inviteCooldown.set(key, Date.now());

  let fromUsername = null;
  let fromAvatar = null;
  try {
    const { data } = await supabase.from('users').select('username, avatar_url').eq('id', fromUserId).maybeSingle();
    fromUsername = data?.username || null;
    fromAvatar = data?.avatar_url || null;
  } catch { /* fall back to the lobby name below */ }
  if (!fromUsername) {
    const sid = [...lobby.players.keys()].find(s => io.sockets.sockets.get(s)?.userId === fromUserId);
    fromUsername = lobby.players.get(sid)?.username || 'A friend';
  }

  io.to(`user_${toUserId}`).emit('lobby_invite', {
    inviteId: `${lobby.id}:${fromUserId}:${Date.now()}`,
    fromUserId,
    fromUsername,
    fromAvatar,
    lobbyCode: lobby.id,
    gameMode: lobby.gameMode,
    players: lobby.players.size,
    timestamp: new Date().toISOString(),
  });
  // Also into their chat with the sender (Friends → Messages).
  social.postInviteMessage(fromUserId, toUserId, {
    lobbyCode: lobby.id, gameMode: lobby.gameMode,
    fromProfile: { id: fromUserId, username: fromUsername, avatar_url: fromAvatar },
  }).catch(e => console.warn('[invite] chat message failed —', e.message));
  return { ok: true };
}

require('./havenRooms')(io, () => modeEnabled('minigame_haven'));

io.on('connection', (socket) => {
  console.log('[+] connected:', socket.id, socket.userId ? `(user ${socket.userId})` : '');
  if (socket.tokenUserId) socket.join(`user_${socket.tokenUserId}`);

  // Invite a friend to the lobby this socket is in.
  socket.on('invite_friend', async ({ friendId } = {}, ack) => {
    const reply = typeof ack === 'function' ? ack : () => {};
    try {
      reply(await sendLobbyInvite(socket.tokenUserId, friendId, lobbies.get(socket.lobbyId)));
    } catch (e) {
      console.error('[invite_friend]', e.message);
      reply({ ok: false, error: 'Could not send the invite.' });
    }
  });

  // The invited friend turned it down: tell whoever sent it.
  socket.on('decline_invite', async ({ fromUserId } = {}) => {
    if (!socket.tokenUserId || !fromUserId || !(await areFriends(socket.tokenUserId, fromUserId).catch(() => false))) return;
    let username = 'Your friend';
    try {
      const { data } = await supabase.from('users').select('username').eq('id', socket.tokenUserId).maybeSingle();
      if (data?.username) username = data.username;
    } catch { /* keep the fallback */ }
    io.to(`user_${fromUserId}`).emit('lobby_invite_declined', { userId: socket.tokenUserId, username });
  });

  // Story Mode: admins walking Autumn Crossing see each other (server/storyWorld.js).
  attachStoryWorld(io, socket, {
    isAdmin: async (s, adminPassword) => {
      if (adminPassword) {
        const req = { headers: { 'x-admin-password': adminPassword }, ip: s.handshake.address };
        if (isOwnerPassword(req)) return true;
      }
      if (!s.tokenUserId || !supabase) return false;
      const { data, error } = await supabase.from('users').select('is_admin').eq('id', s.tokenUserId).maybeSingle();
      return !error && !!data?.is_admin;
    },
    nameOf: async (userId) => {
      if (!supabase) return null;
      const { data } = await supabase.from('users').select('username').eq('id', userId).maybeSingle();
      return data?.username || null;
    },
  });

  // Handle user coming online
  socket.on('user_online', async (claimedId) => {
    // The id is the one proven by the handshake token. Taking it from the
    // event let any client claim to be any player — and socket.userId decides
    // whose XP, level and match history a finished game is written to.
    const userId = socket.tokenUserId;
    if (!userId || (claimedId && claimedId !== userId)) return;
    onlineUsers.set(userId, socket.id);
    socket.userId = userId;
    socket.join(`user_${userId}`);

    // Update last_seen and is_online in database
    if (supabase) {
      try {
        await supabase
          .from('users')
          .update({ is_online: true, last_seen: new Date().toISOString() })
          .eq('id', userId);
      } catch(e) {
        console.error('[user_online] update error:', e.message);
      }
    }

    // Broadcast to clan members
    socket.broadcast.emit('user_status_change', { userId, online: true });
  });

  /**
   * The host changes the duel's settings while the lobby is still waiting.
   * Host-only and waiting-only: once the questions have been drawn, changing
   * the source would mean a different duel than the one the other player
   * agreed to join.
   */
  /**
   * Forfeit a duel without leaving.
   *
   * Quitting used to be a socket disconnect: the opponent got a game_over and
   * the player who quit got the front page. That is the wrong way round — the
   * one who forfeits is exactly the one who wants to see what the questions
   * were. Both stay in the room and both get the same game_over; leaving is
   * then their own decision, from the results screen.
   */
  socket.on('forfeit_duel', () => {
    const lobby = lobbies.get(socket.lobbyId);
    if (!lobby || lobby.gameMode !== 'pvp_duel') return;
    if (lobby.status === 'game_over' || lobby.status === 'waiting') return;
    if (!lobby.players.has(socket.id)) return;
    // Recorded BEFORE ending, so endPvpDuel can hand the win to the other
    // player rather than reading the HP bars — a forfeit is a loss whatever
    // the health says.
    lobby.duelForfeitedBy = socket.id;
    endPvpDuel(lobby, 'forfeit');
  });

  socket.on('set_duel_options', ({ options } = {}, ack) => {
    const lobby = lobbies.get(socket.lobbyId);
    const reply = typeof ack === 'function' ? ack : () => {};
    if (!lobby) return reply({ ok: false, error: 'No lobby.' });
    if (lobby.hostId !== socket.id) return reply({ ok: false, error: 'Only the host can change the duel.' });
    if (lobby.status !== 'waiting') return reply({ ok: false, error: 'The match has already started.' });
    // Every mode now, not just duels: which questions a match is played from
    // is the host's choice everywhere. The duel-only fields in the payload
    // (win condition, powers, explanations) are simply unread by the others.
    lobby.duelOptions = sanitizeDuelOptions(options);
    io.to(lobby.id).emit('lobby_update', lobbyPayload(lobby));
    reply({ ok: true, options: lobby.duelOptions });
  });

  socket.on('create_lobby', ({ username, subject = 'all', gameMode = 'battle_royale', difficulty = 'easy', clanTag = null, isGuest = false, duelOptions = null }, ack) => {
    const name = (username ?? '').trim().slice(0, 20);
    if (!name) return ack({ ok: false, error: 'Username required.' });
    if (!modeEnabled(gameMode)) return ack({ ok: false, error: MODE_OFF_ERROR });

    const lobby = makeLobby(socket.id, subject, gameMode, difficulty);
    // Only a duel carries these, and only the defaults until the host says
    // otherwise.
    if (gameMode === 'pvp_duel') lobby.duelOptions = sanitizeDuelOptions(duelOptions);
    lobby.players.set(socket.id, {
      id: socket.id, username: name, clanTag: clanTag || null, isGuest: Boolean(isGuest), lives: gameSettings.startingLives, score: 0, alive: true,
    });
    socket.lobbyId = lobby.id;
    socket.join(lobby.id);
    registeredPlayers.add(name.toLowerCase());

    ack({ ok: true, lobbyId: lobby.id });
    io.to(lobby.id).emit('lobby_update', lobbyPayload(lobby));
    console.log(`Lobby ${lobby.id} created by ${name}`);
  });

  socket.on('join_lobby', ({ username, lobbyId, clanTag = null, isGuest = false }, ack) => {
    const name = (username ?? '').trim().slice(0, 20);
    if (!name) return ack({ ok: false, error: 'Username required.' });

    const lobby = lobbies.get((lobbyId ?? '').toUpperCase().trim());
    if (!lobby)                       return ack({ ok: false, error: 'Lobby not found. Check the code and try again.' });
    if (lobby.status !== 'waiting')   return ack({ ok: false, error: 'This game has already started.' });
    if (!modeEnabled(lobby.gameMode)) return ack({ ok: false, error: MODE_OFF_ERROR });
    // 1v1 cap: a duel holds exactly 2 players (other modes stay uncapped)
    if (lobby.gameMode === 'pvp_duel' && lobby.players.size >= PVP_DUEL_MAX_PLAYERS)
      return ack({ ok: false, error: 'This duel is full.' });
    if (lobby.gameMode === 'medjinx' && lobby.players.size >= medjinx.MAX_PLAYERS)
      return ack({ ok: false, error: 'This MedJinx room is full.' });
    if (lobby.gameMode === 'scan_master' && lobby.players.size >= scanMaster.MAX_PLAYERS)
      return ack({ ok: false, error: 'This Scan Master room is full.' });
    if (lobby.gameMode === 'clue_ladder' && lobby.players.size >= clueLadder.MAX_PLAYERS)
      return ack({ ok: false, error: 'This Clue Ladder room is full.' });
    if (lobby.gameMode === 'system_sprint' && lobby.players.size >= systemSprint.MAX_PLAYERS)
      return ack({ ok: false, error: 'This System Sprint room is full.' });

    const taken = [...lobby.players.values()].some(
      p => p.username.toLowerCase() === name.toLowerCase()
    );
    if (taken) return ack({ ok: false, error: 'That username is already taken in this lobby.' });

    lobby.players.set(socket.id, {
      id: socket.id, username: name, clanTag: clanTag || null, isGuest: Boolean(isGuest), lives: gameSettings.startingLives, score: 0, alive: true,
    });
    socket.lobbyId = lobby.id;
    socket.join(lobby.id);
    registeredPlayers.add(name.toLowerCase());

    ack({ ok: true, lobbyId: lobby.id });
    io.to(lobby.id).emit('lobby_update', lobbyPayload(lobby));
    console.log(`${name} joined lobby ${lobby.id}`);
    maybeAutoStartDuel(lobby);
  });

  // Attention events during a live match (see client/src/matchWatch.js).
  // Capped per player and ignored outside a match, so a chatty or malicious
  // client cannot grow a lobby without bound.
  const MATCH_EVENT_CAP = 250;
  const MATCH_EVENT_TYPES = new Set([
    'tab_hidden', 'tab_visible', 'window_blur', 'window_focus', 'screenshot_key',
    'screen_capture_api', 'print_key', 'copy_key', 'copy', 'highlight', 'context_menu',
  ]);
  socket.on('match_event', (evt) => {
    const lobby = lobbies.get(socket.lobbyId);
    if (!lobby || lobby.status !== 'medathon') return;
    const state = lobby.medathonPlayers?.get(socket.id);
    if (!state || state.events.length >= MATCH_EVENT_CAP) return;
    const type = String(evt?.type || '');
    if (!MATCH_EVENT_TYPES.has(type)) return;
    const ms = Number(evt?.meta?.ms);
    const chars = Number(evt?.meta?.chars);
    state.events.push({
      type,
      at: Date.now(),
      // The question they were on when it happened — the part that makes an
      // event worth reading.
      q: state.idx + 1,
      ...(Number.isFinite(ms) && ms > 0 ? { ms: Math.min(ms, 60 * 60 * 1000) } : {}),
      ...(Number.isFinite(chars) && chars > 0 ? { chars: Math.min(chars, 100000) } : {}),
      ...(typeof evt?.meta?.combo === 'string' ? { combo: evt.meta.combo.slice(0, 24) } : {}),
    });
  });

  socket.on('quick_join', ({ username, gameMode = 'battle_royale', clanTag = null, isGuest = false }, ack) => {
    const name = (username ?? '').trim().slice(0, 20);
    if (!name) return ack({ ok: false, error: 'Username required.' });
    if (!modeEnabled(gameMode)) return ack({ ok: false, error: MODE_OFF_ERROR });

    // A lobby anyone can be dropped into: waiting, open to quick join, has
    // somebody in it, no username clash, and not a duel that is already full.
    const joinable = (l) =>
      l.status === 'waiting' &&
      l.openToQuickJoin !== false &&
      l.players.size >= 1 &&
      !(l.gameMode === 'pvp_duel' && l.players.size >= PVP_DUEL_MAX_PLAYERS) &&
      !(l.gameMode === 'medjinx' && l.players.size >= medjinx.MAX_PLAYERS) &&
      !(l.gameMode === 'clue_ladder' && l.players.size >= clueLadder.MAX_PLAYERS) &&
      !(l.gameMode === 'system_sprint' && l.players.size >= systemSprint.MAX_PLAYERS) &&
      ![...l.players.values()].some(p => p.username.toLowerCase() === name.toLowerCase());

    const open = [...lobbies.values()].filter(joinable);

    // Fullest first, so quick join gathers the field into one room rather
    // than scattering it across several half-empty ones.
    const byFullest = (a, b) => b.players.size - a.players.size;

    // First choice is always the mode the player actually picked.
    let lobby = open.filter(l => l.gameMode === gameMode).sort(byFullest)[0];

    // Clue Ladder's quick play joins a RANDOM open Clue Ladder room, and only
    // a Clue Ladder room: the player chose a ward and a clock for this game.
    if (gameMode === 'clue_ladder') {
      const rooms = open.filter(l => l.gameMode === 'clue_ladder');
      lobby = rooms[Math.floor(Math.random() * rooms.length)];
    }
    // System Sprint's quick join comes from its own page: a random open
    // sprint room, or a fresh one. Never another mode's room.
    if (gameMode === 'system_sprint') {
      const rooms = open.filter(l => l.gameMode === 'system_sprint');
      lobby = rooms[Math.floor(Math.random() * rooms.length)];
    }

    // Second choice is SOMEBODY ELSE'S ROOM, whatever mode it is on.
    //
    // Without this, "quick join" only ever found a lobby when the two players
    // happened to have the same card selected — and when they hadn't, it
    // silently built a second empty lobby next to the first and left two
    // people sitting alone in separate rooms, each believing they were
    // waiting for the other. Joining the open room and switching the player
    // to its mode is what they asked for; lobby_update already carries the
    // real mode back to the client, so the page follows along by itself.
    //
    // Duels are part of this now. They were held out while a 1v1 started
    // itself the moment a second player arrived — joining one WAS entering a
    // ranked match. The host presses Start now, so an open duel is just
    // another room with someone waiting in it, and the player who lands there
    // sees the duel's settings and can leave before a single question.
    if (!lobby && gameMode !== 'clue_ladder' && gameMode !== 'system_sprint') lobby = open.sort(byFullest)[0];

    if (lobby) {
      lobby.players.set(socket.id, {
        id: socket.id, username: name, clanTag: clanTag || null, isGuest: Boolean(isGuest),
        lives: gameSettings.startingLives, score: 0, alive: true,
      });
      socket.lobbyId = lobby.id;
      socket.join(lobby.id);
      registeredPlayers.add(name.toLowerCase());
      ack({ ok: true, lobbyId: lobby.id, subject: lobby.subject, created: false });
      io.to(lobby.id).emit('lobby_update', lobbyPayload(lobby));
      console.log(`${name} quick-joined lobby ${lobby.id}`);
      maybeAutoStartDuel(lobby);
      return;
    }

    // Nobody is waiting anywhere — open a room and be the one they join.
    const fresh = makeLobby(socket.id, 'all', gameMode);
    fresh.players.set(socket.id, {
      id: socket.id, username: name, clanTag: clanTag || null, isGuest: Boolean(isGuest),
      lives: gameSettings.startingLives, score: 0, alive: true,
    });
    socket.lobbyId = fresh.id;
    socket.join(fresh.id);
    registeredPlayers.add(name.toLowerCase());
    ack({ ok: true, lobbyId: fresh.id, subject: 'all', created: true });
    io.to(fresh.id).emit('lobby_update', lobbyPayload(fresh));
    console.log(`${name} quick-join: no open lobby, created ${fresh.id}`);
  });

  // "I have finished reading." Counted, not obeyed: the round moves on when
  // everyone still in the duel has said it.
  // ── Buzz Fun: pause (solo only) ─────────────────────────────────────────
  // The clocks live here, so pausing has to stop them here: the card's
  // answer timer while a card is up, the explanation wait between cards.
  // Only for a player alone in the match (no bots, no friends) — pausing a
  // race would freeze everyone else's clock too.
  socket.on('buzz_pause', ({ paused } = {}) => {
    const lobby = lobbies.get(socket.lobbyId);
    // No seat in a live match (it ended, or the connection was lost for good):
    // say so, rather than leaving the button silently doing nothing.
    if (!lobby || lobby.gameMode !== 'buzz_fun' || !lobby.players.has(socket.id)) return socket.emit('buzz_lost');
    if (lobby.players.size !== 1) return socket.emit('error', { message: 'Pause is for solo games only.' });
    const now = Date.now();
    if (paused && !lobby.buzzPause) {
      if (lobby.status === 'buzz_fun_question' && lobby.timer) {
        const remaining = Math.max(0, (lobby.timerEnd || now) - now);
        clearTimer(lobby);
        lobby.buzzPause = { phase: 'question', remaining, at: now };
      } else if (lobby.status === 'buzz_fun_reviewing' && lobby.duelAdvanceTimer) {
        const remaining = Math.max(0, (lobby.duelAdvanceEnd || now) - now);
        clearTimeout(lobby.duelAdvanceTimer);
        lobby.duelAdvanceTimer = null;
        lobby.buzzPause = { phase: 'review', remaining, at: now };
      } else {
        return;
      }
      socket.emit('buzz_pause', { paused: true, phase: lobby.buzzPause.phase, remainingMs: lobby.buzzPause.remaining });
    } else if (!paused && lobby.buzzPause) {
      const { phase, remaining, at } = lobby.buzzPause;
      lobby.buzzPause = null;
      if (phase === 'question' && lobby.status === 'buzz_fun_question') {
        // The speed bonus counts from the card's start; move that start on by
        // the time spent paused, so pausing neither costs nor earns points.
        lobby.buzzTimerStart += now - at;
        lobby.timerEnd = now + remaining;
        lobby.timer = setTimeout(() => processBuzzFunAnswers(lobby), remaining);
      } else if (phase === 'review' && lobby.duelAdvanceFn) {
        lobby.duelAdvanceTimer = setTimeout(() => runDuelAdvance(lobby), remaining);
        lobby.duelAdvanceEnd = now + remaining;
      }
      socket.emit('buzz_pause', { paused: false, phase, remainingMs: remaining });
    }
  });

  /**
   * Buzz Fun forfeit. If nobody else (no other human) is playing, the match
   * ends now and everyone sees the results so far. Otherwise only the player
   * who forfeited leaves; the match carries on for the others, and the
   * leaver is told so the client can take them back to the Online page.
   */
  socket.on('buzz_forfeit', () => {
    const lobby = lobbies.get(socket.lobbyId);
    // Forfeit always gets the player out, even from a match the server no
    // longer has them in — that is when they need it most.
    if (!lobby || lobby.gameMode !== 'buzz_fun' || !lobby.players.has(socket.id)
        || !String(lobby.status || '').startsWith('buzz_fun_')) return socket.emit('buzz_forfeited');
    const otherHumans = [...lobby.players.values()].filter(p => !p.isBot && !p.disconnectedAt && p.id !== socket.id);
    if (otherHumans.length === 0) {
      clearTimer(lobby);
      clearDuelAdvance(lobby);
      endGame(lobby, 'forfeit');
      return;
    }
    const id = socket.lobbyId;
    socket.leave(id);
    removeFromLobby(socket);
    socket.lobbyId = null;
    socket.emit('buzz_forfeited');
  });

  socket.on('skip_explanation', () => {
    const lobby = lobbies.get(socket.lobbyId);
    if (!lobby || (lobby.gameMode !== 'pvp_duel' && lobby.gameMode !== 'buzz_fun')) return;
    if (!lobby.duelAdvanceFn || !lobby.duelSkipVotes) return;   // nothing pending, or not skippable
    if (!lobby.players.has(socket.id)) return;
    lobby.duelSkipVotes.add(socket.id);
    const votes = lobby.duelSkipVotes.size;
    // Buzz Fun counts humans only — bots never vote.
    const need  = lobby.gameMode === 'buzz_fun' ? buzzHumans(lobby) : lobby.players.size;
    io.to(lobby.id).emit('duel_skip_votes', { votes, need });
    if (votes >= need) runDuelAdvance(lobby);
  });

  socket.on('toggle_quick_join', ({ open }) => {
    const lobby = lobbies.get(socket.lobbyId);
    if (!lobby || lobby.hostId !== socket.id || lobby.status !== 'waiting') return;
    lobby.openToQuickJoin = Boolean(open);
    io.to(lobby.id).emit('lobby_update', lobbyPayload(lobby));
  });

  socket.on('use_powerup', ({ type, targetId }) => {
    const lobby = lobbies.get(socket.lobbyId);
    if (!lobby) return;

    const powerups = lobby.playerPowerups?.get(socket.id);
    if (!powerups || !powerups.includes(type)) return;

    const isSpeedRace    = lobby.status === 'speed_race';
    const isBattleRoyale = lobby.status === 'question';
    if (!isSpeedRace && !isBattleRoyale) return;

    // Freeze is BR-only
    if (type === 'freeze' && !isBattleRoyale) return;

    // One powerup per question
    if (isSpeedRace) {
      const state = lobby.speedPlayers?.get(socket.id);
      if (!state || state.usedPowerupThisQ) return;
      state.usedPowerupThisQ = true;
    } else {
      if (!lobby.usedPowerupThisQ) lobby.usedPowerupThisQ = new Set();
      if (lobby.usedPowerupThisQ.has(socket.id)) return;
      lobby.usedPowerupThisQ.add(socket.id);
    }

    // Consume powerup
    const idx = powerups.indexOf(type);
    powerups.splice(idx, 1);

    if (type === '50_50') {
      let q;
      if (isSpeedRace) {
        const state = lobby.speedPlayers?.get(socket.id);
        if (!state) return;
        q = lobby.questionQueue[state.idx % lobby.questionQueue.length];
      } else {
        q = lobby.questionQueue[lobby.questionIdx];
      }
      const wrong  = ['A', 'B', 'C', 'D'].filter(o => o !== q.correct);
      const hidden = shuffle(wrong).slice(0, 2);
      socket.emit('powerup_result', { type: '50_50', hiddenOptions: hidden });

    } else if (type === 'extra_time') {
      const bonus = 10;
      socket.emit('powerup_result', { type: 'extra_time', bonusSeconds: bonus });
      if (isBattleRoyale && lobby.timerEnd) {
        clearTimeout(lobby.timer);
        lobby.timerEnd += bonus * 1000;
        const remaining = lobby.timerEnd - Date.now();
        if (remaining > 0) lobby.timer = setTimeout(() => processAnswers(lobby), remaining);
      } else if (isSpeedRace) {
        const state = lobby.speedPlayers?.get(socket.id);
        if (state && state.timerEnd) {
          clearTimeout(state.timer);
          state.timerEnd += bonus * 1000;
          const remaining = state.timerEnd - Date.now();
          if (remaining > 0) state.timer = setTimeout(() => advanceSpeedPlayer(lobby, socket.id, null), remaining);
        }
      }

    } else if (type === 'skip') {
      socket.emit('powerup_result', { type: 'skip' });
      if (isSpeedRace) {
        advanceSpeedPlayer(lobby, socket.id, '__skip__');
      } else {
        const player = lobby.players.get(socket.id);
        if (player?.alive && !lobby.answers.has(socket.id)) {
          lobby.answers.set(socket.id, '__skip__');
          const alive = alivePlayers(lobby);
          const answeredCount = [...lobby.answers.keys()].filter(id => lobby.players.get(id)?.alive).length;
          io.to(lobby.id).emit('answer_count', { answered: answeredCount, total: alive.length });
          if (answeredCount >= alive.length) { clearTimer(lobby); setTimeout(() => processAnswers(lobby), 600); }
        }
      }

    } else if (type === 'freeze') {
      if (!targetId) return;
      const target = lobby.players.get(targetId);
      if (!target?.alive) return;
      if (!lobby.frozenPlayers) lobby.frozenPlayers = new Map();
      lobby.frozenPlayers.set(targetId, Date.now() + 5000);
      const targetSock = io.sockets.sockets.get(targetId);
      if (targetSock) targetSock.emit('frozen', { duration: 5000 });
      socket.emit('powerup_result', { type: 'freeze', targetUsername: target.username });
      setTimeout(() => {
        if (lobby.frozenPlayers) lobby.frozenPlayers.delete(targetId);
        const ts = io.sockets.sockets.get(targetId);
        if (ts) ts.emit('unfrozen');
      }, 5000);

    } else if (type === 'double_xp') {
      if (!lobby.pendingDoubleXp) lobby.pendingDoubleXp = new Set();
      lobby.pendingDoubleXp.add(socket.id);
      socket.emit('powerup_result', { type: 'double_xp' });
    }
  });

  // set_medjinx_options, medjinx_submit, medjinx_ready, medjinx_replay,
  // medjinx_sync — see server/medjinx/game.js.
  medjinx.attach(socket);
  // set_scan_options, scan_answer, scan_sync — see server/scanmaster/game.js.
  scanMaster.attach(socket);
  // set_cl_options, cl_guess, cl_pass, cl_sync — see server/clueladder/game.js.
  clueLadder.attach(socket);
  // set_ss_options, ss_answer, ss_skip, ss_sync — see server/systemsprint/game.js.
  systemSprint.attach(socket);

  socket.on('start_game', () => {
    const lobby = lobbies.get(socket.lobbyId);
    if (!lobby) return socket.emit('error', { message: 'Lobby not found.' });
    if (lobby.hostId !== socket.id) return socket.emit('error', { message: 'Only the host can start the game.' });
    if (lobby.status !== 'waiting') return socket.emit('error', { message: 'Game already started.' });
    if (lobby.players.size < minPlayersFor(lobby)) return socket.emit('error', { message: 'Need at least 2 players to start.' });
    startGame(lobby);
  });

  // "I am still on the waiting screen and my question never came." Sent by
  // the client when question one is overdue. Either the race has not opened
  // yet — in which case say so, so a spinner can tell waiting apart from
  // broken — or send them what they are already on, again.
  socket.on('medathon_resend', () => {
    const lobby = lobbies.get(socket.lobbyId);
    if (!lobby || lobby.status !== 'medathon') return;
    const state = lobby.medathonPlayers?.get(socket.id);
    if (!state || state.finished) return;
    if (!state.currentQ) {
      return socket.emit('medathon_pending', {
        startsIn: Math.max(0, (lobby.medathonOpensAt || 0) - Date.now()),
      });
    }
    resendMedathonQuestion(lobby, socket.id);
  });

  socket.on('submit_answer', ({ answer }) => {
    const lobby = lobbies.get(socket.lobbyId);
    if (!lobby) return;

    // Reject answer if player is currently frozen
    const frozenUntil = lobby.frozenPlayers?.get(socket.id);
    if (frozenUntil && Date.now() < frozenUntil) return;

    // ── Buzz Fun ───────────────────────────────────────────────────────────
    if (lobby.status === 'buzz_fun_question') {
      if (lobby.buzzPause) return;   // paused: the card is hidden, so no answers
      if (lobby.answers.has(socket.id)) return;
      const player = lobby.players.get(socket.id);
      if (!player) return;
      const elapsed = Date.now() - lobby.buzzTimerStart;
      lobby.answers.set(socket.id, answer);
      lobby.buzzAnswerTimes.set(socket.id, elapsed);
      const q = lobby.questionQueue[lobby.questionIdx];
      if (isAnswerCorrect(answer, q) && !lobby.buzzFirstCorrect) lobby.buzzFirstCorrect = socket.id;
      const answeredCount = lobby.answers.size;
      // A player whose connection dropped cannot answer; waiting on them
      // would hold every card to the full clock.
      const totalPlayers  = buzzConnectedCount(lobby);
      io.to(lobby.id).emit('answer_count', { answered: answeredCount, total: totalPlayers });
      if (answeredCount >= totalPlayers) { clearTimer(lobby); setTimeout(() => processBuzzFunAnswers(lobby), 600); }
      return;
    }

    // ── Speed Race ─────────────────────────────────────────────────────────
    if (lobby.status === 'speed_race') {
      advanceSpeedPlayer(lobby, socket.id, answer);
      return;
    }

    // ── Medathon ───────────────────────────────────────────────────────────
    if (lobby.status === 'medathon') {
      advanceMedathonPlayer(lobby, socket.id, answer);
      return;
    }

    // ── Trivia Pursuit ─────────────────────────────────────────────────────
    if (lobby.status === 'trivia_question') {
      if (socket.id !== lobby.triviaCurrentPlayerId || lobby.answers.has(socket.id)) return;
      lobby.answers.set(socket.id, answer);
      clearTimer(lobby);
      setTimeout(() => processTriviaAnswer(lobby, answer), 300);
      return;
    }

    // ── PvP Duel ───────────────────────────────────────────────────────────
    if (lobby.status === 'pvp_duel_question') {
      const player = lobby.players.get(socket.id);
      if (!player || lobby.answers.has(socket.id)) return;
      lobby.answers.set(socket.id, answer);
      // Arrival timestamp decides who struck when both answer correctly
      lobby.duelAnswerTimes.set(socket.id, Date.now());
      io.to(lobby.id).emit('answer_count', { answered: lobby.answers.size, total: lobby.players.size });
      if (lobby.answers.size >= lobby.players.size) {
        clearTimer(lobby);
        setTimeout(() => processPvpDuelAnswers(lobby), 600);
      }
      return;
    }

    // ── Battle Royale ──────────────────────────────────────────────────────
    if (lobby.status !== 'question') return;
    const player = lobby.players.get(socket.id);
    if (!player?.alive || lobby.answers.has(socket.id)) return;

    lobby.answers.set(socket.id, answer);

    // Sudden death: wrong answer triggers immediate processing
    if (lobby.suddenDeath) {
      const q = lobby.questionQueue[lobby.questionIdx];
      if (answer !== q.correct) {
        clearTimer(lobby);
        setTimeout(() => processAnswers(lobby), 200);
        return;
      }
    }

    const alive = alivePlayers(lobby);
    const answeredCount = [...lobby.answers.keys()]
      .filter(id => lobby.players.get(id)?.alive).length;

    io.to(lobby.id).emit('answer_count', { answered: answeredCount, total: alive.length });

    if (answeredCount >= alive.length) {
      clearTimer(lobby);
      setTimeout(() => processAnswers(lobby), 600);
    }
  });

  socket.on('trivia_roll', () => {
    const lobby = lobbies.get(socket.lobbyId);
    if (!lobby) return;
    if (socket.id !== lobby.triviaCurrentPlayerId) return;
    handleTriviaRoll(lobby);
  });

  socket.on('add_bot', ({ difficulty }) => {
    const lobby = lobbies.get(socket.lobbyId);
    if (!lobby || lobby.hostId !== socket.id || lobby.status !== 'waiting') return;
    // A duel is two people, so it takes exactly one bot — and now that the
    // duel has a bot answering path (scheduleDuelBotAnswers), that one is a
    // real opponent rather than a dead seat. Capped here as well as at the
    // two join routes, because this is the third way into a lobby.
    const isDuel = lobby.gameMode === 'pvp_duel';
    if (isDuel && lobby.players.size >= PVP_DUEL_MAX_PLAYERS) return;
    const bots = [...lobby.players.values()].filter(p => p.isBot);
    if (!isDuel && bots.length >= 3) return;
    if (!BOT_ACCURACY[difficulty]) return;

    const usedNames = new Set([...lobby.players.values()].map(p => p.username));
    const available = BOT_NAMES.filter(n => !usedNames.has(`${n} 🤖`));
    if (available.length === 0) return;

    const name  = available[Math.floor(Math.random() * available.length)];
    const botId = `bot-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    lobby.players.set(botId, {
      id: botId, username: `${name} 🤖`, clanTag: null,
      lives: gameSettings.startingLives, score: 0, alive: true,
      isBot: true, difficulty,
    });
    io.to(lobby.id).emit('lobby_update', lobbyPayload(lobby));
    // The second seat is the second seat, whoever took it: a duel starts on
    // its own at two, and it did so only from the join routes before.
    maybeAutoStartDuel(lobby);
  });

  socket.on('remove_bot', ({ botId }) => {
    const lobby = lobbies.get(socket.lobbyId);
    if (!lobby || lobby.hostId !== socket.id || lobby.status !== 'waiting') return;
    const bot = lobby.players.get(botId);
    if (!bot?.isBot) return;
    lobby.players.delete(botId);
    io.to(lobby.id).emit('lobby_update', lobbyPayload(lobby));
  });

  socket.on('reset_game', () => {
    const lobby = lobbies.get(socket.lobbyId);
    if (!lobby) return;
    resetLobbyToWaiting(lobby);
  });

  // ── A rematch is asked for, not taken ───────────────────────────────────
  //
  // "Duel again" used to reset the room on the spot, which put the other
  // player back in a lobby they had not agreed to be in — and, before the
  // auto-start went, straight into another ranked duel. It is an invitation
  // now: the rival gets a prompt, and only their yes rebuilds the lobby.
  //
  // Both of them land in the duel lobby afterwards, not in a started match,
  // so the settings can be changed before the second duel.
  socket.on('duel_rematch_request', (_p, ack) => {
    const lobby = lobbies.get(socket.lobbyId);
    const me    = lobby?.players.get(socket.id);
    if (!lobby || !me) return ack?.({ ok: false, error: 'That lobby is gone.' });
    if (lobby.gameMode !== 'pvp_duel') return ack?.({ ok: false, error: 'Not a duel.' });
    // Only from the results screen. Without this a client could send it in
    // the middle of a duel, and an accepted "rematch" would wipe the match
    // being played.
    if (lobby.status !== 'game_over') return ack?.({ ok: false, error: 'That duel is not over.' });
    // Nobody to ask: the rival has already left. Say so rather than leaving
    // the asker watching a prompt that will never be answered.
    const others = [...lobby.players.values()].filter(p => p.id !== socket.id && !p.isBot);
    if (others.length === 0) return ack?.({ ok: false, error: 'Your rival has left.' });
    lobby.rematchFrom = socket.id;
    socket.to(lobby.id).emit('duel_rematch_offer', { from: me.username });
    ack?.({ ok: true });
  });

  socket.on('duel_rematch_response', ({ accept } = {}) => {
    const lobby = lobbies.get(socket.lobbyId);
    if (!lobby || !lobby.players.has(socket.id)) return;
    // Only an outstanding offer can be answered, and not by the one who made
    // it — otherwise a client could reset the room from the results screen.
    if (!lobby.rematchFrom || lobby.rematchFrom === socket.id) return;
    if (lobby.status !== 'game_over') return;
    const asker = lobby.rematchFrom;
    lobby.rematchFrom = null;
    if (!accept) {
      io.to(asker).emit('duel_rematch_declined');
      return;
    }
    resetLobbyToWaiting(lobby);
    io.to(lobby.id).emit('duel_rematch_accepted', { lobbyId: lobby.id });
  });

  // Everything a finished match leaves behind, cleared. Shared by the plain
  // reset and by an accepted rematch so the two cannot drift apart.
  function resetLobbyToWaiting(lobby) {
    clearTimer(lobby);
    if (lobby.raceTimer) { clearTimeout(lobby.raceTimer); lobby.raceTimer = null; }

    lobby.status        = 'waiting';
    lobby.answers.clear();
    lobby.correctCounts = new Map();
    lobby.questionQueue = [];
    lobby.questionIdx   = -1;
    lobby.round         = 0;

    // Reset mode-specific state
    lobby.raceCorrects         = null;
    lobby.raceFinishedOrder    = [];
    lobby.triviaPlayerOrder    = [];
    lobby.triviaTurnIdx        = 0;
    lobby.triviaWedges         = null;
    lobby.triviaCurrentPlayerId   = null;
    lobby.triviaCurrentCategory   = null;
    lobby.triviaCurrentQuestion   = null;

    // Duel state. startPvpDuel rebuilds the HP and damage maps, but NOT the
    // forfeit — so a rematch after someone gave up was decided by the
    // previous match's forfeit before a question had been asked. The
    // answered counts go too, or the next activity row would inherit them.
    lobby.duelForfeitedBy = null;
    lobby.duelPlacements  = null;
    lobby.duelTotalRounds = null;
    lobby.duelUsedSource  = null;
    // The pool a finished match was played from, and the guard that stops a
    // second Start while one is being fetched. Both belong to that match.
    lobby.matchPool       = null;
    lobby.starting        = false;
    lobby.answeredCounts  = new Map();
    lobby.answeredKinds   = new Map();
    clearDuelAdvance(lobby);
    medjinx.reset(lobby);
    scanMaster.reset(lobby);
    clueLadder.reset(lobby);
    systemSprint.reset(lobby);

    for (const p of lobby.players.values()) {
      p.lives = gameSettings.startingLives; p.score = 0; p.alive = true;
    }

    io.to(lobby.id).emit('game_reset', { lobbyId: lobby.id });
    io.to(lobby.id).emit('lobby_update', lobbyPayload(lobby));
  }

  socket.on('disconnect', async () => {
    console.log('[-] disconnected:', socket.id);

    // Reserve the seat before awaiting presence writes. A replacement socket
    // may already be rejoining while the database is still responding.
    const heldSprint = systemSprint.disconnect(socket);
    // Update user online status
    const userId = socket.userId;
    if (userId) {
      onlineUsers.delete(userId);

      if (supabase) {
        try {
          await supabase
            .from('users')
            .update({ is_online: false, last_seen: new Date().toISOString() })
            .eq('id', userId);
        } catch(e) {
          console.error('[disconnect] update error:', e.message);
        }
      }

      socket.broadcast.emit('user_status_change', { userId, online: false });
    }

    if (heldSprint) return;

    // Buzz Fun holds the seat for a minute: a dropped connection (a phone
    // that locked, a Wi-Fi blip) comes back as a NEW socket, and dropping
    // the player at once left their screen frozen on a match they were no
    // longer in — the next card never came and pause/forfeit went nowhere.
    // buzz_rejoin hands the seat to the new socket.
    const lobby = lobbies.get(socket.lobbyId);
    const seat  = lobby?.players.get(socket.id);
    if (lobby && seat && !seat.isBot && seat.rejoinKey && lobby.gameMode === 'buzz_fun'
        && String(lobby.status || '').startsWith('buzz_fun_')) {
      seat.disconnectedAt = Date.now();
      const oldId = socket.id;
      seat.dropTimer = setTimeout(() => {
        const l = lobbies.get(lobby.id);
        const p = l?.players.get(oldId);
        if (!l || !p || !p.disconnectedAt) return;
        removeFromLobby({ id: oldId, lobbyId: l.id });
        // Nobody left who is actually here: stop the match rather than let
        // bots play it out to an empty room.
        if (lobbies.has(l.id) && ![...l.players.values()].some(x => !x.isBot && !x.disconnectedAt)) {
          clearTimer(l);
          clearDuelAdvance(l);
          lobbies.delete(l.id);
        }
      }, BUZZ_REJOIN_GRACE_MS);
      // Everyone still here may already have answered this card.
      if (lobby.status === 'buzz_fun_question' && !lobby.buzzPause
          && lobby.answers.size >= buzzConnectedCount(lobby) && lobby.answers.size > 0) {
        clearTimer(lobby);
        setTimeout(() => processBuzzFunAnswers(lobby), 600);
      }
      return;
    }

    removeFromLobby(socket);
  });

  /**
   * Take back a Buzz Fun seat after a reconnect. The key came privately with
   * game_start (buzz_rejoin_key); the seat moves from the old socket id to
   * this one, and whatever is on screen right now is sent again.
   */
  // A player's own list of the cards they have had today (see buzzLobbySeen).
  socket.on('buzz_seen_today', ({ day, ids, prevIds, wrong } = {}) => {
    const lobby = lobbies.get(socket.lobbyId);
    const player = lobby && lobby.players.get(socket.id);
    if (!player || lobby.gameMode !== 'buzz_fun' || !Array.isArray(ids)) return;
    player.buzzSeenDay = buzzDayOf(day);
    if (!(player.buzzSeen instanceof Set)) player.buzzSeen = new Set();
    for (const id of ids.slice(-BUZZ_SEEN_MAX)) {
      if (typeof id === 'string' && id.length <= 80) addBuzzSeen(player.buzzSeen, id);
    }
    const mine = buzzUserSeen(socket.userId, player.buzzSeenDay);
    if (mine) for (const id of player.buzzSeen) addBuzzSeen(mine, id);
    // Yesterday's list (older clients send none).
    if (!(player.buzzSeenPrev instanceof Set)) player.buzzSeenPrev = new Set();
    if (Array.isArray(prevIds)) {
      for (const id of prevIds.slice(-BUZZ_SEEN_MAX)) {
        if (typeof id === 'string' && id.length <= 80) addBuzzSeen(player.buzzSeenPrev, id);
      }
    }
    const minePrev = buzzUserSeenYesterday(socket.userId, player.buzzSeenDay);
    if (minePrev) for (const id of player.buzzSeenPrev) addBuzzSeen(minePrev, id);
    // The cards this browser missed recently: [[id, missedAt ms], ...].
    if (Array.isArray(wrong)) {
      if (!(player.buzzWrong instanceof Map)) player.buzzWrong = new Map();
      const now = Date.now();
      for (const row of wrong.slice(-BUZZ_WRONG_MAX)) {
        if (!Array.isArray(row)) continue;
        const [id, at] = row;
        const t = Number(at);
        if (typeof id !== 'string' || id.length > 80 || !Number.isFinite(t)) continue;
        if (!player.buzzWrong.has(id)) player.buzzWrong.set(id, Math.min(t, now));
      }
      buzzWrongPrune(player.buzzWrong);
    }
  });

  socket.on('buzz_rejoin', ({ lobbyId, key } = {}, ack) => {
    const reply = typeof ack === 'function' ? ack : () => {};
    const lobby = lobbies.get(lobbyId);
    if (!lobby || lobby.gameMode !== 'buzz_fun' || !String(lobby.status || '').startsWith('buzz_fun_')
        || typeof key !== 'string' || !key) return reply({ ok: false });
    const entry = [...lobby.players.entries()].find(([, p]) => p.rejoinKey === key);
    if (!entry) return reply({ ok: false });
    const [oldId, player] = entry;
    if (oldId !== socket.id) {
      if (socket.lobbyId && socket.lobbyId !== lobby.id) removeFromLobby(socket);
      rebindBuzzPlayer(lobby, oldId, socket.id);
      // The old socket may not have noticed it is dead yet; make sure it can
      // no longer act for this seat, or take it with it when it goes.
      const old = io.sockets.sockets.get(oldId);
      if (old) { old.leave(lobby.id); old.lobbyId = null; }
    }
    clearTimeout(player.dropTimer);
    player.dropTimer = null;
    player.disconnectedAt = null;
    socket.lobbyId = lobby.id;
    socket.join(lobby.id);
    reply({ ok: true });
    sendBuzzState(lobby, socket);
  });

  socket.on('leave_lobby', () => {
    const id = socket.lobbyId;
    // Out of the room first, so the leaver is not told they left.
    if (id) socket.leave(id);
    removeFromLobby(socket);
    socket.lobbyId = null;
  });

  function removeFromLobby(socket) {
    const lobby = lobbies.get(socket.lobbyId);
    if (!lobby) return;

    const player = lobby.players.get(socket.id);
    if (!player) return;

    lobby.players.delete(socket.id);
    lobby.answers.delete(socket.id);

    if (lobby.players.size === 0) {
      if (lobby.ss) systemSprint.reset(lobby);
      clearTimer(lobby);
      lobbies.delete(lobby.id);
      console.log(`Lobby ${lobby.id} closed (empty)`);
      return;
    }

    if (lobby.hostId === socket.id) {
      lobby.hostId = [...lobby.players.keys()][0];
      console.log(`Lobby ${lobby.id} host → ${lobby.players.get(lobby.hostId).username}`);
    }

    if (lobby.status === 'waiting') {
      io.to(lobby.id).emit('lobby_update', lobbyPayload(lobby)); return;
    }

    io.to(lobby.id).emit('player_left', { username: player.username });
    io.to(lobby.id).emit('lobby_update', lobbyPayload(lobby));

    if (lobby.status === 'question') {
      const alive = alivePlayers(lobby);
      if (alive.length <= 1) {
        clearTimer(lobby);
        endGame(lobby, 'player_left');
      } else {
        const answeredCount = [...lobby.answers.keys()]
          .filter(id => lobby.players.get(id)?.alive).length;
        if (answeredCount >= alive.length) {
          clearTimer(lobby);
          setTimeout(() => processAnswers(lobby), 600);
        }
      }
    } else if (lobby.status === 'speed_race') {
      const state = lobby.speedPlayers?.get(socket.id);
      if (state) {
        clearTimeout(state.timer);
        clearTimeout(state.botTimer);
        lobby.speedPlayers.delete(socket.id);
      }
      if (lobby.players.size <= 1) endSpeedRace(lobby, 'forfeit');
    } else if (lobby.status === 'medathon') {
      const state = lobby.medathonPlayers?.get(socket.id);
      if (state) {
        clearTimeout(state.timer);
        clearTimeout(state.botTimer);
        lobby.medathonPlayers.delete(socket.id);
      }
      if (lobby.players.size <= 1) endMedathon(lobby, 'forfeit');
      else emitMedathonProgress(lobby);
    } else if (lobby.status === 'medjinx') {
      // Whoever leaves mid-match keeps what they played: their minutes and
      // rounds go on Daily Activity and Study Time. Without this a match left
      // early — or a solo run against bots, which simply closes when its one
      // human goes — was never recorded at all.
      if (socket.userId && !player.isBot && lobby.sessionStartedAt) {
        const rounds = lobby.mjx?.history?.length || 0;
        const elapsed = Math.round((Date.now() - lobby.sessionStartedAt) / 1000);
        const seconds = Math.min(elapsed, Math.max(1, rounds) * MEDJINX_MAX_SECONDS_PER_ROUND);
        if (seconds >= 15) {
          logStudySessionCounted({
            userId: socket.userId, gameMode: 'medjinx', subject: lobby.subject || null,
            seconds, questions: rounds, kinds: lobby.answeredKinds?.get(socket.id), outcomeType: 'win_loss', isWin: false,
            studyDate: resolveLocalDate(socketLocalDate(socket)),
          });
        }
      }
      medjinx.onLeave(lobby, socket.id);
    } else if (lobby.status === 'scan_master') {
      scanMaster.onLeave(lobby, socket.id);
    } else if (lobby.status === 'clue_ladder') {
      clueLadder.onLeave(lobby, socket.id);
    } else if (lobby.status === 'system_sprint') {
      systemSprint.onLeave(lobby, socket.id);
    } else if (lobby.status === 'trivia_question') {
      if (lobby.players.size <= 1) {
        endTriviaPursuit(lobby, [...lobby.players.keys()][0]);
      } else if (socket.id === lobby.triviaCurrentPlayerId) {
        clearTimer(lobby);
        lobby.triviaTurnIdx++;
        setTimeout(() => nextTriviaTurn(lobby), 1000);
      }
    } else if (lobby.status === 'pvp_duel_question' || lobby.status === 'pvp_duel_reviewing') {
      // 1v1: a mid-duel disconnect forfeits — the remaining player wins
      clearTimer(lobby);
      endPvpDuel(lobby, 'forfeit');
    }
  }
});

// ── REST API ───────────────────────────────────────────────────────────────────

/**
 * The shape of the MedJinx bank — systems, how many topics each has, the
 * tiers and the special rounds — for the lobby's settings. Never the answers:
 * those leave the server one topic at a time, after its round has closed.
 */
// Picture Ladder: how many cases have an FA Images figure, and which neuro
// figures match no case yet (so an admin knows what to add).
app.get('/api/clue-ladder/picture', rateLimit(60, 60000), async (req, res) => {
  try { res.json(await clueLadder.pictureCatalog()); }
  catch (err) { res.status(500).json({ error: err.message, ready: 0 }); }
});
// Clue Ladder's systems, case counts and the lobby choices.
app.get('/api/clue-ladder/catalog', rateLimit(60, 60000), (req, res) => {
  res.json(clueLadder.catalog());
});

// System Sprint's systems, with question counts per exam focus.
app.get('/api/system-sprint/catalog', rateLimit(60, 60000), (req, res) => {
  res.json(systemSprint.catalog());
});

/**
 * The System Sprint home page's live strip: players connected, sprint rooms
 * open to join (with their settings, so the page can show them) and how many
 * sprints are running right now.
 */
app.get('/api/system-sprint/home', rateLimit(120, 60000), (req, res) => {
  const mine = [...lobbies.values()].filter(l => l.gameMode === 'system_sprint');
  const rooms = mine
    .filter(l => l.status === 'waiting' && l.openToQuickJoin !== false && l.players.size >= 1
      && l.players.size < systemSprint.MAX_PLAYERS)
    .slice(0, 8)
    .map(l => {
      const o = systemSprint.sanitizeOptions(l.ssOptions);
      return { players: l.players.size, host: l.players.get(l.hostId)?.username || null, system: o.system, exam: o.exam, count: o.count, images: o.images, hy: o.hy };
    });
  res.json({
    online: io.engine.clientsCount,
    rooms,
    racing: mine.filter(l => l.status === 'system_sprint').length,
  });
});

app.get('/api/medjinx/catalog', rateLimit(60, 60000), (req, res) => {
  res.json(medjinx.catalog());
});

/**
 * What the MedJinx home page shows beside its buttons: how many players are
 * connected right now, how many MedJinx rooms are open to join, and the best
 * match scores since the server last started. All real, all cheap.
 */
app.get('/api/medjinx/home', rateLimit(120, 60000), (req, res) => {
  const rooms = [...lobbies.values()].filter(l =>
    l.gameMode === 'medjinx' && l.status === 'waiting' && l.openToQuickJoin !== false).length;
  res.json({ online: io.engine.clientsCount, rooms, top: medjinx.topScores() });
});

/**
 * Answers players typed that are in neither list for their topic. Each one
 * is either a correct association the bank is missing or a wrong one worth
 * recording as a trap; a person decides which. Held in memory since the last
 * restart (and written to medjinx_unmatched when that table exists).
 */
app.get('/admin/medjinx/review', adminAuth, (req, res) => {
  res.json({ items: medjinx.reviewQueue().slice(0, 500) });
});

// ── Scan Master ──────────────────────────────────────────────────────────────

/** Systems with how many pictures each has — for the setup screens. */
app.get('/api/scan-master/catalog', rateLimit(60, 60000), async (req, res) => {
  try { res.json(await scanMaster.catalog()); }
  catch (err) { res.status(500).json({ error: err.message }); }
});

/**
 * A solo run: the pictures with their options AND the correct index, since a
 * solo game is marked in the browser. Only playable rows, shuffled.
 */
app.get('/api/scan-master/solo', rateLimit(30, 60000), async (req, res) => {
  try {
    const opts = scanMaster.sanitizeOptions({
      systems: String(req.query.systems || '').split(',').filter(Boolean),
      count: req.query.count,
    });
    const run = await scanMaster.buildRun(opts);
    res.json({
      seconds: scanMaster.seconds(),
      questions: run.map(q => ({
        id: q.id,
        system: scanMaster.SYSTEMS.find(s => s.id === q.system) || { id: q.system, name: q.system, icon: '🩺' },
        modality: q.modality, prompt: q.prompt || 'What does this image show?',
        image: q.image_url, options: q.options, correct: q.correct,
        answer: q.answer, explanation: q.explanation,
      })),
    });
  } catch (err) {
    res.status(500).json({ error: err.message, questions: [] });
  }
});

const SCAN_TABLE_HELP = 'The scan_master_images table does not exist yet — run scan-master-migration.sql in the Supabase SQL editor.';
const scanTableMissing = (error) => /scan_master_images/.test(error?.message || '') && /(does not exist|not find|schema cache)/i.test(error?.message || '');

function scanRowFromBody(b) {
  const distractors = (Array.isArray(b?.distractors) ? b.distractors : [])
    .map(d => String(d || '').trim().slice(0, 160)).filter(Boolean).slice(0, 6);
  return {
    system: String(b?.system || ''),
    modality: b?.modality ? String(b.modality).slice(0, 40) : null,
    image_url: String(b?.image_url || '').trim(),
    prompt: b?.prompt ? String(b.prompt).trim().slice(0, 240) : null,
    answer: String(b?.answer || '').trim().slice(0, 160),
    distractors,
    explanation: b?.explanation ? String(b.explanation).trim().slice(0, 4000) : null,
    active: b?.active !== false,
  };
}

app.get('/admin/scan-master/images', adminAuth, async (req, res) => {
  if (!supabase) return res.json({ images: [], systems: scanMaster.SYSTEMS, modalities: scanMaster.MODALITIES });
  const rows = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await supabase.from('scan_master_images').select('*')
      .order('created_at', { ascending: false }).range(from, from + 999);
    if (error) {
      return res.json({ images: [], systems: scanMaster.SYSTEMS, modalities: scanMaster.MODALITIES,
        missingTable: scanTableMissing(error), error: scanTableMissing(error) ? SCAN_TABLE_HELP : error.message });
    }
    rows.push(...(data || []));
    if (!data || data.length < 1000) break;
  }
  res.json({ images: rows, systems: scanMaster.SYSTEMS, modalities: scanMaster.MODALITIES });
});

app.post('/admin/scan-master/images', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const row = scanRowFromBody(req.body);
  if (!scanMaster.SYSTEMS.some(s => s.id === row.system)) return res.status(400).json({ error: 'Pick a system.' });
  if (!row.image_url) return res.status(400).json({ error: 'Upload an image first.' });
  if (!row.answer) return res.status(400).json({ error: 'The correct answer is required.' });
  const { data, error } = await supabase.from('scan_master_images').insert(row).select().single();
  if (error) return res.status(500).json({ error: scanTableMissing(error) ? SCAN_TABLE_HELP : error.message });
  res.json({ ok: true, image: data });
});

app.put('/admin/scan-master/images/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const row = scanRowFromBody(req.body);
  if (!scanMaster.SYSTEMS.some(s => s.id === row.system)) return res.status(400).json({ error: 'Pick a system.' });
  if (!row.image_url || !row.answer) return res.status(400).json({ error: 'An image and the correct answer are required.' });
  const { data, error } = await supabase.from('scan_master_images').update(row).eq('id', req.params.id).select().single();
  if (error) return res.status(500).json({ error: scanTableMissing(error) ? SCAN_TABLE_HELP : error.message });
  res.json({ ok: true, image: data });
});

app.delete('/admin/scan-master/images/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const { error } = await supabase.from('scan_master_images').delete().eq('id', req.params.id);
  if (error) return res.status(500).json({ error: error.message });
  res.json({ ok: true });
});

// ── First Aid Images ─────────────────────────────────────────────────────────
// Solo figure quiz under First Aid Journey; its own bank (fa_images) and
// routes, in server/faimages.js.
require('./faimages')({ getSupabase: () => supabase, shuffle: (arr) => shuffle(arr) })
  .mount(app, { rateLimit, adminAuth });
// FA HY Qs — high-yield vignettes per First Aid chapter (bank is code: server/fahyq).
require('./fahyq').mount(app, { rateLimit });
// FA Clinical Algorithms — Step 2 CK qbank from the First Aid Clinical Algorithms chapters (bank is code: server/faalgo).
require('./faalgo').mount(app, { rateLimit });
// FA Clinical Journeys — First Aid Journey's Step 2 CK Qbank: four-layer journeys
// (bank is code: server/fajourney; per-layer progress in fa_journey_progress).
require('./fajourney').mount(app, { rateLimit, requireAuth, getSupabase: () => supabase, isMissingTable });
// Inner Circle — the Step 2 CK Story Mode campaign; its Qbank banks are code (server/innercircle).
require('./innercircle').mount(app, { rateLimit });
// HY Blitz — two-player rapid-fire HY questions (server/hyblitz); lobbies over the socket.
// Friends: direct messages + the opt-in live "questions today" counter (server/social).
const social = require('./social')({ app, supabase, requireAuth, rateLimit, io });
// My knowledge gaps, for "Talk to ChatGPT about my gaps" (/my-gaps).
require('./gaps')({ app, getSupabase: () => supabase, requireAuth, rateLimit, exportBank });
require('./questionNotes')({ app, getSupabase: () => supabase, optionalAuth, moderatorFrom, rateLimit });
// Matches counted on the server go on the live counter when they are logged.
const logStudySessionCounted = (o) => {
  if (o?.userId && o.questions > 0) social.addAnswered(o.userId, o.questions, { date: o.studyDate || null, kinds: o.kinds });
  return logStudySession(o);
};
require("./hyblitz").attach(io, { app, supabase, requireAuth, adminAuth, rateLimit, isEnabled: () => modeEnabled('hy_blitz'), logStudySession: logStudySessionCounted, imagesFor: (ids) => stemImagesByIds(ids) });
// FA Trivia — quick-fire First Aid trivia per chapter (bank is code: server/fatrivia).
require('./fatrivia').mount(app, { rateLimit });

// Week Planner — weekly study goals measured against activity_sessions (server/studyplan).
require('./studyplan').mount(app, { supabase, requireAuth, rateLimit, isMissingTable });
// Personal Challenges — multi-day goals the player sets themselves (server/challenges).
// Database banks a challenge can cover: FA Images (per chapter) and Amboss 200
// Concepts. Ratings are keyed by fa_images.id and questions.question_id.
async function challengeDbTargets() {
  if (!supabase) return [];
  const out = [];
  const pages = async (read) => {
    const all = [];
    for (let from = 0; from < 50000; from += 1000) {
      const { data, error } = await read().range(from, from + 999);
      if (error) throw error;
      all.push(...(data || []));
      if (!data || data.length < 1000) break;
    }
    return all;
  };
  try {
    const imgs = await pages(() => supabase.from('fa_images').select('id, system').eq('active', true).order('id'));
    if (imgs.length) {
      out.push({ key: 'fa_images', label: 'FA Images — every chapter', icon: '🖼️', mode: 'fa_images', group: 'First Aid', ids: imgs.map(r => r.id) });
      const CH = { biochem: ['Biochemistry', '🧬'], immuno: ['Immunology', '🛡️'], micro: ['Microbiology', '🦠'], path: ['Pathology', '🔬'], pharm: ['Pharmacology', '💊'], cardio: ['Cardiovascular', '❤️'], endo: ['Endocrine', '🦋'], gi: ['Gastrointestinal', '🫃'], heme_onc: ['Hematology & Oncology', '🩸'], msk: ['Musculoskeletal & Skin', '🦴'], neuro: ['Neurology', '🧠'], psych: ['Psychiatry', '🗣️'], renal: ['Renal', '💧'], repro: ['Reproductive', '👶'], resp: ['Respiratory', '🫁'] };
      const by = new Map();
      for (const r of imgs) { if (!/^[a-z0-9_]{1,40}$/.test(r.system || '')) continue; if (!by.has(r.system)) by.set(r.system, []); by.get(r.system).push(r.id); }
      for (const [sys, ids] of by) {
        const [name, icon] = CH[sys] || [sys, '🖼️'];
        out.push({ key: `fa_images:${sys}`, label: `FA Images — ${name}`, icon, mode: 'fa_images', group: 'First Aid', ids });
      }
    }
  } catch (err) { if (!isMissingTable(err, 'fa_images')) console.warn('[challenges] fa_images read failed —', err.message); }
  try {
    const rows = await pages(() => {
      let q = supabase.from('questions').select('question_id').contains('game_modes', AMBOSS200_TAG).order('question_id');
      if (hasRetirement) q = q.is('retired_at', null);
      return q;
    });
    const ids = rows.map(r => r.question_id).filter(Boolean);
    if (ids.length) out.push({ key: 'amboss_200', label: 'Amboss 200 Concepts — whole bank', icon: '🧭', mode: 'amboss_200', group: 'Question banks', ids });
  } catch (err) { console.warn('[challenges] amboss 200 read failed —', err.message); }
  return out;
}
require('./challenges').mount(app, { supabase, requireAuth, rateLimit, isMissingTable, loadDbTargets: challengeDbTargets });
// HY Arrows — Mehlman Rapid Fire's arrow tables (bank is code: server/hyarrows).
require('./hyarrows').mount(app, { rateLimit });

/**
 * The whole bank for the admin MedJinx tab: every topic with its accepted
 * answers (and synonyms), traps, vignette and teaching points, plus the
 * problems check.js would report. Read-only — the bank is code.
 */
app.get('/admin/medjinx/bank', adminAuth, (req, res) => {
  const bank = require('./medjinx/bank');
  const E = require('./medjinx/engine');
  const problems = [];
  for (const t of bank.TOPICS) {
    for (const v of ['open', 'clinical']) problems.push(...E.compileTopic(t, v).problems.map(p => `${v}: ${p}`));
  }
  const rooms = [...lobbies.values()]
    .filter(l => l.gameMode === 'medjinx')
    .map(l => ({
      id: l.id,
      status: l.status,
      players: [...l.players.values()].map(p => ({ username: p.username, isBot: Boolean(p.isBot), score: p.score || 0 })),
      round: l.mjx ? l.mjx.idx + 1 : null,
      total: l.mjx ? l.mjx.queue.length : null,
      phase: l.mjx ? l.mjx.phase : null,
      topic: l.mjx ? l.mjx.queue[l.mjx.idx]?.topic?.title : null,
    }));
  res.json({
    topics: bank.TOPICS,
    catalog: medjinx.catalog(),
    tierPoints: E.TIER_POINTS,
    categories: E.CATEGORIES,
    problems: [...new Set(problems)],
    rooms,
    topScores: medjinx.topScores(),
  });
});

/** Try a typed answer against one topic exactly as the game would mark it. */
app.post('/admin/medjinx/test', adminAuth, (req, res) => {
  const bank = require('./medjinx/bank');
  const E = require('./medjinx/engine');
  const topic = bank.byId.get(String(req.body?.topicId || ''));
  if (!topic) return res.status(404).json({ error: 'No such topic.' });
  const variant = req.body?.variant === 'clinical' ? 'clinical' : 'open';
  const text = String(req.body?.text ?? '').slice(0, 80);
  const result = E.matchAnswer(E.compileTopic(topic, variant), text);
  const keys = E.keysOf(text);
  res.json({ ...result, normalised: keys ? keys.plain : '' });
});

/**
 * A finished Medathon, for the review screen after the tab has been closed.
 * Public on purpose: a match review is shared between the people who raced it,
 * and the row holds no private data beyond the usernames already on the
 * leaderboard. 404 covers both "no such match" and "the table is not there
 * yet", which is the honest answer to the caller either way.
 */
/**
 * What the Medathon would build right now, system by system.
 *
 * Counted from the SAME in-memory bank and the SAME filters the run itself
 * uses, so the panel cannot drift from the game: `pool` is what a run can
 * draw on, `tagged` is the subset carrying the medathon tag, and `picks` is
 * how many the next run would actually take from that system. Anything less
 * than five means the stage is short — the run shortens a system rather than
 * padding it with another one's questions.
 */
app.get('/admin/medathon/systems', adminAuth, (req, res) => {
  const pool = questionBank.filter(q => {
    const tags = q.game_modes || [];
    return tags.length === 0 || tags.includes('medathon') || tags.includes('battle_royale');
  });
  const systems = MEDATHON_SYSTEMS.map(sys => {
    const mine = pool.filter(q => sys.subjects.includes(medathonSubjectKey(q.subject)));
    const tagged = mine.filter(q => (q.game_modes || []).includes('medathon')).length;
    // Which subject ids the questions actually sit under, so an admin can see
    // where a system's content lives rather than guessing from the aliases.
    const bySubject = {};
    for (const q of mine) {
      const k = medathonSubjectKey(q.subject) || '(none)';
      bySubject[k] = (bySubject[k] || 0) + 1;
    }
    return {
      id: sys.id,
      name: sys.name,
      short: sys.short,
      icon: sys.icon,
      subjects: sys.subjects,
      pool: mine.length,
      tagged,
      picks: Math.min(mine.length, MEDATHON_PER_SYSTEM),
      bySubject,
    };
  });
  res.json({
    perSystem: MEDATHON_PER_SYSTEM,
    systems,
    runLength: systems.reduce((n, x) => n + x.picks, 0),
    fullLength: MEDATHON_SYSTEMS.length * MEDATHON_PER_SYSTEM,
  });
});

/**
 * Finished matches, newest first, for the admin report list.
 *
 * Returns a summary per match rather than the whole thing: the questions and
 * every player's answers are fetched one match at a time by the detail route
 * below, which is what the panel opens when a row is clicked.
 */
app.get('/admin/medathon/matches', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Match history is unavailable.' });
  const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 30));
  try {
    const { data, error } = await supabase
      .from('medathon_matches')
      .select('match_id, total, played_at, players')
      .order('played_at', { ascending: false })
      .limit(limit);
    if (error) {
      console.error('[medathon_matches] list failed —', error.message);
      return res.status(404).json({ error: 'No match history yet — create the medathon_matches table.' });
    }
    const matches = (data || []).map(row => {
      const players = row.players || [];
      const flags = players.reduce((n, p) => n + (p.events || []).filter(e =>
        e.type === 'screenshot_key' || e.type === 'screen_capture_api' || e.type === 'tab_hidden' || e.type === 'window_blur'
      ).length, 0);
      return {
        matchId: row.match_id,
        total: row.total,
        playedAt: row.played_at,
        playerCount: players.length,
        winner: players[0]?.username || null,
        topScore: players[0]?.score || 0,
        flags,
      };
    });
    res.json({ matches });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/medathon/match/:matchId', rateLimit(60, 60000), async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Match history is unavailable.' });
  try {
    const { data, error } = await supabase
      .from('medathon_matches')
      .select('match_id, total, played_at, questions, players')
      .eq('match_id', req.params.matchId)
      .maybeSingle();
    if (error) {
      console.error('[medathon_matches] read failed —', error.message);
      return res.status(404).json({ error: 'Match not found.' });
    }
    if (!data) return res.status(404).json({ error: 'Match not found.' });
    res.json({
      matchId: data.match_id,
      total: data.total,
      playedAt: data.played_at,
      questions: data.questions || [],
      players: data.players || [],
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Largest batch of seen-rows accepted in one POST, and the biggest unseen page
// a caller can ask for. Both bound the work a single request can cause.
const QUESTION_SEEN_MAX_BATCH = 100;
const UNSEEN_DEFAULT_LIMIT    = 20;
const UNSEEN_MAX_LIMIT        = 100;

// The game_modes tag that scopes the Medworld pool. Both readers below
// (/api/questions/unseen and question-bank-progress) MUST apply it — if only one
// did, the pacing maths would count a pool the session never serves. Mirrors the
// admin's MEDWORLD_MODE constant and its special folder id.
const MEDWORLD_MODE = 'medworld';

// JSONB CONTAINMENT TRAP: `game_modes` is jsonb, and supabase-js serializes a
// JS array argument as a POSTGRES array literal ({x}) — which errors against a
// jsonb column and silently matches nothing through an embed. The value has to
// be pre-serialized as JSON (["x"]) instead. Verified both ways against the live
// table: the array form errors, this form matches. Use this constant for every
// game_modes containment filter; never pass a bare array.
const MEDWORLD_MODE_JSON = JSON.stringify([MEDWORLD_MODE]);

// Question-bank modes: the "pick a subject, pace the bank down" family. Medworld
// Adventure was the first, Saudi MLE the second — the SAME endpoints pointed at
// a differently-tagged pool, which is why the tag is a request parameter rather
// than a constant. Mirrors client/src/questionBankModes.js.
//
// Whitelisted, never passed through: this string goes straight into a
// game_modes containment filter, so an arbitrary one from the query would let a
// caller scope these endpoints to any tag they liked.
const QUESTION_BANK_MODE_IDS = ['medworld', 'saudi_mle', 'ore_lds', 'mehlman_rapid_fire', 'mehlman_rapid_fire_step2', 'oet', 'clinical', 'amboss_200_concepts', 'medrx'];

// Mehlman Rapid Fire is split by exam. Step 1 questions carry the bank's own
// tag and Step 2 CK questions carry mehlman_rapid_fire_step2, so each step is
// its own pool on every endpoint above with no new filter. Settings (subject
// lists, owned subjects) are shared: the step tag is configured as its bank.
const BANK_CONFIG_MODE = { mehlman_rapid_fire_step2: 'mehlman_rapid_fire' };
const bankConfigMode = (m) => BANK_CONFIG_MODE[m] || m;
// A question sits in exactly one step of a split bank. When an import brings
// one step's tag, the question's other step tags are dropped, so re-importing
// a pack with a question retagged moves it instead of putting it in both.
const STEP_TAG_FAMILIES = [['mehlman_rapid_fire', 'mehlman_rapid_fire_step2']];
function mergeGameModes(existing, incoming) {
  const inc = incoming || [];
  const drop = new Set();
  for (const fam of STEP_TAG_FAMILIES) {
    const hit = fam.filter(t => inc.includes(t));
    if (hit.length) fam.forEach(t => { if (!hit.includes(t)) drop.add(t); });
  }
  return [...new Set([...(existing || []).filter(t => !drop.has(t)), ...inc])];
}

function modeTagFrom(req) {
  const m = currentModeId((req.query.mode || '').toString());
  return QUESTION_BANK_MODE_IDS.includes(m) ? m : MEDWORLD_MODE;
}

// Same jsonb containment rule as MEDWORLD_MODE_JSON above — pre-serialized JSON,
// never a bare array.
const modeJson = (tag) => JSON.stringify([tag]);

// The activity_sessions.game_mode each bank logs under. Medworld keeps its
// original value so every row already written keeps its Daily Activity label;
// a new bank gets its own, or it would show up as "Medworld".
// Mirrors activityMode in client/src/questionBankModes.js.
// The subject ids one bank shows, or null when that bank has no configuration
// and should fall back to the global active flag. An empty array is treated as
// "not configured" on purpose: a mode with nothing ticked would otherwise show
// an empty page with no way back through the player UI.
function bankSubjectAllowList(modeId) {
  const cfg = gameSettings.questionBankSubjects;
  const list = cfg && cfg[bankConfigMode(modeId)];
  return Array.isArray(list) && list.length ? new Set(list.map(String)) : null;
}

// Subjects this bank hides. Unlike the allow list, an EMPTY array here is
// meaningful — it says "hide nothing" — so it is returned as an empty Set
// rather than null, and only an absent entry falls through to the default.
function bankSubjectHidden(modeId) {
  const cfg = gameSettings.questionBankHiddenSubjects;
  const list = cfg && cfg[bankConfigMode(modeId)];
  return Array.isArray(list) ? new Set(list.map(String)) : new Set();
}

// One rule, used everywhere a bank's subject list is built: the include list
// wins where it is set, then the hidden list takes its subjects out.
// Subjects that belong to ONE bank. They are stored inactive, so no other
// mode's picker lists them, and they are shown in their own bank whatever its
// allow list says. Mirrors ownSubjects in client/src/questionBankModes.js.
const BANK_OWN_SUBJECTS = {
  hy_mixed_review: 'mehlman_rapid_fire',
  hy_obgyn: 'mehlman_rapid_fire',
  hy_genetics: 'mehlman_rapid_fire',
};

function bankShowsSubject(modeId, subject) {
  const owner = BANK_OWN_SUBJECTS[subject.id];
  if (owner) return owner === bankConfigMode(modeId) && !bankSubjectHidden(modeId).has(subject.id);
  const allow = bankSubjectAllowList(modeId);
  if (bankSubjectHidden(modeId).has(subject.id)) return false;
  return allow ? allow.has(subject.id) : !!subject.active;
}

const QUESTION_BANK_ACTIVITY_MODE = {
  medworld: 'question_bank_practice',
  saudi_mle:        'saudi_mle_practice',
  ore_lds:          'ore_lds_practice',
  mehlman_rapid_fire: 'mehlman_rapid_fire_practice',
  mehlman_rapid_fire_step2: 'mehlman_rapid_fire_practice',
  oet:              'oet_practice',
  // Clinical was missing here, so its sessions were logged as Medworld.
  clinical:         'clinical_practice',
  amboss_200_concepts: 'amboss_200_concepts_practice',
  medrx:            'medrx_practice',
};

// Questions whose explanation the student put aside to read later. A table of
// its own rather than a sixth rating: a rating is a judgement about what you
// know, this is a note about what you have not read yet, and the two answer
// different questions. Keeping them apart also means a question can be rated
// AND shelved, which is the common case — you rate to move on, precisely
// because you have not read the thing.
const SAVED_EXPL_TABLE = 'medworld_saved_explanations';

// Self-assessment buckets a Medworld question can be rated into after
// answering — same five categories (and exact value strings) HY Flashcards
// already uses for its own rating pile picker, kept identical for a familiar
// UX and because the client renders both from the same icon/label list.
// 'long_term_memory' is where a question goes once it is simply KNOWN — the
// end of the line rather than another shade of "nearly". The database has a
// CHECK constraint on this column, so adding it here alone is not enough: the
// constraint block at the end of server/schema.sql has to be run or every
// rating into it is rejected.
const MEDWORLD_RATINGS = ['knowledge_gap', 'careless_miss', 'lucky_guess', 'somewhat_know', 'fully_understood', 'long_term_memory'];

// ON CONFLICT needs a unique index on (user_id, question_id). A part-run
// migration can leave the table there but the index absent, and Postgres then
// rejects EVERY upsert with 42P10 — which, on a fire-and-forget write, means
// ratings vanish in complete silence while the piles all read 0.
function isMissingUniqueIndex(error) {
  if (!error) return false;
  const msg = `${error.message || ''} ${error.details || ''}`.toLowerCase();
  return error.code === '42P10' || msg.includes('on conflict');
}

// Turn a write error into something the client can actually say out loud.
// Every branch here is a cause that used to present identically: nothing saved,
// nothing reported, empty piles.
function describeRatingWriteError(error) {
  if (isMissingTable(error, 'medworld_question_ratings')) return 'missing_table';
  if (isMissingUniqueIndex(error))                      return 'missing_unique_index';
  if (isMissingColumn(error))                           return 'missing_column';
  if (error?.code === '23503')                          return 'unknown_question';
  if (error?.code === '23514')                          return 'bad_rating_value';
  return 'write_failed';
}

/**
 * POST /api/questions/seen
 *
 * The Solo / Training Grounds counterpart to the multiplayer tracking that
 * trackPlayerAnswer does server-side. Those modes grade ENTIRELY on the client —
 * /api/questions ships the full question objects and /api/training-complete
 * reports only an aggregate pct — so the server otherwise never learns which
 * individual questions a player met. This is the one channel that tells it.
 *
 * Body: { seen: [{ question_id: <questions.id UUID>, answered?: bool, correct?: bool }] }
 *
 * Ids are validated against the `questions` table before writing, so a client
 * cannot record a journey_questions / anking_cards id (those have their own
 * tracking) — and one bad id can't fail the whole batch, which is what an
 * unchecked upsert would do given the FK. Fails soft: always 200 with a count.
 */
app.post('/api/questions/seen', requireAuth, async (req, res) => {
  if (!supabase) return res.json({ recorded: 0 });

  const raw = Array.isArray(req.body?.seen) ? req.body.seen : [];
  if (raw.length === 0) return res.json({ recorded: 0 });

  // Dedupe within the batch: a repeated id would make one upsert statement hit
  // the same row twice, which Postgres rejects outright.
  const byId = new Map();
  for (const row of raw.slice(0, QUESTION_SEEN_MAX_BATCH)) {
    const id = typeof row?.question_id === 'string' ? row.question_id.trim() : '';
    if (!id) continue;
    if (row.answered || !byId.has(id)) byId.set(id, { answered: !!row.answered, correct: !!row.correct });
  }
  if (byId.size === 0) return res.json({ recorded: 0 });

  try {
    // Keep only ids that are really in the main bank (bounded by the batch cap).
    const { data: valid, error: vErr } = await supabase
      .from('questions')
      .select('id')
      .in('id', [...byId.keys()]);
    if (vErr) {
      console.error('[/api/questions/seen] id validation failed —', vErr.message);
      return res.json({ recorded: 0 });
    }

    const rows = (valid || []).map((q) => ({
      user_id:     req.userId,
      question_id: q.id,
      answered:    byId.get(q.id).answered,
      correct:     byId.get(q.id).correct,
      seen_at:     new Date().toISOString(),
    }));
    if (rows.length === 0) return res.json({ recorded: 0 });

    // A later timeout must never undo an answer (including on another device).
    let recorded = 0;
    for (const answered of [true, false]) {
      const batch = rows.filter(row => row.answered === answered);
      if (!batch.length) continue;
      const err = await logWrite(`${QUESTION_SEEN_TABLE}.upsert.batch`, supabase
        .from(QUESTION_SEEN_TABLE)
        .upsert(batch, { onConflict: 'user_id,question_id', ignoreDuplicates: !answered }));
      if (!err) recorded += batch.length;
    }
    res.json({ recorded });
  } catch (e) {
    console.error('[/api/questions/seen] threw —', e.message);
    res.json({ recorded: 0 });
  }
});

/**
 * GET /api/questions/unseen?subject=<id>&limit=<n>
 *
 * Up to `limit` main-bank questions in `subject` that this user has NO
 * answered user_question_seen row for. Fewer than `limit` (including zero) is a valid
 * answer — it means the subject is exhausted. It deliberately does NOT wrap
 * around to already-seen questions; what should happen once a user finishes a
 * subject is a product decision, not this endpoint's to invent.
 *
 * PostgREST has no NOT EXISTS, and a NOT IN over a user's whole history would be
 * unbounded, so this uses the same page-scan anti-join as ankingScanNewCards:
 * walk `questions` in a deterministic order and ask, per page, which of those ids
 * the user has already seen. With 708 questions today the whole bank is four
 * pages, so it settles immediately.
 *
 * Returns the same internal question shape as /api/questions (via fromDb) so a
 * future caller can hand these straight to SoloGame. Errors return 503.
 */
app.get('/api/questions/unseen', requireAuth, async (req, res) => {
  // Which bank this request is about — Medworld or Saudi MLE.
  const modeJsonTag = modeJson(modeTagFrom(req));
  if (!supabase) return res.status(503).json({ error: 'Question bank unavailable.' });

  const subject = (req.query.subject || '').toString().trim();
  const parsed  = parseInt(req.query.limit, 10);
  const limit   = Math.min(
    UNSEEN_MAX_LIMIT,
    Math.max(1, Number.isFinite(parsed) ? parsed : UNSEEN_DEFAULT_LIMIT),
  );

  try {
    const out  = [];
    const PAGE = 200;
    // MW Original: questions this player reported as faulty stay out of their
    // sets until an admin marks them fixed.
    const reported = modeTagFrom(req) === 'medworld'
      ? await openIssueIdsFor(req.userId, 'mw_original').catch(() => new Set())
      : new Set();
    for (let page = 0; out.length < limit; page++) {
      let q = supabase
        .from('questions')
        .select('*')
        // EXCLUSIVE to tagged content: a question must carry the Medworld tag AND
        // match the subject. Untagged questions are invisible here even when
        // their category matches, so the mode's pool is only what an admin has
        // deliberately put in it. JSONB containment, served by the existing
        // idx_questions_game_modes GIN index.
        .contains('game_modes', modeJsonTag)
        // Deterministic, so the sequence is stable across requests.
        .order('question_id', { ascending: true })
        .range(page * PAGE, page * PAGE + PAGE - 1);
      // A moderator-retired question is out of play everywhere. Skipped entirely
      // before the migration runs, when nothing can be retired anyway.
      if (hasRetirement) q = q.is('retired_at', null);
      if (subject) q = q.eq('category', subject);

      const { data, error } = await q;
      if (error) throw error;
      if (!data.length) break;

      const { data: seenRows, error: sErr } = await supabase
        .from(QUESTION_SEEN_TABLE)
        .select('question_id')
        .eq('answered', true)
        .eq('user_id', req.userId)
        .in('question_id', data.map((r) => r.id));
      if (sErr) throw sErr;

      const seen = new Set((seenRows || []).map((s) => s.question_id));
      for (const row of data) {
        if (seen.has(row.id)) continue;
        if (reported.has(row.question_id)) continue;   // reported as faulty, not fixed yet
        out.push(fromDb(row));
        if (out.length >= limit) break;
      }
      if (data.length < PAGE) break; // ran out of questions
    }
    res.json({ questions: out });
  } catch (err) {
    console.error('[/api/questions/unseen] failed —', err.message);
    res.status(503).json({ error: 'Question bank unavailable.' });
  }
});

/**
 * Amboss 200 Concepts — its own game page (/amboss-200-concepts).
 *
 *   GET /api/amboss200/catalog
 *       every system that has 200 Concepts questions, with this user's
 *       { total, seen, correct, wrong } — what the system picker shows.
 *   GET /api/amboss200/run?subjects=a,b&count=20&scope=all|unseen|missed
 *       a shuffled run from the chosen systems. Each question carries `hy`,
 *       its high-yield explanation (server/amboss200/hy.js, keyed by the
 *       AMB200-### business key).
 *
 * The bank is ≤ 200 rows, so both read the whole tag in one query rather
 * than paging. `seen` is user_question_seen, keyed by questions.id (UUID).
 */
const AMBOSS200_TAG = JSON.stringify(['amboss_200_concepts']);
const AMBOSS200_HY = require('./amboss200/hy');
// 200 Concepts · Concise: a short stem per question (?concise=1 on /run).
const AMBOSS200_CONCISE = require('./amboss200/concise');
// The concise stem, with {table} filled from the full stem's table rows.
function amboss200ConciseStem(id, full) {
  const short = AMBOSS200_CONCISE[id];
  if (!short) return full;
  if (!short.includes('{table}')) return short;
  const rows = String(full || '').split(/\r?\n/).filter(l => l.includes('|'));
  return short.replace('{table}', rows.join('\n'));
}

// The catalog only needs these; the full rows carry data:-URI figures.
const AMBOSS200_LIGHT = 'id, question_id, category';
async function amboss200Rows(subjects, cols = '*') {
  let q = supabase.from('questions').select(cols).contains('game_modes', AMBOSS200_TAG).limit(1000);
  if (hasRetirement) q = q.is('retired_at', null);
  if (subjects && subjects.length) q = q.in('category', subjects);
  const { data, error } = await q;
  if (error) throw error;
  return data || [];
}

async function amboss200Seen(userId, ids) {
  const out = new Map();
  for (let i = 0; i < ids.length; i += 300) {
    const { data, error } = await supabase.from(QUESTION_SEEN_TABLE)
      .select('question_id, answered, correct')
      .eq('answered', true)
      .eq('user_id', userId)
      .in('question_id', ids.slice(i, i + 300));
    if (error) throw error;
    for (const r of data || []) out.set(r.question_id, r);
  }
  return out;
}

app.get('/api/amboss200/catalog', requireAuth, async (req, res) => {
  if (!supabase) return res.json({ subjects: [] });
  try {
    const [rows, mine, { data: subs }] = await Promise.all([
      amboss200Rows(null, AMBOSS200_LIGHT),
      faRatingsMine(req.userId, 'amboss_200'),
      supabase.from('subjects').select('id, name'),
    ]);
    const seen = await amboss200Seen(req.userId, rows.map(r => r.id));
    const names = new Map((subs || []).map(s => [s.id, s.name]));
    const by = new Map();
    for (const r of rows) {
      const s = by.get(r.category) || { id: r.category, name: names.get(r.category) || r.category, total: 0, seen: 0, correct: 0, wrong: 0, ratings: {} };
      s.total += 1;
      const rk = mine.ratings[r.question_id] || 'unrated';
      s.ratings[rk] = (s.ratings[rk] || 0) + 1;
      const sn = seen.get(r.id);
      if (sn) { s.seen += 1; if (sn.answered) { if (sn.correct) s.correct += 1; else s.wrong += 1; } }
      by.set(r.category, s);
    }
    res.json({ subjects: [...by.values()].sort((a, b) => a.name.localeCompare(b.name)), ratingsProblem: mine.reason || null });
  } catch (err) {
    console.error('[/api/amboss200/catalog] failed —', err.message);
    res.status(500).json({ error: 'Could not load the systems.' });
  }
});

app.get('/api/amboss200/run', requireAuth, async (req, res) => {
  if (!supabase) return res.json({ questions: [] });
  const subjects = (req.query.subjects || '').toString().split(',').map(s => s.trim()).filter(Boolean).slice(0, 40);
  const scope = ['unseen', 'missed'].includes(req.query.scope) ? req.query.scope : 'all';
  const count = Math.min(200, Math.max(1, parseInt(req.query.count, 10) || 20));
  // Optional "study by my rating": any of the six ratings and/or 'unrated'.
  const ratingFilter = String(req.query.ratings || '').split(',').filter(k => MEDWORLD_RATINGS.includes(k) || k === 'unrated');
  const concise = req.query.concise === '1';
  try {
    let rows = await amboss200Rows(subjects);
    if (ratingFilter.length) {
      const mine = await faRatingsMine(req.userId, 'amboss_200');
      rows = rows.filter(r => ratingFilter.includes(mine.ratings[r.question_id] || 'unrated'));
    }
    if (scope !== 'all') {
      const seen = await amboss200Seen(req.userId, rows.map(r => r.id));
      rows = rows.filter(r => {
        const s = seen.get(r.id);
        return scope === 'unseen' ? !s : (s && s.answered && !s.correct);
      });
    }
    const picked = shuffle(rows).slice(0, count).map(r => {
      const q = fromDb(r);
      const out = { ...q, hy: AMBOSS200_HY[q.id] || null };
      // Concise swaps only the stem: choices, answer, figure and HY card stay.
      if (concise) out.question = amboss200ConciseStem(q.id, q.question);
      return out;
    });
    res.json({ questions: picked });
  } catch (err) {
    console.error('[/api/amboss200/run] failed —', err.message);
    res.status(500).json({ error: 'Could not load questions.' });
  }
});

/**
 * Amboss Quest → Qbank (/amboss-qbank). Its own tables (amboss-qbank-migration.sql)
 * because each question carries a hint, an explanation per answer choice and
 * figures inside those explanations, which the shared `questions` row has no
 * place for. The content is imported by an admin from a pack built on their
 * computer (tools/amboss-qbank); none of it is in this public repository.
 *
 *   GET  /api/amboss-qbank/catalog
 *        every system → its blocks, each { block, total, answered, correct }
 *        for this student.
 *   GET  /api/amboss-qbank/questions?sel=pulmonology:1,cardiology:2&ratings=knowledge_gap,unrated
 *        the questions (systems mixed) in block order, each with this
 *        student's last answer. Legacy: ?system=&blocks=&scope=.
 *   POST /api/amboss-qbank/answer   { question_id, choice, used_hint }
 *        graded here against the stored key; returns { correct }.
 *   POST /admin/amboss-qbank/import { questions: [...] }   (figures already URLs)
 *   GET  /admin/amboss-qbank/summary
 */
const AQB_SCOPES = ['all', 'unused', 'incorrect'];
// Systems with no row in `subjects` (AMBOSS sections that are not app subjects).
const AQB_SYSTEM_NAMES = { general_principles: 'General Principles', multisystem: 'Multisystem Processes & Disorders', social_sciences: 'Social Sciences' };

// Supabase stops at 1000 rows without saying so; page every full read.
async function aqbSelectAll(build) {
  const out = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await build().range(from, from + 999);
    if (error) throw error;
    out.push(...(data || []));
    if (!data || data.length < 1000) return out;
  }
}

// amboss_qbank_answers.rating (the six recall ratings, MEDWORLD_RATINGS) came
// after the first release: read it optimistically and stop asking for good
// once a query proves the column missing, so answers keep working meanwhile.
let hasAqbRating = true;
const aqbRatingMissing = (err) => /rating/.test(err?.message || '') && /(does not exist|schema cache|Could not find)/i.test(err?.message || '');

// Every answer this student has given, in one paged read (a student has at
// most the bank's ~2,700 rows), instead of looking ids up 300 at a time.
async function aqbAnswers(userId) {
  const out = new Map();
  for (let from = 0; from < 20000; from += 1000) {
    const read = () => supabase.from('amboss_qbank_answers')
      .select(`question_id, choice, correct, used_hint, answered_at${hasAqbRating ? ', rating' : ''}`)
      .eq('user_id', userId)
      .order('question_id').range(from, from + 999);
    let { data, error } = await read();
    if (error && hasAqbRating && aqbRatingMissing(error)) { hasAqbRating = false; ({ data, error } = await read()); }
    if (error) throw error;
    for (const r of data || []) out.set(r.question_id, r);
    if (!data || data.length < 1000) break;
  }
  return out;
}

// The bank itself only changes when an admin imports a pack, so keep it in
// memory: the index (id/system/block) for the catalog and each system's full
// rows for sessions. An import clears both; a 30-minute expiry covers edits
// made straight in Supabase.
const AQB_TTL = 30 * 60 * 1000;
const aqbCache = { index: null, indexAt: 0, systems: new Map() };
function aqbInvalidate() { overlapCache.delete('amboss'); aqbCache.index = null; aqbCache.systems.clear(); }

async function aqbIndex() {
  if (aqbCache.index && Date.now() - aqbCache.indexAt < AQB_TTL) return aqbCache.index;
  const rows = await aqbSelectAll(() => supabase.from('amboss_qbank').select('id, system, block').order('id'));
  aqbCache.index = rows; aqbCache.indexAt = Date.now();
  return rows;
}

async function aqbSystemRows(system) {
  const hit = aqbCache.systems.get(system);
  if (hit && Date.now() - hit.at < AQB_TTL) return hit.rows;
  const rows = await aqbSelectAll(() => supabase.from('amboss_qbank')
    .select('id, system, block, num, stem, stem_images, hint, choices, correct')
    .eq('system', system)
    .order('block').order('num').order('id'));
  aqbCache.systems.set(system, { rows, at: Date.now() });
  return rows;
}

const aqbMissingTable = (err) => /amboss_qbank/.test(err?.message || '') && /(does not exist|schema cache|Could not find)/i.test(err?.message || '');

// Load just the selected review item. Use the same eligibility rules as the
// index and never record an attempt, rating or practice session here.
const overlapModes = new Set(['medworld', 'medrx', 'amboss', 'amboss_200_concepts']);
async function overlapSubjects(mode) {
  if (mode === 'amboss_200_concepts') return null;
  const { data, error } = await supabase.from('subjects').select('id, active');
  if (error) throw error;
  return data.filter(s => bankShowsSubject(mode, s)).map(s => s.id);
}

function overlapQuery(mode, subjects, preview = false) {
  if (mode === 'amboss') {
    return supabase.from('amboss_qbank').select('id, stem, choices, correct' + (preview ? ', stem_images' : ''));
  }
  let query = supabase.from('questions')
    .select(preview ? '*' : 'question_id, category, question, choices, correct, explanation, why_others_wrong')
    .contains('game_modes', modeJson(mode));
  if (hasRetirement) query = query.is('retired_at', null);
  return subjects ? query.in('category', subjects) : query;
}

// Apply the same visibility and retirement rules as the practice banks.
async function exportBank(mode) {
  if (mode === 'fa_images') return pageRows(() => supabase.from('fa_images')
    .select('id,prompt,answer,system').eq('active', true).order('id'));
  if (mode === 'amboss_qbank') return pageRows(() => supabase.from('amboss_qbank').select('id,system,stem,choices,correct').order('id'));
  if (mode === 'journey' || mode === 'journey_boss') {
    const boss = mode === 'journey_boss';
    return pageRows(() => {
      let query = boss ? supabase.from('boss_questions').select('id,question,options,correct,subject')
        : supabase.from('journey_questions').select('id,question,options,correct,journey_levels(journey_chapters(subject))');
      if (boss ? hasBossRetirement : hasJourneyRetirement) query = query.is('retired_at', null);
      return query.order('id');
    });
  }
  const tag = mode === 'amboss_200' ? 'amboss_200_concepts' : mode;
  const subjects = await overlapSubjects(tag);
  if (subjects?.length === 0) return [];
  return pageRows(() => {
    let query = supabase.from('questions').select('question_id,category,question,choices,correct')
      .contains('game_modes', modeJson(tag));
    if (hasRetirement) query = query.is('retired_at', null);
    if (subjects) query = query.in('category', subjects);
    return query.order('question_id');
  });
}

app.get('/api/nbme/step1/overlap/:mode/:id', requireAuth, async (req, res) => {
  const { mode, id } = req.params;
  if (!overlapModes.has(mode) || !/^[\w.-]{1,120}$/.test(id)) return res.sendStatus(404);
  if (!supabase) return res.sendStatus(503);
  try {
    const amboss = mode === 'amboss';
    const subjects = amboss ? null : await overlapSubjects(mode);
    if (subjects?.length === 0) return res.sendStatus(404);
    const { data, error } = await overlapQuery(mode, subjects, true)
      .eq(amboss ? 'id' : 'question_id', id).maybeSingle();
    if (error) throw error;
    if (!data) return res.sendStatus(404);
    const { bankPreview } = await import('./nbmeOverlap.mjs');
    res.set('Cache-Control', 'private, no-store').json(bankPreview(amboss ? data : fromDb(data)));
  } catch (err) {
    console.warn('[NBME comparison]', mode, err.message);
    res.sendStatus(503);
  }
});

// Share the computed references between readers without exposing bank text.
const overlapCache = new Map();
async function overlapRows(mode) {
  const { bankSignature } = await import('./nbmeOverlap.mjs');
  const amboss = mode === 'amboss';
  const subjects = amboss ? null : await overlapSubjects(mode);
  if (subjects?.length === 0) return [];
  const raw = await pageRows(() => overlapQuery(mode, subjects).order(amboss ? 'id' : 'question_id'));
  const rows = amboss ? raw : raw.map(fromDb);
  const result = [];
  for (const row of rows) {
    result.push(bankSignature(row));
    // Keep the game loop responsive during a cold scan.
    if (result.length % 10 === 0) await new Promise(resolve => setImmediate(resolve));
  }
  return result;
}

app.get('/api/nbme/step1/overlap/:mode', requireAuth, async (req, res) => {
  const { mode } = req.params;
  if (!overlapModes.has(mode)) {
    return res.sendStatus(404);
  }
  if (!supabase) return res.sendStatus(503);
  let hit = overlapCache.get(mode);
  if (!hit || Date.now() - hit.at > QUESTIONS_CACHE_TTL) {
    hit = { at: Date.now(), rows: overlapRows(mode) };
    overlapCache.set(mode, hit);
  }
  try {
    res.json(await hit.rows);
  } catch (err) {
    if (overlapCache.get(mode) === hit) overlapCache.delete(mode);
    console.warn('[NBME overlap]', mode, err.message);
    res.sendStatus(503);
  }
});

app.get('/api/amboss-qbank/catalog', requireAuth, async (req, res) => {
  if (!supabase) return res.json({ systems: [] });
  try {
    const [rows, ans, { data: subs }] = await Promise.all([
      aqbIndex(),
      aqbAnswers(req.userId),
      supabase.from('subjects').select('id, name'),
    ]);
    const names = new Map((subs || []).map(s => [s.id, s.name]));
    const systems = new Map();
    // Let the browser apply its own local midnight, including DST changes.
    const recentAnswers = [];
    const cutoff = Date.now() - 48 * 60 * 60 * 1000;
    for (const r of rows) {
      const s = systems.get(r.system) || { id: r.system, name: names.get(r.system) || AQB_SYSTEM_NAMES[r.system] || r.system, blocks: new Map() };
      const b = s.blocks.get(r.block) || { block: r.block, total: 0, answered: 0, correct: 0, ratings: {} };
      b.total += 1;
      const a = ans.get(r.id);
      if (a && Date.parse(a.answered_at) >= cutoff) recentAnswers.push([r.id, Date.parse(a.answered_at)]);
      if (a) { b.answered += 1; if (a.correct) b.correct += 1; }
      const rk = a?.rating || 'unrated';
      b.ratings[rk] = (b.ratings[rk] || 0) + 1;
      s.blocks.set(r.block, b);
      systems.set(r.system, s);
    }
    res.json({
      recentAnswers,
      systems: [...systems.values()]
        .map(s => ({ id: s.id, name: s.name, blocks: [...s.blocks.values()].sort((a, b) => a.block - b.block) }))
        .sort((a, b) => a.name.localeCompare(b.name)),
    });
  } catch (err) {
    if (aqbMissingTable(err)) return res.json({ systems: [], setup: true });
    console.error('[/api/amboss-qbank/catalog] failed —', err.message);
    res.status(500).json({ error: 'Could not load the Qbank.' });
  }
});

app.get('/api/amboss-qbank/questions', requireAuth, async (req, res) => {
  if (!supabase) return res.json({ questions: [] });
  // Which blocks: `sel=pulmonology:1,cardiology:3,...` (any mix of systems),
  // or the older `system=pulmonology&blocks=1,2` for a single system.
  const picks = new Map();
  const add = (sys, n) => {
    const block = parseInt(n, 10);
    if (!/^[a-z_]{2,40}$/.test(sys) || !Number.isInteger(block) || block < 1) return;
    if (!picks.has(sys)) picks.set(sys, new Set());
    picks.get(sys).add(block);
  };
  for (const part of String(req.query.sel || '').split(',').slice(0, 300)) {
    const [sys, n] = part.split(':');
    add(String(sys || '').trim(), n);
  }
  const legacy = String(req.query.system || '').trim();
  if (legacy) for (const n of String(req.query.blocks || '').split(',').slice(0, 50)) add(legacy, n);
  const scope = AQB_SCOPES.includes(req.query.scope) ? req.query.scope : 'all';
  // Optional "study by my rating": any of the six ratings and/or 'unrated'.
  const ratingFilter = String(req.query.ratings || '').split(',').filter(k => MEDWORLD_RATINGS.includes(k) || k === 'unrated');
  if (!picks.size) return res.status(400).json({ error: 'Pick at least one system or block.' });
  try {
    const sysList = [...picks.keys()];
    const [perSystem, ans] = await Promise.all([
      Promise.all(sysList.map(aqbSystemRows)),
      aqbAnswers(req.userId),
    ]);
    const rows = perSystem.flatMap((list, i) => list.filter(r => picks.get(sysList[i]).has(r.block)));
    const questions = rows
      .map(r => ({ ...r, last: ans.get(r.id) || null }))
      .filter(r => scope === 'all' || (scope === 'unused' ? !r.last : (r.last && !r.last.correct)))
      .filter(r => !ratingFilter.length || ratingFilter.includes(r.last?.rating || 'unrated'));
    res.json({ questions });
  } catch (err) {
    console.error('[/api/amboss-qbank/questions] failed —', err.message);
    res.status(500).json({ error: 'Could not load the questions.' });
  }
});

app.post('/api/amboss-qbank/answer', requireAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Not available.' });
  const id = String(req.body?.question_id || '');
  const choice = String(req.body?.choice || '').toUpperCase();
  if (!id || !/^[A-J]$/.test(choice)) return res.status(400).json({ error: 'question_id and choice are required.' });
  try {
    let q = null;
    for (const { rows, at } of aqbCache.systems.values()) {
      if (Date.now() - at < AQB_TTL) q = rows.find(r => r.id === id) || q;
    }
    if (!q) {
      const { data, error } = await supabase.from('amboss_qbank').select('id, correct').eq('id', id).maybeSingle();
      if (error) throw error;
      q = data;
    }
    if (!q) return res.status(404).json({ error: 'No such question.' });
    const correct = q.correct === choice;
    const { error: upErr } = await supabase.from('amboss_qbank_answers').upsert({
      user_id: req.userId, question_id: id, choice, correct,
      used_hint: Boolean(req.body?.used_hint), answered_at: new Date().toISOString(),
    }, { onConflict: 'user_id,question_id' });
    if (upErr) throw upErr;
    res.json({ correct });
  } catch (err) {
    console.error('[/api/amboss-qbank/answer] failed —', err.message);
    res.status(500).json({ error: 'Could not save the answer.' });
  }
});

// POST /api/amboss-qbank/rate  { question_id, rating }  — one of the six
// recall ratings, on the student's answer row (so a question must be answered
// first, which is the only place the UI offers it). Re-rating overwrites.
app.post('/api/amboss-qbank/rate', requireAuth, async (req, res) => {
  if (!supabase) return res.json({ ok: false, reason: 'no_supabase' });
  const id = String(req.body?.question_id || '');
  const rating = String(req.body?.rating || '');
  if (!/^AQB-[A-Z0-9-]+$/.test(id)) return res.status(400).json({ error: 'Bad question id.' });
  if (!MEDWORLD_RATINGS.includes(rating)) return res.status(400).json({ error: `rating must be one of: ${MEDWORLD_RATINGS.join(', ')}` });
  try {
    const save = patch => supabase.from('amboss_qbank_answers')
      .update(patch).eq('user_id', req.userId).eq('question_id', id).select('question_id');
    let { data, error } = await save({ rating, rated_at: new Date().toISOString() });
    // Keep rating available while the nullable timestamp migration rolls out.
    if (error?.message?.includes('rated_at')) ({ data, error } = await save({ rating }));
    if (error) {
      if (aqbRatingMissing(error)) return res.json({ ok: false, reason: 'missing_column' });
      throw error;
    }
    if (!data?.length) return res.json({ ok: false, reason: 'not_answered' });
    res.json({ ok: true });
  } catch (err) {
    console.error('[/api/amboss-qbank/rate] failed —', err.message);
    res.json({ ok: false, reason: 'failed' });
  }
});

app.post('/admin/amboss-qbank/import', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const list = Array.isArray(req.body?.questions) ? req.body.questions : null;
  if (!list || !list.length || list.length > 50) return res.status(400).json({ error: 'Send 1–50 questions at a time.' });
  const rows = [];
  for (const q of list) {
    const choices = Array.isArray(q.choices) ? q.choices : [];
    const ok = /^AQB-[A-Z0-9-]+$/.test(q.id || '') && q.system && Number.isInteger(q.block) && Number.isInteger(q.num)
      && q.stem && choices.length >= 2 && choices.some(c => c.letter === q.correct)
      && [q.stem_images || [], ...choices.flatMap(c => (c.explanation || []).filter(b => b.type === 'images').map(b => b.images))]
        .flat().every(u => /^https?:\/\//.test(u));
    if (!ok) return res.status(400).json({ error: `Question ${q.id || '?'} is incomplete (or still has an unuploaded figure).` });
    rows.push({
      id: q.id, system: q.system, block: q.block, num: q.num, stem: q.stem,
      stem_images: q.stem_images || [], hint: q.hint || null, choices, correct: q.correct,
      updated_at: new Date().toISOString(),
    });
  }
  try {
    const { error } = await supabase.from('amboss_qbank').upsert(rows, { onConflict: 'id' });
    aqbInvalidate();
    if (error) throw error;
    res.json({ ok: true, saved: rows.length });
  } catch (err) {
    if (aqbMissingTable(err)) return res.status(503).json({ error: 'The amboss_qbank table does not exist yet: run amboss-qbank-migration.sql in Supabase first.' });
    res.status(500).json({ error: err.message });
  }
});

app.get('/admin/amboss-qbank/summary', adminAuth, async (req, res) => {
  if (!supabase) return res.json({ ids: [], setup: false });
  try {
    const rows = await aqbSelectAll(() => supabase.from('amboss_qbank').select('id, system, block').order('id'));
    res.json({ ids: rows.map(r => r.id), rows });
  } catch (err) {
    if (aqbMissingTable(err)) return res.json({ ids: [], rows: [], setup: true });
    res.status(500).json({ error: err.message });
  }
});

/**
 * POST /api/medworld-questions/:questionId/rate   { rating }
 *
 * Self-assessment rating for a Medworld question, shown on the
 * confirm-style prompt below the explanation. One row per (user, question) —
 * re-rating overwrites in place (no history), same design as
 * hy_flashcard_ratings: a rating always reflects the student's MOST RECENT
 * judgement, and re-rating on a later review pass just moves the question
 * between piles.
 *
 * :questionId is questions.id (the UUID), matching /api/questions/seen's
 * shape — the client sends q._supabase_id, never the TEXT business key.
 * Relies on the FK to `questions` to reject a foreign-bank id rather than
 * pre-validating (this is a single write, not a batch, so there is nothing
 * else in the request that a bad id could take down with it).
 */
app.post('/api/medworld-questions/:questionId/rate', requireAuth, async (req, res) => {
  const rating = (req.body?.rating ?? '').toString();
  if (!MEDWORLD_RATINGS.includes(rating)) {
    return res.status(400).json({ error: `rating must be one of: ${MEDWORLD_RATINGS.join(', ')}` });
  }
  if (!supabase) return res.json({ ok: false, reason: 'no_supabase' });
  const row = {
    user_id:     req.userId,
    question_id: req.params.questionId,
    rating,
    updated_at:  new Date().toISOString(),
  };
  try {
    const { error } = await supabase
      .from('medworld_question_ratings')
      .upsert(row, { onConflict: 'user_id,question_id' });
    if (!error) return res.json({ ok: true });
    console.error('[medworld rate] upsert failed —', error.code, error.message);

    // Missing unique index: do by hand what ON CONFLICT cannot. Update first,
    // insert only if nothing was there — so ratings keep working (and keep one
    // row per user+question) on a database that never got the index.
    if (isMissingUniqueIndex(error)) {
      const upd = await supabase
        .from('medworld_question_ratings')
        .update({ rating, updated_at: row.updated_at })
        .eq('user_id', row.user_id)
        .eq('question_id', row.question_id)
        // NOT .select('id'): a table missing its unique index is a table built
        // by a partial migration, which may have no `id` column either (no
        // indexes at all means no primary key). user_id is filtered on above,
        // so it is guaranteed to exist.
        .select('user_id');
      if (upd.error) {
        console.error('[medworld rate] fallback update failed —', upd.error.code, upd.error.message);
        return res.json({ ok: false, reason: describeRatingWriteError(upd.error) });
      }
      if (Array.isArray(upd.data) && upd.data.length > 0) {
        return res.json({ ok: true, degraded: 'missing_unique_index' });
      }
      const ins = await supabase.from('medworld_question_ratings').insert(row);
      if (ins.error) {
        console.error('[medworld rate] fallback insert failed —', ins.error.code, ins.error.message);
        return res.json({ ok: false, reason: describeRatingWriteError(ins.error) });
      }
      return res.json({ ok: true, degraded: 'missing_unique_index' });
    }
    res.json({ ok: false, reason: describeRatingWriteError(error) });
  } catch (err) {
    console.warn('[/api/medworld-questions/:questionId/rate] failed —', err.message);
    res.json({ ok: false, reason: 'exception' });
  }
});

/**
 * POST /api/journey-questions/:questionId/rate   { rating, source? }
 *
 * The same six self-assessment ratings as Medworld, for First Aid
 * Journey questions. Journey and boss questions live in their own tables
 * (journey_questions, boss_questions) with their own UUIDs, so they cannot go
 * in medworld_question_ratings (whose FK points at `questions`). One row per
 * (user, question), re-rating overwrites — the most recent judgement wins.
 * `source` records which table the id belongs to ('journey' or 'boss').
 *
 * Needs journey-question-ratings-migration.sql run once in Supabase; until
 * then this answers ok:false / missing_table so the client can say so.
 */
app.post('/api/journey-questions/:questionId/rate', requireAuth, async (req, res) => {
  const rating = (req.body?.rating ?? '').toString();
  if (!MEDWORLD_RATINGS.includes(rating)) {
    return res.status(400).json({ error: `rating must be one of: ${MEDWORLD_RATINGS.join(', ')}` });
  }
  const questionId = String(req.params.questionId || '');
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(questionId)) return res.json({ ok: false, reason: 'no_question_id' });
  const source = req.body?.source === 'boss' ? 'boss' : 'journey';
  if (!supabase) return res.json({ ok: false, reason: 'no_supabase' });
  const row = { user_id: req.userId, question_id: questionId, source, rating, updated_at: new Date().toISOString() };
  try {
    const { error } = await supabase
      .from('journey_question_ratings')
      .upsert(row, { onConflict: 'user_id,question_id' });
    if (!error) return res.json({ ok: true });
    console.error('[journey rate] upsert failed —', error.code, error.message);
    if (isMissingTable(error, 'journey_question_ratings')) return res.json({ ok: false, reason: 'missing_table' });
    res.json({ ok: false, reason: describeRatingWriteError(error) });
  } catch (err) {
    console.warn('[/api/journey-questions/:questionId/rate] failed —', err.message);
    res.json({ ok: false, reason: 'exception' });
  }
});

/**
 * FA Images + FA HY Qs recall ratings (fa-question-ratings-migration.sql).
 *
 *   POST /api/fa-ratings  { mode, question_id, rating }  — one row per
 *        (user, mode, question); re-rating overwrites.
 *   GET  /api/fa-ratings?mode=&ids=a,b,c  — { ratings: { id: rating } } for
 *        the questions in a run, so each shows how it was rated last time.
 *
 * Until the table exists both answer with reason 'missing_table' so the
 * page can say ratings are not saving rather than pretending they are.
 */
// amboss_200 = Amboss 200 Concepts (ids AMB200-###); the table's CHECK needs
// it added (amboss200-ratings-migration.sql).
// inner_circle needs inner-circle-ratings-migration.sql (widens the mode CHECK).
// hy_diseases / hy_pathology / hy_pharmacology (HY Fun Qbanks, question_id =
// the case id, eg pa_coag) need hy-fun-ratings-migration.sql.
// hy_bigotry (HY Bigotry Qbank, question_id = hb_<pattern id>) needs
// hy-bigotry-ratings-migration.sql.
// hy_risk (Risk Factors Qbank, question_id = rf_<system>_<n>) needs
// hy-risk-ratings-migration.sql. hy_anatomy (HY Anatomy Qbank, question_id =
// an_<region>_<n>) needs hy-anatomy-ratings-migration.sql. hy_screening (HY
// Screening Qbank, question_id = sc_<area>_<n>) needs hy-screening-ratings-migration.sql.
// hy_prognosis (HY Prognosis Qbank, question_id = pg_<system>_<n>) needs
// hy-prognosis-ratings-migration.sql. hy_next_step (Best Next Step, Step 2 CK
// HY Fun, question_id = ns_<area>_<n>) needs hy-next-step-ratings-migration.sql.
// nbme_images (HY NBME Images, question_id = nbi<nnn>) needs
// nbme-images-ratings-migration.sql.
// amboss_ethics (Amboss HY Ethics, question_id = scenario id, eg b1) and
// kaplan_ethics (Kaplan 100 HY Ethics, question_id = case id, eg cap1) need
// ethics-ratings-migration.sql.
// mw_rapid (Medworld
// Rapid, question_id = mwr_<case>) needs mw-rapid-ratings-migration.sql.
// inner_circle_ca (Inner Circle Clinical Application, question_id =
// icca_<system>-<hash>) needs inner-circle-clinical-ratings-migration.sql.
// inner_circle_ch (Inner Circle Challenge, question_id = icch_<system>-<hash>)
// needs inner-circle-challenge-ratings-migration.sql.
// medrx_rapid (MedRx Rapid, question_id = mrr_<item>, eg mrr_ho141) needs
// medrx-rapid-ratings-migration.sql. hy_diseases_rapid, hy_pathology_rapid and
// hy_pharmacology_rapid (HY Fun Rapid, question_id = hyr_<bank>_<item>) need
// hy-rapid-ratings-migration.sql. fa_journey (FA Clinical Journeys, question_id =
// the journey id, eg neuro-acute-stroke) needs fa-journey-migration.sql.
// past_usmle (Past USMLE, question_id = <paper id>-<index>, eg s1-2023-06-12)
// needs past-usmle-ratings-migration.sql. nbme_forms (NBME self-assessment
// forms, question_id = <form id>-<question id>, eg nbme13-13-1-1) needs
// nbme-forms-ratings-migration.sql. divine_intervention (Divine Intervention,
// question_id = di_<folder>_<card>_<n>) needs divine-intervention-ratings-migration.sql.
// fa_algorithms (FA Clinical Algorithms, question_id = neu-05-03) needs
// fa-algorithms-ratings-migration.sql.
const FA_RATING_MODES = ['fa_images', 'fa_hy_qs', 'amboss_200', 'inner_circle', 'hy_diseases', 'hy_pathology', 'hy_pharmacology', 'uw_concise', 'hy_bigotry', 'hy_risk', 'hy_anatomy', 'mw_rapid', 'inner_circle_ca', 'hy_screening', 'hy_prognosis', 'hy_next_step', 'nbme_images', 'amboss_ethics', 'kaplan_ethics', 'inner_circle_ch', 'medrx_rapid', 'hy_diseases_rapid', 'hy_pathology_rapid', 'hy_pharmacology_rapid', 'hy_words', 'fa_journey', 'past_usmle', 'cms_forms', 'nbme_forms', 'divine_intervention', 'fa_algorithms', 'mehlman_recall'];
const FA_QID = /^[A-Za-z0-9_-]{1,64}$/;

app.post('/api/fa-ratings', requireAuth, async (req, res) => {
  const mode = String(req.body?.mode || '');
  const rating = String(req.body?.rating || '');
  const questionId = String(req.body?.question_id || '');
  if (!FA_RATING_MODES.includes(mode)) return res.status(400).json({ error: 'Unknown mode.' });
  if (!MEDWORLD_RATINGS.includes(rating)) return res.status(400).json({ error: `rating must be one of: ${MEDWORLD_RATINGS.join(', ')}` });
  if (!FA_QID.test(questionId)) return res.status(400).json({ error: 'Bad question id.' });
  if (!supabase) return res.json({ ok: false, reason: 'no_supabase' });
  try {
    const { error } = await supabase.from('fa_question_ratings').upsert(
      { user_id: req.userId, mode, question_id: questionId, rating, updated_at: new Date().toISOString() },
      { onConflict: 'user_id,mode,question_id' },
    );
    if (!error) return res.json({ ok: true });
    console.error('[fa rate] upsert failed —', error.code, error.message);
    if (isMissingTable(error, 'fa_question_ratings')) return res.json({ ok: false, reason: 'missing_table' });
    // 23514 = CHECK violation: this mode is not in the table's list yet.
    if (error.code === '23514' && /mode/.test(error.message || '')) return res.json({ ok: false, reason: 'missing_mode' });
    res.json({ ok: false, reason: describeRatingWriteError(error) });
  } catch (err) {
    console.warn('[/api/fa-ratings] failed —', err.message);
    res.json({ ok: false, reason: 'exception' });
  }
});

/**
 * GET /api/fa-ratings/mine?mode=  — { ratings: { question_id: rating } } for
 * EVERY question the student has rated in that mode, so the opener can offer
 * "study what I rated Knowledge Gap". Paged in 1000s: the project's PostgREST
 * caps a select at 1000 rows and truncates silently.
 */
async function faRatingsMine(userId, mode) {
  if (!supabase) return { ratings: {} };
  try {
    const out = {};
    const ratedAt = mode === 'mehlman_recall' ? {} : undefined;
    for (let from = 0; from < 20000; from += 1000) {
      const { data, error } = await supabase.from('fa_question_ratings')
        .select(ratedAt ? 'question_id, rating, updated_at' : 'question_id, rating').eq('user_id', userId).eq('mode', mode)
        .order('question_id', { ascending: true }).range(from, from + 999);
      if (error) return { ratings: {}, reason: isMissingTable(error, 'fa_question_ratings') ? 'missing_table' : 'failed' };
      for (const r of data || []) {
        out[r.question_id] = r.rating;
        if (ratedAt) ratedAt[r.question_id] = r.updated_at;
      }
      if (!data || data.length < 1000) break;
    }
    return { ratings: out, ratedAt };
  } catch (err) {
    console.warn('[fa ratings mine] failed —', err.message);
    return { ratings: {}, reason: 'failed' };
  }
}

app.get('/api/fa-ratings/mine', requireAuth, async (req, res) => {
  const mode = String(req.query.mode || '');
  if (!FA_RATING_MODES.includes(mode)) return res.status(400).json({ error: 'Unknown mode.' });
  res.json(await faRatingsMine(req.userId, mode));
});

app.get('/api/fa-ratings', requireAuth, async (req, res) => {
  const mode = String(req.query.mode || '');
  if (!FA_RATING_MODES.includes(mode)) return res.status(400).json({ error: 'Unknown mode.' });
  const ids = String(req.query.ids || '').split(',').filter(x => FA_QID.test(x)).slice(0, 200);
  if (!ids.length || !supabase) return res.json({ ratings: {} });
  try {
    const { data, error } = await supabase.from('fa_question_ratings')
      .select('question_id, rating').eq('user_id', req.userId).eq('mode', mode).in('question_id', ids);
    if (error) {
      if (isMissingTable(error, 'fa_question_ratings')) return res.json({ ratings: {}, reason: 'missing_table' });
      return res.json({ ratings: {} });
    }
    res.json({ ratings: Object.fromEntries((data || []).map(r => [r.question_id, r.rating])) });
  } catch (err) {
    console.warn('[/api/fa-ratings GET] failed —', err.message);
    res.json({ ratings: {} });
  }
});

/**
 * POST /api/medworld-questions/:questionId/save-explanation   { saved }
 *
 * Put a question's explanation aside to read later, or take it back off the
 * shelf. One row per (user, question); saving twice is not an error and does
 * not duplicate.
 *
 * :questionId is questions.id (the UUID), the same shape the rating route
 * takes — the client sends q._supabase_id, never the TEXT business key.
 *
 * Reports WHY a save failed rather than answering ok:false and leaving the
 * student to find out later that their shelf is empty — the same lesson the
 * ratings route already learned.
 */
app.post('/api/medworld-questions/:questionId/save-explanation', requireAuth, async (req, res) => {
  const saved = req.body?.saved !== false;   // default true: the button's usual direction
  if (!supabase) return res.json({ ok: false, reason: 'no_supabase' });
  try {
    if (!saved) {
      const { error } = await supabase
        .from(SAVED_EXPL_TABLE)
        .delete()
        .eq('user_id', req.userId)
        .eq('question_id', req.params.questionId);
      if (error) throw error;
      return res.json({ ok: true, saved: false });
    }
    const { error } = await supabase
      .from(SAVED_EXPL_TABLE)
      .upsert({
        user_id: req.userId,
        question_id: req.params.questionId,
        saved_at: new Date().toISOString(),
      }, { onConflict: 'user_id,question_id' });
    if (!error) return res.json({ ok: true, saved: true });

    // Same two failures the ratings table has: no table at all, or a table
    // without the unique index ON CONFLICT needs. Neither is the student's
    // doing, so neither is reported as a shrug.
    if (isMissingTable(error, SAVED_EXPL_TABLE)) {
      console.warn('[save-explanation] table missing — run the migration at the end of server/schema.sql');
      return res.json({ ok: false, reason: 'missing_table' });
    }
    if (isMissingUniqueIndex(error)) {
      // Do by hand what ON CONFLICT cannot, so the shelf still works.
      const { data: existing } = await supabase
        .from(SAVED_EXPL_TABLE).select('question_id')
        .eq('user_id', req.userId).eq('question_id', req.params.questionId).maybeSingle();
      if (existing) return res.json({ ok: true, saved: true });
      const { error: insErr } = await supabase.from(SAVED_EXPL_TABLE).insert({
        user_id: req.userId, question_id: req.params.questionId, saved_at: new Date().toISOString(),
      });
      if (!insErr) return res.json({ ok: true, saved: true });
      console.error('[save-explanation] insert failed —', insErr.code, insErr.message);
      return res.json({ ok: false, reason: 'missing_unique_index' });
    }
    console.error('[save-explanation] failed —', error.code, error.message);
    res.json({ ok: false, reason: 'unknown_question' });
  } catch (err) {
    console.warn('[save-explanation] failed —', err.message);
    res.json({ ok: false, reason: 'network' });
  }
});

/**
 * GET /api/medworld-questions/rating-counts
 *
 * How many Medworld questions this user has rated into each bucket,
 * for the "Review Rated Questions" pile picker — { total, unrated,
 * knowledge_gap, careless_miss, lucky_guess, somewhat_know, fully_understood }.
 * Adventure-wide (no subject filter), matching the daily pace's own scope —
 * there is one pace and one set of piles for the whole adventure, not one
 * per subject.
 *
 * `total` is every Medworld-tagged question this user has ever been served
 * (same definition question-bank-progress's `seen` uses). `unrated` is
 * derived (total minus the sum of the five rated buckets) rather than
 * queried directly, since "no row in medworld_question_ratings" has nothing
 * to count against.
 *
 * All counts are head+exact — never row scans, per the 1000-row-cap lesson
 * (see question-bank-progress above): a heavy user's rated set can run past
 * PostgREST's row cap long before their COUNT does.
 */
app.get('/api/medworld-questions/rating-counts', requireAuth, async (req, res) => {
  // Which bank this request is about — Medworld or Saudi MLE.
  const modeJsonTag = modeJson(modeTagFrom(req));
  const zeros = { total: 0, unrated: 0, knowledge_gap: 0, careless_miss: 0, lucky_guess: 0, somewhat_know: 0, fully_understood: 0, long_term_memory: 0, system_total: 0, saved_explanations: 0 };
  if (!supabase) return res.json(zeros);
  // Optional subject scope. Reviewing is per SYSTEM: a pile that mixes
  // biochemistry with pulmonology is not a revision session anyone wants.
  const subject = (req.query.subject || '').toString().trim();
  // The column is questions.category — questionMapper renames it to `subject`
  // for the internal shape, and there is no `subject` column on the table, so
  // filtering by that name silently matched nothing and every pile read 0.
  const scoped = (q) => (subject ? q.eq('questions.category', subject) : q);
  try {
    let totalQ = scoped(supabase
      .from(QUESTION_SEEN_TABLE)
      .select('question_id, questions!inner(game_modes, category)', { count: 'exact', head: true })
      .eq('user_id', req.userId)
      .contains('questions.game_modes', modeJsonTag));
    if (hasRetirement) totalQ = totalQ.is('questions.retired_at', null);

    const bucketQueries = MEDWORLD_RATINGS.map((r) => {
      let q = scoped(supabase
        .from('medworld_question_ratings')
        .select('question_id, questions!inner(game_modes, category)', { count: 'exact', head: true })
        .eq('user_id', req.userId)
        .eq('rating', r)
        .contains('questions.game_modes', modeJsonTag));
      if (hasRetirement) q = q.is('questions.retired_at', null);
      return q;
    });

    // "Redo this system" replays the WHOLE subject, seen or not — so it counts
    // questions directly rather than through the seen table. Only meaningful
    // with a subject, so it is skipped adventure-wide.
    let systemQ = null;
    if (subject) {
      systemQ = supabase
        .from('questions')
        .select('question_id', { count: 'exact', head: true })
        .eq('category', subject)
        .contains('game_modes', modeJsonTag);
      if (hasRetirement) systemQ = systemQ.is('retired_at', null);
    }

    // The shelf, counted the same head+exact way and from its own table.
    let savedQ = scoped(supabase
      .from(SAVED_EXPL_TABLE)
      .select('question_id, questions!inner(game_modes, category)', { count: 'exact', head: true })
      .eq('user_id', req.userId)
      .contains('questions.game_modes', modeJsonTag));
    if (hasRetirement) savedQ = savedQ.is('questions.retired_at', null);

    const [totalRes, systemRes, savedRes, ...bucketRes] = await Promise.all([
      totalQ,
      systemQ || Promise.resolve({ count: 0, error: null }),
      savedQ,
      ...bucketQueries,
    ]);
    if (totalRes.error) throw totalRes.error;
    const total = totalRes.count || 0;
    const counts = { total, system_total: systemRes?.error ? 0 : (systemRes?.count || 0) };
    // A missing shelf table must not take the rest of the picker down with it,
    // exactly as a missing ratings table must not.
    if (savedRes?.error) {
      if (!isMissingTable(savedRes.error, SAVED_EXPL_TABLE)) throw savedRes.error;
      counts.saved_explanations = 0;
      counts.saved_explanations_unavailable = true;
    } else {
      counts.saved_explanations = savedRes?.count || 0;
    }
    let ratedSum = 0;
    let ratingsUnavailable = false;
    MEDWORLD_RATINGS.forEach((r, i) => {
      const e = bucketRes[i].error;
      if (e) {
        // A missing ratings table must not take the whole picker down with it.
        // `total` and `system_total` come from other tables entirely, so
        // throwing here zeroed them too — turning "you have not rated anything
        // yet" into "this system has no questions", which is a different and
        // untrue statement, and disabled Redo Whole System along with it.
        if (isMissingTable(e, 'medworld_question_ratings')) {
          ratingsUnavailable = true;
          counts[r] = 0;
          return;
        }
        throw e;
      }
      const c = bucketRes[i].count || 0;
      counts[r] = c;
      ratedSum += c;
    });
    // With no ratings table nothing can be rated, so everything seen is
    // genuinely unrated — this falls out correctly with ratedSum at 0.
    counts.unrated = Math.max(0, total - ratedSum);
    if (ratingsUnavailable) counts.ratings_unavailable = true;
    res.json(counts);
  } catch (err) {
    console.warn('[/api/medworld-questions/rating-counts] failed —', err.message);
    res.json(zeros);
  }
});

/**
 * GET /api/medworld-questions/my-ratings
 *
 * Every rating this user has given a Medworld (MW Original) question, keyed
 * by the question's TEXT id: { ratings: { 'NP-101': 'knowledge_gap', ... } }.
 * MW Concise cases carry the id of the original they shorten (`src`), so the
 * Concise setup can offer "the concise version of what I rated Knowledge Gap
 * in MW Original". Paged past PostgREST's 1000-row cap, since a heavy user's
 * rated set can be larger than one page.
 */
app.get('/api/medworld-questions/my-ratings', requireAuth, async (req, res) => {
  const modeJsonTag = modeJson(modeTagFrom(req));
  if (!supabase) return res.json({ ratings: {} });
  const ratings = {};
  const PAGE = 1000;
  try {
    for (let page = 0; page < 50; page++) {
      let q = supabase
        .from('medworld_question_ratings')
        .select('question_id, rating, questions!inner(question_id, game_modes)')
        .eq('user_id', req.userId)
        .contains('questions.game_modes', modeJsonTag)
        .order('question_id', { ascending: true })
        .range(page * PAGE, page * PAGE + PAGE - 1);
      if (hasRetirement) q = q.is('questions.retired_at', null);
      const { data, error } = await q;
      if (error) {
        if (isMissingTable(error, 'medworld_question_ratings')) return res.json({ ratings: {}, ratings_unavailable: true });
        throw error;
      }
      for (const r of data || []) {
        const id = r.questions?.question_id;
        if (id && MEDWORLD_RATINGS.includes(r.rating)) ratings[id] = r.rating;
      }
      if (!data || data.length < PAGE) break;
    }
    res.json({ ratings });
  } catch (err) {
    console.warn('[/api/medworld-questions/my-ratings] failed —', err.message);
    res.json({ ratings: {}, failed: true });
  }
});

/**
 * GET /api/medworld-questions/by-id/:questionId
 *
 * One question from the bank by its business id (eg NP-008), for MW Concise's
 * "MW Original" side panel: each Concise case keeps the id of the bank
 * question it was written around (`src`). Signed-in only, like the rest of
 * the Medworld routes. Read from the in-memory bank (retired rows are not in
 * it), falling back to the table so a question added since the last reload
 * still opens.
 */
app.get('/api/medworld-questions/by-id/:questionId', requireAuth, async (req, res) => {
  const id = String(req.params.questionId || '').trim();
  if (!/^[A-Z]{2,4}-\d{1,5}$/.test(id)) return res.status(400).json({ error: 'invalid id' });
  let q = questionBank.find(x => x.id === id);
  if (!q && supabase) {
    try {
      const { data } = await supabase.from('questions').select('*').eq('question_id', id).is('retired_at', null).limit(1);
      if (data && data[0]) q = fromDb(data[0]);
    } catch (err) {
      console.warn('[/api/medworld-questions/by-id] failed —', err.message);
    }
  }
  if (!q) return res.status(404).json({ error: 'not found' });
  res.json({ question: q });
});

/**
 * GET /api/medworld-questions/options?ids=NP-001,NP-002
 *
 * The answer choices (and the correct letter) of up to 100 bank questions,
 * for MW Concise: a run loads its cases' MW Original options up front so the
 * choices match the MW Original game mode exactly. Missing ids are left out;
 * the client keeps a case's own choices for those.
 */
// The stem figures of a question (fromDb shape): stem_images when it has
// several, else image_url.
const stemImagesOf = (q) => (Array.isArray(q.stem_images) && q.stem_images.length ? q.stem_images : q.image_url ? [q.image_url] : []);

/**
 * The stem figures of bank questions by id ({ 'CA-005': [url, ...] }), for
 * HY Blitz cards made from Medworld questions. In-memory bank first, then
 * Supabase for ids it lacks. Ids without figures are left out.
 */
async function stemImagesByIds(ids) {
  const want = new Set((ids || []).filter(x => /^[A-Z]{2,4}-\d{1,5}$/.test(String(x))));
  const out = {};
  for (const q of questionBank) {
    if (want.has(q.id)) { const im = stemImagesOf(q); if (im.length) out[q.id] = im; want.delete(q.id); }
  }
  const missing = [...want];
  if (missing.length && supabase) {
    try {
      for (let i = 0; i < missing.length; i += 200) {
        const { data } = await supabase.from('questions').select('*').in('question_id', missing.slice(i, i + 200)).is('retired_at', null);
        for (const row of data || []) { const q = fromDb(row); const im = stemImagesOf(q); if (im.length) out[q.id] = im; }
      }
    } catch (err) {
      console.warn('[stemImagesByIds] failed —', err.message);
    }
  }
  return out;
}
app.get('/api/medworld-questions/options', requireAuth, async (req, res) => {
  // Only image cases need source wording. Return the stem with the figures
  // in this batch so Concise never needs a second request per question.
  const payload = q => {
    const images = stemImagesOf(q);
    const item = { options: q.options, correct: q.correct, images };
    if (images.length && req.query.imageStems === '1') item.imageStem = q.question;
    return item;
  };
  const ids = String(req.query.ids || '').split(',').map(x => x.trim()).filter(x => /^[A-Z]{2,4}-\d{1,5}$/.test(x)).slice(0, 100);
  const out = {};
  const want = new Set(ids);
  for (const q of questionBank) {
    if (want.has(q.id) && Array.isArray(q.options) && q.options.length >= 2) out[q.id] = payload(q);
  }
  const missing = ids.filter(id => !out[id]);
  if (missing.length && supabase) {
    try {
      const { data } = await supabase.from('questions').select('*').in('question_id', missing).is('retired_at', null);
      for (const row of data || []) {
        const q = fromDb(row);
        if (Array.isArray(q.options) && q.options.length >= 2) out[q.id] = payload(q);
      }
    } catch (err) {
      console.warn('[/api/medworld-questions/options] failed —', err.message);
    }
  }
  res.json({ options: out });
});

/**
 * GET /api/medworld-questions/by-rating?rating=<key>&limit=<n>
 *
 * Up to `limit` questions for one pile of the "Review Rated Questions"
 * picker. `rating` is one of the five MEDWORLD_RATINGS keys, or the two
 * synthetic buckets the client's picker also shows: 'all' (every Medworld
 * question ever served to this user, rated or not) and 'unrated' (served,
 * never rated). Adventure-wide, same as rating-counts.
 *
 * 'all'/'unrated' page through user_question_seen the same anti-join way
 * /api/questions/unseen pages through the UNSEEN pool — the only DB-side
 * concept of "questions this user has met" is that table, ordered by
 * seen_at since it has no other stable column of its own. A specific
 * rating key instead queries medworld_question_ratings directly (bounded by
 * how much this one user has actually rated, no pagination needed).
 *
 * Deliberately returns full question objects (fromDb shape), not ids — the
 * caller hands these straight to SoloGame as providedQuestions, exactly
 * like /api/questions/unseen already does for a fresh block.
 *
 * `exclude_today=1` (+ `local_date` / `tz_offset`) leaves out anything
 * already gone through today. Two passes at the same pile in one day
 * otherwise re-serve the same questions, and answering a fact you met an
 * hour ago measures the hour, not the fact — the pile reads as better known
 * than it is.
 *
 * "Gone through today" is read from medworld_question_ratings.updated_at,
 * which needs no new table and no migration: in the exam skin a rating IS
 * the advance, so every question a review actually serves gets its rating
 * row touched. Two things it will not catch, both honest: a question
 * SKIPPED rather than rated, and one re-rated into a different pile — which
 * has left this pile anyway.
 *
 * Ignored for 'system' (an explicit redo of everything) and 'saved' (the
 * shelf, which is ordered by when you put things on it).
 */
app.get('/api/medworld-questions/by-rating', requireAuth, async (req, res) => {
  // Which bank this request is about — Medworld or Saudi MLE.
  const modeJsonTag = modeJson(modeTagFrom(req));
  if (!supabase) return res.json({ questions: [] });
  const rating = (req.query.rating || '').toString();
  // 'system' is a third synthetic pile: every Medworld question in the subject,
  // seen or not — "redo this system" rather than "revisit what I've done".
  // 'saved' is the shelf — questions whose explanation was put aside to read
  // later. Synthetic like the other three: it is not a rating value.
  const validKeys = ['all', 'unrated', 'system', 'saved', ...MEDWORLD_RATINGS];
  if (!validKeys.includes(rating)) return res.status(400).json({ error: 'invalid rating', questions: [] });
  const parsed = parseInt(req.query.limit, 10);
  const limit  = Math.min(UNSEEN_MAX_LIMIT, Math.max(1, Number.isFinite(parsed) ? parsed : UNSEEN_DEFAULT_LIMIT));
  // Subject scope — piles are per system, so a review never mixes subjects.
  const subject = (req.query.subject || '').toString().trim();
  // questions.category, not .subject — see rating-counts above.
  const scoped = (q) => (subject ? q.eq('questions.category', subject) : q);
  // Leave out what has already been through a review today.
  const freshOnly = req.query.exclude_today === '1';
  const dayStart  = freshOnly
    ? resolveDayStart(req.query.local_date, req.query.tz_offset)
    : null;
  if (rating === 'system' && !subject) {
    return res.status(400).json({ error: 'subject required for a system redo', questions: [] });
  }

  try {
    // Redo the whole system: straight off `questions`, no seen join at all.
    if (rating === 'system') {
      let q = supabase
        .from('questions')
        .select('*')
        .eq('category', subject)
        .contains('game_modes', modeJsonTag)
        .order('question_id', { ascending: true })
        .range(0, limit - 1);
      if (hasRetirement) q = q.is('retired_at', null);
      const { data, error } = await q;
      if (error) throw error;
      return res.json({ questions: (data || []).map(fromDb) });
    }

    // The shelf, oldest first: what you put aside longest ago is what you are
    // most likely to have forgotten you put aside.
    if (rating === 'saved') {
      let q = scoped(supabase
        .from(SAVED_EXPL_TABLE)
        .select('question_id, saved_at, questions!inner(*)')
        .eq('user_id', req.userId)
        .contains('questions.game_modes', modeJsonTag))
        .order('saved_at', { ascending: true })
        .range(0, limit - 1);
      if (hasRetirement) q = q.is('questions.retired_at', null);
      const { data, error } = await q;
      if (error) {
        if (isMissingTable(error, SAVED_EXPL_TABLE)) return res.json({ questions: [], saved_unavailable: true });
        throw error;
      }
      // Marked so the game can show these as already shelved — otherwise the
      // button would offer to save what is plainly already saved.
      return res.json({
        questions: (data || []).map((r) => ({ ...fromDb(r.questions), _saved_explanation: true })),
      });
    }

    if (rating === 'all' || rating === 'unrated') {
      const out  = [];
      const PAGE = 200;
      for (let page = 0; out.length < limit; page++) {
        let q = scoped(supabase
          .from(QUESTION_SEEN_TABLE)
          .select('question_id, questions!inner(*)')
          .eq('user_id', req.userId)
          .contains('questions.game_modes', modeJsonTag))
          .order('seen_at', { ascending: true })
          .range(page * PAGE, page * PAGE + PAGE - 1);
        if (hasRetirement) q = q.is('questions.retired_at', null);
        const { data, error } = await q;
        if (error) throw error;
        if (!data.length) break;

        let ratedSet = new Set();
        let todaySet = new Set();
        if (rating === 'unrated' || dayStart) {
          let rq = supabase
            .from('medworld_question_ratings')
            .select('question_id, updated_at')
            .eq('user_id', req.userId)
            .in('question_id', data.map((r) => r.question_id));
          const { data: ratedRows, error: rErr } = await rq;
          if (rErr) throw rErr;
          for (const r of ratedRows || []) {
            ratedSet.add(r.question_id);
            if (dayStart && r.updated_at && r.updated_at >= dayStart) todaySet.add(r.question_id);
          }
        }
        for (const row of data) {
          if (rating === 'unrated' && ratedSet.has(row.question_id)) continue;
          if (todaySet.has(row.question_id)) continue;
          out.push(fromDb(row.questions));
          if (out.length >= limit) break;
        }
        if (data.length < PAGE) break;
      }
      return res.json({ questions: out, ...(freshOnly ? { excluded_today: true } : {}) });
    }

    let q = scoped(supabase
      .from('medworld_question_ratings')
      .select('question_id, updated_at, questions!inner(*)')
      .eq('user_id', req.userId)
      .eq('rating', rating)
      .contains('questions.game_modes', modeJsonTag));
    // Rated today means reviewed today, so it is held back for tomorrow.
    if (dayStart) q = q.lt('updated_at', dayStart);
    q = q.order('updated_at', { ascending: true }).range(0, limit - 1);
    if (hasRetirement) q = q.is('questions.retired_at', null);
    const { data, error } = await q;
    if (error) throw error;
    res.json({
      questions: (data || []).map((r) => fromDb(r.questions)),
      // So the picker can say "nothing left that you have not already done
      // today" rather than the blanker "no questions".
      ...(freshOnly ? { excluded_today: true } : {}),
    });
  } catch (err) {
    console.error('[/api/medworld-questions/by-rating] failed —', err.message);
    res.json({ questions: [] });
  }
});

/**
 * POST /api/questions/:questionId/retire   { reason? }
 *
 * A moderator pulling a bad question mid-game. Sets retired_at rather than
 * deleting: the question stops being served everywhere immediately, but the row
 * survives for the owner to restore or delete for good from the review queue.
 * That matters because this is tapped during play — a mis-tap must cost nothing.
 *
 * :questionId is the TEXT business key (questions.question_id) because that is
 * what the client holds mid-game; `id` is the UUID. See the shape trap noted on
 * user_question_seen.
 */
app.post('/api/questions/:questionId/retire', async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Unavailable' });
  const mod = await moderatorFrom(req);
  if (!mod.ok) return res.status(403).json({ error: 'Moderator permission required' });

  const reason = (req.body?.reason ?? '').toString().trim().slice(0, 500) || null;
  try {
    const { data, error } = await supabase
      .from('questions')
      .update({ retired_at: new Date().toISOString(), retired_by: mod.userId, retired_reason: reason })
      .eq('question_id', req.params.questionId)
      .select('id, question_id')
      .maybeSingle();
    if (error) throw error;
    if (!data) return res.status(404).json({ error: 'Question not found' });

    // Drop it from the in-memory bank too, or every mode keeps serving it until
    // the 5-minute cache expires.
    questionBank = questionBank.filter(q => q.id !== data.question_id);
    console.log(`[retire] ${data.question_id} by ${mod.via}${mod.userId ? ' ' + mod.userId : ''}${reason ? ` — ${reason}` : ''}`);
    res.json({ ok: true, question_id: data.question_id });
  } catch (err) {
    console.error('[/api/questions/:questionId/retire] failed —', err.message);
    res.status(500).json({ error: err.message });
  }
});

/**
 * POST /api/journey-questions/:id/retire   { reason? }
 * POST /api/boss-questions/:id/retire      { reason? }
 *
 * Journey and boss questions live in their OWN tables, not `questions` — a
 * question flagged mid-Journey was 404'ing against the main-bank retire route
 * because its id is a journey_questions/boss_questions UUID, which never
 * matches anything in `questions.question_id`. These are the same soft-retire
 * as the main route, just pointed at the right table. Keyed on `id` (the UUID),
 * not a business key — these tables have no separate one.
 */
function makeSideTableRetire(table) {
  return async (req, res) => {
    if (!supabase) return res.status(503).json({ error: 'Unavailable' });
    const mod = await moderatorFrom(req);
    if (!mod.ok) return res.status(403).json({ error: 'Moderator permission required' });

    const reason = (req.body?.reason ?? '').toString().trim().slice(0, 500) || null;
    try {
      const { data, error } = await supabase
        .from(table)
        .update({ retired_at: new Date().toISOString(), retired_by: mod.userId, retired_reason: reason })
        .eq('id', req.params.id)
        .select('id')
        .maybeSingle();
      if (error) throw error;
      if (!data) return res.status(404).json({ error: 'Question not found' });
      console.log(`[retire:${table}] ${data.id} by ${mod.via}${mod.userId ? ' ' + mod.userId : ''}${reason ? ` — ${reason}` : ''}`);
      res.json({ ok: true, id: data.id });
    } catch (err) {
      console.error(`[/api/${table}/:id/retire] failed —`, err.message);
      res.status(500).json({ error: err.message });
    }
  };
}
/**
 * POST /api/:table/:id/needs-update   { note?, clear? }
 *
 * Mark a question as wanting an edit — WITHOUT taking it out of circulation.
 * Deliberately not retirement: a question with a stale reference or a typo is
 * still worth answering, and pulling it would cost students the question to
 * save an author a scroll. Retiring stays for questions that are actually
 * wrong.
 *
 * Moderators may flag; clearing it is the same power, since whoever fixed the
 * question is the one who knows it is fixed.
 *
 * Degrades the way every other hand-run column here does: until the migration
 * is run, the write is refused with the SQL to run rather than accepted and
 * dropped.
 */
let hasNeedsUpdate = true;

function isMissingNeedsUpdate(error) {
  if (!error) return false;
  const msg = `${error.message || ''} ${error.details || ''}`.toLowerCase();
  return msg.includes('needs_update');
}

const NEEDS_UPDATE_TABLES = ['questions', 'journey-questions', 'boss-questions'];
const needsUpdateTable = (slug) => ({
  'questions': 'questions',
  'journey-questions': 'journey_questions',
  'boss-questions': 'boss_questions',
}[slug] || null);

app.post('/api/:slug/:id/needs-update', async (req, res) => {
  const { slug, id } = req.params;
  if (!NEEDS_UPDATE_TABLES.includes(slug)) return res.status(404).json({ error: 'Unknown table' });
  const table = needsUpdateTable(slug);
  const mod = await moderatorFrom(req);
  if (!mod.ok) return res.status(403).json({ error: 'Moderator permissions required' });
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured' });
  if (!hasNeedsUpdate) {
    return res.status(503).json({
      error: 'needs_update columns are missing — run the block at the end of server/schema.sql',
      reason: 'missing_column',
    });
  }

  const clear = req.body?.clear === true;
  const note = (req.body?.note ?? '').toString().trim().slice(0, 500) || null;
  const key = table === 'questions' ? 'question_id' : 'id';
  const row = clear
    ? { needs_update_at: null, needs_update_by: null, needs_update_note: null }
    : { needs_update_at: new Date().toISOString(), needs_update_by: mod.userId || null, needs_update_note: note };

  try {
    let { data, error } = await supabase
      .from(table).update(row).eq(key, id).select('id').maybeSingle();
    // questions is keyed by the TEXT business id in game, by UUID elsewhere —
    // try the other one before giving up rather than reporting "not found" for
    // a question that is plainly there.
    if (!error && !data && table === 'questions') {
      ({ data, error } = await supabase
        .from(table).update(row).eq('id', id).select('id').maybeSingle());
    }
    if (error && isMissingNeedsUpdate(error)) {
      hasNeedsUpdate = false;
      console.warn('[needs-update] columns missing — run the block at the end of server/schema.sql');
      return res.status(503).json({
        error: 'needs_update columns are missing — run the block at the end of server/schema.sql',
        reason: 'missing_column',
      });
    }
    if (error) throw error;
    if (!data) return res.status(404).json({ error: 'Question not found' });
    // The in-memory bank is what Solo and Training actually serve.
    const q = questionBank.find(x => x._supabase_id === id || x.id === id);
    if (q) Object.assign(q, row);
    res.json({ ok: true, flagged: !clear });
  } catch (err) {
    console.warn('[needs-update] failed —', err.message);
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/journey-questions/:id/retire', makeSideTableRetire('journey_questions'));
app.post('/api/boss-questions/:id/retire', makeSideTableRetire('boss_questions'));

/** Does the caller hold the moderator flag? Drives whether the in-game control renders. */
app.get('/api/me/permissions', async (req, res) => {
  const mod = await moderatorFrom(req);
  // `reason` is diagnostic only — it grants nothing, and the client shows it
  // to signed-in users so a missing migration announces itself rather than
  // presenting as "the highlighter just does not work for me".
  res.json({ moderator: mod.ok, via: mod.via || null, reason: mod.reason || null });
});

// ── Faulty-question reports (MW Original + MW Concise) ───────────────────────
// A student who hits a broken question (a missing picture, cut-off text, no
// answer that fits) presses "Report & skip": the question is skipped without
// being scored and one row lands in question_issues
// (question-issues-migration.sql). An admin sees on each bank's own page how
// many questions need reviewing, and marks them fixed there. Until the table
// exists, reports since the last restart are kept in memory so nothing is lost
// to a missing migration on a single server.
const QUESTION_ISSUE_BANKS = { mw_original: 'MW Original', mw_concise: 'MW Concise' };
const QUESTION_ISSUE_REASONS = {
  missing_image: 'Image missing or not loading',
  wrong_image:   'Image does not match the question',
  broken_text:   'Text cut off, garbled or missing',
  bad_choices:   'Answer choices missing or broken',
  wrong_answer:  'No choice fits / marked answer is wrong',
  other:         'Something else',
};
const recentQuestionIssues = [];   // in-memory fallback, newest first
let questionIssuesWarned = false;
function questionIssuesWarn(msg) {
  if (questionIssuesWarned) return;
  questionIssuesWarned = true;
  console.warn(`[question-issues] ${msg} — run question-issues-migration.sql`);
}
const clip = (s, n) => (s == null ? null : String(s).slice(0, n));

// Anyone may report (a guest too); the reporter's id is recorded when known.
app.post('/api/question-issues', optionalAuth, async (req, res) => {
  const b = req.body || {};
  const bank = String(b.bank || '');
  const questionId = clip(b.question_id, 200);
  if (!QUESTION_ISSUE_BANKS[bank] || !questionId) return res.status(400).json({ error: 'Which question?' });
  const row = {
    bank,
    question_id: questionId,
    subject: clip(b.subject, 100),
    reason: QUESTION_ISSUE_REASONS[b.reason] ? b.reason : 'other',
    note: clip(b.note, 1000) || null,
    snippet: clip(b.snippet, 400) || null,
    user_id: req.userId || null,
    user_name: clip(b.user_name, 80) || null,
  };
  if (supabase) {
    const { error } = await supabase.from('question_issues').insert(row);
    if (!error) return res.json({ ok: true, stored: true });
    questionIssuesWarn(error.message);
  }
  recentQuestionIssues.unshift({ ...row, id: `mem-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, created_at: new Date().toISOString(), resolved: false });
  if (recentQuestionIssues.length > 1000) recentQuestionIssues.length = 1000;
  res.json({ ok: true, stored: false });
});

// Admin (owner password or a moderator account): the reports for one bank,
// open ones first, and how many distinct questions are waiting.
app.get('/api/question-issues', moderatorAuth, async (req, res) => {
  const bank = String(req.query.bank || '');
  if (!QUESTION_ISSUE_BANKS[bank]) return res.status(400).json({ error: 'Unknown bank.' });
  let issues = null;
  let stored = false;
  if (supabase) {
    const { data, error } = await supabase.from('question_issues').select('*').eq('bank', bank)
      .order('resolved', { ascending: true }).order('created_at', { ascending: false }).limit(1000);
    if (!error) { issues = data || []; stored = true; }
    else questionIssuesWarn(error.message);
  }
  if (!issues) issues = recentQuestionIssues.filter(i => i.bank === bank);
  const openQuestions = new Set(issues.filter(i => !i.resolved).map(i => i.question_id)).size;
  res.json({ issues, openQuestions, reasons: QUESTION_ISSUE_REASONS, stored });
});

// Mark every open report on one question fixed (or reopen one report).
app.post('/api/question-issues/resolve', moderatorAuth, async (req, res) => {
  const bank = String(req.body?.bank || '');
  const questionId = clip(req.body?.question_id, 200);
  const resolved = req.body?.resolved !== false;
  if (!QUESTION_ISSUE_BANKS[bank] || !questionId) return res.status(400).json({ error: 'Which question?' });
  for (const i of recentQuestionIssues) if (i.bank === bank && i.question_id === questionId) i.resolved = resolved;
  if (supabase) {
    const { error } = await supabase.from('question_issues')
      .update({ resolved, resolved_at: resolved ? new Date().toISOString() : null })
      .eq('bank', bank).eq('question_id', questionId);
    if (error) questionIssuesWarn(error.message);
  }
  res.json({ ok: true });
});

// ── MW Concise: "better as the MW Original question" flags ───────────────────
// An admin flags a Concise case whose concept is better learned from the full
// MW Original question; a student who reaches it gets a note in the bottom
// right corner. Anyone reads the list; only the owner or a moderator changes
// it. Table mw_concise_original_flags (mw-concise-original-flags-migration.sql);
// until it exists, flags live in memory on this server.
const mwOrigFlagsMem = new Map();          // question_id -> { note, flagged_by, created_at }
let mwOrigFlagsCache = null;               // { at, flags } — the table read, briefly cached
let mwOrigFlagsWarned = false;
const MW_FLAG_ID = /^[A-Za-z0-9_-]{1,80}$/;
async function readMwOrigFlags() {
  if (mwOrigFlagsCache && Date.now() - mwOrigFlagsCache.at < 60000) return mwOrigFlagsCache;
  const flags = {};
  let stored = false;
  if (supabase) {
    const { data, error } = await supabase.from('mw_concise_original_flags').select('question_id, note').limit(5000);
    if (!error) { stored = true; for (const r of data || []) flags[r.question_id] = r.note || ''; }
    else if (!mwOrigFlagsWarned) { mwOrigFlagsWarned = true; console.warn(`[mw-original-flags] ${error.message} — run mw-concise-original-flags-migration.sql`); }
  }
  if (!stored) for (const [id, f] of mwOrigFlagsMem) flags[id] = f.note || '';
  mwOrigFlagsCache = { at: Date.now(), flags, stored };
  return mwOrigFlagsCache;
}

app.get('/api/mw-concise/original-flags', async (req, res) => {
  try {
    const { flags, stored } = await readMwOrigFlags();
    res.json({ flags, stored });
  } catch (err) {
    console.warn('[mw-original-flags] read failed —', err.message);
    res.json({ flags: {}, stored: false });
  }
});

app.post('/api/mw-concise/original-flags', moderatorAuth, async (req, res) => {
  const questionId = String(req.body?.question_id || '');
  const flagged = req.body?.flagged !== false;
  const note = clip(String(req.body?.note || '').trim(), 300) || null;
  if (!MW_FLAG_ID.test(questionId)) return res.status(400).json({ error: 'Which question?' });
  const by = req.moderator?.userId || req.moderator?.via || null;
  if (flagged) mwOrigFlagsMem.set(questionId, { note, flagged_by: by, created_at: new Date().toISOString() });
  else mwOrigFlagsMem.delete(questionId);
  let stored = false;
  if (supabase) {
    const { error } = flagged
      ? await supabase.from('mw_concise_original_flags').upsert(
        { question_id: questionId, note, flagged_by: by ? String(by) : null, created_at: new Date().toISOString() },
        { onConflict: 'question_id' })
      : await supabase.from('mw_concise_original_flags').delete().eq('question_id', questionId);
    if (!error) stored = true;
    else console.warn('[mw-original-flags] save failed —', error.message);
  }
  mwOrigFlagsCache = null;
  res.json({ ok: true, stored });
});

// The question ids this user has reported and are not fixed yet, so a set
// does not hand the same broken question straight back to them.
async function openIssueIdsFor(userId, bank) {
  const ids = new Set();
  for (const i of recentQuestionIssues) if (i.bank === bank && i.user_id === userId && !i.resolved) ids.add(i.question_id);
  if (supabase && userId) {
    const { data, error } = await supabase.from('question_issues').select('question_id')
      .eq('bank', bank).eq('user_id', userId).eq('resolved', false).limit(2000);
    if (!error) for (const r of data || []) ids.add(r.question_id);
  }
  return ids;
}

// ── Review queue + role management (OWNER ONLY — the admin password) ──────────
// Deliberately adminAuth, not moderatorFrom: a moderator can take a question out
// of play, but only the owner decides what happens to it next, and only the
// owner can hand out the flag.

// One review queue across all three question tables — a moderator can pull
// from any of them (main bank, Journey levels, Journey bosses), so the owner
// needs one place to see and undo all of it, not three.
const RETIRE_SOURCES = {
  main:    { table: 'questions',         cols: 'id, question_id, question, category, difficulty, retired_at, retired_by, retired_reason' },
  journey: { table: 'journey_questions', cols: 'id, question, retired_at, retired_by, retired_reason' },
  boss:    { table: 'boss_questions',    cols: 'id, question, subject, boss_key, retired_at, retired_by, retired_reason' },
};

app.get('/admin/retired-questions', adminAuth, async (req, res) => {
  if (!supabase) return res.json({ questions: [] });
  try {
    const rows = [];
    for (const [source, { table, cols }] of Object.entries(RETIRE_SOURCES)) {
      const { data, error } = await supabase.from(table).select(cols).not('retired_at', 'is', null);
      // A table missing its retired_at column (migration not run for that
      // table yet) contributes nothing rather than failing the whole queue.
      if (error) { if (!isMissingColumn(error)) console.warn(`[/admin/retired-questions] ${table} —`, error.message); continue; }
      for (const r of (data || [])) rows.push({ ...r, source });
    }
    rows.sort((a, b) => new Date(b.retired_at) - new Date(a.retired_at));

    // Attach who retired each one, in a single bounded lookup across all sources.
    const ids = [...new Set(rows.map(r => r.retired_by).filter(Boolean))];
    let names = {};
    if (ids.length) {
      const { data: users } = await supabase.from('users').select('id, username').in('id', ids);
      names = Object.fromEntries((users || []).map(u => [u.id, u.username]));
    }
    res.json({ questions: rows.map(r => ({ ...r, retired_by_name: names[r.retired_by] || (r.retired_by ? 'Unknown' : 'Owner') })) });
  } catch (err) {
    console.warn('[/admin/retired-questions] unavailable —', err.message);
    res.json({ questions: [] });
  }
});

/** Put a retired question back into circulation. ?source=main|journey|boss (default main). */
app.post('/admin/retired-questions/:id/restore', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Unavailable' });
  const source = RETIRE_SOURCES[req.query.source] ? req.query.source : 'main';
  try {
    const { error } = await supabase
      .from(RETIRE_SOURCES[source].table)
      .update({ retired_at: null, retired_by: null, retired_reason: null })
      .eq('id', req.params.id);
    if (error) throw error;
    if (source === 'main') await forceRefreshQuestions();   // back into the served bank
    // journey/boss are read live per-request, not cached — nothing to refresh.
    res.json({ ok: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/admin/users', adminAuth, async (req, res) => {
  if (!supabase) return res.json({ users: [] });
  const q = (req.query.q || '').toString().trim();
  try {
    let query = supabase.from('users').select('id, username, email, is_admin').order('username');
    if (q) query = query.ilike('username', `%${q}%`);
    const { data, error } = await query.limit(50);
    if (error) throw error;
    res.json({ users: data || [] });
  } catch (err) {
    // Most likely the is_admin column does not exist yet.
    console.warn('[/admin/users] unavailable —', err.message);
    res.status(500).json({ error: err.message, users: [] });
  }
});

/** Grant or revoke the moderator flag. Owner only. */
app.put('/admin/users/:id/admin', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Unavailable' });
  const isAdmin = !!req.body?.is_admin;
  try {
    const { data, error } = await supabase
      .from('users').update({ is_admin: isAdmin }).eq('id', req.params.id)
      .select('id, username, is_admin').maybeSingle();
    if (error) throw error;
    if (!data) return res.status(404).json({ error: 'User not found' });
    console.log(`[permissions] ${data.username} is_admin=${data.is_admin}`);
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Get question counts per topic (for Training Grounds topic selection)
app.get('/api/questions/counts', (req, res) => {
  try {
    const { subject, difficulty } = req.query;
    let questions = questionBank;

    // Filter by difficulty if provided
    if (difficulty) {
      questions = questions.filter(q => q.difficulty === difficulty);
    }

    // Filter by subject if provided
    if (subject) {
      questions = questions.filter(q => q.subject === subject);
    }

    // Count questions per topic_id
    const counts = {};
    questions.forEach(q => {
      if (q.topic_id) {
        counts[q.topic_id] = (counts[q.topic_id] || 0) + 1;
      }
    });

    res.json(counts);
  } catch (e) {
    console.error('[GET /api/questions/counts] error:', e);
    res.status(500).json({});
  }
});

app.get('/api/questions', async (req, res) => {
  const subject    = (req.query.subject || 'all').toLowerCase();
  const difficulty = req.query.difficulty; // STRICT: never fall back to different difficulty
  const towerFloor = parseInt(req.query.tower_floor);
  const topicId    = req.query.topic_id;
  const groupId    = req.query.group_id;

  // Training Grounds "study whole folder": gather questions from every topic in the
  // group AND — for a top-level group — all its one-level sub-groups' topics. Studying
  // a sub-group (no children) naturally resolves to just its own topics. STRICT difficulty.
  if (groupId) {
    if (!supabase) return res.json({ questions: [], empty: true, message: 'Folders unavailable.' });
    try {
      const { data: childGroups } = await supabase
        .from('topic_groups').select('id').eq('parent_group_id', groupId);
      const groupIds = [groupId, ...((childGroups || []).map(g => g.id))];
      const { data: topicRows } = await supabase
        .from('topics').select('id').in('group_id', groupIds);
      const topicIds = new Set((topicRows || []).map(t => t.id));
      let pool = questionBank.filter(q => topicIds.has(q.topic_id));
      if (difficulty) pool = pool.filter(q => q.difficulty === difficulty);
      if (pool.length === 0) {
        return res.json({ questions: [], empty: true, message: `No ${difficulty || 'any'} questions found for this folder.` });
      }
      return res.json({ questions: shuffle(pool), empty: false });
    } catch (e) {
      console.error('[/api/questions] group fetch error:', e.message);
      return res.json({ questions: [], empty: true, message: 'Failed to load folder questions.' });
    }
  }

  // Training Grounds: filter by topic_id AND difficulty (STRICT - no fallback)
  if (topicId) {
    let topicPool = questionBank.filter(q => q.topic_id === topicId);

    // STRICT difficulty filtering - never fall back
    if (difficulty) {
      topicPool = topicPool.filter(q => q.difficulty === difficulty);
    }

    // If no questions found, return empty with message - DO NOT fallback
    if (topicPool.length === 0) {
      return res.json({
        questions: [],
        empty: true,
        message: `No ${difficulty || 'any'} questions found for this topic.`
      });
    }

    return res.json({ questions: shuffle(topicPool), empty: false });
  }

  if (!isNaN(towerFloor) && towerFloor >= 1 && towerFloor <= 100) {
    const zoneNum   = Math.ceil(towerFloor / 10);
    const zoneStart = (zoneNum - 1) * 10 + 1;
    const zoneEnd   = zoneNum * 10;
    let towerPool = questionBank.filter(q =>
      Array.isArray(q.game_modes) && q.game_modes.includes('tower') &&
      q.tower_floor >= zoneStart && q.tower_floor <= zoneEnd
    );

    // Apply difficulty filter if provided
    if (difficulty) {
      towerPool = towerPool.filter(q => q.difficulty === difficulty);
    }

    if (towerPool.length >= 3) {
      return res.json({ questions: shuffle(towerPool), empty: false });
    }
    // Fallback for tower when no zone questions exist
    const fallback = subject === 'all' ? questionBank : questionBank.filter(q => q.subject === subject);
    return res.json({ questions: shuffle(fallback.length >= 5 ? fallback : questionBank), empty: false });
  }

  // Regular subject-based questions with difficulty filter
  let pool = subject === 'all'
    ? questionBank
    : questionBank.filter(q => q.subject === subject);

  // STRICT difficulty filtering
  if (difficulty) {
    pool = pool.filter(q => q.difficulty === difficulty);

    // If no questions found, return empty
    if (pool.length === 0) {
      return res.json({
        questions: [],
        empty: true,
        message: `No ${difficulty} questions found for ${subject}.`
      });
    }
  }

  res.json({ questions: shuffle(pool.length >= 5 ? pool : questionBank), empty: false });
});

// ── Clinical Dungeon ────────────────────────────────────────────────────────────
// The arena (client/public/clinical-dungeon/arena) is a static page with its
// own battle engine. It asks here for a deck in its own compact shape:
// { d: easy|medium|hard, q, o: [options], a: index of the answer, why }.
// Only plain text questions: the arena has no room for pictures or audio.
// `system` is one of the fifteen system ids (cardio, pulm, ...: see
// MEDATHON_SYSTEMS) or a bank subject; empty means every subject.
// Short questions written for the Clinical Dungeon, by system (server/cddungeon).
// [difficulty, stem, [correct, ...distractors], why]; options are shuffled per deal.
const CD_BANKS = { neuro: require('./cddungeon/neuro') };
function clinicalDungeonOwn(sysId) {
  const ids = sysId ? (CD_BANKS[sysId] ? [sysId] : []) : Object.keys(CD_BANKS);
  const out = [];
  for (const id of ids) {
    CD_BANKS[id].forEach(([d, q, opts, why], i) => {
      const o = shuffle(opts.slice());
      out.push({ id: 'cd-' + id + '-' + i, d, q, o, a: o.indexOf(opts[0]), why });
    });
  }
  return out;
}

function clinicalDungeonDeck(system, n) {
  const want = medathonSubjectKey(system);
  const count = Math.min(150, Math.max(10, n || 80));
  // a system with its own Clinical Dungeon set plays only those short questions
  if (CD_BANKS[want]) return shuffle(clinicalDungeonOwn(want)).slice(0, count);
  const sysDef = MEDATHON_SYSTEMS.find((s) => s.id === want);
  const subjects = sysDef ? sysDef.subjects.map(medathonSubjectKey) : want ? [want] : null;
  const plain = (t) => String(t || '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
  const brief = (t) => {
    const s = plain(t);
    if (s.length <= 420) return s;
    const cut = s.slice(0, 420), dot = cut.lastIndexOf('. ');
    return (dot > 200 ? cut.slice(0, dot + 1) : cut.replace(/\s+\S*$/, '') + '…');
  };
  const build = (subs) => {
    const deck = [];
    for (const q of questionBank) {
      if ((q.question_type || 'mcq') !== 'mcq' || q.buzz_type) continue;
      if (q.image_url || q.stem_images || q.option_images || q.stem_audio_url) continue;
      if (subs && !subs.includes(medathonSubjectKey(q.subject))) continue;
      const o = Array.isArray(q.options) ? q.options.map(plain) : [];
      if (o.length < 4 || o.length > 5 || o.some((x) => !x)) continue;
      const c = String(q.correct || '').trim();
      const a = /^[A-E]$/i.test(c) ? c.toUpperCase().charCodeAt(0) - 65 : o.indexOf(plain(c));
      if (!(a >= 0 && a < o.length)) continue;
      const text = plain(q.question);
      if (text.length < 12) continue;
      const d = ['easy', 'medium', 'hard'].includes(q.difficulty) ? q.difficulty : 'medium';
      deck.push({ id: q.id, d, q: text, o, a, why: brief(q.explanation) });
    }
    return deck;
  };
  let deck = build(subjects);
  // a system with too few plain-text questions falls back to the whole bank
  if (subjects && deck.length < 10) deck = build(null);
  if (!subjects) deck = deck.concat(clinicalDungeonOwn(''));
  return shuffle(deck).slice(0, count);
}

app.get('/api/clinical-dungeon/questions', (req, res) => {
  res.json({ questions: clinicalDungeonDeck(String(req.query.system || ''), parseInt(req.query.n, 10) || 80) });
});

// Rooms, matchmaking, character select and the battle relay (socket events cd:*)
require('./clinicalDungeon')(io, { makeDeck: clinicalDungeonDeck });

// ── Explanation Highlights (stage 1: per-user / private) ────────────────────────
// Highlights anchor to VISIBLE-TEXT character offsets (see client
// explanationHighlights.js). Stage 2 will add scope='official' (admin/developer
// mode) — the handlers below are structured so that path drops in cleanly.

const HL_COLORS  = ['yellow', 'green', 'pink', 'blue', 'purple'];
const HL_REGIONS = ['explanation', 'why_wrong', 'question'];
const HL_FORMATS = ['bold', 'italic'];

// GET — soft auth. A logged-in user gets their own ('user') highlights for the
// question; the query also pulls scope='official' so stage 2 is forward-ready.
// Guests / errors / missing table → [] (graceful degrade).
app.get('/api/questions/:questionId/highlights', async (req, res) => {
  if (!supabase) return res.json({ highlights: [] });
  const { questionId } = req.params;
  let userId = null;
  const auth = req.headers.authorization;
  if (auth?.startsWith('Bearer ')) {
    const decoded = verifyToken(auth.slice(7));
    if (decoded) userId = decoded.userId;
  }
  try {
    let query = supabase.from('explanation_highlights').select('*').eq('question_id', questionId);
    if (userId) {
      query = query.or(`scope.eq.official,and(scope.eq.user,user_id.eq.${userId})`);
    } else {
      query = query.eq('scope', 'official');
    }
    const { data, error } = await query;
    if (error) {
      console.error('[GET highlights]', error.message);
      return res.json({ highlights: [] }); // e.g. table not yet created
    }
    res.json({ highlights: data || [] });
  } catch (e) {
    console.error('[GET highlights]', e.message);
    res.json({ highlights: [] });
  }
});

// POST — dual auth. scope='official' requires a valid admin password header
// (developer mode); scope='user' requires a valid JWT. Server is the ONLY gate —
// client-supplied scope is never trusted, and a forged 'official' without the admin
// header is rejected 403 (never silently downgraded).
app.post('/api/questions/:questionId/highlights', async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Highlights unavailable' });
  const { questionId } = req.params;
  const {
    start_offset, end_offset, color = null, format = null,
    region = 'explanation', scope = 'user', quote = null, prefix = null, suffix = null,
  } = req.body || {};

  if (!Number.isInteger(start_offset) || !Number.isInteger(end_offset) ||
      start_offset < 0 || end_offset <= start_offset) {
    return res.status(400).json({ error: 'Invalid offsets' });
  }
  if (!HL_REGIONS.includes(region)) return res.status(400).json({ error: 'Invalid region' });
  // A row is EITHER a colour highlight OR a bold/italic format span (mirrors the DB
  // color-XOR-format constraint).
  const hasColor  = color  != null;
  const hasFormat = format != null;
  if (hasColor === hasFormat) return res.status(400).json({ error: 'Provide exactly one of color or format' });
  if (hasColor  && !HL_COLORS.includes(color))   return res.status(400).json({ error: 'Invalid color' });
  if (hasFormat && !HL_FORMATS.includes(format)) return res.status(400).json({ error: 'Invalid format' });

  // Owner password OR a user carrying the moderator flag — official highlights
  // are one of the two powers that flag grants.
  const isAdmin = (await moderatorFrom(req)).ok;
  const auth = req.headers.authorization;
  const decoded = auth?.startsWith('Bearer ') ? verifyToken(auth.slice(7)) : null;

  // Official-only paths (server is the ONLY gate): format spans, and question-region
  // hints. Everything else follows the existing user/official colour logic.
  const mustBeOfficial = hasFormat || region === 'question';
  const effScope = mustBeOfficial ? 'official' : scope;

  let rowScope, rowUserId;
  if (effScope === 'official') {
    if (!isAdmin) return res.status(403).json({ error: 'Official content requires admin (developer mode)' });
    rowScope = 'official';
    rowUserId = null;
  } else if (effScope === 'user') {
    if (!decoded) return res.status(401).json({ error: 'Unauthorized' });
    rowScope = 'user';
    rowUserId = decoded.userId;
  } else {
    return res.status(400).json({ error: 'Invalid scope' });
  }

  try {
    const { data, error } = await supabase
      .from('explanation_highlights')
      .insert({
        question_id: questionId,
        region,
        scope: rowScope,
        user_id: rowUserId,
        start_offset,
        end_offset,
        color:  hasColor  ? color  : null,
        format: hasFormat ? format : null,
        quote:  quote  != null ? String(quote).slice(0, 2000) : null,
        prefix: prefix != null ? String(prefix).slice(0, 200) : null,
        suffix: suffix != null ? String(suffix).slice(0, 200) : null,
      })
      .select()
      .single();
    if (error) {
      // Surface the real Postgres reason (don't swallow it). e.g. a format span hits
      // a not-null/XOR constraint on `color` if the migration's
      // `ALTER COLUMN color DROP NOT NULL` wasn't applied.
      console.error('[POST highlights] insert failed:', error.code || '', error.message, error.details || '', error.hint || '');
      return res.status(500).json({ error: 'Failed to save highlight', detail: error.message, code: error.code });
    }
    res.json({ highlight: data });
  } catch (e) {
    console.error('[POST highlights]', e.message);
    res.status(500).json({ error: 'Failed to save highlight', detail: e.message });
  }
});

// DELETE — dual auth. Own 'user' highlight (JWT match) OR any 'official' highlight
// (valid admin header). Anything else → 403.
app.delete('/api/questions/:questionId/highlights/:id', async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Highlights unavailable' });
  const { id } = req.params;
  // Owner password OR a user carrying the moderator flag — official highlights
  // are one of the two powers that flag grants.
  const isAdmin = (await moderatorFrom(req)).ok;
  const auth = req.headers.authorization;
  const decoded = auth?.startsWith('Bearer ') ? verifyToken(auth.slice(7)) : null;
  try {
    const { data: row, error: fErr } = await supabase
      .from('explanation_highlights').select('*').eq('id', id).single();
    if (fErr || !row) return res.status(404).json({ error: 'Not found' });

    const canDelete =
      (row.scope === 'user' && decoded && row.user_id === decoded.userId) ||
      (row.scope === 'official' && isAdmin);
    if (!canDelete) return res.status(403).json({ error: 'Forbidden' });

    const { error } = await supabase.from('explanation_highlights').delete().eq('id', id);
    if (error) return res.status(500).json({ error: 'Failed to delete highlight' });
    res.json({ success: true });
  } catch (e) {
    console.error('[DELETE highlights]', e.message);
    res.status(500).json({ error: 'Failed to delete highlight' });
  }
});

// ── AnKing Mode Questions ──────────────────────────────────────────────────────

app.get('/api/questions/anking', async (req, res) => {
  try {
    const { subject, deck, limit = 20 } = req.query;

    // Filter from in-memory question bank for AnKing cards
    let ankingCards = questionBank.filter(q =>
      q.source === 'anki_import' ||
      (Array.isArray(q.game_modes) && q.game_modes.includes('anking'))
    );

    if (subject && subject !== 'all') {
      ankingCards = ankingCards.filter(q => q.subject === subject);
    }

    if (deck) {
      ankingCards = ankingCards.filter(q => q.topic === deck);
    }

    // Shuffle and limit
    const shuffled = shuffle(ankingCards);
    const limited = shuffled.slice(0, parseInt(limit));

    res.json(limited);
  } catch(e) {
    console.error('[GET /api/questions/anking] error:', e);
    res.status(500).json([]);
  }
});

// ── AnKing Admin API ───────────────────────────────────────────────────────────

// GET AnKing questions with pagination/search/filter
app.get('/api/admin/anking/questions', adminAuth, async (req, res) => {
  if (!supabase) return res.json({ questions: [], total: 0, subjects: [] });
  try {
    const { page = 1, limit = 20, subject, q } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);

    let query = supabase
      .from('questions')
      .select('*', { count: 'exact' })
      .eq('source', 'anki_import')
      .order('created_at', { ascending: false })
      .range(offset, offset + parseInt(limit) - 1);

    if (subject) query = query.eq('category', subject);
    if (q) query = query.ilike('question', `%${q}%`);

    const { data, count, error } = await query;
    if (error) throw error;

    // Get unique subjects
    const { data: subjectData } = await supabase
      .from('questions')
      .select('category')
      .eq('source', 'anki_import')
      .not('category', 'is', null);

    const subjects = [...new Set(subjectData?.map(s => s.category).filter(Boolean))].sort();

    res.json({ questions: data || [], total: count || 0, subjects });
  } catch(e) {
    console.error('[GET /api/admin/anking/questions] error:', e);
    res.status(500).json({ questions: [], total: 0, subjects: [] });
  }
});

// PUT update AnKing question
app.put('/api/admin/anking/questions/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ success: false, error: 'Supabase not configured' });
  try {
    const { id } = req.params;
    const { question, correct, explanation, category, difficulty } = req.body;
    const { error } = await supabase
      .from('questions')
      .update({ question, correct, explanation, category, difficulty })
      .eq('id', id);
    if (error) throw error;

    // Update in-memory cache
    const idx = questionBank.findIndex(q => q._supabase_id === id || q.id === id);
    if (idx !== -1) {
      questionBank[idx] = { ...questionBank[idx], question, correct, explanation, category, difficulty };
    }

    res.json({ success: true });
  } catch(e) {
    console.error('[PUT /api/admin/anking/questions/:id] error:', e);
    res.status(500).json({ success: false, error: e.message });
  }
});

// DELETE single AnKing question
app.delete('/api/admin/anking/questions/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ success: false, error: 'Supabase not configured' });
  try {
    const { id } = req.params;
    if (id === 'all') {
      // Delete all AnKing questions
      const { data, error } = await supabase
        .from('questions')
        .delete()
        .eq('source', 'anki_import')
        .select('id');
      if (error) throw error;

      // Remove from in-memory cache
      questionBank = questionBank.filter(q => q.source !== 'anki_import');

      res.json({ success: true, deleted: data?.length || 0 });
    } else {
      // Delete single question
      const { error } = await supabase.from('questions').delete().eq('id', id);
      if (error) throw error;

      // Remove from in-memory cache
      questionBank = questionBank.filter(q => q._supabase_id !== id && q.id !== id);

      res.json({ success: true });
    }
  } catch(e) {
    console.error('[DELETE /api/admin/anking/questions/:id] error:', e);
    res.status(500).json({ success: false, error: e.message });
  }
});

// DELETE all AnKing questions
app.delete('/api/admin/anking/questions/all', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ success: false, error: 'Supabase not configured' });
  try {
    const { data, error } = await supabase
      .from('questions')
      .delete()
      .eq('source', 'anki_import')
      .select('id');
    if (error) throw error;

    // Remove from in-memory cache
    questionBank = questionBank.filter(q => q.source !== 'anki_import');

    res.json({ success: true, deleted: data?.length || 0 });
  } catch(e) {
    console.error('[DELETE /api/admin/anking/questions/all] error:', e);
    res.status(500).json({ success: false, error: e.message });
  }
});

// GET AnKing stats
app.get('/api/admin/anking/stats', adminAuth, async (req, res) => {
  if (!supabase) return res.json({ total: 0, easy: 0, hard: 0, subjects: [], topics: [] });
  try {
    const { count: total } = await supabase
      .from('questions')
      .select('*', { count: 'exact', head: true })
      .eq('source', 'anki_import');

    const { count: easy } = await supabase
      .from('questions')
      .select('*', { count: 'exact', head: true })
      .eq('source', 'anki_import')
      .eq('difficulty', 'easy');

    const { count: hard } = await supabase
      .from('questions')
      .select('*', { count: 'exact', head: true })
      .eq('source', 'anki_import')
      .eq('difficulty', 'hard');

    const { data: subjectData } = await supabase
      .from('questions')
      .select('category')
      .eq('source', 'anki_import')
      .not('category', 'is', null);

    const { data: topicData } = await supabase
      .from('questions')
      .select('topic_id')
      .eq('source', 'anki_import')
      .not('topic_id', 'is', null);

    // Count by subject
    const subjectCounts = {};
    subjectData?.forEach(q => {
      if (q.category) subjectCounts[q.category] = (subjectCounts[q.category] || 0) + 1;
    });
    const subjects = Object.entries(subjectCounts)
      .map(([subject, count]) => ({ subject, count }))
      .sort((a, b) => b.count - a.count);

    const uniqueTopics = [...new Set(topicData?.map(t => t.topic_id).filter(Boolean))];

    res.json({ total, easy, hard, subjects, topics: uniqueTopics.map(t => ({ topic: t })) });
  } catch(e) {
    console.error('[GET /api/admin/anking/stats] error:', e);
    res.status(500).json({ total: 0, easy: 0, hard: 0, subjects: [], topics: [] });
  }
});

// ── AnKing Spaced Repetition ───────────────────────────────────────────────────
// Scheduling maths lives in ./ankingScheduler.js as a pure function so it can be
// unit-tested without a database. These endpoints only do I/O around it.

// `topic` rides along with `subject`: a batch now interleaves topics, so a card
// has to be able to say which one it came from.
const ANKING_CARD_FIELDS =
  'id, anki_note_id, card_type, cloze_ordinal, question_html, answer_html, extra_html, ' +
  'mcq_options, mcq_correct_letter, subject, topic, difficulty, media_keys';

/**
 * The date to treat as "today", preferring the client's own local date.
 *
 * Server UTC is the wrong boundary for anything a student experiences as a day:
 * at 00:09 BST the server is still on yesterday's date, so a card introduced at
 * 13:10 UTC yesterday would keep eating today's allowance. Same convention (and
 * same ±1 day plausibility guard) as /api/study-time — a claimed date is only
 * honoured if it is within one day of server UTC, so a forged value cannot
 * unlock an unlimited number of new cards by jumping to a distant date.
 */
function resolveLocalDate(claimed, now = new Date()) {
  const utcToday = ankingScheduler.toDateString(now);
  const c = (claimed ?? '').toString();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(c)) return utcToday;
  const diffMs = Math.abs(Date.parse(`${c}T00:00:00Z`) - Date.parse(`${utcToday}T00:00:00Z`));
  return diffMs <= 24 * 60 * 60 * 1000 ? c : utcToday;
}

/**
 * The UTC instant at which the user's own day began.
 *
 * study_time_daily only ever needs the date LABEL, so resolveLocalDate is the
 * whole story there. A daily allowance needs a WINDOW, and the label alone
 * cannot locate one: "2026-07-30" begins at 23:00Z on the 29th in BST and at
 * 10:00Z on the 29th in UTC+14. So the client sends its getTimezoneOffset()
 * alongside the date and the pair pins the instant exactly.
 *
 * Guarded like resolveLocalDate: the day must have actually begun, and no more
 * than about 25 hours ago, so a skewed clock or a garbled param cannot park the
 * window somewhere absurd. Anything missing or implausible falls back to server
 * UTC midnight. This is a plausibility check, not a security boundary — the
 * allowance is a study aid, and a user determined to forge the pair is only
 * granting themselves more of their own flashcards.
 */
function resolveDayStart(claimedDate, claimedOffsetMin, now = new Date()) {
  const utcMidnight = `${ankingScheduler.toDateString(now)}T00:00:00.000Z`;
  const date = (claimedDate ?? '').toString();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return utcMidnight;

  // getTimezoneOffset() is the minutes to ADD to local time to reach UTC, so BST
  // reports -60. Real zones span -840..+720; treat anything else as absent.
  const off = Number(claimedOffsetMin);
  if (!Number.isFinite(off) || Math.abs(off) > 840) return utcMidnight;

  const startMs = Date.parse(`${date}T00:00:00Z`) + off * 60000;
  if (!Number.isFinite(startMs)) return utcMidnight;
  const age = now.getTime() - startMs;
  if (age < 0 || age > 25 * 60 * 60 * 1000) return utcMidnight;
  return new Date(startMs).toISOString();
}

/**
 * How many cards the user saw for the FIRST time today, within one scope.
 *
 * The allowance is scoped to whatever filter the user is actually looking at,
 * because a global count made the limit behave like a bug: 20 cards of
 * cardiology/Physiology emptied every one of the other 88 topics for the rest of
 * the day, each of which then claimed to be "all caught up" while holding
 * thousands of untouched cards. `subject`/`topic` narrow the count exactly as
 * they narrow the batch; both null is the unfiltered All Subjects scope, which
 * is just this same function with nothing to narrow by.
 *
 * Exact, not approximate: a card counts as "introduced today" only if it has a
 * log entry today AND no log entry before today. Two queries — today's card_ids,
 * then which of those were seen earlier — rather than a MIN(reviewed_at) group-by,
 * which PostgREST cannot express. Scoping rides on the same embedded !inner join
 * the due query uses, so the database does the filtering.
 *
 * `dayStart` is the UTC instant the user's day began (see resolveDayStart), so
 * the boundary is the student's own midnight rather than the server's. The window
 * is open-ended — `>= dayStart`, no upper bound — because nothing is logged in
 * the future, so an accurate claim counts exactly that day while a stale one
 * widens the window and OVER-counts. That withholds cards rather than handing out
 * extra ones, which is the safe direction for a limit to fail in.
 */
async function ankingNewCardsSeenToday(userId, opts = {}) {
  const {
    subject = null,
    topic = null,
    dayStart = `${ankingScheduler.toDateString(new Date())}T00:00:00.000Z`,
  } = opts;
  // Only narrow through the join when there is something to narrow by: the
  // unfiltered scope must not pay for an !inner join it does not need.
  const scoped = Boolean(subject);
  const select = scoped ? 'card_id, anking_cards!inner(subject, topic)' : 'card_id';

  // Page: a heavy session can exceed PostgREST's 1000-row default cap.
  const todayIds = new Set();
  for (let from = 0; ; from += 1000) {
    let q = supabase
      .from('anking_review_log')
      .select(select)
      .eq('user_id', userId)
      .gte('reviewed_at', dayStart)
      .range(from, from + 999);
    if (subject) q = q.eq('anking_cards.subject', subject);
    if (topic) q = q.eq('anking_cards.topic', topic);

    const { data, error } = await q;
    if (error) throw error;
    if (!data.length) break;
    for (const r of data) todayIds.add(r.card_id);
    if (data.length < 1000) break;
  }
  if (todayIds.size === 0) return 0;

  // Of those, which were already seen before today? Chunked to keep the URL sane.
  // No scope filter needed here: these ids are already inside the scope, and an
  // earlier review of one of them counts wherever it happened.
  const ids = [...todayIds];
  const seenBefore = new Set();
  for (let i = 0; i < ids.length; i += 100) {
    const chunk = ids.slice(i, i + 100);
    const { data, error } = await supabase
      .from('anking_review_log')
      .select('card_id')
      .eq('user_id', userId)
      .lt('reviewed_at', dayStart)
      .in('card_id', chunk);
    if (error) throw error;
    for (const r of data) seenBefore.add(r.card_id);
  }
  return ids.filter((id) => !seenBefore.has(id)).length;
}

/**
 * Cards this user has never rated, in a stable order, up to `limit`.
 *
 * PostgREST has no NOT EXISTS, and a NOT IN over a user's whole history would be
 * unbounded. Instead: walk anking_cards in a deterministic order, and for each
 * page ask which of those ids already have a state row. Since limit <= 20, this
 * settles in a page or two for a new user and degrades gracefully for a veteran.
 *
 * `columns` lets the round-robin path scan with four cheap columns instead of
 * dragging every card's question/answer HTML across the wire.
 */
async function ankingScanNewCards(userId, limit, subject, opts = {}) {
  const { topic = null, columns = ANKING_CARD_FIELDS, maxPages = 60 } = opts;
  const out = [];
  const PAGE = 200;
  for (let page = 0; page < maxPages && out.length < limit; page++) {
    let q = supabase
      .from('anking_cards')
      .select(columns)
      // Deterministic so the sequence is stable across requests.
      .order('anki_note_id', { ascending: true })
      .order('cloze_ordinal', { ascending: true })
      .order('id', { ascending: true })
      .range(page * PAGE, page * PAGE + PAGE - 1);
    if (subject) q = q.eq('subject', subject);
    // Only ever combined with a subject; see the due-cards handler.
    if (topic) q = q.eq('topic', topic);

    const { data, error } = await q;
    if (error) throw error;
    if (!data.length) break;

    const { data: states, error: sErr } = await supabase
      .from('anking_review_state')
      .select('card_id')
      .eq('user_id', userId)
      .in('card_id', data.map((c) => c.id));
    if (sErr) throw sErr;

    const seen = new Set((states || []).map((s) => s.card_id));
    for (const c of data) {
      if (seen.has(c.id)) continue;
      out.push(c);
      if (out.length >= limit) break;
    }
    if (data.length < PAGE) break; // ran out of cards
  }
  return out;
}

// Enough to walk any single subject end to end: the largest (microbiology,
// ~4.7k cards) is 24 pages of 200, so a subject can never be truncated early.
const ANKING_SUBJECT_MAX_PAGES = 25;

/** The cheap columns the interleave scans with; winners are hydrated after. */
const ANKING_QUEUE_FIELDS = 'id, anki_note_id, cloze_ordinal, subject, topic';

/**
 * Deal one card from each queue in rotation until the batch is full, then
 * hydrate the winners.
 *
 * `scanFor(bucket)` returns that bucket's unreviewed cards, note-id ordered.
 * Nothing here knows what a bucket is — subjects and topics both use it.
 */
async function ankingDealRoundRobin(limit, buckets, scanFor) {
  const queues = await Promise.all(buckets.map(scanFor));

  const picked = [];
  for (let round = 0; picked.length < limit; round++) {
    let dealt = false;
    for (const queue of queues) {
      if (round >= queue.length) continue;
      picked.push(queue[round]);
      dealt = true;
      if (picked.length >= limit) break;
    }
    if (!dealt) break; // every queue exhausted
  }
  if (!picked.length) return [];

  // Hydrate the ~20 winners, then restore the round-robin order (`in` does not
  // preserve the order of the id list).
  const byId = new Map();
  const ids = picked.map((c) => c.id);
  for (let i = 0; i < ids.length; i += 100) {
    const { data, error } = await supabase
      .from('anking_cards')
      .select(ANKING_CARD_FIELDS)
      .in('id', ids.slice(i, i + 100));
    if (error) throw error;
    for (const c of data) byId.set(c.id, c);
  }
  return picked.map((c) => byId.get(c.id)).filter(Boolean);
}

/**
 * New cards for the "All Subjects" case, interleaved round-robin across subjects.
 *
 * A straight anki_note_id walk is useless here: note ids were assigned deck by
 * deck, so the lowest ~23 in the corpus are all cardiology and a 20-card batch
 * never leaves the first deck. So build one unreviewed queue per subject (still
 * note-id ordered, so each subject's own sequence stays stable) and deal one
 * card from each in rotation.
 *
 * Deterministic per user with no stored cursor: a subject's queue head is simply
 * its lowest-note-id card that has no anking_review_state row, so the rotation
 * advances only as the user actually reviews, and repeating the request before
 * reviewing anything returns the same batch.
 */
async function ankingFetchNewCardsInterleaved(userId, limit) {
  let subjects = [];
  try {
    subjects = (await ankingSubjectsWithCards()).map((s) => s.id);
  } catch (err) {
    console.error('[anking new cards] subject list failed, falling back —', err.message);
  }
  // No usable subject list — fall back to the plain note-id walk rather than
  // returning nothing.
  if (subjects.length < 2) return ankingScanNewCards(userId, limit, null);

  return ankingDealRoundRobin(limit, subjects, (s) => ankingScanNewCards(userId, limit, s, {
    columns: ANKING_QUEUE_FIELDS,
    maxPages: ANKING_SUBJECT_MAX_PAGES,
  }));
}

/**
 * The same fix one level down: "All Topics" within a single subject.
 *
 * Note ids cluster by topic just as they cluster by subject — cardiology's
 * lowest ids are all heart-sounds cards, so a fresh 20-card batch was entirely
 * Physiology before any Pathology or Pharm appeared. One unreviewed queue per
 * topic, dealt in rotation, with the same cursor-free determinism.
 */
async function ankingFetchNewCardsByTopic(userId, limit, subject) {
  let topics = [];
  try {
    topics = (await ankingTopicsForSubject(subject)).map((t) => t.topic);
  } catch (err) {
    console.error('[anking new cards] topic list failed, falling back —', err.message);
  }
  // One topic (or none known) is just the plain walk — there is nothing to
  // rotate between.
  if (topics.length < 2) return ankingScanNewCards(userId, limit, subject);

  return ankingDealRoundRobin(limit, topics, (t) => ankingScanNewCards(userId, limit, subject, {
    topic: t,
    columns: ANKING_QUEUE_FIELDS,
    // A topic is a subset of its subject, so the subject bound covers it.
    maxPages: ANKING_SUBJECT_MAX_PAGES,
  }));
}

/**
 * New cards for a batch, at whichever granularity is left unpinned:
 *   no subject          -> rotate across subjects
 *   subject, no topic   -> rotate across that subject's topics
 *   subject and topic   -> a single queue, plain note-id order
 */
function ankingFetchNewCards(userId, limit, subject, topic = null) {
  if (!subject) return ankingFetchNewCardsInterleaved(userId, limit);
  if (!topic) return ankingFetchNewCardsByTopic(userId, limit, subject);
  return ankingScanNewCards(userId, limit, subject, { topic });
}

/**
 * Does this scope hold ANY card the user has never rated?
 *
 * Separate from the allowance, and the only way the client can tell "your 20 for
 * today are spent" from "you have genuinely finished this topic" — an empty
 * new_cards array means both. Asks for exactly one card with one cheap column,
 * so it settles in the first page for anyone who has not nearly cleared the
 * scope; no interleaving, since which card comes back does not matter.
 */
async function ankingHasUnreviewedCards(userId, subject, topic) {
  const found = await ankingScanNewCards(userId, 1, subject, { topic, columns: 'id' });
  return found.length > 0;
}

/**
 * Attach a { originalFilename -> { url, type } } map to each card.
 *
 * The imported HTML still carries ORIGINAL Anki filenames — `<img src="paste-1.jpg">`
 * and `[sound:foo.mp3]` — because those references are what the deck author wrote.
 * anking_cards.media_keys holds the corresponding storage keys, and anking_media
 * maps key -> filename + public_url. Resolving here rather than client-side keeps
 * the lookup bounded to the ~40 cards in a batch; the alternative (shipping the
 * whole 9,123-row mapping to every client) is far heavier.
 */
async function ankingResolveMedia(cards) {
  const keys = [...new Set(cards.flatMap((c) => c.media_keys || []))];
  if (!keys.length) {
    for (const c of cards) c.media = {};
    return;
  }
  const byKey = new Map();
  for (let i = 0; i < keys.length; i += 100) {
    const { data, error } = await supabase
      .from('anking_media')
      .select('filename, storage_key, public_url, media_type')
      .in('storage_key', keys.slice(i, i + 100));
    if (error) throw error;
    for (const m of data) byKey.set(m.storage_key, m);
  }
  for (const c of cards) {
    const map = {};
    for (const k of c.media_keys || []) {
      const m = byKey.get(k);
      if (m) map[m.filename] = { url: m.public_url, type: m.media_type };
    }
    c.media = map;
  }
}

/**
 * GET /api/anking/subjects
 *
 * Subjects that actually have AnKing content, with a card count each.
 *
 * Deliberately NOT /api/subjects: that table holds 22 rows, six of which
 * (anatomy, ent, genetics, haematology, ophthalmology, pathology) have zero
 * imported cards, and its `active` flag tracks the quiz modes rather than this
 * deck. Counts come from head+exact per subject — never by paging rows and
 * tallying, which silently truncates at the 1000-row cap.
 *
 * The deck is static between imports, so the result is cached in-process.
 */
let ankingSubjectCache = { at: 0, subjects: null };
const ANKING_SUBJECTS_TTL_MS = 10 * 60 * 1000;

/** Subjects that hold at least one AnKing card, biggest first. Cached; throws on failure. */
async function ankingSubjectsWithCards() {
  if (ankingSubjectCache.subjects && Date.now() - ankingSubjectCache.at < ANKING_SUBJECTS_TTL_MS) {
    return ankingSubjectCache.subjects;
  }

  const { data: rows, error } = await supabase.from('subjects').select('id, name, icon');
  if (error) throw error;

  const counted = await Promise.all((rows || []).map(async (s) => {
    const { count } = await supabase
      .from('anking_cards')
      .select('*', { count: 'exact', head: true })
      .eq('subject', s.id);
    return { id: s.id, name: s.name, icon: s.icon, count: count || 0 };
  }));

  const subjects = counted
    .filter((s) => s.count > 0)
    // Biggest first, id as tie-break so the round-robin rotation is stable.
    .sort((a, b) => b.count - a.count || a.id.localeCompare(b.id));
  ankingSubjectCache = { at: Date.now(), subjects };
  return subjects;
}

app.get('/api/anking/subjects', async (req, res) => {
  const empty = { subjects: [], total: 0 };
  if (!supabase) return res.json(empty);

  try {
    const subjects = await ankingSubjectsWithCards();
    res.json({ subjects, total: subjects.reduce((n, s) => n + s.count, 0) });
  } catch (err) {
    console.error('[/api/anking/subjects] failed —', err.message);
    res.json(empty); // fail soft: the client falls back to All Subjects
  }
});

/**
 * GET /api/anking/topics?subject=<id>
 *
 * The topics inside one subject, with a card count each, biggest first.
 * Public like /api/anking/subjects — it is deck metadata, not user data.
 *
 * Two steps, because PostgREST cannot express SELECT DISTINCT. The names are
 * discovered by paging the subject's cards (paged properly — a single request
 * stops at 1000 rows and would silently drop topics), but the COUNTS come from
 * head+exact per topic, never from tallying the scanned rows.
 *
 * Cached in-process for the same 10 minutes as subjects; the deck only changes
 * on import.
 */
const ankingTopicCache = new Map();   // subject -> { at, topics }

async function ankingTopicsForSubject(subject) {
  const hit = ankingTopicCache.get(subject);
  if (hit && Date.now() - hit.at < ANKING_SUBJECTS_TTL_MS) return hit.topics;

  // (a) Discover the distinct names.
  const names = new Set();
  for (let from = 0; ; from += 1000) {
    const { data, error } = await supabase
      .from('anking_cards')
      .select('topic')
      .eq('subject', subject)
      .order('id', { ascending: true })
      .range(from, from + 999);
    if (error) throw error;
    for (const r of data) if (r.topic) names.add(r.topic);
    if (data.length < 1000) break;
  }

  // (b) Authoritative count per name.
  const counted = await Promise.all([...names].map(async (topic) => {
    const { count, error } = await supabase
      .from('anking_cards')
      .select('*', { count: 'exact', head: true })
      .eq('subject', subject)
      .eq('topic', topic);
    if (error) throw error;
    return { topic, count: count || 0 };
  }));

  const topics = counted
    .filter((t) => t.count > 0)
    // Biggest first, name as tie-break so the order is stable between requests.
    .sort((a, b) => b.count - a.count || a.topic.localeCompare(b.topic));
  ankingTopicCache.set(subject, { at: Date.now(), topics });
  return topics;
}

app.get('/api/anking/topics', async (req, res) => {
  const empty = { topics: [], total: 0 };
  if (!supabase) return res.json(empty);

  const subject = (req.query.subject || '').toString().trim();
  if (!subject) return res.json(empty);   // no subject, no topic list

  try {
    const topics = await ankingTopicsForSubject(subject);
    res.json({ subject, topics, total: topics.reduce((n, t) => n + t.count, 0) });
  } catch (err) {
    console.error('[/api/anking/topics] failed —', err.message);
    res.json(empty); // fail soft: the client falls back to All Topics
  }
});

/**
 * GET /api/anking/due-cards?subject=<id>&topic=<name>
 *
 * Returns due_reviews and new_cards as SEPARATE arrays so the client chooses how
 * to interleave. If it simply concatenates, due reviews come first — overdue
 * material should be cleared before new material is introduced.
 *
 * `topic` narrows within a subject and only means anything alongside one: topic
 * names repeat across subjects (a dozen have a "Pathology"), so a bare topic
 * would silently mix decks. That case is rejected rather than ignored.
 *
 * `local_date` + `tz_offset` are the client's own calendar date and
 * getTimezoneOffset() (see resolveDayStart) and set the boundary for today's
 * new-card allowance. Optional, falling back to server UTC midnight.
 *
 * The allowance is SCOPED to the same subject/topic filter as the batch, so
 * clearing one topic's 20 leaves every other topic's 20 untouched.
 * `new_cards_remaining_today` therefore describes this scope, not the deck.
 * `has_more_new_cards_available_tomorrow` says whether an empty new_cards means
 * "allowance spent" (true) or "nothing left to learn here" (false) — the client
 * cannot tell those apart from the array alone.
 *
 * Fails soft otherwise: any error yields empty arrays with 200, never a 500.
 */
app.get('/api/anking/due-cards', requireAuth, async (req, res) => {
  const empty = {
    due_reviews: [], new_cards: [], new_cards_remaining_today: 0,
    has_more_new_cards_available_tomorrow: false,
  };
  if (!supabase) return res.json(empty);

  const subject = (req.query.subject || '').toString().trim() || null;
  const topic = (req.query.topic || '').toString().trim() || null;
  if (topic && !subject) {
    return res.status(400).json({ error: 'topic requires subject — topic names are not unique across subjects.' });
  }
  const now = new Date();
  const dayStart = resolveDayStart(req.query.local_date, req.query.tz_offset, now);

  try {
    // (a) Due reviews: state rows at or past their due date.
    let dueQ = supabase
      .from('anking_review_state')
      .select(`ease_factor, interval_days, due_date, learning_step, review_count, lapse_count, last_reviewed_at, anking_cards!inner(${ANKING_CARD_FIELDS})`)
      .eq('user_id', req.userId)
      .lte('due_date', ankingScheduler.toDateString(now))
      .order('due_date', { ascending: true });
    if (subject) dueQ = dueQ.eq('anking_cards.subject', subject);
    if (topic) dueQ = dueQ.eq('anking_cards.topic', topic);

    const { data: dueRows, error: dueErr } = await dueQ;
    if (dueErr) throw dueErr;

    const due_reviews = (dueRows || [])
      // due_date is a DATE, so a card in a 1/10-minute learning step would come
      // back instantly. Gate those on last_reviewed_at + the step's minutes.
      .filter((r) => ankingScheduler.isLearningCardDue(r, now))
      .map((r) => ({
        card: r.anking_cards,
        state: {
          ease_factor: Number(r.ease_factor),
          interval_days: r.interval_days,
          due_date: r.due_date,
          learning_step: r.learning_step,
          review_count: r.review_count,
          lapse_count: r.lapse_count,
        },
      }));

    // (b) + (c) New cards, capped by what's left of THIS SCOPE's allowance today.
    const seenToday = await ankingNewCardsSeenToday(req.userId, { subject, topic, dayStart });
    const remaining = Math.max(0, ankingScheduler.NEW_CARDS_PER_DAY - seenToday);
    const new_cards = remaining > 0
      ? await ankingFetchNewCards(req.userId, remaining, subject, topic)
      : [];

    // Only worth asking when the allowance is what emptied the batch: a
    // non-empty batch already proves cards remain, and with allowance left an
    // empty batch already proves none do.
    const has_more_new_cards_available_tomorrow = remaining === 0
      ? await ankingHasUnreviewedCards(req.userId, subject, topic)
      : false;

    // Resolve original Anki filenames to Supabase Storage URLs for this batch.
    await ankingResolveMedia([...due_reviews.map((d) => d.card), ...new_cards]);

    res.json({
      due_reviews, new_cards,
      new_cards_remaining_today: remaining,
      has_more_new_cards_available_tomorrow,
    });
  } catch (err) {
    console.error('[/api/anking/due-cards] failed —', err.message);
    res.json(empty);
  }
});

/**
 * GET /api/anking/rated-cards?subject=<id>&rating=again|hard|good|easy
 *
 * A drill deck built from how the user last judged each card: everything whose
 * MOST RECENT rating matches `rating`. A card rated hard last week and good
 * yesterday is no longer hard and appears under good instead — only the latest
 * rating counts, so the four decks are disjoint and always add up.
 *
 * Deliberately ignores due_date and the new-card allowance — this is a practice
 * run the user explicitly asked for, not the daily SRS queue. Ratings made here
 * still flow through /api/anking/review, so drilling a card reschedules it
 * normally.
 *
 * PostgREST cannot express DISTINCT ON, so the log is walked newest-first and
 * the first row seen for a card is by definition its latest. That also lets the
 * scan stop as soon as the batch is full.
 *
 * Fails soft once past validation: any error yields an empty array with 200.
 */
const ANKING_DRILL_BATCH = 20;  // matches the client's SESSION_SIZE

async function ankingFetchRatedCardIds(userId, subject, rating, limit, topic = null) {
  const settled = new Set();   // cards whose latest rating we have already seen
  const matched = [];
  const PAGE = 1000;
  const MAX_PAGES = 40;        // 40k log rows deep — far past any real history

  for (let page = 0; page < MAX_PAGES && matched.length < limit; page++) {
    let q = supabase
      .from('anking_review_log')
      .select(`card_id, rating, reviewed_at${subject ? ', anking_cards!inner(subject)' : ''}`)
      .eq('user_id', userId)
      .order('reviewed_at', { ascending: false })
      // Unique tie-break: two rows sharing a timestamp would otherwise be free
      // to swap places between pages and be counted twice or skipped.
      .order('id', { ascending: false })
      .range(page * PAGE, page * PAGE + PAGE - 1);
    if (subject) q = q.eq('anking_cards.subject', subject);
    // A card's topic never changes, so narrowing the log this way cannot disturb
    // the latest-rating-wins walk — it just removes other topics' cards from it.
    if (topic) q = q.eq('anking_cards.topic', topic);

    const { data, error } = await q;
    if (error) throw error;
    if (!data.length) break;

    for (const row of data) {
      if (settled.has(row.card_id)) continue;   // an older rating for a card already settled
      settled.add(row.card_id);
      if (row.rating === rating) {
        matched.push(row.card_id);
        if (matched.length >= limit) break;
      }
    }
    if (data.length < PAGE) break;
  }
  return matched;
}

/** Shared body for the rating drills; `rating` is already validated. */
async function ankingSendRatedCards(req, res, rating) {
  const empty = { cards: [], rating };
  if (!supabase) return res.json(empty);

  const subject = (req.query.subject || '').toString().trim() || null;
  const topic = (req.query.topic || '').toString().trim() || null;
  // Same rule as due-cards: topic names repeat across subjects, so a bare topic
  // would silently mix decks.
  if (topic && !subject) {
    return res.status(400).json({ error: 'topic requires subject — topic names are not unique across subjects.' });
  }

  try {
    const ids = await ankingFetchRatedCardIds(req.userId, subject, rating, ANKING_DRILL_BATCH, topic);
    if (!ids.length) return res.json(empty);

    // Hydrate, then restore the newest-first order `in` does not preserve.
    const byId = new Map();
    for (let i = 0; i < ids.length; i += 100) {
      const { data, error } = await supabase
        .from('anking_cards')
        .select(ANKING_CARD_FIELDS)
        .in('id', ids.slice(i, i + 100));
      if (error) throw error;
      for (const c of data) byId.set(c.id, c);
    }
    const cards = ids.map((id) => byId.get(id)).filter(Boolean);

    await ankingResolveMedia(cards);
    res.json({ cards, rating });
  } catch (err) {
    console.error(`[/api/anking/rated-cards ${rating}] failed —`, err.message);
    res.json(empty);
  }
}

app.get('/api/anking/rated-cards', requireAuth, async (req, res) => {
  const rating = (req.query.rating || '').toString().trim().toLowerCase();
  if (!ankingScheduler.RATINGS.includes(rating)) {
    return res.status(400).json({ error: `rating must be one of: ${ankingScheduler.RATINGS.join(', ')}` });
  }
  return ankingSendRatedCards(req, res, rating);
});

/**
 * GET /api/anking/hard-cards?subject=<id>
 *
 * The original Hard-only drill, kept as an alias so anything already pointing
 * here keeps working. /api/anking/rated-cards?rating=hard is the same thing.
 */
app.get('/api/anking/hard-cards', requireAuth, (req, res) => ankingSendRatedCards(req, res, 'hard'));

/**
 * POST /api/anking/review   body: { card_id, rating }
 * Applies one rating: upserts anking_review_state and logs to anking_review_log.
 */
app.post('/api/anking/review', requireAuth, async (req, res) => {
  const cardId = (req.body?.card_id || '').toString().trim();
  const rating = (req.body?.rating || '').toString().trim().toLowerCase();

  if (!cardId) return res.status(400).json({ error: 'card_id is required.' });
  if (!ankingScheduler.RATINGS.includes(rating)) {
    return res.status(400).json({ error: `rating must be one of: ${ankingScheduler.RATINGS.join(', ')}` });
  }
  if (!supabase) return res.status(503).json({ error: 'Database not configured.' });

  try {
    // (a) Confirm the card exists.
    const { data: card, error: cardErr } = await supabase
      .from('anking_cards')
      .select('id, card_type, subject')
      .eq('id', cardId)
      .maybeSingle();
    if (cardErr) throw cardErr;
    if (!card) return res.status(404).json({ error: 'Card not found.' });

    // (b) Current state, if the user has rated this card before.
    const { data: current, error: stateErr } = await supabase
      .from('anking_review_state')
      .select('ease_factor, interval_days, learning_step, review_count, lapse_count, last_reviewed_at')
      .eq('user_id', req.userId)
      .eq('card_id', cardId)
      .maybeSingle();
    if (stateErr) throw stateErr;

    // (c) Pure scheduling step.
    const next = ankingScheduler.computeNextReview(current, rating);

    // (d) Upsert on the composite PK (user_id, card_id).
    const { error: upsertErr } = await supabase
      .from('anking_review_state')
      .upsert({
        user_id: req.userId,
        card_id: cardId,
        ease_factor: next.ease_factor,
        interval_days: next.interval_days,
        due_date: next.due_date,
        learning_step: next.learning_step,
        review_count: next.review_count,
        lapse_count: next.lapse_count,
        last_reviewed_at: next.last_reviewed_at,
      }, { onConflict: 'user_id,card_id' });
    if (upsertErr) throw upsertErr;

    // (e) Log row — fail soft. The state update is what actually matters; a
    // logging failure must not cost the user their review.
    try {
      const { error: logErr } = await supabase.from('anking_review_log').insert({
        user_id: req.userId,
        card_id: cardId,
        rating,
        previous_interval_days: next.previous_interval_days,
        new_interval_days: next.interval_days,
        reviewed_at: next.last_reviewed_at,
      });
      if (logErr) console.error('[anking_review_log] insert failed —', logErr.message);
    } catch (logEx) {
      console.error('[anking_review_log] insert threw —', logEx.message);
    }

    // (f) Enough for the client to show "Next review: in N days".
    res.json({
      ok: true,
      card_id: cardId,
      rating,
      interval_days: next.interval_days,
      due_date: next.due_date,
      ease_factor: next.ease_factor,
      learning_step: next.learning_step,
      review_count: next.review_count,
      lapse_count: next.lapse_count,
      is_learning: next.interval_days === 0,
    });
  } catch (err) {
    console.error('[/api/anking/review] failed —', err.message);
    res.status(500).json({ error: 'Failed to record review.' });
  }
});

/**
 * POST /api/anking/session-complete
 * body: { cards_reviewed, good_or_easy_count, duration_seconds, subject? }
 *
 * Logs one activity_sessions row for a finished review session. Fail soft, in
 * line with every other activity_sessions writer here: a logging failure is
 * reported in the response but never breaks it, and never costs the user
 * anything they already earned.
 */
app.post('/api/anking/session-complete', requireAuth, async (req, res) => {
  const cardsReviewed = Number(req.body?.cards_reviewed);
  const goodOrEasy    = Number(req.body?.good_or_easy_count);
  const seconds       = Number(req.body?.duration_seconds);
  const subject       = (req.body?.subject ?? null) || null; // '' -> null (mixed)

  if (!Number.isFinite(cardsReviewed) || cardsReviewed <= 0) {
    return res.status(400).json({ error: 'cards_reviewed must be a positive number.' });
  }
  if (!Number.isFinite(goodOrEasy) || goodOrEasy < 0 || goodOrEasy > cardsReviewed) {
    return res.status(400).json({ error: 'good_or_easy_count must be between 0 and cards_reviewed.' });
  }
  if (!Number.isFinite(seconds) || seconds < 0) {
    return res.status(400).json({ error: 'duration_seconds must be a non-negative number.' });
  }
  if (!supabase) return res.json({ ok: false });

  // Ceiling of 35 MINUTES per card reviewed, so a forged or buggy payload
  // can't credit hours from a 20-card session.
  const duration = Math.min(Math.round(seconds), Math.round(cardsReviewed) * 35 * 60);
  const endedAt   = new Date();
  const startedAt = new Date(endedAt.getTime() - duration * 1000);

  try {
    const { error } = await supabase.from('activity_sessions').insert({
      user_id:              req.userId,   // requireAuth guarantees a real user
      game_mode:            'anking',
      subject,                            // null when the session was mixed-subject
      journey_chapter_name: null,         // no chapter concept in AnKing
      journey_level_name:   null,
      outcome_type:         'score_pct',  // recall accuracy, not win/loss
      score_pct:            Math.round((goodOrEasy / cardsReviewed) * 100),
      is_win:               null,
      duration_seconds:     duration,
      started_at:           startedAt.toISOString(),
      ended_at:             endedAt.toISOString(),
    });
    if (error) {
      console.error('[activity_sessions] anking insert failed —', error.message);
      return res.json({ ok: false });
    }
    // AnKing now counts toward Study Time too, not just the activity log —
    // same add_study_time RPC and local-date resolution as /api/study-time,
    // so a flashcard session and a solo run land on the same total the same
    // way. Fire-and-forget-ish: a failed credit here must not turn a
    // successfully-logged session into an error response.
    if (duration > 0) {
      const studyDate = resolveLocalDate(req.body?.date);
      const { error: stErr } = await supabase.rpc('add_study_time', {
        p_user_id: req.userId,
        p_date:    studyDate,
        p_seconds: duration,
      });
      if (stErr) console.warn('[anking] add_study_time failed —', stErr.message);
    }
    res.json({ ok: true });
  } catch (err) {
    console.error('[activity_sessions] anking insert threw —', err.message);
    res.json({ ok: false });
  }
});

// ── Auth API ───────────────────────────────────────────────────────────────────

app.get('/auth/google', (req, res, next) => {
  if (!process.env.GOOGLE_CLIENT_ID)
    return res.status(503).json({ error: 'Google OAuth is not configured on this server.' });
  passport.authenticate('google', { scope: ['profile', 'email'] })(req, res, next);
});

const FRONTEND_URL = 'https://client-flax-psi-53.vercel.app';
require('./taskInbox').attach({ app, io, supabase, requireAuth, verifyToken, rateLimit, secret: JWT_SECRET, subject: FRONTEND_URL });

app.get('/auth/google/callback', (req, res) => {
  if (!process.env.GOOGLE_CLIENT_ID) {
    return res.redirect(`${FRONTEND_URL}/auth/callback?error=not_configured`);
  }
  passport.authenticate('google', (err, user) => {
    if (err) {
      console.error('[Auth] OAuth strategy error:', err.message);
      return res.redirect(`${FRONTEND_URL}/auth/callback?error=oauth_failed`);
    }
    if (!user) {
      console.error('[Auth] No user returned from Google strategy');
      return res.redirect(`${FRONTEND_URL}/auth/callback?error=no_user`);
    }
    req.logIn(user, (loginErr) => {
      if (loginErr) {
        console.error('[Auth] Login error:', loginErr.message);
        return res.redirect(`${FRONTEND_URL}/auth/callback?error=login_failed`);
      }
      try {
        const token = jwt.sign(
          { userId: user.id, email: user.email },
          JWT_SECRET,
          { expiresIn: '30d' }
        );
        req.logout(() => {});
        console.log('[Auth] Login success, user:', user.id);
        res.redirect(`${FRONTEND_URL}/auth/callback?token=${encodeURIComponent(token)}`);
      } catch (signErr) {
        console.error('[Auth] JWT sign error:', signErr.message);
        res.redirect(`${FRONTEND_URL}/auth/callback?error=token_failed`);
      }
    });
  })(req, res);
});

const COURSES = ['medicine', 'dentistry'];

app.put('/auth/course', requireAuth, async (req, res) => {
  const course = (req.body?.course ?? '').toString().trim().toLowerCase();
  if (!COURSES.includes(course)) {
    return res.status(400).json({ error: `course must be one of: ${COURSES.join(', ')}` });
  }
  if (!supabase) return res.status(503).json({ error: 'Database not configured.' });
  try {
    const { data, error } = await supabase
      .from('users').update({ course }).eq('id', req.userId).select('id, course').single();
    if (error) throw error;
    res.json({ ok: true, course: data.course });
  } catch (e) {
    console.error('[/auth/course] failed —', e.message);
    res.status(500).json({ error: e.message });
  }
});

app.get('/auth/me', requireAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Database not configured.' });
  try {
    const [userRes, historyRes] = await Promise.all([
      supabase.from('users').select('*, subject_mastery(*)').eq('id', req.userId).single(),
      supabase.from('game_history').select('*').eq('user_id', req.userId)
        .order('played_at', { ascending: false }).limit(10),
    ]);
    if (userRes.error || !userRes.data) return res.status(404).json({ error: 'User not found.' });

    const user = userRes.data;
    let clan = null;

    if (user.clan_id) {
      const [clanRes, membersRes] = await Promise.all([
        supabase.from('clans').select('id, name, tag, total_xp').eq('id', user.clan_id).single(),
        supabase.from('clan_members')
          .select('role, user:user_id(id, username, avatar_url, xp, level)')
          .eq('clan_id', user.clan_id),
      ]);
      if (clanRes.data) {
        const allMembers = (membersRes.data || [])
          .map(m => ({ ...m.user, role: m.role }))
          .filter(m => m?.id);
        allMembers.sort((a, b) => (b.xp || 0) - (a.xp || 0));
        clan = { ...clanRes.data, member_count: allMembers.length, top_members: allMembers.slice(0, 5) };
      }
    }

    res.json({ ...user, game_history: historyRes.data || [], clan });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/auth/logout', (req, res) => {
  req.logout?.(() => {});
  res.json({ ok: true });
});

app.put('/auth/username', requireAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Database not configured.' });

  const { username: newUsername } = req.body;
  if (!newUsername || typeof newUsername !== 'string')
    return res.status(400).json({ error: 'Username required.' });

  const trimmed = newUsername.trim();
  if (trimmed.length < 3 || trimmed.length > 20)
    return res.status(400).json({ error: 'Username must be 3–20 characters.' });
  if (!/^[a-zA-Z0-9_]+$/.test(trimmed))
    return res.status(400).json({ error: 'Username can only contain letters, numbers, and underscores.' });

  try {
    // Use select('*') so the query never fails on a missing column (e.g. last_username_change
    // may not yet exist on older DB deployments — adding it to schema.sql and running
    // the ALTER TABLE migration will unlock the cooldown feature).
    const { data: user, error: userErr } = await supabase
      .from('users').select('*').eq('id', req.userId).single();
    if (userErr || !user) return res.status(404).json({ error: 'User not found.' });

    // 365-day cooldown (only enforced once the last_username_change column exists)
    if (user.last_username_change) {
      const lastChange  = new Date(user.last_username_change);
      const msElapsed   = Date.now() - lastChange.getTime();
      const MS_PER_YEAR = 365 * 24 * 60 * 60 * 1000;
      if (msElapsed < MS_PER_YEAR) {
        const nextChange = new Date(lastChange.getTime() + MS_PER_YEAR);
        return res.status(429).json({
          error: `You can next change your username on ${nextChange.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}.`,
          nextChange: nextChange.toISOString(),
        });
      }
    }

    // Same name
    if (trimmed.toLowerCase() === user.username?.toLowerCase())
      return res.status(400).json({ error: 'That is already your username.' });

    // Uniqueness check
    const { data: existing } = await supabase
      .from('users').select('id').ilike('username', trimmed).neq('id', req.userId).maybeSingle();
    if (existing) return res.status(409).json({ error: 'That username is already taken.' });

    // Only stamp last_username_change if the column exists (present in the fetched row)
    // AND this is a real CHANGE. Picking a name for the first time after signing
    // up is not a change — stamping it spent the player's once-a-year change on
    // the name they were forced to choose at signup.
    const updateData = { username: trimmed };
    if ('last_username_change' in user && user.username) {
      updateData.last_username_change = new Date().toISOString();
    }

    const { data: updated, error: updateErr } = await supabase
      .from('users')
      .update(updateData)
      .eq('id', req.userId)
      .select('*')
      .single();
    if (updateErr) return res.status(500).json({ error: updateErr.message });

    res.json({ ok: true, username: updated.username, last_username_change: updated.last_username_change ?? null });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Save UI preferences (theme/accent colour/study mode). All fields optional —
// only provided ones are updated. This is the endpoint the client best-effort
// calls on every theme change; it also gives theme/colour cross-device sync.
app.put('/auth/preferences', requireAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Database not configured.' });

  const { study_mode, theme_pref, color_pref, activity_visibility } = req.body || {};
  const updateData = {};

  if (activity_visibility !== undefined) {
    if (!ACTIVITY_VISIBILITY.includes(activity_visibility))
      return res.status(400).json({ error: `activity_visibility must be one of ${ACTIVITY_VISIBILITY.join(', ')}.` });
    updateData.activity_visibility = activity_visibility;
  }
  if (study_mode !== undefined) {
    if (typeof study_mode !== 'boolean')
      return res.status(400).json({ error: 'study_mode must be a boolean.' });
    updateData.study_mode = study_mode;
  }
  if (theme_pref !== undefined) {
    if (typeof theme_pref !== 'string' || theme_pref.length > 32)
      return res.status(400).json({ error: 'theme_pref must be a string (max 32 chars).' });
    updateData.theme_pref = theme_pref;
  }
  if (color_pref !== undefined) {
    if (typeof color_pref !== 'string' || color_pref.length > 32)
      return res.status(400).json({ error: 'color_pref must be a string (max 32 chars).' });
    updateData.color_pref = color_pref;
  }

  if (Object.keys(updateData).length === 0)
    return res.status(400).json({ error: 'No valid preference fields provided.' });

  try {
    const { error: updateErr } = await supabase
      .from('users').update(updateData).eq('id', req.userId);
    if (updateErr) {
      if (updateData.activity_visibility && /activity_visibility/.test(updateErr.message || '')) {
        return res.status(503).json({ error: 'Activity privacy is not set up yet: run activity-private-default-migration.sql in Supabase.' });
      }
      return res.status(500).json({ error: updateErr.message });
    }
    res.json({ ok: true, ...updateData });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── Training Grounds folder completion ──────────────────────────────────────────
// A folder is "completed" when the user scores >=85% in a SINGLE run. We keep the
// best % ever achieved (GREATEST) and stamp completed_at on the first >=85% run.
// Degrades gracefully if the tg_completions table is missing (no 500).

app.post('/api/training-complete', requireAuth, async (req, res) => {
  if (!supabase) return res.json({ completed: false, best_pct: 0 });

  const category = (req.body?.category ?? '').toString().trim();
  let pct = Number(req.body?.pct);
  if (!category) return res.status(400).json({ error: 'category required.' });
  if (!Number.isFinite(pct)) return res.status(400).json({ error: 'pct must be a number.' });
  pct = Math.max(0, Math.min(100, Math.round(pct)));
  const seconds = sanitizeSessionSeconds(req.body?.seconds);

  const completed = pct >= 85;

  try {
    // Read existing row to keep the GREATEST best_pct and preserve an earlier completed_at.
    const { data: existing } = await supabase
      .from('tg_completions')
      .select('best_pct, completed_at')
      .eq('user_id', req.userId)
      .eq('category', category)
      .maybeSingle();

    const prevBest = Number(existing?.best_pct) || 0;
    const bestPct  = Math.max(prevBest, pct);

    // Explicit update-or-insert (no ON CONFLICT / updated_at dependency): the
    // hand-created tg_completions table may lack the composite unique constraint
    // or an updated_at column, which made the previous upsert fail silently —
    // nothing was stored, so the tick never showed. Only touch guaranteed columns.
    if (existing) {
      const patch = { best_pct: bestPct };
      // Stamp completed_at on the first qualifying run; never clear an existing one.
      if (completed && !existing.completed_at) patch.completed_at = new Date().toISOString();
      const { error: updErr } = await supabase
        .from('tg_completions')
        .update(patch)
        .eq('user_id', req.userId)
        .eq('category', category);
      if (updErr) {
        console.warn('[/api/training-complete] update failed —', updErr.message);
        return res.json({ completed, best_pct: bestPct });
      }
    } else {
      const insert = { user_id: req.userId, category, best_pct: bestPct };
      if (completed) insert.completed_at = new Date().toISOString();
      const { error: insErr } = await supabase
        .from('tg_completions')
        .insert(insert);
      if (insErr) {
        console.warn('[/api/training-complete] insert failed —', insErr.message);
        return res.json({ completed, best_pct: bestPct });
      }
    }

    // ── Per-attempt activity log (Phase 2) ─────────────────────────────────
    // Additive: tg_completions above keeps only the best % per folder, so this
    // row is the only record of an individual attempt. Fires on every completed
    // run (this endpoint has no pass threshold gate). Note the two early
    // returns above (tg_completions write failures) skip this by design — the
    // existing progress flow is left exactly as it was.
    // category is "<subjectId>/<topicUUID>" or "<subjectId>/group:<groupUUID>";
    // the id half resolves to a display name via topics.name / topic_groups.name.
    // started_at is DERIVED as ended_at - duration_seconds (same approximation as
    // Journey — Training Grounds has no real session start timestamp either).
    try {
      const slash     = category.indexOf('/');
      const subjectId = slash === -1 ? category : category.slice(0, slash);
      const rest      = slash === -1 ? ''       : category.slice(slash + 1);
      const isGroup   = rest.startsWith('group:');
      const lookupId  = isGroup ? rest.slice('group:'.length) : rest;

      // Single-row lookup, same style as the topic/group reads elsewhere in this
      // file. maybeSingle so a deleted/renamed folder yields null, not a throw.
      let levelName = null;
      if (lookupId) {
        const { data: named, error: nameErr } = await supabase
          .from(isGroup ? 'topic_groups' : 'topics')
          .select('name')
          .eq('id', lookupId)
          .maybeSingle();
        if (nameErr) console.error('[activity_sessions] training name lookup failed —', nameErr.message);
        levelName = named?.name || null;
      }

      const endedAt   = new Date();
      const startedAt = new Date(endedAt.getTime() - seconds * 1000);
      const { error: actErr } = await supabase.from('activity_sessions').insert({
        user_id:              req.userId,   // requireAuth guarantees a real user
        game_mode:            'training_grounds',
        subject:              subjectId || null,
        journey_chapter_name: null,         // no chapter concept in Training Grounds
        journey_level_name:   levelName,
        outcome_type:         'score_pct',
        score_pct:            pct,
        is_win:               null,
        duration_seconds:     seconds,
        started_at:           startedAt.toISOString(),
        ended_at:             endedAt.toISOString(),
      });
      if (actErr) console.error('[activity_sessions] training insert failed —', actErr.message);
    } catch (actEx) {
      console.error('[activity_sessions] training insert threw —', actEx.message);
    }

    res.json({ completed: bestPct >= 85, best_pct: bestPct });
  } catch (err) {
    console.warn('[/api/training-complete] unavailable —', err.message);
    res.json({ completed, best_pct: pct });
  }
});

app.get('/api/training-completions', requireAuth, async (req, res) => {
  if (!supabase) return res.json({});

  try {
    const { data, error } = await supabase
      .from('tg_completions')
      .select('category, best_pct, completed_at')
      .eq('user_id', req.userId);
    if (error) {
      console.warn('[/api/training-completions] unavailable —', error.message);
      return res.json({});
    }

    const out = {};
    for (const r of data || []) {
      const best = Number(r.best_pct) || 0;
      out[r.category] = {
        completed: !!r.completed_at || best >= 85,
        best_pct:  best,
      };
    }
    res.json(out);
  } catch (err) {
    console.warn('[/api/training-completions] unavailable —', err.message);
    res.json({});
  }
});

// ── Study time ─────────────────────────────────────────────────────────────────
// Active seconds spent answering questions, rolled up one row per user per day
// in study_time_daily (table + add_study_time / get_study_stats RPCs live in
// Supabase — see the documentation block in schema.sql). seconds is
// client-reported, so it's capped server-side; the RPC caps the daily total.

app.post('/api/study-time', requireAuth, async (req, res) => {
  const seconds   = Number(req.body?.seconds);
  const questions = Number(req.body?.questions);
  if (!Number.isFinite(seconds) || seconds < 0 || !Number.isFinite(questions) || questions < 0) {
    return res.status(400).json({ error: 'seconds and questions must be non-negative numbers.' });
  }

  if (!supabase) return res.json({ ok: false });

  // Per-question ceiling covers BOTH phases the client now tallies: answering
  // (admin-configurable timer, up to 120s in Hard Mode) plus the explanation
  // screen (up to 60s in Hard Mode) plus its fixed 2.5s auto-advance buffer —
  // worst case 182.5s. 185 leaves a little headroom without opening the door
  // to a forged or buggy payload crediting hours in one request.
  const capped = Math.min(Math.round(seconds), Math.round(questions) * 185);
  if (capped <= 0) return res.json({ ok: true });

  // "Today" = the client's local date when plausible (within ±1 day of server
  // UTC today), so a late-night session credits the student's own day.
  // Anything missing/invalid/further off uses server UTC today instead.
  const studyDate = resolveLocalDate(req.body?.date);

  try {
    const { error } = await supabase.rpc('add_study_time', {
      p_user_id: req.userId,
      p_date:    studyDate,
      p_seconds: capped,
    });
    if (error) {
      console.warn('[/api/study-time] rpc failed —', error.message);
      return res.json({ ok: false });
    }
    res.json({ ok: true });
  } catch (err) {
    console.warn('[/api/study-time] unavailable —', err.message);
    res.json({ ok: false });
  }
});

/**
 * GET /api/users/:userId/question-bank-progress?subject=<id>&local_date=&tz_offset=
 *
 * How much of the main question bank this user has answered: { total, seen, unseen,
 * done_today }. With no `subject`, it spans every ACTIVE subject (the four that
 * actually hold questions today) rather than the full 22-row subjects table, so
 * `total` matches what a player can really be served.
 *
 * `done_today` is how many of those seen questions were first served TODAY (the
 * client's own calendar day — see resolveDayStart), scoped the same way as
 * `total`/`seen`. Called with no `subject`, this is the adventure-wide count the
 * daily pace (set once for the whole adventure, not per subject) is planned
 * against — MedworldAdventure uses it to cap a session at the pace still owed
 * today rather than re-issuing the full daily pace on every block.
 *
 * All three counts are head+exact COUNTS, never row scans: PostgREST caps
 * responses at 1000 rows and returns HTTP 200 for the truncated page, so
 * tallying rows silently under-reports the moment a subject crosses the cap.
 * `seen`/`done_today` count through an inner join to `questions` because
 * user_question_seen holds no subject of its own.
 *
 * requireAuth'd but takes a :userId — like the other per-user stat endpoints, any
 * signed-in user may read another's progress. Failed counts return 503.
 */
/**
 * GET /api/question-bank-progress/by-subject
 *
 * How many questions remain in EVERY active subject, in one request, so the
 * subject grid can show "N left" without being clicked. Shape:
 * { subjects: { respiratory: { total, seen, unseen }, ... } }.
 *
 * Two head+exact COUNT queries per subject, run in parallel. Counts, not rows:
 * nothing but a number crosses the wire per query, so this is cheap in egress
 * terms even with every subject active — and it CANNOT be done by tallying
 * rows, which the 1000-row cap would silently truncate.
 *
 * Deliberately not an aggregating RPC: that would be a fourth migration for
 * this repo to run by hand before the feature worked at all.
 */
app.get('/api/question-bank-progress/by-subject', requireAuth, async (req, res) => {
  const modeJsonTag = modeJson(modeTagFrom(req));
  if (!supabase) return res.status(503).json({ error: 'Progress unavailable.' });
  try {
    const { data: rows, error: aErr } = await supabase
      .from('subjects').select('id, active');
    if (aErr) throw aErr;
    // Same rule as question-bank-progress above: the bank's list wins when
    // set, and whatever it hides is then taken out.
    const mode = modeTagFrom(req);
    const ids = (rows || []).filter(s => bankShowsSubject(mode, s)).map(s => s.id);
    if (ids.length === 0) return res.json({ subjects: {} });

    const per = await Promise.all(ids.map(async (id) => {
      let totalQ = supabase
        .from('questions')
        .select('*', { count: 'exact', head: true })
        .contains('game_modes', modeJsonTag)
        .eq('category', id);
      let seenQ = supabase
        .from(QUESTION_SEEN_TABLE)
        .select('question_id, questions!inner(category, game_modes)', { count: 'exact', head: true })
        .eq('answered', true)
        .eq('user_id', req.query.user_id || req.userId)
        .contains('questions.game_modes', modeJsonTag)
        .eq('questions.category', id);
      // Applied to both or neither, exactly as the per-subject endpoint does:
      // a retired question left every pool, so counting it as seen against a
      // total that excludes it would push a subject past 100%.
      if (hasRetirement) {
        totalQ = totalQ.is('retired_at', null);
        seenQ  = seenQ.is('questions.retired_at', null);
      }
      const [t, sn] = await Promise.all([totalQ, seenQ]);
      if (t.error || sn.error) return [id, null];
      const total = t.count || 0;
      const seen = Math.min(sn.count || 0, total);
      return [id, { total, seen, unseen: Math.max(0, total - seen) }];
    }));

    const subjects = {};
    for (const [id, val] of per) if (val) subjects[id] = val;
    res.json({ subjects, partial: Object.keys(subjects).length !== ids.length });
  } catch (err) {
    // The grid renders fine without counts — never take the page down for them.
    console.warn('[/api/question-bank-progress/by-subject] failed —', err.message);
    res.status(503).json({ error: 'Progress unavailable.' });
  }
});

app.get('/api/users/:userId/question-bank-progress', requireAuth, async (req, res) => {
  // Which bank this request is about — Medworld or Saudi MLE.
  const modeJsonTag = modeJson(modeTagFrom(req));
  const zeros = { total: 0, seen: 0, unseen: 0, done_today: 0 };
  if (!supabase) return res.status(503).json({ error: 'Progress unavailable.' });

  const subject = (req.query.subject || '').toString().trim();
  const dayStart = resolveDayStart(req.query.local_date, req.query.tz_offset);

  try {
    // Scope: one subject, or every active one.
    let subjects = subject ? [subject] : null;
    if (!subjects) {
      // Every subject, then narrowed. The bank's own list is AUTHORITATIVE when
      // set — the whole point is choosing per mode rather than globally — so
      // the active flag only decides things for a bank with no list of its own.
      const { data: rows, error: aErr } = await supabase
        .from('subjects')
        .select('id, active');
      if (aErr) throw aErr;
      const mode = modeTagFrom(req);
      subjects = (rows || [])
        .filter((s) => bankShowsSubject(mode, s))
        .map((s) => s.id);
      if (subjects.length === 0) return res.json(zeros);
    }

    // All three counts carry the SAME tag filter /api/questions/unseen applies,
    // so the pacing maths describes the pool a session will actually serve.
    // Without it, "days to finish" would be computed from every question in the
    // subject while the session only ever draws from the tagged subset.
    let totalQ = supabase
      .from('questions')
      .select('*', { count: 'exact', head: true })
      .contains('game_modes', modeJsonTag)
      .in('category', subjects);

    // The tag lives on the embedded `questions` row, so the filter is applied
    // through the inner join rather than on user_question_seen itself.
    let seenQ = supabase
      .from(QUESTION_SEEN_TABLE)
      .select('question_id, questions!inner(category, game_modes)', { count: 'exact', head: true })
      .eq('answered', true)
      .eq('user_id', req.params.userId)
      .contains('questions.game_modes', modeJsonTag)
      .in('questions.category', subjects);

    // Same shape as seenQ, narrowed to rows seen since the user's local midnight.
    // A question is served here through /api/questions/unseen exactly once ever
    // (it excludes anything already seen), so seen_at IS its first exposure —
    // no separate "seen before today" check is needed, unlike AnKing's repeat
    // reviews.
    let todayQ = supabase
      .from(QUESTION_SEEN_TABLE)
      .select('question_id, questions!inner(category, game_modes)', { count: 'exact', head: true })
      .eq('answered', true)
      .eq('user_id', req.params.userId)
      .gte('seen_at', dayStart)
      .contains('questions.game_modes', modeJsonTag)
      .in('questions.category', subjects);

    // Retirement must be applied across all three or none: a retired question
    // left every pool, so counting it as seen against a total that excludes it
    // would push progress past 100%.
    if (hasRetirement) {
      totalQ = totalQ.is('retired_at', null);
      seenQ  = seenQ.is('questions.retired_at', null);
      todayQ = todayQ.is('questions.retired_at', null);
    }

    const [totalRes, seenRes, todayRes] = await Promise.all([totalQ, seenQ, todayQ]);
    if (totalRes.error) throw totalRes.error;
    if (seenRes.error) throw seenRes.error;
    if (todayRes.error) throw todayRes.error;

    const total = totalRes.count || 0;
    const seen  = Math.min(seenRes.count || 0, total);
    const doneToday = Math.min(todayRes.count || 0, seen);
    res.json({ total, seen, unseen: Math.max(0, total - seen), done_today: doneToday });
  } catch (err) {
    console.error('[/api/users/:userId/question-bank-progress] failed —', err.message);
    res.status(503).json({ error: 'Progress unavailable.' });
  }
});

// ── Medworld pacing (user_prep_pace) ──────────────────────────────────
// How many questions per day a user has committed to for a given subject. A
// personal setting, not a public stat — so unlike study-stats / mastery, both
// endpoints are own-data-only: a :userId that isn't the caller is 403, never
// silently answered for someone else.
const PREP_PACE_MIN = 1;
const PREP_PACE_MAX = 200;

/**
 * GET /api/users/:userId/prep-pace?subject=<id>
 * -> { daily_target: <n> | null }. null means "never set one" — the client picks
 * its own default rather than the server inventing a number.
 */
app.get('/api/users/:userId/prep-pace', requireAuth, async (req, res) => {
  if (req.params.userId !== req.userId) return res.status(403).json({ error: 'Forbidden' });
  if (!supabase) return res.json({ daily_target: null });

  const subject = (req.query.subject || '').toString().trim();
  if (!subject) return res.status(400).json({ error: 'subject required.' });

  try {
    const { data, error } = await supabase
      .from('user_prep_pace')
      .select('daily_target')
      .eq('user_id', req.userId)
      .eq('subject', subject)
      .maybeSingle();   // no row is the normal first-visit case, not an error
    if (error) throw error;
    res.json({ daily_target: data ? Number(data.daily_target) : null });
  } catch (err) {
    console.warn('[/api/users/:userId/prep-pace] unavailable —', err.message);
    res.json({ daily_target: null });
  }
});

/**
 * POST /api/prep-pace  { subject, daily_target }
 *
 * Fail-soft on purpose: a pace is a low-stakes preference, so a write failure
 * answers { ok: false } and lets the page keep working with the value the user
 * already sees, rather than throwing an error at them. Genuinely bad input
 * (missing subject, out-of-range target) is still a 400 — that's a caller bug,
 * not a transient failure.
 */
app.post('/api/prep-pace', requireAuth, async (req, res) => {
  const subject = (req.body?.subject ?? '').toString().trim();
  const target  = Number(req.body?.daily_target);
  if (!subject) return res.status(400).json({ error: 'subject required.' });
  if (!Number.isFinite(target) || !Number.isInteger(target) || target < PREP_PACE_MIN || target > PREP_PACE_MAX) {
    return res.status(400).json({ error: `daily_target must be an integer ${PREP_PACE_MIN}-${PREP_PACE_MAX}.` });
  }
  if (!supabase) return res.json({ ok: false });

  try {
    // updated_at has no trigger on this table — stamp it explicitly or it would
    // keep reporting the row's creation time forever.
    const err = await logWrite('user_prep_pace.upsert', supabase
      .from('user_prep_pace')
      .upsert({
        user_id:      req.userId,
        subject,
        daily_target: target,
        updated_at:   new Date().toISOString(),
      }, { onConflict: 'user_id,subject' }));
    res.json({ ok: !err, daily_target: target });
  } catch (e) {
    console.warn('[/api/prep-pace] unavailable —', e.message);
    res.json({ ok: false });
  }
});

/**
 * POST /api/question-bank-session  { subject, pct, seconds }
 *
 * One activity_sessions row per finished Medworld run. Same additive,
 * fail-soft shape as the Training Grounds / Journey inserts: its own try/catch,
 * the returned error is checked, and a failure logs without disturbing the
 * completion flow the client has already shown the player.
 *
 * Study time is NOT written here — SoloGame already posts its own active
 * seconds to /api/study-time at game-over for every mode, so doing it again
 * would double-count.
 */
app.post('/api/question-bank-session', requireAuth, async (req, res) => {
  if (!supabase) return res.json({ ok: false });

  const subject = (req.body?.subject ?? '').toString().trim() || null;
  // Which bank this session belongs to. Whitelisted through the same helper the
  // read endpoints use, so an unknown value logs as Medworld rather than writing
  // an arbitrary game_mode into activity_sessions.
  const askedMode = currentModeId((req.body?.mode ?? '').toString());
  const bankMode = QUESTION_BANK_MODE_IDS.includes(askedMode) ? askedMode : MEDWORLD_MODE;
  const activityGameMode = QUESTION_BANK_ACTIVITY_MODE[bankMode] || 'question_bank_practice';
  let pct = Number(req.body?.pct);
  if (!Number.isFinite(pct)) return res.status(400).json({ error: 'pct must be a number.' });
  pct = Math.max(0, Math.min(100, Math.round(pct)));
  const seconds = sanitizeSessionSeconds(req.body?.seconds);

  try {
    // started_at is DERIVED as ended_at - duration (the same approximation
    // Training Grounds and Journey use — there is no real session-start stamp).
    const endedAt   = new Date();
    const startedAt = new Date(endedAt.getTime() - seconds * 1000);
    const row = {
      user_id:              req.userId,   // requireAuth guarantees a real user
      game_mode:            activityGameMode,
      subject,
      journey_chapter_name: null,
      journey_level_name:   null,
      outcome_type:         'score_pct',
      score_pct:            pct,
      is_win:               null,
      duration_seconds:     seconds,
      started_at:           startedAt.toISOString(),
      ended_at:             endedAt.toISOString(),
      questions_answered:   sanitizeQuestionCount(req.body?.questions),
    };
    const { error: err } = await sessionWrite(row, r => supabase
      .from('activity_sessions').insert(r));
    if (err) console.error('[activity_sessions.question_bank] insert failed —', err.message);
    res.json({ ok: !err, counted: hasSessionQuestionCount });
  } catch (e) {
    console.error('[/api/question-bank-session] threw —', e.message);
    res.json({ ok: false });
  }
});

/**
 * POST /api/study-session  { game_mode, subject, pct, seconds, level_label }
 *
 * One activity_sessions row, and NOTHING else. This is the endpoint a run uses
 * when it ends without earning anything: the player hit Home mid-block, closed
 * the tab, or finished a plain Solo run (which has no completion handler of its
 * own and so never appeared on the Daily Activity timeline at all).
 *
 * Deliberately separate from /api/training-complete and /api/journey/complete:
 * those record PROGRESS as well as activity — the >=85% folder tick, level
 * unlocks, mastery — and an abandoned run must not bank any of it. Everything
 * here is descriptive: what was played, for how long, how it went.
 *
 * Study time is NOT written here — SoloGame posts its own active seconds to
 * /api/study-time as it goes, so doing it again would double-count.
 */
// activity_sessions.questions_answered — how many questions a session got
// through. Added by hand in Supabase like the rest of this schema, so the
// same deploy-order safety as explanation_images: optimistic until a write
// proves otherwise, then dropped from the record so the ROW still lands.
// Losing the count is a shame; losing the whole timeline entry because of it
// would be worse.
let hasSessionQuestionCount = true;

function withoutQuestionCount(row) {
  if (hasSessionQuestionCount || !row || !('questions_answered' in row)) return row;
  const rest = { ...row };
  delete rest.questions_answered;
  return rest;
}

function isMissingQuestionCount(error) {
  if (!error) return false;
  const msg = `${error.message || ''} ${error.details || ''}`.toLowerCase();
  return msg.includes('questions_answered');
}

// Run an activity_sessions write, dropping the count and retrying once if the
// column has not been migrated yet.
async function sessionWrite(row, run) {
  let res = await run(withoutQuestionCount(row));
  if (res && res.error && isMissingQuestionCount(res.error)) {
    hasSessionQuestionCount = false;
    console.warn('[activity_sessions] questions_answered column missing — the row is written without it. Run: ALTER TABLE activity_sessions ADD COLUMN IF NOT EXISTS questions_answered INT;');
    res = await run(withoutQuestionCount(row));
  }
  return res;
}

// How many questions a session reports getting through. Absent is null — a
// row from before this existed says nothing rather than claiming zero.
function sanitizeQuestionCount(v) {
  const n = Number.parseInt(v, 10);
  if (!Number.isFinite(n) || n <= 0) return null;
  return Math.min(10000, n);
}

const STUDY_SESSION_MODES = new Set([
  'solo', 'training_grounds', 'journey', 'question_bank_practice', 'saudi_mle_practice',
  'ore_lds_practice', 'mehlman_rapid_fire_practice', 'oet_practice',
  'clinical_practice', 'amboss_200_concepts_practice', 'medrx_practice',
]);

app.post('/api/study-session', requireAuth, async (req, res) => {
  const gameMode = (req.body?.game_mode ?? '').toString();
  if (!STUDY_SESSION_MODES.has(gameMode)) {
    return res.status(400).json({ error: `game_mode must be one of: ${[...STUDY_SESSION_MODES].join(', ')}` });
  }
  const seconds = sanitizeSessionSeconds(req.body?.seconds);
  if (seconds <= 0) return res.json({ ok: false });

  const subject = (req.body?.subject ?? '').toString().trim() || null;
  const levelLabel = (req.body?.level_label ?? '').toString().trim().slice(0, 160) || null;
  // A run's own id, made by the client. Sent repeatedly while a run is in
  // progress so a session that is killed (phone swiped away, tab force-closed)
  // still has everything up to its last heartbeat on the timeline — the row is
  // UPDATED each time rather than added, so one run is one entry.
  const runId = (req.body?.run_id ?? '').toString().trim().slice(0, 64) || null;
  // pct is optional: a run abandoned before answering anything has no score to
  // report, and a null outcome_type renders as a plain "—" on the timeline.
  const rawPct = Number(req.body?.pct);
  const hasPct = Number.isFinite(rawPct);
  const pct = hasPct ? Math.max(0, Math.min(100, Math.round(rawPct))) : null;

  if (!supabase) return res.json({ ok: false });
  try {
    // started_at is DERIVED as ended_at - duration, the same approximation
    // Training Grounds, Journey and the question bank already use.
    const endedAt   = new Date();
    const startedAt = new Date(endedAt.getTime() - seconds * 1000);
    const row = {
      user_id:              req.userId,   // requireAuth guarantees a real user
      game_mode:            gameMode,
      subject,
      journey_chapter_name: null,
      journey_level_name:   levelLabel,
      outcome_type:         hasPct ? 'score_pct' : null,
      score_pct:            pct,
      is_win:               null,
      duration_seconds:     seconds,
      started_at:           startedAt.toISOString(),
      ended_at:             endedAt.toISOString(),
      questions_answered:   sanitizeQuestionCount(req.body?.questions),
    };

    if (runId) {
      const { data: existing } = await supabase
        .from('activity_sessions')
        .select('id')
        .eq('user_id', req.userId)
        .eq('client_run_id', runId)
        .maybeSingle();
      if (existing?.id) {
        const { error: upErr } = await sessionWrite(row, r => supabase
          .from('activity_sessions').update(r).eq('id', existing.id));
        if (upErr) console.error('[activity_sessions.study_session_update] failed —', upErr.message);
        return res.json({ ok: !upErr, updated: true, counted: hasSessionQuestionCount });
      }
      row.client_run_id = runId;
    }

    const { error: insErr } = await sessionWrite(row, r => supabase
      .from('activity_sessions').insert(r));
    if (insErr) console.error('[activity_sessions.study_session] failed —', insErr.message);
    res.json({ ok: !insErr, counted: hasSessionQuestionCount });
  } catch (e) {
    console.error('[/api/study-session] threw —', e.message);
    res.json({ ok: false });
  }
});

// ── Daily Activity privacy ────────────────────────────────────────────────────
// users.activity_visibility (activity-privacy-migration.sql): who may see a
// player's Daily Activity timeline and study calendar. The owner always can.
// Private by default (activity-private-default-migration.sql): a player who
// never chose, or a database without the column, shows nothing to others.
// Any failure to check friendship hides rather than shows: private data errs
// closed.
const ACTIVITY_VISIBILITY = ['everyone', 'friends', 'private'];
const ACTIVITY_VISIBILITY_DEFAULT = 'private';
let hasActivityVisibility = true;

async function activityVisibilityOf(userId) {
  if (!supabase || !hasActivityVisibility || !UUID_RE.test(userId)) return ACTIVITY_VISIBILITY_DEFAULT;
  const { data, error } = await supabase.from('users').select('activity_visibility').eq('id', userId).maybeSingle();
  if (error) {
    if (/activity_visibility/.test(error.message || '')) { hasActivityVisibility = false; return ACTIVITY_VISIBILITY_DEFAULT; }
    return 'private';
  }
  return ACTIVITY_VISIBILITY.includes(data?.activity_visibility) ? data.activity_visibility : ACTIVITY_VISIBILITY_DEFAULT;
}

// The friendship rows between two players, both directions, as two plain
// .eq queries. A nested or(and(...),and(...)) filter failed against the live
// database (the error was swallowed), which broke friend requests and this.
async function friendRowsBetween(a, b, cols = 'id, status, user_id') {
  const one = (x, y) => supabase.from('friends').select(cols).eq('user_id', x).eq('friend_id', y);
  const [r1, r2] = await Promise.all([one(a, b), one(b, a)]);
  const error = r1.error || r2.error || null;
  if (error) console.error('[friends] pair lookup failed —', error.code || '', error.message);
  return { rows: [...(r1.data || []), ...(r2.data || [])], error };
}

async function areFriends(a, b) {
  if (!supabase || !UUID_RE.test(a) || !UUID_RE.test(b)) return false;
  const { rows } = await friendRowsBetween(a, b, 'id, status');
  return rows.some(r => r.status === 'accepted');
}

/** { allowed, visibility } for req.userId (may be undefined) viewing ownerId. */
async function activityAccess(viewerId, ownerId) {
  if (viewerId && viewerId === ownerId) return { allowed: true, visibility: await activityVisibilityOf(ownerId) };
  const visibility = await activityVisibilityOf(ownerId);
  if (visibility === 'everyone') return { allowed: true, visibility };
  if (visibility === 'friends' && viewerId) return { allowed: await areFriends(viewerId, ownerId), visibility };
  return { allowed: false, visibility };
}

// Public (no auth) like /api/leaderboard/players — anyone viewing a profile
// sees these stats. Fails soft to zeros so a profile view never breaks.
// Today / this week / streak are day-by-day activity, so they follow the
// owner's Daily Activity privacy setting like the timeline and calendar do;
// only the lifetime total stays public.
app.get('/api/users/:userId/study-stats', optionalAuth, async (req, res) => {
  const zeros = { total_seconds: 0, today_seconds: 0, week_seconds: 0, streak_days: 0 };
  if (!supabase) return res.json(zeros);
  res.set('Cache-Control', 'no-store');

  try {
    const access = await activityAccess(req.userId, req.params.userId);
    const { data, error } = await supabase.rpc('get_study_stats', { p_user_id: req.params.userId });
    if (error) {
      console.warn('[/api/users/:userId/study-stats] rpc failed —', error.message);
      return res.json(zeros);
    }
    // The RPC returns a single-row table; supabase-js hands it back as an array.
    const row = Array.isArray(data) ? data[0] : data;
    if (!access.allowed) {
      return res.json({ ...zeros, total_seconds: Number(row?.total_seconds) || 0, hidden: true, visibility: access.visibility });
    }
    res.json({
      total_seconds: Number(row?.total_seconds) || 0,
      today_seconds: Number(row?.today_seconds) || 0,
      week_seconds:  Number(row?.week_seconds)  || 0,
      streak_days:   Number(row?.streak_days)   || 0,
      visibility: access.visibility,
    });
  } catch (err) {
    console.warn('[/api/users/:userId/study-stats] unavailable —', err.message);
    res.json(zeros);
  }
});

// Per-day study seconds for one calendar month — feeds the Progress page's
// heatmap calendar. Public like study-stats. Reads study_time_daily directly
// (service-role client bypasses RLS); only days that have a row are returned,
// the client fills the gaps. Fails soft to an empty month, never 500s.
app.get('/api/users/:userId/study-time/calendar', optionalAuth, async (req, res) => {
  // Month navigation must always hit the server — never let a browser/CDN
  // serve a cached month grid (Express's default ETag has no max-age policy).
  res.set('Cache-Control', 'no-store');
  const now = new Date();
  let year  = Number(req.query.year);
  let month = Number(req.query.month);
  if (!Number.isInteger(year) || year < 2000 || year > 2100) year = now.getUTCFullYear();
  if (!Number.isInteger(month) || month < 1 || month > 12)   month = now.getUTCMonth() + 1;

  const mm       = String(month).padStart(2, '0');
  const firstDay = `${year}-${mm}-01`;
  // Day 0 of the next month = last day of this month (UTC-safe)
  const lastDay  = `${year}-${mm}-${String(new Date(Date.UTC(year, month, 0)).getUTCDate()).padStart(2, '0')}`;

  if (!supabase) return res.json({ year, month, days: [] });

  try {
    const access = await activityAccess(req.userId, req.params.userId);
    // The calendar itself (seconds per day) is always shown; a private
    // player's days just don't open their Daily Activity log (locked).
    const locked = !access.allowed;
    const { data, error } = await supabase
      .from('study_time_daily')
      .select('study_date, seconds')
      .eq('user_id', req.params.userId)
      .gte('study_date', firstDay)
      .lte('study_date', lastDay)
      .order('study_date', { ascending: true });

    if (error) {
      console.warn('[/api/users/:userId/study-time/calendar] query failed —', error.message);
      return res.json({ year, month, days: [] });
    }

    res.json({
      year,
      month,
      days: (data || []).map(r => ({ date: r.study_date, seconds: r.seconds || 0 })),
      visibility: access.visibility,
      locked,
    });
  } catch (err) {
    console.warn('[/api/users/:userId/study-time/calendar] unavailable —', err.message);
    res.json({ year, month, days: [] });
  }
});

// Public per-subject mastery breakdown for the Progress page. V1 honesty note:
// subject_mastery is only ever written by ranked multiplayer games (awardXP →
// upsertMastery) — solo / Training Grounds / Journey don't record per-subject
// accuracy yet, and the client labels the data accordingly. No auth, same
// pattern as /api/leaderboard/players and /api/users/:userId/study-stats.
app.get('/api/users/:userId/mastery', async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Database not configured.' });
  const { userId } = req.params;

  try {
    const { data: user, error: userErr } = await supabase
      .from('users')
      .select('id, username, avatar_url, level, xp, clan_id')
      .eq('id', userId)
      .maybeSingle();
    // An invalid UUID surfaces as a query error — treat it like a missing user.
    if (userErr || !user) return res.status(404).json({ error: 'User not found.' });

    // Clan tag via the same secondary clans lookup /api/leaderboard/players uses.
    let clanTag = null;
    if (user.clan_id) {
      const { data: clan } = await supabase.from('clans').select('tag').eq('id', user.clan_id).maybeSingle();
      clanTag = clan?.tag || null;
    }

    const publicUser = {
      id:         user.id,
      username:   user.username,
      avatar_url: user.avatar_url,
      level:      user.level,
      xp:         user.xp,
      clan_tag:   clanTag,
    };

    const [masteryRes, subjectsRes] = await Promise.all([
      supabase.from('subject_mastery')
        .select('subject, questions_correct, questions_attempted, mastery_percent')
        .eq('user_id', userId),
      // Same source /api/subjects reads — attaches display name + icon.
      supabase.from('subjects').select('id, name, icon'),
    ]);

    if (masteryRes.error) {
      console.warn('[/api/users/:userId/mastery] subject_mastery unavailable —', masteryRes.error.message);
      return res.json({ user: publicUser, subjects: [], strongest: [], weakest: [], hasData: false });
    }

    const meta = {};
    for (const s of (subjectsRes.data || [])) meta[s.id] = s;
    const prettify = id =>
      String(id).split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

    const subjects = (masteryRes.data || [])
      .map(m => ({
        subject:             m.subject,
        name:                meta[m.subject]?.name || prettify(m.subject),
        icon:                meta[m.subject]?.icon || '📚',
        questions_correct:   m.questions_correct   || 0,
        questions_attempted: m.questions_attempted || 0,
        mastery_percent:     m.mastery_percent     || 0,
      }))
      .sort((a, b) =>
        (b.mastery_percent - a.mastery_percent) ||
        (b.questions_attempted - a.questions_attempted));

    // Nothing attempted = nothing learned about it — not "weak", just absent.
    const qualifying = subjects.filter(s => s.questions_attempted > 0);
    const strongest  = qualifying.slice(0, 3);
    // Bottom 3 of what remains after the strongest; weakest first. No padding —
    // with <=3 qualifying subjects this is simply empty.
    const weakest = qualifying.slice(strongest.length).slice(-3).reverse();

    res.json({ user: publicUser, subjects, strongest, weakest, hasData: qualifying.length > 0 });
  } catch (err) {
    console.warn('[/api/users/:userId/mastery] error —', err.message);
    res.status(404).json({ error: 'User not found.' });
  }
});

// Public recent ranked games for one subject — powers the Progress page's
// per-subject detail modal. No auth, same pattern as /mastery and /study-stats.
// Fail soft: any query problem (including bad UUIDs) returns { subject, games: [] }.
app.get('/api/users/:userId/subject-history/:subject', async (req, res) => {
  const { userId, subject } = req.params;
  if (!supabase) return res.json({ subject, games: [] });
  try {
    const { data, error } = await supabase
      .from('game_history')
      .select('played_at, correct_answers, total_questions, xp_earned, placement')
      .eq('user_id', userId)
      .eq('subject', subject)
      .order('played_at', { ascending: false })
      .limit(20);
    if (error) {
      console.warn('[/api/users/:userId/subject-history] query failed —', error.message);
      return res.json({ subject, games: [] });
    }
    res.json({ subject, games: data || [] });
  } catch (err) {
    console.warn('[/api/users/:userId/subject-history] unavailable —', err.message);
    res.json({ subject, games: [] });
  }
});

// Public game stats for the unified profile page. Aggregates game_history.
// Win semantics: placement === 1. awardXP's own rule is
// `placement === 1 && player.alive` (all three game-end paths sort players
// best-first and pass index+1), but game_history does not store `alive`, so
// placement alone is the best derivable signal — it only diverges from
// users.games_won in the everyone-eliminated edge case.
// select('*') is deliberate: code inserts game_mode but schema.sql lacks the
// column (known drift) — read it defensively and fall back to battle_royale.
// Fail soft: any error or no rows → zeros/empty with 200.
app.get('/api/users/:userId/game-stats', async (req, res) => {
  const { userId } = req.params;
  const empty = { total_games: 0, wins: 0, win_rate: 0, total_correct_answers: 0, recent_matches: [] };
  if (!supabase) return res.json(empty);
  try {
    const { data, error } = await supabase
      .from('game_history')
      .select('*')
      .eq('user_id', userId)
      .order('played_at', { ascending: false });
    if (error) {
      console.warn('[/api/users/:userId/game-stats] query failed —', error.message);
      return res.json(empty);
    }
    const rows = data || [];
    const wins = rows.filter(g => g.placement === 1).length;
    const totalCorrect = rows.reduce((s, g) => s + (g.correct_answers || 0), 0);
    res.json({
      total_games: rows.length,
      wins,
      win_rate: rows.length > 0 ? Math.round((wins / rows.length) * 100) : 0,
      total_correct_answers: totalCorrect,
      recent_matches: rows.slice(0, 15).map(g => ({
        subject: g.subject || 'all',
        mode: g.game_mode || 'battle_royale',
        is_win: g.placement === 1,
        correct_answers: g.correct_answers || 0,
        total_questions: g.total_questions || 0,
        played_at: g.played_at,
      })),
    });
  } catch (err) {
    console.warn('[/api/users/:userId/game-stats] unavailable —', err.message);
    res.json(empty);
  }
});

// Public per-day activity log — powers the Daily Activity page. No auth, same
// pattern as /game-stats and /study-stats above.
//
// Sessions are bucketed by ended_at, not started_at: every writer sets ended_at
// from a real clock, whereas started_at is DERIVED (ended_at - duration) for
// Journey and Training Grounds, so it can drift across a midnight boundary.
// The day window is UTC, matching the server's own "today".
// Fail soft: bad date, query error or no rows → { date, sessions: [] } with 200.
app.get('/api/users/:userId/activity-sessions', optionalAuth, async (req, res) => {
  const { userId } = req.params;
  const raw     = (req.query.date ?? '').toString();
  const utcToday = new Date().toISOString().slice(0, 10);
  // Must be well-formed AND a real calendar date (rejects e.g. 2026-02-31)
  const valid = /^\d{4}-\d{2}-\d{2}$/.test(raw)
    && !Number.isNaN(Date.parse(`${raw}T00:00:00Z`))
    && new Date(`${raw}T00:00:00Z`).toISOString().slice(0, 10) === raw;
  const date = valid ? raw : utcToday;

  if (!supabase) return res.json({ date, sessions: [] });
  try {
    const access = await activityAccess(req.userId, userId);
    if (!access.allowed) return res.json({ date, sessions: [], hidden: true, visibility: access.visibility });
    const { dayStart, dayEnd } = localDayWindow(date, req.query.tz);
    // Selecting a column that is not there fails the WHOLE query, and this
    // endpoint answers a failure with an empty list — so naming
    // questions_answered before its migration has run would not cost the
    // count, it would blank the entire day's timeline for everyone. The
    // column is asked for optimistically and dropped for good on the first
    // query that proves it missing.
    const BASE_COLS = 'id, game_mode, subject, journey_chapter_name, journey_level_name, outcome_type, score_pct, is_win, duration_seconds, started_at, ended_at';
    const read = (cols) => supabase
      .from('activity_sessions')
      .select(cols)
      .eq('user_id', userId)
      .gte('ended_at', dayStart)
      .lt('ended_at', dayEnd)
      .order('ended_at', { ascending: true });

    let { data, error } = await read(
      hasSessionQuestionCount ? `${BASE_COLS}, questions_answered` : BASE_COLS);
    if (error && isMissingQuestionCount(error)) {
      hasSessionQuestionCount = false;
      console.warn('[activity_sessions] questions_answered column missing — the timeline is served without it. Run: ALTER TABLE activity_sessions ADD COLUMN IF NOT EXISTS questions_answered INT;');
      ({ data, error } = await read(BASE_COLS));
    }
    if (error) {
      console.warn('[/api/users/:userId/activity-sessions] query failed —', error.message);
      return res.json({ date, sessions: [] });
    }
    const threshold = Number(gameSettings.journeyThreshold) || 50;
    const sessions = (data || []).map(s => (
      s.game_mode === 'journey'
        ? { ...s, journey_passed: Number(s.score_pct) >= threshold }
        : s
    ));
    res.json({ date, sessions, visibility: access.visibility });
  } catch (err) {
    console.warn('[/api/users/:userId/activity-sessions] unavailable —', err.message);
    res.json({ date, sessions: [] });
  }
});

// ── Daily Activity gap notes ──────────────────────────────────────────────────
// The Daily Activity timeline renders a "break" between two consecutive
// sessions; these endpoints let the OWNER annotate why a break happened
// ("work shift", "sick", "revision on paper"). A note is keyed by the instant
// the gap starts — i.e. the end of the session before it — so if that gap later
// splits because a session lands inside it, the note stays with the first half
// rather than being orphaned.
//
// Deliberately owner-only, both read and write: /activity/:userId is a PUBLIC
// page, and "why I didn't study" is personal (illness, work, family). Notes are
// never returned for anyone but the requesting user.
let hasGapNotes = true;
// Optimistic, like every other late-added column in this file: assume it is
// there, and fall back for the rest of the process once a query proves it is
// not. The note half of this feature keeps working either way.
let hasGapKind = true;
// What a gap was. Mirrors GAP_REASONS in ActivityPage.jsx — the client
// decides how each one READS and whether it is weighed as a break, but the
// server decides which ones may be stored at all, so an unknown value from a
// hand-made request is dropped rather than written.
const GAP_KINDS = [
  'sleep', 'nap', 'meal', 'exercise', 'entertainment',
  'work', 'lectures', 'travel', 'unwell',
];
// 42P01 = undefined_table; PostgREST reports an unknown table as PGRST205.
// `table` narrows the message-text fallbacks to one table, for callers that
// have several optional tables in play and must not confuse them.
function isMissingTable(error, table = null) {
  if (!error) return false;
  const msg = `${error.message || ''} ${error.details || ''}`.toLowerCase();
  if (error.code === '42P01' || error.code === 'PGRST205') return true;
  if (!table) return false;
  const t = table.toLowerCase();
  return (msg.includes(t) && msg.includes('does not exist')) ||
         (msg.includes('could not find the table') && msg.includes(t));
}

const GAP_NOTE_MAX = 500;

/**
 * The UTC window of one LOCAL calendar day. `tz` is the client's
 * getTimezoneOffset() (minutes to add to local time to reach UTC). Without
 * it the day was read as UTC midnight to midnight, so anyone away from UTC
 * saw late-evening sessions on the next day (or early ones on the day before).
 * A missing or impossible offset falls back to UTC, as before.
 */
function localDayWindow(date, tz) {
  const off = Number(tz);
  const shift = Number.isFinite(off) && Math.abs(off) <= 840 ? Math.round(off) * 60000 : 0;
  const startMs = Date.parse(`${date}T00:00:00Z`) + shift;
  return { dayStart: new Date(startMs).toISOString(), dayEnd: new Date(startMs + 86400000).toISOString() };
}

app.get('/api/activity/gap-notes', requireAuth, async (req, res) => {
  const raw = (req.query.date ?? '').toString();
  const valid = /^\d{4}-\d{2}-\d{2}$/.test(raw)
    && !Number.isNaN(Date.parse(`${raw}T00:00:00Z`))
    && new Date(`${raw}T00:00:00Z`).toISOString().slice(0, 10) === raw;
  const date = valid ? raw : new Date().toISOString().slice(0, 10);

  if (!supabase || !hasGapNotes) return res.json({ date, notes: {}, kinds: {} });
  try {
    const { dayStart, dayEnd } = localDayWindow(date, req.query.tz);
    const read = (withKind) => supabase
      .from('activity_gap_notes')
      .select(withKind ? 'gap_start, note, kind' : 'gap_start, note')
      .eq('user_id', req.userId)
      .gte('gap_start', dayStart)
      .lt('gap_start', dayEnd);

    let { data, error } = await read(hasGapKind);
    if (error && hasGapKind && isMissingColumn(error, 'kind')) {
      hasGapKind = false;
      console.warn('[gap-notes] no kind column — run the ALTER in schema.sql to mark gaps as sleep');
      ({ data, error } = await read(false));
    }
    if (error) {
      if (isMissingTable(error, 'activity_gap_notes')) {
        hasGapNotes = false;
        console.warn('[gap-notes] activity_gap_notes table missing — run the migration in schema.sql');
      }
      return res.json({ date, notes: {}, kinds: {} });
    }
    // Keyed by the gap's start instant, normalised to ISO so the client can
    // look a note up by the same key it computes for the gap.
    const notes = {};
    const kinds = {};
    for (const row of data || []) {
      const key = new Date(row.gap_start).toISOString();
      if (row.note) notes[key] = row.note;
      if (row.kind) kinds[key] = row.kind;
    }
    res.json({ date, notes, kinds });
  } catch (err) {
    console.warn('[gap-notes] unavailable —', err.message);
    res.json({ date, notes: {} });
  }
});

// Upsert (or, on an empty note, delete) the note for one gap. Always writes
// against req.userId — a client cannot annotate someone else's timeline.
app.put('/api/activity/gap-notes', requireAuth, async (req, res) => {
  const gapStartRaw = (req.body?.gap_start ?? '').toString();
  const ts = Date.parse(gapStartRaw);
  if (Number.isNaN(ts)) return res.status(400).json({ error: 'gap_start must be an ISO timestamp' });
  const gapStart = new Date(ts).toISOString();
  const note = (req.body?.note ?? '').toString().trim().slice(0, GAP_NOTE_MAX);
  // 'sleep', or nothing. An unknown value is dropped rather than stored, so a
  // hand-made request cannot put a kind in the table the page cannot render.
  const rawKind = (req.body?.kind ?? '').toString().trim().toLowerCase();
  const kind = GAP_KINDS.includes(rawKind) ? rawKind : null;

  if (!supabase || !hasGapNotes) return res.json({ ok: false });
  try {
    // The row carries two independent things now, so it goes only when BOTH
    // are gone — clearing the note on a gap marked as sleep must not quietly
    // unmark it.
    if (!note && !kind) {
      const { error } = await supabase
        .from('activity_gap_notes')
        .delete()
        .eq('user_id', req.userId)
        .eq('gap_start', gapStart);
      if (error) throw error;
      return res.json({ ok: true, note: '', kind: null });
    }
    const base = {
      user_id: req.userId,
      gap_start: gapStart,
      note,
      updated_at: new Date().toISOString(),
    };
    const write = (withKind) => supabase
      .from('activity_gap_notes')
      .upsert(withKind ? { ...base, kind } : base, { onConflict: 'user_id,gap_start' });

    let { error } = await write(hasGapKind);
    if (error && hasGapKind && isMissingColumn(error, 'kind')) {
      hasGapKind = false;
      console.warn('[gap-notes] no kind column — run the ALTER in schema.sql to mark gaps as sleep');
      // Without the column a sleep mark cannot be stored at all. Say so
      // rather than reporting a save that did not happen — this page has
      // been bitten by exactly that before.
      if (kind) return res.json({ ok: false, reason: 'missing_column' });
      ({ error } = await write(false));
    }
    if (error) throw error;
    res.json({ ok: true, note, kind });
  } catch (err) {
    if (isMissingTable(err, 'activity_gap_notes')) {
      hasGapNotes = false;
      console.warn('[gap-notes] activity_gap_notes table missing — run the migration in schema.sql');
    } else {
      console.warn('[gap-notes write] failed —', err.message);
    }
    res.json({ ok: false });
  }
});

// ── Clan API ───────────────────────────────────────────────────────────────────

app.post('/api/clans', requireAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Database not configured.' });
  const { name, tag } = req.body;
  if (!name || !tag) return res.status(400).json({ error: 'name and tag required.' });
  if (name.trim().length < 3 || name.trim().length > 50)
    return res.status(400).json({ error: 'Clan name must be 3–50 characters.' });
  if (!/^[A-Z0-9]{2,4}$/i.test(tag.trim()))
    return res.status(400).json({ error: 'Tag must be 2–4 letters/numbers.' });
  try {
    const { data: user } = await supabase.from('users').select('clan_id').eq('id', req.userId).single();
    if (user?.clan_id) return res.status(400).json({ error: 'Leave your current clan first.' });
    const { data: clan, error: clanErr } = await supabase.from('clans').insert({
      name: name.trim(), tag: tag.toUpperCase().trim(), created_by: req.userId, total_xp: 0,
    }).select().single();
    if (clanErr) {
      if (clanErr.code === '23505') return res.status(409).json({ error: 'Clan name or tag already taken.' });
      return res.status(500).json({ error: clanErr.message });
    }
    await Promise.all([
      supabase.from('clan_members').insert({ clan_id: clan.id, user_id: req.userId, role: 'owner' }),
      supabase.from('users').update({ clan_id: clan.id }).eq('id', req.userId),
    ]);
    res.json({ ok: true, clan });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/clans/search', async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Database not configured.' });
  const q = (req.query.q || '').trim();
  if (q.length < 2) return res.json({ clans: [] });
  try {
    const { data: clans } = await supabase.from('clans')
      .select('id, name, tag, total_xp').ilike('name', `%${q}%`).limit(10);
    if (!clans?.length) return res.json({ clans: [] });
    const ids = clans.map(c => c.id);
    const { data: members } = await supabase.from('clan_members').select('clan_id').in('clan_id', ids);
    const counts = {};
    (members || []).forEach(m => { counts[m.clan_id] = (counts[m.clan_id] || 0) + 1; });
    res.json({ clans: clans.map(c => ({ ...c, member_count: counts[c.id] || 0 })) });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/clans/leaderboard', async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Database not configured.' });
  try {
    const { data: clans } = await supabase.from('clans')
      .select('id, name, tag, total_xp').order('total_xp', { ascending: false }).limit(10);
    if (!clans?.length) return res.json({ clans: [] });
    const ids = clans.map(c => c.id);
    const { data: members } = await supabase.from('clan_members').select('clan_id').in('clan_id', ids);
    const counts = {};
    (members || []).forEach(m => { counts[m.clan_id] = (counts[m.clan_id] || 0) + 1; });
    res.json({ clans: clans.map(c => ({ ...c, member_count: counts[c.id] || 0 })) });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/clans/:id/join', requireAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Database not configured.' });
  try {
    const { data: user } = await supabase.from('users').select('clan_id').eq('id', req.userId).single();
    if (user?.clan_id) return res.status(400).json({ error: 'Leave your current clan first.' });
    const { data: clan } = await supabase.from('clans').select('id, name, tag').eq('id', req.params.id).single();
    if (!clan) return res.status(404).json({ error: 'Clan not found.' });
    await Promise.all([
      supabase.from('clan_members').insert({ clan_id: clan.id, user_id: req.userId, role: 'member' }),
      supabase.from('users').update({ clan_id: clan.id }).eq('id', req.userId),
    ]);
    res.json({ ok: true, clan });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/clans/leave', requireAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Database not configured.' });
  try {
    const { data: user } = await supabase.from('users').select('clan_id').eq('id', req.userId).single();
    if (!user?.clan_id) return res.status(400).json({ error: 'You are not in a clan.' });
    const clanId = user.clan_id;
    const { data: membership } = await supabase.from('clan_members')
      .select('role').eq('clan_id', clanId).eq('user_id', req.userId).single();
    await Promise.all([
      supabase.from('clan_members').delete().eq('clan_id', clanId).eq('user_id', req.userId),
      supabase.from('users').update({ clan_id: null }).eq('id', req.userId),
    ]);
    if (membership?.role === 'owner') {
      const { data: remaining } = await supabase.from('clan_members')
        .select('user_id').eq('clan_id', clanId).limit(1);
      if (!remaining?.length) {
        await supabase.from('clans').delete().eq('id', clanId);
        return res.json({ ok: true });
      }
      await supabase.from('clan_members')
        .update({ role: 'owner' }).eq('clan_id', clanId).eq('user_id', remaining[0].user_id);
    }
    // Recalculate clan total_xp from remaining members
    const { data: remainingMembers } = await supabase.from('clan_members')
      .select('user:user_id(xp)').eq('clan_id', clanId);
    const newTotal = (remainingMembers || []).reduce((s, m) => s + (m.user?.xp || 0), 0);
    await supabase.from('clans').update({ total_xp: newTotal }).eq('id', clanId);
    res.json({ ok: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Get user's clan
app.get('/api/clans/user/:userId', async (req, res) => {
  if (!supabase) return res.json(null);
  try {
    const { userId } = req.params;
    const { data: membership } = await supabase
      .from('clan_members')
      .select('*, clan:clan_id(*)')
      .eq('user_id', userId)
      .single();

    if (!membership?.clan) return res.json(null);

    res.json(membership.clan);
  } catch (err) {
    console.error('[clans/user] Error:', err.message);
    res.json(null);
  }
});

// Get clan details with members
app.get('/api/clans/:clanId', async (req, res) => {
  if (!supabase) return res.json(null);
  try {
    const { clanId } = req.params;

    // Get clan info
    const { data: clan } = await supabase
      .from('clans')
      .select('*')
      .eq('id', clanId)
      .single();

    if (!clan) return res.json(null);

    // Get clan members with user details
    const { data: members } = await supabase
      .from('clan_members')
      .select(`
        *,
        user:user_id (
          id,
          username,
          avatar_url,
          level,
          xp,
          wins,
          losses
        )
      `)
      .eq('clan_id', clanId);

    // Enhance members with calculated fields
    const enhancedMembers = (members || []).map(m => ({
      ...m,
      user: {
        ...m.user,
        clan_xp: m.clan_xp || 0,
        trophies: m.trophies || 0,
        status: Math.random() > 0.6 ? 'online' : `${Math.floor(Math.random() * 24)}h ago`, // TODO: Real status
        last_seen: new Date().toISOString()
      }
    }));

    res.json({
      ...clan,
      members: enhancedMembers,
      perks: getClanPerks(clan.level)
    });
  } catch (err) {
    console.error('[clans/:id] Error:', err.message);
    res.status(500).json(null);
  }
});

// Get clan chat messages
app.get('/api/clans/:clanId/chat', async (req, res) => {
  if (!supabase) return res.json([]);
  try {
    const { clanId } = req.params;

    // Check if clan_chat table exists
    const { data, error } = await supabase
      .from('clan_chat')
      .select(`
        *,
        user:user_id (
          id,
          username,
          avatar_url
        )
      `)
      .eq('clan_id', clanId)
      .order('created_at', { ascending: false })
      .limit(50);

    if (error) {
      console.error('[clans/chat] Error:', error.message);
      return res.json([]);
    }

    // Return messages in chronological order
    res.json((data || []).reverse());
  } catch (err) {
    console.error('[clans/chat] Error:', err.message);
    res.json([]);
  }
});

// Send clan chat message
app.post('/api/clans/:clanId/chat', async (req, res) => {
  if (!supabase) return res.status(503).json({ success: false, error: 'Database not configured' });
  try {
    const { clanId } = req.params;
    const { userId, message } = req.body;

    if (!userId || !message?.trim()) {
      return res.status(400).json({ success: false, error: 'userId and message required' });
    }

    // Insert message
    const { data, error } = await supabase
      .from('clan_chat')
      .insert({
        clan_id: clanId,
        user_id: userId,
        message: message.trim(),
        created_at: new Date().toISOString()
      })
      .select(`
        *,
        user:user_id (
          id,
          username,
          avatar_url
        )
      `)
      .single();

    if (error) {
      console.error('[clans/chat/post] Error:', error.message);
      return res.status(500).json({ success: false, error: error.message });
    }

    res.json({ success: true, message: data });
  } catch (err) {
    console.error('[clans/chat/post] Error:', err.message);
    res.status(500).json({ success: false, error: err.message });
  }
});

// ── JOIN REQUEST ─────────────────────────────────────
app.post('/api/clans/:clanId/request', async (req, res) => {
  if (!supabase) return res.status(503).json({ success: false, error: 'Database not configured' });
  try {
    const { clanId } = req.params;
    const { userId, message } = req.body;

    // Check not already in a clan
    const { data: existing } = await supabase
      .from('clan_members')
      .select('id')
      .eq('user_id', userId)
      .single();
    if (existing) return res.status(400).json({ success: false, error: 'Already in a clan' });

    // Check not already requested
    const { data: requested } = await supabase
      .from('clan_join_requests')
      .select('id, status')
      .eq('clan_id', clanId)
      .eq('user_id', userId)
      .single();
    if (requested) return res.status(400).json({ success: false, error: 'Request already sent' });

    // Get clan to check if Open type
    const { data: clan } = await supabase
      .from('clans')
      .select('type, required_trophies')
      .eq('id', clanId)
      .single();

    if (clan?.type === 'Open') {
      // Auto join for open clans
      await supabase.from('clan_members').insert({
        clan_id: clanId,
        user_id: userId,
        role: 'Member',
        joined_at: new Date().toISOString(),
        clan_xp: 0,
        trophies: 0
      });
      return res.json({ success: true, joined: true, message: 'Joined clan!' });
    }

    // Create join request for invite-only clans
    const { error } = await supabase
      .from('clan_join_requests')
      .insert({ clan_id: clanId, user_id: userId, message: message || '', status: 'pending' });

    if (error) throw error;
    res.json({ success: true, joined: false, message: 'Join request sent!' });
  } catch(e) {
    console.error('[clan/request] Error:', e.message);
    res.status(500).json({ success: false, error: e.message });
  }
});

// ── GET JOIN REQUESTS (for leader/elder) ─────────────
app.get('/api/clans/:clanId/requests', async (req, res) => {
  if (!supabase) return res.status(503).json([]);
  try {
    const { clanId } = req.params;
    const { data } = await supabase
      .from('clan_join_requests')
      .select('*, user:user_id(id, username, level, xp, avatar_url)')
      .eq('clan_id', clanId)
      .eq('status', 'pending')
      .order('created_at', { ascending: false });
    res.json(data || []);
  } catch(e) {
    console.error('[clan/requests/get] Error:', e.message);
    res.json([]);
  }
});

// ── APPROVE/DENY JOIN REQUEST ─────────────────────────
app.post('/api/clans/:clanId/requests/:requestId/:action', async (req, res) => {
  if (!supabase) return res.status(503).json({ success: false, error: 'Database not configured' });
  try {
    const { clanId, requestId, action } = req.params;
    const { leaderId } = req.body;

    // Verify requester is leader/elder
    const { data: leaderMember } = await supabase
      .from('clan_members')
      .select('role')
      .eq('clan_id', clanId)
      .eq('user_id', leaderId)
      .single();
    if (!leaderMember || !['Leader', 'Elder'].includes(leaderMember.role)) {
      return res.status(403).json({ success: false, error: 'Not authorized' });
    }

    const { data: request } = await supabase
      .from('clan_join_requests')
      .select('*')
      .eq('id', requestId)
      .single();

    if (!request) return res.status(404).json({ success: false, error: 'Request not found' });

    if (action === 'approve') {
      await supabase.from('clan_members').insert({
        clan_id: clanId,
        user_id: request.user_id,
        role: 'Member',
        joined_at: new Date().toISOString(),
        clan_xp: 0,
        trophies: 0
      });
    }

    await supabase
      .from('clan_join_requests')
      .update({ status: action === 'approve' ? 'approved' : 'denied' })
      .eq('id', requestId);

    res.json({ success: true });
  } catch(e) {
    console.error('[clan/requests/action] Error:', e.message);
    res.status(500).json({ success: false, error: e.message });
  }
});

// ── LEAVE/KICK CLAN ─────────────────────────────────────
app.delete('/api/clans/:clanId/members/:userId', async (req, res) => {
  if (!supabase) return res.status(503).json({ success: false, error: 'Database not configured' });
  try {
    const { clanId, userId } = req.params;
    const { kickedBy } = req.body;

    // Check if being kicked by someone else
    if (kickedBy && kickedBy !== userId) {
      const { data: kicker } = await supabase
        .from('clan_members')
        .select('role')
        .eq('clan_id', clanId)
        .eq('user_id', kickedBy)
        .single();
      if (!kicker || !['Leader', 'Elder'].includes(kicker.role)) {
        return res.status(403).json({ success: false, error: 'Not authorized to kick members' });
      }
    }

    // Check if user is the leader
    const { data: member } = await supabase
      .from('clan_members')
      .select('role')
      .eq('clan_id', clanId)
      .eq('user_id', userId)
      .single();

    if (member?.role === 'Leader') {
      // Count other members
      const { count } = await supabase
        .from('clan_members')
        .select('*', { count: 'exact', head: true })
        .eq('clan_id', clanId);

      if (count > 1) {
        return res.status(400).json({ success: false, error: 'Transfer leadership before leaving' });
      }

      // Last member - delete clan
      await supabase.from('clans').delete().eq('id', clanId);
    }

    await supabase
      .from('clan_members')
      .delete()
      .eq('clan_id', clanId)
      .eq('user_id', userId);

    res.json({ success: true });
  } catch(e) {
    console.error('[clan/members/delete] Error:', e.message);
    res.status(500).json({ success: false, error: e.message });
  }
});

// ── PROMOTE/DEMOTE MEMBER ─────────────────────────────
app.put('/api/clans/:clanId/members/:userId/role', async (req, res) => {
  if (!supabase) return res.status(503).json({ success: false, error: 'Database not configured' });
  try {
    const { clanId, userId } = req.params;
    const { newRole, leaderId } = req.body;

    // Verify requester is Leader
    const { data: leader } = await supabase
      .from('clan_members')
      .select('role')
      .eq('clan_id', clanId)
      .eq('user_id', leaderId)
      .single();
    if (!leader || leader.role !== 'Leader') {
      return res.status(403).json({ success: false, error: 'Only the Leader can change roles' });
    }

    const { error } = await supabase
      .from('clan_members')
      .update({ role: newRole })
      .eq('clan_id', clanId)
      .eq('user_id', userId);

    if (error) throw error;
    res.json({ success: true });
  } catch(e) {
    console.error('[clan/members/role] Error:', e.message);
    res.status(500).json({ success: false, error: e.message });
  }
});

// ── UPDATE CLAN SETTINGS ─────────────────────────────
app.put('/api/clans/:clanId', async (req, res) => {
  if (!supabase) return res.status(503).json({ success: false, error: 'Database not configured' });
  try {
    const { clanId } = req.params;
    const { leaderId, name, description, type, location, required_trophies, tag, banner_url, crest_url } = req.body;

    const { data: leader } = await supabase
      .from('clan_members')
      .select('role')
      .eq('clan_id', clanId)
      .eq('user_id', leaderId)
      .single();
    if (!leader || leader.role !== 'Leader') {
      return res.status(403).json({ success: false, error: 'Only the Leader can update clan settings' });
    }

    const updateData = {
      name,
      description,
      type,
      location,
      required_trophies,
      tag: tag?.toUpperCase().slice(0, 5)
    };

    if (banner_url !== undefined) updateData.banner_url = banner_url;
    if (crest_url !== undefined) updateData.crest_url = crest_url;

    const { error } = await supabase
      .from('clans')
      .update(updateData)
      .eq('id', clanId);

    if (error) throw error;
    res.json({ success: true });
  } catch(e) {
    console.error('[clan/update] Error:', e.message);
    res.status(500).json({ success: false, error: e.message });
  }
});

// ── BROWSE CLANS ─────────────────────────────────────
app.get('/api/clans', async (req, res) => {
  if (!supabase) return res.status(503).json({ clans: [], total: 0 });
  try {
    const { search, type, page = 1 } = req.query;
    const sort = ['score', 'rank', 'level', 'xp', 'created_at', 'name'].includes(req.query.sort) ? req.query.sort : 'score';
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 20));
    const offset = (parseInt(page) - 1) * parseInt(limit);

    let query = supabase
      .from('clans')
      .select('*, member_count:clan_members(count)', { count: 'exact' })
      .order(sort, { ascending: false })
      .range(offset, offset + parseInt(limit) - 1);

    if (search) query = query.ilike('name', `%${search}%`);
    if (type) query = query.eq('type', type);

    const { data, count, error } = await query;
    if (error) throw error;

    res.json({ clans: data || [], total: count || 0 });
  } catch(e) {
    console.error('[clans/browse] Error:', e.message);
    res.json({ clans: [], total: 0 });
  }
});

// ── ONLINE STATUS ─────────────────────────────────────
// ── Study presence ──────────────────────────────────────────────────────────
// Most study pages (Medworld, SMLE, HY Flashcards, the dashboard) never open a
// socket, so a signed-in tab also sends a small heartbeat saying what it is on.
// Kept in memory only: it is "right now" information, and a restart losing it
// just means everyone reads as offline until their next beat (<= 15s).
// Background tabs are throttled by the browser (as rarely as once a minute),
// so the TTL leaves room for that; a closing tab says so straight away.
const { tabPresence, PRESENCE_TTL_MS } = require('./social/tabPresence');
// userId -> { lastBeat, tabs: Map<tabId, { beat, hidden, activity, since }> }
// Each open tab beats on its own and says whether it is in the background.
// Someone is "idle" when every tab they have open is hidden.
const studyPresence = new Map();

const presenceOf = (userId, now) => tabPresence(studyPresence.get(userId), now);

const cleanPresenceText = (v, max) => {
  if (v == null) return null;
  const t = String(v).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max);
  return t || null;
};

app.post('/api/presence/heartbeat', requireAuth, rateLimit(120, 60 * 1000), (req, res) => {
  const raw = req.body?.activity;
  const activity = raw && typeof raw === 'object'
    ? {
        mode:   cleanPresenceText(raw.mode, 40),
        label:  cleanPresenceText(raw.label, 60),
        detail: cleanPresenceText(raw.detail, 80),
      }
    : null;
  const tabId = String(req.body?.tab || 'default').replace(/[^\w-]/g, '').slice(0, 40) || 'default';
  let entry = studyPresence.get(req.userId);
  if (!entry) { entry = { tabs: new Map(), lastBeat: 0 }; studyPresence.set(req.userId, entry); }
  const now = Date.now();
  entry.lastBeat = now;
  if (req.body?.closing === true) {
    entry.tabs.delete(tabId);
  } else {
    const prev = entry.tabs.get(tabId);
    const act = activity?.label ? activity : null;
    const same = prev?.activity && act
      && prev.activity.mode === act.mode && prev.activity.label === act.label
      && prev.activity.detail === act.detail;
    entry.tabs.set(tabId, { beat: now, hidden: req.body?.hidden === true, activity: act, since: same ? prev.since : now });
    if (entry.tabs.size > 20) entry.tabs.delete(entry.tabs.keys().next().value);
  }
  // Sweep stale entries now and then so the map can't grow without bound.
  if (studyPresence.size > 500 && Math.random() < 0.05) {
    for (const [id, e] of studyPresence) {
      const p = presenceOf(id, now);
      if (p?.gone && now - e.lastBeat > PRESENCE_TTL_MS) studyPresence.delete(id);
    }
  }
  res.json({ ok: true });
});

app.post('/api/users/online-status', async (req, res) => {
  try {
    const { userIds: rawIds } = req.body || {};
    if (!Array.isArray(rawIds) || !rawIds.length) return res.json({});
    // Only real account ids: one bad value in .in() fails the whole query.
    const userIds = [...new Set(rawIds.map(String).filter(id => UUID_RE.test(id)))].slice(0, 300);
    if (!userIds.length) return res.json({});

    // What someone is studying is only told to their friends. The online dot
    // stays public, as before.
    let friendSet = new Set();
    const auth = req.headers.authorization;
    const viewer = auth?.startsWith('Bearer ') ? verifyToken(auth.slice(7))?.userId : null;
    if (supabase && viewer && UUID_RE.test(String(viewer))) {
      const { data: fr } = await supabase
        .from('friends')
        .select('user_id, friend_id')
        .or(`user_id.eq.${viewer},friend_id.eq.${viewer}`)
        .eq('status', 'accepted');
      friendSet = new Set((fr || []).map(f => (f.user_id === viewer ? f.friend_id : f.user_id)));
    }

    // The columns are only a fallback for "last seen"; the live socket and
    // heartbeat maps decide who is online. A failed read (a missing column)
    // used to blank the whole answer, so everyone showed offline.
    let rows = [];
    for (const cols of supabase ? ['id, is_online, last_seen', 'id, last_seen', 'id'] : []) {
      const { data, error } = await supabase.from('users').select(cols).in('id', userIds);
      if (!error) { rows = data || []; break; }
      console.warn(`[online-status] users read (${cols}) failed —`, error.message);
    }
    const rowById = new Map(rows.map(r => [r.id, r]));

    // Which sockets are in a match right now: a lobby past 'waiting' and not
    // finished. Built once per request from the in-memory lobbies.
    const inMatchBySocket = new Map();
    for (const lobby of lobbies.values()) {
      if (lobby.status === 'waiting' || lobby.status === 'game_over') continue;
      for (const sid of lobby.players.keys()) inMatchBySocket.set(sid, lobby.gameMode);
    }

    // A friend sitting in a lobby that is still waiting (and has room) can be
    // joined straight from the Friends page. Only friends see the code.
    const lobbyByUser = friendSet.size ? lobbiesByUser() : new Map();

    const statusMap = {};
    const now = Date.now();
    userIds.forEach(id => {
      const u = rowById.get(id) || { id };
      const fl = friendSet.has(u.id) ? lobbyByUser.get(u.id) : null;
      const joinableLobby = fl && fl.status === 'waiting' && fl.players.size < lobbyCapacity(fl.gameMode)
        ? { code: fl.id, gameMode: fl.gameMode, players: fl.players.size }
        : null;
      const socketId = onlineUsers.get(u.id);
      const beat = presenceOf(u.id, now);
      const beating = Boolean(beat && !beat.gone);
      const studying = beating && beat.activity && friendSet.has(u.id)
        ? { ...beat.activity, since: new Date(beat.since).toISOString() }
        : null;
      // Idle = the site is open, but only in background tabs. A live socket
      // with no heartbeat says nothing about the tab, so that reads online.
      const idle = Boolean(beating && beat.idle);
      statusMap[u.id] = {
        // is_online alone goes stale: a server restart never runs the
        // disconnect handler, leaving it true forever. The live socket map and
        // the heartbeat map are the authority on this (single) instance.
        online: Boolean(socketId || beating),
        idle,
        // A heartbeat is fresher than the column, which only moves on socket
        // connect/disconnect.
        lastSeen: beat?.beat ? new Date(Math.max(beat.beat, new Date(u.last_seen || 0).getTime())).toISOString() : (u.last_seen || null),
        inMatch: Boolean(socketId && inMatchBySocket.has(socketId)),
        gameMode: socketId ? inMatchBySocket.get(socketId) || null : null,
        studying,
        lobby: joinableLobby,
      };
    });

    res.json(statusMap);
  } catch(e) {
    console.error('[online-status] Error:', e.message);
    res.status(500).json({});
  }
});

// ── CLAN QUESTS ─────────────────────────────────────
app.get('/api/clans/:clanId/quests', async (req, res) => {
  if (!supabase) return res.json([]);
  try {
    const { clanId } = req.params;
    const { data, error } = await supabase
      .from('clan_quests')
      .select('*')
      .eq('clan_id', clanId)
      .eq('status', 'active')
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json(data || []);
  } catch(e) {
    console.error('[clan/quests/get] Error:', e.message);
    res.json([]);
  }
});

app.post('/api/clans/:clanId/quests', async (req, res) => {
  if (!supabase) return res.status(503).json({ success: false, error: 'Database not configured' });
  try {
    const { clanId } = req.params;
    const { userId, name, description, type, target, reward_gems, reward_coins, reward_xp, expires_hours } = req.body;

    // Verify leader/elder
    const { data: member } = await supabase
      .from('clan_members')
      .select('role')
      .eq('clan_id', clanId)
      .eq('user_id', userId)
      .single();

    if (!member || !['Leader', 'Elder'].includes(member.role)) {
      return res.status(403).json({ success: false, error: 'Not authorized' });
    }

    const expiresAt = expires_hours
      ? new Date(Date.now() + expires_hours * 60 * 60 * 1000).toISOString()
      : new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(); // 7 days default

    const { data, error } = await supabase
      .from('clan_quests')
      .insert({
        clan_id: clanId,
        name,
        description,
        type: type || 'damage',
        target: target || 1000,
        progress: 0,
        reward_gems: reward_gems || 50,
        reward_coins: reward_coins || 500,
        reward_xp: reward_xp || 1000,
        status: 'active',
        expires_at: expiresAt
      })
      .select()
      .single();

    if (error) throw error;
    res.json({ success: true, quest: data });
  } catch(e) {
    console.error('[clan/quests/post] Error:', e.message);
    res.status(500).json({ success: false, error: e.message });
  }
});

app.put('/api/clans/:clanId/quests/:questId/progress', async (req, res) => {
  if (!supabase) return res.status(503).json({ success: false });
  try {
    const { clanId, questId } = req.params;
    const { amount } = req.body;

    const { data: quest } = await supabase
      .from('clan_quests')
      .select('*')
      .eq('id', questId)
      .eq('clan_id', clanId)
      .single();

    if (!quest) return res.status(404).json({ success: false });

    const newProgress = Math.min(quest.target, (quest.progress || 0) + (amount || 0));
    const completed = newProgress >= quest.target;

    await supabase
      .from('clan_quests')
      .update({
        progress: newProgress,
        status: completed ? 'completed' : 'active'
      })
      .eq('id', questId);

    // If completed, reward all clan members
    if (completed && quest.status !== 'completed') {
      const { data: members } = await supabase
        .from('clan_members')
        .select('user_id')
        .eq('clan_id', clanId);

      for (const member of (members || [])) {
        const { data: userData } = await supabase
          .from('users')
          .select('coins, gems, xp')
          .eq('id', member.user_id)
          .single();

        if (userData) {
          await supabase
            .from('users')
            .update({
              coins: (userData.coins || 0) + (quest.reward_coins || 0),
              gems: (userData.gems || 0) + (quest.reward_gems || 0),
              xp: (userData.xp || 0) + (quest.reward_xp || 0)
            })
            .eq('id', member.user_id);
        }
      }
    }

    res.json({ success: true, progress: newProgress, completed });
  } catch(e) {
    console.error('[clan/quests/progress] Error:', e.message);
    res.status(500).json({ success: false, error: e.message });
  }
});

app.delete('/api/clans/:clanId/quests/:questId', async (req, res) => {
  if (!supabase) return res.status(503).json({ success: false });
  try {
    const { clanId, questId } = req.params;
    await supabase.from('clan_quests').delete().eq('id', questId).eq('clan_id', clanId);
    res.json({ success: true });
  } catch(e) {
    console.error('[clan/quests/delete] Error:', e.message);
    res.status(500).json({ success: false });
  }
});

// ── CLAN RANKINGS ─────────────────────────────────────
const updateClanRankings = async () => {
  if (!supabase) return;
  try {
    const { data: clans } = await supabase
      .from('clans')
      .select('id, score, xp')
      .order('score', { ascending: false });

    if (!clans) return;

    for (let i = 0; i < clans.length; i++) {
      await supabase
        .from('clans')
        .update({ rank: i + 1 })
        .eq('id', clans[i].id);
    }

    console.log(`[Rankings] Updated ${clans.length} clan rankings`);
  } catch(e) {
    console.error('[Rankings] Error:', e.message);
  }
};

// Run rankings update every hour
setInterval(updateClanRankings, 60 * 60 * 1000);

// Also run on startup
setTimeout(updateClanRankings, 5000);

app.get('/api/clans/rankings', async (req, res) => {
  if (!supabase) return res.json({ clans: [], total: 0 });
  try {
    const { limit = 50, page = 1 } = req.query;
    const offset = (parseInt(page) - 1) * parseInt(limit);

    const { data, count } = await supabase
      .from('clans')
      .select('id, name, tag, score, rank, level, xp, banner_url, member_count:clan_members(count)', { count: 'exact' })
      .order('rank', { ascending: true })
      .range(offset, offset + parseInt(limit) - 1);

    res.json({ clans: data || [], total: count || 0 });
  } catch(e) {
    console.error('[rankings] Error:', e.message);
    res.json({ clans: [], total: 0 });
  }
});

app.post('/api/clans/:clanId/score', async (req, res) => {
  if (!supabase) return res.status(503).json({ success: false });
  try {
    const { clanId } = req.params;
    const { amount } = req.body;

    const { data: clan } = await supabase
      .from('clans')
      .select('score, xp')
      .eq('id', clanId)
      .single();

    if (!clan) return res.status(404).json({ success: false });

    await supabase
      .from('clans')
      .update({
        score: (clan.score || 0) + (amount || 0),
        xp: (clan.xp || 0) + (amount || 0)
      })
      .eq('id', clanId);

    res.json({ success: true });
  } catch(e) {
    console.error('[clan/score] Error:', e.message);
    res.status(500).json({ success: false });
  }
});

// Weekly trophies reset - run every Monday
const resetWeeklyTrophies = async () => {
  if (!supabase) return;
  try {
    await supabase.from('clans').update({ weekly_trophies: 0 });
    console.log('[Rankings] Weekly trophies reset');
  } catch(e) {
    console.error('[Rankings] Weekly reset error:', e.message);
  }
};

// Check if it's Monday and reset (simplified - in production use a proper cron)
const checkWeeklyReset = () => {
  const now = new Date();
  if (now.getDay() === 1 && now.getHours() === 0) {
    resetWeeklyTrophies();
  }
};
setInterval(checkWeeklyReset, 60 * 60 * 1000); // Check every hour

// ── Leaderboard API ────────────────────────────────────────────────────────────

app.get('/api/username/check', async (req, res) => {
  if (!supabase) return res.json({ available: true });
  const raw = String(req.query.username || '').trim();
  if (!raw) return res.status(400).json({ error: 'username required' });
  if (raw.length < 3 || raw.length > 20 || !/^[a-zA-Z0-9_]+$/.test(raw))
    return res.json({ available: false, reason: 'invalid' });
  try {
    const { data } = await supabase.from('users').select('id').ilike('username', raw).maybeSingle();
    res.json({ available: !data });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Page a table that can outgrow PostgREST's 1000-row cap. Tallying by scanning
// rows is only safe if every row is actually fetched — a plain select would be
// truncated at 1000 with an HTTP 200 and no hint that anything was missing.
async function pageRows(build) {
  const rows = [];
  const SIZE = 1000;
  for (let from = 0; ; from += SIZE) {
    const { data, error } = await build().range(from, from + SIZE - 1);
    if (error) throw error;
    const batch = data || [];
    rows.push(...batch);
    if (batch.length < SIZE) break;
  }
  return rows;
}

// ── Leaderboard boards ────────────────────────────────────────────────────────
// Every board answers with the same shape — { players, total, me } — so the
// page can draw any of them with one renderer:
//   players  the top LB_LIMIT, ranked, each with the shared identity fields
//   total    how many players the board ranks (not just the ones sent)
//   me       the signed-in caller's own row, even when they sit below the top
//            LB_LIMIT (null for guests, or when they are not on that board)
//
// The table scans behind the Study / Journey / Saudi MLE boards read every
// row of a users x days (or users x questions) table, so their tallies are
// cached for LB_TTL_MS and shared between concurrent requests. Identity
// (username, avatar, level) is looked up fresh each time — it is cheap and a
// renamed player should not wait out the cache.

const LB_LIMIT = 50;
const LB_TTL_MS = 2 * 60 * 1000;
const lbCache = new Map(); // key → { at, value } | { pending }

async function lbCached(key, build) {
  const hit = lbCache.get(key);
  if (hit?.value !== undefined && Date.now() - hit.at < LB_TTL_MS) return hit.value;
  if (hit?.pending) return hit.pending;
  const pending = build();
  lbCache.set(key, { pending });
  try {
    const value = await pending;
    lbCache.set(key, { at: Date.now(), value });
    return value;
  } catch (err) {
    lbCache.delete(key);
    throw err;
  }
}

// id → { id, username, avatar_url, level, xp, clan_tag, games_played, games_won }
// Accounts that no longer exist are simply absent from the map.
async function lbUsers(ids) {
  const out = new Map();
  const unique = [...new Set(ids)].filter(Boolean);
  if (unique.length === 0) return out;
  const { data, error } = await supabase.from('users')
    .select('id, username, avatar_url, xp, level, clan_id, games_played, games_won')
    .in('id', unique);
  if (error) throw error;
  const clanIds = [...new Set((data || []).filter(u => u.clan_id).map(u => u.clan_id))];
  const tagMap = {};
  if (clanIds.length > 0) {
    const { data: clans } = await supabase.from('clans').select('id, tag').in('id', clanIds);
    (clans || []).forEach(c => { tagMap[c.id] = c.tag; });
  }
  for (const u of (data || [])) {
    out.set(u.id, {
      id: u.id, username: u.username, avatar_url: u.avatar_url,
      level: u.level || 1, xp: u.xp || 0,
      clan_tag: u.clan_id ? (tagMap[u.clan_id] || null) : null,
      games_played: u.games_played || 0,
      games_won: u.games_won || 0,
    });
  }
  return out;
}

// Turn a full ranking (every ranked user id, best first) into the board shape.
// `extra(id)` adds the board's own numbers to each row.
// Filter the complete cached order before applying LB_LIMIT. Membership is
// always resolved for the authenticated viewer, never stored in the shared cache.
async function leaderboardScope(ids, scope, viewer) {
  if (scope !== 'friends' && scope !== 'clan') return ids;
  if (!viewer || !UUID_RE.test(viewer)) return [];
  const include = new Set([viewer]);
  if (scope === 'friends') {
    const { data, error } = await supabase.from('friends')
      .select('user_id, friend_id').eq('status', 'accepted')
      .or(`user_id.eq.${viewer},friend_id.eq.${viewer}`);
    if (error) throw error;
    for (const row of data || []) include.add(row.user_id === viewer ? row.friend_id : row.user_id);
  } else {
    const membership = await supabase.from('clan_members').select('clan_id')
      .eq('user_id', viewer).maybeSingle();
    if (membership.error) throw membership.error;
    if (!membership.data?.clan_id) return [];
    const members = await supabase.from('clan_members').select('user_id')
      .eq('clan_id', membership.data.clan_id);
    if (members.error) throw members.error;
    for (const row of members.data || []) include.add(row.user_id);
  }
  return ids.filter(id => include.has(id));
}

async function lbFromRanking(sortedIds, extra, meId) {
  const top = sortedIds.slice(0, LB_LIMIT);
  const meIdx = meId ? sortedIds.indexOf(meId) : -1;
  const users = await lbUsers(meIdx >= LB_LIMIT ? [...top, meId] : top);
  const players = top
    .filter(id => users.has(id))   // a deleted account leaves its rows behind
    .map((id, i) => ({ rank: i + 1, ...users.get(id), ...extra(id) }));
  let me = null;
  if (meIdx >= 0) {
    me = players.find(p => p.id === meId)
      || (users.has(meId) ? { rank: meIdx + 1, ...users.get(meId), ...extra(meId) } : null);
  }
  return { players, total: sortedIds.length, me };
}

// Total study seconds per user. Isolated so a study_time_daily failure yields
// zeroes rather than breaking the leaderboard itself.
async function studySecondsByUser() {
  try {
    const rows = await pageRows(() => supabase.from('study_time_daily')
      .select('user_id, seconds').order('user_id').order('study_date'));
    const map = {};
    for (const r of rows) map[r.user_id] = (map[r.user_id] || 0) + (r.seconds || 0);
    return map;
  } catch (err) {
    console.warn('[leaderboard] study_time_daily unavailable —', err.message);
    return {};
  }
}
const cachedStudySeconds = () => lbCached('study-total', studySecondsByUser);

/**
 * GET /api/leaderboard/players?sort=xp|wins
 *
 * xp (default) — the Global board, ranked by XP with study time as the
 *   tie-break. Also read by the home screens and the progress page, which
 *   only use `players`.
 * wins — the Victories board, ranked by matches won, fewer games first on a
 *   tie (the same wins from fewer games is the better record).
 */
app.get('/api/leaderboard/players', optionalAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Database not configured.' });
  const sort = req.query.sort === 'wins' ? 'wins' : 'xp';
  try {
    // Study time first: it is one of the ways a player counts as having STARTED,
    // and XP is only ever awarded by matches and quests — never by studying — so
    // a studier with no matches has xp 0 and would otherwise be invisible on a
    // board that shows their study time.
    const studyMap = await cachedStudySeconds();
    const withStudy = (u) => ({
      ...u,
      total_study_seconds: studyMap[u.id] || 0,
      win_rate: u.games_played ? Math.round((u.games_won / u.games_played) * 100) : 0,
    });

    let ids;
    if (sort === 'wins') {
      const { data, error } = await supabase.from('users')
        .select('id').gt('games_won', 0)
        .order('games_won', { ascending: false })
        .order('games_played', { ascending: true })
        .limit(LB_LIMIT);
      if (error) throw error;
      ids = (data || []).map(u => u.id);
    } else {
      // Signing up is not playing. A fresh account has xp 0, no games and no
      // study time, and used to sit on the board immediately.
      const { data, error } = await supabase.from('users')
        .select('id, xp').or('xp.gt.0,games_played.gt.0')
        .order('xp', { ascending: false })
        .limit(LB_LIMIT);
      if (error) throw error;
      const xpById = new Map((data || []).map(u => [u.id, u.xp || 0]));
      // Studiers with no matches at all, added so the study time can rank them.
      for (const [id, secs] of Object.entries(studyMap)) {
        if (secs > 0 && !xpById.has(id) && xpById.size < LB_LIMIT * 2) xpById.set(id, 0);
      }
      ids = [...xpById.keys()]
        .sort((a, b) => xpById.get(b) - xpById.get(a) || (studyMap[b] || 0) - (studyMap[a] || 0))
        .slice(0, LB_LIMIT);
    }

    const users = await lbUsers(ids);
    const players = ids.filter(id => users.has(id))
      .map((id, i) => ({ rank: i + 1, ...withStudy(users.get(id)) }));

    // How many players this board ranks, counted rather than scanned.
    const totalQ = supabase.from('users').select('id', { count: 'exact', head: true });
    const { count: total } = sort === 'wins'
      ? await totalQ.gt('games_won', 0)
      : await totalQ.or('xp.gt.0,games_played.gt.0');

    // The caller's own standing when they are below the top of the board:
    // one more than the number of players strictly ahead of them.
    let me = null;
    if (req.userId) {
      me = players.find(p => p.id === req.userId) || null;
      if (!me) {
        const mine = (await lbUsers([req.userId])).get(req.userId);
        const ranked = mine && (sort === 'wins' ? mine.games_won > 0 : (mine.xp > 0 || mine.games_played > 0));
        if (ranked) {
          const aheadQ = supabase.from('users').select('id', { count: 'exact', head: true });
          const { count: ahead } = sort === 'wins'
            ? await aheadQ.gt('games_won', mine.games_won)
            : await aheadQ.gt('xp', mine.xp);
          me = { rank: (ahead || 0) + 1, ...withStudy(mine) };
        }
      }
    }

    res.json({ players, total: total ?? players.length, me });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

/**
 * GET /api/leaderboard/study?period=week|month|all
 *
 * Study time ranking from study_time_daily: seconds in the period, then days
 * studied as the tie-break. The week and month windows are rolling (the last
 * 7 / 30 calendar days including today), so the board never empties out at
 * midnight on a Monday or the 1st.
 */
app.get('/api/leaderboard/study', optionalAuth, async (req, res) => {
  if (!supabase) return res.json({ players: [], total: 0, me: null });
  const period = ['week', 'month'].includes(req.query.period) ? req.query.period : 'all';
  try {
    const { sortedIds, tally } = await lbCached(`study:${period}`, async () => {
      let since = null;
      if (period !== 'all') {
        const d = new Date();
        d.setUTCDate(d.getUTCDate() - (period === 'week' ? 6 : 29));
        since = d.toISOString().slice(0, 10);
      }
      const rows = await pageRows(() => {
        let q = supabase.from('study_time_daily').select('user_id, seconds, study_date');
        if (since) q = q.gte('study_date', since);
        return q.order('user_id').order('study_date');
      });
      const tally = {};
      for (const r of rows) {
        if (!(r.seconds > 0)) continue;
        const t = (tally[r.user_id] ||= { seconds: 0, days: 0 });
        t.seconds += r.seconds;
        t.days += 1;
      }
      const sortedIds = Object.keys(tally)
        .sort((a, b) => tally[b].seconds - tally[a].seconds || tally[b].days - tally[a].days);
      return { sortedIds, tally };
    });
    const ranked = await leaderboardScope(sortedIds, req.query.scope, req.userId);
    res.json(await lbFromRanking(ranked, (id) => ({
      study_seconds: tally[id].seconds,
      study_days: tally[id].days,
    }), req.userId));
  } catch (err) {
    console.warn('[/api/leaderboard/study] failed —', err.message);
    res.json({ players: [], total: 0, me: null });
  }
});

/**
 * GET /api/leaderboard/friends
 *
 * The caller and their accepted friends, ranked by XP. Built from the
 * friends table rather than by filtering the global top 50, so a friend who
 * is nowhere near the global top still appears.
 */
app.get('/api/leaderboard/friends', requireAuth, async (req, res) => {
  if (!supabase) return res.json({ players: [], total: 0, me: null });
  const meId = req.userId;
  if (!UUID_RE.test(meId)) return res.status(400).json({ error: 'Invalid user.' });
  try {
    const { data, error } = await supabase.from('friends')
      .select('user_id, friend_id')
      .or(`user_id.eq.${meId},friend_id.eq.${meId}`)
      .eq('status', 'accepted');
    if (error) throw error;
    const ids = [meId, ...(data || []).map(f => (f.user_id === meId ? f.friend_id : f.user_id))];
    const [users, studyMap] = await Promise.all([lbUsers(ids), cachedStudySeconds()]);
    const players = [...users.values()]
      .sort((a, b) => b.xp - a.xp || (studyMap[b.id] || 0) - (studyMap[a.id] || 0))
      .map((u, i) => ({
        rank: i + 1, ...u,
        total_study_seconds: studyMap[u.id] || 0,
        win_rate: u.games_played ? Math.round((u.games_won / u.games_played) * 100) : 0,
      }));
    res.json({ players, total: players.length, me: players.find(p => p.id === meId) || null });
  } catch (err) {
    console.warn('[/api/leaderboard/friends] failed —', err.message);
    res.status(500).json({ error: err.message });
  }
});

/**
 * GET /api/leaderboard/journey
 *
 * First Aid Journey ranking: levels completed, then average best score as the
 * tie-break. Bosses are excluded — their level_key is 'boss:...' rather than a
 * level uuid — so this counts the same nodes the map calls levels.
 *
 * journey_progress is paged, not scanned: rows are users x levels, so a plain
 * select would silently stop at 1000 and under-rank everyone above that line.
 */
app.get('/api/leaderboard/journey', optionalAuth, async (req, res) => {
  if (!supabase) return res.json({ players: [], total: 0, me: null });
  try {
    const { sortedIds, tally } = await lbCached('journey', async () => {
      const rows = await pageRows(() => supabase
        .from('journey_progress')
        .select('user_id, level_key, completed_at, best_score_pct')
        .not('completed_at', 'is', null)
        .order('user_id')
        .order('level_key'));
      const tally = {};
      for (const r of rows) {
        if (typeof r.level_key === 'string' && r.level_key.startsWith('boss:')) continue;
        const t = (tally[r.user_id] ||= { levels: 0, scoreSum: 0 });
        t.levels += 1;
        t.scoreSum += r.best_score_pct || 0;
      }
      const avg = (id) => tally[id].scoreSum / tally[id].levels;
      const sortedIds = Object.keys(tally)
        .filter(id => tally[id].levels > 0)
        .sort((a, b) => tally[b].levels - tally[a].levels || avg(b) - avg(a));
      return { sortedIds, tally };
    });
    res.json(await lbFromRanking(sortedIds, (id) => ({
      levels_completed: tally[id].levels,
      avg_score: Math.round(tally[id].scoreSum / tally[id].levels),
    }), req.userId));
  } catch (err) {
    console.warn('[/api/leaderboard/journey] failed —', err.message);
    res.json({ players: [], total: 0, me: null });
  }
});

/**
 * GET /api/leaderboard/saudi-mle
 *
 * Saudi MLE ranking: distinct Saudi MLE questions answered, then accuracy as
 * the tie-break. Read from user_question_seen (one row per user x question, so
 * a repeat never counts twice) through the same inner join + tag filter the
 * bank's own progress counts use, so the board and the pace card agree.
 *
 * Paged: rows are users x questions and pass 1000 almost immediately.
 */
app.get('/api/leaderboard/saudi-mle', optionalAuth, async (req, res) => {
  if (!supabase) return res.json({ players: [], total: 0, me: null });
  try {
    const { sortedIds, tally } = await lbCached('saudi-mle', async () => {
      const rows = await pageRows(() => {
        let q = supabase
          .from(QUESTION_SEEN_TABLE)
          .select('user_id, correct, questions!inner(game_modes)')
          .contains('questions.game_modes', modeJson('saudi_mle'))
          .order('user_id')
          .order('question_id');
        if (hasRetirement) q = q.is('questions.retired_at', null);
        return q;
      });
      const tally = {};
      for (const r of rows) {
        const t = (tally[r.user_id] ||= { answered: 0, correct: 0 });
        t.answered += 1;
        if (r.correct) t.correct += 1;
      }
      const acc = (id) => (tally[id].answered ? tally[id].correct / tally[id].answered : 0);
      const sortedIds = Object.keys(tally)
        .sort((a, b) => tally[b].answered - tally[a].answered || acc(b) - acc(a));
      return { sortedIds, tally };
    });
    res.json(await lbFromRanking(sortedIds, (id) => ({
      questions_answered: tally[id].answered,
      accuracy: Math.round((tally[id].correct / tally[id].answered) * 100),
    }), req.userId));
  } catch (err) {
    console.warn('[/api/leaderboard/saudi-mle] failed —', err.message);
    res.json({ players: [], total: 0, me: null });
  }
});

/**
 * GET /api/leaderboard/mode/:mode
 *
 * One board per live game mode, read from game_history (awardXP writes a row
 * per signed-in player per match, tagged with game_mode). Bots and guests have
 * no rows, so only real players rank.
 *
 *   pvp_duel     PvP Arenas — duels won, fewer duels first on a tie.
 *   medjinx      MedJinx — matches won, then answers accepted.
 *   clue_ladder  Clue Ladder — cases solved, then solve rate. Not wins: a
 *                Clue Ladder run can be solo, where first place is automatic.
 *   scan_master  Scan Master — scans identified, then accuracy.
 *
 * A "win" is placement 1, except that a PvP draw gives BOTH players placement
 * 1 (see endPvpDuel); a lobby with more than one placement-1 row is a draw and
 * counts as a win for nobody, matching games_won.
 */
const LB_MODES = {
  pvp_duel:    { by: 'wins' },
  medjinx:     { by: 'wins' },
  clue_ladder: { by: 'correct' },
  scan_master: { by: 'correct' },
  system_sprint: { by: 'correct' },
};

app.get('/api/leaderboard/mode/:mode', optionalAuth, async (req, res) => {
  const mode = req.params.mode;
  const cfg = LB_MODES[mode];
  if (!cfg) return res.status(404).json({ error: 'Unknown board.' });
  if (!supabase) return res.json({ players: [], total: 0, me: null });
  try {
    const { sortedIds, tally } = await lbCached(`mode:${mode}`, async () => {
      const rows = await pageRows(() => supabase
        .from('game_history')
        .select('id, user_id, lobby_id, placement, correct_answers, total_questions, xp_earned')
        .eq('game_mode', mode)
        .order('user_id')
        .order('id'));
      const firsts = {}; // lobby_id → how many rows took placement 1
      for (const r of rows) if (r.placement === 1) firsts[r.lobby_id] = (firsts[r.lobby_id] || 0) + 1;
      const tally = {};
      for (const r of rows) {
        const t = (tally[r.user_id] ||= { games: 0, wins: 0, correct: 0, asked: 0, xp: 0 });
        t.games += 1;
        if (r.placement === 1 && firsts[r.lobby_id] === 1) t.wins += 1;
        t.correct += r.correct_answers || 0;
        t.asked += r.total_questions || 0;
        t.xp += r.xp_earned || 0;
      }
      const rate = (t) => (t.asked ? t.correct / t.asked : 0);
      const sortedIds = Object.keys(tally)
        .filter(id => tally[id][cfg.by] > 0)
        .sort((a, b) => {
          const x = tally[a], y = tally[b];
          return cfg.by === 'wins'
            ? y.wins - x.wins || x.games - y.games || y.correct - x.correct
            : y.correct - x.correct || rate(y) - rate(x);
        });
      return { sortedIds, tally };
    });
    const ranked = await leaderboardScope(sortedIds, req.query.scope, req.userId);
    res.json(await lbFromRanking(ranked, (id) => {
      const t = tally[id];
      return {
        mode_games: t.games,
        mode_wins: t.wins,
        mode_correct: t.correct,
        mode_xp: t.xp,
        mode_win_rate: Math.round((t.wins / t.games) * 100),
        mode_accuracy: t.asked ? Math.round((t.correct / t.asked) * 100) : 0,
      };
    }, req.userId));
  } catch (err) {
    console.warn(`[/api/leaderboard/mode/${mode}] failed —`, err.message);
    res.json({ players: [], total: 0, me: null });
  }
});

app.get('/api/leaderboard/clans', async (req, res) => {
  if (!supabase) return res.json([]);
  try {
    const { data, error } = await supabase
      .from('clans')
      .select('id, name, tag, score, rank, level, xp, banner_url, member_count:clan_members(count)')
      .order('score', { ascending: false })
      .limit(50);

    if (error) throw error;

    const clans = (data || []).map((clan, i) => ({
      ...clan,
      rank: i + 1,
      memberCount: clan.member_count?.[0]?.count || 0,
    }));

    res.json(clans);
  } catch(e) {
    console.error('[leaderboard/clans] Error:', e.message);
    res.json([]);
  }
});

// ── Friends API ────────────────────────────────────────────────────────────────
/*
SQL to run in Supabase dashboard to create friends table:

CREATE TABLE IF NOT EXISTS friends (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id TEXT NOT NULL,
  friend_id TEXT NOT NULL,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, friend_id)
);
CREATE INDEX IF NOT EXISTS idx_friends_user_id ON friends(user_id);
CREATE INDEX IF NOT EXISTS idx_friends_friend_id ON friends(friend_id);
*/

// Search users by username
app.get('/api/users/search', async (req, res) => {
  if (!supabase) return res.json([]);
  try {
    const { q, currentUserId } = req.query;
    if (!q || q.length < 2) return res.json([]);
    const { data } = await supabase
      .from('users')
      .select('id, username, level, xp, avatar_url')
      .ilike('username', `%${q}%`)
      .neq('id', currentUserId)
      .limit(10);
    res.json(data || []);
  } catch(e) {
    console.error('[Friends] Search users error:', e);
    res.status(500).json([]);
  }
});

// Get friends list for a user
app.get('/api/friends/:userId', async (req, res) => {
  if (!supabase) return res.json([]);
  try {
    const { userId } = req.params;
    // Get all friendships where user is either user_id or friend_id and status is accepted
    const { data } = await supabase
      .from('friends')
      .select(`
        id,
        user_id,
        friend_id,
        status,
        created_at
      `)
      .or(`user_id.eq.${UUID_RE.test(userId) ? userId : '00000000-0000-0000-0000-000000000000'},friend_id.eq.${UUID_RE.test(userId) ? userId : '00000000-0000-0000-0000-000000000000'}`)
      .eq('status', 'accepted');

    if (!data || data.length === 0) return res.json([]);

    // Get user details for all friends
    const friendIds = data.map(f => f.user_id === userId ? f.friend_id : f.user_id);
    const { data: users } = await supabase
      .from('users')
      .select('id, username, level, xp, avatar_url')
      .in('id', friendIds);

    const userMap = {};
    (users || []).forEach(u => { userMap[u.id] = u; });

    const friendsList = data.map(f => {
      const friendId = f.user_id === userId ? f.friend_id : f.user_id;
      return {
        id: f.id,
        user_id: f.user_id,
        friend_id: f.friend_id,
        friend: userMap[friendId] || { id: friendId, username: 'Unknown' },
        requester: userMap[f.user_id] || { id: f.user_id, username: 'Unknown' },
      };
    });

    res.json(friendsList);
  } catch(e) {
    console.error('[Friends] Get friends error:', e);
    res.status(500).json([]);
  }
});

// Get pending friend requests for a user (requests sent TO this user)
app.get('/api/friends/requests/:userId', async (req, res) => {
  if (!supabase) return res.json([]);
  try {
    const { userId } = req.params;
    const { data, error: reqErr } = await supabase
      .from('friends')
      .select(`
        id,
        user_id,
        friend_id,
        status,
        created_at
      `)
      .eq('friend_id', userId)
      .eq('status', 'pending');
    if (reqErr) console.error('[Friends] Requests read failed —', reqErr.message);

    if (!data || data.length === 0) return res.json([]);

    // Get requester details
    const requesterIds = data.map(f => f.user_id);
    const { data: users } = await supabase
      .from('users')
      .select('id, username, level, xp, avatar_url')
      .in('id', requesterIds);

    const userMap = {};
    (users || []).forEach(u => { userMap[u.id] = u; });

    const requests = data.map(f => ({
      id: f.id,
      user_id: f.user_id,
      friend_id: f.friend_id,
      status: f.status,
      created_at: f.created_at,
      requester: userMap[f.user_id] || { id: f.user_id, username: 'Unknown' },
    }));

    res.json(requests);
  } catch(e) {
    console.error('[Friends] Get requests error:', e);
    res.status(500).json([]);
  }
});

// Send friend request
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

app.post('/api/friends/request', requireAuth, rateLimit(30, 60 * 1000), async (req, res) => {
  if (!supabase) return res.json({ success: false, message: 'Database not configured' });
  try {
    // Sender = token owner. The body's userId used to be trusted, so anyone
    // could send requests AS another player.
    const userId = req.userId;
    const { friendId } = req.body || {};
    // Both ids are interpolated into a PostgREST filter below; only UUIDs.
    if (!UUID_RE.test(String(userId)) || !UUID_RE.test(String(friendId || ''))) {
      return res.json({ success: false, message: 'Missing user IDs' });
    }

    if (!userId || !friendId) {
      return res.json({ success: false, message: 'Missing user IDs' });
    }

    if (userId === friendId) {
      return res.json({ success: false, message: 'Cannot add yourself as friend' });
    }

    // Any friendship rows already between the two, in either direction. A
    // list, not maybeSingle(): a duplicate pair made maybeSingle() error,
    // which read as "none" and inserted yet another row.
    // If the lookup itself fails, carry on to the insert: its result is
    // checked, so a real failure is still reported.
    const { rows } = await friendRowsBetween(userId, friendId);
    if (rows.some(r => r.status === 'accepted')) {
      return res.json({ success: false, message: 'You are already friends' });
    }
    // They already asked you: both want it, so accept their request.
    const theirs = rows.find(r => r.status === 'pending' && r.user_id === friendId);
    if (theirs) {
      const { error: accErr } = await supabase.from('friends').update({ status: 'accepted' }).eq('id', theirs.id);
      if (accErr) {
        console.error('[Friends] Auto-accept failed —', accErr.message);
        return res.status(500).json({ success: false, message: 'They already sent you a request. Accept it in your Requests tab.' });
      }
      return res.json({ success: true, accepted: true, message: 'They had already sent you a request, so you are now friends!' });
    }
    if (rows.length) {
      return res.json({ success: false, alreadySent: true, message: 'Request already sent. It is waiting in their Requests.' });
    }

    // Create the request, and say so honestly if the database refused it:
    // this used to answer "sent" whatever happened.
    const { error: insErr } = await supabase.from('friends').insert({
      user_id: userId,
      friend_id: friendId,
      status: 'pending'
    });
    if (insErr) {
      console.error('[Friends] Request insert failed —', insErr.code, insErr.message);
      // The database's own reason goes back with the message: requests had
      // been failing silently, and the logs are not always to hand.
      const why = [insErr.code, insErr.message, insErr.details, insErr.hint].filter(Boolean).join(' — ').slice(0, 300);
      return res.status(500).json({ success: false, message: `The request could not be saved (${why || 'unknown database error'}).` });
    }

    res.json({ success: true, message: 'Friend request sent!' });
  } catch(e) {
    console.error('[Friends] Send request error:', e);
    res.status(500).json({ success: false, message: 'Error sending request' });
  }
});

// Accept friend request
app.post('/api/friends/accept', requireAuth, async (req, res) => {
  if (!supabase) return res.json({ success: false });
  try {
    const { requestId } = req.body || {};

    if (!requestId) {
      return res.json({ success: false, message: 'Missing request ID' });
    }

    // Only the RECIPIENT of a pending request can accept it.
    const { data: updated } = await supabase
      .from('friends')
      .update({ status: 'accepted' })
      .eq('id', requestId)
      .eq('friend_id', req.userId)
      .eq('status', 'pending')
      .select('id');
    if (!updated || updated.length === 0) {
      return res.status(403).json({ success: false, message: 'Not your request' });
    }

    res.json({ success: true });
  } catch(e) {
    console.error('[Friends] Accept request error:', e);
    res.status(500).json({ success: false });
  }
});

// Decline friend request or remove friend
app.delete('/api/friends/:friendshipId', requireAuth, async (req, res) => {
  if (!supabase) return res.json({ success: false });
  try {
    const { friendshipId } = req.params;

    if (!friendshipId) {
      return res.json({ success: false, message: 'Missing friendship ID' });
    }

    // Only someone IN the friendship can remove / decline it.
    const { data: row } = await supabase
      .from('friends').select('user_id, friend_id').eq('id', friendshipId).maybeSingle();
    if (!row || (row.user_id !== req.userId && row.friend_id !== req.userId)) {
      return res.status(403).json({ success: false, message: 'Not your friendship' });
    }

    await supabase
      .from('friends')
      .delete()
      .eq('id', friendshipId);

    res.json({ success: true });
  } catch(e) {
    console.error('[Friends] Remove friend error:', e);
    res.status(500).json({ success: false });
  }
});
// ── Lobby Invite API ───────────────────────────────────────────────────────────

app.post('/api/lobby/invite', requireAuth, rateLimit(20, 60 * 1000), async (req, res) => {
  try {
    // Sender is the token owner; the invite goes out only if they are in that
    // (waiting) lobby and the one invited is their friend. Sockets use the
    // 'invite_friend' event; this is the same thing over HTTP.
    const { toUserId, lobbyCode } = req.body || {};
    const lobby = lobbies.get(String(lobbyCode || '').toUpperCase().trim());
    const result = await sendLobbyInvite(req.userId, toUserId, lobby);
    res.status(result.ok ? 200 : 400).json({ success: result.ok, error: result.error });
  } catch(e) {
    res.status(500).json({ success: false, error: 'Could not send the invite.' });
  }
});

// ── Admin API ──────────────────────────────────────────────────────────────────

// Turn one online game mode on or off. Merged into game_modes_config on the
// server, so a mode's card image (set from the Play Page admin) is kept and
// the other modes are never overwritten by a stale copy.
app.post('/admin/game-modes/:modeId', adminAuth, async (req, res) => {
  const { modeId } = req.params;
  if (!ONLINE_MODE_IDS.includes(modeId)) return res.status(400).json({ error: 'Unknown game mode.' });
  if (typeof req.body?.enabled !== 'boolean') return res.status(400).json({ error: 'enabled must be true or false.' });
  const cfg = { ...(gameSettings.game_modes_config || {}) };
  cfg[modeId] = { ...(cfg[modeId] || {}), enabled: req.body.enabled };
  gameSettings.game_modes_config = cfg;
  const err = await persistSettingsToDB();
  if (err) return res.status(500).json({ error: 'Changed, but could not save to the database: ' + err.message });
  res.json({ ok: true, modeId, enabled: modeEnabled(modeId) });
});

// Every live online game: the in-memory lobbies (all multiplayer modes) plus
// HY Blitz rooms, which keep their own store. Read-only snapshot.
app.get('/admin/online-games', adminAuth, (req, res) => {
  const now = Date.now();
  const stateOf = (st) => (st === 'waiting' ? 'waiting' : st === 'game_over' ? 'finished' : 'in_progress');
  const games = [];
  for (const lobby of lobbies.values()) {
    const players = [...lobby.players.entries()].map(([sid, p]) => ({
      username: p.username,
      userId: io.sockets.sockets.get(sid)?.userId || null,
      isHost: sid === lobby.hostId,
      isBot: Boolean(p.isBot),
      isGuest: Boolean(p.isGuest),
      connected: p.isBot ? true : io.sockets.sockets.has(sid),
      alive: p.alive !== false,
      lives: p.lives ?? null,
      score: p.score ?? null,
    }));
    games.push({
      kind: 'lobby',
      code: lobby.id,
      gameMode: lobby.gameMode,
      state: stateOf(lobby.status),
      phase: lobby.status,
      subject: lobby.subject,
      difficulty: lobby.difficulty,
      openToQuickJoin: lobby.openToQuickJoin !== false,
      createdAt: lobby.createdAt ? new Date(lobby.createdAt).toISOString() : null,
      round: lobby.round || 0,
      totalQuestions: Array.isArray(lobby.questionQueue) ? lobby.questionQueue.length : 0,
      capacity: Number.isFinite(lobbyCapacity(lobby.gameMode)) ? lobbyCapacity(lobby.gameMode) : null,
      players,
    });
  }
  try {
    const hyb = require('./hyblitz');
    for (const room of hyb.rooms.values()) {
      const players = [
        { username: room.hostName, userId: room.hostUserId || null, isHost: true, isBot: false, isGuest: !room.hostUserId, connected: io.sockets.sockets.has(room.hostId) },
        ...room.players.map(pl => ({ username: pl.name, userId: pl.userId || null, isHost: false, isBot: false, isGuest: !pl.userId, connected: io.sockets.sockets.has(pl.id) })),
      ];
      games.push({
        kind: 'hy_blitz',
        code: room.code,
        gameMode: 'hy_blitz',
        state: room.phase === 'lobby' ? 'waiting' : room.phase === 'done' ? 'finished' : 'in_progress',
        phase: room.phase,
        subject: room.sourceName || room.source,
        difficulty: null,
        createdAt: room.startedAt ? new Date(room.startedAt).toISOString() : null,
        round: room.phase === 'lobby' ? 0 : (room.i || 0) + 1,
        totalQuestions: room.order?.length || 0,
        capacity: hyb.MAX_PLAYERS ? hyb.MAX_PLAYERS + 1 : null,
        players,
      });
    }
  } catch (e) { console.error('[admin/online-games] hyblitz:', e.message); }

  const order = { in_progress: 0, waiting: 1, finished: 2 };
  games.sort((a, b) => order[a.state] - order[b.state] || String(b.createdAt).localeCompare(String(a.createdAt)));
  res.json({
    generatedAt: new Date(now).toISOString(),
    modes: Object.fromEntries(ONLINE_MODE_IDS.map(id => [id, modeEnabled(id)])),
    onlineUsers: onlineUsers.size,
    connectedSockets: io.sockets.sockets.size,
    games,
  });
});

app.get('/admin/stats', adminAuth, async (req, res) => {
  const stats = {
    questionsByCategory: {},
    totalQuestions: 0,
    totalGamesPlayed: 0,
    totalPlayersRegistered: 0,
    activeLobbies: lobbies.size,
  };

  // Count questions by category from in-memory bank
  try {
    for (const q of questionBank) {
      stats.questionsByCategory[q.subject] = (stats.questionsByCategory[q.subject] || 0) + 1;
    }
    stats.totalQuestions = questionBank.length;
  } catch (err) {
    console.error('[Admin Stats] Questions count error:', err.message);
  }

  // Query Supabase for accurate database stats
  if (supabase) {
    // Get total users count
    try {
      const { count, error } = await supabase
        .from('users')
        .select('id', { count: 'exact', head: true });

      if (!error && count !== null) {
        stats.totalPlayersRegistered = count;
      }
    } catch (err) {
      console.error('[Admin Stats] Users count error:', err.message);
    }

    // Get total games played
    try {
      const { count, error } = await supabase
        .from('game_history')
        .select('id', { count: 'exact', head: true });

      if (!error && count !== null) {
        stats.totalGamesPlayed = count;
      }
    } catch (err) {
      console.error('[Admin Stats] Games count error:', err.message);
    }

    // If questions not loaded in memory, try loading from Supabase
    if (stats.totalQuestions === 0) {
      try {
        const { count, error } = await supabase
          .from('questions')
          .select('question_id', { count: 'exact', head: true });

        if (!error && count !== null) {
          stats.totalQuestions = count;
        }
      } catch (err) {
        console.error('[Admin Stats] Questions DB count error:', err.message);
      }
    }
  } else {
    // Fallback to in-memory stats if Supabase not available
    stats.totalGamesPlayed = totalGamesPlayed;
    stats.totalPlayersRegistered = registeredPlayers.size;
  }

  res.json(stats);
});

app.get('/admin/settings', adminAuth, (req, res) => res.json(gameSettings));

app.post('/admin/settings', adminAuth, async (req, res) => {
  console.log('[admin/settings] Received settings update:', req.body);
  const b = req.body;
  // Legacy compat
  if (b.hardModeEnabled !== undefined) gameSettings.hardModeEnabled = Boolean(b.hardModeEnabled);
  if (b.step2Enabled    !== undefined) gameSettings.step2Enabled    = Boolean(b.step2Enabled);
  if (b.timerDuration   !== undefined) gameSettings.timerDuration   = Math.max(5, Math.min(60, Number(b.timerDuration)));
  if (b.startingLives   !== undefined) gameSettings.startingLives   = Math.max(1, Math.min(10, Number(b.startingLives)));
  // Numeric fields
  const numFields = [
    'timerDefault','timerSpeedRace','timerMedathon','timerTriviaPursuit','timerScanMaster','explanationTime',
    'speedRaceQuestions','battleRoyaleMaxQ','minQuestionsPerCategory',
    'battleRoyaleLives','suddenDeathTrigger','suddenDeathTimer','towerFloorLives','bossTolerance',
    'maxPlayersPerLobby','minPlayersToStart','maxBotsPerLobby','lobbyAutoStart',
    'xpFirst','xpSecond','xpThird','xpOther','xpPerCorrect','xpDailyChallenge','xpPerLevel','streakBonusMultiplier',
    'maxConcurrentLobbies',
    'towerQuestionsNormal','towerQuestionsChallenge','towerQuestionsBoss','towerQuestionTimer',
    'towerXpNormal','towerXpChallenge','towerXpBoss','towerXpPerfectBonus','towerXpZoneBonus',
    'towerTotalFloors','towerChallengeInterval','towerBossInterval',
    'hardModeTimer','hardModeExplanationTime',
    'easyModeTimer','easyModeExplanationTime',
    'journeyThreshold',
  ];
  // Boolean fields
  const boolFields = [
    'allowGuests','allowQuickJoin',
    'modesBattleRoyale','modesSpeedRace','modesTriviaPursuit','modesScanMaster','modesTower',
    'dailyChallengeEnabled','weeklyTournamentEnabled','powerUpsEnabled',
    'maintenanceMode','showStreakCounter','showPlayerCount','showCorrectAnswer',
    'showGameLeaderboard','soundEffectsEnabled','backgroundMusicEnabled',
    'navbarBlurEnabled',
    'hardModeHideExplanations',
    'easyModeHideExplanations',
    'useNewDashboard',
  ];
  for (const k of numFields)  { if (b[k] !== undefined) gameSettings[k] = Number(b[k]); }
  for (const k of boolFields) { if (b[k] !== undefined) gameSettings[k] = Boolean(b[k]); }

  // Per-bank clocks. Keys are whitelisted against the known bank ids and the
  // two field names, and every value is clamped — this object is written
  // wholesale by the admin page, and an unbounded one would be stored and
  // served to every player as-is.
  if (b.questionBankTimers !== undefined && b.questionBankTimers && typeof b.questionBankTimers === 'object') {
    const clean = {};
    for (const modeId of QUESTION_BANK_MODE_IDS) {
      const row = b.questionBankTimers[modeId];
      if (!row || typeof row !== 'object') continue;
      const entry = {};
      for (const field of ['questionSeconds', 'explanationSeconds']) {
        const n = Number.parseInt(row[field], 10);
        // 0 or absent means "no override" and is simply left out, so the
        // bank's own default keeps applying.
        if (Number.isFinite(n) && n > 0) entry[field] = Math.max(5, Math.min(600, n));
      }
      if (Object.keys(entry).length) clean[modeId] = entry;
    }
    gameSettings.questionBankTimers = clean;
  }

  // The Minigames skin. Whitelisted, never passed through: this string goes
  // straight into a data attribute the page styles itself from, and an
  // unknown one would leave the shelf wearing nothing.
  if (b.minigamesTheme !== undefined) {
    const t = String(b.minigamesTheme);
    gameSettings.minigamesTheme = MINIGAMES_THEMES.includes(t) ? t : 'default';
  }

  // Murmurs minigame: recorded clips that replace the synthesised sound for
  // a murmur, as { murmurId: publicUrl }. Ids are whitelisted (they mirror
  // client/src/murmur/murmurData.js) and only https URLs are kept, because
  // this map is served to every player. A null removes one, putting that
  // murmur back on its synthesised sound. Merged, so importing one clip
  // never drops the others.
  if (b.murmurAudio && typeof b.murmurAudio === 'object' && !Array.isArray(b.murmurAudio)) {
    const next = { ...(gameSettings.murmurAudio || {}) };
    for (const [id, url] of Object.entries(b.murmurAudio)) {
      if (!MURMUR_IDS.includes(id)) continue;
      if (url === null || url === '') delete next[id];
      else if (typeof url === 'string' && url.length <= 600 && /^https:\/\/\S+$/.test(url)) next[id] = url;
    }
    gameSettings.murmurAudio = next;
  }

  // Psychosis image mode: { figureKey: publicUrl } for the figures its image
  // bank uses (keys whitelisted against server/systemsprint/bank, https only,
  // because this map is served to every player). A null removes one. Merged,
  // so importing part of a pack never drops the rest.
  if (b.psychosisImages && typeof b.psychosisImages === 'object' && !Array.isArray(b.psychosisImages)) {
    const { IMAGE_KEYS } = require('./systemsprint/bank');
    const next = { ...(gameSettings.psychosisImages || {}) };
    for (const [key, url] of Object.entries(b.psychosisImages)) {
      if (!IMAGE_KEYS.has(key)) continue;
      if (url === null || url === '') delete next[key];
      else if (typeof url === 'string' && url.length <= 600 && /^https:\/\/\S+$/.test(url)) next[key] = url;
    }
    gameSettings.psychosisImages = next;
  }

  // Hero background dimming
  if (b.hero_bg_dim_enabled !== undefined) gameSettings.hero_bg_dim_enabled = Boolean(b.hero_bg_dim_enabled);
  if (b.hero_bg_dim_opacity !== undefined) gameSettings.hero_bg_dim_opacity = Number(b.hero_bg_dim_opacity);
  if (b.maintenanceMessage !== undefined) gameSettings.maintenanceMessage = String(b.maintenanceMessage).slice(0, 500);
  // Hard Mode strings
  if (b.hardModeDescription !== undefined) gameSettings.hardModeDescription = String(b.hardModeDescription).slice(0, 200);
  if (b.hardModeLabel !== undefined) gameSettings.hardModeLabel = String(b.hardModeLabel).slice(0, 30);
  // Easy Mode strings
  if (b.easyModeDescription !== undefined) gameSettings.easyModeDescription = String(b.easyModeDescription).slice(0, 200);
  if (b.easyModeLabel !== undefined) gameSettings.easyModeLabel = String(b.easyModeLabel).slice(0, 30);
  // Zone names and descriptions
  for (let i = 1; i <= 10; i++) {
    const nk = `towerZone${i}Name`, dk = `towerZone${i}Desc`;
    if (b[nk] !== undefined) gameSettings[nk] = String(b[nk]).slice(0, 100);
    if (b[dk] !== undefined) gameSettings[dk] = String(b[dk]).slice(0, 500);
  }
  // Play Page configs (stored as JSON)
  if (b.game_modes_config !== undefined) gameSettings.game_modes_config = b.game_modes_config;
  if (b.exam_boards_config !== undefined) gameSettings.exam_boards_config = b.exam_boards_config;
  // Per-bank subject visibility: { modeId: [subjectId, ...] }. Mode keys are
  // whitelisted so a typo cannot create a phantom bank that silently governs
  // nothing.
  if (b.questionBankHiddenSubjects && typeof b.questionBankHiddenSubjects === 'object'
      && !Array.isArray(b.questionBankHiddenSubjects)) {
    const next = { ...(gameSettings.questionBankHiddenSubjects || {}) };
    for (const [modeId, ids] of Object.entries(b.questionBankHiddenSubjects)) {
      if (!QUESTION_BANK_MODE_IDS.includes(modeId)) continue;
      // An empty array is kept, not dropped: "hide nothing" is a real setting
      // and has to be able to override the shipped default.
      if (Array.isArray(ids)) next[modeId] = ids.map(String).slice(0, 100);
    }
    gameSettings.questionBankHiddenSubjects = next;
  }
  if (b.questionBankSubjects && typeof b.questionBankSubjects === 'object' && !Array.isArray(b.questionBankSubjects)) {
    const next = { ...(gameSettings.questionBankSubjects || {}) };
    for (const [modeId, ids] of Object.entries(b.questionBankSubjects)) {
      if (!QUESTION_BANK_MODE_IDS.includes(modeId)) continue;
      next[modeId] = Array.isArray(ids) ? ids.slice(0, 64).map(String) : [];
    }
    gameSettings.questionBankSubjects = next;
  }
  // First Aid Journey active subjects (array of journey subject ids)
  if (Array.isArray(b.journeyActiveSubjects)) {
    gameSettings.journeyActiveSubjects = b.journeyActiveSubjects.slice(0, 32).map(String);
  }
  // Persist to Supabase so settings survive server restarts
  console.log('[admin/settings] Updated gameSettings, now persisting to DB...');
  const persistErr = await persistSettingsToDB();
  if (persistErr) {
    console.warn('[Settings] Persist error:', persistErr.message);
    return res.status(500).json({ error: 'Settings updated but failed to persist to database: ' + persistErr.message });
  }
  console.log('[admin/settings] Settings persisted successfully');
  res.json(gameSettings);
});

app.post('/admin/reset-leaderboards', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Database not configured.' });
  try {
    await supabase.from('users').update({ xp: 0, level: 1 }).not('id', 'is', null);
    res.json({ ok: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/admin/reset-tower-progress', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Database not configured.' });
  try {
    await supabase.from('users').update({ tower_floor: 1 }).not('id', 'is', null);
    res.json({ ok: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/admin/questions', adminAuth, async (req, res) => {
  console.log('[admin/questions] Request received, supabase available:', !!supabase);

  // Always fetch fresh from Supabase for admin panel
  if (supabase) {
    try {
      console.log('[admin/questions] Fetching from Supabase...');
      // PAGED, for the same reason as loadQuestionsFromDB. This list was capped
      // at 1000, so any question past that line was invisible in the admin panel
      // — impossible to find, edit or delete — while an import that matched it
      // by text reported "already in the bank" for a question you could not see.
      //
      // Worse, the rows below are ASSIGNED to questionBank, so merely opening
      // the admin panel used to shrink the game server's live bank back to 1000.
      let data = null, error = null;
      try {
        data = await pageRows(() => supabase.from('questions').select('*').order('question_id'));
      } catch (e) {
        error = e;
      }
      const count = data ? data.length : 0;

      console.log(`[admin/questions] Supabase response: error=${error?.message || 'none'}, data length=${data?.length || 0}, count=${count}`);

      if (error) {
        console.error('[admin/questions] Supabase error:', error);
        throw error;
      }

      if (data && data.length > 0) {
        // Transform Supabase format to internal format
        questionBank = data.map(q => ({
          id: q.question_id,
          subject: q.category,
          difficulty: q.difficulty || 'easy',
          question: q.question,
          options: q.choices,
          correct: q.correct,
          explanation: q.explanation || '',
          why_others_wrong: q.why_others_wrong || undefined,
          explanation_image_url: q.explanation_image_url || undefined,
          explanation_images: normalizeExplanationImages(q),
          explanation_image_pos: q.explanation_image_pos ?? undefined,
          game_modes: currentGameModes(q.game_modes) || ['battle_royale', 'speed_race', 'trivia_pursuit'],
          image_url: q.image_url || undefined,
          tower_floor: q.tower_floor || undefined,
          topic_id: q.topic_id || undefined,
          buzz_type: q.buzz_type || undefined,
          question_type: q.question_type || 'mcq',
          _supabase_id: q.id,
        }));
        questionsLastLoaded = Date.now();
        console.log(`[admin/questions] Fetched ${questionBank.length} questions from Supabase`);
      } else {
        console.log('[admin/questions] No questions found in Supabase - table may be empty');
        // Try to load from local file as fallback
        try {
          const localQuestions = require('./questions');
          if (Array.isArray(localQuestions) && localQuestions.length > 0) {
            console.log(`[admin/questions] Falling back to local file: ${localQuestions.length} questions`);
            questionBank = [...localQuestions];
          } else {
            questionBank = [];
          }
        } catch (e) {
          console.log('[admin/questions] No local questions file available');
          questionBank = [];
        }
      }
    } catch (err) {
      console.error('[admin/questions] Error fetching from Supabase:', err.message, err.code, err.details);
      // Fall back to current cache or local file
      if (questionBank.length === 0) {
        try {
          const localQuestions = require('./questions');
          if (Array.isArray(localQuestions) && localQuestions.length > 0) {
            questionBank = [...localQuestions];
            console.log(`[admin/questions] Using local fallback: ${questionBank.length} questions`);
          }
        } catch (e) {
          console.log('[admin/questions] No local fallback available');
        }
      }
    }
  } else {
    console.log('[admin/questions] Supabase not available, using local file');
    try {
      const localQuestions = require('./questions');
      questionBank = Array.isArray(localQuestions) ? [...localQuestions] : [];
    } catch (e) {
      console.log('[admin/questions] No local questions file');
      questionBank = [];
    }
  }

  console.log(`[admin/questions] returning ${questionBank.length} questions`);
  res.json({ questions: questionBank, _debug: { supabaseAvailable: !!supabase, count: questionBank.length } });
});

// Stem and explanation figure lists from a question pack, as columns.
function packImages(raw) {
  const out = {};
  if (Array.isArray(raw.stem_images) && raw.stem_images.length) Object.assign(out, stemImagesToDb(raw.stem_images));
  if (Array.isArray(raw.explanation_images) && raw.explanation_images.length) {
    Object.assign(out, explanationImagesToDb(raw.explanation_images));
  }
  return out;
}

app.post('/admin/questions/bulk', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured. Cannot save questions.' });

  const { questions, topic_id, category: defaultCategory, difficulty: defaultDifficulty } = req.body;
  if (!Array.isArray(questions)) return res.status(400).json({ error: 'Expected { questions: [...] }' });

  console.log(`[bulk-import] ═══════════════════════════════════════════════════════════`);
  console.log(`[bulk-import] Starting import of ${questions.length} questions`);
  console.log(`[bulk-import] Defaults: topic_id=${topic_id || 'none'}, category=${defaultCategory || 'none'}, difficulty=${defaultDifficulty || 'none'}`);

  const added = [];
  const updated = [];
  const skipped = [];

  for (let i = 0; i < questions.length; i++) {
    const raw = questions[i];
    console.log(`[bulk-import] ───────────────────────────────────────────────────────────`);
    console.log('[DEBUG-CORRECT] Full raw question:', JSON.stringify({
      correct: raw.correct,
      answer: raw.answer,
      choices: raw.choices,
      options: raw.options
    }));
    console.log(`[bulk-import] Q${i + 1} Raw data:`, JSON.stringify({
      hasQuestion: !!raw.question,
      questionPreview: raw.question ? raw.question.substring(0, 50) : null,
      hasOptions: !!raw.options,
      hasChoices: !!raw.choices,
      optionsCount: (raw.options || raw.choices || []).length,
      hasCorrect: !!raw.correct,
      correct: raw.correct,
      hasExplanation: !!raw.explanation,
      category: raw.category || raw.subject,
      difficulty: raw.difficulty,
      hasQuestionId: !!raw.question_id,
    }));

    // ONLY skip if question text is completely missing
    if (!raw.question || typeof raw.question !== 'string' || raw.question.trim() === '') {
      const reason = 'Missing question text (required)';
      console.log(`[bulk-import] Q${i + 1} SKIPPED: ${reason}`);
      skipped.push({ index: i + 1, question: '(no question text)', reason });
      continue;
    }

    // Normalize all alias fields (options/choices, correct/answer/correct_letter,
    // category/subject, difficulty, explanation, game_modes) in one place
    const n = normalizeImport(raw, { defaultCategory, defaultDifficulty });
    const { subject, options, difficulty, correct, explanation, why_others_wrong } = n;
    const gameModes = n.game_modes;

    // DEBUG (remove in Phase B): trace correct-field resolution
    const rawCorrect = String(raw.correct || raw.answer || raw.correct_letter || '').trim().toUpperCase();
    console.log(`[bulk-import] Q${i + 1} Correct field resolution:`, {
      rawAnswer: raw.answer,
      rawCorrect: raw.correct,
      rawCorrectLetter: raw.correct_letter,
      resolved: rawCorrect,
      isEmpty: !rawCorrect,
      normalizedTo: correct,
      optionsLength: options.length,
    });

    // Generate question_id if not provided
    const questionId = raw.question_id || raw.id || nextQuestionId(subject);

    // Look up topic_id from topic name if provided, otherwise use passed topic_id from context
    // Topic is optional - admin selects folder/topic in UI before importing
    let resolvedTopicId = raw.topic_id || topic_id || null;
    const topicName = raw.topic || raw.folder;
    if (topicName && !resolvedTopicId) {
      try {
        const { data: topicData } = await supabase
          .from('topics')
          .select('id')
          .ilike('name', topicName)
          .maybeSingle();
        if (topicData) {
          resolvedTopicId = topicData.id;
          console.log(`[bulk-import] Q${i + 1} Found topic by name "${topicName}": ${resolvedTopicId}`);
        } else {
          console.log(`[bulk-import] Q${i + 1} Topic "${topicName}" not found in topics table`);
        }
      } catch (err) {
        console.log(`[bulk-import] Q${i + 1} Topic lookup error: ${err.message}`);
      }
    } else if (topic_id && !raw.topic_id && !topicName) {
      console.log(`[bulk-import] Q${i + 1} Using topic_id from import context: ${topic_id}`);
    }

    console.log(`[bulk-import] Q${i + 1} Normalized: category=${subject}${raw.category || raw.subject ? '' : ' (from context)'}, difficulty=${difficulty}, options=${options.length}, correct=${correct.substring(0, 30)}..., questionId=${questionId}, topic_id=${resolvedTopicId || 'none'}`);

    console.log('[DEBUG-INSERT] correct being saved:', correct);

    // Build record for Supabase
    const record = {
      question_id: questionId,
      question: n.question,
      choices: options,
      correct: correct,
      explanation: explanation,
      why_others_wrong: why_others_wrong || null,
      category: subject,
      difficulty: difficulty,
      game_modes: gameModes,
      image_url: n.image_url,
      tower_floor: n.tower_floor,
      buzz_type: n.buzz_type,
      topic_id: resolvedTopicId,
      // Optional, from question packs: every stem figure, and the
      // explanation's figures ([{ url, pos }]). Only written when sent, so an
      // import without them never touches those columns.
      ...packImages(raw),
    };

    try {
      // First check if this exact question text already exists
      // .limit(1), not .maybeSingle(): maybeSingle ERRORS when two rows share a
      // stem, the error was ignored, and the import then inserted a third copy.
      // game_modes / image / topic are read so the update below can PRESERVE
      // them rather than overwrite them.
      const { data: existingRows } = await supabase
        .from('questions')
        .select('question_id, id, game_modes, image_url, topic_id')
        .eq('question', raw.question.trim())
        .limit(1);
      const existingByText = existingRows && existingRows[0];

      if (existingByText) {
        // Update existing question
        console.log(`[bulk-import] Q${i + 1} Found existing by text: ${existingByText.question_id}`);
        const { data: updatedData, error: updateError } = await supabase
          .from('questions')
          .update({
            choices: options,
            correct: correct,
            explanation: explanation,
            why_others_wrong: record.why_others_wrong,
            category: subject,
            difficulty: difficulty,
            // MERGE the modes, never replace them. Replacing meant re-importing a
            // question into Saudi MLE silently removed it from Medworld
            // (or any other bank it was in) — while reporting "tagged".
            game_modes: mergeGameModes(existingByText.game_modes, gameModes),
            // Only overwrite when this import actually supplies one. The parser
            // sends image_url '' and no topic, so `raw.image_url || null` WIPED
            // any image an admin had attached, and the topic went with it.
            topic_id: resolvedTopicId || existingByText.topic_id || null,
            image_url: raw.image_url || existingByText.image_url || null,
            ...packImages(raw),
            updated_at: new Date().toISOString(),
          })
          .eq('id', existingByText.id)
          .select()
          .single();

        if (updateError) {
          console.log(`[bulk-import] Q${i + 1} Update error: ${updateError.message}`);
          throw updateError;
        }
        console.log(`[bulk-import] Q${i + 1} UPDATED: ${existingByText.question_id}`);
        updated.push({ id: existingByText.question_id, question: raw.question.substring(0, 50) });
        continue;
      }

      // Insert new question
      const { data, error } = await supabase
        .from('questions')
        .insert(record)
        .select()
        .single();

      if (error) {
        console.log(`[bulk-import] Q${i + 1} Insert error: code=${error.code}, message=${error.message}, details=${error.details}`);

        // Unique violation -> the generated id is taken (typically by a retired
        // question the in-memory bank can't see). Any 23505, not only ones whose
        // message names question_id: the constraint name isn't guaranteed to.
        // A stem duplicate was already routed to the update path above, so the
        // id is the only unique column this insert can realistically hit.
        if (error.code === '23505') {
          console.log(`[bulk-import] Q${i + 1} Duplicate question_id, asking the table for a free one...`);
          let newId;
          try { newId = await nextFreeQuestionIdFromDb(subject); }
          catch (e) { newId = nextQuestionId(subject) + '_' + Date.now(); }
          record.question_id = newId;

          const { data: retryData, error: retryError } = await supabase
            .from('questions')
            .insert(record)
            .select()
            .single();

          if (retryError) throw retryError;

          console.log(`[bulk-import] Q${i + 1} ADDED (retry): ${newId}`);
          // `subject` too — without it nextQuestionId can't see this question and
          // the next import in the subject collides all over again.
          const newQ = { ...record, id: newId, subject, options, _supabase_id: retryData.id };
          questionBank.push(newQ);
          added.push(newQ);
          continue;
        }
        throw error;
      }

      console.log(`[bulk-import] Q${i + 1} ADDED: ${questionId}`);

      // Also add to in-memory cache
      const newQ = {
        id: questionId,
        subject,
        difficulty: record.difficulty,
        question: record.question,
        options,
        correct: record.correct,
        explanation: record.explanation,
        game_modes: gameModes,
        image_url: record.image_url || undefined,
        tower_floor: record.tower_floor || undefined,
        topic_id: record.topic_id || undefined,
        buzz_type: record.buzz_type || undefined,
        _supabase_id: data.id,
      };
      questionBank.push(newQ);
      added.push(newQ);
    } catch (err) {
      const reason = `Database error: ${err.message || 'Unknown error'}`;
      console.log(`[bulk-import] Q${i + 1} ERROR: ${reason}`);
      skipped.push({ index: i + 1, question: raw.question.substring(0, 50) + '...', reason });
    }
  }

  // Verify by fetching count from Supabase
  let totalCount = 0;
  try {
    const { count } = await supabase.from('questions').select('*', { count: 'exact', head: true });
    totalCount = count || 0;
  } catch (e) {
    console.log(`[bulk-import] Count error: ${e.message}`);
  }

  console.log(`[bulk-import] ═══════════════════════════════════════════════════════════`);
  console.log(`[bulk-import] COMPLETE: Added=${added.length}, Updated=${updated.length}, Skipped=${skipped.length}, Total in DB=${totalCount}`);

  res.json({
    added: added.length,
    updated: updated.length,
    skipped: skipped.length,
    totalInDatabase: totalCount,
    questions: added,
    updatedQuestions: updated.length > 0 ? updated : undefined,
    skippedDetails: skipped.length > 0 ? skipped : undefined,
  });
});

// moderatorAuth, not adminAuth: uploading an image is exactly what a moderator
// authoring questions needs, and demanding the owner password mid-game was the
// whole reason the paste flow kept failing for them.
app.post('/admin/upload-image', moderatorAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured. Cannot upload images.' });
  const { base64, filename, mimeType } = req.body;
  if (!base64 || !filename || !mimeType) return res.status(400).json({ error: 'base64, filename, and mimeType required.' });

  const allowed = ['image/jpeg', 'image/png', 'image/webp'];
  if (!allowed.includes(mimeType)) return res.status(400).json({ error: 'Only JPG, PNG, and WEBP are allowed.' });

  try {
    const b64Data = base64.includes(',') ? base64.split(',')[1] : base64;
    const buffer  = Buffer.from(b64Data, 'base64');
    if (buffer.length > 5 * 1024 * 1024) return res.status(400).json({ error: 'Image must be under 5MB.' });

    const img        = await shrinkImage(buffer, mimeType, mimeType === 'image/jpeg' ? 'jpg' : mimeType.split('/')[1]);
    const safeName   = filename.replace(/[^a-zA-Z0-9._-]/g, '_').split('.')[0];
    const uniqueName = `${Date.now()}-${safeName}.${img.ext}`;

    const { error: uploadError } = await supabase.storage
      .from('question-images')
      // filename embeds Date.now(), so keys are write-once: a 1-year cache is safe.
      .upload(uniqueName, img.buffer, { contentType: img.mimeType, upsert: false, cacheControl: '31536000' });
    if (uploadError) throw uploadError;

    const { data: urlData } = supabase.storage.from('question-images').getPublicUrl(uniqueName);
    res.json({ ok: true, url: urlData.publicUrl });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/**
 * POST /admin/upload-audio   { base64, filename, mimeType }
 *
 * A heart sound, a murmur, a breath sound — questions you have to HEAR.
 *
 * Its own bucket rather than question-images: the two have different size
 * limits and different content types, and a bucket called "images" full of
 * .mp3 files is the kind of thing that is fine until someone writes a cleanup
 * script. 15MB rather than the picture limit of 5 — a minute of audio is
 * bigger than any slide.
 *
 * Same moderatorAuth as the picture upload: attaching media is one capability,
 * and whoever can add a figure can add a sound.
 */
const AUDIO_TYPES = ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/x-wav', 'audio/ogg', 'audio/webm', 'audio/mp4', 'audio/aac'];
const AUDIO_EXT = {
  'audio/mpeg': 'mp3', 'audio/mp3': 'mp3', 'audio/wav': 'wav', 'audio/x-wav': 'wav',
  'audio/ogg': 'ogg', 'audio/webm': 'weba', 'audio/mp4': 'm4a', 'audio/aac': 'aac',
};
const AUDIO_MAX_BYTES = 15 * 1024 * 1024;

app.post('/admin/upload-audio', moderatorAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured. Cannot upload audio.' });
  const { base64, filename, mimeType } = req.body || {};
  if (!base64 || !filename || !mimeType) {
    return res.status(400).json({ error: 'base64, filename, and mimeType required.' });
  }
  if (!AUDIO_TYPES.includes(mimeType)) {
    return res.status(400).json({ error: 'Only MP3, WAV, OGG, M4A, AAC or WEBM audio is allowed.' });
  }
  try {
    const b64Data = base64.includes(',') ? base64.split(',')[1] : base64;
    const buffer = Buffer.from(b64Data, 'base64');
    if (buffer.length > AUDIO_MAX_BYTES) {
      return res.status(400).json({ error: 'Audio must be under 15MB.' });
    }
    const ext = AUDIO_EXT[mimeType] || 'mp3';
    const safeName = String(filename).replace(/[^a-zA-Z0-9._-]/g, '_').split('.')[0];
    const uniqueName = `${Date.now()}-${safeName}.${ext}`;

    const { error: uploadError } = await supabase.storage
      .from('question-audio')
      .upload(uniqueName, buffer, { contentType: mimeType, upsert: false, cacheControl: '31536000' });
    if (uploadError) {
      // The bucket is created by hand, like every other piece of storage here.
      // Say which one is missing rather than reporting a raw storage error.
      if (/bucket/i.test(uploadError.message || '')) {
        return res.status(503).json({
          error: 'The question-audio bucket does not exist yet — create it (public) in Supabase → Storage.',
          reason: 'missing_bucket',
        });
      }
      throw uploadError;
    }
    const { data: urlData } = supabase.storage.from('question-audio').getPublicUrl(uniqueName);
    res.json({ ok: true, url: urlData.publicUrl });
  } catch (err) {
    console.warn('[upload-audio] failed —', err.message);
    res.status(500).json({ error: err.message });
  }
});

// ── In-game image authoring ─────────────────────────────────────────────────
// Setting a question's picture is its own capability, deliberately NOT the
// existing PUT /admin/questions/:id. That route rewrites the whole record, and
// opening it to every moderator to let them attach an image would hand them
// full question editing as a side effect. These two only ever touch the two
// image columns.
const QUESTION_IMAGE_TABLES = ['questions', 'journey_questions', 'boss_questions'];
// stem_audio_url rides the same route as the pictures: it is the same job
// (attach a piece of media to a question) with the same permission, and a
// second endpoint would be the same code with a different noun.
const QUESTION_IMAGE_FIELDS = ['image_url', 'explanation_image_url', 'stem_audio_url'];

let hasStemAudio = true;
function isMissingStemAudio(error) {
  if (!error) return false;
  const msg = `${error.message || ''} ${error.details || ''}`.toLowerCase();
  return msg.includes('stem_audio');
}

const questionImageTable = (v) => {
  const t = (v || 'questions').toString();
  return QUESTION_IMAGE_TABLES.includes(t) ? t : null;
};

// The game identifies a bank question by its readable code (e.g. NP-010), which
// lives in questions.question_id — questions.id is the UUID. Match whichever
// the caller sent; a code compared against the UUID column is a Postgres error.
const questionImageKey = (table, id) =>
  (table === 'questions' && !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(id)))
    ? 'question_id' : 'id';

app.put('/api/question-image/:id', moderatorAuth, async (req, res) => {
  // Validate BEFORE the supabase check: a bad field or table is a bad request
  // whatever the database is doing, and answering 503 would hide the real fault.
  const table = questionImageTable(req.query.table || req.body?.table);
  const field = (req.body?.field || '').toString();
  if (!table) return res.status(400).json({ error: 'unknown table' });

  // Where the explanation image sits WITHIN the explanation: 0 is above the
  // first paragraph (the default), 1 is after it, and so on. Sent on its own
  // when an author drags the picture, so a move does not re-send the URL.
  const posRaw = req.body?.explanation_image_pos;
  const hasPos = posRaw !== undefined && posRaw !== null;
  const pos = hasPos ? Math.max(0, Math.min(99, Number.parseInt(posRaw, 10) || 0)) : null;

  // A whole picture list in one write: how the game saves a reordered,
  // repositioned or trimmed set of explanation pictures. Validated here
  // because this route is open to moderators, not just the owner.
  const hasList = Object.prototype.hasOwnProperty.call(req.body || {}, 'explanation_images');
  if (hasList && !Array.isArray(req.body.explanation_images)) {
    return res.status(400).json({ error: 'explanation_images must be an array' });
  }
  if (hasList && req.body.explanation_images.length > MAX_EXPLANATION_IMAGES) {
    return res.status(400).json({ error: `at most ${MAX_EXPLANATION_IMAGES} explanation images` });
  }
  if (hasList && req.body.explanation_images.some(it => {
    const u = typeof it === 'string' ? it : (it && it.url);
    return !u || !/^https?:\/\//i.test(String(u));
  })) {
    return res.status(400).json({ error: 'every explanation image url must be http(s)' });
  }

  // The stem's figure list.
  const hasStemList = Object.prototype.hasOwnProperty.call(req.body || {}, 'stem_images');
  if (hasStemList && !Array.isArray(req.body.stem_images)) {
    return res.status(400).json({ error: 'stem_images must be an array' });
  }
  if (hasStemList && req.body.stem_images.length > MAX_STEM_IMAGES) {
    return res.status(400).json({ error: `at most ${MAX_STEM_IMAGES} stem images` });
  }
  if (hasStemList && req.body.stem_images.some((it) => {
    const u = typeof it === 'string' ? it : (it && it.url);
    return !u || !/^https?:\/\//i.test(String(u));
  })) {
    return res.status(400).json({ error: 'every stem image url must be http(s)' });
  }

  // The picture-option list: positional, so a null entry is meaningful and
  // the array is taken as sent rather than compacted.
  const hasOptList = Object.prototype.hasOwnProperty.call(req.body || {}, 'option_images');
  if (hasOptList && !Array.isArray(req.body.option_images)) {
    return res.status(400).json({ error: 'option_images must be an array' });
  }
  if (hasOptList && req.body.option_images.length > MAX_OPTION_IMAGES) {
    return res.status(400).json({ error: `at most ${MAX_OPTION_IMAGES} option images` });
  }
  if (hasOptList && req.body.option_images.some((it) => {
    if (it === null || it === undefined || it === '') return false;   // "this option has none"
    const u = typeof it === 'string' ? it : (it && it.url);
    return !u || !/^https?:\/\//i.test(String(u));
  })) {
    return res.status(400).json({ error: 'every option image url must be http(s)' });
  }

  const hasField = QUESTION_IMAGE_FIELDS.includes(field);
  if (!hasField && !hasPos && !hasList && !hasOptList && !hasStemList) {
    return res.status(400).json({ error: 'field must be image_url or explanation_image_url' });
  }
  // null/'' clears the image; anything else must look like a URL we served.
  const raw = req.body?.url;
  const url = raw === null || raw === '' ? null : String(raw);
  if (hasField && url !== null && !/^https?:\/\//i.test(url)) {
    return res.status(400).json({ error: 'url must be http(s)' });
  }
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured' });
  try {
    const key = questionImageKey(table, req.params.id);
    const updates = {};
    // image_url is written through the stem-list merge below when the list is
    // in play, so that replacing figure #1 cannot drop figures 2..n.
    if (hasField && field !== 'explanation_image_url' && !(field === 'image_url' && hasStemImages)) {
      updates[field] = url;
    }

    // Anything touching the stem's figures is resolved against the row as it
    // stands — the same rule the explanation's list follows.
    const touchesStem = hasStemList || (hasField && field === 'image_url' && hasStemImages);
    if (touchesStem) {
      let { data: row, error: readErr } = await supabase
        .from(table).select('stem_images, image_url').eq(key, req.params.id).maybeSingle();
      if (readErr && isMissingStemImages(readErr)) {
        hasStemImages = false;
        ({ data: row, error: readErr } = await supabase
          .from(table).select('image_url').eq(key, req.params.id).maybeSingle());
      }
      if (readErr) throw readErr;
      const body = hasStemList
        ? { stem_images: req.body.stem_images }
        : { image_url: url };
      const merged = mergeStemImages(row, body);
      if (hasStemImages) Object.assign(updates, stemImagesToDb(merged));
      // Without the column there is nowhere to put the rest; figure #1 still
      // saves through the legacy field, which is what it always did.
      else updates.image_url = merged[0] || null;
    }
    if (hasOptList) {
      if (!hasOptionImages) {
        return res.status(503).json({
          error: 'option_images column is missing — run the migration at the end of server/schema.sql',
          reason: 'missing_column',
        });
      }
      Object.assign(updates, optionImagesToDb(
        normalizeOptionImages({ option_images: req.body.option_images })));
    }

    // Anything touching the explanation's pictures is resolved against the row
    // as it stands, so replacing picture #1 — or moving it — leaves the others
    // alone. One read, and only when the explanation is what changed.
    const touchesExplanation = hasList || hasPos || field === 'explanation_image_url';
    if (touchesExplanation) {
      const cols = hasExplanationImages
        ? 'explanation_images, explanation_image_url, explanation_image_pos'
        : 'explanation_image_url, explanation_image_pos';
      let { data: row, error: readErr } = await supabase
        .from(table).select(cols).eq(key, req.params.id).maybeSingle();
      if (readErr && isMissingExplanationImages(readErr)) {
        hasExplanationImages = false;
        ({ data: row, error: readErr } = await supabase
          .from(table).select('explanation_image_url, explanation_image_pos')
          .eq(key, req.params.id).maybeSingle());
      }
      if (readErr && /explanation_image_pos/.test(readErr.message || '')) {
        ({ data: row, error: readErr } = await supabase
          .from(table).select('explanation_image_url').eq(key, req.params.id).maybeSingle());
      }
      if (readErr) throw readErr;
      const body = hasList
        ? { explanation_images: req.body.explanation_images }
        : {
            ...(field === 'explanation_image_url' ? { explanation_image_url: url } : {}),
            ...(hasPos ? { explanation_image_pos: pos } : {}),
          };
      Object.assign(updates, explanationImagesToDb(mergeExplanationImages(row, body)));
    }

    let { error } = await questionWrite(updates, r =>
      supabase.from(table).update(r).eq(key, req.params.id));
    // No column for it: say so rather than accepting a sound that vanishes.
    if (error && isMissingStemAudio(error)) {
      hasStemAudio = false;
      console.warn('[stem_audio_url] column missing — run the migration at the end of server/schema.sql');
      return res.status(503).json({
        error: 'stem_audio_url column is missing — run the migration at the end of server/schema.sql',
        reason: 'missing_column',
      });
    }
    if (error && isMissingStemImages(error)) {
      hasStemImages = false;
      console.warn('[stem_images] column missing — saving figure #1 only. Run the migration at the end of server/schema.sql.');
      delete updates.stem_images;
      ({ error } = await questionWrite(updates, r =>
        supabase.from(table).update(r).eq(key, req.params.id)));
    }
    // Nowhere to put a picture option yet. Said plainly, with the fix, rather
    // than dropped — see hasOptionImages.
    if (error && isMissingOptionImages(error)) {
      hasOptionImages = false;
      console.warn('[option_images] column missing — picture options cannot be saved. Run the migration at the end of server/schema.sql.');
      return res.status(503).json({
        error: 'option_images column is missing — run the migration at the end of server/schema.sql',
        reason: 'missing_column',
      });
    }
    if (error && /explanation_image_pos/.test(error.message || '')) {
      delete updates.explanation_image_pos;
      if (Object.keys(updates).length === 0) {
        return res.status(503).json({
          error: 'explanation_image_pos column is missing — run the migration at the end of server/schema.sql',
          reason: 'missing_column',
        });
      }
      ({ error } = await questionWrite(updates, r =>
        supabase.from(table).update(r).eq(key, req.params.id)));
    }
    if (error) throw error;
    // The in-memory bank is what Solo/Training actually serve, so patch it too —
    // otherwise the change only appears after the next full reload.
    if (table === 'questions') {
      const q = questionBank.find(x => x._supabase_id === req.params.id || x.id === req.params.id);
      if (q) Object.assign(q, updates);
    }
    res.json({
      ok: true,
      url,
      explanation_image_pos: updates.explanation_image_pos ?? pos,
      explanation_images: updates.explanation_images ?? undefined,
      explanation_image_url: 'explanation_image_url' in updates ? updates.explanation_image_url : undefined,
      // Whether the LIST actually went into the database. Without the column,
      // questionWrite quietly keeps picture #1 and drops the rest — which is
      // the right thing to do with one picture and silent data loss with two,
      // because the next poll reads the row back and takes the others off the
      // screen. The caller is told so it can say so.
      list_saved: hasExplanationImages,
      stem_images: 'stem_images' in updates ? (updates.stem_images || []) : undefined,
      // Whether the stem LIST reached the database. Without the column only
      // figure #1 is kept, and the caller is told so rather than finding out
      // when the next poll takes the others off the screen.
      stem_list_saved: hasStemImages,
      option_images: 'option_images' in updates ? (updates.option_images || []) : undefined,
    });
  } catch (err) {
    console.warn('[/api/question-image] failed —', err.message);
    res.status(500).json({ error: err.message });
  }
});

// ── A level's memory aid ────────────────────────────────────────────────────
// The mnemonic or rule of thumb shown on a level's card before it is played.
// Lives in a column on journey_levels rather than a table of its own: there is
// at most one per level and it has no shape beyond text, so a table would be a
// migration and a join for nothing.
//
// Either credential, like the level's links — an author adding a mnemonic is
// doing the same job in the same place. Capped at a length that fits a card;
// anything longer wants to be the explanation, not the aid.
const MEMORY_AID_MAX = 2000;

app.put('/api/journey-level-note/:levelId', moderatorAuth, async (req, res) => {
  if (typeof req.body?.text !== 'string') {
    return res.status(400).json({ error: 'text must be a string' });
  }
  const text = req.body.text.trim();
  if (text.length > MEMORY_AID_MAX) {
    return res.status(400).json({ error: `Keep it under ${MEMORY_AID_MAX} characters` });
  }
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured' });
  try {
    // Cleared rather than stored empty, so "has an aid" is one check.
    const { error } = await supabase
      .from('journey_levels')
      .update({ memory_aid: text === '' ? null : text })
      .eq('id', req.params.levelId);
    if (error) throw error;
    res.json({ ok: true, memory_aid: text === '' ? null : text });
  } catch (err) {
    // The column is added by hand in Supabase like the rest of this schema.
    // Until it is, say so — a raw Postgres string tells an author nothing
    // they can act on.
    if (isMissingColumn(err)) {
      return res.status(503).json({
        error: 'journey_levels has no memory_aid column yet — run: ALTER TABLE journey_levels ADD COLUMN IF NOT EXISTS memory_aid TEXT;',
        reason: 'missing_column',
      });
    }
    console.warn('[/api/journey-level-note] failed —', err.message);
    res.status(500).json({ error: err.message });
  }
});

// ── In-game text editing ────────────────────────────────────────────────────
// Cutting a word or a sentence out of a question while playing it. Its own
// capability for the same reason the image routes are: PUT /admin/questions/:id
// rewrites the whole record, and opening that to every moderator to let them
// strike out a stray line would hand them the answer key along with it. This
// one touches the stem or the explanation and nothing else.
//
// The text arrives already cut. The client owns that step because only the
// client knows which characters the student actually selected, and because
// the mapping from a visible selection back through **bold** and [color]
// markup lives in the renderer's own parser (cutVisibleRange in
// client/src/utils/explanationHighlights.js), which is tested against it.
const QUESTION_TEXT_FIELDS = ['question', 'explanation'];
// Longer than any real stem and short enough that a runaway client cannot
// write a novel into the bank.
const QUESTION_TEXT_MAX = 20000;

app.put('/api/question-text/:id', moderatorAuth, async (req, res) => {
  const table = questionImageTable(req.query.table || req.body?.table);
  const field = (req.body?.field || '').toString();
  if (!table) return res.status(400).json({ error: 'unknown table' });
  if (!QUESTION_TEXT_FIELDS.includes(field)) {
    return res.status(400).json({ error: 'field must be question or explanation' });
  }
  if (typeof req.body?.text !== 'string') {
    return res.status(400).json({ error: 'text must be a string' });
  }
  const text = req.body.text;
  if (text.length > QUESTION_TEXT_MAX) {
    return res.status(400).json({ error: `text must be under ${QUESTION_TEXT_MAX} characters` });
  }
  // A stem emptied completely is a question nobody can answer. An explanation
  // may legitimately be cleared, so only the stem is defended.
  if (field === 'question' && text.trim() === '') {
    return res.status(400).json({ error: 'a question cannot be left with no text' });
  }
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured' });
  try {
    const key = questionImageKey(table, req.params.id);
    const { error } = await questionWrite({ [field]: text }, r =>
      supabase.from(table).update(r).eq(key, req.params.id));
    if (error) throw error;
    // The in-memory bank is what Solo and Training actually serve from, so it
    // is patched too — without this the cut reappears on the next question.
    if (table === 'questions') {
      const q = questionBank.find(x => x._supabase_id === req.params.id || x.id === req.params.id);
      if (q) q[field] = text;
    }
    res.json({ ok: true, field, text });
  } catch (err) {
    console.warn('[/api/question-text] failed —', err.message);
    res.status(500).json({ error: err.message });
  }
});

// Current image URLs for one question. Two columns and nothing else, so the
// authoring client can poll it cheaply to pick up a picture added from the
// admin panel in another tab without reloading the game.
app.get('/api/question-image/:id', async (req, res) => {
  if (!supabase) return res.json({});
  const table = questionImageTable(req.query.table);
  if (!table) return res.status(400).json({ error: 'unknown table' });
  try {
    const key = questionImageKey(table, req.params.id);
    // Each optional column is asked for only while it might be there. The
    // poll's answer REPLACES what the game is holding, so a column missing
    // from this select is a picture taken off the screen.
    const cols = ['image_url', 'explanation_image_url', 'explanation_image_pos']
      .concat(hasExplanationImages ? ['explanation_images'] : [])
      .concat(hasOptionImages ? ['option_images'] : [])
      .concat(hasStemImages ? ['stem_images'] : [])
      .concat(hasStemAudio ? ['stem_audio_url'] : [])
      .join(', ');
    let { data, error } = await supabase
      .from(table).select(cols).eq(key, req.params.id).maybeSingle();
    if (error && isMissingStemImages(error)) {
      hasStemImages = false;
      ({ data, error } = await supabase
        .from(table).select(['image_url', 'explanation_image_url', 'explanation_image_pos']
          .concat(hasExplanationImages ? ['explanation_images'] : [])
          .concat(hasOptionImages ? ['option_images'] : [])
          .join(', '))
        .eq(key, req.params.id).maybeSingle());
    }
    if (error && isMissingOptionImages(error)) {
      hasOptionImages = false;
      ({ data, error } = await supabase
        .from(table).select(hasExplanationImages
          ? 'image_url, explanation_image_url, explanation_image_pos, explanation_images'
          : 'image_url, explanation_image_url, explanation_image_pos')
        .eq(key, req.params.id).maybeSingle());
    }
    if (error && isMissingExplanationImages(error)) {
      hasExplanationImages = false;
      ({ data, error } = await supabase
        .from(table).select('image_url, explanation_image_url, explanation_image_pos')
        .eq(key, req.params.id).maybeSingle());
    }
    if (error && /explanation_image_pos/.test(error.message || '')) {
      ({ data, error } = await supabase
        .from(table).select('image_url, explanation_image_url')
        .eq(key, req.params.id).maybeSingle());
    }
    if (error) throw error;
    res.json({
      image_url: data?.image_url ?? null,
      explanation_image_url: data?.explanation_image_url ?? null,
      explanation_image_pos: data?.explanation_image_pos ?? null,
      explanation_images: normalizeExplanationImages(data),
      stem_audio_url: data?.stem_audio_url ?? null,
      stem_images: normalizeStemImages(data),
      stem_images_readable: hasStemImages,
      option_images: normalizeOptionImages(data),
      // Whether the game may trust the list above. Without the column the poll
      // cannot tell "no picture options" from "cannot see them", and the game
      // must not clear what the author just put on screen.
      option_images_readable: hasOptionImages,
    });
  } catch (err) {
    console.warn('[/api/question-image GET] failed —', err.message);
    res.json({});
  }
});

// The in-progress row a run keeps updating while it plays. When the run
// finishes properly, its mode's completion endpoint (journey / question bank /
// training) writes the real row, so this placeholder is removed and the
// timeline keeps exactly one entry per run.
app.delete('/api/study-session/run/:runId', requireAuth, async (req, res) => {
  if (!supabase) return res.json({ ok: false });
  const runId = (req.params.runId || '').toString().trim().slice(0, 64);
  if (!runId) return res.status(400).json({ error: 'run id required' });
  try {
    const { error } = await supabase
      .from('activity_sessions')
      .delete()
      .eq('user_id', req.userId)     // only ever your own row
      .eq('client_run_id', runId);
    res.json({ ok: !error });
  } catch (e) {
    console.error('[/api/study-session/run DELETE] threw —', e.message);
    res.json({ ok: false });
  }
});

// ── Journey chapter image library ───────────────────────────────────────────
// A bag of pictures attached to a CHAPTER rather than to any level or question.
// Drop a batch in from the admin panel, then during play pick one for a stem or
// an explanation — the point being one stored file reused across many questions
// instead of the same screenshot uploaded ten times.
//
// Needs the journey_chapter_images table (schema.sql, doc-only). Until it is
// created every read degrades to an empty library with unavailable:true, which
// the picker reports rather than silently showing nothing.
async function chapterIdFromQuery(req) {
  const direct = (req.query.chapter_id || '').toString().trim();
  if (direct) return direct;
  const levelId = (req.query.level_id || '').toString().trim();
  if (!levelId) return null;
  const { data } = await supabase
    .from('journey_levels').select('chapter_id').eq('id', levelId).maybeSingle();
  return data?.chapter_id || null;
}

app.get('/api/journey-chapter-images', async (req, res) => {
  if (!supabase) return res.json({ images: [] });
  try {
    const chapterId = await chapterIdFromQuery(req);
    if (!chapterId) return res.json({ images: [], chapter_id: null });
    const { data, error } = await supabase
      .from('journey_chapter_images')
      .select('id, url, created_at')
      .eq('chapter_id', chapterId)
      .order('created_at', { ascending: false });
    if (error) {
      if (isMissingTable(error, 'journey_chapter_images')) {
        return res.json({ images: [], chapter_id: chapterId, unavailable: true });
      }
      throw error;
    }
    res.json({ images: data || [], chapter_id: chapterId });
  } catch (err) {
    console.warn('[/api/journey-chapter-images] failed —', err.message);
    res.json({ images: [] });
  }
});

app.post('/api/journey-chapter-images', moderatorAuth, async (req, res) => {
  const chapterId = (req.body?.chapter_id || '').toString().trim();
  const url = (req.body?.url || '').toString().trim();
  if (!chapterId) return res.status(400).json({ error: 'chapter_id required' });
  if (!/^https?:\/\//i.test(url)) return res.status(400).json({ error: 'url must be http(s)' });
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured' });
  try {
    const { data, error } = await supabase
      .from('journey_chapter_images')
      .insert({ chapter_id: chapterId, url })
      .select('id, url, created_at')
      .maybeSingle();
    if (error) {
      if (isMissingTable(error, 'journey_chapter_images')) {
        return res.status(503).json({ error: 'journey_chapter_images table is missing — run the migration in schema.sql', reason: 'missing_table' });
      }
      throw error;
    }
    res.json({ ok: true, image: data });
  } catch (err) {
    console.warn('[/api/journey-chapter-images POST] failed —', err.message);
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/journey-chapter-images/:id', moderatorAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured' });
  try {
    // Removes the LIBRARY entry only. Questions already pointing at the file
    // keep working — the storage object is untouched, so deleting a library
    // thumbnail can never blank out a question that used it.
    const { error } = await supabase.from('journey_chapter_images').delete().eq('id', req.params.id);
    if (error) throw error;
    res.json({ ok: true });
  } catch (err) {
    console.warn('[/api/journey-chapter-images DELETE] failed —', err.message);
    res.status(500).json({ error: err.message });
  }
});

// ── Question-bank subject image library ─────────────────────────────────────
// The Medworld / Saudi MLE counterpart of the Journey chapter library:
// pictures attached to a SUBJECT within a bank rather than to any question,
// dropped in from the admin panel and picked mid-game for a stem or explanation.
//
// Needs the question_bank_images table (schema.sql, doc-only). Until it exists
// reads return an empty library with unavailable:true.
const bankImageKey = (v, max = 60) => {
  const t = (v || '').toString().trim();
  return t && t.length <= max && /^[A-Za-z0-9_\-]+$/.test(t) ? t : null;
};

app.get('/api/question-bank-images', async (req, res) => {
  if (!supabase) return res.json({ images: [] });
  const mode = bankImageKey(currentModeId(req.query.mode));
  const subject = bankImageKey(req.query.subject);
  if (!mode || !subject) return res.json({ images: [] });
  try {
    const { data, error } = await supabase
      .from('question_bank_images')
      .select('id, url, created_at')
      .eq('mode', mode)
      .eq('subject', subject)
      .order('created_at', { ascending: false });
    if (error) {
      if (isMissingTable(error, 'question_bank_images')) {
        return res.json({ images: [], unavailable: true });
      }
      throw error;
    }
    res.json({ images: data || [] });
  } catch (err) {
    console.warn('[/api/question-bank-images] failed —', err.message);
    res.json({ images: [] });
  }
});

app.post('/api/question-bank-images', moderatorAuth, async (req, res) => {
  const mode = bankImageKey(currentModeId(req.body?.mode));
  const subject = bankImageKey(req.body?.subject);
  const url = (req.body?.url || '').toString().trim();
  if (!mode || !subject) return res.status(400).json({ error: 'mode and subject required' });
  if (!/^https?:\/\//i.test(url)) return res.status(400).json({ error: 'url must be http(s)' });
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured' });
  try {
    const { data, error } = await supabase
      .from('question_bank_images')
      .insert({ mode, subject, url })
      .select('id, url, created_at')
      .maybeSingle();
    if (error) {
      if (isMissingTable(error, 'question_bank_images')) {
        return res.status(503).json({ error: 'question_bank_images table is missing — run the migration in schema.sql', reason: 'missing_table' });
      }
      throw error;
    }
    res.json({ ok: true, image: data });
  } catch (err) {
    console.warn('[/api/question-bank-images POST] failed —', err.message);
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/question-bank-images/:id', moderatorAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured' });
  if (!UUID_RE.test(String(req.params.id))) return res.status(400).json({ error: 'bad id' });
  try {
    // Library entry only — the stored file stays, so questions using it are unaffected.
    const { error } = await supabase.from('question_bank_images').delete().eq('id', req.params.id);
    if (error) throw error;
    res.json({ ok: true });
  } catch (err) {
    console.warn('[/api/question-bank-images DELETE] failed —', err.message);
    res.status(500).json({ error: err.message });
  }
});

// ── Landing Page Images ─────────────────────────────────────────────────────

const LANDING_IMAGE_SLOTS = ['hero_bg', 'battle_royale', 'speed_race', 'tower', 'more_to_come', 'journey_bg'];

// Public endpoint to fetch all landing images
app.get('/api/landing-images', async (req, res) => {
  if (!supabase) return res.json({ images: {} });
  try {
    const { data, error } = await supabase
      .from('landing_images')
      .select('slot_name, image_url');
    if (error) throw error;
    const images = {};
    (data || []).forEach(row => { images[row.slot_name] = row.image_url; });
    res.json({ images });
  } catch (err) {
    console.error('Error fetching landing images:', err.message);
    res.json({ images: {} });
  }
});

// Public endpoint to fetch landing page settings
app.get('/api/landing-settings', (req, res) => {
  res.json({
    navbarBlurEnabled: gameSettings.navbarBlurEnabled,
    hero_bg_dim_enabled: gameSettings.hero_bg_dim_enabled,
    hero_bg_dim_opacity: gameSettings.hero_bg_dim_opacity,
  });
});

// Admin endpoint to get all landing images with metadata
app.get('/admin/landing-images', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  try {
    const { data, error } = await supabase
      .from('landing_images')
      .select('*')
      .order('slot_name');
    if (error) throw error;
    res.json({ images: data || [] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin endpoint to upload a landing image
app.post('/admin/landing-images', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured. Cannot upload images.' });
  const { slot_name, base64, filename, mimeType } = req.body;

  if (!slot_name || !LANDING_IMAGE_SLOTS.includes(slot_name)) {
    return res.status(400).json({ error: `Invalid slot_name. Must be one of: ${LANDING_IMAGE_SLOTS.join(', ')}` });
  }
  if (!base64 || !filename || !mimeType) {
    return res.status(400).json({ error: 'base64, filename, and mimeType required.' });
  }

  const allowed = ['image/jpeg', 'image/png', 'image/webp'];
  if (!allowed.includes(mimeType)) {
    return res.status(400).json({ error: 'Only JPG, PNG, and WEBP are allowed.' });
  }

  try {
    const b64Data = base64.includes(',') ? base64.split(',')[1] : base64;
    const buffer  = Buffer.from(b64Data, 'base64');
    if (buffer.length > 5 * 1024 * 1024) {
      return res.status(400).json({ error: 'Image must be under 5MB.' });
    }

    const img        = await shrinkImage(buffer, mimeType, mimeType === 'image/jpeg' ? 'jpg' : mimeType.split('/')[1], BG_IMAGE);
    const uniqueName = `landing/${slot_name}-${Date.now()}.${img.ext}`;

    // Upload to landing-images bucket
    const { error: uploadError } = await supabase.storage
      .from('landing-images')
      // filename embeds Date.now(), so keys are write-once: a 1-year cache is safe.
      .upload(uniqueName, img.buffer, { contentType: img.mimeType, upsert: false, cacheControl: '31536000' });
    if (uploadError) throw uploadError;

    const { data: urlData } = supabase.storage.from('landing-images').getPublicUrl(uniqueName);
    const image_url = urlData.publicUrl;

    // Upsert into landing_images table
    const { error: dbError } = await supabase
      .from('landing_images')
      .upsert({ slot_name, image_url, updated_at: new Date().toISOString() }, { onConflict: 'slot_name' });
    if (dbError) throw dbError;

    res.json({ ok: true, slot_name, image_url });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin endpoint to delete a landing image
app.delete('/admin/landing-images/:slot_name', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const { slot_name } = req.params;

  if (!LANDING_IMAGE_SLOTS.includes(slot_name)) {
    return res.status(400).json({ error: `Invalid slot_name. Must be one of: ${LANDING_IMAGE_SLOTS.join(', ')}` });
  }

  try {
    // Get current image URL to delete from storage
    const { data: existing } = await supabase
      .from('landing_images')
      .select('image_url')
      .eq('slot_name', slot_name)
      .single();

    if (existing?.image_url) {
      // Extract filename from URL and delete from storage
      const urlParts = existing.image_url.split('/');
      const fileName = urlParts.slice(-2).join('/'); // landing/filename.ext
      await supabase.storage.from('landing-images').remove([fileName]);
    }

    // Delete from database
    const { error: dbError } = await supabase
      .from('landing_images')
      .delete()
      .eq('slot_name', slot_name);
    if (dbError) throw dbError;

    res.json({ ok: true, slot_name });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── Home Page Images ───────────────────────────────────────────────────────────

// Get all home page images
app.get('/admin/home-images', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  try {
    const { data, error } = await supabase
      .from('home_images')
      .select('*');
    if (error) throw error;

    console.log('[/admin/home-images GET] Fetched rows:', data?.length || 0);
    const images = {};
    (data || []).forEach(img => {
      images[img.slot_name] = img.image_url;
    });

    res.json({ images });
  } catch (err) {
    console.error('[/admin/home-images GET] Error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// Upload a home page image
app.post('/admin/home-images', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const { slot_name, base64, filename, mimeType } = req.body;

  console.log('[/admin/home-images POST] Uploading:', slot_name);

  if (!slot_name || !base64 || !filename) {
    return res.status(400).json({ error: 'Missing required fields: slot_name, base64, filename' });
  }

  try {
    // Remove data URL prefix
    const base64Data = base64.replace(/^data:image\/\w+;base64,/, '');
    const buffer = Buffer.from(base64Data, 'base64');

    // Generate unique filename
    const img = await shrinkImage(buffer, mimeType, filename.split('.').pop(), BG_IMAGE);
    const uniqueName = `${slot_name}_${Date.now()}.${img.ext}`;
    const filePath = `home/${uniqueName}`;

    // Delete old image if exists
    const { data: existing } = await supabase
      .from('home_images')
      .select('image_url')
      .eq('slot_name', slot_name)
      .single();

    if (existing?.image_url) {
      const urlParts = existing.image_url.split('/');
      const oldFileName = urlParts.slice(-2).join('/');
      await supabase.storage.from('home-images').remove([oldFileName]);
    }

    // Upload new image
    // filename embeds Date.now(), so keys are write-once: a 1-year cache is safe.
    const { error: uploadError } = await supabase.storage
      .from('home-images')
      .upload(filePath, img.buffer, {
        contentType: img.mimeType,
        upsert: true,
        cacheControl: '31536000'
      });

    if (uploadError) throw uploadError;

    // Get public URL
    const { data: urlData } = supabase.storage
      .from('home-images')
      .getPublicUrl(filePath);

    const image_url = urlData.publicUrl;

    // Save to database
    const { error: dbError } = await supabase
      .from('home_images')
      .upsert({
        slot_name,
        image_url,
        updated_at: new Date().toISOString()
      }, { onConflict: 'slot_name' });

    if (dbError) throw dbError;

    console.log(`[/admin/home-images POST] Successfully saved ${slot_name}:`, image_url.substring(0, 60) + '...');
    res.json({ ok: true, slot_name, image_url });
  } catch (err) {
    console.error('[/admin/home-images POST] Error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// Delete a home page image
app.delete('/admin/home-images/:slot_name', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const { slot_name } = req.params;

  try {
    // Get current image URL to delete from storage
    const { data: existing } = await supabase
      .from('home_images')
      .select('image_url')
      .eq('slot_name', slot_name)
      .single();

    if (existing?.image_url) {
      const urlParts = existing.image_url.split('/');
      const fileName = urlParts.slice(-2).join('/');
      await supabase.storage.from('home-images').remove([fileName]);
    }

    // Delete from database
    const { error: dbError } = await supabase
      .from('home_images')
      .delete()
      .eq('slot_name', slot_name);
    if (dbError) throw dbError;

    res.json({ ok: true, slot_name });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Save all home images (for batch save)
app.post('/admin/home-images/save', adminAuth, async (req, res) => {
  // This is just a confirmation endpoint since images are already saved on upload
  res.json({ ok: true });
});

// Public endpoint to get home images (no auth required)
app.get('/api/home-images', async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  try {
    const { data, error } = await supabase
      .from('home_images')
      .select('*');
    if (error) throw error;

    console.log('[/api/home-images] Fetched rows:', data?.length || 0);
    const images = {};
    (data || []).forEach(img => {
      images[img.slot_name] = img.image_url;
      console.log(`  - ${img.slot_name}: ${img.image_url ? img.image_url.substring(0, 60) + '...' : '(empty)'}`);
    });

    res.json({ images });
  } catch (err) {
    console.error('[/api/home-images] Error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// ── Page backgrounds ──────────────────────────────────────────────────────────
//
// These were three routes hard-coded to one page. A second page wanting a
// background of its own would have meant a third copy of the same upload,
// replace-the-old-file and delete logic — so the slot is a parameter now and
// the original /admin/play-page-bg routes are thin aliases that still work.
//
// A slot is whitelisted, never taken from the request: the name decides both
// the game_settings key and the storage folder, and an open parameter would
// let a caller write any setting in the table.
const PAGE_BG_SLOTS = {
  play:       { key: 'play_page_background',  folder: 'play-page',  prefix: 'play_page_bg' },
  pvp_arena:  { key: 'pvp_arena_background',  folder: 'pvp-arena',  prefix: 'pvp_arena_bg' },
};

// The old file, removed so a re-upload does not leave the bucket growing.
// The stored value is a public URL; the last two segments are the path
// inside the bucket.
async function removeStoredBg(slot) {
  const { data: existing } = await supabase
    .from('game_settings')
    .select('value')
    .eq('key', slot.key)
    .single();
  if (existing?.value) {
    const parts = String(existing.value).split('/');
    await supabase.storage.from('home-images').remove([parts.slice(-2).join('/')]);
  }
}

app.get('/admin/page-bg/:slot', adminAuth, async (req, res) => {
  const slot = PAGE_BG_SLOTS[req.params.slot];
  if (!slot) return res.status(404).json({ error: 'Unknown page.' });
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  try {
    const { data } = await supabase
      .from('game_settings').select('value').eq('key', slot.key).single();
    res.json({ background_url: data?.value || '' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/admin/page-bg/:slot', adminAuth, async (req, res) => {
  const slot = PAGE_BG_SLOTS[req.params.slot];
  if (!slot) return res.status(404).json({ error: 'Unknown page.' });
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const { base64, filename, mimeType } = req.body;
  if (!base64 || !filename) {
    return res.status(400).json({ error: 'Missing required fields: base64, filename' });
  }
  try {
    const base64Data = base64.replace(/^data:image\/\w+;base64,/, '');
    const buffer = Buffer.from(base64Data, 'base64');
    // The extension is taken from the name but not trusted as a path: a
    // filename like "../x" must not be able to escape the folder.
    const img = await shrinkImage(buffer, mimeType,
      (filename.split('.').pop() || 'png').replace(/[^a-z0-9]/gi, '').slice(0, 5) || 'png', BG_IMAGE);
    const filePath = `${slot.folder}/${slot.prefix}_${Date.now()}.${img.ext}`;

    await removeStoredBg(slot);

    // filePath embeds Date.now(), so keys are write-once: a 1-year cache is safe.
    const { error: uploadError } = await supabase.storage
      .from('home-images')
      .upload(filePath, img.buffer, { contentType: img.mimeType, upsert: true, cacheControl: '31536000' });
    if (uploadError) throw uploadError;

    const { data: urlData } = supabase.storage.from('home-images').getPublicUrl(filePath);
    const background_url = urlData.publicUrl;

    const { error: dbError } = await supabase.from('game_settings').upsert({
      key: slot.key, value: background_url, updated_at: new Date().toISOString(),
    }, { onConflict: 'key' });
    if (dbError) throw dbError;

    res.json({ ok: true, background_url });
  } catch (err) {
    console.error(`[/admin/page-bg/${req.params.slot} POST]`, err.message);
    res.status(500).json({ error: err.message });
  }
});

app.delete('/admin/page-bg/:slot', adminAuth, async (req, res) => {
  const slot = PAGE_BG_SLOTS[req.params.slot];
  if (!slot) return res.status(404).json({ error: 'Unknown page.' });
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  try {
    await removeStoredBg(slot);
    const { error } = await supabase.from('game_settings').delete().eq('key', slot.key);
    if (error) throw error;
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get play page background
app.get('/admin/play-page-bg', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  try {
    const { data } = await supabase
      .from('game_settings')
      .select('value')
      .eq('key', 'play_page_background')
      .single();

    res.json({ background_url: data?.value || '' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Upload play page background
app.post('/admin/play-page-bg', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const { base64, filename, mimeType } = req.body;

  if (!base64 || !filename) {
    return res.status(400).json({ error: 'Missing required fields: base64, filename' });
  }

  try {
    // Remove data URL prefix
    const base64Data = base64.replace(/^data:image\/\w+;base64,/, '');
    const buffer = Buffer.from(base64Data, 'base64');

    // Generate unique filename
    const img = await shrinkImage(buffer, mimeType, filename.split('.').pop(), BG_IMAGE);
    const uniqueName = `play_page_bg_${Date.now()}.${img.ext}`;
    const filePath = `play-page/${uniqueName}`;

    // Delete old image if exists
    const { data: existing } = await supabase
      .from('game_settings')
      .select('value')
      .eq('key', 'play_page_background')
      .single();

    if (existing?.value) {
      const urlParts = existing.value.split('/');
      const oldFileName = urlParts.slice(-2).join('/');
      await supabase.storage.from('home-images').remove([oldFileName]);
    }

    // Upload new image
    // filename embeds Date.now(), so keys are write-once: a 1-year cache is safe.
    const { error: uploadError } = await supabase.storage
      .from('home-images')
      .upload(filePath, img.buffer, {
        contentType: img.mimeType,
        upsert: true,
        cacheControl: '31536000'
      });

    if (uploadError) throw uploadError;

    // Get public URL
    const { data: urlData } = supabase.storage
      .from('home-images')
      .getPublicUrl(filePath);

    const background_url = urlData.publicUrl;

    // Save to database
    const { error: dbError } = await supabase
      .from('game_settings')
      .upsert({
        key: 'play_page_background',
        value: background_url,
        updated_at: new Date().toISOString()
      }, { onConflict: 'key' });

    if (dbError) throw dbError;

    res.json({ ok: true, background_url });
  } catch (err) {
    console.error('[/admin/play-page-bg POST] Error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// Delete play page background
app.delete('/admin/play-page-bg', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });

  try {
    // Get current image URL to delete from storage
    const { data: existing } = await supabase
      .from('game_settings')
      .select('value')
      .eq('key', 'play_page_background')
      .single();

    if (existing?.value) {
      const urlParts = existing.value.split('/');
      const fileName = urlParts.slice(-2).join('/');
      await supabase.storage.from('home-images').remove([fileName]);
    }

    // Delete from database
    const { error: dbError } = await supabase
      .from('game_settings')
      .delete()
      .eq('key', 'play_page_background');
    if (dbError) throw dbError;

    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Upload game mode image
app.post('/admin/game-mode-image', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const { mode_id, base64, filename, mimeType } = req.body;

  if (!mode_id || !base64 || !filename) {
    return res.status(400).json({ error: 'Missing required fields: mode_id, base64, filename' });
  }

  try {
    // Remove data URL prefix
    const base64Data = base64.replace(/^data:image\/\w+;base64,/, '');
    const buffer = Buffer.from(base64Data, 'base64');

    // Generate unique filename
    const img = await shrinkImage(buffer, mimeType, filename.split('.').pop(), BG_IMAGE);
    const uniqueName = `game_mode_${mode_id}_${Date.now()}.${img.ext}`;
    const filePath = `game-modes/${uniqueName}`;

    // Upload new image
    // filename embeds Date.now(), so keys are write-once: a 1-year cache is safe.
    const { error: uploadError } = await supabase.storage
      .from('home-images')
      .upload(filePath, img.buffer, {
        contentType: img.mimeType,
        upsert: true,
        cacheControl: '31536000'
      });

    if (uploadError) throw uploadError;

    // Get public URL
    const { data: urlData } = supabase.storage
      .from('home-images')
      .getPublicUrl(filePath);

    const image_url = urlData.publicUrl;

    console.log(`[/admin/game-mode-image POST] Successfully saved image for ${mode_id}:`, image_url.substring(0, 60) + '...');
    res.json({ ok: true, mode_id, image_url });
  } catch (err) {
    console.error('[/admin/game-mode-image POST] Error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

app.post('/admin/questions', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured. Cannot save questions.' });

  const { subject, difficulty, question, options, correct, explanation, why_others_wrong, image_url, explanation_image_url, game_modes, tower_floor, buzz_type, topic_id } = req.body;
  // Every picture the explanation carries. The legacy single field still works
  // on its own — it reads back as a one-picture list.
  const explImages = mergeExplanationImages(null, req.body);
  if (!subject || !question || !Array.isArray(options) || options.length < 2 || options.length > 10 || !correct || !explanation)
    return res.status(400).json({ error: 'Missing required fields (options must be array of 2-10)' });

  const questionId = nextQuestionId(subject);
  const gameModes = Array.isArray(game_modes) && game_modes.length > 0 ? currentGameModes(game_modes) : ['battle_royale', 'speed_race', 'trivia_pursuit'];

  const record = {
    question_id: questionId,
    question,
    choices: options,
    correct,
    explanation,
    why_others_wrong: why_others_wrong || null,
    ...explanationImagesToDb(explImages),
    category: subject,
    difficulty: difficulty || 'easy',
    game_modes: gameModes,
    image_url: image_url || null,
    tower_floor: (tower_floor != null && !isNaN(parseInt(tower_floor))) ? parseInt(tower_floor) : null,
    buzz_type: (buzz_type && gameModes.includes('buzz_fun')) ? buzz_type : null,
    topic_id: topic_id || null,
  };

  try {
    const { data, error } = await questionWrite(record, r =>
      supabase.from('questions').insert(r).select().single());
    if (error) throw error;

    // Also add to in-memory cache
    const newQ = {
      id: questionId,
      subject,
      difficulty: record.difficulty,
      question,
      options,
      correct,
      explanation,
      why_others_wrong: record.why_others_wrong || undefined,
      explanation_image_url: record.explanation_image_url || undefined,
      explanation_images: explImages,
      explanation_image_pos: record.explanation_image_pos ?? undefined,
      game_modes: gameModes,
      image_url: record.image_url || undefined,
      tower_floor: record.tower_floor || undefined,
      topic_id: record.topic_id || undefined,
      buzz_type: record.buzz_type || undefined,
      _supabase_id: data.id,
    };
    questionBank.push(newQ);
    res.json(newQ);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/admin/questions/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });

  const id  = req.params.id;
  const idx = questionBank.findIndex(q => String(q.id) === id);
  if (idx === -1) return res.status(404).json({ error: 'Question not found' });

  const existing = questionBank[idx];
  // The picture list is resolved against the row as it stands, so a body that
  // sends only explanation_image_url (a row drop zone, the in-game slot)
  // replaces picture #1 instead of being overruled by the stale list that the
  // spread below would otherwise carry over.
  const updated = {
    ...existing, ...req.body, id,
    explanation_images: mergeExplanationImages(existing, req.body),
  };

  // Build Supabase update record
  const record = toDb(updated);

  try {
    const { error } = await questionWrite(record, r => supabase
      .from('questions')
      .update(r)
      .eq('question_id', id));
    if (error) throw error;

    // Update in-memory cache
    questionBank[idx] = updated;
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/admin/questions/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });

  const id  = req.params.id;
  const idx = questionBank.findIndex(q => String(q.id) === id);
  if (idx === -1) return res.status(404).json({ error: 'Question not found' });

  try {
    const { error } = await supabase.from('questions').delete().eq('question_id', id);
    if (error) throw error;

    // Remove from in-memory cache
    questionBank.splice(idx, 1);
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── Anki Import API ────────────────────────────────────────────────────────────

// Preview endpoint - shows first 5 cards without importing
app.post('/api/admin/preview-anki', ankiUpload.single('apkg'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  const tmpDir = path.join(os.tmpdir(), `anki-preview-${Date.now()}`);

  try {
    console.log('[preview-anki] Extracting .apkg file (preview mode)');
    const zip = new AdmZip(req.file.path);
    zip.extractAllTo(tmpDir, true);

    let dbPath = path.join(tmpDir, 'collection.anki21');
    if (!fs.existsSync(dbPath)) dbPath = path.join(tmpDir, 'collection.anki2');
    if (!fs.existsSync(dbPath)) {
      const files = fs.readdirSync(tmpDir);
      return res.status(400).json({ error: 'No collection database found in .apkg file' });
    }

    // Initialize sql.js and load database
    const SQL = await initSqlJs();
    const fileBuffer = fs.readFileSync(dbPath);
    const db = new SQL.Database(fileBuffer);

    // Get total count FAST - this is the main metric users care about
    const countResult = db.exec('SELECT COUNT(*) as count FROM notes');
    const totalCount = countResult[0]?.values?.[0]?.[0] || 0;
    console.log(`[preview-anki] Found ${totalCount} total cards`);

    // Get deck/model info
    const colResult = db.exec('SELECT decks, models FROM col');
    const colRow = colResult[0]?.values?.[0];
    const decks = JSON.parse(colRow?.[0] || '{}');
    const models = JSON.parse(colRow?.[1] || '{}');

    // Only get FIRST 3 notes for preview - much faster than 5
    const notesResult = db.exec('SELECT id, mid, flds, tags FROM notes LIMIT 3');
    const notes = notesResult[0]?.values?.map(row => ({
      id: row[0],
      mid: row[1],
      flds: row[2],
      tags: row[3]
    })) || [];

    // Limit deck names to 30 and filter out "Default"
    const deckNames = Object.values(decks)
      .map(d => d.name)
      .filter(n => n !== 'Default')
      .slice(0, 30);

    const modelFieldNames = {};
    Object.values(models).forEach(m => {
      modelFieldNames[m.id] = m.flds.map(f => f.name);
    });

    const stripHtml = (h) => h?.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').trim() || '';

    const preview = notes.map(note => {
      const fields = note.flds.split('\x1f');
      const fieldNames = modelFieldNames[note.mid] || [];
      return {
        fields: fieldNames,
        values: fields.map(f => stripHtml(f).substring(0, 200)),
        tags: note.tags?.trim().substring(0, 100)
      };
    });

    db.close();

    // Cleanup immediately
    try {
      fs.rmSync(tmpDir, { recursive: true, force: true });
      fs.unlinkSync(req.file.path);
    } catch(_) {}

    console.log('[preview-anki] Preview complete');
    res.json({ totalCards: totalCount, deckNames, preview });

  } catch(e) {
    console.error('[preview-anki] Error:', e);
    try {
      fs.rmSync(tmpDir, { recursive: true, force: true });
      if (req.file?.path) fs.unlinkSync(req.file.path);
    } catch(_) {}
    res.status(500).json({ error: e.message });
  }
});

// Full import endpoint
app.post('/api/admin/import-anki', ankiUpload.single('apkg'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

  const tmpDir = path.join(os.tmpdir(), `anki-extract-${Date.now()}`);

  try {
    console.log('[import-anki] Extracting .apkg file:', req.file.path);
    const zip = new AdmZip(req.file.path);
    zip.extractAllTo(tmpDir, true);

    // .apkg can contain collection.anki2 or collection.anki21
    let dbPath = path.join(tmpDir, 'collection.anki21');
    if (!fs.existsSync(dbPath)) {
      dbPath = path.join(tmpDir, 'collection.anki2');
    }
    if (!fs.existsSync(dbPath)) {
      const files = fs.readdirSync(tmpDir);
      console.log('[import-anki] Files in extracted zip:', files);
      return res.status(400).json({ error: 'No collection database found in .apkg file. Files found: ' + files.join(', ') });
    }

    console.log('[import-anki] Opening database:', dbPath);
    // Initialize sql.js and load database
    const SQL = await initSqlJs();
    const fileBuffer = fs.readFileSync(dbPath);
    const db = new SQL.Database(fileBuffer);

    // Get deck names for subject mapping
    const colResult = db.exec('SELECT decks, models FROM col');
    const colRow = colResult[0]?.values?.[0];
    const decks = JSON.parse(colRow?.[0] || '{}');
    const models = JSON.parse(colRow?.[1] || '{}');

    console.log('[import-anki] Deck names:', Object.values(decks).map(d => d.name));

    // Get all notes with their model info
    const notesResult = db.exec('SELECT id, mid, flds, tags FROM notes');
    const notes = notesResult[0]?.values?.map(row => ({
      id: row[0],
      mid: row[1],
      flds: row[2],
      tags: row[3]
    })) || [];
    console.log(`[import-anki] Found ${notes.length} notes`);

    // Get cards to map note->deck
    const cardsResult = db.exec('SELECT nid, did FROM cards');
    const cards = cardsResult[0]?.values?.map(row => ({
      nid: row[0],
      did: row[1]
    })) || [];
    const noteToDeck = {};
    cards.forEach(c => { noteToDeck[c.nid] = c.did; });

    // Get model fields to know field names
    const modelFieldNames = {};
    Object.values(models).forEach(model => {
      modelFieldNames[model.id] = model.flds.map(f => f.name);
    });

    let imported = 0;
    let skipped = 0;
    let duplicate = 0;
    const errors = [];
    const BATCH_SIZE = 50;
    let batch = [];

    const stripHtml = (html) => {
      if (!html) return '';
      return html
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<[^>]*>/g, '')
        .replace(/&nbsp;/g, ' ')
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .trim();
    };

    const getDeckName = (deckId) => {
      const deck = decks[deckId];
      if (!deck) return 'General';
      // AnkiNG format: "AnKing::SubDeck::Topic"
      const parts = deck.name.split('::');
      return parts[parts.length - 1] || parts[0] || 'General';
    };

    const getSubjectFromDeck = (deckId) => {
      const deck = decks[deckId];
      if (!deck) return 'General';
      const parts = deck.name.split('::');
      // Return second level as subject if available
      return parts[1] || parts[0] || 'General';
    };

    for (const note of notes) {
      try {
        const fields = note.flds.split('\x1f');
        const fieldNames = modelFieldNames[note.mid] || [];

        // Map fields by name if available, otherwise by position
        const fieldMap = {};
        fieldNames.forEach((name, i) => {
          fieldMap[name.toLowerCase()] = fields[i] || '';
        });

        // Try common AnkiNG field names
        const questionRaw = fieldMap['text'] || fieldMap['front'] || fieldMap['question'] || fieldMap['primary'] || fields[0] || '';
        const backRaw = fieldMap['back'] || fieldMap['answer'] || fieldMap['extra'] || fields[1] || '';
        const explanationRaw = fieldMap['explanation'] || fieldMap['extra'] || fieldMap['notes'] || fields[2] || '';

        const question = stripHtml(questionRaw);
        const back = stripHtml(backRaw);
        const explanation = stripHtml(explanationRaw);

        if (!question || question.length < 3) { skipped++; continue; }

        const deckId = noteToDeck[note.id];
        const tags = note.tags?.trim().split(' ').filter(Boolean) || [];
        const deckName = getDeckName(deckId);
        const subject = getSubjectFromDeck(deckId);

        // Determine if this looks like a multiple choice question
        // AnkiNG cards are typically cloze or basic - convert to multiple choice format
        const isMultipleChoice = back.includes('\n') && (back.includes('A)') || back.includes('1.'));

        // Try to parse options from back field if formatted
        let choices = [];
        let correct = '';

        if (isMultipleChoice) {
          // Try to parse "A) option1\nB) option2" format
          const lines = back.split('\n').filter(l => l.trim());
          choices = lines.map(l => l.replace(/^[A-D]\)\s*/, '').trim());
          correct = choices[0] || back.trim();
        } else {
          // For basic cards, create multiple choice from the answer
          const answer = back.trim();
          if (answer && answer.length > 0) {
            // Create dummy options - in production you'd want better logic
            choices = [answer];
            correct = answer;

            // Add some plausible distractors based on common patterns
            if (answer.toLowerCase().includes('true') || answer.toLowerCase().includes('false')) {
              choices = ['True', 'False'];
              correct = answer.toLowerCase().includes('true') ? 'True' : 'False';
            } else {
              // Just use the answer as the only option for now
              // Admin can edit to add more options later
              choices = [answer, 'Option B (edit me)', 'Option C (edit me)', 'Option D (edit me)'];
            }
          } else {
            skipped++;
            continue;
          }
        }

        if (choices.length < 2) {
          choices = [correct || 'Answer', 'Option B', 'Option C', 'Option D'];
        }

        // Generate question_id in format similar to your nextQuestionId function
        const subjectPrefix = subject.substring(0, 3).toUpperCase();
        const questionId = `${subjectPrefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

        // Build question object matching YOUR questions table structure
        const questionObj = {
          question_id: questionId,
          question: question.substring(0, 2000), // limit length
          choices: choices.slice(0, 10), // max 10 options as per your validation
          correct: correct.substring(0, 500),
          explanation: explanation.substring(0, 2000) || 'No explanation provided',
          category: subject.substring(0, 100),
          difficulty: tags.includes('hard') || tags.includes('Hard') ? 'hard' : 'easy',
          game_modes: ['battle_royale', 'speed_race', 'trivia_pursuit', 'anking'],
          image_url: null,
          tower_floor: null,
          buzz_type: null,
          topic_id: null, // Will be null - admin can assign topics later
          source: 'anki_import' // Mark as imported from Anki
        };

        batch.push(questionObj);

        // Insert in batches of 50
        if (batch.length >= BATCH_SIZE) {
          const { data, error, count } = await supabase
            .from('questions')
            .insert(batch)
            .select('id');

          if (error) {
            console.error('[import-anki] Batch insert error:', error.message);
            // Try one by one to identify duplicates
            for (const q of batch) {
              const { error: singleError } = await supabase.from('questions').insert(q);
              if (singleError) {
                if (singleError.message?.includes('duplicate') || singleError.code === '23505') {
                  duplicate++;
                } else {
                  errors.push(singleError.message);
                  skipped++;
                }
              } else {
                imported++;
              }
            }
          } else {
            imported += batch.length;
          }
          batch = [];
        }

      } catch(e) {
        errors.push(`Note ${note.id}: ${e.message}`);
        skipped++;
      }
    }

    // Insert remaining batch
    if (batch.length > 0) {
      const { error } = await supabase.from('questions').insert(batch);
      if (error) {
        console.error('[import-anki] Final batch error:', error.message);
        for (const q of batch) {
          const { error: singleError } = await supabase.from('questions').insert(q);
          if (singleError) {
            if (singleError.code === '23505') duplicate++;
            else { errors.push(singleError.message); skipped++; }
          } else imported++;
        }
      } else {
        imported += batch.length;
      }
    }

    db.close();

    // Cleanup
    try {
      fs.rmSync(tmpDir, { recursive: true, force: true });
      fs.unlinkSync(req.file.path);
    } catch(e) { console.log('[import-anki] Cleanup error:', e.message); }

    console.log(`[import-anki] Complete: ${imported} imported, ${skipped} skipped, ${duplicate} duplicates`);

    // Reload question bank from Supabase
    if (imported > 0) {
      console.log('[import-anki] Reloading question bank...');
      await loadQuestionsFromSupabase();
    }

    res.json({
      success: true,
      imported,
      skipped,
      duplicate,
      total: notes.length,
      errors: errors.slice(0, 10)
    });

  } catch(e) {
    console.error('[import-anki] Error:', e);
    try {
      fs.rmSync(tmpDir, { recursive: true, force: true });
      if (req.file?.path) fs.unlinkSync(req.file.path);
    } catch(_) {}
    res.status(500).json({ error: e.message, stack: e.stack?.split('\n').slice(0,3) });
  }
});

// ── Topics API ─────────────────────────────────────────────────────────────────

app.get('/admin/topics', adminAuth, async (req, res) => {
  if (!supabase) return res.json({ topics: [], groups: [] });
  const { category, difficulty } = req.query;
  try {
    // Fetch all topics for the category — never filter by difficulty in DB
    // because the column may not exist yet; we normalise + filter in JS instead.
    let query = supabase.from('topics').select('*').order('name');
    if (category) query = query.eq('category', category);
    const { data, error } = await query;
    if (error) throw error;
    console.log(`[topics] fetched ${(data || []).length} raw topic(s) from Supabase (category=${category || 'any'})`);
    let topics = (data || []).map(t => ({
      ...t,
      difficulty:     t.difficulty || 'easy', // default missing/null → easy
      question_count: questionBank.filter(q => q.topic_id === t.id).length,
    }));
    // Apply difficulty filter in JS so NULL/missing values default to 'easy'
    if (difficulty) {
      topics = topics.filter(t => t.difficulty === difficulty);
    }
    console.log(`[topics] returning ${topics.length} topic(s) after difficulty filter (difficulty=${difficulty || 'none'})`);
    // Groups are additive — fall back to [] if topic_groups doesn't exist yet
    let groups = [];
    try {
      let gq = supabase.from('topic_groups').select('*').order('name');
      if (category) gq = gq.eq('category', category);
      const { data: gData, error: gErr } = await gq;
      if (gErr) throw gErr;
      groups = (gData || []).map(g => ({ ...g, difficulty: g.difficulty || 'easy' }));
      if (difficulty) groups = groups.filter(g => g.difficulty === difficulty);
    } catch (e) {
      console.warn('[topics] topic_groups unavailable, returning groups: [] —', e.message);
      groups = [];
    }
    res.json({ topics, groups });
  } catch (err) {
    console.error('[topics] error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

app.post('/admin/topics', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const { name, category, difficulty } = req.body;
  if (!name?.trim() || !category) return res.status(400).json({ error: 'name and category required' });
  try {
    const { data, error } = await supabase
      .from('topics')
      .insert({ name: name.trim(), category, difficulty: difficulty || 'easy' })
      .select()
      .single();
    if (error) throw error;
    res.json({ ...data, question_count: 0 });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/admin/topics/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const { name } = req.body;
  const updates = {};
  if (name !== undefined) {
    if (!name?.trim()) return res.status(400).json({ error: 'name required' });
    updates.name = name.trim();
  }
  // 'in' check so an explicit group_id: null (ungroup) is distinguishable from "not provided"
  if ('group_id' in req.body) updates.group_id = req.body.group_id;
  if (Object.keys(updates).length === 0) return res.status(400).json({ error: 'name or group_id required' });
  try {
    const { data, error } = await supabase
      .from('topics')
      .update(updates)
      .eq('id', req.params.id)
      .select()
      .single();
    if (error) throw error;
    const question_count = questionBank.filter(q => q.topic_id === req.params.id).length;
    res.json({ ...data, question_count });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/admin/topics/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const id    = req.params.id;
  const count = questionBank.filter(q => q.topic_id === id).length;
  if (count > 0) return res.status(400).json({ error: `Cannot delete — ${count} question(s) still assigned. Move or unassign them first.` });
  try {
    const { error } = await supabase.from('topics').delete().eq('id', id);
    if (error) throw error;
    res.json({ ok: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// ── Topic groups (one-level grouping of topics) ───────────────────────────────

app.get('/admin/topic-groups', adminAuth, async (req, res) => {
  if (!supabase) return res.json({ groups: [] });
  const { category, difficulty } = req.query;
  try {
    let query = supabase.from('topic_groups').select('*').order('name');
    if (category) query = query.eq('category', category);
    const { data, error } = await query;
    if (error) throw error;
    // Filter difficulty in JS so NULL/missing values default to 'easy' (same as topics)
    let groups = (data || []).map(g => ({ ...g, difficulty: g.difficulty || 'easy' }));
    if (difficulty) groups = groups.filter(g => g.difficulty === difficulty);
    res.json({ groups });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Enforce ONE level of nesting: a chosen parent must itself be top-level
// (parent_group_id IS NULL). Returns an error string if invalid, else null.
async function validateParentGroup(parentId, selfId = null) {
  if (!parentId) return null;
  if (selfId && parentId === selfId) return 'A group cannot be its own parent.';
  const { data: parent, error } = await supabase
    .from('topic_groups').select('id, parent_group_id').eq('id', parentId).single();
  if (error || !parent) return 'Parent group not found.';
  if (parent.parent_group_id) return 'Cannot nest deeper than one level — choose a top-level group as the parent.';
  return null;
}

app.post('/admin/topic-groups', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const { name, category, difficulty, parent_group_id } = req.body;
  if (!name?.trim() || !category) return res.status(400).json({ error: 'name and category required' });
  try {
    const parentId  = parent_group_id || null;
    const parentErr = await validateParentGroup(parentId);
    if (parentErr) return res.status(400).json({ error: parentErr });
    const { data, error } = await supabase
      .from('topic_groups')
      .insert({ name: name.trim(), category, difficulty: difficulty || 'easy', parent_group_id: parentId })
      .select()
      .single();
    if (error) throw error;
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/admin/topic-groups/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const { name } = req.body;
  const updates = {};
  if (name !== undefined) {
    if (!name?.trim()) return res.status(400).json({ error: 'name required' });
    updates.name = name.trim();
  }
  // Optional re-parenting (move a group under a top-level group, or null to promote)
  if ('parent_group_id' in req.body) {
    const parentId  = req.body.parent_group_id || null;
    const parentErr = await validateParentGroup(parentId, req.params.id);
    if (parentErr) return res.status(400).json({ error: parentErr });
    if (parentId) {
      // The group being nested must not itself have sub-groups (would create 3 levels)
      const { data: kids } = await supabase
        .from('topic_groups').select('id').eq('parent_group_id', req.params.id).limit(1);
      if (kids && kids.length > 0) {
        return res.status(400).json({ error: 'This group has sub-folders — move or delete them before nesting it.' });
      }
    }
    updates.parent_group_id = parentId;
  }
  if (Object.keys(updates).length === 0) return res.status(400).json({ error: 'name or parent_group_id required' });
  try {
    const { data, error } = await supabase
      .from('topic_groups')
      .update(updates)
      .eq('id', req.params.id)
      .select()
      .single();
    if (error) throw error;
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/admin/topic-groups/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  try {
    // Promote any sub-groups back to top-level so they aren't orphaned (one-level model)
    await supabase.from('topic_groups').update({ parent_group_id: null }).eq('parent_group_id', req.params.id);
    // topics.group_id has ON DELETE SET NULL, so member topics become ungrouped
    const { error } = await supabase.from('topic_groups').delete().eq('id', req.params.id);
    if (error) throw error;
    res.json({ ok: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// ── Training Grounds videos ───────────────────────────────────────────────────

// Extract { video_type, embed_id } from a YouTube/Vimeo URL; null for anything else.
// YouTube: watch?v=ID, youtu.be/ID, /shorts/ID, /embed/ID — IDs are 11 chars of [A-Za-z0-9_-]
// Vimeo:   vimeo.com/ID or vimeo.com/video/ID — numeric IDs
function parseVideoUrl(url) {
  if (typeof url !== 'string') return null;
  const s = url.trim();
  let m = s.match(/(?:youtube\.com\/watch\?(?:.*&)?v=|youtube\.com\/shorts\/|youtube\.com\/embed\/|youtu\.be\/)([\w-]{11})/i);
  if (m) return { video_type: 'youtube', embed_id: m[1] };
  m = s.match(/vimeo\.com\/(?:video\/)?(\d{6,12})/i);
  if (m) return { video_type: 'vimeo', embed_id: m[1] };
  return null;
}

// Resolve a video's attachment: topic_id → denormalize category/difficulty from the
// topic so the public category-filtered query also returns topic-attached videos.
async function resolveVideoAttachment({ topic_id, category, difficulty }) {
  if (topic_id) {
    const { data: topic, error } = await supabase.from('topics').select('*').eq('id', topic_id).single();
    if (error || !topic) throw new Error('Invalid topic_id — topic not found');
    return { topic_id, category: topic.category, difficulty: topic.difficulty || 'easy' };
  }
  if (!category || !difficulty) throw new Error('topic_id or category+difficulty required');
  return { topic_id: null, category, difficulty };
}

// ── HY Flashcards ────────────────────────────────────────────────────────────
// Admin-authored high-yield flashcards. Deliberately NOT built on anking_cards
// or its spaced-repetition machinery — this is a much simpler content type
// (an admin types or pastes front/back pairs; a student browses them straight
// through), so it gets its own small table rather than borrowing AnKing's SRS
// state, cloze parsing, and scan-for-new-cards complexity for a feature that
// needs none of it.
//
// hy_flashcards: { id, subject, topic_id (nullable — NULL = general/subject-
// wide), front, back, sort_order, created_at }. topic_id points at
// hy_flashcard_topics, which now nests under hy_flashcard_chapters — a
// three-level authoring tree OWNED entirely by this feature (Subject →
// Chapter → Topic → cards), deliberately NOT the `topics` table Training
// Grounds/Solo use. General (topic_id NULL) sits alongside chapters as a
// subject-wide catch-all, not nested inside one — there is no "chapter with
// no topic" bucket. See schema.sql for all three tables + the counts RPC.

// Admin: chapters, one flat list per subject (no further nesting above this).
app.get('/admin/hy-flashcard-chapters', adminAuth, async (req, res) => {
  if (!supabase) return res.json({ chapters: [] });
  const { subject } = req.query;
  if (!subject) return res.status(400).json({ error: 'subject required', chapters: [] });
  try {
    const { data, error } = await supabase
      .from('hy_flashcard_chapters').select('*').eq('subject', subject)
      .order('sort_order', { ascending: true }).order('name', { ascending: true });
    if (error) throw error;
    res.json({ chapters: data || [] });
  } catch (err) {
    console.warn('[/admin/hy-flashcard-chapters] unavailable, returning chapters: [] —', err.message);
    res.json({ chapters: [] });
  }
});

app.post('/admin/hy-flashcard-chapters', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const { subject, name } = req.body || {};
  if (!subject) return res.status(400).json({ error: 'subject required' });
  if (!name?.trim()) return res.status(400).json({ error: 'name required' });
  try {
    const { data, error } = await supabase
      .from('hy_flashcard_chapters').insert({ subject, name: name.trim() }).select().single();
    if (error) throw error;
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/admin/hy-flashcard-chapters/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  if (!req.body?.name?.trim()) return res.status(400).json({ error: 'name required' });
  try {
    const { data, error } = await supabase
      .from('hy_flashcard_chapters').update({ name: req.body.name.trim() }).eq('id', req.params.id).select().single();
    if (error) throw error;
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Deleting a chapter cascades to its topics (ON DELETE CASCADE), which in turn
// drops those topics' cards back to General (ON DELETE SET NULL on
// hy_flashcards.topic_id) — the cards themselves are never deleted.
app.delete('/admin/hy-flashcard-chapters/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  try {
    const { error } = await supabase.from('hy_flashcard_chapters').delete().eq('id', req.params.id);
    if (error) throw error;
    res.json({ ok: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Admin: topics WITHIN one chapter. A topic no longer belongs to a subject
// directly — it belongs to a chapter, which belongs to a subject.
//
// Ordered most-recently-added FIRST (created_at descending) rather than
// alphabetically — an admin actively building out a chapter wants their last
// addition easy to find at the top, not buried wherever its name happens to
// sort. sort_order still exists on the row for a future manual-reorder
// feature, but nothing writes it today, so ordering by it would be a no-op.
app.get('/admin/hy-flashcard-topics', adminAuth, async (req, res) => {
  if (!supabase) return res.json({ topics: [] });
  const { chapter_id } = req.query;
  if (!chapter_id) return res.status(400).json({ error: 'chapter_id required', topics: [] });
  try {
    const { data, error } = await supabase
      .from('hy_flashcard_topics').select('*').eq('chapter_id', chapter_id)
      .order('created_at', { ascending: false });
    if (error) throw error;
    res.json({ topics: data || [] });
  } catch (err) {
    console.warn('[/admin/hy-flashcard-topics] unavailable, returning topics: [] —', err.message);
    res.json({ topics: [] });
  }
});

app.post('/admin/hy-flashcard-topics', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const { chapter_id, name } = req.body || {};
  if (!chapter_id) return res.status(400).json({ error: 'chapter_id required' });
  if (!name?.trim()) return res.status(400).json({ error: 'name required' });
  try {
    const { data, error } = await supabase
      .from('hy_flashcard_topics').insert({ chapter_id, name: name.trim() }).select().single();
    if (error) throw error;
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/admin/hy-flashcard-topics/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  if (!req.body?.name?.trim()) return res.status(400).json({ error: 'name required' });
  try {
    const { data, error } = await supabase
      .from('hy_flashcard_topics').update({ name: req.body.name.trim() }).eq('id', req.params.id).select().single();
    if (error) throw error;
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Deleting a topic does NOT delete its cards — the FK is ON DELETE SET NULL,
// so they fall back to General rather than vanishing.
app.delete('/admin/hy-flashcard-topics/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  try {
    const { error } = await supabase.from('hy_flashcard_topics').delete().eq('id', req.params.id);
    if (error) throw error;
    res.json({ ok: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Admin: browse ONE bucket at a time so editing is never ambiguous about which
// pool a card belongs to. Three buckets now:
//   topic_id=<uuid>              → that topic only
//   chapter_id=<uuid>, no topic  → cards sitting DIRECTLY in that chapter
//   neither                      → General (subject-wide catch-all)
// chapter_id is only ever meaningful when topic_id is NULL: a card in a topic
// already knows its chapter through the topic, and storing it twice would be
// two sources of truth that can disagree.
app.get('/admin/hy-flashcards', adminAuth, async (req, res) => {
  if (!supabase) return res.json({ cards: [] });
  const { subject, topic_id, chapter_id } = req.query;
  if (!subject) return res.status(400).json({ error: 'subject required', cards: [] });
  // A named chapter forces a real probe, so clicking the bucket is itself the
  // retry — no restart needed for the feature to appear once the SQL is run.
  const wantsChapterBucket = !topic_id && !!chapter_id;
  try {
    const build = (useChapter) => {
      const q = supabase.from('hy_flashcards').select('*').eq('subject', subject)
        .order('sort_order', { ascending: true }).order('created_at', { ascending: true });
      if (topic_id) return q.eq('topic_id', topic_id);
      const base = q.is('topic_id', null);
      if (!useChapter) return base; // pre-migration: General means "no topic", as before
      return chapter_id ? base.eq('chapter_id', chapter_id) : base.is('chapter_id', null);
    };
    const tried = shouldTryHyChapter(wantsChapterBucket);
    let { data, error } = await build(tried);
    if (error && isMissingColumn(error)) {
      noteHyChapterMissing();
      // The chapter bucket cannot exist yet — say so rather than falling
      // through to the unfiltered query, which would show General's cards
      // under a chapter heading.
      if (wantsChapterBucket) return res.json({ cards: [], needs_migration: true });
      ({ data, error } = await build(false));
    } else if (!error && tried) {
      noteHyChapterPresent();
    }
    if (error) throw error;
    // Only the chapter bucket is actually blocked pre-migration; General and
    // topics work either way, so don't nag about it on those.
    if (wantsChapterBucket && !hasHyChapterId) return res.json({ cards: [], needs_migration: true });
    res.json({ cards: data || [], needs_migration: !hasHyChapterId });
  } catch (err) {
    console.warn('[/admin/hy-flashcards] unavailable, returning cards: [] —', err.message);
    res.json({ cards: [] });
  }
});

app.post('/admin/hy-flashcards', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const { subject, topic_id, chapter_id, front, back, explanation, sort_order } = req.body || {};
  if (!subject) return res.status(400).json({ error: 'subject required' });
  if (!front?.trim() || !back?.trim()) return res.status(400).json({ error: 'front and back are both required' });
  try {
    const build = (useChapter) => {
      const row = {
        subject,
        topic_id: topic_id || null,
        front: front.trim(),
        back: back.trim(),
        // Optional — a blank/whitespace explanation is stored as no explanation
        // at all, not an empty string the player would see as a blank section.
        explanation: explanation?.trim() || null,
        sort_order: Number.isFinite(sort_order) ? sort_order : 0,
      };
      // Only carried when the card is NOT in a topic — see the GET above.
      if (useChapter) row.chapter_id = topic_id ? null : (chapter_id || null);
      return supabase.from('hy_flashcards').insert(row).select().single();
    };
    const wantsChapter = !topic_id && !!chapter_id;
    const tried = shouldTryHyChapter(wantsChapter);
    let { data, error } = await build(tried);
    if (error && isMissingColumn(error)) {
      noteHyChapterMissing();
      // Refuse rather than silently filing the card into General — the admin
      // asked for it to live in a chapter, and a card quietly landing in the
      // wrong bucket is worse than an error that says to run the migration.
      if (wantsChapter) {
        return res.status(409).json({ error: 'Cards cannot be stored directly in a chapter until the hy_flashcards.chapter_id migration in server/schema.sql has been run in Supabase.' });
      }
      ({ data, error } = await build(false));
    } else if (!error && tried) {
      noteHyChapterPresent();
    }
    if (error) throw error;
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/admin/hy-flashcards/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const updates = {};
  for (const k of ['front', 'back']) {
    if (k in req.body) {
      if (!req.body[k]?.trim()) return res.status(400).json({ error: `${k} cannot be empty` });
      updates[k] = req.body[k].trim();
    }
  }
  // Explanation may legitimately be cleared to blank — unlike front/back it
  // has no "cannot be empty" rule.
  if ('explanation' in req.body) updates.explanation = req.body.explanation?.trim() || null;
  // 'in' check so an explicit topic_id: null (move to General) is distinguishable from "not provided"
  if ('topic_id' in req.body) updates.topic_id = req.body.topic_id || null;
  // Moving a card INTO a chapter forces a probe, so a stale "column missing"
  // can't silently drop the chapter and leave the card in General.
  const movingToChapter = 'chapter_id' in req.body && !!req.body.chapter_id;
  if ('chapter_id' in req.body && shouldTryHyChapter(movingToChapter)) {
    updates.chapter_id = req.body.chapter_id || null;
  }
  if (Number.isFinite(req.body.sort_order)) updates.sort_order = req.body.sort_order;
  if (Object.keys(updates).length === 0) return res.status(400).json({ error: 'nothing to update' });
  try {
    let { data, error } = await supabase
      .from('hy_flashcards').update(updates).eq('id', req.params.id).select().single();
    if (error && isMissingColumn(error) && 'chapter_id' in updates) {
      noteHyChapterMissing();
      if (movingToChapter) {
        return res.status(409).json({ error: 'Cards cannot be stored directly in a chapter until the hy_flashcards.chapter_id migration in server/schema.sql has been run in Supabase.' });
      }
      delete updates.chapter_id;
      if (Object.keys(updates).length === 0) return res.json({ ok: true });
      ({ data, error } = await supabase
        .from('hy_flashcards').update(updates).eq('id', req.params.id).select().single());
    } else if (!error && 'chapter_id' in updates) {
      noteHyChapterPresent();
    }
    if (error) throw error;
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/admin/hy-flashcards/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  try {
    const { error } = await supabase.from('hy_flashcards').delete().eq('id', req.params.id);
    if (error) throw error;
    res.json({ ok: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/admin/hy-flashcards/bulk-delete', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const ids = Array.isArray(req.body?.ids) ? req.body.ids.filter(id => typeof id === 'string' && id) : [];
  if (ids.length === 0) return res.status(400).json({ error: 'No ids provided' });
  try {
    const { error } = await supabase.from('hy_flashcards').delete().in('id', ids);
    if (error) throw error;
    res.json({ ok: true, deleted: ids.length });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

/**
 * POST /admin/hy-flashcards/bulk-import
 *   { subject, topic_id, cards: [{front, back, explanation?}] }
 *
 * ONE insert for the whole paste, not N sequential POSTs — unlike Journey's
 * import (which validates each question against bossQuestionError and reports
 * per-row failures), a front/back pair has nothing to validate beyond
 * "both non-empty", so there is no partial-failure story worth a loop over.
 * Invalid rows are silently dropped and the response says how many were kept.
 * explanation is optional per row — the client parser omits it entirely when
 * a pasted line only had two fields.
 */
app.post('/admin/hy-flashcards/bulk-import', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const { subject, topic_id, chapter_id } = req.body || {};
  const cards = Array.isArray(req.body?.cards) ? req.body.cards : [];
  if (!subject) return res.status(400).json({ error: 'subject required' });
  const clean = cards
    .map(c => ({
      front: (c?.front ?? '').toString().trim(),
      back: (c?.back ?? '').toString().trim(),
      explanation: (c?.explanation ?? '').toString().trim() || null,
    }))
    .filter(c => c.front && c.back);
  if (clean.length === 0) return res.status(400).json({ error: 'No valid front/back pairs found in the pasted text.' });
  try {
    // sort_order continues from whatever is already in this bucket, so a
    // second paste into the same bucket appends rather than interleaving.
    const wantsChapter = !topic_id && !!chapter_id;
    if (wantsChapter && !shouldTryHyChapter(true)) {
      return res.status(409).json({ error: 'Cards cannot be stored directly in a chapter until the hy_flashcards.chapter_id migration in server/schema.sql has been run in Supabase.' });
    }
    const useChapter = wantsChapter ? true : shouldTryHyChapter();
    let existingQuery = supabase.from('hy_flashcards').select('*', { count: 'exact', head: true }).eq('subject', subject);
    if (topic_id) {
      existingQuery = existingQuery.eq('topic_id', topic_id);
    } else {
      existingQuery = existingQuery.is('topic_id', null);
      if (useChapter) {
        existingQuery = chapter_id ? existingQuery.eq('chapter_id', chapter_id) : existingQuery.is('chapter_id', null);
      }
    }
    const { count: existing } = await existingQuery;
    const base = existing || 0;
    const rows = clean.map((c, i) => {
      const row = {
        subject, topic_id: topic_id || null, front: c.front, back: c.back,
        explanation: c.explanation, sort_order: base + i,
      };
      if (useChapter) row.chapter_id = topic_id ? null : (chapter_id || null);
      return row;
    });
    let { data, error } = await supabase.from('hy_flashcards').insert(rows).select('id');
    if (error && isMissingColumn(error)) {
      noteHyChapterMissing();
      if (wantsChapter) {
        return res.status(409).json({ error: 'Cards cannot be stored directly in a chapter until the hy_flashcards.chapter_id migration in server/schema.sql has been run in Supabase.' });
      }
      for (const r of rows) delete r.chapter_id;
      ({ data, error } = await supabase.from('hy_flashcards').insert(rows).select('id'));
    } else if (!error && useChapter) {
      noteHyChapterPresent();
    }
    if (error) throw error;
    res.json({ ok: true, imported: data?.length || 0, skipped: cards.length - clean.length });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

/**
 * GET /api/hy-flashcards/menu
 *
 * Everything the subject/chapter/topic picker needs in one round trip: every
 * active subject, its General-bucket count, and every CHAPTER that has at
 * least one topic with at least one card (with those topics nested inside),
 * so an empty chapter never shows up as something to tap into. Built from
 * get_hy_flashcard_counts() (Postgres-side GROUP BY) rather than scanning
 * hy_flashcards rows in Node for the same reason the Journey counts are RPCs
 * — PostgREST caps a row-scan response at 1000, and counting by scanning
 * silently under-reports past that.
 */
app.get('/api/hy-flashcards/menu', async (req, res) => {
  if (!supabase) return res.json({ subjects: [] });
  try {
    const [subjRes, cntRes] = await Promise.all([
      supabase.from('subjects').select('id, name, icon').eq('active', true).order('name'),
      supabase.rpc('get_hy_flashcard_counts'),
    ]);
    if (subjRes.error) throw subjRes.error;
    const subjects = subjRes.data || [];

    // Missing table/RPC (pre-migration) degrades to "no cards anywhere yet" —
    // every subject still lists with a 0 total rather than the whole menu 500ing.
    let counts = [];
    if (cntRes.error) {
      console.warn('[hy-flashcards] get_hy_flashcard_counts unavailable —', cntRes.error.message);
    } else {
      counts = cntRes.data || [];
    }

    // Topics WITH content, plus which chapter each belongs to — one query for
    // every topic_id that actually has cards, across all subjects at once.
    const topicIds = [...new Set(counts.map(c => c.topic_id).filter(Boolean))];
    let topicRows = [];
    if (topicIds.length) {
      const { data } = await supabase.from('hy_flashcard_topics').select('id, name, chapter_id').in('id', topicIds);
      topicRows = data || [];
    }
    const topicById = Object.fromEntries(topicRows.map(t => [t.id, t]));

    // Chapter names for every chapter referenced by one of those topics, PLUS
    // every chapter that holds cards directly (topic_id NULL, chapter_id set) —
    // a chapter can now have content without owning a single topic, so the
    // topic join alone would miss it entirely. counts rows carry no chapter_id
    // before the migration, which simply yields none of the latter.
    const directChapterIds = counts.filter(c => !c.topic_id && c.chapter_id).map(c => c.chapter_id);
    const chapterIds = [...new Set([...topicRows.map(t => t.chapter_id), ...directChapterIds].filter(Boolean))];
    let chapterNames = {};
    if (chapterIds.length) {
      const { data: chapterRows } = await supabase.from('hy_flashcard_chapters').select('id, name, subject').in('id', chapterIds);
      chapterNames = Object.fromEntries((chapterRows || []).map(c => [c.id, c]));
    }

    // subject -> { general_count, chaptersById: { chapterId -> { name, topics[], direct_count } } }
    const bySubject = {};
    const chapterBucket = (bucket, chapter) =>
      (bucket.chaptersById[chapter.id] ||= { id: chapter.id, name: chapter.name, topics: [], direct_count: 0 });

    for (const c of counts) {
      const bucket = (bySubject[c.subject] ||= { general_count: 0, chaptersById: {} });
      if (!c.topic_id) {
        // No topic: either straight in a chapter, or the subject-wide General.
        if (c.chapter_id) {
          const chapter = chapterNames[c.chapter_id];
          if (!chapter) continue; // chapter deleted since — skip rather than crash
          chapterBucket(bucket, chapter).direct_count += c.card_count;
        } else {
          bucket.general_count = c.card_count;
        }
        continue;
      }
      const topic = topicById[c.topic_id];
      const chapter = topic && chapterNames[topic.chapter_id];
      if (!topic || !chapter) continue; // orphaned row (topic/chapter deleted since) — skip rather than crash
      chapterBucket(bucket, chapter).topics.push({ id: c.topic_id, name: topic.name, count: c.card_count });
    }

    res.json({
      subjects: subjects.map(s => {
        const b = bySubject[s.id] || { general_count: 0, chaptersById: {} };
        const chapters = Object.values(b.chaptersById)
          .map(ch => ({ ...ch, topics: ch.topics.sort((a, b2) => a.name.localeCompare(b2.name)) }))
          .sort((a, b2) => a.name.localeCompare(b2.name));
        const chapterCardTotal = chapters.reduce(
          (sum, ch) => sum + ch.direct_count + ch.topics.reduce((s2, t) => s2 + t.count, 0), 0);
        return {
          id: s.id, name: s.name, icon: s.icon || '📚',
          general_count: b.general_count,
          chapters,
          total_count: b.general_count + chapterCardTotal,
        };
      }),
    });
  } catch (err) {
    console.error('[/api/hy-flashcards/menu] failed —', err.message);
    res.json({ subjects: [] });
  }
});

/**
 * GET /api/hy-flashcards?subject=X[&topic_id=Y]
 *
 * Student-facing, and deliberately asymmetric with the admin GET above:
 * subject ALONE means "every card in this subject" (any topic, including
 * General) — the broad "study the whole subject" option — while topic_id
 * narrows to just that topic. Admin browsing needs the opposite default
 * (explicit General bucket) because it is editing one specific pool; a
 * student choosing "study Biochemistry" expects everything, the way Training
 * Grounds' "study whole folder" already works.
 */
app.get('/api/hy-flashcards', async (req, res) => {
  if (!supabase) return res.json({ cards: [] });
  const { subject, topic_id, chapter_id } = req.query;
  if (!subject) return res.status(400).json({ error: 'subject required', cards: [] });
  if (!topic_id && chapter_id && !shouldTryHyChapter(true)) return res.json({ cards: [] });
  try {
    // Narrowing, in precedence order: a topic, else a chapter's OWN cards, else
    // (neither given) every card in the subject — the broad "study it all".
    const narrow = (q) => {
      if (topic_id) return q.eq('topic_id', topic_id);
      if (chapter_id) return q.is('topic_id', null).eq('chapter_id', chapter_id);
      return q;
    };
    const cols = hasHyExplanation ? 'id, front, back, explanation, topic_id' : 'id, front, back, topic_id';
    const query = narrow(supabase.from('hy_flashcards').select(cols).eq('subject', subject));
    let { data, error } = await query.order('sort_order', { ascending: true }).order('created_at', { ascending: true });
    if (error && isMissingColumn(error)) {
      // Either column could be the missing one; chapter narrowing is dropped
      // along with it, which is right — that bucket cannot exist yet either.
      hasHyExplanation = false;
      if (chapter_id) noteHyChapterMissing();
      let fallback = supabase.from('hy_flashcards').select('id, front, back, topic_id').eq('subject', subject);
      if (topic_id) fallback = fallback.eq('topic_id', topic_id);
      ({ data, error } = await fallback.order('sort_order', { ascending: true }).order('created_at', { ascending: true }));
    }
    if (error) throw error;
    res.json({ cards: data || [] });
  } catch (err) {
    console.warn('[/api/hy-flashcards] unavailable, returning cards: [] —', err.message);
    res.json({ cards: [] });
  }
});

// Self-assessment after flipping a card — "why did that go the way it did",
// not a right/wrong grade (the student judges their own recall, there is no
// scoring). One row per (user, card): rating always reflects the MOST RECENT
// judgement, there is no history — restudying a topic and re-rating a card
// simply moves it between piles.
const HY_RATINGS = ['knowledge_gap', 'careless_miss', 'lucky_guess', 'somewhat_know', 'fully_understood'];

app.post('/api/hy-flashcards/:cardId/rate', requireAuth, async (req, res) => {
  const rating = (req.body?.rating ?? '').toString();
  if (!HY_RATINGS.includes(rating)) {
    return res.status(400).json({ error: `rating must be one of: ${HY_RATINGS.join(', ')}` });
  }
  if (!supabase) return res.json({ ok: false });
  try {
    const { error } = await supabase.from('hy_flashcard_ratings').upsert({
      user_id: req.userId,
      card_id: req.params.cardId,
      rating,
      updated_at: new Date().toISOString(),
    }, { onConflict: 'user_id,card_id' });
    if (error) throw error;
    res.json({ ok: true });
  } catch (err) {
    console.warn('[hy-flashcards rate] failed —', err.message);
    res.json({ ok: false });
  }
});

/**
 * GET /api/hy-flashcards/ratings?subject=X[&topic_id=Y]
 *
 * This user's ratings for the SAME card set /api/hy-flashcards would return
 * for the same query — same subject/topic_id semantics (subject alone = every
 * card in the subject). Lets the "which pile do you want to study" screen
 * compute counts from cards it already has in hand, no second per-pile fetch.
 * requireAuth (unlike the public cards/menu endpoints) because a rating is
 * inherently per-user.
 */
app.get('/api/hy-flashcards/ratings', requireAuth, async (req, res) => {
  const { subject, topic_id, chapter_id } = req.query;
  if (!subject) return res.status(400).json({ error: 'subject required', ratings: {} });
  if (!supabase) return res.json({ ratings: {} });
  if (!topic_id && chapter_id && !shouldTryHyChapter(true)) return res.json({ ratings: {} });
  try {
    // Must narrow exactly the way the cards endpoint above does, or the pile
    // counts are computed against a different set than the deck being studied.
    let cardQuery = supabase.from('hy_flashcards').select('id').eq('subject', subject);
    if (topic_id) cardQuery = cardQuery.eq('topic_id', topic_id);
    else if (chapter_id) cardQuery = cardQuery.is('topic_id', null).eq('chapter_id', chapter_id);
    const { data: cardRows, error: cardErr } = await cardQuery;
    if (cardErr) throw cardErr;
    const cardIds = (cardRows || []).map(c => c.id);
    if (cardIds.length === 0) return res.json({ ratings: {} });

    const { data, error } = await supabase
      .from('hy_flashcard_ratings')
      .select('card_id, rating, updated_at')
      .eq('user_id', req.userId)
      .in('card_id', cardIds);
    if (error) throw error;
    res.json({ ratings: Object.fromEntries((data || []).map(r => [r.card_id, r.rating])),
      ratedAt: Object.fromEntries((data || []).map(r => [r.card_id, r.updated_at])) });
  } catch (err) {
    console.warn('[hy-flashcards ratings] unavailable —', err.message);
    res.json({ ratings: {} });
  }
});

/**
 * POST /api/hy-flashcards/session-complete  { subject, topic_id?, cards_reviewed, duration_seconds, date }
 *
 * Mirrors /api/anking/session-complete exactly: one activity_sessions row for
 * the activity feed, plus a credit to the SAME study_time_daily table Solo/
 * Training Grounds/Journey/Medworld/AnKing all feed — flashcard study is study
 * time too, and a student who only ever does HY Flashcards should not show a
 * hollow "Study Time" stat.
 */
app.post('/api/hy-flashcards/session-complete', requireAuth, async (req, res) => {
  const cardsReviewed = Number(req.body?.cards_reviewed);
  const seconds       = Number(req.body?.duration_seconds);
  const subject       = (req.body?.subject ?? '').toString().trim();
  const topicId       = req.body?.topic_id || null;
  if (!subject) return res.status(400).json({ error: 'subject required' });
  if (!Number.isFinite(cardsReviewed) || cardsReviewed <= 0) {
    return res.status(400).json({ error: 'cards_reviewed must be a positive number.' });
  }
  if (!Number.isFinite(seconds) || seconds < 0) {
    return res.status(400).json({ error: 'duration_seconds must be a non-negative number.' });
  }
  if (!supabase) return res.json({ ok: false });

  // Same ceiling philosophy as AnKing's own endpoint: a per-card cap generous
  // enough for genuine reading, tight enough that a forged payload can't
  // credit hours from a handful of cards.
  const duration = Math.min(Math.round(seconds), Math.round(cardsReviewed) * 60);
  const endedAt   = new Date();
  const startedAt = new Date(endedAt.getTime() - duration * 1000);

  try {
    const { error } = await supabase.from('activity_sessions').insert({
      user_id:              req.userId,
      game_mode:            'hy_flashcards',
      subject,
      journey_chapter_name: null,
      journey_level_name:   null,
      outcome_type:         null,   // browsing, not scored
      score_pct:            null,
      is_win:               null,
      duration_seconds:     duration,
      started_at:           startedAt.toISOString(),
      ended_at:             endedAt.toISOString(),
    });
    if (error) {
      console.error('[activity_sessions] hy_flashcards insert failed —', error.message);
      return res.json({ ok: false });
    }
    if (duration > 0) {
      const studyDate = resolveLocalDate(req.body?.date);
      const { error: stErr } = await supabase.rpc('add_study_time', {
        p_user_id: req.userId,
        p_date:    studyDate,
        p_seconds: duration,
      });
      if (stErr) console.warn('[hy-flashcards] add_study_time failed —', stErr.message);
    }
    res.json({ ok: true });
  } catch (err) {
    console.error('[activity_sessions] hy_flashcards insert threw —', err.message);
    res.json({ ok: false });
  }
});

// ── Anki decks (server/anki): admin .apkg imports, rating-driven review ─────
require('./anki/routes')(app, {
  getSupabase: () => supabase, adminAuth, requireAuth, optionalAuth, isMissingTable, isMissingColumn,
});

/**
 * POST /api/fa-study-session  { mode, subject?, items, correct?, duration_seconds, date }
 *
 * The self-paced study modes with no session endpoint of their own — FA
 * Images and FA HY Qs — report one run here (client/src/studySession.js):
 * an activity_sessions row for Daily Activity and a study_time_daily credit,
 * the same pair HY Flashcards and AnKing write. Seconds are ACTIVE time
 * measured on the client, capped per question so a forged or buggy payload
 * cannot credit hours.
 */
const FA_STUDY_MODES = {
  fa_images: { perItem: 90 },     // 20 s clock + reading the explanation and figure
  fa_hy_qs:  { perItem: 150 },    // a vignette and its explanation
  fa_algorithms: { perItem: 210 }, // FA Clinical Algorithms: a Step 2 CK vignette and a sectioned explanation
  fa_journey: { perItem: 180 },   // one journey layer: a question or an Algorithm Lab, and its reasoning
  inner_circle: { perItem: 150 }, // an Inner Circle Step 2 CK vignette and its explanation
  inner_circle_ca: { perItem: 210 }, // Inner Circle Clinical Application: a longer vignette and a 5-part explanation
  divine_intervention: { perItem: 120 }, // Divine Intervention (Step 2 CK): a short recall question and its handbook card
  inner_circle_ch: { perItem: 300 }, // Inner Circle Challenge: an NBME-length vignette and a 7-part explanation
  fa_trivia: { perItem: 45 },     // a 15 s trivia question and its fun fact
  hy_arrows: { perItem: 120 },    // an arrow table and its explanation
  amboss_200_concepts_practice: { perItem: 180 }, // a long vignette and its HY explanation
  amboss_200_concise: { perItem: 120 },          // 200 Concepts Concise: a short stem and the same HY explanation
  amboss_hy_ethics: { perItem: 90 },             // an ethics dilemma and its rule card
  amboss_qbank: { perItem: 240 },                // a vignette, the hint and every choice's explanation
  kaplan_hy_ethics: { perItem: 90 },             // a Kaplan ethics case file and its verdict
  tower: { perItem: 90 },                        // a timed floor question and its explanation
  hy_diseases: { perItem: 120 },                 // HY Diseases Qbank: 40 s to answer + 30 s explanation + clue pop-ups
  hy_pathology: { perItem: 120 },                // HY Pathology Qbank: same machine as HY Diseases
  hy_pharmacology: { perItem: 120 },             // HY Pharmacology Qbank: same machine as HY Diseases
  hy_bigotry: { perItem: 90 },                   // HY Bigotry Qbank: a short who-walks-in case and its explanation
  hy_risk: { perItem: 60 },                      // Risk Factors Qbank: a one-line question and its explanation
  hy_anatomy: { perItem: 60 },                   // HY Anatomy Qbank: a one-line question and its explanation
  hy_screening: { perItem: 60 },                 // HY Screening Qbank: a one-line question and its explanation
  hy_prognosis: { perItem: 60 },                 // HY Prognosis Qbank: a one-line question and its explanation
  hy_next_step: { perItem: 75 },                 // Best Next Step: a short vignette, sometimes a figure, and its explanation
  past_usmle: { perItem: 120 },                  // Past USMLE: a recalled exam question, its explanation and a rating
  uw_concise: { perItem: 90 },                   // MW Concise: 30 s to answer + 30 s to read + pop-ups
  mw_rapid: { perItem: 30 },                     // Medworld Rapid: a one-line stem, four short choices, a takeaway
  medrx_rapid: { perItem: 30 },                  // MedRx Rapid: the same one-line format
  hy_diseases_rapid: { perItem: 30 },            // HY Fun Rapid banks: the same one-line format
  hy_pathology_rapid: { perItem: 30 },
  hy_pharmacology_rapid: { perItem: 30 },
  hy_words: { perItem: 20 },                     // HY Words: one buzzword per card
  anki: { perItem: 60 },                         // an Anki card: read, flip, rate
  nbme: { perItem: 240 },                        // NBME Forms: a full vignette (90 s exam pace) and, in Learn, its explanation
  cms_forms: { perItem: 240 },                   // CMS Forms: the same full-vignette format
  cms_concise: { perItem: 150 },                 // CMS Concise: a short case and its HY explanation
  // Minigames (client/src/StudyTracked.jsx wraps their routes): time only.
  // They mix learning screens with play, so there is no question count to
  // cap by; `items` is the session's active minutes, rounded up, and the
  // credit is capped at a minute each.
  ...Object.fromEntries([
    'ecg_reader', 'abg_reader', 'muscle_mapper', 'biostats_lab', 'spot_the_diagnosis',
    'genetics_roulette', 'drug_match', 'lab_range', 'murmurs', 'pv_loops', 'minigame_haven',
    'clot_cascade', 'vitamin_vault', 'pathway_navigator', 'onco_atlas', 'classic_patient',
    'past_step1',
  ].map(m => [m, { perItem: 60, timeOnly: true }])),
};
app.post('/api/fa-study-session', requireAuth, async (req, res) => {
  const mode = String(req.body?.mode || '');
  const cfg = FA_STUDY_MODES[mode];
  if (!cfg) return res.status(400).json({ error: 'Unknown study mode.' });
  const items   = Math.round(Number(req.body?.items));
  const correct = Math.round(Number(req.body?.correct));
  const seconds = Number(req.body?.duration_seconds);
  if (!Number.isFinite(items) || items <= 0 || items > 500) return res.status(400).json({ error: 'items must be 1–500.' });
  if (!Number.isFinite(seconds) || seconds < 0) return res.status(400).json({ error: 'duration_seconds must be a non-negative number.' });
  if (!supabase) return res.json({ ok: false });
  const duration = Math.min(Math.round(seconds), items * cfg.perItem);
  const subject = typeof req.body?.subject === 'string' ? req.body.subject.trim().slice(0, 40) || null : null;
  const scorePct = !cfg.timeOnly && Number.isFinite(correct) && correct >= 0 && correct <= items ? Math.round((correct / items) * 100) : null;
  await logStudySession({
    userId: req.userId, gameMode: mode, subject,
    seconds: duration, questions: cfg.timeOnly ? null : items,
    outcomeType: scorePct === null ? null : 'score_pct', scorePct,
    studyDate: resolveLocalDate(req.body?.date),
  });
  res.json({ ok: true });
});

app.get('/admin/videos', adminAuth, async (req, res) => {
  if (!supabase) return res.json({ videos: [] });
  const { category, difficulty, topic_id } = req.query;
  try {
    let query = supabase.from('videos').select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true });
    if (category)   query = query.eq('category', category);
    if (difficulty) query = query.eq('difficulty', difficulty);
    if (topic_id)   query = query.eq('topic_id', topic_id);
    const { data, error } = await query;
    if (error) throw error;
    res.json({ videos: data || [] });
  } catch (err) {
    // Table may not exist yet (manual migration) — degrade to empty list
    console.warn('[/admin/videos] unavailable, returning videos: [] —', err.message);
    res.json({ videos: [] });
  }
});

app.post('/admin/videos', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const { title, url, topic_id, category, difficulty, sort_order } = req.body;
  if (!title?.trim() || !url?.trim()) return res.status(400).json({ error: 'title and url required' });
  const parsed = parseVideoUrl(url);
  if (!parsed) return res.status(400).json({ error: 'Only YouTube and Vimeo links are supported' });
  try {
    const attachment = await resolveVideoAttachment({ topic_id, category, difficulty });
    const { data, error } = await supabase
      .from('videos')
      .insert({
        title: title.trim(),
        url: url.trim(),
        video_type: parsed.video_type,
        embed_id: parsed.embed_id,
        sort_order: Number.isFinite(sort_order) ? sort_order : 0,
        ...attachment,
      })
      .select()
      .single();
    if (error) throw error;
    res.json(data);
  } catch (err) {
    const code = /required|not found/.test(err.message) ? 400 : 500;
    res.status(code).json({ error: err.message });
  }
});

app.put('/admin/videos/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const { title, url, sort_order } = req.body;
  const updates = {};
  try {
    if (title !== undefined) {
      if (!title?.trim()) return res.status(400).json({ error: 'title required' });
      updates.title = title.trim();
    }
    if (url !== undefined) {
      const parsed = parseVideoUrl(url);
      if (!parsed) return res.status(400).json({ error: 'Only YouTube and Vimeo links are supported' });
      updates.url        = url.trim();
      updates.video_type = parsed.video_type;
      updates.embed_id   = parsed.embed_id;
    }
    if (Number.isFinite(sort_order)) updates.sort_order = sort_order;
    // 'in' check so re-attachment is explicit; topic_id null requires category+difficulty
    if ('topic_id' in req.body || 'category' in req.body || 'difficulty' in req.body) {
      Object.assign(updates, await resolveVideoAttachment({
        topic_id:   req.body.topic_id,
        category:   req.body.category,
        difficulty: req.body.difficulty,
      }));
    }
    if (Object.keys(updates).length === 0) return res.status(400).json({ error: 'nothing to update' });
    const { data, error } = await supabase
      .from('videos')
      .update(updates)
      .eq('id', req.params.id)
      .select()
      .single();
    if (error) throw error;
    res.json(data);
  } catch (err) {
    const code = /required|not found/.test(err.message) ? 400 : 500;
    res.status(code).json({ error: err.message });
  }
});

app.delete('/admin/videos/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  try {
    const { error } = await supabase.from('videos').delete().eq('id', req.params.id);
    if (error) throw error;
    res.json({ ok: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// ── Shorts feed (new dashboard, stage 2a) ─────────────────────────────────────

// Authoritative copy of the client's parseShortUrl (client/src/utils/
// shortEmbeds.js) — keep the regexes in sync. Returns { platform, video_id }
// or { error } with an admin-facing message.
function parseShortUrl(url) {
  if (typeof url !== 'string' || !url.trim()) return { error: 'url required' };
  const s = url.trim();
  // TikTok share/short links redirect and carry no video id — reject with guidance
  if (/(?:vm\.tiktok\.com|tiktok\.com\/t)\//i.test(s)) {
    return { error: 'That is a TikTok share link — paste the full URL from the address bar (tiktok.com/@user/video/…).' };
  }
  let m = s.match(/(?:youtube\.com\/watch\?(?:.*&)?v=|youtube\.com\/shorts\/|youtube\.com\/embed\/|youtu\.be\/)([\w-]{11})/i);
  if (m) return { platform: 'youtube', video_id: m[1] };
  m = s.match(/tiktok\.com\/@[\w.-]+\/video\/(\d+)/i);
  if (m) return { platform: 'tiktok', video_id: m[1] };
  m = s.match(/instagram\.com\/(?:reel|reels|p)\/([\w-]+)/i);
  if (m) return { platform: 'instagram', video_id: m[1] };
  return { error: 'Unrecognized link — paste a YouTube Shorts, TikTok video, or Instagram Reel URL.' };
}

// Best-effort thumbnail at add-time. YouTube is derivable; TikTok's public
// oEmbed provides one (no auth); Instagram has no free source → null.
// Never throws — a thumbnail failure must not block adding a short.
async function resolveShortThumbnail(platform, videoId, url) {
  if (platform === 'youtube') return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
  if (platform === 'tiktok' && typeof fetch === 'function') {
    try {
      const r = await fetch(`https://www.tiktok.com/oembed?url=${encodeURIComponent(url)}`, {
        signal: AbortSignal.timeout ? AbortSignal.timeout(5000) : undefined,
      });
      if (r.ok) {
        const d = await r.json();
        if (typeof d.thumbnail_url === 'string' && d.thumbnail_url) return d.thumbnail_url;
      }
    } catch { /* best-effort only */ }
  }
  return null;
}

// Public: the shared shorts feed — active rows, ordered. Degrades to an empty
// list if the table doesn't exist yet (manual migration), like /api/videos.
app.get('/api/shorts', async (req, res) => {
  if (!supabase) return res.json({ shorts: [] });
  try {
    const category = (req.query.category || '').toString().trim();
    let q = supabase.from('shorts').select('*').eq('active', true);
    if (category && category !== 'all') q = q.eq('category', category);
    const { data, error } = await q
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true });
    if (error) throw error;
    res.json({ shorts: data || [] });
  } catch (err) {
    console.warn('[/api/shorts] unavailable, returning shorts: [] —', err.message);
    res.json({ shorts: [] });
  }
});

app.get('/admin/shorts', adminAuth, async (req, res) => {
  if (!supabase) return res.json({ shorts: [] });
  try {
    const { data, error } = await supabase.from('shorts').select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true });
    if (error) throw error;
    res.json({ shorts: data || [] });
  } catch (err) {
    console.warn('[/admin/shorts] unavailable, returning shorts: [] —', err.message);
    res.json({ shorts: [] });
  }
});

app.post('/admin/shorts', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const { url, title, caption, sort_order, category } = req.body;
  const parsed = parseShortUrl(url);
  if (parsed.error) return res.status(400).json({ error: parsed.error });
  try {
    const thumbnail_url = await resolveShortThumbnail(parsed.platform, parsed.video_id, url.trim());
    const { data, error } = await supabase
      .from('shorts')
      .insert({
        platform:  parsed.platform,
        video_url: url.trim(),
        video_id:  parsed.video_id,
        title:     title?.trim() || null,
        caption:   caption?.trim() || null,
        thumbnail_url,
        category:  (category || '').toString().trim() || null,
        sort_order: Number.isFinite(sort_order) ? sort_order : 0,
        active: true,
      })
      .select()
      .single();
    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/admin/shorts/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const { url, title, caption, sort_order, active, category } = req.body;
  const updates = {};
  try {
    if (url !== undefined) {
      const parsed = parseShortUrl(url);
      if (parsed.error) return res.status(400).json({ error: parsed.error });
      updates.video_url     = url.trim();
      updates.platform      = parsed.platform;
      updates.video_id      = parsed.video_id;
      updates.thumbnail_url = await resolveShortThumbnail(parsed.platform, parsed.video_id, url.trim());
    }
    if (title !== undefined)   updates.title   = title?.trim() || null;
    if (caption !== undefined) updates.caption = caption?.trim() || null;
    if (Number.isFinite(sort_order)) updates.sort_order = sort_order;
    if (active !== undefined)  updates.active  = Boolean(active);
    if (category !== undefined) updates.category = (category || '').toString().trim() || null;
    if (Object.keys(updates).length === 0) return res.status(400).json({ error: 'nothing to update' });
    const { data, error } = await supabase
      .from('shorts')
      .update(updates)
      .eq('id', req.params.id)
      .select()
      .single();
    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/admin/shorts/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  try {
    const { error } = await supabase.from('shorts').delete().eq('id', req.params.id);
    if (error) throw error;
    res.json({ ok: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// ── Reels: categories, creator sources, YouTube auto-sync ───────────────────
// Categories ("AI News", "Medical Memes", …) are rows so the tabs can be edited
// from the admin panel rather than shipped in the bundle. A short's category is
// the category SLUG, not a foreign key: renaming a category must never orphan
// the videos already filed under it, and a deleted category leaves its shorts
// intact under "All".
//
// Sources are the creator accounts a category pulls from. Only YouTube can be
// synced automatically: TikTok and Instagram have no API for reading an account
// you do not own, so their sources are a place to keep the handle while the
// videos themselves are added by pasting links.
//
// Needs reel_categories + reel_sources and two columns on shorts — the block at
// the end of schema.sql, run by hand. Until then every read degrades to empty
// with unavailable:true rather than failing the Reels page.
const CATEGORY_SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const REEL_PLATFORMS = ['youtube', 'tiktok', 'instagram', 'feed'];

const slugify = (v) => String(v || '')
  .toLowerCase().trim()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '')
  .slice(0, 40);

app.get('/api/reel-categories', async (req, res) => {
  if (!supabase) return res.json({ categories: [] });
  try {
    const { data, error } = await supabase
      .from('reel_categories').select('*')
      .eq('active', true)
      .order('sort_order', { ascending: true })
      .order('name', { ascending: true });
    if (error) {
      if (isMissingTable(error, 'reel_categories')) return res.json({ categories: [], unavailable: true });
      throw error;
    }
    res.json({ categories: data || [] });
  } catch (err) {
    console.warn('[/api/reel-categories] unavailable —', err.message);
    res.json({ categories: [] });
  }
});

app.get('/admin/reel-categories', adminAuth, async (req, res) => {
  if (!supabase) return res.json({ categories: [] });
  try {
    const { data, error } = await supabase
      .from('reel_categories').select('*')
      .order('sort_order', { ascending: true })
      .order('name', { ascending: true });
    if (error) {
      if (isMissingTable(error, 'reel_categories')) return res.json({ categories: [], unavailable: true });
      throw error;
    }
    res.json({ categories: data || [] });
  } catch (err) {
    res.json({ categories: [], error: err.message });
  }
});

app.post('/admin/reel-categories', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const name = (req.body?.name || '').toString().trim();
  const slug = slugify(req.body?.slug || name);
  if (!name) return res.status(400).json({ error: 'name required' });
  if (!CATEGORY_SLUG_RE.test(slug)) return res.status(400).json({ error: 'name must contain letters or numbers' });
  try {
    const { data, error } = await supabase
      .from('reel_categories')
      .insert({
        slug,
        name,
        icon: (req.body?.icon || '').toString().trim().slice(0, 8) || null,
        sort_order: Number.isFinite(req.body?.sort_order) ? req.body.sort_order : 0,
        active: true,
      })
      .select().single();
    if (error) {
      if (isMissingTable(error, 'reel_categories')) {
        return res.status(503).json({ error: 'reel_categories table is missing — run the block at the end of server/schema.sql', reason: 'missing_table' });
      }
      if (error.code === '23505') return res.status(400).json({ error: 'A category with that name already exists.' });
      throw error;
    }
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/admin/reel-categories/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const updates = {};
  if (req.body?.name !== undefined) {
    const name = (req.body.name || '').toString().trim();
    if (!name) return res.status(400).json({ error: 'name required' });
    updates.name = name;
  }
  if (req.body?.icon !== undefined) updates.icon = (req.body.icon || '').toString().trim().slice(0, 8) || null;
  if (Number.isFinite(req.body?.sort_order)) updates.sort_order = req.body.sort_order;
  if (req.body?.active !== undefined) updates.active = Boolean(req.body.active);
  if (Object.keys(updates).length === 0) return res.status(400).json({ error: 'nothing to update' });
  try {
    // The slug is deliberately NOT renamed with the name: it is what every
    // short already filed under this category points at.
    const { data, error } = await supabase
      .from('reel_categories').update(updates).eq('id', req.params.id).select().single();
    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/admin/reel-categories/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  try {
    const { error } = await supabase.from('reel_categories').delete().eq('id', req.params.id);
    if (error) throw error;
    // The shorts keep their category slug and simply stop being filtered by a
    // tab; nothing is deleted with the category.
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── YouTube channel sync ────────────────────────────────────────────────────
// Needs YOUTUBE_API_KEY (a Data API v3 key). Without it the sources still list,
// and a sync says exactly what is missing instead of failing obscurely.
const YT_API = 'https://www.googleapis.com/youtube/v3';
const ytKey = () => process.env.YOUTUBE_API_KEY || '';

async function ytGet(path, params) {
  const qs = new URLSearchParams({ ...params, key: ytKey() });
  const r = await fetch(`${YT_API}/${path}?${qs}`, {
    signal: AbortSignal.timeout ? AbortSignal.timeout(10000) : undefined,
  });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) {
    const reason = data?.error?.message || `YouTube API ${r.status}`;
    throw new Error(reason);
  }
  return data;
}

// Accepts anything an admin is likely to paste: a channel URL, an @handle, a
// bare channel id, or a /user/ or /c/ vanity URL.
async function resolveYouTubeChannel(input) {
  const raw = String(input || '').trim();
  if (!raw) throw new Error('Channel URL or @handle required');
  const byId = raw.match(/(?:youtube\.com\/channel\/)?(UC[\w-]{20,})/i);
  if (byId) {
    const d = await ytGet('channels', { part: 'snippet,contentDetails', id: byId[1] });
    const c = d.items?.[0];
    if (!c) throw new Error('No channel with that id');
    return { channel_id: c.id, display_name: c.snippet?.title || raw, uploads: c.contentDetails?.relatedPlaylists?.uploads || null };
  }
  const handle = raw.match(/@([\w.-]+)/);
  if (handle) {
    const d = await ytGet('channels', { part: 'snippet,contentDetails', forHandle: `@${handle[1]}` });
    const c = d.items?.[0];
    if (c) return { channel_id: c.id, display_name: c.snippet?.title || raw, uploads: c.contentDetails?.relatedPlaylists?.uploads || null };
  }
  const vanity = raw.match(/youtube\.com\/(?:c\/|user\/)?([\w.-]+)\/?$/i);
  const term = handle?.[1] || vanity?.[1];
  if (!term) throw new Error('Could not read a channel from that link');
  // Last resort: search. Costs 100 quota units, so only when nothing else matched.
  const d = await ytGet('search', { part: 'snippet', type: 'channel', q: term, maxResults: 1 });
  const found = d.items?.[0];
  if (!found) throw new Error('No YouTube channel found for that link');
  const id = found.snippet?.channelId || found.id?.channelId;
  const full = await ytGet('channels', { part: 'snippet,contentDetails', id });
  const c = full.items?.[0];
  if (!c) throw new Error('No YouTube channel found for that link');
  return { channel_id: c.id, display_name: c.snippet?.title || term, uploads: c.contentDetails?.relatedPlaylists?.uploads || null };
}

// ISO8601 duration → seconds. Only ever sees YouTube's PT#M#S shapes.
function isoDurationSeconds(v) {
  const m = String(v || '').match(/^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/);
  if (!m) return null;
  return (+(m[1] || 0)) * 3600 + (+(m[2] || 0)) * 60 + (+(m[3] || 0));
}

const SHORT_MAX_SECONDS = 185; // Shorts are <= 3 min; a little slack for rounding

// Pull a channel's recent uploads and add the ones that are Shorts and are not
// in the feed yet. Returns { added, checked } or throws with a usable message.
// How much of a channel a sync takes: 'recent' keeps the feed topped up with
// new uploads (one page, cheap, every few hours), 'all' walks the channel's
// whole upload history once so an account joins with its full back catalogue.
// Capped so one enormous channel cannot burn the day's API quota in a run.
const YT_PAGE = 50;
const YT_MAX_PAGES_ALL = 20;   // <= 1000 uploads examined

async function syncYouTubeSource(source) {
  if (!ytKey()) throw new Error('YOUTUBE_API_KEY is not set on the server — add it in Railway to sync YouTube channels.');
  let uploads = source.uploads_playlist_id;
  if (!uploads) {
    const resolved = await resolveYouTubeChannel(source.channel_id || source.handle);
    uploads = resolved.uploads;
    if (uploads) await supabase.from('reel_sources').update({ uploads_playlist_id: uploads }).eq('id', source.id);
  }
  if (!uploads) throw new Error('That channel has no public uploads playlist');

  const everything = source.scope === 'all';
  const maxPages = everything ? YT_MAX_PAGES_ALL : 1;

  let pageToken;
  let checked = 0;
  let added = 0;
  for (let page = 0; page < maxPages; page++) {
    const list = await ytGet('playlistItems', {
      part: 'snippet,contentDetails',
      playlistId: uploads,
      maxResults: everything ? YT_PAGE : 25,
      ...(pageToken ? { pageToken } : {}),
    });
    const items = list.items || [];
    if (items.length === 0) break;
    checked += items.length;

    const ids = items.map(i => i.contentDetails?.videoId).filter(Boolean);
    // One extra call per page for durations: the API has no "is this a Short"
    // flag, and length is the only signal that doesn't need scraping.
    const details = await ytGet('videos', { part: 'contentDetails', id: ids.join(',') });
    const seconds = new Map((details.items || []).map(v => [v.id, isoDurationSeconds(v.contentDetails?.duration)]));

    // Already in the feed — by video_id, so a video added by hand is not doubled.
    const { data: existing } = await supabase.from('shorts').select('video_id').in('video_id', ids);
    const have = new Set((existing || []).map(r => r.video_id));

    const rows = [];
    for (const item of items) {
      const vid = item.contentDetails?.videoId;
      if (!vid || have.has(vid)) continue;
      const secs = seconds.get(vid);
      if (secs == null || secs > SHORT_MAX_SECONDS) continue; // full-length upload, not a Short
      const sn = item.snippet || {};
      rows.push({
        platform: 'youtube',
        video_url: `https://www.youtube.com/shorts/${vid}`,
        video_id: vid,
        title: (sn.title || '').slice(0, 300) || null,
        caption: source.display_name ? `@${source.display_name}` : null,
        thumbnail_url: sn.thumbnails?.high?.url || `https://img.youtube.com/vi/${vid}/hqdefault.jpg`,
        category: source.category || null,
        source_id: source.id,
        published_at: sn.publishedAt || null,
        sort_order: 0,
        active: true,
      });
    }
    if (rows.length) {
      const { error } = await supabase.from('shorts').insert(rows);
      if (error) throw error;
      added += rows.length;
    }

    pageToken = list.nextPageToken;
    if (!pageToken) break;
  }
  return { added, checked };
}

// ── Feed sources (RSS / JSON) ───────────────────────────────────────────────
// The way an Instagram or TikTok account can still feed the site automatically.
// Neither platform lets a website read an account it does not own, but feed
// services (RSS.app, Behold, Apify and friends) publish an account's posts as
// RSS or JSON, and polling one of those is ordinary, allowed web fetching.
//
// Deliberately format-agnostic: whatever the feed is, the only thing taken from
// it is the post LINKS, which then go through the same parseShortUrl the admin
// paste box uses. A link that isn't a YouTube/TikTok/Instagram post is ignored,
// so a general-purpose feed can be pointed at this without curating it first.
const FEED_MAX_ITEMS = 40;

function linksFromFeed(body) {
  const out = [];
  const push = (v) => {
    if (typeof v === 'string' && /^https?:\/\//i.test(v)) out.push(v);
  };
  const trimmed = body.trim();
  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    try {
      const data = JSON.parse(trimmed);
      const items = Array.isArray(data) ? data
        : Array.isArray(data.items) ? data.items
        : Array.isArray(data.posts) ? data.posts
        : Array.isArray(data.data) ? data.data
        : [];
      for (const item of items) {
        if (typeof item === 'string') { push(item); continue; }
        // The field a feed service calls "the post" varies; take the first that
        // looks like a link rather than guessing one service's shape.
        for (const key of ['url', 'link', 'permalink', 'post_url', 'postUrl', 'external_url', 'id']) {
          if (item && typeof item[key] === 'string' && /^https?:\/\//i.test(item[key])) { push(item[key]); break; }
        }
      }
      return out;
    } catch { /* not JSON after all — fall through to the XML reader */ }
  }
  // RSS <link>text</link> and Atom <link href="…">, plus any bare post URL in
  // the body (some feeds only carry the link inside the description HTML).
  for (const m of body.matchAll(/<link[^>]*href=["']([^"']+)["']/gi)) push(m[1]);
  for (const m of body.matchAll(/<link>\s*([^<\s]+)\s*<\/link>/gi)) push(m[1]);
  for (const m of body.matchAll(/https?:\/\/(?:www\.)?(?:instagram\.com\/(?:reel|reels|p)\/[\w-]+|tiktok\.com\/@[\w.-]+\/video\/\d+|youtube\.com\/shorts\/[\w-]+)/gi)) push(m[0]);
  return out;
}

async function syncFeedSource(source) {
  const url = source.handle;
  if (!/^https?:\/\//i.test(url || '')) throw new Error('This source has no feed URL');
  const res = await fetch(url, {
    headers: { Accept: 'application/json, application/rss+xml, application/atom+xml, text/xml;q=0.9, */*;q=0.8' },
    signal: AbortSignal.timeout ? AbortSignal.timeout(15000) : undefined,
  });
  if (!res.ok) throw new Error(`Feed returned ${res.status}`);
  const body = await res.text();

  // Deduped in order, newest first as the feed lists them.
  const seen = new Set();
  const posts = [];
  for (const link of linksFromFeed(body)) {
    const parsed = parseShortUrl(link);
    if (parsed.error || seen.has(parsed.video_id)) continue;
    seen.add(parsed.video_id);
    posts.push({ link, ...parsed });
    if (posts.length >= FEED_MAX_ITEMS) break;
  }
  if (posts.length === 0) {
    throw new Error('No Instagram, TikTok or YouTube post links found in that feed');
  }

  const { data: existing } = await supabase
    .from('shorts').select('video_id').in('video_id', posts.map(p => p.video_id));
  const have = new Set((existing || []).map(r => r.video_id));
  const fresh = posts.filter(p => !have.has(p.video_id));

  const rows = [];
  for (const p of fresh) {
    rows.push({
      platform: p.platform,
      video_url: p.link,
      video_id: p.video_id,
      title: null,
      caption: source.display_name ? `@${source.display_name}` : null,
      thumbnail_url: await resolveShortThumbnail(p.platform, p.video_id, p.link),
      category: source.category || null,
      source_id: source.id,
      sort_order: 0,
      active: true,
    });
  }
  if (rows.length) {
    const { error } = await supabase.from('shorts').insert(rows);
    if (error) throw error;
  }
  return { added: rows.length, checked: posts.length };
}

async function runSourceSync(source) {
  const started = new Date().toISOString();
  try {
    const out = source.platform === 'feed'
      ? await syncFeedSource(source)
      : await syncYouTubeSource(source);
    await supabase.from('reel_sources').update({
      last_synced_at: started,
      last_status: out.added ? `Added ${out.added} new short${out.added === 1 ? '' : 's'}` : 'Up to date',
    }).eq('id', source.id);
    return out;
  } catch (err) {
    await supabase.from('reel_sources').update({
      last_synced_at: started,
      last_status: `Failed: ${err.message}`.slice(0, 300),
    }).eq('id', source.id);
    throw err;
  }
}

app.get('/admin/reel-sources', adminAuth, async (req, res) => {
  if (!supabase) return res.json({ sources: [] });
  try {
    const { data, error } = await supabase.from('reel_sources').select('*')
      .order('created_at', { ascending: true });
    if (error) {
      if (isMissingTable(error, 'reel_sources')) return res.json({ sources: [], unavailable: true });
      throw error;
    }
    res.json({ sources: data || [], youtubeKey: !!ytKey() });
  } catch (err) {
    res.json({ sources: [], error: err.message });
  }
});

app.post('/admin/reel-sources', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const platform = (req.body?.platform || '').toString();
  const handle = (req.body?.handle || '').toString().trim();
  const category = (req.body?.category || '').toString().trim() || null;
  if (!REEL_PLATFORMS.includes(platform)) return res.status(400).json({ error: 'platform must be youtube, tiktok or instagram' });
  if (!handle) return res.status(400).json({ error: 'Paste the channel/profile link or @handle' });
  try {
    const row = {
      platform,
      handle,
      category,
      display_name: handle.replace(/^https?:\/\/\S*?\//, '').slice(0, 120),
      active: true,
      // Only YouTube channels and feed URLs can actually be polled; the flag
      // stays false elsewhere so the panel can say so plainly.
      auto_sync: platform === 'youtube' || platform === 'feed',
      // 'recent' keeps a channel topped up; 'all' takes its whole back catalogue.
      scope: req.body?.scope === 'all' ? 'all' : 'recent',
    };
    if (platform === 'feed' && !/^https?:\/\//i.test(handle)) {
      return res.status(400).json({ error: 'Paste the feed URL the feed service gave you (it starts with https://)' });
    }
    if (platform === 'feed') {
      // A feed URL is unreadable as a name; use its host until the first sync.
      try { row.display_name = new URL(handle).hostname.replace(/^www\./, ''); } catch { /* keep the raw handle */ }
    }
    if (platform === 'youtube' && ytKey()) {
      const resolved = await resolveYouTubeChannel(handle);
      row.channel_id = resolved.channel_id;
      row.display_name = resolved.display_name;
      row.uploads_playlist_id = resolved.uploads;
    }
    const { data, error } = await supabase.from('reel_sources').insert(row).select().single();
    if (error) {
      if (isMissingTable(error, 'reel_sources')) {
        return res.status(503).json({ error: 'reel_sources table is missing — run the block at the end of server/schema.sql', reason: 'missing_table' });
      }
      throw error;
    }
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put('/admin/reel-sources/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const updates = {};
  if (req.body?.category !== undefined) updates.category = (req.body.category || '').toString().trim() || null;
  if (req.body?.active !== undefined) updates.active = Boolean(req.body.active);
  if (req.body?.auto_sync !== undefined) updates.auto_sync = Boolean(req.body.auto_sync);
  if (req.body?.scope !== undefined) updates.scope = req.body.scope === 'all' ? 'all' : 'recent';
  if (Object.keys(updates).length === 0) return res.status(400).json({ error: 'nothing to update' });
  try {
    const { data, error } = await supabase.from('reel_sources').update(updates).eq('id', req.params.id).select().single();
    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/admin/reel-sources/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  try {
    // The videos already pulled from this account stay in the feed.
    const { error } = await supabase.from('reel_sources').delete().eq('id', req.params.id);
    if (error) throw error;
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/admin/reel-sources/:id/sync', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  try {
    const { data: source, error } = await supabase.from('reel_sources').select('*').eq('id', req.params.id).maybeSingle();
    if (error) throw error;
    if (!source) return res.status(404).json({ error: 'No such source' });
    if (source.platform !== 'youtube' && source.platform !== 'feed') {
      return res.status(400).json({ error: `${source.platform} has no API for reading someone else's account — use a feed URL, or paste the links.` });
    }
    const out = await runSourceSync(source);
    res.json({ ok: true, ...out });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Background poll: every active YouTube source with auto-sync on, a few hours
// apart. Quota-cheap (2–3 calls per channel) and skipped entirely without a key.
const REEL_SYNC_INTERVAL_MS = 6 * 60 * 60 * 1000;
async function syncAllReelSources() {
  if (!supabase) return;
  try {
    const { data, error } = await supabase.from('reel_sources').select('*')
      .in('platform', ['youtube', 'feed']).eq('active', true).eq('auto_sync', true);
    if (error) return; // table missing or transient — the next tick retries
    for (const source of data || []) {
      if (source.platform === 'youtube' && !ytKey()) continue;
      try { await runSourceSync(source); }
      catch (err) { console.warn('[reels sync]', source.handle, '—', err.message); }
    }
  } catch (err) {
    console.warn('[reels sync] failed —', err.message);
  }
}
setTimeout(syncAllReelSources, 60 * 1000).unref?.();
setInterval(syncAllReelSources, REEL_SYNC_INTERVAL_MS).unref?.();

// ── First Aid Journey: boss questions (admin) ─────────────────────────────────

// Validation shared by POST (full) and PUT (merged row): question present,
// >= 2 options, correct is a letter within the options range.
function bossQuestionError({ question, options, correct }) {
  if (!question?.trim()) return 'question required';
  if (!Array.isArray(options) || options.length < 2) return 'at least 2 options required';
  const letter = String(correct || '').trim().toUpperCase();
  const maxLetter = String.fromCharCode(64 + options.length); // 'A' + n - 1
  if (!/^[A-Z]$/.test(letter) || letter > maxLetter) return `correct must be a letter A–${maxLetter}`;
  return null;
}

app.get('/admin/boss-questions', adminAuth, async (req, res) => {
  if (!supabase) return res.json({ questions: [] });
  const { subject, boss_key } = req.query;
  try {
    let query = supabase.from('boss_questions').select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true });
    if (subject)  query = query.eq('subject', subject);
    if (boss_key) query = query.eq('boss_key', boss_key);
    const { data, error } = await query;
    if (error) throw error;
    res.json({ questions: data || [] });
  } catch (err) {
    // Table may not exist yet (manual migration) — degrade to empty list
    console.warn('[/admin/boss-questions] unavailable, returning questions: [] —', err.message);
    res.json({ questions: [] });
  }
});

app.post('/admin/boss-questions', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const { subject, boss_key, question, options, correct, explanation, why_others_wrong, image_url, explanation_image_url, sort_order } = req.body;
  if (!subject || !boss_key) return res.status(400).json({ error: 'subject and boss_key required' });
  const invalid = bossQuestionError({ question, options, correct });
  if (invalid) return res.status(400).json({ error: invalid });
  try {
    const record = {
      subject,
      boss_key,
      question: question.trim(),
      options,
      correct: String(correct).trim().toUpperCase(),
      explanation: explanation || null,
      why_others_wrong: why_others_wrong || null,
      image_url: image_url || null,
      ...explanationImagesToDb(mergeExplanationImages(null, req.body)),
      sort_order: Number.isFinite(sort_order) ? sort_order : 0,
    };
    const { data, error } = await questionWrite(record, r =>
      supabase.from('boss_questions').insert(r).select().single());
    if (error) throw error;
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/admin/boss-questions/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  try {
    const { data: existing, error: getErr } = await supabase
      .from('boss_questions').select('*').eq('id', req.params.id).single();
    if (getErr || !existing) return res.status(404).json({ error: 'Boss question not found' });

    const updates = {};
    for (const k of ['subject', 'boss_key', 'question', 'options', 'correct', 'explanation', 'why_others_wrong', 'image_url', 'explanation_image_url']) {
      if (k in req.body) updates[k] = req.body[k];
    }
    if ('explanation_images' in req.body || 'explanation_image_url' in req.body || 'explanation_image_pos' in req.body) {
      Object.assign(updates, explanationImagesToDb(mergeExplanationImages(existing, req.body)));
    }
    if (Number.isFinite(req.body.sort_order)) updates.sort_order = req.body.sort_order;
    if (Object.keys(updates).length === 0) return res.status(400).json({ error: 'nothing to update' });

    // Validate the merged row so partial updates can't corrupt a question
    const merged = { ...existing, ...updates };
    const invalid = bossQuestionError(merged);
    if (invalid) return res.status(400).json({ error: invalid });
    if (updates.question) updates.question = updates.question.trim();
    if (updates.correct)  updates.correct  = String(updates.correct).trim().toUpperCase();

    const { data, error } = await questionWrite(updates, r => supabase
      .from('boss_questions')
      .update(r)
      .eq('id', req.params.id)
      .select()
      .single());
    if (error) throw error;
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/admin/boss-questions/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  try {
    const { error } = await supabase.from('boss_questions').delete().eq('id', req.params.id);
    if (error) throw error;
    res.json({ ok: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Bosses share the Journey editor's question list, so they get the same
// multi-select delete. See the journey-questions twin above.
app.post('/admin/boss-questions/bulk-delete', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const ids = Array.isArray(req.body?.ids) ? req.body.ids.filter(id => typeof id === 'string' && id) : [];
  if (ids.length === 0) return res.status(400).json({ error: 'No ids provided' });
  try {
    const { error } = await supabase.from('boss_questions').delete().in('id', ids);
    if (error) throw error;
    res.json({ ok: true, deleted: ids.length });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// The chapter list, for anyone setting up a duel over one. Chapter names are
// not private — they are on the Journey map every player already walks — and
// this returns names and nothing else: no levels, no questions, no progress.
// Separate from the admin route below because that one is adminAuth and
// returns whole rows.
app.get('/api/journey-chapters', async (req, res) => {
  if (!supabase) return res.json({ chapters: [] });
  try {
    let query = supabase.from('journey_chapters')
      .select('id, name, subject, sort_order')
      .order('sort_order', { ascending: true })
      .order('name', { ascending: true });
    if (req.query.subject) query = query.eq('subject', req.query.subject);
    const { data, error } = await query;
    if (error) throw error;
    res.json({ chapters: data || [] });
  } catch (err) {
    // The table is a manual migration; an empty list just means the duel
    // cannot be narrowed to a chapter, not that anything is broken.
    console.warn('[/api/journey-chapters] unavailable —', err.message);
    res.json({ chapters: [] });
  }
});

/**
 * The levels of one chapter, for narrowing a match to a single level.
 *
 * Public and read-only, like /api/journey-chapters above: a lobby needs the
 * names to offer, and nothing here is worth hiding. Without a chapter_id it
 * returns nothing rather than every level in the game — the list is only
 * meaningful inside a chapter, and the whole table is not a menu.
 */
app.get('/api/journey-levels', async (req, res) => {
  if (!supabase) return res.json({ levels: [] });
  const chapterId = (req.query.chapter_id || '').toString().trim();
  if (!chapterId) return res.json({ levels: [] });
  try {
    const { data, error } = await supabase.from('journey_levels')
      .select('id, chapter_id, name, sort_order')
      .eq('chapter_id', chapterId)
      .order('sort_order', { ascending: true })
      .order('name', { ascending: true });
    if (error) throw error;
    res.json({ levels: data || [] });
  } catch (err) {
    // Same promise the chapters endpoint makes: an empty list means the match
    // cannot be narrowed to a level, not that anything is broken.
    console.warn('[/api/journey-levels] unavailable —', err.message);
    res.json({ levels: [] });
  }
});

// ── First Aid Journey: chapters (admin) ───────────────────────────────────────

app.get('/admin/journey-chapters', adminAuth, async (req, res) => {
  if (!supabase) return res.json({ chapters: [] });
  const { subject } = req.query;
  try {
    let query = supabase.from('journey_chapters').select('*')
      .order('sort_order', { ascending: true })
      .order('name', { ascending: true });
    if (subject) query = query.eq('subject', subject);
    const { data, error } = await query;
    if (error) throw error;
    res.json({ chapters: data || [] });
  } catch (err) {
    // Table may not exist yet (manual migration) — degrade to empty list
    console.warn('[/admin/journey-chapters] unavailable, returning chapters: [] —', err.message);
    res.json({ chapters: [] });
  }
});

app.post('/admin/journey-chapters', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const { subject, name, sort_order } = req.body;
  if (!subject || !name?.trim()) return res.status(400).json({ error: 'subject and name required' });
  try {
    const { data, error } = await supabase
      .from('journey_chapters')
      .insert({
        subject,
        name: name.trim(),
        sort_order: Number.isFinite(sort_order) ? sort_order : 0,
      })
      .select()
      .single();
    if (error) throw error;
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/admin/journey-chapters/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const updates = {};
  if ('name' in req.body) {
    if (!req.body.name?.trim()) return res.status(400).json({ error: 'name required' });
    updates.name = req.body.name.trim();
  }
  if (Number.isFinite(req.body.sort_order)) updates.sort_order = req.body.sort_order;
  if (Object.keys(updates).length === 0) return res.status(400).json({ error: 'nothing to update' });
  try {
    const { data, error } = await supabase
      .from('journey_chapters')
      .update(updates)
      .eq('id', req.params.id)
      .select()
      .single();
    if (error) throw error;
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/admin/journey-chapters/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  try {
    // boss_questions are linked by text key, not FK — clean them up here.
    // Levels and their questions cascade via FKs.
    await supabase.from('boss_questions').delete().eq('boss_key', `chapter:${req.params.id}`);
    const { error } = await supabase.from('journey_chapters').delete().eq('id', req.params.id);
    if (error) throw error;
    res.json({ ok: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Tree counts for the admin in one shot: levels-per-chapter, questions-per-level,
// questions-per-boss-key. Question counts are aggregated inside Postgres by RPC
// (never by scanning rows here — that hits PostgREST's max-rows cap); levels are
// grouped from one id-only scan, NOT a per-row N+1.
// Degrades to empty maps if the journey tables aren't migrated.
app.get('/admin/journey-counts', adminAuth, async (req, res) => {
  if (!supabase) return res.json({ levels: {}, chapters: {}, bosses: {} });
  const { subject } = req.query;
  // Which set the badges are counting. Absent means Thorough, which is what
  // the editors that know nothing about tracks are editing.
  const track = journeyTrackOf(req.query.track);
  if (!subject) return res.status(400).json({ error: 'subject required' });
  try {
    // Chapters in this subject
    const { data: chs, error: chErr } = await supabase
      .from('journey_chapters').select('id').eq('subject', subject);
    if (chErr) throw chErr;
    const chapterIds = (chs || []).map(c => c.id);

    // Levels in those chapters
    let levelRows = [];
    if (chapterIds.length > 0) {
      const { data: lv, error: lvErr } = await supabase
        .from('journey_levels').select('id, chapter_id').in('chapter_id', chapterIds);
      if (lvErr) throw lvErr;
      levelRows = lv || [];
    }

    // chapter_id -> level count (every chapter present, even with 0 levels)
    const chapters = {};
    for (const id of chapterIds) chapters[id] = 0;
    for (const l of levelRows) chapters[l.chapter_id] = (chapters[l.chapter_id] || 0) + 1;

    // level_id -> question count. Aggregated inside Postgres by RPC: a plain
    // .select('level_id').in(...) is capped by PostgREST's max-rows (1000), which
    // silently dropped counts once a subject's question total crossed the cap.
    const levels = {};
    const levelIds = levelRows.map(l => l.id);
    if (levelIds.length > 0) {
      const { data: qc, error: qErr } = await supabase
        .rpc('get_journey_question_counts', { p_level_ids: levelIds });
      if (qErr) throw qErr;
      // Levels with zero questions are absent from the result; readers use `|| 0`.
      for (const r of (qc || [])) levels[r.level_id] = r.question_count;

      // Split by track, exactly as the player's map does. The RPC counts a
      // level's questions whatever track they are on, so a badge built from
      // it alone says "21 questions" on a Thorough level whose 21 questions
      // are all Concise — and the level opens empty. Rapid is counted
      // directly and Thorough is the remainder.
      const rapidCounts = await rapidCountsByLevel(levelIds);
      for (const id of levelIds) {
        const rapid = rapidCounts[id] || 0;
        levels[id] = track === JOURNEY_RAPID ? rapid : Math.max(0, (levels[id] || 0) - rapid);
      }
    }

    // boss_key -> question count (chapter bosses + ultimate), also cap-immune.
    // 'chapter:{uuid}' keys are globally unique so the RPC needs no subject filter;
    // 'ultimate' repeats across subjects, so it stays subject-scoped via an exact
    // head count (returns a count only, so the row cap cannot apply).
    const bosses = {};
    if (chapterIds.length > 0) {
      const { data: bc, error: bErr } = await supabase
        .rpc('get_boss_question_counts', { p_boss_keys: chapterIds.map(id => `chapter:${id}`) });
      if (bErr) throw bErr;
      for (const b of (bc || [])) bosses[b.boss_key] = b.question_count;
    }
    const { count: ultCount, error: ultErr } = await supabase
      .from('boss_questions').select('*', { count: 'exact', head: true })
      .eq('subject', subject).eq('boss_key', 'ultimate');
    if (ultErr) throw ultErr;
    if (ultCount) bosses['ultimate'] = ultCount;

    res.json({ levels, chapters, bosses });
  } catch (err) {
    console.warn('[/admin/journey-counts] unavailable, returning empty maps —', err.message);
    res.json({ levels: {}, chapters: {}, bosses: {} });
  }
});

// ── First Aid Journey: levels (admin) ─────────────────────────────────────────

app.get('/admin/journey-levels', adminAuth, async (req, res) => {
  if (!supabase) return res.json({ levels: [] });
  const { chapter_id } = req.query;
  try {
    let query = supabase.from('journey_levels').select('*')
      .order('sort_order', { ascending: true })
      .order('name', { ascending: true });
    if (chapter_id) query = query.eq('chapter_id', chapter_id);
    const { data, error } = await query;
    if (error) throw error;
    res.json({ levels: data || [] });
  } catch (err) {
    console.warn('[/admin/journey-levels] unavailable, returning levels: [] —', err.message);
    res.json({ levels: [] });
  }
});

app.post('/admin/journey-levels', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const { chapter_id, name, sort_order } = req.body;
  if (!chapter_id || !name?.trim()) return res.status(400).json({ error: 'chapter_id and name required' });
  try {
    const { data, error } = await supabase
      .from('journey_levels')
      .insert({
        chapter_id,
        name: name.trim(),
        sort_order: Number.isFinite(sort_order) ? sort_order : 0,
      })
      .select()
      .single();
    if (error) throw error;
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/admin/journey-levels/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const updates = {};
  if ('name' in req.body) {
    if (!req.body.name?.trim()) return res.status(400).json({ error: 'name required' });
    updates.name = req.body.name.trim();
  }
  if (Number.isFinite(req.body.sort_order)) updates.sort_order = req.body.sort_order;
  if (Object.keys(updates).length === 0) return res.status(400).json({ error: 'nothing to update' });
  try {
    const { data, error } = await supabase
      .from('journey_levels')
      .update(updates)
      .eq('id', req.params.id)
      .select()
      .single();
    if (error) throw error;
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// ── First Aid Journey: level videos (admin) ───────────────────────────────────
// Multiple recommended videos per level, shown as a "Watch Recommended Videos"
// button on the confirm screen. Platform (YouTube/Shorts/TikTok/Reels) is
// parsed client-side from the raw url — see shortEmbeds.js.

app.get('/admin/journey-level-videos', adminAuth, async (req, res) => {
  if (!supabase) return res.json({ videos: [] });
  const { level_id } = req.query;
  if (!level_id) return res.status(400).json({ error: 'level_id required' });
  try {
    const { data, error } = await supabase
      .from('journey_level_videos')
      .select('*')
      .eq('level_id', level_id)
      .order('sort_order', { ascending: true });
    if (error) throw error;
    res.json({ videos: data || [] });
  } catch (err) {
    console.warn('[/admin/journey-level-videos] unavailable, returning videos: [] —', err.message);
    res.json({ videos: [] });
  }
});

app.post('/admin/journey-level-videos', moderatorAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const { level_id, url, title, sort_order } = req.body;
  if (!level_id || !url?.trim()) return res.status(400).json({ error: 'level_id and url required' });
  try {
    const { data, error } = await supabase
      .from('journey_level_videos')
      .insert({
        level_id,
        url: url.trim(),
        title: (typeof title === 'string' && title.trim()) ? title.trim() : null,
        sort_order: Number.isFinite(sort_order) ? sort_order : 0,
      })
      .select()
      .single();
    if (error) throw error;
    res.json(data);
  } catch (err) {
    // A table that was never created reads as a server error, which tells
    // whoever is trying to attach a link nothing they can act on. Name it.
    if (isMissingTable(err, 'journey_level_videos')) {
      return res.status(503).json({
        error: 'The journey_level_videos table does not exist yet — run the block for it at the end of server/schema.sql in Supabase.',
        reason: 'missing_table',
      });
    }
    res.status(500).json({ error: err.message });
  }
});

app.put('/admin/journey-level-videos/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const updates = {};
  if ('url' in req.body) {
    if (!req.body.url?.trim()) return res.status(400).json({ error: 'url required' });
    updates.url = req.body.url.trim();
  }
  if ('title' in req.body) {
    const v = (req.body.title ?? '').toString().trim();
    updates.title = v || null;
  }
  if (Number.isFinite(req.body.sort_order)) updates.sort_order = req.body.sort_order;
  if (Object.keys(updates).length === 0) return res.status(400).json({ error: 'nothing to update' });
  try {
    const { data, error } = await supabase
      .from('journey_level_videos')
      .update(updates)
      .eq('id', req.params.id)
      .select()
      .single();
    if (error) throw error;
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/admin/journey-level-videos/:id', moderatorAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  try {
    const { error } = await supabase.from('journey_level_videos').delete().eq('id', req.params.id);
    if (error) throw error;
    res.json({ ok: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/admin/journey-levels/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  try {
    const { error } = await supabase.from('journey_levels').delete().eq('id', req.params.id);
    if (error) throw error;
    res.json({ ok: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// ── UI text overrides: page-level editable strings (Journey Page Editor) ──────
// One row per (page, text_key). Absent key = page uses its hardcoded default, so
// the whole feature degrades to "no overrides" if the table isn't migrated.

// Public read: pages (e.g. JourneyMode) fetch their overrides map on mount.
app.get('/api/ui-text', async (req, res) => {
  if (!supabase) return res.json({});
  const { page } = req.query;
  if (!page) return res.status(400).json({ error: 'page required' });
  try {
    const { data, error } = await supabase
      .from('ui_text_overrides').select('text_key, value').eq('page', page);
    if (error) throw error;
    const map = {};
    for (const row of (data || [])) map[row.text_key] = row.value;
    res.json(map);
  } catch (err) {
    console.warn('[/api/ui-text] unavailable, returning {} —', err.message);
    res.json({});
  }
});

// Admin read: same map, gated (kept separate from the public route).
app.get('/admin/ui-text', adminAuth, async (req, res) => {
  if (!supabase) return res.json({});
  const { page } = req.query;
  if (!page) return res.status(400).json({ error: 'page required' });
  try {
    const { data, error } = await supabase
      .from('ui_text_overrides').select('text_key, value').eq('page', page);
    if (error) throw error;
    const map = {};
    for (const row of (data || [])) map[row.text_key] = row.value;
    res.json(map);
  } catch (err) {
    console.warn('[/admin/ui-text] unavailable, returning {} —', err.message);
    res.json({});
  }
});

// Admin upsert: set an override for one key on a page.
app.put('/admin/ui-text', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const { page, text_key, value } = req.body || {};
  if (!page || !text_key) return res.status(400).json({ error: 'page and text_key required' });
  try {
    const { data, error } = await supabase
      .from('ui_text_overrides')
      .upsert({ page, text_key, value: value ?? '' }, { onConflict: 'page,text_key' })
      .select()
      .single();
    if (error) throw error;
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Admin delete: reset a key back to its hardcoded default.
app.delete('/admin/ui-text', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const { page, text_key } = req.body || {};
  if (!page || !text_key) return res.status(400).json({ error: 'page and text_key required' });
  try {
    const { error } = await supabase
      .from('ui_text_overrides').delete().eq('page', page).eq('text_key', text_key);
    if (error) throw error;
    res.json({ ok: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// ── Journey custom elements: free-placed text panels (visual builder layer 1) ──
// Draft-then-publish: the admin editor holds working state and only writes here on
// Save; players read the published rows. subject=null = shown on every subject.

// Public read: panels for one subject + the all-subjects (null) ones.
app.get('/api/journey-elements', async (req, res) => {
  if (!supabase) return res.json({ elements: [] });
  const { subject } = req.query;
  try {
    let query = supabase.from('journey_custom_elements').select('*')
      .order('created_at', { ascending: true });
    // subject panels OR global (null) panels; with no subject, just the globals
    query = subject ? query.or(`subject.eq.${subject},subject.is.null`) : query.is('subject', null);
    const { data, error } = await query;
    if (error) throw error;
    res.json({ elements: data || [] });
  } catch (err) {
    console.warn('[/api/journey-elements] unavailable, returning [] —', err.message);
    res.json({ elements: [] });
  }
});

// Admin read: the editor loads exactly one scope (a subject, or the null/global set).
app.get('/admin/journey-elements', adminAuth, async (req, res) => {
  if (!supabase) return res.json({ elements: [] });
  const { subject } = req.query;
  try {
    let query = supabase.from('journey_custom_elements').select('*')
      .order('created_at', { ascending: true });
    query = (subject && subject !== 'all') ? query.eq('subject', subject) : query.is('subject', null);
    const { data, error } = await query;
    if (error) throw error;
    res.json({ elements: data || [] });
  } catch (err) {
    console.warn('[/admin/journey-elements] unavailable, returning [] —', err.message);
    res.json({ elements: [] });
  }
});

function sanitizeElement(body) {
  const out = {};
  if ('subject' in body) out.subject = body.subject || null; // '' / 'all' → null (global)
  if ('text' in body) out.text = String(body.text ?? '');
  if ('pos_x' in body && Number.isFinite(Number(body.pos_x))) out.pos_x = Math.max(0, Math.min(100, Number(body.pos_x)));
  if ('pos_y' in body && Number.isFinite(Number(body.pos_y))) out.pos_y = Math.max(0, Math.min(100, Number(body.pos_y)));
  return out;
}

app.post('/admin/journey-elements', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const row = sanitizeElement(req.body || {});
  if (!('pos_x' in row)) row.pos_x = 40;
  if (!('pos_y' in row)) row.pos_y = 40;
  if (!('text' in row)) row.text = '';
  if (!('subject' in row)) row.subject = req.body?.subject || null;
  try {
    const { data, error } = await supabase
      .from('journey_custom_elements').insert(row).select().single();
    if (error) throw error;
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/admin/journey-elements/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const updates = sanitizeElement(req.body || {});
  if (Object.keys(updates).length === 0) return res.status(400).json({ error: 'nothing to update' });
  try {
    const { data, error } = await supabase
      .from('journey_custom_elements').update(updates).eq('id', req.params.id).select().single();
    if (error) throw error;
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/admin/journey-elements/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  try {
    const { error } = await supabase.from('journey_custom_elements').delete().eq('id', req.params.id);
    if (error) throw error;
    res.json({ ok: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// ── First Aid Journey: level questions (admin) ────────────────────────────────

app.get('/admin/journey-questions', adminAuth, async (req, res) => {
  if (!supabase) return res.json({ questions: [] });
  const { level_id } = req.query;
  // Which way through this level is being authored. Absent means the long
  // way, which is where every question written before tracks existed lives.
  const track = journeyTrackOf(req.query.track);
  try {
    let query = supabase.from('journey_questions').select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true });
    if (level_id) query = query.eq('level_id', level_id);
    let tracked = journeyTrackReady();
    if (tracked) query = query.eq('track', track);
    let { data, error } = await query;
    if (error && isMissingColumn(error, 'track')) {
      journeyTrackMissing('admin list');
      tracked = false;
      let untracked = supabase.from('journey_questions').select('*')
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: true });
      if (level_id) untracked = untracked.eq('level_id', level_id);
      ({ data, error } = await untracked);
    }
    if (error) throw error;
    // untracked: true means this database has no track column yet, so the
    // list above is EVERY question regardless of set. The admin says so out
    // loud rather than showing the same rows under both tabs in silence.
    res.json({ questions: data || [], track, untracked: !tracked });
  } catch (err) {
    console.warn('[/admin/journey-questions] unavailable, returning questions: [] —', err.message);
    res.json({ questions: [] });
  }
});

app.post('/admin/journey-questions', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const { level_id, question, options, correct, explanation, why_others_wrong, image_url, explanation_image_url, sort_order } = req.body;
  // Which set this question joins. Validated against the known tracks, so a
  // hand-made request cannot invent one the map will never serve.
  const track = journeyTrackOf(req.body?.track);
  if (!level_id) return res.status(400).json({ error: 'level_id required' });
  const invalid = bossQuestionError({ question, options, correct });
  if (invalid) return res.status(400).json({ error: invalid });
  try {
    const record = {
      level_id,
      question: question.trim(),
      options,
      correct: String(correct).trim().toUpperCase(),
      explanation: explanation || null,
      why_others_wrong: why_others_wrong || null,
      image_url: image_url || null,
      ...explanationImagesToDb(mergeExplanationImages(null, req.body)),
      sort_order: Number.isFinite(sort_order) ? sort_order : 0,
      // Only where the column exists. Sending it to a database without the
      // migration would fail the whole insert, which would turn "add a
      // question" into "your question was lost" — the same trap the image
      // columns already guard against.
      ...(journeyTrackReady() ? { track } : {}),
    };
    let { data, error } = await questionWrite(record, r =>
      supabase.from('journey_questions').insert(r).select().single());
    if (error && isMissingColumn(error, 'track')) {
      journeyTrackMissing('admin insert');
      const { track: _drop, ...untracked } = record;
      ({ data, error } = await questionWrite(untracked, r =>
        supabase.from('journey_questions').insert(r).select().single()));
    }
    if (error) throw error;
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/admin/journey-questions/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  try {
    const { data: existing, error: getErr } = await supabase
      .from('journey_questions').select('*').eq('id', req.params.id).single();
    if (getErr || !existing) return res.status(404).json({ error: 'Journey question not found' });

    const updates = {};
    for (const k of ['level_id', 'question', 'options', 'correct', 'explanation', 'why_others_wrong', 'image_url', 'explanation_image_url', 'is_bonus']) {
      if (k in req.body) updates[k] = req.body[k];
    }
    if ('explanation_images' in req.body || 'explanation_image_url' in req.body || 'explanation_image_pos' in req.body) {
      Object.assign(updates, explanationImagesToDb(mergeExplanationImages(existing, req.body)));
    }
    if (Number.isFinite(req.body.sort_order)) updates.sort_order = req.body.sort_order;
    if (Object.keys(updates).length === 0) return res.status(400).json({ error: 'nothing to update' });

    // Validate the merged row so partial updates can't corrupt a question
    const merged = { ...existing, ...updates };
    const invalid = bossQuestionError(merged);
    if (invalid) return res.status(400).json({ error: invalid });
    if (updates.question) updates.question = updates.question.trim();
    if (updates.correct)  updates.correct  = String(updates.correct).trim().toUpperCase();

    const { data, error } = await questionWrite(updates, r => supabase
      .from('journey_questions')
      .update(r)
      .eq('id', req.params.id)
      .select()
      .single());
    if (error) throw error;
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/admin/journey-questions/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  try {
    const { error } = await supabase.from('journey_questions').delete().eq('id', req.params.id);
    if (error) throw error;
    res.json({ ok: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// Bulk delete for the Journey editor's multi-select. Same shape as
// /admin/questions/bulk-delete: { ids: [...] } -> one DELETE ... IN (...), so
// clearing a level is a single round trip rather than one per question.
app.post('/admin/journey-questions/bulk-delete', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const ids = Array.isArray(req.body?.ids) ? req.body.ids.filter(id => typeof id === 'string' && id) : [];
  if (ids.length === 0) return res.status(400).json({ error: 'No ids provided' });
  try {
    const { error } = await supabase.from('journey_questions').delete().in('id', ids);
    if (error) throw error;
    res.json({ ok: true, deleted: ids.length });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/admin/questions/bulk-assign-topic', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });

  const { questionIds, topicId } = req.body;
  if (!Array.isArray(questionIds)) return res.status(400).json({ error: 'questionIds array required' });

  let updated = 0;
  let errors = [];

  for (const id of questionIds) {
    try {
      // Update in Supabase
      const { error } = await supabase
        .from('questions')
        .update({ topic_id: topicId || null, updated_at: new Date().toISOString() })
        .eq('question_id', String(id));

      if (error) throw error;

      // Update in-memory cache
      const idx = questionBank.findIndex(q => String(q.id) === String(id));
      if (idx !== -1) {
        if (topicId) {
          questionBank[idx] = { ...questionBank[idx], topic_id: topicId };
        } else {
          const q = { ...questionBank[idx] };
          delete q.topic_id;
          questionBank[idx] = q;
        }
      }
      updated++;
    } catch (err) {
      errors.push({ id, error: err.message });
    }
  }

  res.json({ ok: true, updated, errors: errors.length > 0 ? errors : undefined });
});
// Bulk delete questions
app.post('/admin/questions/bulk-delete', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  
  try {
    const { ids } = req.body;
    if (!Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ success: false, error: 'No IDs provided' });
    }
    
    const { error } = await supabase
      .from('questions')
      .delete()
      // question_id, NOT id. Callers send the admin list's q.id, which fromDb
      // maps from question_id (the text key, e.g. "OB-003"); `id` is the UUID.
      // Filtering the UUID column with text keys made every bulk action on
      // questions fail, while single-question routes (which use question_id)
      // worked — so it looked like only multi-select was broken.
      .in('question_id', ids);
    
    if (error) throw error;
    // Unlike the single-question routes, the bulk writes don't patch the
    // in-memory bank row by row — so refresh it here rather than leaving the
    // served questions wrong until the periodic reload comes round.
    await forceRefreshQuestions();
    res.json({ success: true, deleted: ids.length });
  } catch(e) {
    console.error('[bulk-delete] Error:', e);
    res.status(500).json({ success: false, error: e.message });
  }
});

// Bulk move questions
// Merge one subject into another: every question filed under `from` moves to
// `to`, in one statement rather than by selecting a thousand rows by hand.
// Nothing is deleted — the empty subject stays, to be switched off or kept.
app.post('/admin/subjects/merge', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const from = (req.body?.from ?? '').toString().trim();
  const to   = (req.body?.to ?? '').toString().trim();
  if (!from || !to) return res.status(400).json({ error: 'from and to are required' });
  if (from === to)  return res.status(400).json({ error: 'from and to must differ' });
  try {
    // The destination must exist, or the questions would land on a subject the
    // game never offers and disappear from every mode at once.
    const { data: dest } = await supabase.from('subjects').select('id').eq('id', to).maybeSingle();
    if (!dest) return res.status(400).json({ error: `No subject with id "${to}"` });

    const { count: moving } = await supabase
      .from('questions').select('id', { count: 'exact', head: true }).eq('subject', from);

    const { error } = await supabase
      .from('questions')
      .update({ subject: to, category: to, updated_at: new Date().toISOString() })
      .eq('subject', from);
    if (error) throw error;

    await forceRefreshQuestions();
    res.json({ ok: true, moved: moving || 0, from, to });
  } catch (e) {
    console.error('[/admin/subjects/merge] failed —', e.message);
    res.status(500).json({ error: e.message });
  }
});

app.post('/admin/questions/bulk-move', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  
  try {
    const { ids, topicId, subject } = req.body;
    if (!Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ success: false, error: 'No IDs provided' });
    }
    
    const updates = { updated_at: new Date().toISOString() };
    if (topicId !== undefined) updates.topic_id = topicId;
    if (subject !== undefined) {
      updates.subject = subject;
      updates.category = subject;
    }
    
    const { error } = await supabase
      .from('questions')
      .update(updates)
      // question_id, NOT id. Callers send the admin list's q.id, which fromDb
      // maps from question_id (the text key, e.g. "OB-003"); `id` is the UUID.
      // Filtering the UUID column with text keys made every bulk action on
      // questions fail, while single-question routes (which use question_id)
      // worked — so it looked like only multi-select was broken.
      .in('question_id', ids);
    
    if (error) throw error;
    await forceRefreshQuestions(); // see bulk-delete
    res.json({ success: true, moved: ids.length });
  } catch(e) {
    console.error('[bulk-move] Error:', e);
    res.status(500).json({ success: false, error: e.message });
  }
});

// Bulk update questions (difficulty, etc)
app.post('/admin/questions/bulk-update', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  
  try {
    const { ids, updates } = req.body;
    if (!Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({ success: false, error: 'No IDs provided' });
    }
    if (!updates || typeof updates !== 'object') {
      return res.status(400).json({ success: false, error: 'Updates object required' });
    }
    
    updates.updated_at = new Date().toISOString();
    
    const { error } = await supabase
      .from('questions')
      .update(updates)
      // question_id, NOT id. Callers send the admin list's q.id, which fromDb
      // maps from question_id (the text key, e.g. "OB-003"); `id` is the UUID.
      // Filtering the UUID column with text keys made every bulk action on
      // questions fail, while single-question routes (which use question_id)
      // worked — so it looked like only multi-select was broken.
      .in('question_id', ids);
    
    if (error) throw error;
    await forceRefreshQuestions(); // see bulk-delete
    res.json({ success: true, updated: ids.length });
  } catch(e) {
    console.error('[bulk-update] Error:', e);
    res.status(500).json({ success: false, error: e.message });
  }
});

// ── Tower Progress API ─────────────────────────────────────────────────────────

app.get('/api/tower/progress', requireAuth, async (req, res) => {
  if (!supabase) return res.json({ floor: 1 });
  try {
    const { data } = await supabase.from('users').select('tower_floor').eq('id', req.userId).single();
    res.json({ floor: data?.tower_floor || 1 });
  } catch { res.json({ floor: 1 }); }
});

app.put('/api/tower/progress', requireAuth, async (req, res) => {
  if (!supabase) return res.json({ ok: true });
  const { floor } = req.body;
  if (!floor || typeof floor !== 'number' || floor < 1 || floor > 101)
    return res.status(400).json({ error: 'Invalid floor' });
  try {
    await logWrite('users.update (tower_floor)', supabase.from('users').update({ tower_floor: floor }).eq('id', req.userId));
    res.json({ ok: true });
  } catch { res.json({ ok: true }); }
});

app.get('/api/tower/leaderboard', async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Database not configured.' });
  try {
    const { data: players } = await supabase.from('users')
      .select('username, avatar_url, tower_floor')
      .gt('tower_floor', 1)
      .order('tower_floor', { ascending: false })
      .limit(50);
    if (!players?.length) return res.json({ players: [] });
    res.json({
      players: players.map((p, i) => ({
        rank: i + 1,
        username: p.username,
        avatar_url: p.avatar_url,
        highestFloor: p.tower_floor,
        floorsCleared: Math.max(0, (p.tower_floor || 1) - 1),
      })),
    });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// ── Subjects API ──────────────────────────────────────────────────────────────

const SUBJECT_DEFAULTS = [
  { id: 'cardiology',       name: 'Cardiology',                  icon: '❤️',  active: true  },
  { id: 'neurology',        name: 'Neurology',                   icon: '🧠', active: true  },
  { id: 'pharmacology',     name: 'Pharmacology',                icon: '💊', active: true  },
  { id: 'microbiology',     name: 'Microbiology',                icon: '🦠', active: true  },
  { id: 'biochemistry',     name: 'Biochemistry',                icon: '⚗️', active: true  },
  { id: 'biostatistics',    name: 'Biostatistics',               icon: '📊', active: true  },
  { id: 'pathology',        name: 'Pathology',                   icon: '🔬', active: false },
  { id: 'pulmonology',      name: 'Pulmonology',                 icon: '🫁', active: false },
  { id: 'nephrology',       name: 'Nephrology',                  icon: '💧', active: false },
  { id: 'gastroenterology', name: 'Gastroenterology',            icon: '🫃', active: false },
  { id: 'endocrinology',    name: 'Endocrinology',               icon: '🦋', active: false },
  { id: 'haematology',      name: 'Haematology',                 icon: '🩸', active: false },
  { id: 'haematology_oncology', name: 'Haematology & Oncology',  icon: '🩸', active: false },
  { id: 'immunology',       name: 'Immunology',                  icon: '🛡️', active: false },
  { id: 'musculoskeletal',  name: 'Musculoskeletal',             icon: '🦴', active: false },
  { id: 'dermatology',      name: 'Dermatology',                 icon: '🩹', active: false },
  { id: 'reproductive',     name: 'Reproductive & Obstetrics',   icon: '👶', active: false },
  { id: 'psychiatry',       name: 'Psychiatry & Behav. Science', icon: '🧠', active: false },
  { id: 'ophthalmology',    name: 'Ophthalmology',               icon: '👁️', active: false },
  { id: 'ent',              name: 'ENT',                         icon: '👂', active: false },
  { id: 'genetics',         name: 'Genetics & Embryology',       icon: '🧬', active: false },
  { id: 'anatomy',          name: 'Anatomy',                     icon: '🫀', active: false },
  // Mehlman Rapid Fire only (BANK_OWN_SUBJECTS): stored inactive so no other
  // mode lists it.
  { id: 'hy_mixed_review',  name: 'HY Mixed Reviews',            icon: '⚡', active: false },
  { id: 'hy_obgyn',         name: 'HY Obgyn',                    icon: '🤰', active: false },
  { id: 'hy_genetics',      name: 'HY Genetics',                 icon: '🧬', active: false },
];

// Seed subjects on startup
const seedSubjects = async () => {
  if (!supabase) return;
  try {
    const { data: existing } = await supabase.from('subjects').select('id').limit(1);
    // Only seed if table is accessible and empty
    if (existing !== null && existing.length === 0) {
      console.log('[Subjects] Table empty, seeding subjects...');
      for (const subject of SUBJECT_DEFAULTS) {
        await supabase
          .from('subjects')
          .upsert(subject, { onConflict: 'id' });
      }
      console.log('[Subjects] Seeded', SUBJECT_DEFAULTS.length, 'subjects');
    }
  } catch(e) {
    console.error('[Subjects] Seed error:', e.message);
  }
};
seedSubjects();

/**
 * GET /api/buzz-fun/subjects — the systems Buzz Fun actually has cards for,
 * with counts, so a lobby offers only systems that can be played.
 * `subjects` stays the vanilla list so an older client keeps working; `banks`
 * carries both banks for the lobby's Vanilla / Medworld choice.
 */
const { BUZZ_SUBJECT_NAMES, BUZZ_MEDWORLD_SUBJECT_NAMES } = require('./buzzfun');
app.get('/api/buzz-fun/subjects', (req, res) => {
  const vanilla = buzzSubjectsFor('vanilla');
  res.json({ subjects: vanilla, banks: { vanilla, medworld: buzzSubjectsFor('medworld') } });
});
function buzzSubjectsFor(bank) {
  const names = bank === 'medworld' ? BUZZ_MEDWORLD_SUBJECT_NAMES : BUZZ_SUBJECT_NAMES;
  const counts = new Map();
  const topicsBySubject = new Map();   // id -> Map(topic -> count), in bank order
  for (const q of buzzFunOwnPool({ duelOptions: { buzzBank: bank } })) {
    const id = String(q.subject || '').toLowerCase();
    if (!id) continue;
    counts.set(id, (counts.get(id) || 0) + 1);
    if (q.topic) {
      if (!topicsBySubject.has(id)) topicsBySubject.set(id, new Map());
      const m = topicsBySubject.get(id);
      m.set(q.topic, (m.get(q.topic) || 0) + 1);
    }
  }
  const subjects = [...counts.entries()]
    .map(([id, count]) => ({
      id, count,
      topics: [...(topicsBySubject.get(id) || new Map()).entries()].map(([topic, n]) => ({ key: `${id}::${topic}`, topic, count: n })),
      name: names[id] || id.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase()) }))
    // Only systems with enough cards for a match: narrowing to fewer than
    // MATCH_POOL_MIN is ignored by buzzFunOwnPool, so offering one would let
    // a host pick a system that then plays everything instead.
    .filter(x => x.count >= MATCH_POOL_MIN)
    .sort((a, b) => b.count - a.count);
  return subjects;
}

app.get('/api/subjects', async (req, res) => {
  if (!supabase) return res.json({ subjects: SUBJECT_DEFAULTS });
  try {
    let { data, error } = await supabase
      .from('subjects')
      .select('id, name, icon, active')
      .order('active', { ascending: false })
      .order('name',   { ascending: true  });

    if (error) {
      console.error('[Subjects GET] Query error:', error);
      console.error('[Subjects GET] Error code:', error.code);
      console.error('[Subjects GET] Error message:', error.message);
      console.error('[Subjects GET] Error details:', error.details);

      // Only check for actual table not found error (PostgreSQL error code 42P01)
      if (error.code === '42P01') {
        console.log('[Subjects GET] Table truly does not exist. Please run server/supabase-subjects-table.sql');
        return res.json({ subjects: SUBJECT_DEFAULTS, warning: 'Subjects table not found - run SQL migration' });
      }

      // For other errors (RLS, permissions, etc), log but return defaults
      console.error('[Subjects GET] Database error (not table missing). Returning defaults.');
      return res.json({ subjects: SUBJECT_DEFAULTS, warning: `Database error: ${error.message}` });
    }

    let list = data || [];
    // Seed on first run
    if (list.length === 0) {
      console.log('[Subjects GET] Table empty, seeding with defaults...');
      const { data: inserted, error: seedError } = await supabase.from('subjects').insert(SUBJECT_DEFAULTS).select('id, name, icon, active');
      if (seedError) {
        console.error('[Subjects GET] Seed error:', seedError);
        return res.json({ subjects: SUBJECT_DEFAULTS, warning: 'Could not seed subjects table' });
      }
      list = inserted || SUBJECT_DEFAULTS;
      console.log('[Subjects GET] Seeded', list.length, 'subjects');
    } else {
      // Insert any subjects added to defaults since last run
      const dbIds   = new Set(list.map(s => s.id));
      const missing = SUBJECT_DEFAULTS.filter(s => !dbIds.has(s.id));
      if (missing.length) {
        console.log('[Subjects GET] Adding', missing.length, 'missing subjects...');
        const { data: newRows } = await supabase.from('subjects').insert(missing).select('id, name, icon, active');
        if (newRows) list = [...list, ...newRows];
      }
    }
    res.json({ subjects: list });
  } catch (err) {
    console.error('[Subjects GET] Unexpected error:', err);
    res.json({ subjects: SUBJECT_DEFAULTS, warning: err.message });
  }
});

app.put('/admin/subjects/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Database not configured.' });
  const id     = req.params.id;
  const active = !!req.body.active;

  console.log('[Subjects PUT] Request:', { id, active });

  try {
    // Use upsert to handle both insert and update in one operation
    const def = SUBJECT_DEFAULTS.find(s => s.id === id);
    if (!def) {
      console.error('[Subjects PUT] Subject not found in defaults:', id);
      return res.status(404).json({ error: 'Subject not found in defaults' });
    }

    // Upsert: update if exists, insert if not
    const { data, error } = await supabase
      .from('subjects')
      .upsert({ ...def, active }, { onConflict: 'id' })
      .select('id, name, icon, active')
      .single();

    if (error) {
      console.error('[Subjects PUT] Upsert error:', error);
      console.error('[Subjects PUT] Error code:', error.code);
      console.error('[Subjects PUT] Error message:', error.message);
      console.error('[Subjects PUT] Error details:', error.details);

      // Only check for actual table not found error (PostgreSQL error code 42P01)
      if (error.code === '42P01') {
        return res.status(500).json({
          error: 'Subjects table does not exist. Please run server/supabase-subjects-table.sql in your Supabase database.'
        });
      }

      // For other errors, return the actual error message
      return res.status(500).json({
        error: error.message || 'Database error',
        code: error.code,
        details: error.details
      });
    }

    console.log('[Subjects PUT] Success:', { id, active, returned: data });
    res.json(data);
  } catch (err) {
    console.error('[Subjects PUT] Unexpected error:', err);
    res.status(500).json({ error: err.message || 'Unknown error' });
  }
});

// ── Topics API (Public) ──────────────────────────────────────────────────────

app.get('/api/topics', async (req, res) => {
  if (!supabase) return res.json({ topics: [], groups: [] });
  const { category } = req.query;
  try {
    let query = supabase.from('topics').select('*').order('name');
    if (category) query = query.eq('category', category);
    const { data, error } = await query;
    if (error) throw error;

    // Add question count for each topic
    const topics = (data || []).map(t => ({
      ...t,
      difficulty: t.difficulty || 'easy',
      question_count: questionBank.filter(q => q.topic_id === t.id).length,
    }));

    // Groups are additive — fall back to [] if topic_groups doesn't exist yet
    let groups = [];
    try {
      let gq = supabase.from('topic_groups').select('*').order('name');
      if (category) gq = gq.eq('category', category);
      const { data: gData, error: gErr } = await gq;
      if (gErr) throw gErr;
      groups = (gData || []).map(g => ({ ...g, difficulty: g.difficulty || 'easy' }));
    } catch (e) {
      console.warn('[/api/topics] topic_groups unavailable, returning groups: [] —', e.message);
      groups = [];
    }

    res.json({ topics, groups });
  } catch (err) {
    console.error('[/api/topics] error:', err.message);
    res.status(500).json({ error: err.message, topics: [] });
  }
});

// Public: Training Grounds videos. Returns both category-attached and
// topic-attached videos (topic rows carry denormalized category/difficulty),
// each with topic_id so the client can group per topic.
app.get('/api/videos', async (req, res) => {
  if (!supabase) return res.json({ videos: [] });
  const { category, difficulty } = req.query;
  try {
    let query = supabase.from('videos').select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true });
    if (category)   query = query.eq('category', category);
    if (difficulty) query = query.eq('difficulty', difficulty);
    const { data, error } = await query;
    if (error) throw error;
    res.json({ videos: data || [] });
  } catch (err) {
    // Table may not exist yet (manual migration) — degrade to empty list
    console.warn('[/api/videos] unavailable, returning videos: [] —', err.message);
    res.json({ videos: [] });
  }
});

// ── First Aid Journey (public, Bearer-authenticated) ──────────────────────────

// Build the ordered journey path for one user: chapters and levels are
// first-class journey entities (journey_chapters / journey_levels, ordered by
// sort_order then name), each chapter ending in a boss, then the ultimate boss.
//
// Keys: levels report progress under their journey_levels.id; bosses report
// under level_key 'boss:{chapter_id}' / 'boss:ultimate' and fetch their
// questions with boss_key 'chapter:{chapter_id}' / 'ultimate'.
//
// Unlock chain (computed here, never stored):
//   chapter levels 1 and 2 unlocked; level N needs level N-2 completed (two
//   levels are open at the frontier, so clearing N opens N+1 and N+2);
//   chapter boss needs all its chapter's levels; next chapter's first level
//   needs the previous chapter's boss; ultimate needs all chapter bosses.
// AUTO-SKIP: a boss with zero authored questions counts as satisfied once its
// prerequisites are met, so unauthored content never dead-ends players.
// A level's bonus round unlocks once the player's BEST score on that level
// beats this. Strictly greater-than, not >= — matches "more than 80%" as
// asked, and keeps it visibly distinct from the pass threshold below (which
// is >=, admin-configurable, and gates PROGRESSION rather than a reward).
const JOURNEY_BONUS_THRESHOLD_PCT = 80;

// How well the student reckons they know a completed level. Self-assessment,
// not a score — the map already shows the score. Order here is weakest first,
// which is the order the buttons render in.
const JOURNEY_CONFIDENCE = ['needs_work', 'getting_there', 'confident'];

// journey_level_confidence may not be migrated yet. Same re-probing flag as
// hy_flashcards.chapter_id rather than a one-way ratchet: this migration gets
// run against a server that is already up, so a latch would keep reporting
// "missing" until the process happened to restart.
let hasJourneyConfidence = true;
let journeyConfProbeAt = 0;
const JOURNEY_CONF_REPROBE_MS = 60_000;
function shouldTryJourneyConfidence(force = false) {
  if (hasJourneyConfidence) return true;
  if (!force && Date.now() - journeyConfProbeAt < JOURNEY_CONF_REPROBE_MS) return false;
  journeyConfProbeAt = Date.now();
  return true;
}
function noteJourneyConfidenceMissing() {
  if (hasJourneyConfidence) console.warn('[journey] journey_level_confidence missing — run the migration in schema.sql');
  hasJourneyConfidence = false;
  journeyConfProbeAt = Date.now();
}

/**
 * The two ways through the First Aid Journey.
 *
 * Same chapters, same levels, same map — different questions. 'full' is the
 * Journey as it has always been and is what every existing question belongs
 * to; 'rapid' is the shorter, more concise set written for a quicker pass.
 *
 * WHY A COLUMN AND NOT A SECOND MAP: duplicating chapters and levels would
 * mean two structures to keep in step, and every level video, memory aid,
 * chapter picture and confidence rating is keyed by the level's own id. One
 * column on the questions keeps all of that shared and makes the choice what
 * it actually is — which questions you are asked, not where you are.
 *
 * PROGRESS IS SEPARATE. journey_progress.level_key is free text and already
 * carries namespaced keys ('boss:{chapter}', 'boss:ultimate'), so the rapid
 * track stores under a 'rapid:' prefix on the same rows. Clearing a level
 * the quick way therefore does not mark it cleared the long way, which is
 * the whole point of having two.
 *
 * The level_key the client is GIVEN stays the real level id, so every
 * id-keyed feature — videos, notes, images, confidence — keeps working
 * untouched; only the progress lookup is namespaced, here and in
 * /api/journey/complete.
 */
const JOURNEY_TRACKS = ['full', 'rapid'];
const JOURNEY_RAPID  = 'rapid';
const journeyTrackOf = (v) => (JOURNEY_TRACKS.includes(String(v || '')) ? String(v) : 'full');
const journeyProgKey = (track, key) => (track === JOURNEY_RAPID ? `rapid:${key}` : key);

// journey_questions.track — a manual migration like the rest of this schema.
// Optimistic until a query proves otherwise, after which the Journey behaves
// exactly as it did before tracks existed: one set of questions, no split.
//
// The "no such column" answer is remembered with an EXPIRY, never for the
// life of the process. It used to latch: a server that started before the
// migration ran kept filtering nothing and kept writing rows with no track,
// so every question authored as Concise was filed as Thorough — silently,
// and until somebody thought to restart. Now a migration takes effect on its
// own within a minute, at a cost of one failed query a minute until it does.
const JOURNEY_TRACK_RECHECK_MS = 60_000;
let journeyTrackMissingAt = 0;

/** True while the column is believed to be there (and when it is time to look again). */
function journeyTrackReady() {
  if (!journeyTrackMissingAt) return true;
  if (Date.now() - journeyTrackMissingAt < JOURNEY_TRACK_RECHECK_MS) return false;
  journeyTrackMissingAt = 0;
  console.log('[journey] re-checking for the track column…');
  return true;
}

/** A query just proved the column is not there. Say so once, then go quiet. */
function journeyTrackMissing(where) {
  if (!journeyTrackMissingAt) {
    console.warn(`[journey] no track column${where ? ` (${where})` : ''} — both sets are one until the migration runs:`);
    console.warn("[journey]   ALTER TABLE journey_questions ADD COLUMN IF NOT EXISTS track TEXT NOT NULL DEFAULT 'full';");
  }
  journeyTrackMissingAt = Date.now();
}

/**
 * How many RAPID questions each level has.
 *
 * Counted with a plain select rather than get_journey_question_counts because
 * that RPC knows nothing about tracks. PAGED, because PostgREST caps a select
 * at 1000 rows and returns the first page with no error: unpaged, this would
 * start under-counting the moment the rapid set outgrew one page, and a level
 * reporting fewer questions than it has is invisible until a player meets it.
 */
async function rapidCountsByLevel(levelIds) {
  const counts = {};
  if (!journeyTrackReady() || !levelIds.length) return counts;
  const PAGE = 1000;
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await supabase
      .from('journey_questions')
      .select('level_id')
      .eq('track', JOURNEY_RAPID)
      .in('level_id', levelIds)
      .range(from, from + PAGE - 1);
    if (error) {
      if (isMissingColumn(error, 'track')) journeyTrackMissing('rapid counts');
      else console.warn('[journey] rapid counts unavailable —', error.message);
      return counts;
    }
    for (const r of data || []) counts[r.level_id] = (counts[r.level_id] || 0) + 1;
    if (!data || data.length < PAGE) return counts;
  }
}

/**
 * Free practice measures a level by the player's own ratings, not a score.
 * A level is REVIEWED once every question in it has been given a rating
 * (any rating), and it carries a knowledge score from 0 to 1: the average of
 * its rated questions, where each rating is worth
 *
 *   Knowledge Gap 0 · Lucky Guess 0.25 · Somewhat Know 0.5 ·
 *   Careless Miss 0.75 · Fully Understood 1 · Long-term Memory 1
 *
 * (a careless miss is knowledge that was there but slipped; a lucky guess is
 * knowledge that was not). Returns { levelId: { total, rated, scoreSum,
 * mastered } } for the given levels on one track. Both reads are paged (the
 * 1000-row cap returns a silent partial page); a missing ratings table means
 * nothing is rated.
 */
const JOURNEY_MASTERED_RATINGS = new Set(['fully_understood', 'long_term_memory']);
const JOURNEY_RATING_WEIGHT = {
  knowledge_gap: 0, lucky_guess: 0.25, somewhat_know: 0.5,
  careless_miss: 0.75, fully_understood: 1, long_term_memory: 1,
};
async function journeyRatingMasteryByLevel(userId, levelIds, track) {
  const out = {};
  if (!userId || !levelIds.length) return out;
  const rows = [];
  const PAGE = 1000;
  for (let from = 0; ; from += PAGE) {
    let q = supabase.from('journey_questions').select('id, level_id').in('level_id', levelIds);
    if (hasJourneyRetirement) q = q.is('retired_at', null);
    if (hasJourneyBonus) q = q.eq('is_bonus', false);
    if (journeyTrackReady()) q = q.eq('track', track);
    let { data, error } = await q.range(from, from + PAGE - 1);
    if (error && isMissingColumn(error, 'track')) {
      journeyTrackMissing('rating mastery');
      let untracked = supabase.from('journey_questions').select('id, level_id').in('level_id', levelIds);
      if (hasJourneyRetirement) untracked = untracked.is('retired_at', null);
      if (hasJourneyBonus) untracked = untracked.eq('is_bonus', false);
      ({ data, error } = await untracked.range(from, from + PAGE - 1));
    }
    if (error) { console.warn('[journey] rating mastery unavailable —', error.message); return out; }
    rows.push(...(data || []));
    if (!data || data.length < PAGE) break;
  }
  const ratings = await journeyRatingsFor(userId, rows.map(r => r.id));
  for (const r of rows) {
    const m = (out[r.level_id] ||= { mastered: 0, total: 0, rated: 0, scoreSum: 0 });
    m.total += 1;
    const w = JOURNEY_RATING_WEIGHT[ratings[r.id]];
    if (w !== undefined) { m.rated += 1; m.scoreSum += w; }
    if (JOURNEY_MASTERED_RATINGS.has(ratings[r.id])) m.mastered += 1;
  }
  return out;
}

/**
 * @param open  Free practice: report every level, boss and the ultimate as
 *              unlocked. The player asked for the map without its gates —
 *              they are still computed (progress, completion and the bonus
 *              threshold all keep working), the chain just stops deciding
 *              what may be tapped.
 */
async function buildJourneyPath(userId, subject, track = 'full', { open = false } = {}) {
  const [chaptersRes, progressRes, ultBossRes] = await Promise.all([
    supabase.from('journey_chapters').select('*').eq('subject', subject)
      .order('sort_order', { ascending: true }).order('name', { ascending: true }),
    supabase.from('journey_progress').select('*')
      .eq('user_id', userId).eq('subject', subject),
    // 'ultimate' is the one boss_key reused across subjects, so it stays
    // subject-scoped. head+exact returns a count with no rows, so the
    // PostgREST max-rows cap cannot truncate it.
    supabase.from('boss_questions').select('*', { count: 'exact', head: true })
      .eq('subject', subject).eq('boss_key', 'ultimate'),
  ]);
  // Journey tables may not be migrated yet — degrade to an empty path
  if (chaptersRes.error) {
    console.warn('[journey] journey_chapters unavailable —', chaptersRes.error.message);
  }
  const chapterRows = chaptersRes.error ? [] : (chaptersRes.data || []);
  const progress    = progressRes.error ? [] : (progressRes.data || []);

  // This user's self-rated confidence per level, folded into the same payload
  // rather than a second request from the map. Missing table degrades to "none
  // rated", which renders exactly as it did before the feature existed.
  const confidenceByLevel = {};
  if (shouldTryJourneyConfidence()) {
    const { data, error } = await supabase
      .from('journey_level_confidence')
      .select('level_key, confidence')
      .eq('user_id', userId)
      .eq('subject', subject);
    if (error) noteJourneyConfidenceMissing();
    else {
      hasJourneyConfidence = true;
      for (const row of data || []) confidenceByLevel[row.level_key] = row.confidence;
    }
  }
  const bossCounts  = {};
  if (ultBossRes.error) {
    console.warn('[journey] ultimate boss count unavailable —', ultBossRes.error.message);
  } else if (ultBossRes.count) {
    bossCounts['ultimate'] = ultBossRes.count;
  }

  // Levels for all chapters, then per-level question counts
  let levelRows = [];
  const levelQCounts = {};
  const levelBonusCounts = {};
  const levelVideos = {};
  if (chapterRows.length > 0) {
    // Levels, plus chapter-boss counts — independent, so fetched together.
    // 'chapter:{uuid}' boss keys are globally unique, so the RPC needs no subject.
    const [lvRes, bcRes] = await Promise.all([
      supabase.from('journey_levels').select('*')
        .in('chapter_id', chapterRows.map(c => c.id))
        .order('sort_order', { ascending: true }).order('name', { ascending: true }),
      supabase.rpc('get_boss_question_counts', {
        p_boss_keys: chapterRows.map(c => `chapter:${c.id}`),
      }),
    ]);
    if (lvRes.error) {
      console.warn('[journey] journey_levels unavailable —', lvRes.error.message);
    } else {
      levelRows = lvRes.data || [];
    }
    if (bcRes.error) {
      console.warn('[journey] get_boss_question_counts failed —', bcRes.error.message);
    } else {
      for (const b of (bcRes.data || [])) bossCounts[b.boss_key] = b.question_count;
    }
    if (levelRows.length > 0) {
      // Counted inside Postgres. The previous .select('level_id').in(...) was
      // capped by PostgREST's max-rows (1000), so once a subject's question total
      // crossed the cap whole levels silently reported 0 and rendered unplayable.
      const { data: qcData, error: qcErr } = await supabase.rpc('get_journey_question_counts', {
        p_level_ids: levelRows.map(l => l.id),
      });
      if (qcErr) {
        console.warn('[journey] get_journey_question_counts failed —', qcErr.message);
      } else {
        // Levels with zero questions are absent here; the `|| 0` below covers them.
        for (const r of (qcData || [])) levelQCounts[r.level_id] = r.question_count;
      }

      // The RPC counts a level's questions whatever track they are on, so
      // the two tracks are separated by subtraction: rapid is counted
      // directly (it is small), and full is everything else. Exact, and it
      // needs no second RPC — which matters, because the one above exists
      // precisely to dodge a row cap that a direct count of the full set
      // would hit.
      const rapidCounts = await rapidCountsByLevel(levelRows.map(l => l.id));
      for (const l of levelRows) {
        const rapid = rapidCounts[l.id] || 0;
        levelQCounts[l.id] = track === JOURNEY_RAPID
          ? rapid
          : Math.max(0, (levelQCounts[l.id] || 0) - rapid);
      }

      // Same RPC shape, is_bonus-filtered. A missing function or missing
      // is_bonus column (migration not run) both degrade to "no bonus
      // questions anywhere" — the bonus button simply doesn't appear, rather
      // than erroring the whole path.
      const { data: bnData, error: bnErr } = await supabase.rpc('get_journey_bonus_counts', {
        p_level_ids: levelRows.map(l => l.id),
      });
      if (bnErr) {
        console.warn('[journey] get_journey_bonus_counts unavailable —', bnErr.message);
      } else {
        for (const r of (bnData || [])) levelBonusCounts[r.level_id] = r.question_count;
      }

      const { data: vidData, error: vidErr } = await supabase
        .from('journey_level_videos')
        .select('id, level_id, url, title')
        .in('level_id', levelRows.map(l => l.id))
        .order('sort_order', { ascending: true });
      if (vidErr) {
        console.warn('[journey] journey_level_videos unavailable —', vidErr.message);
      } else {
        for (const v of (vidData || [])) {
          (levelVideos[v.level_id] ||= []).push({ id: v.id, url: v.url, title: v.title });
        }
      }
    }
  }

  // Free practice: a level is done when all its questions are rated as known.
  const ratingMastery = open && levelRows.length
    ? await journeyRatingMasteryByLevel(userId, levelRows.map(l => l.id), track)
    : null;

  const progByKey = new Map(progress.map(p => [p.level_key, p]));
  // Every lookup goes through the track's own namespace, so the two ways
  // through a level never read each other's progress.
  const isDone = (key) => !!progByKey.get(journeyProgKey(track, key))?.completed_at;
  const best   = (key) => progByKey.get(journeyProgKey(track, key))?.best_score_pct || 0;

  const chapters = [];
  let allBossesSatisfied = true;

  for (const ch of chapterRows) {
    const members = levelRows.filter(l => l.chapter_id === ch.id);
    if (members.length === 0) continue; // empty chapters don't appear on the path

    // Every chapter's FIRST level (lowest sort_order) is ALWAYS unlocked — any
    // chapter can be started without completing prior chapters. Progression then
    // chains WITHIN the chapter only, so we reset the "previous level satisfied"
    // gate at each chapter boundary (it never carries across chapters).
    // TWO levels are playable at the frontier, not one: the gate looks two
    // levels back rather than one, so clearing level N opens N+1 AND N+2 (and
    // the first two levels of a chapter are open from the start). The chain is
    // otherwise unchanged, and the chapter boss still needs EVERY level done —
    // running one ahead skips nothing, it just removes the wait.
    let prev1 = true;   // level i-1 completed — vacuously true before the first
    let prev2 = true;   // level i-2 completed
    const levels = members.map(l => {
      const mastery = ratingMastery ? (ratingMastery[l.id] || { mastered: 0, total: 0, rated: 0, scoreSum: 0 }) : null;
      // Free practice: done = fully REVIEWED, every question given a rating.
      // Campaign: done = the pass mark was reached.
      const completed = mastery ? (mastery.total > 0 && mastery.rated === mastery.total) : isDone(l.id);
      // EITHER of the previous two, not exactly two back. Opening two levels
      // means they can be cleared out of order, and a strict two-back gate then
      // leaves a locked level stranded between two open ones (skip L1, clear
      // L2, and L3 locks while L4 opens).
      const unlocked  = open || completed || prev1 || prev2;
      prev2 = prev1;
      prev1 = completed;
      const bestPct = best(l.id);
      return {
        level_key: l.id,
        name: l.name,
        question_count: levelQCounts[l.id] || 0,
        completed,
        best_score_pct: bestPct,
        unlocked,
        videos: levelVideos[l.id] || [],   // recommended videos for the confirm screen
        // How to remember this level's content — a mnemonic, a rule of
        // thumb, whatever the author found works. Read with the rest of the
        // row (select('*')), so it appears the moment the column exists and
        // is simply null until then.
        memory_aid: l.memory_aid || null,
        // Bonus is earned on THIS level's own best score, independent of the
        // unlock chain above — a level can be bonus-eligible before or after
        // it gates the next one.
        bonus_question_count: track === JOURNEY_RAPID ? 0 : (levelBonusCounts[l.id] || 0),
        bonus_unlocked: bestPct > JOURNEY_BONUS_THRESHOLD_PCT,
        // Only meaningful once completed — the UI only offers it there.
        confidence: confidenceByLevel[l.id] || null,
        // Free practice only: how many of its questions are rated as known.
        // rating_score is the 0-1 knowledge score over the rated questions
        // (null until one is rated); rating_score_sum lets a chapter weight
        // its levels by how many questions each has rated.
        ...(mastery ? {
          rating_mastered: mastery.mastered,
          rating_total: mastery.total,
          rating_rated: mastery.rated,
          rating_score_sum: Math.round(mastery.scoreSum * 100) / 100,
          rating_score: mastery.rated ? Math.round((mastery.scoreSum / mastery.rated) * 100) / 100 : null,
        } : {}),
      };
    });

    const allLevelsDone = levels.every(l => l.completed);
    const bossKey       = `chapter:${ch.id}`;
    const levelKey      = `boss:${ch.id}`;
    const qCount        = bossCounts[bossKey] || 0;
    const completed     = isDone(levelKey);

    // A chapter has a boss when boss questions have been written for it, and
    // not otherwise. It used to have one always: with nothing behind it the
    // node still sat at the end of the map, locked until every level was
    // done and then marked BYPASSED, which is a wall and a shrug where there
    // should have been nothing at all. A chapter that wants one gets one by
    // having questions added under its boss key.
    const hasBoss = qCount > 0;

    // Nothing to clear is the same as cleared, for the ultimate's gate below:
    // a chapter with no boss must not hold it shut, but its levels still have
    // to be finished.
    const satisfied = hasBoss ? completed : allLevelsDone;

    chapters.push({
      chapter: { id: ch.id, name: ch.name },
      levels,
      boss: hasBoss ? {
        boss_key: bossKey,
        level_key: levelKey,
        question_count: qCount,
        completed,
        best_score_pct: best(levelKey),
        unlocked: open || allLevelsDone,
        // Kept, and always false: a boss that is here has questions. The
        // field stays so anything reading it keeps working.
        auto_skipped: false,
      } : null,
    });

    // Chapter-boss satisfaction still feeds the ULTIMATE boss gate (cross-chapter),
    // but no longer gates the next chapter's first level (each chapter's L1 is open).
    if (!satisfied) allBossesSatisfied = false;
  }

  const ultQCount      = bossCounts['ultimate'] || 0;
  const ultCompleted   = isDone('boss:ultimate');
  const ultUnlocked    = chapters.length > 0 && (open || allBossesSatisfied);
  const ultAutoSkipped = ultQCount === 0 && ultUnlocked;

  // The same rule at the end of the subject: no ultimate questions, no
  // ultimate. Leaving a bypassed crown behind after removing every chapter
  // boss would be the same wall in a different hat. Mastery is unchanged —
  // it already counted an ultimate with nothing behind it as satisfied.
  const ultimate = ultQCount > 0 ? {
    boss_key: 'ultimate',
    level_key: 'boss:ultimate',
    question_count: ultQCount,
    completed: ultCompleted,
    best_score_pct: best('boss:ultimate'),
    unlocked: ultUnlocked,
    auto_skipped: false,
  } : null;

  return {
    subject,
    threshold: Number(gameSettings.journeyThreshold) || 50,
    bonus_threshold: JOURNEY_BONUS_THRESHOLD_PCT,
    chapters,
    ultimate,
    mastery: ultCompleted || ultAutoSkipped,
  };
}

/**
 * PUT /api/journey/confidence  { subject, level_key, confidence }
 *
 * How well the student feels they know a level they have already completed.
 * Purely descriptive: it colours the node on the map so weak areas stand out
 * for revision. It does NOT touch progress, unlocks, mastery or scoring —
 * nothing here can advance the journey.
 *
 * A null/empty confidence clears the rating.
 */
app.put('/api/journey/confidence', requireAuth, async (req, res) => {
  const subject   = (req.body?.subject ?? '').toString().trim();
  const levelKey  = (req.body?.level_key ?? '').toString().trim();
  const raw       = (req.body?.confidence ?? '').toString().trim();
  if (!subject || !levelKey) return res.status(400).json({ error: 'subject and level_key required' });
  if (raw && !JOURNEY_CONFIDENCE.includes(raw)) {
    return res.status(400).json({ error: `confidence must be one of: ${JOURNEY_CONFIDENCE.join(', ')}` });
  }
  if (!supabase) return res.json({ ok: false });
  // Setting one is worth a real probe — it is the action that would otherwise
  // look silently broken right after the migration is run.
  if (!shouldTryJourneyConfidence(true)) return res.json({ ok: false, needs_migration: true });

  try {
    if (!raw) {
      const { error } = await supabase.from('journey_level_confidence')
        .delete().eq('user_id', req.userId).eq('level_key', levelKey);
      if (error) throw error;
      hasJourneyConfidence = true;
      return res.json({ ok: true, confidence: null });
    }
    const { error } = await supabase.from('journey_level_confidence').upsert({
      user_id: req.userId,
      subject,
      level_key: levelKey,
      confidence: raw,
      updated_at: new Date().toISOString(),
    }, { onConflict: 'user_id,level_key' });
    if (error) throw error;
    hasJourneyConfidence = true;
    res.json({ ok: true, confidence: raw });
  } catch (err) {
    if (isMissingTable(err, 'journey_level_confidence') || isMissingColumn(err)) {
      noteJourneyConfidenceMissing();
      return res.json({ ok: false, needs_migration: true });
    }
    console.warn('[journey confidence] failed —', err.message);
    res.json({ ok: false });
  }
});

/**
 * GET /api/journey/progress-summary
 *
 * Levels completed / levels total for EVERY subject at once, for the subject
 * picker's progress bars: { subjects: { biochemistry: { done, total }, ... } }.
 *
 * MUST stay registered ABOVE /api/journey/:subject — that route would otherwise
 * match this path first and go hunting for a subject called "progress-summary".
 *
 * Deliberately not sixteen buildJourneyPath calls: that is dozens of queries for
 * a screen needing two numbers per subject, on an account that has already been
 * knocked over by egress once. Three queries here, and chapters/levels/progress
 * are PAGED rather than scanned, so PostgREST's 1000-row cap cannot silently
 * undercount a large journey — the same cap that once made whole levels report
 * zero questions.
 *
 * Counts LEVELS only. Bosses would need their question counts to know which are
 * auto-skipped, which is the expensive half of the path build — so the picker
 * says "levels" and the pathway screen keeps its fuller node count.
 */
app.get('/api/journey/progress-summary', requireAuth, async (req, res) => {
  if (!supabase) return res.json({ subjects: {} });
  const pageAll = async (build) => {
    const rows = [];
    const SIZE = 1000;
    for (let from = 0; ; from += SIZE) {
      const { data, error } = await build().range(from, from + SIZE - 1);
      if (error) throw error;
      const batch = data || [];
      rows.push(...batch);
      if (batch.length < SIZE) break;
    }
    return rows;
  };
  try {
    const [chapters, levels, progress] = await Promise.all([
      pageAll(() => supabase.from('journey_chapters').select('id, subject')),
      pageAll(() => supabase.from('journey_levels').select('id, chapter_id')),
      pageAll(() => supabase.from('journey_progress')
        .select('level_key, completed_at').eq('user_id', req.userId)),
    ]);

    const subjectOf = new Map(chapters.map(c => [c.id, c.subject]));
    // Boss rows key as 'boss:...', which matches no level id, so they drop out
    // of this on their own.
    const doneKeys = new Set(progress.filter(r => r.completed_at).map(r => r.level_key));

    const subjects = {};
    for (const l of levels) {
      const subj = subjectOf.get(l.chapter_id);
      if (!subj) continue;   // level orphaned by a deleted chapter
      const entry = (subjects[subj] ||= { done: 0, total: 0 });
      entry.total += 1;
      if (doneKeys.has(l.id)) entry.done += 1;
    }
    res.json({ subjects });
  } catch (err) {
    // The picker is perfectly usable without bars — never take the screen down
    // for a decoration.
    console.warn('[/api/journey/progress-summary] failed —', err.message);
    res.json({ subjects: {} });
  }
});

/**
 * Every question in one subject, for the "practise what I keep getting
 * wrong" runs — a level id is too small a unit for that.
 *
 * Shared by the summary and the run below so the count on the button and the
 * questions behind it can never come from different pools. Returns rows with
 * the fields the solo wire shape needs, paged, with the same retirement,
 * bonus and track guards the level route applies.
 */
async function journeySubjectQuestions(subject, track) {
  const { data: chs, error: chErr } = await supabase
    .from('journey_chapters').select('id').eq('subject', subject);
  if (chErr) throw chErr;
  const chapterIds = (chs || []).map(c => c.id);
  if (!chapterIds.length) return [];

  const { data: lv, error: lvErr } = await supabase
    .from('journey_levels').select('id').in('chapter_id', chapterIds);
  if (lvErr) throw lvErr;
  const levelIds = (lv || []).map(l => l.id);
  if (!levelIds.length) return [];

  const out = [];
  const PAGE = 1000;
  for (let from = 0; ; from += PAGE) {
    let q = supabase.from('journey_questions').select('*').in('level_id', levelIds);
    if (hasJourneyRetirement) q = q.is('retired_at', null);
    if (hasJourneyBonus) q = q.eq('is_bonus', false);
    if (journeyTrackReady()) q = q.eq('track', track);
    let { data, error } = await q.range(from, from + PAGE - 1);
    if (error && isMissingColumn(error, 'track')) {
      journeyTrackMissing('subject practice');
      let untracked = supabase.from('journey_questions').select('*').in('level_id', levelIds);
      if (hasJourneyRetirement) untracked = untracked.is('retired_at', null);
      if (hasJourneyBonus) untracked = untracked.eq('is_bonus', false);
      ({ data, error } = await untracked.range(from, from + PAGE - 1));
    }
    if (error) throw error;
    out.push(...(data || []));
    if (!data || data.length < PAGE) return out;
  }
}

/**
 * GET /api/journey/rating-summary?subject=&track=
 *
 * How this player has rated the WHOLE subject, bucket by bucket, so free
 * practice can offer "my 48 Knowledge Gaps across Cardiology" without first
 * opening a level.
 */
app.get('/api/journey/rating-summary', requireAuth, async (req, res) => {
  const empty = { counts: {}, total: 0, rated: 0 };
  if (!supabase) return res.json(empty);
  const { subject } = req.query;
  if (!subject) return res.status(400).json({ error: 'subject required', ...empty });
  const track = journeyTrackOf(req.query.track);
  try {
    const rows = await journeySubjectQuestions(subject, track);
    const ratings = await journeyRatingsFor(req.userId, rows.map(r => r.id));
    const counts = {};
    for (const r of rows) {
      const key = ratings[r.id] || 'unrated';
      counts[key] = (counts[key] || 0) + 1;
    }
    res.json({ counts, total: rows.length, rated: rows.length - (counts.unrated || 0) });
  } catch (err) {
    console.warn('[/api/journey/rating-summary] unavailable —', err.message);
    res.json(empty);
  }
});

/**
 * GET /api/journey/practice?subject=&track=&rating=&limit=
 *
 * A run drawn from the whole subject rather than one level, filtered to one
 * of the player's own ratings. Shuffled and capped, because "every Knowledge
 * Gap in Cardiology" can be hundreds of questions and a run nobody finishes
 * teaches nothing.
 */
app.get('/api/journey/practice', requireAuth, async (req, res) => {
  if (!supabase) return res.json({ questions: [] });
  const { subject } = req.query;
  if (!subject) return res.status(400).json({ error: 'subject required', questions: [] });
  const track = journeyTrackOf(req.query.track);
  const wantRating = JOURNEY_RATING_FILTERS.includes(req.query.rating) ? req.query.rating : null;
  const limit = Math.min(60, Math.max(5, Number(req.query.limit) || 20));
  try {
    let rows = await journeySubjectQuestions(subject, track);
    if (wantRating) {
      const ratings = await journeyRatingsFor(req.userId, rows.map(r => r.id));
      rows = rows.filter(r => (ratings[r.id] || 'unrated') === wantRating);
    }
    if (!rows.length) {
      return res.json({
        questions: [], empty: true,
        message: wantRating
          ? 'Nothing in this subject is rated that way yet.'
          : 'No questions authored for this subject yet.',
      });
    }
    const questions = shuffle(rows).slice(0, limit).map(q => ({
      id: q.id,
      question: q.question,
      options: q.options,
      correct: q.correct,
      explanation: q.explanation || '',
      why_others_wrong: q.why_others_wrong || null,
      image_url: q.image_url || null,
      explanation_image_url: q.explanation_image_url || null,
      explanation_images: normalizeExplanationImages(q),
      option_images: normalizeOptionImages(q),
      stem_images: normalizeStemImages(q),
      stem_audio_url: q.stem_audio_url || null,
    }));
    res.json({ questions, empty: false, pool: rows.length });
  } catch (err) {
    console.warn('[/api/journey/practice] unavailable —', err.message);
    res.json({ questions: [] });
  }
});

/**
 * GET /api/journey/level-ratings?level_id=&track=
 *
 * How this player has rated the questions in one level, counted per bucket,
 * so the level card can offer "just my Knowledge Gaps (4)" and leave out the
 * buckets that would start an empty run.
 */
app.get('/api/journey/level-ratings', requireAuth, async (req, res) => {
  const empty = { counts: {}, total: 0, rated: 0 };
  if (!supabase) return res.json(empty);
  const { level_id } = req.query;
  if (!level_id) return res.status(400).json({ error: 'level_id required', ...empty });
  const track = journeyTrackOf(req.query.track);
  try {
    // Same guards as the questions route: this must count exactly the pool a
    // run would draw from, or the numbers on the card promise questions the
    // run cannot serve.
    let q = supabase.from('journey_questions').select('id').eq('level_id', level_id);
    if (hasJourneyRetirement) q = q.is('retired_at', null);
    if (hasJourneyBonus) q = q.eq('is_bonus', false);
    if (journeyTrackReady()) q = q.eq('track', track);
    let { data, error } = await q;
    if (error && isMissingColumn(error, 'track')) {
      journeyTrackMissing('level ratings');
      let untracked = supabase.from('journey_questions').select('id').eq('level_id', level_id);
      if (hasJourneyRetirement) untracked = untracked.is('retired_at', null);
      if (hasJourneyBonus) untracked = untracked.eq('is_bonus', false);
      ({ data, error } = await untracked);
    }
    if (error) throw error;
    const ids = (data || []).map(r => r.id);
    const ratings = await journeyRatingsFor(req.userId, ids);
    const counts = {};
    for (const id of ids) {
      const key = ratings[id] || 'unrated';
      counts[key] = (counts[key] || 0) + 1;
    }
    res.json({ counts, total: ids.length, rated: ids.length - (counts.unrated || 0) });
  } catch (err) {
    console.warn('[/api/journey/level-ratings] unavailable —', err.message);
    res.json(empty);
  }
});

app.get('/api/journey/:subject', requireAuth, async (req, res) => {
  if (!supabase) return res.json({ subject: req.params.subject, threshold: 50, chapters: [], ultimate: null, mastery: false });
  try {
    const path = await buildJourneyPath(req.userId, req.params.subject, journeyTrackOf(req.query.track), { open: req.query.open === '1' });
    res.json(path);
  } catch (err) {
    console.error('[/api/journey] error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// Player-facing labels for the two boss node types. Mirrors the client strings
// (JourneyMode.jsx confirm sheet) so the activity log reads the same as the map.
const JOURNEY_CHAPTER_BOSS_LABEL = '💀 Chapter Boss';
const JOURNEY_ULTIMATE_BOSS_LABEL = '👑 Ultimate Boss';

// Resolve a level_key to { chapterName, levelName } using the path that this
// request already built — no extra queries. level_key is one of:
//   'boss:ultimate'      → no chapter exists; there is no reliable server-side
//                          subject display name (the journey subject labels live
//                          in client/src/journeySubjects.js and 11 of 18 ids are
//                          absent from the subjects table), so chapter stays NULL.
//   'boss:{chapter_id}'  → that chapter's name + the chapter-boss label.
//   '{journey_levels.id}'→ the level's own name + its parent chapter's name.
// Unresolvable keys yield nulls rather than invented text.
function resolveJourneyNames(path, level_key) {
  if (level_key === 'boss:ultimate') {
    return { chapterName: null, levelName: JOURNEY_ULTIMATE_BOSS_LABEL };
  }
  const chapters = path?.chapters || [];
  if (level_key.startsWith('boss:')) {
    const chapterId = level_key.slice('boss:'.length);
    const hit = chapters.find(c => c.chapter?.id === chapterId);
    return { chapterName: hit?.chapter?.name || null, levelName: JOURNEY_CHAPTER_BOSS_LABEL };
  }
  for (const c of chapters) {
    const lvl = (c.levels || []).find(l => l.level_key === level_key);
    if (lvl) return { chapterName: c.chapter?.name || null, levelName: lvl.name || null };
  }
  return { chapterName: null, levelName: null };
}

// Client-reported active seconds for a session. Absent/malformed never fails the
// request — the progress write matters more than the activity row.
function sanitizeSessionSeconds(raw) {
  const n = Number(raw);
  if (!Number.isFinite(n) || n < 0) return 0;
  return Math.min(Math.round(n), 86400); // one day ceiling
}

app.post('/api/journey/complete', requireAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const { subject, level_key, score_pct } = req.body;
  if (!subject || !level_key || !Number.isFinite(score_pct)) {
    return res.status(400).json({ error: 'subject, level_key and numeric score_pct required' });
  }
  // Which way through this was. The client is handed the real level id as
  // its level_key — so that videos, notes and the rest stay keyed by it —
  // and the namespacing happens here, on the way into journey_progress.
  const track   = journeyTrackOf(req.body?.track);
  const progKey = journeyProgKey(track, level_key);
  const pct       = Math.max(0, Math.min(100, Math.round(score_pct)));
  const threshold = Number(gameSettings.journeyThreshold) || 50;
  const seconds   = sanitizeSessionSeconds(req.body?.seconds);
  try {
    const { data: existing } = await supabase.from('journey_progress').select('*')
      .eq('user_id', req.userId).eq('subject', subject).eq('level_key', progKey)
      .maybeSingle();
    // Idempotent: best score only ever rises; completed_at sticks once earned
    const { error } = await supabase.from('journey_progress').upsert({
      user_id: req.userId,
      subject,
      level_key: progKey,
      best_score_pct: Math.max(existing?.best_score_pct || 0, pct),
      completed_at: existing?.completed_at || (pct >= threshold ? new Date().toISOString() : null),
    }, { onConflict: 'user_id,subject,level_key' });
    if (error) throw error;
    const path = await buildJourneyPath(req.userId, subject, track, { open: req.body?.open === true });

    // ── Per-attempt activity log (Phase 2) ─────────────────────────────────
    // Additive: journey_progress above keeps only the best score, so a failed or
    // lower-scoring attempt leaves no trace there. This row records EVERY
    // completion, pass or fail (this endpoint fires on both).
    // Names come from `path`, already in memory — no extra queries.
    // Journey has no real session start timestamp, so started_at is DERIVED as
    // ended_at - duration_seconds. It is an approximation of when play began,
    // accurate only insofar as the client's active-seconds total is.
    // Isolated try/catch + explicit error check: supabase-js resolves with
    // { error } rather than throwing, and a failure here must never cost the
    // player their progress upsert.
    try {
      const { chapterName, levelName } = resolveJourneyNames(path, level_key);
      const endedAt   = new Date();
      const startedAt = new Date(endedAt.getTime() - seconds * 1000);
      // Through sessionWrite, like every other mode's row: the question
      // count was missing from Journey sessions entirely, so a morning of
      // Journey levels added nothing to the day's "questions answered".
      const { error: actErr } = await sessionWrite({
        user_id:              req.userId,   // requireAuth guarantees a real user
        game_mode:            'journey',
        questions_answered:   sanitizeQuestionCount(req.body?.questions),
        subject,
        journey_chapter_name: chapterName,
        journey_level_name:   levelName,
        outcome_type:         'score_pct',  // percentage model, no winner
        score_pct:            pct,
        is_win:               null,
        duration_seconds:     seconds,
        started_at:           startedAt.toISOString(),
        ended_at:             endedAt.toISOString(),
      }, r => supabase.from('activity_sessions').insert(r));
      if (actErr) console.error('[activity_sessions] journey insert failed —', actErr.message);
    } catch (actEx) {
      console.error('[activity_sessions] journey insert threw —', actEx.message);
    }

    res.json({ passed: pct >= threshold, score_pct: pct, ...path });
  } catch (err) {
    console.error('[/api/journey/complete] error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

/**
 * What this player has said about these questions, as question_id -> rating.
 *
 * Paged, for the same reason the rapid tally is: PostgREST returns the first
 * 1000 rows and no error, and a half-read map here would quietly drop
 * questions out of a "just my Knowledge Gaps" run.
 *
 * Returns {} when the table has not been created yet (the ratings migration
 * is manual), so every caller degrades to "nothing is rated" rather than
 * failing the request that was really about questions.
 */
async function journeyRatingsFor(userId, questionIds) {
  const map = {};
  if (!userId || !questionIds.length) return map;
  // The player's OWN ratings, filtered here — never .in(question_id, ...).
  // A whole subject is hundreds of UUIDs, and .in() puts every one of them in
  // the request URL: past the URL limit the read failed, this returned {} and
  // the free-practice map showed "0 reviewed" for questions the player had
  // rated. One player's ratings are bounded by what they have rated, and are
  // paged here like every other read.
  const wanted = new Set(questionIds);
  const PAGE = 1000;
  for (let from = 0; ; from += PAGE) {
    const { data, error } = await supabase
      .from('journey_question_ratings')
      .select('question_id, rating')
      .eq('user_id', userId)
      .order('question_id', { ascending: true })
      .range(from, from + PAGE - 1);
    if (error) {
      if (!isMissingTable(error, 'journey_question_ratings')) {
        console.warn('[journey] ratings unavailable —', error.message);
      }
      return map;
    }
    for (const r of data || []) if (wanted.has(r.question_id)) map[r.question_id] = r.rating;
    if (!data || data.length < PAGE) return map;
  }
}

/** The buckets a player can ask for. 'unrated' is the questions never judged. */
const JOURNEY_RATING_FILTERS = [...MEDWORLD_RATINGS, 'unrated'];

// Public level questions in the exact solo wire shape (client-judged).
// optionalAuth: public as ever, but a signed-in player can narrow the run to
// the questions they rated a given way (?rating=knowledge_gap).
app.get('/api/journey-questions', optionalAuth, async (req, res) => {
  if (!supabase) return res.json({ questions: [] });
  const { level_id } = req.query;
  if (!level_id) return res.status(400).json({ error: 'level_id required', questions: [] });
  const sequential = req.query.order === 'sequential';
  // Bonus is a SEPARATE, exclusive pool: normal play (bonus=false/absent) never
  // shows a question tagged is_bonus, and a bonus round shows ONLY those — a
  // player who earned the bonus round wants the bonus content, not the level
  // they already just played reshuffled in with it.
  const wantBonus = req.query.bonus === '1';
  // Which way through. 'full' is every question written before tracks
  // existed, so an absent or unknown value serves the Journey exactly as it
  // always was.
  const track = journeyTrackOf(req.query.track);
  // Once a request has proven is_bonus missing, EVERY later bonus request must
  // keep returning empty — not just the one that discovered it. Falling
  // through to "query without the flag" here would serve the level's normal
  // questions as if they were the exclusive bonus pool.
  if (wantBonus && !hasJourneyBonus) {
    return res.json({ questions: [], empty: true, message: 'No bonus questions authored for this level yet.' });
  }
  try {
    // Same deploy-order safety as the main bank: an unknown column fails the
    // WHOLE select, which would silently empty a live level. Retry without
    // that filter on that specific failure and remember it, rather than
    // erroring every request until the migration runs.
    let query = supabase.from('journey_questions').select('*').eq('level_id', level_id);
    if (hasJourneyRetirement) query = query.is('retired_at', null);
    if (hasJourneyBonus) query = query.eq('is_bonus', wantBonus);
    // Same deploy-order safety as the two flags above: filtered only where
    // the column is known to exist, and the whole Journey falls back to one
    // undivided set until the migration runs.
    if (journeyTrackReady()) query = query.eq('track', track);
    let { data, error } = await query.order('sort_order', { ascending: true }).order('created_at', { ascending: true });
    if (error && isMissingColumn(error, 'track')) {
      journeyTrackMissing('level questions');
      let untracked = supabase.from('journey_questions').select('*').eq('level_id', level_id);
      if (hasJourneyRetirement) untracked = untracked.is('retired_at', null);
      if (hasJourneyBonus) untracked = untracked.eq('is_bonus', wantBonus);
      ({ data, error } = await untracked
        .order('sort_order', { ascending: true }).order('created_at', { ascending: true }));
    }
    if (error && isMissingColumn(error)) {
      hasJourneyBonus = false;
      // A bonus round with no is_bonus column has no bonus content to serve —
      // return empty rather than falling back to "everything" (that would
      // leak the whole level into what is supposed to be an exclusive pool).
      // A NORMAL fetch falls back to unfiltered, matching today's behaviour.
      if (wantBonus) return res.json({ questions: [], empty: true, message: 'No bonus questions authored for this level yet.' });
      let fallback = supabase.from('journey_questions').select('*').eq('level_id', level_id);
      if (hasJourneyRetirement) fallback = fallback.is('retired_at', null);
      ({ data, error } = await fallback.order('sort_order', { ascending: true }).order('created_at', { ascending: true }));
    }
    if (error) throw error;

    // "Just the ones I called a Knowledge Gap." Applied AFTER the pool is
    // built, so it narrows exactly what a normal run would have served and
    // inherits the retirement, bonus and track guards above rather than
    // restating them. Ignored for signed-out players, who have no ratings.
    const wantRating = JOURNEY_RATING_FILTERS.includes(req.query.rating) ? req.query.rating : null;
    if (wantRating && req.userId) {
      const ratings = await journeyRatingsFor(req.userId, (data || []).map(q => q.id));
      data = (data || []).filter(q => (ratings[q.id] || 'unrated') === wantRating);
      if (data.length === 0) {
        return res.json({
          questions: [], empty: true,
          message: wantRating === 'unrated'
            ? 'You have rated every question in this level.'
            : 'No questions in this level are rated that way yet.',
        });
      }
    }

    const questions = (data || []).map(q => ({
      id: q.id,
      question: q.question,
      options: q.options,
      correct: q.correct,
      explanation: q.explanation || '',
      why_others_wrong: q.why_others_wrong || null,
      image_url: q.image_url || null,
      explanation_image_url: q.explanation_image_url || null,
      explanation_images: normalizeExplanationImages(q),
      // Journey and boss questions get picture options too: the column is on
      // all three tables and the image endpoint writes to whichever table the
      // run is reading from, so leaving it out here would save a picture that
      // never comes back.
      option_images: normalizeOptionImages(q),
      stem_images: normalizeStemImages(q),
      stem_audio_url: q.stem_audio_url || null,
    }));
    if (questions.length === 0) {
      return res.json({
        questions: [], empty: true,
        message: wantBonus ? 'No bonus questions authored for this level yet.' : 'No questions authored for this level yet.',
      });
    }
    // Player's choice (?order=sequential|random, default random — the long-standing
    // behaviour). Sequential serves them exactly as authored: the query above
    // already sorts by sort_order then created_at, so it just skips the shuffle.
    res.json({ questions: sequential ? questions : shuffle(questions), empty: false });
  } catch (err) {
    // Table may not exist yet (manual migration) — degrade to empty list
    console.warn('[/api/journey-questions] unavailable, returning questions: [] —', err.message);
    res.json({ questions: [] });
  }
});

// Public boss questions in the exact solo wire shape (client-judged, like /api/questions)
app.get('/api/boss-questions', async (req, res) => {
  if (!supabase) return res.json({ questions: [] });
  const { subject, boss_key } = req.query;
  if (!subject || !boss_key) return res.status(400).json({ error: 'subject and boss_key required', questions: [] });
  const sequential = req.query.order === 'sequential';
  try {
    let query = supabase.from('boss_questions').select('*').eq('subject', subject).eq('boss_key', boss_key);
    if (hasBossRetirement) query = query.is('retired_at', null);
    let { data, error } = await query.order('sort_order', { ascending: true }).order('created_at', { ascending: true });
    if (error && isMissingColumn(error)) {
      hasBossRetirement = false;
      ({ data, error } = await supabase.from('boss_questions').select('*').eq('subject', subject).eq('boss_key', boss_key)
        .order('sort_order', { ascending: true }).order('created_at', { ascending: true }));
    }
    if (error) throw error;
    const questions = (data || []).map(q => ({
      id: q.id,
      question: q.question,
      options: q.options,
      correct: q.correct,
      explanation: q.explanation || '',
      why_others_wrong: q.why_others_wrong || null,
      image_url: q.image_url || null,
      explanation_image_url: q.explanation_image_url || null,
      explanation_images: normalizeExplanationImages(q),
      // Journey and boss questions get picture options too: the column is on
      // all three tables and the image endpoint writes to whichever table the
      // run is reading from, so leaving it out here would save a picture that
      // never comes back.
      option_images: normalizeOptionImages(q),
    }));
    if (questions.length === 0) {
      return res.json({ questions: [], empty: true, message: 'No boss questions authored yet.' });
    }
    // Same player choice as levels — bosses are part of the same run.
    res.json({ questions: sequential ? questions : shuffle(questions), empty: false });
  } catch (err) {
    // Table may not exist yet (manual migration) — degrade to empty list
    console.warn('[/api/boss-questions] unavailable, returning questions: [] —', err.message);
    res.json({ questions: [] });
  }
});

// ── Announcements API ─────────────────────────────────────────────────────────

const WELCOME_ANNOUNCEMENT = {
  id: 'welcome-default',
  title: 'Welcome to Med Royale! 🏥',
  message: 'Welcome to Med Royale - the most fun way to prepare for your medical exams. We are just getting started and have big plans ahead. Good luck on your journey to becoming a doctor. Study hard, play hard!',
  category: 'Update',
  pinned: true,
  urgent: false,
  created_at: new Date().toISOString(),
};

// Public endpoint to get game settings (for checking hard mode availability, etc.)
app.get('/api/game-settings', async (req, res) => {
  console.log('[/api/game-settings] Request received');
  try {
    // Try to fetch fresh from Supabase first
    if (supabase) {
      const { data, error } = await supabase.from('game_settings').select('*');
      if (error) {
        console.error('[/api/game-settings] Supabase error:', error.message);
      } else if (data && data.length > 0) {
        const settings = {};
        data.forEach(row => {
          if (row.key && row.value !== undefined) {
            try {
              settings[row.key] = JSON.parse(row.value);
            } catch {
              settings[row.key] = row.value;
            }
          }
        });

        // Normalize keys: handle snake_case -> camelCase migration
        // Prefer camelCase; if both exist, camelCase wins
        if (settings.hard_mode_timer !== undefined && settings.hardModeTimer === undefined) {
          settings.hardModeTimer = settings.hard_mode_timer;
        }
        if (settings.hard_mode_explanation_time !== undefined && settings.hardModeExplanationTime === undefined) {
          settings.hardModeExplanationTime = settings.hard_mode_explanation_time;
        }

        console.log('[/api/game-settings] Returning', Object.keys(settings).length, 'settings from Supabase');
        console.log('[/api/game-settings] Hard mode settings:', {
          hardModeTimer: settings.hardModeTimer,
          hardModeExplanationTime: settings.hardModeExplanationTime
        });
        return res.json(settings);
      }
    }

    // Fallback to in-memory gameSettings
    console.log('[/api/game-settings] Returning', Object.keys(gameSettings).length, 'settings from memory');
    res.json(gameSettings);
  } catch (err) {
    console.error('[/api/game-settings] Error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/announcements', async (req, res) => {
  if (!supabase) return res.json({ announcements: [WELCOME_ANNOUNCEMENT] });
  try {
    const { data, error } = await supabase
      .from('announcements')
      .select('*')
      .order('pinned', { ascending: false })
      .order('created_at', { ascending: false });
    if (error) throw error;
    let list = data || [];
    if (list.length === 0) {
      const { data: inserted } = await supabase
        .from('announcements')
        .insert({ title: WELCOME_ANNOUNCEMENT.title, message: WELCOME_ANNOUNCEMENT.message, category: 'Update', pinned: true, urgent: false })
        .select().single();
      list = inserted ? [inserted] : [WELCOME_ANNOUNCEMENT];
    }
    res.json({ announcements: list });
  } catch (err) {
    console.error('[Announcements] GET error:', err.message);
    res.json({ announcements: [WELCOME_ANNOUNCEMENT] });
  }
});

// ── Notifications ──────────────────────────────────────────────────────────────
app.get('/api/notifications/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    // Use announcements table for notifications
    if (!supabase) return res.json([]);
    const { data } = await supabase
      .from('announcements')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(20);

    const notifications = (data || []).map(a => ({
      id: a.id,
      message: a.message || a.content || a.title,
      icon: '📢',
      read: false,
      time: new Date(a.created_at).toLocaleDateString()
    }));

    res.json(notifications);
  } catch(e) {
    console.error('[Notifications] GET error:', e.message);
    res.json([]);
  }
});

app.post('/api/notifications/:userId/read-all', async (req, res) => {
  // Placeholder for marking all as read
  res.json({ success: true });
});

app.post('/admin/announcements', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Database not configured.' });
  const { title, message, category, pinned, urgent } = req.body;
  if (!title?.trim() || !message?.trim()) return res.status(400).json({ error: 'title and message are required.' });
  try {
    const { data, error } = await supabase
      .from('announcements')
      .insert({ title: title.trim(), message: message.trim(), category: category || 'Update', pinned: !!pinned, urgent: !!urgent })
      .select().single();
    if (error) throw error;
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/admin/announcements/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Database not configured.' });
  const { title, message, category, pinned, urgent } = req.body;
  try {
    const { data, error } = await supabase
      .from('announcements')
      .update({ title: title?.trim(), message: message?.trim(), category, pinned: !!pinned, urgent: !!urgent })
      .eq('id', req.params.id)
      .select().single();
    if (error) throw error;
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/admin/announcements/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Database not configured.' });
  try {
    const { error } = await supabase.from('announcements').delete().eq('id', req.params.id);
    if (error) throw error;
    res.json({ ok: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// ── Guide sections ─────────────────────────────────────────────────────────────
// Admin-authored content for the public /guide page. Same shape as the
// journey_chapters CRUD; video URLs go through the shared parseVideoUrl
// (YouTube/Vimeo). An unparseable link is kept as video_url with null
// type/embed_id — the admin can fix it later, the save never fails over it.

app.get('/api/guide-sections', async (req, res) => {
  if (!supabase) return res.json({ sections: [] });
  try {
    const { data, error } = await supabase
      .from('guide_sections')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: true });
    if (error) throw error;
    res.json({ sections: data || [] });
  } catch (err) {
    console.warn('[/api/guide-sections] unavailable, returning sections: [] —', err.message);
    res.json({ sections: [] });
  }
});

// video_url ('' or null clears the video) → { video_url, video_type, video_embed_id }
function guideVideoFields(video_url) {
  const url = typeof video_url === 'string' ? video_url.trim() : '';
  if (!url) return { video_url: null, video_type: null, video_embed_id: null };
  const parsed = parseVideoUrl(url);
  return {
    video_url:      url,
    video_type:     parsed?.video_type || null,
    video_embed_id: parsed?.embed_id   || null,
  };
}

app.post('/admin/guide-sections', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Database not configured.' });
  const { title, content, video_url, sort_order } = req.body;
  if (!title?.trim()) return res.status(400).json({ error: 'title is required.' });
  try {
    const { data, error } = await supabase
      .from('guide_sections')
      .insert({
        title:      title.trim(),
        content:    typeof content === 'string' ? content : '',
        sort_order: Number.isFinite(sort_order) ? sort_order : 0,
        ...guideVideoFields(video_url),
      })
      .select()
      .single();
    if (error) throw error;
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/admin/guide-sections/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Database not configured.' });
  const updates = {};
  if ('title' in req.body) {
    if (!req.body.title?.trim()) return res.status(400).json({ error: 'title is required.' });
    updates.title = req.body.title.trim();
  }
  if ('content' in req.body) updates.content = typeof req.body.content === 'string' ? req.body.content : '';
  if ('video_url' in req.body) Object.assign(updates, guideVideoFields(req.body.video_url));
  if (Number.isFinite(req.body.sort_order)) updates.sort_order = req.body.sort_order;
  if (Object.keys(updates).length === 0) return res.status(400).json({ error: 'nothing to update' });
  updates.updated_at = new Date().toISOString();
  try {
    const { data, error } = await supabase
      .from('guide_sections')
      .update(updates)
      .eq('id', req.params.id)
      .select()
      .single();
    if (error) throw error;
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/admin/guide-sections/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Database not configured.' });
  try {
    const { error } = await supabase.from('guide_sections').delete().eq('id', req.params.id);
    if (error) throw error;
    res.json({ ok: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// ── Health check ───────────────────────────────────────────────────────────────

// ── Stats endpoints ────────────────────────────────────────────────────────────

app.get('/api/stats/xp-history', requireAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Database not configured.' });
  try {
    const since = new Date();
    since.setDate(since.getDate() - 29);
    since.setHours(0, 0, 0, 0);

    const { data } = await supabase
      .from('game_history')
      .select('xp_earned, played_at')
      .eq('user_id', req.userId)
      .gte('played_at', since.toISOString());

    const days = [];
    for (let i = 29; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      days.push({ date: d.toISOString().slice(0, 10), xp: 0 });
    }
    (data || []).forEach(g => {
      const day = g.played_at ? g.played_at.slice(0, 10) : null;
      if (!day) return;
      const entry = days.find(d => d.date === day);
      if (entry) entry.xp += g.xp_earned || 0;
    });

    res.json({ days });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/stats/global', async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Database not configured.' });
  try {
    const [usersRes, histRes] = await Promise.all([
      supabase.from('users').select('games_played, games_won, tower_floor, tower_progress').gt('games_played', 0),
      supabase.from('game_history').select('correct_answers, total_questions'),
    ]);

    const users = usersRes.data || [];
    const hist  = histRes.data  || [];

    let totalC = 0, totalQ = 0;
    hist.forEach(g => { totalC += g.correct_answers || 0; totalQ += g.total_questions || 0; });
    const accuracy = totalQ > 0 ? Math.round((totalC / totalQ) * 100) : 50;

    let totalPlayed = 0, totalWon = 0, totalFloor = 0;
    users.forEach(u => {
      totalPlayed += u.games_played || 0;
      totalWon    += u.games_won    || 0;
      totalFloor  += u.tower_floor || u.tower_progress || 0;
    });
    const winRate  = totalPlayed > 0 ? Math.round((totalWon / totalPlayed) * 100) : 20;
    const avgFloor = users.length  > 0 ? Math.round(totalFloor / users.length) : 5;

    res.json({ accuracy, win_rate: winRate, tower_floor: avgFloor });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/', (req, res) => res.status(200).send('ok'));

// ══════════════════════════════════════════════════════════════════════════════
// QUEST PROGRESS HELPER
// ══════════════════════════════════════════════════════════════════════════════

async function updateQuestProgress(userId, action, value = 1) {
  if (!supabase) return [];
  const today = new Date().toISOString().split('T')[0];

  try {
    // Get today's quests
    const { data: dailyData } = await supabase
      .from('daily_quests')
      .select('quest_ids')
      .eq('date', today)
      .single();

    if (!dailyData?.quest_ids?.length) return [];

    // Get quest details
    const { data: quests } = await supabase
      .from('quests')
      .select('*')
      .in('id', dailyData.quest_ids);

    const actionToQuestType = {
      'play_game': 'play_games',
      'correct_answer': 'correct_answers',
      'win_battle_royale': 'win_battle_royale',
      'win_speed_race': 'win_speed_race',
      'tower_floor': 'tower_floors',
      'streak': 'streak',
      'game_mode': 'different_modes',
    };

    const questType = actionToQuestType[action];
    if (!questType) return [];

    const matchingQuests = (quests || []).filter(q => q.quest_type === questType);
    const newlyCompleted = [];

    for (const quest of matchingQuests) {
      // Get or create progress record
      let { data: progress } = await supabase
        .from('player_quest_progress')
        .select('*')
        .eq('user_id', userId)
        .eq('quest_id', quest.id)
        .eq('date', today)
        .single();

      if (!progress) {
        const { data: newProgress, error: npErr } = await supabase
          .from('player_quest_progress')
          .insert({ user_id: userId, quest_id: quest.id, date: today, current_progress: 0 })
          .select()
          .single();
        if (npErr) console.error('[db] player_quest_progress.insert failed —', npErr.message);
        progress = newProgress;
      }

      if (progress && !progress.completed) {
        const increment = value || 1;
        const newProgress = Math.min(progress.current_progress + increment, quest.target);
        const isComplete = newProgress >= quest.target;

        const updateData = {
          current_progress: newProgress,
          completed: isComplete,
        };
        if (isComplete) {
          updateData.completed_at = new Date().toISOString();
        }

        await logWrite('player_quest_progress.update (progress)', supabase
          .from('player_quest_progress')
          .update(updateData)
          .eq('id', progress.id));

        if (isComplete && !progress.completed) {
          newlyCompleted.push(quest);

          // Award rewards
          const { data: user } = await supabase
            .from('users')
            .select('coins, gems, xp')
            .eq('id', userId)
            .single();

          if (user) {
            await logWrite('users.update (quest reward coins/gems/xp)', supabase
              .from('users')
              .update({
                coins: (user.coins || 0) + (quest.coin_reward || 0),
                gems: (user.gems || 0) + (quest.gem_reward || 0),
                xp: (user.xp || 0) + (quest.xp_reward || 0),
              })
              .eq('id', userId));

            // Mark rewards as claimed. A silent failure here would leave the
            // quest re-claimable after a successful payout, so it must be logged.
            await logWrite('player_quest_progress.update (rewards_claimed)', supabase
              .from('player_quest_progress')
              .update({ rewards_claimed: true })
              .eq('user_id', userId)
              .eq('quest_id', quest.id)
              .eq('date', today));

            console.log(`[Quest] User ${userId} completed "${quest.name}" - awarded ${quest.coin_reward} coins, ${quest.gem_reward} gems, ${quest.xp_reward} XP`);
          }
        }
      }
    }

    return newlyCompleted;
  } catch (err) {
    console.error('[Quest] Progress update error:', err.message);
    return [];
  }
}

// ══════════════════════════════════════════════════════════════════════════════
// DAILY QUESTS SYSTEM
// ══════════════════════════════════════════════════════════════════════════════

// Get all quests (admin)
app.get('/admin/quests', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  try {
    const { data, error } = await supabase
      .from('quests')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    res.json({ quests: data || [] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create quest (admin)
app.post('/admin/quests', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const { name, description, icon, quest_type, target, coin_reward, gem_reward, xp_reward, difficulty, active, pinned_day } = req.body;
  if (!name || !quest_type || !target) {
    return res.status(400).json({ error: 'name, quest_type, and target are required' });
  }
  try {
    const { data, error } = await supabase
      .from('quests')
      .insert({
        name,
        description: description || '',
        icon: icon || '🎮',
        quest_type,
        target: parseInt(target) || 1,
        coin_reward: parseInt(coin_reward) || 0,
        gem_reward: parseInt(gem_reward) || 0,
        xp_reward: parseInt(xp_reward) || 0,
        difficulty: difficulty || 'easy',
        active: active !== false,
        pinned_day: pinned_day != null ? parseInt(pinned_day) : null,
      })
      .select()
      .single();
    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update quest (admin)
app.put('/admin/quests/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const { id } = req.params;
  const updates = {};
  const allowed = ['name', 'description', 'icon', 'quest_type', 'target', 'coin_reward', 'gem_reward', 'xp_reward', 'difficulty', 'active', 'pinned_day'];
  for (const key of allowed) {
    if (req.body[key] !== undefined) {
      if (['target', 'coin_reward', 'gem_reward', 'xp_reward', 'pinned_day'].includes(key)) {
        updates[key] = req.body[key] != null ? parseInt(req.body[key]) : null;
      } else {
        updates[key] = req.body[key];
      }
    }
  }
  try {
    const { data, error } = await supabase
      .from('quests')
      .update(updates)
      .eq('id', id)
      .select()
      .single();
    if (error) throw error;
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete quest (admin)
app.delete('/admin/quests/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  try {
    const { error } = await supabase.from('quests').delete().eq('id', req.params.id);
    if (error) throw error;
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get today's daily quests (public)
app.get('/api/daily-quests', async (req, res) => {
  if (!supabase) return res.json({ quests: [], date: new Date().toISOString().split('T')[0] });

  const today = new Date().toISOString().split('T')[0];

  try {
    // Check if we already have quests selected for today
    let { data: dailyData } = await supabase
      .from('daily_quests')
      .select('quest_ids')
      .eq('date', today)
      .single();

    let questIds = dailyData?.quest_ids;

    // If no quests for today, select 3 random active quests
    if (!questIds || questIds.length === 0) {
      // Get pinned quests for today's day of week (0=Sunday)
      const dayOfWeek = new Date().getDay();
      const { data: pinnedQuests } = await supabase
        .from('quests')
        .select('id')
        .eq('active', true)
        .eq('pinned_day', dayOfWeek);

      const pinnedIds = (pinnedQuests || []).map(q => q.id);

      // Get random quests to fill remaining slots
      const { data: activeQuests } = await supabase
        .from('quests')
        .select('id, difficulty')
        .eq('active', true)
        .is('pinned_day', null);

      // Try to get a mix of difficulties (easy and hard only)
      const easyQuests = (activeQuests || []).filter(q => q.difficulty === 'easy' || !q.difficulty);
      const hardQuests = (activeQuests || []).filter(q => q.difficulty === 'hard');

      // Shuffle arrays
      const shuffle = arr => arr.sort(() => Math.random() - 0.5);
      shuffle(easyQuests);
      shuffle(hardQuests);

      // Select quests: prefer mix of easy and hard (or fill as available)
      const selectedIds = [...pinnedIds];
      const remaining = 3 - selectedIds.length;

      if (remaining > 0) {
        const pool = [];
        if (easyQuests.length > 0) pool.push(easyQuests[0]);
        if (hardQuests.length > 0) pool.push(hardQuests[0]);
        // Add more easy if available for variety
        if (easyQuests.length > 1) pool.push(easyQuests[1]);

        // Fill with shuffled pool
        shuffle(pool);
        for (let i = 0; i < remaining && pool.length > 0; i++) {
          const q = pool.shift();
          if (!selectedIds.includes(q.id)) selectedIds.push(q.id);
        }

        // If still not enough, grab any active quest
        if (selectedIds.length < 3) {
          const allShuffled = shuffle([...easyQuests, ...hardQuests]);
          for (const q of allShuffled) {
            if (selectedIds.length >= 3) break;
            if (!selectedIds.includes(q.id)) selectedIds.push(q.id);
          }
        }
      }

      questIds = selectedIds.slice(0, 3);

      // Save today's selection
      if (questIds.length > 0) {
        await supabase.from('daily_quests').upsert({ date: today, quest_ids: questIds }, { onConflict: 'date' });
      }
    }

    // Fetch full quest details
    if (questIds && questIds.length > 0) {
      const { data: quests } = await supabase
        .from('quests')
        .select('*')
        .in('id', questIds);

      res.json({ quests: quests || [], date: today });
    } else {
      res.json({ quests: [], date: today });
    }
  } catch (err) {
    console.error('[daily-quests] Error:', err.message);
    res.json({ quests: [], date: today, error: err.message });
  }
});

// Get daily quests with user progress
app.get('/api/daily-quests/:userId', async (req, res) => {
  if (!supabase) return res.json([]);

  const { userId } = req.params;
  const today = new Date().toISOString().split('T')[0];

  try {
    // Get today's quest IDs
    const { data: dailyData } = await supabase
      .from('daily_quests')
      .select('quest_ids')
      .eq('date', today)
      .single();

    let questIds = dailyData?.quest_ids;

    // If no quests for today, fall back to all active quests
    if (!questIds || questIds.length === 0) {
      const { data: activeQuests } = await supabase
        .from('quests')
        .select('id')
        .eq('active', true)
        .order('created_at', { ascending: false })
        .limit(3);

      questIds = (activeQuests || []).map(q => q.id);
    }

    if (!questIds || questIds.length === 0) {
      return res.json([]);
    }

    // Fetch full quest details
    const { data: quests } = await supabase
      .from('quests')
      .select('*')
      .in('id', questIds);

    if (!quests || quests.length === 0) {
      return res.json([]);
    }

    // Get player progress for each quest
    const questsWithProgress = await Promise.all(quests.map(async (quest) => {
      if (userId === 'guest') {
        return {
          ...quest,
          progress: 0,
          completed: false
        };
      }

      const { data: progress } = await supabase
        .from('player_quest_progress')
        .select('progress, completed')
        .eq('user_id', userId)
        .eq('quest_id', quest.id)
        .eq('date', today)
        .single();

      return {
        ...quest,
        progress: progress?.progress || 0,
        completed: progress?.completed || false
      };
    }));

    res.json(questsWithProgress);
  } catch (err) {
    console.error('[daily-quests/:userId] Error:', err.message);
    res.json([]);
  }
});

// Preview today's quests (admin)
app.get('/admin/daily-quests/preview', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });

  const today = new Date().toISOString().split('T')[0];

  try {
    const { data: dailyData } = await supabase
      .from('daily_quests')
      .select('quest_ids')
      .eq('date', today)
      .single();

    if (dailyData?.quest_ids?.length > 0) {
      const { data: quests } = await supabase
        .from('quests')
        .select('*')
        .in('id', dailyData.quest_ids);
      res.json({ quests: quests || [], date: today, generated: false });
    } else {
      res.json({ quests: [], date: today, generated: false, message: 'No quests selected yet. Quests will be selected when first player loads dashboard.' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Force regenerate today's quests (admin)
app.post('/admin/daily-quests/regenerate', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });

  const today = new Date().toISOString().split('T')[0];

  try {
    // Delete today's selection
    await supabase.from('daily_quests').delete().eq('date', today);

    // Trigger new selection by calling the public endpoint logic
    // Get pinned quests
    const dayOfWeek = new Date().getDay();
    const { data: pinnedQuests } = await supabase
      .from('quests')
      .select('id')
      .eq('active', true)
      .eq('pinned_day', dayOfWeek);

    const pinnedIds = (pinnedQuests || []).map(q => q.id);

    const { data: activeQuests } = await supabase
      .from('quests')
      .select('id, difficulty')
      .eq('active', true)
      .is('pinned_day', null);

    const shuffle = arr => arr.sort(() => Math.random() - 0.5);
    const easyQuests = shuffle((activeQuests || []).filter(q => q.difficulty === 'easy' || !q.difficulty));
    const hardQuests = shuffle((activeQuests || []).filter(q => q.difficulty === 'hard'));

    const selectedIds = [...pinnedIds];
    const remaining = 3 - selectedIds.length;

    if (remaining > 0) {
      const pool = [];
      if (easyQuests.length > 0) pool.push(easyQuests[0]);
      if (hardQuests.length > 0) pool.push(hardQuests[0]);
      // Add more easy if available for variety
      if (easyQuests.length > 1) pool.push(easyQuests[1]);
      shuffle(pool);

      for (const q of pool) {
        if (selectedIds.length >= 3) break;
        if (!selectedIds.includes(q.id)) selectedIds.push(q.id);
      }

      if (selectedIds.length < 3) {
        const allShuffled = shuffle([...easyQuests, ...hardQuests]);
        for (const q of allShuffled) {
          if (selectedIds.length >= 3) break;
          if (!selectedIds.includes(q.id)) selectedIds.push(q.id);
        }
      }
    }

    const questIds = selectedIds.slice(0, 3);

    if (questIds.length > 0) {
      await supabase.from('daily_quests').insert({ date: today, quest_ids: questIds });

      const { data: quests } = await supabase
        .from('quests')
        .select('*')
        .in('id', questIds);

      res.json({ quests: quests || [], date: today, regenerated: true });
    } else {
      res.json({ quests: [], date: today, regenerated: true, message: 'No active quests available' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get player's quest progress for today
app.get('/api/quest-progress', requireAuth, async (req, res) => {
  if (!supabase) return res.json({ progress: [] });

  const today = new Date().toISOString().split('T')[0];
  const userId = req.userId;

  try {
    const { data } = await supabase
      .from('player_quest_progress')
      .select('*')
      .eq('user_id', userId)
      .eq('date', today);

    if (req.query.lifetime === '1') {
      const { count, error } = await supabase.from('player_quest_progress')
        .select('quest_id', { count: 'exact', head: true })
        .eq('user_id', userId).eq('completed', true);
      return res.json({ progress: data || [], date: today, completedTotal: error ? null : count });
    }
    res.json({ progress: data || [], date: today });
  } catch (err) {
    res.json({ progress: [], error: err.message });
  }
});

// Update player quest progress (called after game actions)
app.post('/api/quest-progress/update', requireAuth, async (req, res) => {
  if (!supabase) return res.json({ updated: [] });

  const today = new Date().toISOString().split('T')[0];
  const userId = req.userId;
  const { action, value } = req.body;

  // action types: 'play_game', 'correct_answer', 'win_battle_royale', 'win_speed_race', 'tower_floor', 'streak', 'game_mode'

  try {
    // Get today's quests
    const { data: dailyData } = await supabase
      .from('daily_quests')
      .select('quest_ids')
      .eq('date', today)
      .single();

    if (!dailyData?.quest_ids?.length) return res.json({ updated: [] });

    // Get quest details
    const { data: quests } = await supabase
      .from('quests')
      .select('*')
      .in('id', dailyData.quest_ids);

    const actionToQuestType = {
      'play_game': 'play_games',
      'correct_answer': 'correct_answers',
      'win_battle_royale': 'win_battle_royale',
      'win_speed_race': 'win_speed_race',
      'tower_floor': 'tower_floors',
      'streak': 'streak',
      'game_mode': 'different_modes',
    };

    const questType = actionToQuestType[action];
    if (!questType) return res.json({ updated: [] });

    const matchingQuests = (quests || []).filter(q => q.quest_type === questType);
    const updated = [];
    const newlyCompleted = [];

    for (const quest of matchingQuests) {
      // Get or create progress record
      let { data: progress } = await supabase
        .from('player_quest_progress')
        .select('*')
        .eq('user_id', userId)
        .eq('quest_id', quest.id)
        .eq('date', today)
        .single();

      if (!progress) {
        const { data: newProgress, error: npErr } = await supabase
          .from('player_quest_progress')
          .insert({ user_id: userId, quest_id: quest.id, date: today, current_progress: 0 })
          .select()
          .single();
        if (npErr) console.error('[db] player_quest_progress.insert failed —', npErr.message);
        progress = newProgress;
      }

      if (progress && !progress.completed) {
        const increment = value || 1;
        const newProgress = Math.min(progress.current_progress + increment, quest.target);
        const isComplete = newProgress >= quest.target;

        const updateData = {
          current_progress: newProgress,
          completed: isComplete,
        };
        if (isComplete) {
          updateData.completed_at = new Date().toISOString();
        }

        const { data: updatedProgress, error: upErr } = await supabase
          .from('player_quest_progress')
          .update(updateData)
          .eq('id', progress.id)
          .select()
          .single();
        if (upErr) console.error('[db] player_quest_progress.update failed —', upErr.message);

        updated.push(updatedProgress);

        if (isComplete && !progress.completed) {
          newlyCompleted.push({ quest, progress: updatedProgress });
        }
      }
    }

    // Award rewards for newly completed quests
    for (const { quest, progress } of newlyCompleted) {
      if (!progress.rewards_claimed) {
        // Update user's coins, gems, XP
        const { data: user } = await supabase
          .from('users')
          .select('coins, gems, xp')
          .eq('id', userId)
          .single();

        if (user) {
          await logWrite('users.update (quest reward coins/gems/xp)', supabase
            .from('users')
            .update({
              coins: (user.coins || 0) + (quest.coin_reward || 0),
              gems: (user.gems || 0) + (quest.gem_reward || 0),
              xp: (user.xp || 0) + (quest.xp_reward || 0),
            })
            .eq('id', userId));

          // Mark rewards as claimed — see the note on the sibling copy above:
          // losing this write silently makes the reward re-claimable.
          await logWrite('player_quest_progress.update (rewards_claimed)', supabase
            .from('player_quest_progress')
            .update({ rewards_claimed: true })
            .eq('id', progress.id));
        }
      }
    }

    res.json({ updated, newlyCompleted: newlyCompleted.map(c => c.quest) });
  } catch (err) {
    console.error('[quest-progress] Error:', err.message);
    res.json({ updated: [], error: err.message });
  }
});

// ══════════════════════════════════════════════════════════════════════════════
// GEAR SHOP (virtual currency only — gems). Tables gear_items/user_gear and
// the purchase_gear_item RPC live in Supabase (see schema.sql doc block).
// ══════════════════════════════════════════════════════════════════════════════

// Public gear catalog — active items only
app.get('/api/gear-items', async (req, res) => {
  if (!supabase) return res.json({ items: [] });
  try {
    const { data, error } = await supabase.from('gear_items').select('*')
      .eq('active', true)
      .order('sort_order', { ascending: true })
      .order('name', { ascending: true });
    if (error) throw error;
    res.json({ items: data || [] });
  } catch (err) {
    // Table may not exist yet (manual migration) — degrade to empty list
    console.warn('[/api/gear-items] unavailable, returning items: [] —', err.message);
    res.json({ items: [] });
  }
});

// Public: a user's owned gear (collection display on /progress)
app.get('/api/users/:userId/gear', async (req, res) => {
  if (!supabase) return res.json({ gear: [] });
  try {
    const { data, error } = await supabase.from('user_gear')
      .select('purchased_at, item:gear_item_id(id, name, description, price_gems)')
      .eq('user_id', req.params.userId)
      .order('purchased_at', { ascending: false });
    if (error) throw error;
    const gear = (data || [])
      .filter(r => r.item)
      .map(r => ({ ...r.item, purchased_at: r.purchased_at }));
    res.json({ gear });
  } catch (err) {
    console.warn('[/api/users/:userId/gear] unavailable, returning gear: [] —', err.message);
    res.json({ gear: [] });
  }
});

// Purchase — the RPC is the single source of truth for the atomic spend
// (FOR UPDATE row lock in Postgres); this endpoint only calls and relays it.
app.post('/api/gear-items/purchase', requireAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ success: false, message: 'Supabase not configured.' });
  const { gear_item_id } = req.body || {};
  if (!gear_item_id) return res.status(400).json({ success: false, message: 'gear_item_id required' });
  try {
    const { data, error } = await supabase.rpc('purchase_gear_item', {
      p_user_id: req.userId,
      p_gear_item_id: gear_item_id,
    });
    if (error) throw error;
    // RETURNS TABLE surfaces as a one-row array; a scalar/json return as an object
    const row = Array.isArray(data) ? data[0] : data;
    if (!row) throw new Error('empty RPC response');
    res.json({ success: !!row.success, message: row.message || '', new_gems: row.new_gems ?? null });
  } catch (err) {
    console.error('[/api/gear-items/purchase] Error:', err.message);
    res.status(500).json({ success: false, message: err.message });
  }
});

// Admin CRUD (journey-chapters pattern)
app.get('/admin/gear-items', adminAuth, async (req, res) => {
  if (!supabase) return res.json({ items: [] });
  try {
    const { data, error } = await supabase.from('gear_items').select('*')
      .order('sort_order', { ascending: true })
      .order('name', { ascending: true });
    if (error) throw error;
    res.json({ items: data || [] });
  } catch (err) {
    console.warn('[/admin/gear-items] unavailable, returning items: [] —', err.message);
    res.json({ items: [] });
  }
});

app.post('/admin/gear-items', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const { name, description, price_gems, sort_order, active } = req.body;
  if (!name?.trim()) return res.status(400).json({ error: 'name required' });
  if (!Number.isFinite(price_gems) || price_gems < 0) return res.status(400).json({ error: 'price_gems must be a non-negative number' });
  try {
    const { data, error } = await supabase
      .from('gear_items')
      .insert({
        name: name.trim(),
        description: (description || '').trim(),
        price_gems,
        sort_order: Number.isFinite(sort_order) ? sort_order : 0,
        active: active !== false,
      })
      .select()
      .single();
    if (error) throw error;
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/admin/gear-items/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  const updates = {};
  if ('name' in req.body) {
    if (!req.body.name?.trim()) return res.status(400).json({ error: 'name required' });
    updates.name = req.body.name.trim();
  }
  if ('description' in req.body) updates.description = (req.body.description || '').trim();
  if ('price_gems' in req.body) {
    if (!Number.isFinite(req.body.price_gems) || req.body.price_gems < 0) return res.status(400).json({ error: 'price_gems must be a non-negative number' });
    updates.price_gems = req.body.price_gems;
  }
  if (Number.isFinite(req.body.sort_order)) updates.sort_order = req.body.sort_order;
  if (typeof req.body.active === 'boolean') updates.active = req.body.active;
  if (Object.keys(updates).length === 0) return res.status(400).json({ error: 'nothing to update' });
  try {
    const { data, error } = await supabase
      .from('gear_items')
      .update(updates)
      .eq('id', req.params.id)
      .select()
      .single();
    if (error) throw error;
    res.json(data);
  } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/admin/gear-items/:id', adminAuth, async (req, res) => {
  if (!supabase) return res.status(503).json({ error: 'Supabase not configured.' });
  try {
    // user_gear ownership rows cascade via FK
    const { error } = await supabase.from('gear_items').delete().eq('id', req.params.id);
    if (error) throw error;
    res.json({ ok: true });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// ── Reward Chest Endpoints ─────────────────────────────────────────────────

app.get('/api/rewards/chest/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const cooldownHours = 24;

    // Check last claim time from game_settings or user metadata
    let lastClaim = null;
    if (supabase) {
      const { data } = await supabase
        .from('game_settings')
        .select('value')
        .eq('key', `last_chest_claim_${userId}`)
        .maybeSingle();
      lastClaim = data?.value ? new Date(data.value) : null;
    }

    const now = new Date();
    const hoursSince = lastClaim ? (now - lastClaim) / (1000 * 60 * 60) : 999;
    const available = hoursSince >= cooldownHours;
    const hoursLeft = available ? 0 : Math.ceil(cooldownHours - hoursSince);

    res.json({ available, timeLeft: `${hoursLeft}h`, lastClaim });
  } catch (err) {
    res.json({ available: true, timeLeft: '0h' });
  }
});

app.post('/api/rewards/claim/:userId', requireAuth, rateLimit(10, 60 * 1000), async (req, res) => {
  if (!supabase) return res.status(503).json({ success: false, error: 'Supabase not configured' });

  try {
    const { userId } = req.params;
    // Was unauthenticated: anyone could claim any player's chest.
    if (userId !== req.userId) return res.status(403).json({ success: false, message: 'Not your chest' });

    // Check cooldown
    const { data: lastClaimData } = await supabase
      .from('game_settings')
      .select('value')
      .eq('key', `last_chest_claim_${userId}`)
      .maybeSingle();

    const lastClaim = lastClaimData?.value ? new Date(lastClaimData.value) : null;
    const hoursSince = lastClaim ? (new Date() - lastClaim) / (1000 * 60 * 60) : 999;

    if (hoursSince < 24) {
      return res.json({ success: false, message: 'Chest already claimed today' });
    }

    // Give rewards - random coins and gems
    const coinsReward = Math.floor(Math.random() * 100) + 50; // 50-149 coins
    const gemsReward = Math.floor(Math.random() * 5) + 1; // 1-5 gems

    // Update user coins and gems
    const { data: userData } = await supabase
      .from('users')
      .select('coins, gems')
      .eq('id', userId)
      .maybeSingle();

    if (userData) {
      await logWrite('users.update (daily chest coins/gems)', supabase
        .from('users')
        .update({
          coins: (userData.coins || 0) + coinsReward,
          gems: (userData.gems || 0) + gemsReward
        })
        .eq('id', userId));
    }

    // Record claim time. If this write is lost the chest stays claimable, so a
    // silent failure would hand out unlimited coins/gems — always log it.
    await logWrite('game_settings.upsert (last_chest_claim)', supabase
      .from('game_settings')
      .upsert(
        { key: `last_chest_claim_${userId}`, value: new Date().toISOString() },
        { onConflict: 'key' }
      ));

    res.json({ success: true, coins: coinsReward, gems: gemsReward });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/health', (req, res) => res.json({
  status: 'ok',
  // WHICH BUILD is actually serving. Without this, "is my fix live yet?" can
  // only be answered by guessing from behaviour — and GitHub's deployment
  // status lags Railway's, so it has read in_progress long after a build went
  // out. Railway injects the commit sha; locally there is none.
  commit: (process.env.RAILWAY_GIT_COMMIT_SHA || 'local').slice(0, 7),
  startedAt: SERVER_STARTED_AT,
  questionsLoaded: questionBank.length,
  supabase: !!supabase,
  googleAuth: !!(process.env.GOOGLE_CLIENT_ID),
  activeLobbies: lobbies.size,
  lobbies: [...lobbies.values()].map(l => ({
    id: l.id, status: l.status, players: l.players.size, round: l.round,
  })),
}));

// ── Start ──────────────────────────────────────────────────────────────────────

server.listen(PORT, async () => {
  console.log(`USMLE Battle Royale server running on port ${PORT}`);

  try {
    await loadSettingsFromDB();
  } catch (err) {
    console.error('[Startup] Failed to load settings:', err.message);
  }

  try {
    await loadQuestionsFromDB();
  } catch (err) {
    console.error('[Startup] Failed to load questions:', err.message);
  }

  // Keep the served bank fresh WITHOUT re-downloading it every time.
  //
  // Every QUESTIONS_CACHE_TTL: ask Postgres for a row count only (head request,
  // no rows on the wire) and reload just when it differs from what we hold.
  // Every QUESTION_FULL_RELOAD_MS: reload regardless, so an in-place edit that
  // leaves the count unchanged still lands.
  //
  // The old loop pulled the whole 2 MB table every 5 minutes unconditionally —
  // ~17.8 GB/month of Supabase egress on an idle server. This keeps the same
  // worst-case staleness for adds/deletes and caps the full pulls at 24/day.
  // bankCount is the DB count as of the last load — deliberately NOT
  // questionBank.length. Count-to-count is what makes the probe safe: when this
  // was written loadQuestionsFromDB did not page, so the array sat at the
  // 1000-row cap while the count climbed, and comparing the two would have
  // reloaded on every tick. The loader pages now, but the comparison stays
  // count-to-count — a length check would still break the moment a retired
  // question made the loaded set and the table count legitimately differ.
  let lastFullReload = Date.now();
  let bankCount = await questionCountFromDB();

  setInterval(async () => {
    try {
      const dueFull = Date.now() - lastFullReload >= QUESTION_FULL_RELOAD_MS;
      if (!dueFull) {
        const count = await questionCountFromDB();
        // Unchanged → nothing on the wire but the probe. A null count means we
        // couldn't tell, so fall through and reload rather than risk staleness.
        if (count !== null && count === bankCount) return;
      }
      lastFullReload = Date.now();
      await loadQuestionsFromDB();
      bankCount = await questionCountFromDB();
    } catch (err) {
      console.error('[Questions] Auto-refresh failed:', err.message);
    }
  }, QUESTIONS_CACHE_TTL);
});
