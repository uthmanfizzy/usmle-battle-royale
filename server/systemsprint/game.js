'use strict';
const { recordKind } = require('../social/answerKinds');


/**
 * Psychosis (mode id system_sprint, shown to players as "Psychosis") —
 * rapid-fire high-yield questions on one system.
 *
 * The host picks a system (Psychiatry or Musculoskeletal), an exam focus and a length.
 * Everyone gets the same question at the same moment:
 *   • 20 s to answer (one tap, no changes),
 *   • then 10 s on the answer and its explanation,
 *   • then the next question.
 * A question ends early once every HUMAN has answered (there is no skip on
 * a question); the explanation ends early when every human votes to move
 * on. Bots never hold a room up. Most points wins; a tie goes to
 * the player whose correct answers were faster in total.
 *
 * Skip questions done: the host can leave out questions selected players in the room
 * has done today or since a date. Each browser keeps its own record and
 * sends it with ss_seen; the server only uses it to build the run.
 *
 * Cyberpsychosis (host option, off by default): the last third of the match
 * switches to two choices each, the answer and its strongest differential,
 * with 10 s to answer. Before its first question the server pauses for
 * CYBER_INTRO_MS (ss_cyber) while every client plays the breach animation
 * and the music changes up. Cyber rows come from bank/cyber-<system>.js;
 * normal rows fill in (answer + first wrong option) when there are too few.
 *
 * Image mode (host option): every question is about a figure (bank/img-*.js),
 * on the image systems only. A figure plays only once its picture has been
 * imported (gameSettings.psychosisImages, read through getImageUrls).
 *
 * HY mode (host option): the Past USMLE recall papers from HY Fun
 * (bank/past-usmle.json), no systems; the exam focus is step1, step2 or
 * all (a mix), or each: every player picks their own (Step 1, Step 2 CK or
 * Mix) and gets that track's questions on the shared clock (s.tracks, one
 * queue per track in use, all the same length). Rows have 3-5 options and no why-wrong notes; Cyberpsychosis
 * draws from a dedicated short bank for each exam.
 *
 * Exam focus (each bank row is tagged S1, S2 or B):
 *   step1  Step 1 questions + the ones both exams ask
 *   step2  Step 2 CK questions + the ones both exams ask
 *   both   only the questions both exams ask
 *   all    everything in the system
 *
 * Wire protocol
 *   → set_ss_options {options}    host, in the lobby
 *   → ss_answer {index} ack       one answer per question
 *   → ss_skip ack                 vote to move on from the explanation
 *   → ss_seen {seen}              { questionId: lastDoneMs } from this browser
 *   → ss_sync                     "send me where we are"
 *   ← ss_question  the question, its options, the clock
 *   ← ss_progress  who has answered (never what) and the skip votes
 *   ← ss_cyber     the Cyberpsychosis round is next: play the breach (msLeft)
 *   ← ss_reveal    the answer, the explanation, everyone's result, standings
 *   ← game_over    the shared event, with gameMode 'system_sprint'
 */

const bank = require('./bank');

const COUNT_CHOICES = [10, 20, 30, 50];
const EXAM_CHOICES = ['step1', 'step2', 'both', 'all'];
const DEFAULTS = Object.freeze({ system: 'psychiatry', exam: 'all', count: 20, cyber: false, images: false, hy: false });
const HY_EXAMS = ['step1', 'step2', 'all'];
const HY_FOCUS = [...HY_EXAMS, 'each']; // 'each': every player picks their own track
const MAX_PLAYERS = 20;
const QUESTION_MS = 20000;
const EXPLAIN_MS = 10000;
const INTRO_MS = 5000; // the client plays the 3-2-1-FIGHT countdown in this window
const SKIP_CHOICES = ['off', 'today', 'days3', 'since'];
const DAY_MS = 24 * 60 * 60 * 1000;
const GRACE_MS = 400;
// Cyberpsychosis: the last third of the match is two choices (the answer and
// its strongest differential) on a shorter clock, after a breach interlude
// the client animates (CyberBreach in SystemSprint.jsx) while the server waits.
const CYBER_QUESTION_MS = 10000;
const CYBER_POINTS = 2;        // a right cyber answer is worth double
const CYBER_INTRO_MS = 10000; // the first cyber question lands as the transition tiles fall
const cyberCount = (total) => (total >= 2 ? Math.max(1, Math.round(total / 3)) : 0);

// Bots: how often they are right and how long they take.
const BOT_PROFILE = {
  easy:   { acc: 0.55, ms: [7000, 17000] },
  hard:   { acc: 0.72, ms: [5000, 14000] },
  expert: { acc: 0.88, ms: [3500, 11000] },
};

function sanitizeOptions(raw) {
  const o = raw && typeof raw === 'object' ? raw : {};
  const hy = o.hy === true && bank.hyQuestions.length > 0;
  if (hy) {
    return {
      images: false, hy: true, system: bank.HY_SYSTEM.id,
      exam: HY_FOCUS.includes(o.exam) ? o.exam : 'all',
      count: COUNT_CHOICES.includes(Number(o.count)) ? Number(o.count) : DEFAULTS.count,
      cyber: o.cyber === true,
      ...skipOptions(o),
    };
  }
  const images = o.images === true && bank.IMAGE_SYSTEMS.length > 0;
  const systems = images ? bank.IMAGE_SYSTEMS : bank.SYSTEMS;
  return {
    images, hy: false,
    system: systems.some(s => s.id === o.system) ? o.system : (images ? systems[0].id : DEFAULTS.system),
    exam: EXAM_CHOICES.includes(o.exam) ? o.exam : DEFAULTS.exam,
    count: COUNT_CHOICES.includes(Number(o.count)) ? Number(o.count) : DEFAULTS.count,
    cyber: o.cyber === true,
    ...skipOptions(o),
  };
}

/**
 * "Skip questions done today / in the last 3 days / since a date". The cut-off is a timestamp the
 * host's browser works out (its own local midnight), so "today" means the
 * host's today, not the server's. Anything odd falls back to off.
 */
function skipOptions(o) {
  const skipSeen = SKIP_CHOICES.includes(o.skipSeen) ? o.skipSeen : 'off';
  if (skipSeen === 'off') return { skipSeen: 'off', skipFrom: null, sinceDate: null };
  const now = Date.now();
  let skipFrom = Number(o.skipFrom);
  if (!Number.isFinite(skipFrom) || skipFrom < now - 400 * DAY_MS || skipFrom > now + DAY_MS) {
    if (skipSeen !== 'today' && skipSeen !== 'days3') return { skipSeen: 'off', skipFrom: null, sinceDate: null };
    const d = new Date(now); d.setHours(0, 0, 0, 0);
    if (skipSeen === 'days3') d.setDate(d.getDate() - 2);
    skipFrom = d.getTime();
  }
  const sinceDate = skipSeen === 'since' && /^\d{4}-\d{2}-\d{2}$/.test(String(o.sinceDate || '')) ? String(o.sinceDate) : null;
  // null means everyone, including later arrivals. A list follows specific players.
  const skipPlayers = Array.isArray(o.skipPlayers)
    ? [...new Set(o.skipPlayers.filter(id => typeof id === 'string' && id.length <= 80))].slice(0, MAX_PLAYERS)
    : null;
  return { skipSeen, skipFrom, sinceDate, skipPlayers };
}

/** Does a question tagged `tag` belong in a match with exam focus `exam`? */
function examFits(tag, exam) {
  if (exam === 'all') return true;
  if (exam === 'both') return tag === 'B';
  if (exam === 'step1') return tag === 'S1' || tag === 'B';
  if (exam === 'step2') return tag === 'S2' || tag === 'B';
  return false;
}

module.exports = function createSystemSprint({ io, lobbies, shuffle, awardXP, lobbyPayload, store, secret, getImageUrls = () => ({}) }) {
  const humans = (lobby) => [...lobby.players.values()].filter(p => !p.isBot);

  // Keep consent on the current player object only. Neither ratings nor
  // question IDs are part of lobby broadcasts or match checkpoints.
  const shares = new WeakMap();
  const focus = new WeakMap();
  const categories = new Set(['knowledge_gap', 'careless_miss', 'lucky_guess',
    'somewhat_know', 'fully_understood', 'long_term_memory']);
  const shared = (lobby, p) => shares.get(p)?.room === lobby ? shares.get(p).rows : null;
  function focusState(lobby) {
    const ids = humans(lobby).filter(p => shared(lobby,p)).map(p => p.id);
    const pick = focus.get(lobby);
    if (!ids.includes(pick?.id)) focus.delete(lobby);
    return { ids, pick: focus.get(lobby) || null };
  }

  function bindFocus(socket) {
    socket.on('ss_focus', (request, ack) => {
      const lobby = lobbies.get(socket.lobbyId);
      const p = lobby?.players.get(socket.id);
      if (!p || p.isBot || lobby.gameMode !== 'system_sprint' || lobby.status !== 'waiting') return;
      if (request?.action === 'sync') {
        socket.emit('ss_focus_state', focusState(lobby));
        return;
      }
      if (request?.action === 'share') {
        if (request.rows === null) shares.delete(p);
        else {
          if (!Array.isArray(request.rows) || !request.rows.length || request.rows.length > 30000) return;
          const rows = new Map();
          for (const row of request.rows) {
            if (!Array.isArray(row) || typeof row[0] !== 'string' || !/^[a-z0-9-]{1,80}$/i.test(row[0])
                || !categories.has(row[1])) return;
            rows.set(row[0], row[1]);
          }
          shares.set(p, {room:lobby, rows});
        }
      } else if (request?.action === 'pick' && socket.id === lobby.hostId) {
        const {id, rating} = request;
        if (id === null) focus.delete(lobby);
        else if (categories.has(rating) && focusState(lobby).ids.includes(id)) focus.set(lobby,{id,rating});
        else return;
      } else return;
      io.to(lobby.id).emit('ss_focus_state', focusState(lobby));
      if (typeof ack === 'function') ack(true);
    });
  }

  const recovery = require('./recovery')({
    io, lobbies, store, secret, lobbyPayload, sync,
    pause(lobby) {
      const s = lobby.ss;
      s.pausedAt = Date.now();
      clearTimeout(s.timer);
      clearBots(s);
    },
    resume(lobby) {
      const s = lobby.ss;
      const now = Date.now();
      const remaining = Math.max(0, s.endsAt - s.pausedAt);
      s.openedAt += now - s.pausedAt;
      s.endsAt = now + remaining;
      s.pausedAt = null;
      if (s.phase === 'question') {
        for (const [id, plan] of s.botPlans) {
          if (!s.answers.has(id)) armBot(lobby, id, plan);
        }
        s.timer = setTimeout(() => reveal(lobby), remaining + GRACE_MS);
        allAnswered(lobby);
      } else {
        s.timer = setTimeout(() => next(lobby), remaining);
        if (s.phase === 'explain') maybeAdvance(lobby);
      }
    },
    expire(lobby, player) {
      lobby.players.delete(player.id);
      if (player.id === lobby.hostId) lobby.hostId = humans(lobby)[0]?.id;
      onLeave(lobby, player.id);
      if (lobbies.has(lobby.id)) io.to(lobby.id).emit('lobby_update', lobbyPayload(lobby));
    },
  });

  /** Image questions whose figure has been imported, with its URLs filled in. */
  function playableImages() {
    const urls = getImageUrls() || {};
    const ok = (u) => typeof u === 'string' && /^https:\/\//.test(u);
    return bank.imageQuestions
      .filter(q => ok(urls[q.imageKey]))
      .map(q => ({ ...q, image: urls[q.imageKey], revealImage: ok(urls[`${q.imageKey}-full`]) ? urls[`${q.imageKey}-full`] : null }));
  }

  function catalog() {
    return {
      systems: bank.SYSTEMS.map(s => {
        const qs = bank.questions.filter(q => q.system === s.id);
        return {
          id: s.id, name: s.name, icon: s.icon,
          counts: Object.fromEntries(EXAM_CHOICES.map(e => [e, qs.filter(q => examFits(q.exam, e)).length])),
        };
      }),
      // Image mode: systems with figure questions. `count` is how many can be
      // played now (picture imported), `total` how many the bank has.
      imageSystems: (() => {
        const ready = playableImages();
        return bank.IMAGE_SYSTEMS.map(s => {
          const mine = ready.filter(q => q.system === s.id);
          return {
            id: s.id, name: s.name, icon: s.icon, count: mine.length,
            total: bank.imageQuestions.filter(q => q.system === s.id).length,
            counts: Object.fromEntries(EXAM_CHOICES.map(e => [e, mine.filter(q => examFits(q.exam, e)).length])),
          };
        });
      })(),
      // HY mode: the Past USMLE papers, one pool, counted per exam focus.
      hy: {
        ...bank.HY_SYSTEM,
        cyberCounts: Object.fromEntries(HY_EXAMS.map(e => [e, bank.hyCyber.filter(q => examFits(q.exam, e)).length])),
        counts: Object.fromEntries(HY_EXAMS.map(e => [e, bank.hyQuestions.filter(q => examFits(q.exam, e)).length])),
      },
      counts: COUNT_CHOICES,
      exams: EXAM_CHOICES,
      seconds: QUESTION_MS / 1000,
      explainSeconds: EXPLAIN_MS / 1000,
      cyberSeconds: CYBER_QUESTION_MS / 1000,
      cyberPoints: CYBER_POINTS,
    };
  }

  // ── A match ───────────────────────────────────────────────────────────────

  /**
   * The run: the pool for the system and exam, shuffled, spread across
   * topics so one topic never dominates a short match, then cut to length.
   */
  function prioritise(pool, preferred) {
    const shuffled = shuffle(pool);
    return preferred.size ? shuffled.sort((a,b) => Number(preferred.has(b.id)) - Number(preferred.has(a.id))) : shuffled;
  }

  function buildRun(opts, exclude = new Set(), preferred = new Set()) {
    const fits = (q) => q.system === opts.system && examFits(q.exam, opts.exam) && !exclude.has(q.id);
    // Cyberpsychosis: its own two-choice rows first, when the system has any.
    // Image mode has no cyber rows of its own: its two-choice round uses the
    // figure questions' answer and first wrong option.
    const want = opts.cyber && !opts.images && !opts.hy ? cyberCount(opts.count) : 0;
    const own = want ? prioritise(bank.cyber.filter(fits), preferred).slice(0, want) : [];
    const pool = (opts.hy ? bank.hyQuestions : opts.images ? playableImages() : bank.questions).filter(fits);
    const room = opts.count - own.length;
    const out = preferred.size ? shuffle(pool.filter(q => preferred.has(q.id))).slice(0,room) : [];
    const byTopic = new Map();
    for (const q of shuffle(pool)) {
      if (preferred.has(q.id)) continue;
      if (!byTopic.has(q.topic)) byTopic.set(q.topic, []);
      byTopic.get(q.topic).push(q);
    }
    const lanes = shuffle([...byTopic.values()]);

    while (out.length < room && lanes.some(l => l.length)) {
      for (const lane of lanes) {
        if (lane.length && out.length < room) out.push(lane.shift());
      }
    }
    // Shuffle the round-robin so topics do not come round in a fixed order.
    const normal = prioritise(out, preferred);
    // The cyber round is the last third of whatever length the match ends up;
    // normal questions fill any part of it the cyber rows do not.
    const borrow = opts.cyber ? Math.max(0, cyberCount(normal.length + own.length) - own.length) : 0;
    const cyber = prioritise([...normal.splice(normal.length - borrow, borrow), ...own], preferred);
    // Every question gets its own option order (the same for everyone). The
    // cyber round is short, so a coin flip each can land the answer on the
    // same letter every time: deal the slots evenly (half A, half B) instead.
    const slots = answerSlots(cyber.length);
    return [...normal.map(q => withOptions(q, false)), ...cyber.map((q, i) => withOptions(q, true, slots[i]))];
  }

  /**
   * Options for one question. A cyber question keeps two: the answer and the
   * strongest differential (a cyber row's own, else the row's first wrong
   * option, which the bank lists as the closest look-alike).
   */
  function withOptions(q, cyber, slot = null) {
    const wrong = cyber ? q.wrong.slice(0, 1) : q.wrong;
    const options = shuffle([q.answer, ...wrong]);
    if (slot != null && options.indexOf(q.answer) !== slot) {
      const at = options.indexOf(q.answer);
      [options[at], options[slot]] = [options[slot], options[at]];
    }
    // why[i]: why option i is wrong (null for the right one; the explanation covers it).
    const why = options.map(o => (o === q.answer ? null : (q.why || [])[q.wrong.indexOf(o)] || null));
    const source = [q.answer, ...wrong];
    const reviewOptions = q.review && options.map(o => q.review[source.indexOf(o)]);
    return { ...q, options, reviewOptions, correctIndex: options.indexOf(q.answer), whyOptions: why, cyber };
  }

  /**
   * Where the answer sits in each two-choice cyber question: as many A as B
   * (one extra either way when odd), shuffled, and never the same letter more
   * than twice running, so the round cannot be beaten by always picking one.
   */
  function answerSlots(n) {
    const odd = Math.random() < 0.5 ? 1 : 0; // which letter gets the spare one
    const base = Array.from({ length: n }, (_, i) => (i + odd) % 2);
    let slots = shuffle(base);
    for (let tries = 0; tries < 50 && slots.some((v, i) => i >= 2 && v === slots[i - 1] && v === slots[i - 2]); tries++) {
      slots = shuffle(base);
    }
    return slots;
  }

  function start(lobby) {
    const opts = sanitizeOptions(lobby.ssOptions);
    // Only the selected humans contribute history, never bots.
    const exclude = new Set();
    if (opts.skipSeen !== 'off' && opts.skipFrom) {
      const selected = humans(lobby).filter(p => !opts.skipPlayers || opts.skipPlayers.includes(p.id));
      if (!selected.length) {
        io.to(lobby.id).emit('error', { message:'Choose whose questions to skip or select Everyone.' });
        return;
      }
      for (const p of selected) {
        const seen = io.sockets.sockets.get(p.id)?.ssSeen;
        if (!seen) continue;
        for (const [id, ts] of seen) if (ts >= opts.skipFrom) exclude.add(id);
      }
    }
    const {pick} = focusState(lobby);
    const preferred = new Set();
    if (pick) {
      for (const [id,rating] of shared(lobby,lobby.players.get(pick.id))) {
        if (rating === pick.rating) preferred.add(id);
      }
    }
    // HY "each picks": one run per track in use, cut to the shortest so
    // everyone's question n arrives together. Bots play the Mix track.
    let tracks = null;
    let trackOf = null;
    let queue;
    if (opts.hy) {
      // Allocate both phases across every active exam before shuffling. A
      // depleted track must never give another track a different clock or score.
      if (opts.exam === 'each') {
        const picks = lobby.ssPicks || new Map();
        trackOf = new Map([...lobby.players.values()].map(p =>
          [p.id, !p.isBot && HY_EXAMS.includes(picks.get(p.id)) ? picks.get(p.id) : 'all']));
      }
      const exams = trackOf ? [...new Set(trackOf.values())] : [opts.exam];
      const available = (pool, exam) => pool.filter(q => examFits(q.exam, exam) && !exclude.has(q.id));
      const fast = exams.map(t => available(bank.hyCyber, t));
      const nFast = opts.cyber ? Math.min(cyberCount(opts.count), ...fast.map(q => q.length)) : 0;
      // Reserve fast recalls first so no player gets the same source twice.
      // Use the smallest remaining regular pool to keep track clocks aligned.
      const plans = exams.map((exam, i) => {
        const quick = nFast ? prioritise(fast[i], preferred).slice(0,nFast) : [];
        const blocked = new Set(exclude);
        for (const q of quick) if (q.sourceId) blocked.add(q.sourceId);
        const remaining = bank.hyQuestions.filter(q => examFits(q.exam, exam) && !blocked.has(q.id)).length;
        return { exam, quick, blocked, remaining };
      });
      const nRegular = Math.min(opts.count - nFast, ...plans.map(p => p.remaining));
      const runs = plans.map(({ exam, quick, blocked }) => {
        const normal = buildRun({ ...opts, exam, count:nRegular, cyber:false }, blocked, preferred);
        const slots = answerSlots(nFast);
        return [...normal, ...quick.map((q,j) => withOptions(q,true,slots[j]))];
      });
      if (trackOf) tracks = Object.fromEntries(exams.map((t,i) => [t,runs[i]]));
      queue = runs[0];
    } else {
      queue = buildRun(opts, exclude, preferred);
    }
    if (opts.hy && opts.cyber && !queue.some(q => q.cyber)) {
      io.to(lobby.id).emit('error', { message:'No fresh Cyberpsychosis questions for this exam. Change Skip done or turn off Cyberpsychosis.' });
      return;
    }
    if (!queue.length) {
      io.to(lobby.id).emit('error', {
        message: exclude.size
          ? 'The selected players have already seen every question in this pool for that period. Change the skip setting or the exam focus.'
          : opts.images
            ? 'No Psychosis image questions are ready for that system yet. An admin has to import its picture pack first.'
            : 'No Psychosis questions for that choice yet.',
      });
      return;
    }
    const sys = opts.hy ? bank.HY_SYSTEM : (opts.images ? bank.IMAGE_SYSTEMS : bank.SYSTEMS).find(s => s.id === opts.system);
    focus.delete(lobby);
    for (const p of humans(lobby)) shares.delete(p);
    lobby.status = 'system_sprint';
    lobby.ss = {
      opts, queue, idx: -1, phase: 'intro', timer: null, botTimers: [], botPlans: new Map(),
      system: sys ? { id: sys.id, name: sys.name, icon: sys.icon } : null,
      answers: new Map(),   // playerId -> { index, correct, ms }
      votes: new Set(),
      openedAt: 0, endsAt: 0, reveal: null,
      cyberAt: queue.findIndex(q => q.cyber), // -1 when Cyberpsychosis is off
      tracks, trackOf,      // HY "each picks" only; else null
      trackHistory: tracks ? Object.fromEntries(Object.keys(tracks).map(t => [t, []])) : null,
      totals: new Map(),    // playerId -> { correct, answered, ms, streak, best }
      record: new Map(),    // playerId -> [{ topic, correct, answered }]
      history: [],
    };
    for (const p of lobby.players.values()) {
      p.score = 0;
      lobby.ss.totals.set(p.id, { correct: 0, points: 0, answered: 0, ms: 0, streak: 0, best: 0 });
    }
    lobby.ss.endsAt = Date.now() + INTRO_MS;
    recovery.start(lobby);
    io.to(lobby.id).emit('game_start', { gameMode: 'system_sprint', images: opts.images, hy: opts.hy, total: queue.length, introMs: INTRO_MS, system: lobby.ss.system, skipped: exclude.size, cyberAt: lobby.ss.cyberAt });
    clearTimeout(lobby.ss.timer);
    lobby.ss.timer = setTimeout(() => next(lobby), INTRO_MS);
  }

  function clearBots(s) {
    for (const t of s.botTimers) clearTimeout(t);
    s.botTimers = [];
  }

  /** A player's track ('each picks' only), and the question in front of them. */
  const trackFor = (s, playerId) => (s.tracks ? (s.trackOf.get(playerId) || Object.keys(s.tracks)[0]) : null);
  const qFor = (s, playerId) => (s.tracks ? (s.tracks[trackFor(s, playerId)] || s.queue)[s.idx] : s.queue[s.idx]);
  /** Send one event per player when the players have different questions. */
  function emitEach(lobby, event, build) {
    const s = lobby.ss;
    if (!s.tracks) { io.to(lobby.id).emit(event, build(null)); return; }
    for (const p of lobby.players.values()) if (!p.isBot) io.to(p.id).emit(event, build(p.id));
  }

  const questionMs = (q) => (q.cyber ? CYBER_QUESTION_MS : QUESTION_MS);
  const questionPoints = (q) => (q.cyber ? CYBER_POINTS : 1);

  function questionPublic(s, playerId = null) {
    const q = qFor(s, playerId);
    return {
      index: s.idx + 1,
      total: s.queue.length,
      system: s.system,
      exam: q.exam,
      examFocus: s.tracks ? trackFor(s, playerId) : s.opts.exam,
      topic: q.topic,
      question: q.question,
      image: q.image || null,
      imageAlt: q.imageAlt || null,
      options: q.options,
      msLeft: Math.max(0, s.endsAt - Date.now()),
      seconds: questionMs(q) / 1000,
      id: q.id,
      cyber: Boolean(q.cyber),
      points: questionPoints(q),
      cyberAt: s.cyberAt >= 0 ? s.cyberAt + 1 : null,
    };
  }

  function progress(lobby) {
    const s = lobby.ss;
    const hs = humans(lobby);
    return {
      phase: s.phase,
      answered: [...lobby.players.keys()].filter(id => s.answers.has(id)),
      votes: hs.filter(p => s.votes.has(p.id)).length,
      voters: hs.length,
    };
  }

  function next(lobby) {
    const s = lobby.ss;
    if (!s || s.pausedAt || lobby.status !== 'system_sprint') return;
    clearTimeout(s.timer);
    clearBots(s);
    s.idx += 1;
    if (s.idx >= s.queue.length) return finish(lobby, 'complete');
    // Into the Cyberpsychosis round: everyone sees the breach first.
    if (s.idx === s.cyberAt && s.phase !== 'cyber') {
      s.idx -= 1;
      s.phase = 'cyber';
      s.endsAt = Date.now() + CYBER_INTRO_MS;
      io.to(lobby.id).emit('ss_cyber', { msLeft: CYBER_INTRO_MS, from: s.cyberAt + 1, count: s.queue.length - s.cyberAt });
      recovery.save(lobby);
      s.timer = setTimeout(() => next(lobby), CYBER_INTRO_MS);
      return;
    }
    s.phase = 'question';
    s.answers = new Map();
    s.votes = new Set();
    s.botPlans = new Map();
    s.reveal = null;
    s.openedAt = Date.now();
    const qMs = questionMs(s.queue[s.idx]);
    s.endsAt = s.openedAt + qMs;
    emitEach(lobby, 'ss_question', (pid) => questionPublic(s, pid));
    io.to(lobby.id).emit('ss_progress', progress(lobby));
    s.timer = setTimeout(() => reveal(lobby), qMs + GRACE_MS);
    for (const bot of lobby.players.values()) if (bot.isBot) scheduleBot(lobby, bot);
    recovery.save(lobby);
  }

  function scheduleBot(lobby, bot) {
    const s = lobby.ss;
    const prof = BOT_PROFILE[bot.difficulty] || BOT_PROFILE.hard;
    const q = qFor(s, bot.id);
    const scale = questionMs(q) / QUESTION_MS;
    const at = (prof.ms[0] + Math.random() * (prof.ms[1] - prof.ms[0])) * scale;
    const right = Math.random() < prof.acc;
    const wrongIdx = q.options.map((_, i) => i).filter(i => i !== q.correctIndex);
    const index = right ? q.correctIndex : wrongIdx[Math.floor(Math.random() * wrongIdx.length)];
    // Kept so a question the humans skip early still gets the bot's answer
    // (settleBots), at the time it would have given it.
    s.botPlans.set(bot.id, { index, ms: Math.round(at) });
    armBot(lobby, bot.id, s.botPlans.get(bot.id));
  }

  function armBot(lobby, id, plan) {
    const s = lobby.ss;
    s.botTimers.push(setTimeout(() => {
      if (lobby.ss !== s || s.phase !== 'question' || !lobby.players.has(id)) return;
      applyAnswer(lobby, id, plan.index);
    }, Math.max(0, s.openedAt + plan.ms - Date.now())));
  }

  /** The humans moved on early: bots still waiting answer on their plan. */
  function settleBots(lobby) {
    const s = lobby.ss;
    for (const [botId, plan] of s.botPlans) {
      if (!lobby.players.has(botId) || s.answers.has(botId)) continue;
      applyAnswer(lobby, botId, plan.index, { ms: plan.ms, quiet: true });
    }
  }

  function applyAnswer(lobby, playerId, index, { ms = null, quiet = false } = {}) {
    const s = lobby.ss;
    if (s.answers.has(playerId)) return null;
    const q = qFor(s, playerId);
    const correct = index === q.correctIndex;
    s.answers.set(playerId, { index, correct, ms: ms ?? Math.max(0, Date.now() - s.openedAt) });
    if (!quiet) {
      recovery.save(lobby);
      io.to(lobby.id).emit('ss_progress', progress(lobby));
      allAnswered(lobby);
    }
    return correct;
  }

  /**
   * There is no skip vote on a question any more: the clock runs out, or
   * every human has answered and the answer shows a moment later.
   */
  function allAnswered(lobby) {
    const s = lobby.ss;
    if (!s || s.phase !== 'question') return;
    const hs = humans(lobby);
    if (!hs.length || !hs.every(p => s.answers.has(p.id))) return;
    clearTimeout(s.timer);
    s.timer = setTimeout(() => reveal(lobby), 700);
  }

  /** Everyone human has voted to move on: end this phase now. */
  function maybeAdvance(lobby) {
    const s = lobby.ss;
    const hs = humans(lobby);
    if (!hs.length || !hs.every(p => s.votes.has(p.id))) return;
    clearTimeout(s.timer);
    if (s.phase === 'question') s.timer = setTimeout(() => reveal(lobby), 300);
    else if (s.phase === 'explain') s.timer = setTimeout(() => next(lobby), 250);
  }

  function standings(lobby) {
    const s = lobby.ss;
    return [...lobby.players.values()].map(p => {
      const t = s.totals.get(p.id) || { correct: 0, points: 0, answered: 0, ms: 0, streak: 0, best: 0 };
      return { id: p.id, username: p.username, isBot: Boolean(p.isBot), correct: t.correct, points: t.points || 0, answered: t.answered, ms: t.ms, streak: t.streak, best: t.best };
    }).sort((a, b) => b.points - a.points || b.correct - a.correct || a.ms - b.ms || b.answered - a.answered);
  }

  function reveal(lobby) {
    const s = lobby.ss;
    if (!s || s.pausedAt || lobby.status !== 'system_sprint' || s.phase !== 'question') return;
    clearTimeout(s.timer);
    clearBots(s);
    settleBots(lobby);
    s.phase = 'explain';
    s.votes = new Set();
    const q = s.queue[s.idx];

    const results = [];
    for (const p of lobby.players.values()) {
      const a = s.answers.get(p.id);
      const pq = qFor(s, p.id);
      const t = s.totals.get(p.id) || { correct: 0, points: 0, answered: 0, ms: 0, streak: 0, best: 0 };
      if (a) {
        t.answered += 1;
        recordKind(lobby, p.id, pq.question);
      }
      if (a?.correct) {
        t.correct += 1;
        t.points = (t.points || 0) + questionPoints(pq);
        t.ms += a.ms;
        t.streak += 1;
        t.best = Math.max(t.best, t.streak);
      } else {
        t.streak = 0;
      }
      s.totals.set(p.id, t);
      p.score = t.points;
      if (!s.record.has(p.id)) s.record.set(p.id, []);
      s.record.get(p.id).push({ n: s.idx + 1, topic: pq.topic, correct: Boolean(a?.correct), answered: Boolean(a), question: pq.question, answer: pq.answer });
      results.push({
        id: p.id, username: p.username, isBot: Boolean(p.isBot), track: trackFor(s, p.id),
        answered: Boolean(a), index: a ? a.index : null, correct: Boolean(a?.correct), gained: a?.correct ? questionPoints(pq) : 0,
        seconds: a ? Math.round(a.ms / 100) / 10 : null,
      });
    }
    // One history row and one reveal per question shown: a single one
    // normally, one per track when each player picked their own.
    const revealOf = (tq, track) => {
      // Picks on another track's question mean nothing here: keep only
      // whether they got theirs right.
      const mine = track ? results.map(r => (r.track === track ? r : { ...r, index: null })) : results;
      const same = track ? results.filter(r => r.track === track) : results;
      const options = tq.reviewOptions || tq.options;
      const row = {
        id: tq.id, index: s.idx + 1, topic: tq.topic, exam: tq.exam, question: tq.question, answer: options[tq.correctIndex], cyber: Boolean(tq.cyber),
        image: tq.image || null, revealImage: tq.revealImage || null,
        right: same.filter(r => r.correct).length, of: same.length,
        options, notes: tq.notes, imageAlt: tq.imageAlt, correctIndex: tq.correctIndex, explanation: tq.explanation, why: tq.whyOptions,
        hyPoints: tq.hyPoints || [],
        picks: Object.fromEntries(same.filter(r => r.answered).map(r => [r.id, r.index])),
      };
      if (track) s.trackHistory[track].push(row); else s.history.push(row);
      return {
        id: tq.id, system: s.system, index: s.idx + 1, total: s.queue.length, topic: tq.topic, exam: tq.exam,
        question: tq.question, options, notes: tq.notes, imageAlt: tq.imageAlt, correctIndex: tq.correctIndex,
        image: tq.image || null, revealImage: tq.revealImage || null,
        explanation: tq.explanation, hyPoints: tq.hyPoints || [], why: tq.whyOptions, results: mine, standings: standings(lobby),
        isLast: s.idx >= s.queue.length - 1, seconds: EXPLAIN_MS / 1000, cyber: Boolean(tq.cyber), points: questionPoints(tq),
      };
    };
    if (s.tracks) {
      s.reveals = Object.fromEntries(Object.keys(s.tracks).map(t => [t, revealOf(s.tracks[t][s.idx], t)]));
      s.reveal = s.reveals[Object.keys(s.tracks)[0]];
      s.history.push(s.reveal); // keeps the count of questions played
    } else {
      s.reveal = revealOf(q, null);
    }
    s.endsAt = Date.now() + EXPLAIN_MS;
    emitEach(lobby, 'ss_reveal', (pid) => ({ ...(s.tracks ? s.reveals[trackFor(s, pid)] : s.reveal), msLeft: EXPLAIN_MS }));
    io.to(lobby.id).emit('ss_progress', progress(lobby));
    recovery.save(lobby);
    s.timer = setTimeout(() => next(lobby), EXPLAIN_MS + GRACE_MS);
  }

  /** Per player: topics they got every question right on, and ones they missed. */
  function reviewFor(rows) {
    const byTopic = new Map();
    for (const r of rows) {
      if (!byTopic.has(r.topic)) byTopic.set(r.topic, { topic: r.topic, played: 0, correct: 0 });
      const t = byTopic.get(r.topic);
      t.played += 1;
      t.correct += r.correct ? 1 : 0;
    }
    const topics = [...byTopic.values()];
    return {
      strong: topics.filter(t => t.correct === t.played).sort((a, b) => b.played - a.played).slice(0, 4),
      weak: topics.filter(t => t.correct < t.played).sort((a, b) => (a.correct / a.played) - (b.correct / b.played) || b.played - a.played).slice(0, 4),
      missed: rows.filter(r => !r.correct).map(r => ({ n: r.n, question: r.question, answer: r.answer, topic: r.topic, answered: r.answered })),
    };
  }

  function finish(lobby, reason) {
    const s = lobby.ss;
    if (!s || lobby.status === 'game_over') return;
    clearTimeout(s.timer);
    clearBots(s);
    recovery.end(lobby);
    s.phase = 'done';
    lobby.status = 'game_over';

    const rows = standings(lobby);
    const sorted = rows.map(r => lobby.players.get(r.id)).filter(Boolean);
    const played = s.history.length;
    lobby.correctCounts = new Map(rows.map(r => [r.id, r.correct]));
    lobby.answeredCounts = new Map(rows.map(r => [r.id, r.answered]));
    lobby.questionIdx = Math.max(0, played - 1);

    const players = rows.map((r, i) => ({
      id: r.id, username: r.username, isBot: r.isBot, place: i + 1,
      correct: r.correct, points: r.points, answered: r.answered, played, score: r.points,
      seconds: Math.round(r.ms / 100) / 10, bestStreak: r.best, lives: 0, alive: true,
      review: reviewFor(s.record.get(r.id) || []),
    }));
    const over = (pid) => ({
      gameMode: 'system_sprint', reason,
      winner: players[0]?.username || null,
      players, total: played, system: s.system, images: s.opts.images, hy: s.opts.hy,
      exam: s.tracks ? trackFor(s, pid) : s.opts.exam,
      history: s.tracks ? s.trackHistory[trackFor(s, pid)] : s.history,
    });
    emitEach(lobby, 'game_over', over);
    for (const p of humans(lobby)) if (p.disconnectedAt) lobby.players.delete(p.id);
    if (!lobby.players.has(lobby.hostId)) {
      lobby.hostId = humans(lobby)[0]?.id;
      io.to(lobby.id).emit('lobby_update', lobbyPayload(lobby));
    }
    awardXP(lobby, sorted).catch(err => console.error('[awardXP system sprint]', err.message));
  }

  // ── Player actions ────────────────────────────────────────────────────────

  function room(socket) {
    const lobby = lobbies.get(socket.lobbyId);
    const s = lobby?.ss;
    if (!lobby || !s || lobby.status !== 'system_sprint' || !lobby.players.has(socket.id)) return null;
    return { lobby, s };
  }

  function onAnswer(socket, payload, ack) {
    const reply = typeof ack === 'function' ? ack : () => {};
    const r = room(socket);
    if (!r) return reply({ ok: false });
    const { lobby, s } = r;
    if (s.phase !== 'question' || Date.now() > s.endsAt + GRACE_MS) return reply({ ok: false, reason: 'closed' });
    if (payload?.round != null && payload.round !== s.idx + 1) return reply({ ok: false, reason: 'stale' });
    const index = Number(payload?.index);
    if (!Number.isInteger(index) || index < 0 || index >= qFor(s, socket.id).options.length) return reply({ ok: false, reason: 'bad' });
    if (s.answers.has(socket.id)) return reply({ ok: false, reason: 'answered' });
    const correct = applyAnswer(lobby, socket.id, index);
    reply({ ok: true, correct, points: correct ? questionPoints(qFor(s, socket.id)) : 0 });
  }

  function onSkip(socket, ack, round) {
    const reply = typeof ack === 'function' ? ack : () => {};
    const r = room(socket);
    if (!r) return reply({ ok: false });
    const { lobby, s } = r;
    // Only the explanation can be skipped; questions run on the clock.
    if (s.phase !== 'explain') return reply({ ok: false, reason: 'closed' });
    if (round != null && round !== s.idx + 1) return reply({ ok: false, reason: 'stale' });
    s.votes.add(socket.id);
    recovery.save(lobby);
    io.to(lobby.id).emit('ss_progress', progress(lobby));
    reply({ ok: true });
    maybeAdvance(lobby);
  }

  function sync(socket) {
    const r = room(socket);
    if (!r) return;
    const { lobby, s } = r;
    if (s.phase === 'question') {
      socket.emit('ss_question', { ...questionPublic(s, socket.id), streak: s.totals.get(socket.id)?.streak || 0 });
      const mine = s.answers.get(socket.id);
      if (mine) socket.emit('ss_mine', { index: mine.index, correct: mine.correct });
    } else if (s.phase === 'cyber') {
      socket.emit('ss_cyber', { msLeft: Math.max(0, s.endsAt - Date.now()), from: s.cyberAt + 1, count: s.queue.length - s.cyberAt });
      return;
    } else if (s.phase === 'explain' && s.reveal) {
      const rv = s.tracks ? s.reveals[trackFor(s, socket.id)] : s.reveal;
      // A freshly mounted client has no question to render behind the reveal.
      socket.emit('ss_question', { ...questionPublic(s, socket.id), streak: s.totals.get(socket.id)?.streak || 0 });
      socket.emit('ss_reveal', { ...rv, voted: s.votes.has(socket.id), msLeft: Math.max(0, s.endsAt - Date.now()) });
    } else {
      return;
    }
    socket.emit('ss_progress', progress(lobby));
  }

  // ── Leaving, resetting ────────────────────────────────────────────────────

  function onLeave(lobby, socketId) {
    const s = lobby.ss;
    if (!s) return;
    s.votes.delete(socketId);
    if (!humans(lobby).length) {
      clearTimeout(s.timer);
      clearBots(s);
      recovery.end(lobby);
      lobbies.delete(lobby.id);
      return;
    }
    recovery.save(lobby);
    if (!s.pausedAt && (s.phase === 'question' || s.phase === 'explain')) {
      io.to(lobby.id).emit('ss_progress', progress(lobby));
      if (s.phase === 'question') allAnswered(lobby);
      else maybeAdvance(lobby);
    }
  }

  function setPick(lobby, playerId, exam) {
    if (!lobby.ssPicks) lobby.ssPicks = new Map();
    lobby.ssPicks.set(playerId, exam);
  }

  /** The players' own HY tracks, for the lobby. */
  const picksOf = (lobby) => Object.fromEntries([...(lobby.ssPicks || new Map())].filter(([id]) => lobby.players.has(id)));

  function reset(lobby) {
    const s = lobby.ss;
    if (!s) return;
    clearTimeout(s.timer);
    clearBots(s);
    if (s.phase !== 'done') recovery.end(lobby);
    lobby.ss = null;
  }

  function attach(socket) {
    recovery.attach(socket);
    bindFocus(socket);
    socket.on('set_ss_options', ({ options } = {}, ack) => {
      const reply = typeof ack === 'function' ? ack : () => {};
      const lobby = lobbies.get(socket.lobbyId);
      if (!lobby || lobby.gameMode !== 'system_sprint') return reply({ ok: false });
      if (lobby.hostId !== socket.id) return reply({ ok: false, error: 'Only the host can change the settings.' });
      if (lobby.status !== 'waiting') return reply({ ok: false, error: 'The match has already started.' });
      const opts = sanitizeOptions(options);
      if (opts.skipPlayers) {
        const ids = new Set(opts.skipPlayers.map(id => id === 'host' ? socket.id : id));
        opts.skipPlayers = humans(lobby).filter(p => ids.has(p.id)).map(p => p.id);
      }
      lobby.ssOptions = opts;
      // The host's own track for HY "each picks", chosen on the home page.
      if (HY_EXAMS.includes(options?.myExam)) setPick(lobby, socket.id, options.myExam);
      io.to(lobby.id).emit('lobby_update', lobbyPayload(lobby));
      reply({ ok: true, options: lobby.ssOptions });
    });
    // HY "each picks": this player's own track (Step 1, Step 2 CK or Mix).
    socket.on('ss_pick_exam', ({ exam } = {}, ack) => {
      const reply = typeof ack === 'function' ? ack : () => {};
      const lobby = lobbies.get(socket.lobbyId);
      if (!lobby || lobby.gameMode !== 'system_sprint' || !lobby.players.has(socket.id)) return reply({ ok: false });
      if (lobby.status !== 'waiting') return reply({ ok: false, error: 'The match has already started.' });
      if (!HY_EXAMS.includes(exam)) return reply({ ok: false });
      setPick(lobby, socket.id, exam);
      io.to(lobby.id).emit('lobby_update', lobbyPayload(lobby));
      reply({ ok: true });
    });
    socket.on('ss_answer', (payload, ack) => onAnswer(socket, payload, ack));
    socket.on('ss_skip', (_payload, ack) => onSkip(socket, typeof _payload === 'function' ? _payload : ack, _payload?.round));
    socket.on('ss_sync', () => sync(socket));
    // The questions this player has done, { id: lastDoneMs }, from their
    // browser. Used only for the room's "skip questions done" setting.
    socket.on('ss_seen', ({ seen } = {}) => {
      if (!seen || typeof seen !== 'object') return;
      const now = Date.now();
      const rows = Object.entries(seen)
        .filter(([id, ts]) => /^(?:[A-Z]{2,5}-\d{3,4}|PU-s[12](?:-[a-z0-9]{1,8}){1,4}-\d{3,4})$/.test(id) && Number.isFinite(Number(ts)) && Number(ts) <= now + DAY_MS)
        .sort((a, b) => Number(b[1]) - Number(a[1]))
        .slice(0, 30000);
      socket.ssSeen = new Map(rows.map(([id, ts]) => [id, Number(ts)]));
    });
  }

  return {
    MAX_PLAYERS, QUESTION_MS, EXPLAIN_MS, CYBER_QUESTION_MS, CYBER_INTRO_MS,
    sanitizeOptions, start, attach, onLeave, reset, catalog, picksOf,
    disconnect: recovery.disconnect, flush: recovery.flush,
    // exported for tests
    _buildRun: buildRun,
  };
};

module.exports.examFits = examFits;
module.exports.sanitizeOptions = sanitizeOptions;
