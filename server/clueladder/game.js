'use strict';
const { recordKind } = require('../social/answerKinds');


/**
 * Clue Ladder — name the disease in as few clues as you can.
 *
 * Each round is one case from the bank (server/clueladder/bank). Everyone
 * starts on the same vague first clue. A player guesses a diagnosis; a wrong
 * guess (or a pass) costs one attempt and unlocks THEIR next clue, which is
 * more specific than the last. Six clues, so six attempts. Players climb at
 * their own pace — a fast player's progress shows as a count, never as what
 * they guessed, so nobody can copy.
 *
 * Attempts are the score, like golf: solved on attempt k counts k, not solved
 * counts 7. Fewest total attempts wins; ties go to more cases solved, then to
 * less total time. Points (for XP and the podium) are 100 × (7 − attempts).
 *
 * Guesses must name a diagnosis from the system's list (the client offers it
 * as autocomplete). A guess that is not on the list, or one already tried,
 * costs nothing and is simply refused.
 *
 * Wire protocol
 *   → set_cl_options {options}     host, in the lobby
 *   → cl_guess {text} ack          a diagnosis
 *   → cl_pass ack                  skip to the next clue (costs an attempt)
 *   → cl_skip ack                  on the answer screen: "done reading, next
 *                                  case" (a vote; the case moves on when every
 *                                  human has voted, or when the clock runs out)
 *   → cl_sync                      "send me where we are"
 *   ← cl_round    the case number, its group, the answer list, the clock
 *   ← cl_me       your own clues, guesses and attempts
 *   ← cl_progress everyone's attempts and whether they are done (not what)
 *   ← cl_reveal   the answer, every clue, everyone's guesses, standings
 *   ← cl_ready    during the reveal: how many humans are ready to move on
 *
 * Every clue travels with its "why" notes (bank/why.js) as `notes`, one list
 * per clue, so the client can highlight findings and explain them.
 *
 * When every HUMAN is done (solved, out or skipped) the case ends at once:
 * bots still climbing finish instantly on the plan they were given, so a solo
 * player never waits on bots and the bots' scores stay what they would have
 * been. When every human is ready during the reveal, the next case starts.
 *   ← game_over   the shared event, with gameMode 'clue_ladder'
 *
 * Picture Ladder (options.picture): the same game, but each case opens with
 * an FA Images figure beside its vague first clue, and the clues sharpen from
 * there. Neurology and Musculoskeletal & Skin (PICTURE_SYSTEMS); the host
 * picks which. Figures come from the
 * admin-imported fa_images table at match start and are matched to a case by
 * the diagnosis name or one of its aliases; a case with no figure is left
 * out. cl_round carries `picture` ({ url, modality }) and cl_reveal adds
 * `picture.reveal`, the unblurred figure when the row has one.
 */

const bank = require('./bank');
const createFaImages = require('../faimages');

const COUNT_CHOICES = [5, 10, 15, 20];
const SECOND_CHOICES = [60, 90, 120, 180];
// Skip diseases a human in the room has had within this many days (0 = off,
// 1 = today only). Each player's browser sends its own record (cl_seen);
// the server also remembers per signed-in account, in memory.
const SKIP_CHOICES = [0, 1, 3, 7];
const DEFAULTS = Object.freeze({ systems: [], count: 10, seconds: 90, hyOnly: true, skipDays: 1, hideTopic: false, showDdx: false, picture: false });
// The systems Picture Ladder plays (FA Images chapters with written ladders).
const PICTURE_SYSTEMS = ['neuro', 'msk'];
const MAX_PLAYERS = 20;
const MAX_ATTEMPTS = bank.CLUE_COUNT;      // one guess per clue
const FAIL_ATTEMPTS = MAX_ATTEMPTS + 1;    // what an unsolved case counts
const INTRO_MS = 2600;
// The answer screen: long enough to read the study note properly. Everyone
// votes to move on when they have finished reading, which ends it early.
const REVEAL_MS = 60000;
const SEEN_KEEP_DAYS = 14;
const SEEN_MAX = 2000;

/** 'YYYY-MM-DD' → a day number (days since the epoch), or null. */
function dayNum(s) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || ''));
  if (!m) return null;
  return Math.floor(Date.UTC(+m[1], +m[2] - 1, +m[3]) / 86400000);
}
const utcToday = () => Math.floor(Date.now() / 86400000);
const GRACE_MS = 400;

// Bots: which attempt they solve on, and how often they never get it.
const BOT_PROFILE = {
  easy:   { from: 3, to: 6, fail: 0.25, gapMs: [6000, 10000] },
  hard:   { from: 2, to: 4, fail: 0.1,  gapMs: [4500, 8000] },
  expert: { from: 1, to: 3, fail: 0.03, gapMs: [3500, 6500] },
};

const SYSTEM_IDS = new Set(bank.SYSTEMS.map(s => s.id));
// Classic and Picture play disease systems; Drug Ladder plays drug systems.
const DISEASE_SYSTEMS = bank.SYSTEMS.filter(s => s.kind !== 'drug').map(s => s.id);
const DRUG_SYSTEMS = bank.SYSTEMS.filter(s => s.kind === 'drug').map(s => s.id);

function sanitizeOptions(raw) {
  const o = raw && typeof raw === 'object' ? raw : {};
  const out = {
    systems: Array.isArray(o.systems) ? [...new Set(o.systems.filter(s => SYSTEM_IDS.has(s)))] : [],
    count: COUNT_CHOICES.includes(Number(o.count)) ? Number(o.count) : DEFAULTS.count,
    seconds: SECOND_CHOICES.includes(Number(o.seconds)) ? Number(o.seconds) : DEFAULTS.seconds,
    // HY only skips the low-yield diagnoses (bank/lowyield.js) as cases.
    hyOnly: typeof o.hyOnly === 'boolean' ? o.hyOnly : DEFAULTS.hyOnly,
    skipDays: SKIP_CHOICES.includes(Number(o.skipDays)) ? Number(o.skipDays) : DEFAULTS.skipDays,
    // For everyone in the room, set by the host: hide the system and topic
    // while a case is open (the answer screen still shows them) …
    hideTopic: typeof o.hideTopic === 'boolean' ? o.hideTopic : DEFAULTS.hideTopic,
    // … and show, under every open clue, which diagnoses it narrows down to.
    showDdx: typeof o.showDdx === 'boolean' ? o.showDdx : DEFAULTS.showDdx,
    picture: o.picture === true,
    // Drug Ladder: the same game, but every case is a drug to name
    // (clinical use → adverse effects → mechanism). Not with Picture.
    drugs: o.drugs === true && o.picture !== true,
  };
  // Picture Ladder plays its own systems only (all of them when none is picked).
  if (out.picture) {
    const mine = out.systems.filter(s => PICTURE_SYSTEMS.includes(s));
    out.systems = mine.length ? mine : PICTURE_SYSTEMS.slice();
  } else {
    // Each mode plays only its own kind of system (all of them when none is picked).
    const own = out.drugs ? DRUG_SYSTEMS : DISEASE_SYSTEMS;
    const mine = out.systems.filter(s => own.includes(s));
    out.systems = mine.length ? mine : own.slice();
  }
  return out;
}

// ── Picture Ladder: FA Images figures matched to cases ──────────────────────
// Sign → answer key, for figures labelled by a sign rather than the disease.
const FIGURE_HINTS = Object.entries(require('./bank/figure-hints'))
  .map(([sign, name]) => [bank.norm(sign), bank.resolve(name)])
  .filter(([, key]) => key);
const IMAGE_WORDS = /\b(?:on |seen on |at )?(?:mri|ct|ct scan|x ray|xray|radiograph|angiogram|angiography|fundoscopy|funduscopy|fundus|histology|histopathology|biopsy|gross|gross specimen|imaging|image|appearance|findings?|specimen|axial|sagittal|coronal|stain|micrograph)\b/g;

/** The diagnosis a figure's answer names, or null. */
function answerForFigure(text) {
  const raw = String(text || '');
  const tries = [raw, raw.replace(/\(.*?\)/g, ' '), ...raw.split(/[\/,;:()]|\s[-–—]\s|\bvs\.?\b|\bwith\b|\bdue to\b|\bfrom\b/i)];
  for (const t of tries) {
    for (const v of [t, bank.norm(t).replace(IMAGE_WORDS, ' ')]) {
      const k = bank.resolve(v);
      if (k) return k;
    }
  }
  // Last: the longest alias written inside the label ("CT of an epidural hematoma").
  const label = ` ${bank.norm(raw)} `;
  let best = null, len = 0;
  for (const a of bank.answers.values()) {
    for (const al of a.aliases) {
      if (al.length >= 5 && al.length > len && label.includes(` ${al} `)) { best = a.key; len = al.length; }
    }
  }
  if (best) return best;
  // Then a sign the figure may be labelled with ("Heliotrope rash"); longest wins.
  for (const [sign, key] of FIGURE_HINTS) {
    if (sign.length > len && label.includes(` ${sign} `)) { best = key; len = sign.length; }
  }
  return best;
}

const pointsFor = (attempts) => Math.max(0, 100 * (FAIL_ATTEMPTS - attempts));
const nameOf = (key) => bank.answers.get(key)?.name || key;

module.exports = function createClueLadder({ io, lobbies, shuffle, awardXP, lobbyPayload, getSupabase = () => null }) {
  const humans = (lobby) => [...lobby.players.values()].filter(p => !p.isBot);
  const fa = createFaImages({ getSupabase, shuffle });

  /**
   * answerKey -> [figure rows] for the chosen Picture Ladder chapters (FA
   * Images chapter ids match the bank's system ids), plus the labels that
   * matched nothing.
   */
  async function figures(chapters = PICTURE_SYSTEMS) {
    const { rows } = await fa.loadBank();
    const byAnswer = new Map();
    const unmatched = [];
    for (const r of rows) {
      if (!chapters.includes(r.system)) continue;
      const key = answerForFigure(r.answer);
      if (!key) { unmatched.push(r.answer); continue; }
      if (!byAnswer.has(key)) byAnswer.set(key, []);
      byAnswer.get(key).push(r);
    }
    const mine = rows.filter(r => chapters.includes(r.system));
    return { byAnswer, unmatched, figures: mine.length, rows: mine };
  }

  async function pictureCatalog() {
    const { byAnswer, unmatched, figures: n, rows } = await figures();
    const cases = bank.cases.filter(c => byAnswer.has(c.answer));
    // Each picture system on its own, for the ward picker: the cases whose
    // diagnosis has a figure from that chapter.
    const bySystem = Object.fromEntries(PICTURE_SYSTEMS.map(id => {
      const keys = new Set([...byAnswer].filter(([, list]) => list.some(r => r.system === id)).map(([k]) => k));
      const mine = bank.cases.filter(c => keys.has(c.answer));
      return [id, { figures: rows.filter(r => r.system === id).length, ready: mine.length, hyReady: mine.filter(c => c.hy).length }];
    }));
    return {
      systems: bank.SYSTEMS.filter(s => PICTURE_SYSTEMS.includes(s.id)).map(s => ({ ...s, ...bySystem[s.id] })),
      figures: n,
      ready: cases.length,
      hyReady: cases.filter(c => c.hy).length,
      diagnoses: byAnswer.size,
      unmatched: [...new Set(unmatched)].sort(),
    };
  }

  function catalog() {
    return {
      systems: bank.SYSTEMS.filter(s => s.kind !== 'drug'),
      // Drug Ladder systems: `of` is the disease system they belong to.
      drugSystems: bank.SYSTEMS.filter(s => s.kind === 'drug'),
      counts: COUNT_CHOICES,
      seconds: SECOND_CHOICES,
      skipDays: SKIP_CHOICES,
      clues: bank.CLUE_COUNT,
      total: bank.cases.filter(c => DISEASE_SYSTEMS.includes(c.system)).length,
      hyTotal: bank.cases.filter(c => c.hy && DISEASE_SYSTEMS.includes(c.system)).length,
    };
  }

  // ── Diseases already had ──────────────────────────────────────────────────
  // socket.clSeen: Map(answerKey -> day number), from the player's browser,
  // with socket.clToday their own calendar day. byUser: the same per account.
  const byUser = new Map();   // userId -> Map(answerKey -> day number)

  function trimSeen(m, today) {
    for (const [k, d] of m) if (today - d > SEEN_KEEP_DAYS) m.delete(k);
    while (m.size > SEEN_MAX) m.delete(m.keys().next().value);
  }

  /** Every disease any human in the room has had within `days` days. */
  function seenBy(lobby, days) {
    const out = new Set();
    if (!days) return out;
    for (const p of humans(lobby)) {
      const sock = io.sockets.sockets.get(p.id);
      const today = sock?.clToday ?? utcToday();
      for (const m of [sock?.clSeen, sock?.userId ? byUser.get(sock.userId) : null]) {
        if (!m) continue;
        for (const [k, d] of m) if (today - d < days) out.add(k);
      }
    }
    return out;
  }

  /** This case's disease now counts as had, for every human in the room. */
  function markSeen(lobby, key) {
    for (const p of humans(lobby)) {
      const sock = io.sockets.sockets.get(p.id);
      if (!sock) continue;
      const today = sock.clToday ?? utcToday();
      if (!(sock.clSeen instanceof Map)) sock.clSeen = new Map();
      sock.clSeen.delete(key);
      sock.clSeen.set(key, today);
      if (sock.userId) {
        let m = byUser.get(sock.userId);
        if (!m) { m = new Map(); byUser.set(sock.userId, m); }
        m.delete(key);
        m.set(key, today);
        trimSeen(m, today);
      }
    }
  }

  /**
   * The cases for a match: the pool the host chose, one case per disease,
   * diseases nobody has had lately first. If there are not enough fresh ones
   * the run is topped up with seen ones (and the room is told), rather than
   * coming up short.
   */
  function buildRun(opts, lobby, byAnswer = null) {
    // Picture Ladder: every case that has a figure (whatever its system, so a
    // neuro figure of a craniopharyngioma still plays the Endocrine ladder).
    const pool = byAnswer
      ? bank.cases.filter(c => byAnswer.has(c.answer) && (!opts.hyOnly || c.hy))
      : bank.cases.filter(c => (!opts.systems.length || opts.systems.includes(c.system)) && (!opts.hyOnly || c.hy));
    const seen = seenBy(lobby, opts.skipDays);
    const pick = (list, taken) => {
      const out = [];
      for (const c of shuffle([...list])) if (!taken.has(c.answer)) { taken.add(c.answer); out.push(c); }
      return out;
    };
    const taken = new Set();
    const fresh = pick(pool.filter(c => !seen.has(c.answer)), taken);
    const stale = pick(pool.filter(c => seen.has(c.answer)), taken);
    const queue = [...fresh, ...stale].slice(0, opts.count);
    const span = opts.skipDays === 1 ? 'today' : `in the last ${opts.skipDays} days`;
    let notice = null;
    if (opts.skipDays && seen.size) {
      const skipped = new Set(pool.filter(c => seen.has(c.answer)).map(c => c.answer)).size;
      if (fresh.length >= queue.length) {
        notice = `Skipping ${skipped} disease${skipped === 1 ? '' : 's'} you have had ${span}. ${fresh.length - queue.length} new ones left after this match.`;
      } else if (fresh.length) {
        notice = `Only ${fresh.length} new disease${fresh.length === 1 ? '' : 's'} left in this selection, so ${queue.length - fresh.length} you have had ${span} are coming round again.`;
      } else {
        notice = `You have had every disease in this selection ${span}, so they are coming round again.`;
      }
    }
    return { queue, notice };
  }

  // ── State helpers ─────────────────────────────────────────────────────────

  const freshRun = () => ({ attempts: 0, guesses: [], solved: false, out: false, skipped: false, doneAt: null });

  function mine(s, playerId) {
    const r = s.runs.get(playerId) || freshRun();
    const c = s.queue[s.idx];
    // One clue per attempt still to make; once done (solved or out) the
    // whole ladder is theirs to read while the others finish.
    const shown = r.solved || r.out ? MAX_ATTEMPTS : Math.min(MAX_ATTEMPTS, r.attempts + 1);
    return {
      index: s.idx + 1,
      clues: c.clues.slice(0, shown),
      notes: (c.notes || []).slice(0, shown),
      ddx: s.opts.showDdx ? (c.ddx || []).slice(0, shown) : null,
      attempts: r.attempts,
      guesses: r.guesses.map(g => ({ name: g.name, correct: g.correct, pass: g.pass })),
      solved: r.solved,
      out: r.out,
      skipped: r.skipped,
      maxAttempts: MAX_ATTEMPTS,
    };
  }

  function progress(lobby) {
    const s = lobby.cl;
    return [...lobby.players.values()].map(p => {
      const r = s.runs.get(p.id) || freshRun();
      return { id: p.id, attempts: r.attempts, solved: r.solved, out: r.out, skipped: r.skipped };
    });
  }

  function standings(lobby) {
    const s = lobby.cl;
    return [...lobby.players.values()].map(p => {
      const t = s.totals.get(p.id) || { attempts: 0, solved: 0, points: 0, ms: 0, played: 0 };
      return { id: p.id, username: p.username, isBot: Boolean(p.isBot), ...t };
    }).sort((a, b) => a.attempts - b.attempts || b.solved - a.solved || a.ms - b.ms);
  }

  const isDone = (lobby, id) => {
    const r = lobby.cl.runs.get(id);
    return Boolean(r && (r.solved || r.out));
  };
  const everyoneDone = (lobby) => [...lobby.players.keys()].every(id => isDone(lobby, id));
  const humansDone = (lobby) => humans(lobby).every(p => isDone(lobby, p.id));

  /** Bots finish their planned climb at once (used when the humans are all done). */
  function settleBots(lobby) {
    const s = lobby.cl;
    clearBots(s);
    for (const [botId, plan] of s.botPlans || []) {
      if (!lobby.players.has(botId)) continue;
      for (const key of plan) {
        if (isDone(lobby, botId)) break;
        applyGuess(lobby, botId, key, { quiet: true });
      }
    }
  }

  /** After any move: end the case early once nobody human is still climbing. */
  function maybeEndEarly(lobby, delay = 900) {
    const s = lobby.cl;
    if (s.phase !== 'playing') return;
    if (everyoneDone(lobby) || humansDone(lobby)) {
      clearTimeout(s.timer);
      s.timer = setTimeout(() => {
        if (lobby.cl !== s || s.phase !== 'playing') return;
        settleBots(lobby);
        io.to(lobby.id).emit('cl_progress', { players: progress(lobby) });
        reveal(lobby);
      }, delay);
    }
  }

  // ── A match ───────────────────────────────────────────────────────────────

  function start(lobby) {
    const opts = sanitizeOptions(lobby.clOptions);
    if (opts.picture) return startPicture(lobby, opts);
    const { queue, notice } = buildRun(opts, lobby);
    if (!queue.length) {
      io.to(lobby.id).emit('error', { message: opts.drugs ? 'No Drug Ladder cases for that choice yet.' : 'No Clue Ladder cases for that choice yet.' });
      return;
    }
    begin(lobby, opts, queue, notice, bank.answerList(opts.systems));
  }

  /** Picture Ladder: load the figures, keep the cases that have one, attach it. */
  async function startPicture(lobby, opts) {
    if (lobby.clStarting) return;
    lobby.clStarting = true;
    let found;
    try { found = await figures(opts.systems); }
    catch (err) { found = { byAnswer: new Map() }; console.warn('[clue ladder] figures unavailable —', err.message); }
    finally { lobby.clStarting = false; }
    if (!lobbies.has(lobby.id) || lobby.status !== 'waiting') return;
    const { queue, notice } = buildRun(opts, lobby, found.byAnswer);
    if (!queue.length) {
      const names = bank.SYSTEMS.filter(s => opts.systems.includes(s.id)).map(s => s.name).join(' or ');
      io.to(lobby.id).emit('error', { message: `No Picture Ladder cases yet: no ${names} figure in FA Images matches a case. Try Classic.` });
      return;
    }
    const withFigures = queue.map(c => {
      const list = found.byAnswer.get(c.answer);
      const r = list[Math.floor(Math.random() * list.length)];
      return { ...c, picture: { url: r.image_url, modality: r.modality || null, reveal: r.reveal_image_url || null } };
    });
    // The answer list: the picture systems' diagnoses, plus any other system's
    // that has a figure in play (so it can be typed).
    const list = bank.answerList(opts.systems);
    const have = new Set(list.map(a => a.key));
    for (const key of found.byAnswer.keys()) if (!have.has(key)) { have.add(key); list.push(...bank.answerList([bank.answers.get(key).system]).filter(a => a.key === key)); }
    list.sort((x, y) => x.name.localeCompare(y.name));
    begin(lobby, opts, withFigures, notice, list);
  }

  function begin(lobby, opts, queue, notice, answerList) {
    lobby.status = 'clue_ladder';
    lobby.cl = {
      opts, queue, notice, idx: -1, phase: 'intro', seconds: opts.seconds,
      answers: answerList.map(a => ({ name: a.name, aliases: a.aliases })),
      runs: new Map(), totals: new Map(), timer: null, botTimers: [],
      opensAt: 0, endsAt: 0, reveal: null, revealAt: 0, history: [],
      botPlans: new Map(), ready: new Set(),
      record: new Map(),   // playerId -> [{ group, system, answer, solved, attempts }]
    };
    for (const p of lobby.players.values()) {
      p.score = 0;
      lobby.cl.totals.set(p.id, { attempts: 0, solved: 0, points: 0, ms: 0, played: 0 });
    }
    io.to(lobby.id).emit('game_start', { gameMode: 'clue_ladder', total: queue.length });
    setTimeout(() => next(lobby), 900);
  }

  function roundPublic(s) {
    const c = s.queue[s.idx];
    const sys = bank.SYSTEMS.find(x => x.id === c.system);
    const hide = s.opts.hideTopic;
    return {
      index: s.idx + 1,
      total: s.queue.length,
      // Hidden from everyone while the case is open; the reveal names them.
      group: hide ? null : c.group,
      system: hide || !sys ? null : { id: sys.id, name: sys.name, icon: sys.icon },
      hidden: hide,
      showDdx: s.opts.showDdx,
      drugs: !!s.opts.drugs,
      seconds: s.seconds,
      maxAttempts: MAX_ATTEMPTS,
      answers: s.answers,
      notice: s.idx === 0 ? s.notice : null,
      // The figure shows from the first clue (the unblurred one waits for the reveal).
      picture: c.picture ? { url: c.picture.url, modality: c.picture.modality } : null,
    };
  }

  function clearBots(s) {
    for (const t of s.botTimers) clearTimeout(t);
    s.botTimers = [];
  }

  function next(lobby) {
    const s = lobby.cl;
    if (!s || lobby.status !== 'clue_ladder') return;
    s.idx += 1;
    if (s.idx >= s.queue.length) return finish(lobby, 'complete');
    s.phase = 'intro';
    s.reveal = null;
    s.botPlans = new Map();
    s.ready = new Set();
    s.runs = new Map([...lobby.players.keys()].map(id => [id, freshRun()]));
    s.opensAt = Date.now() + INTRO_MS;
    s.endsAt = s.opensAt + s.seconds * 1000;
    io.to(lobby.id).emit('cl_round', { ...roundPublic(s), phase: 'intro', msToOpen: INTRO_MS, msLeft: s.seconds * 1000 });
    clearTimeout(s.timer);
    s.timer = setTimeout(() => open(lobby), INTRO_MS);
  }

  function sendMine(lobby, playerId) {
    const sock = io.sockets.sockets.get(playerId);
    if (sock) sock.emit('cl_me', mine(lobby.cl, playerId));
  }

  function open(lobby) {
    const s = lobby.cl;
    if (!s || lobby.status !== 'clue_ladder' || s.phase !== 'intro') return;
    s.phase = 'playing';
    s.endsAt = Date.now() + s.seconds * 1000;
    io.to(lobby.id).emit('cl_open', { index: s.idx + 1, msLeft: s.seconds * 1000 });
    for (const p of lobby.players.values()) if (!p.isBot) sendMine(lobby, p.id);
    io.to(lobby.id).emit('cl_progress', { players: progress(lobby) });
    s.timer = setTimeout(() => reveal(lobby), s.seconds * 1000 + GRACE_MS);
    for (const bot of lobby.players.values()) if (bot.isBot) scheduleBot(lobby, bot);
  }

  // One bot's climb for this case: wrong guesses from the same group (then
  // anywhere) until its target attempt, then the answer — or never.
  function scheduleBot(lobby, bot) {
    const s = lobby.cl;
    const prof = BOT_PROFILE[bot.difficulty] || BOT_PROFILE.hard;
    const c = s.queue[s.idx];
    const fails = Math.random() < prof.fail;
    const target = fails ? FAIL_ATTEMPTS : prof.from + Math.floor(Math.random() * (prof.to - prof.from + 1));
    const sameGroup = shuffle(bank.cases.filter(x => x.system === c.system && x.group === c.group && x.answer !== c.answer).map(x => x.answer));
    const anyOther = shuffle([...bank.answers.values()].filter(a => a.key !== c.answer && a.system === c.system).map(a => a.key));
    const wrongs = [...new Set([...sameGroup, ...anyOther])];
    const plan = [];
    for (let k = 1; k <= Math.min(target, MAX_ATTEMPTS); k++) plan.push(k === target ? c.answer : wrongs[k - 1]);
    s.botPlans.set(bot.id, plan);
    let at = 0;
    for (let k = 1; k <= plan.length; k++) {
      at += prof.gapMs[0] + Math.random() * (prof.gapMs[1] - prof.gapMs[0]);
      const key = plan[k - 1];
      s.botTimers.push(setTimeout(() => {
        if (lobby.cl !== s || s.phase !== 'playing' || !lobby.players.has(bot.id)) return;
        applyGuess(lobby, bot.id, key);
      }, at));
    }
  }

  /** key = an answer key, or null for a pass. Returns the outcome string. */
  function applyGuess(lobby, playerId, key, { quiet = false } = {}) {
    const s = lobby.cl;
    const r = s.runs.get(playerId);
    if (!r || r.solved || r.out) return 'done';
    const c = s.queue[s.idx];
    if (key && r.guesses.some(g => g.key === key)) return 'repeat';
    const correct = key === c.answer;
    r.attempts += 1;
    r.guesses.push({ key, name: key ? nameOf(key) : null, correct, pass: !key });
    if (correct) { r.solved = true; r.doneAt = Date.now(); }
    else if (r.attempts >= MAX_ATTEMPTS) { r.out = true; r.doneAt = Date.now(); }
    if (quiet) return correct ? 'correct' : 'wrong';
    io.to(lobby.id).emit('cl_progress', { players: progress(lobby) });
    maybeEndEarly(lobby);
    return correct ? 'correct' : 'wrong';
  }

  function guard(socket, ack) {
    const reply = typeof ack === 'function' ? ack : () => {};
    const lobby = lobbies.get(socket.lobbyId);
    const s = lobby?.cl;
    if (!lobby || !s || lobby.status !== 'clue_ladder' || !lobby.players.has(socket.id)) { reply({ ok: false }); return null; }
    if (s.phase !== 'playing' || Date.now() > s.endsAt + GRACE_MS) { reply({ ok: false, reason: 'closed' }); return null; }
    return { lobby, s, reply };
  }

  function onGuess(socket, payload, ack) {
    const g = guard(socket, ack);
    if (!g) return;
    const text = String(payload?.text || '').slice(0, 120);
    const key = bank.resolve(text);
    if (!key || !g.s.answers.some(a => bank.resolve(a.name) === key)) {
      return g.reply({ ok: false, reason: 'unknown', me: mine(g.s, socket.id) });
    }
    const result = applyGuess(g.lobby, socket.id, key);
    g.reply({ ok: result === 'correct' || result === 'wrong', result, name: nameOf(key), me: mine(g.s, socket.id) });
  }

  function onPass(socket, ack) {
    const g = guard(socket, ack);
    if (!g) return;
    const result = applyGuess(g.lobby, socket.id, null);
    g.reply({ ok: result === 'wrong', result: result === 'wrong' ? 'pass' : result, me: mine(g.s, socket.id) });
  }

  /**
   * cl_skip, on the answer screen only: "I have finished reading". The next
   * case starts as soon as every human has voted (bots never hold it up).
   */
  function onSkip(socket, ack) {
    const reply = typeof ack === 'function' ? ack : () => {};
    const lobby = lobbies.get(socket.lobbyId);
    const s = lobby?.cl;
    if (!lobby || !s || lobby.status !== 'clue_ladder' || !lobby.players.has(socket.id)) return reply({ ok: false });
    if (s.phase === 'reveal') {
      s.ready.add(socket.id);
      const total = humans(lobby).length;
      const count = humans(lobby).filter(p => s.ready.has(p.id)).length;
      io.to(lobby.id).emit('cl_ready', { count, total });
      if (count >= total) {
        clearTimeout(s.timer);
        s.timer = setTimeout(() => next(lobby), 250);
      }
      return reply({ ok: true, result: 'ready', count, total });
    }
    return reply({ ok: false, reason: 'closed' });
  }

  function reveal(lobby) {
    const s = lobby.cl;
    if (!s || lobby.status !== 'clue_ladder' || s.phase !== 'playing') return;
    clearTimeout(s.timer);
    clearBots(s);
    s.phase = 'reveal';
    const c = s.queue[s.idx];

    const results = [];
    for (const p of lobby.players.values()) {
      const r = s.runs.get(p.id) || freshRun();
      const attempts = r.solved ? r.attempts : FAIL_ATTEMPTS;
      const ms = r.solved ? Math.max(0, r.doneAt - (s.endsAt - s.seconds * 1000)) : s.seconds * 1000;
      const t = s.totals.get(p.id) || { attempts: 0, solved: 0, points: 0, ms: 0, played: 0 };
      t.attempts += attempts;
      t.solved += r.solved ? 1 : 0;
      t.points += pointsFor(attempts);
      t.ms += ms;
      t.played += 1;
      const seen = r.solved || r.out ? r.attempts : r.attempts + 1;
      recordKind(lobby, p.id, c.clues.slice(0, Math.max(1, seen)));
      s.totals.set(p.id, t);
      if (!s.record.has(p.id)) s.record.set(p.id, []);
      s.record.get(p.id).push({ group: c.group, system: c.system, answer: nameOf(c.answer), solved: r.solved, attempts });
      p.score = t.points;
      results.push({
        id: p.id, username: p.username, isBot: Boolean(p.isBot),
        solved: r.solved, attempts, seconds: r.solved ? Math.round(ms / 100) / 10 : null,
        guesses: r.guesses.map(g => (g.pass ? '(next clue)' : g.name)),
        skipped: r.skipped,
      });
    }
    results.sort((a, b) => a.attempts - b.attempts || (a.seconds ?? 1e9) - (b.seconds ?? 1e9));

    s.history.push({
      index: s.idx + 1, answer: nameOf(c.answer), group: c.group,
      solvedBy: results.filter(r => r.solved).length,
      best: results[0]?.solved ? results[0].attempts : null,
    });
    markSeen(lobby, c.answer);
    s.reveal = {
      answerKey: c.answer,
      brief: bank.answers.get(c.answer)?.brief || null,
      index: s.idx + 1, total: s.queue.length,
      answer: nameOf(c.answer), group: c.group, clues: c.clues, notes: c.notes || [], ddx: c.ddx || [],
      picture: c.picture || null,
      system: (() => { const y = bank.SYSTEMS.find(x => x.id === c.system); return y ? { id: y.id, name: y.name, icon: y.icon } : null; })(),
      results, standings: standings(lobby),
      isLast: s.idx >= s.queue.length - 1, msLeft: REVEAL_MS,
    };
    s.revealAt = Date.now();
    io.to(lobby.id).emit('cl_reveal', s.reveal);
    s.timer = setTimeout(() => next(lobby), REVEAL_MS);
  }

  function finish(lobby, reason) {
    const s = lobby.cl;
    if (!s || lobby.status === 'game_over') return;
    clearTimeout(s.timer);
    clearBots(s);
    s.phase = 'done';
    lobby.status = 'game_over';

    const rows = standings(lobby);
    const sorted = rows.map(r => lobby.players.get(r.id)).filter(Boolean);
    lobby.correctCounts = new Map(rows.map(r => [r.id, r.solved]));
    lobby.answeredCounts = new Map(rows.map(r => [r.id, r.played]));
    lobby.questionIdx = Math.max(0, s.history.length - 1);

    const players = rows.map((r, i) => ({
      id: r.id, username: r.username, isBot: r.isBot, place: i + 1,
      attempts: r.attempts, solved: r.solved, played: r.played, score: r.points,
      seconds: Math.round(r.ms / 100) / 10, lives: 0, alive: true,
      review: reviewFor(s.record.get(r.id) || []),
    }));
    io.to(lobby.id).emit('game_over', {
      gameMode: 'clue_ladder', reason,
      winner: players[0]?.username || null,
      players, total: s.queue.length, history: s.history,
    });
    awardXP(lobby, sorted).catch(err => console.error('[awardXP clue ladder]', err.message));
  }

  /**
   * A player's strengths and weaknesses from the match: cases are grouped by
   * topic (the bank's group, eg "Thyroid"), each scored by average attempts
   * (unsolved counts 7). Strong: every case solved, on average within 3
   * attempts. Weak: anything unsolved, or an average of 5 or more. Also the
   * diseases they missed and the ones they nailed in 1–2 attempts, so a short
   * match still says something useful.
   */
  function reviewFor(rows) {
    const byGroup = new Map();
    for (const x of rows) {
      const key = x.group;
      if (!byGroup.has(key)) {
        const sys = bank.SYSTEMS.find(y => y.id === x.system);
        byGroup.set(key, { group: x.group, system: sys ? sys.name : x.system, icon: sys ? sys.icon : '', played: 0, solved: 0, attempts: 0 });
      }
      const g = byGroup.get(key);
      g.played += 1;
      g.solved += x.solved ? 1 : 0;
      g.attempts += x.attempts;
    }
    const groups = [...byGroup.values()].map(g => ({ ...g, avg: Math.round((g.attempts / g.played) * 10) / 10 }));
    const strong = groups.filter(g => g.solved === g.played && g.avg <= 3)
      .sort((a, b) => a.avg - b.avg || b.played - a.played).slice(0, 4);
    const weak = groups.filter(g => g.solved < g.played || g.avg >= 5)
      .sort((a, b) => b.avg - a.avg || b.played - a.played).slice(0, 4);
    return {
      strong, weak,
      missed: rows.filter(x => !x.solved).map(x => x.answer),
      nailed: rows.filter(x => x.solved && x.attempts <= 2).map(x => x.answer),
    };
  }

  // ── Leaving, resetting, catching up ───────────────────────────────────────

  function onLeave(lobby, socketId) {
    const s = lobby.cl;
    if (!s) return;
    s.runs.delete(socketId);
    if (!humans(lobby).length) {
      clearTimeout(s.timer);
      clearBots(s);
      lobbies.delete(lobby.id);
      return;
    }
    if (s.phase === 'playing') {
      io.to(lobby.id).emit('cl_progress', { players: progress(lobby) });
      maybeEndEarly(lobby, 600);
    }
    if (s.phase === 'reveal') {
      s.ready.delete(socketId);
      const total = humans(lobby).length;
      const count = humans(lobby).filter(p => s.ready.has(p.id)).length;
      io.to(lobby.id).emit('cl_ready', { count, total });
      if (total && count >= total) {
        clearTimeout(s.timer);
        s.timer = setTimeout(() => next(lobby), 250);
      }
    }
  }

  function reset(lobby) {
    const s = lobby.cl;
    if (!s) return;
    clearTimeout(s.timer);
    clearBots(s);
    lobby.cl = null;
  }

  function sync(socket) {
    const lobby = lobbies.get(socket.lobbyId);
    const s = lobby?.cl;
    if (!lobby || !s || !lobby.players.has(socket.id) || s.idx < 0) return;
    if (s.phase === 'reveal' && s.reveal) {
      socket.emit('cl_reveal', { ...s.reveal, msLeft: Math.max(0, REVEAL_MS - (Date.now() - s.revealAt)) });
      const total = humans(lobby).length;
      return socket.emit('cl_ready', { count: humans(lobby).filter(p => s.ready.has(p.id)).length, total });
    }
    if (s.phase === 'intro' || s.phase === 'playing') {
      socket.emit('cl_round', {
        ...roundPublic(s), phase: s.phase,
        msToOpen: Math.max(0, s.opensAt - Date.now()),
        msLeft: Math.max(0, s.endsAt - Date.now()),
      });
      if (s.phase === 'playing') {
        socket.emit('cl_me', mine(s, socket.id));
        socket.emit('cl_progress', { players: progress(lobby) });
      }
    }
  }

  function attach(socket) {
    socket.on('set_cl_options', ({ options } = {}, ack) => {
      const reply = typeof ack === 'function' ? ack : () => {};
      const lobby = lobbies.get(socket.lobbyId);
      if (!lobby || lobby.gameMode !== 'clue_ladder') return reply({ ok: false });
      if (lobby.hostId !== socket.id) return reply({ ok: false, error: 'Only the host can change the settings.' });
      if (lobby.status !== 'waiting') return reply({ ok: false, error: 'The match has already started.' });
      lobby.clOptions = sanitizeOptions(options);
      io.to(lobby.id).emit('lobby_update', lobbyPayload(lobby));
      reply({ ok: true, options: lobby.clOptions });
    });
    socket.on('cl_guess', (payload, ack) => onGuess(socket, payload, ack));
    socket.on('cl_pass', (_payload, ack) => onPass(socket, typeof _payload === 'function' ? _payload : ack));
    socket.on('cl_skip', (_payload, ack) => onSkip(socket, typeof _payload === 'function' ? _payload : ack));
    socket.on('cl_sync', () => sync(socket));
    // The player's own record of diseases had lately: { today, seen: { key: 'YYYY-MM-DD' } }.
    socket.on('cl_seen', (payload) => {
      const today = dayNum(payload?.today);
      const raw = payload && typeof payload.seen === 'object' && payload.seen ? payload.seen : {};
      if (today == null) return;
      const m = new Map();
      for (const [k, v] of Object.entries(raw).slice(-SEEN_MAX)) {
        const d = dayNum(v);
        if (d != null && bank.answers.has(k) && today - d >= 0 && today - d <= SEEN_KEEP_DAYS) m.set(k, d);
      }
      socket.clToday = today;
      socket.clSeen = m;
      if (socket.userId) {
        let mine = byUser.get(socket.userId);
        if (!mine) { mine = new Map(); byUser.set(socket.userId, mine); }
        for (const [k, d] of m) if (!mine.has(k) || mine.get(k) < d) mine.set(k, d);
        trimSeen(mine, today);
      }
    });
  }

  return {
    MAX_PLAYERS, COUNT_CHOICES, SECOND_CHOICES, MAX_ATTEMPTS,
    sanitizeOptions, start, attach, onLeave, reset, catalog, pictureCatalog,
    // exported for tests
    _applyGuess: applyGuess, _mine: mine, _onSkip: onSkip, _reviewFor: reviewFor,
  };
};

module.exports.pointsFor = pointsFor;
module.exports.answerForFigure = answerForFigure;
module.exports.MAX_ATTEMPTS = MAX_ATTEMPTS;
