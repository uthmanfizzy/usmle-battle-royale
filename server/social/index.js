// ── Friends: direct messages + the live "questions today" counter ───────────
//
// Two small features for the Friends page and the home page's Friends panel.
//
// 1. Direct messages (direct_messages). Only between ACCEPTED friends; the
//    sender is always the token owner. Clients poll — the chat window asks for
//    anything newer than its last message every few seconds.
//
// 2. Live question counter (live_question_counts, one row per player). Every
//    answered question is reported (the client batches them; multiplayer
//    matches are counted here on the server when they end), and the row keeps
//    the player's count for THEIR local day. Opt-in and reciprocal: you only
//    see a friend's count once you share yours, and only friends who share
//    theirs are shown. Off by default, like Daily Activity.
//    The day's count is also split by question LENGTH (kinds: quick /
//    medium / long, see client liveQuestions.js) so a friend can tell 40
//    one-liners from 40 full vignettes. That needs the `kinds` column
//    (live-kinds-migration.sql); until it exists only the total is kept.
//
// Both tables come from friends-social-migration.sql (manual Supabase run).
// Until it runs, the endpoints answer { available: false } instead of failing.

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const MSG_MAX = 1000;
const REACTIONS = new Set(['👍', '❤️', '😂', '😮', '😢', '🔥', '👏', '💪']);
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const isMissing = (err, table) => {
  const m = `${err?.message || ''} ${err?.details || ''}`;
  return m.includes(table) && /(does not exist|schema cache|Could not find)/i.test(m);
};

module.exports = function attachSocial({ app, supabase, requireAuth, rateLimit, io }) {
  // ── friendship helpers ────────────────────────────────────────────────────
  async function friendIdsOf(userId) {
    if (!supabase || !UUID_RE.test(String(userId))) return [];
    const { data } = await supabase
      .from('friends')
      .select('user_id, friend_id')
      .or(`user_id.eq.${userId},friend_id.eq.${userId}`)
      .eq('status', 'accepted');
    return (data || []).map(f => (f.user_id === userId ? f.friend_id : f.user_id));
  }
  async function areFriends(a, b) {
    if (!supabase || !UUID_RE.test(String(a)) || !UUID_RE.test(String(b))) return false;
    // Two plain queries: a nested or(and(...)) filter fails on the live DB.
    const one = (x, y) => supabase.from('friends').select('id').eq('user_id', x).eq('friend_id', y).eq('status', 'accepted').limit(1);
    const [r1, r2] = await Promise.all([one(a, b), one(b, a)]);
    if (r1.error || r2.error) console.warn('[social] friendship check failed —', (r1.error || r2.error).message);
    return Boolean((r1.data && r1.data.length) || (r2.data && r2.data.length));
  }

  // Study tracker sessions (request → accept), fed by addAnswered below.
  const study = require('./studySessions')({ app, supabase, requireAuth, rateLimit, areFriends });
  // Share a question with a friend (question pops up for them).
  require('./questionShares')({ app, supabase, requireAuth, rateLimit, areFriends, io });

  // ══ Live question counter ═════════════════════════════════════════════════
  // The server is the only writer, so an in-memory copy of each row is
  // authoritative once loaded; every change is written through. Writes for one
  // player are chained so two quick batches can't overwrite each other.
  const live = new Map();       // userId -> { share, day, count, kinds, tz, lastAt }
  const chains = new Map();     // userId -> Promise (write queue)
  let liveAvailable = true;
  let kindsAvailable = true;    // false once the kinds column turns out to be missing
  const KINDS = ['quick', 'medium', 'long'];
  const noKinds = () => ({ quick: 0, medium: 0, long: 0 });
  const cleanKinds = (k) => {
    const out = noKinds();
    for (const key of KINDS) out[key] = Math.max(0, Math.min(100000, Math.round(Number(k?.[key]) || 0)));
    return out;
  };
  const kindsMissing = (err) => /kinds/i.test(`${err?.message || ''} ${err?.details || ''}`) && /(does not exist|schema cache|Could not find)/i.test(`${err?.message || ''}`);

  const localDay = (tz) => (Number.isFinite(tz)
    ? new Date(Date.now() - tz * 60000).toISOString().slice(0, 10)
    : null);

  const fromRow = (r) => ({
    share: Boolean(r?.share),
    day: r?.day || null,
    count: Math.max(0, Number(r?.count) || 0),
    kinds: cleanKinds(r?.kinds),
    tz: Number.isFinite(r?.tz_offset) ? r.tz_offset : null,
    lastAt: r?.last_answer_at || null,
  });

  async function loadMany(ids) {
    const want = ids.filter(id => UUID_RE.test(String(id)) && !live.has(id));
    if (want.length && supabase && liveAvailable) {
      const cols = 'user_id, share, day, count, tz_offset, last_answer_at';
      let { data, error } = await supabase
        .from('live_question_counts')
        .select(kindsAvailable ? `${cols}, kinds` : cols)
        .in('user_id', want);
      if (error && kindsAvailable && kindsMissing(error)) {
        kindsAvailable = false;
        ({ data, error } = await supabase.from('live_question_counts').select(cols).in('user_id', want));
      }
      if (error) {
        if (isMissing(error, 'live_question_counts')) liveAvailable = false;
        else console.warn('[live counts] read failed —', error.message);
        return;
      }
      const got = new Map((data || []).map(r => [r.user_id, r]));
      for (const id of want) live.set(id, fromRow(got.get(id)));
    }
  }
  async function loadOne(id) { await loadMany([id]); return live.get(id) || fromRow(null); }

  function persist(userId) {
    const e = live.get(userId);
    if (!e || !supabase || !liveAvailable) return Promise.resolve();
    const row = {
      user_id: userId,
      share: e.share,
      day: e.day,
      count: e.count,
      tz_offset: e.tz,
      last_answer_at: e.lastAt,
      updated_at: new Date().toISOString(),
    };
    const write = () => supabase.from('live_question_counts')
      .upsert(kindsAvailable ? { ...row, kinds: e.kinds } : row, { onConflict: 'user_id' });
    return write().then(async ({ error }) => {
      if (error && kindsAvailable && kindsMissing(error)) {
        kindsAvailable = false;
        ({ error } = await write());
      }
      if (!error) return;
      if (isMissing(error, 'live_question_counts')) liveAvailable = false;
      else console.warn('[live counts] write failed —', error.message);
    });
  }

  function queue(userId, fn) {
    const prev = chains.get(userId) || Promise.resolve();
    const next = prev.then(fn).catch(err => console.warn('[live counts]', err.message));
    chains.set(userId, next);
    next.finally(() => { if (chains.get(userId) === next) chains.delete(userId); });
    return next;
  }

  // What a friend sees: today's count, or 0 once the player's own day rolled over.
  function isToday(e) {
    if (!e?.day) return false;
    const now = localDay(e.tz);
    return (now || new Date().toISOString().slice(0, 10)) === e.day;
  }
  function todayOf(e) { return isToday(e) ? e.count : 0; }
  // Today's split by length; null when the server can't keep it (no column).
  function kindsOf(e) { return kindsAvailable ? (isToday(e) ? cleanKinds(e.kinds) : noKinds()) : null; }

  /**
   * Add answered questions to a player's day. `date` is their local
   * YYYY-MM-DD when known; `tz` their getTimezoneOffset() minutes.
   */
  function addAnswered(userId, n, { date = null, tz = null, kinds = null } = {}) {
    const k = Math.round(Number(n));
    if (!UUID_RE.test(String(userId)) || !Number.isFinite(k) || k <= 0) return Promise.resolve();
    study.noteAnswered(userId, k, kinds);
    return queue(userId, async () => {
      const e = await loadOne(userId);
      const tzOk = Number.isFinite(tz) && Math.abs(tz) <= 14 * 60 ? Math.round(tz) : e.tz;
      const day = (typeof date === 'string' && DATE_RE.test(date)) ? date
        : (localDay(tzOk) || new Date().toISOString().slice(0, 10));
      if (e.day !== day) { e.day = day; e.count = 0; e.kinds = noKinds(); }
      const add = Math.min(k, 1000);
      e.count = Math.min(100000, e.count + add);
      // The batch's lengths, never more than the batch itself.
      let room = add;
      e.kinds = cleanKinds(e.kinds);
      for (const key of KINDS) {
        const take = Math.max(0, Math.min(room, Math.round(Number(kinds?.[key]) || 0)));
        e.kinds[key] = Math.min(100000, e.kinds[key] + take);
        room -= take;
      }
      e.tz = tzOk;
      e.lastAt = new Date().toISOString();
      live.set(userId, e);
      await persist(userId);
    });
  }

  // The client batches answers (a second or two apart), so a minute of fast
  // answering is a few dozen calls at most.
  app.post('/api/live/answered', requireAuth, rateLimit(90, 60 * 1000), async (req, res) => {
    const n = Math.round(Number(req.body?.n));
    if (!Number.isFinite(n) || n < 1 || n > 50) return res.status(400).json({ error: 'n must be 1–50.' });
    const tz = Number(req.body?.tz);
    const kinds = req.body?.kinds && typeof req.body.kinds === 'object' ? req.body.kinds : null;
    await addAnswered(req.userId, n, { date: req.body?.date, tz: Number.isFinite(tz) ? tz : null, kinds });
    res.json({ ok: true, available: liveAvailable });
  });

  app.get('/api/live/me', requireAuth, async (req, res) => {
    const e = await loadOne(req.userId);
    res.json({ available: liveAvailable, share: e.share, today: todayOf(e), kinds: kindsOf(e) });
  });

  app.put('/api/live/share', requireAuth, rateLimit(20, 60 * 1000), async (req, res) => {
    const share = req.body?.share === true;
    await queue(req.userId, async () => {
      const e = await loadOne(req.userId);
      e.share = share;
      live.set(req.userId, e);
      await persist(req.userId);
    });
    res.json({ available: liveAvailable, share });
  });

  // Always include the caller's own day. Friends' totals require mutual sharing.
  app.get('/api/live/friends', requireAuth, async (req, res) => {
    try {
      const me = await loadOne(req.userId);
      if (!liveAvailable) return res.json({ available: false, share: false, friends: {} });
      const own = { available: true, share: me.share, me: todayOf(me), meKinds: kindsOf(me) };
      if (!me.share) return res.json({ ...own, friends: {} });
      const ids = await friendIdsOf(req.userId);
      await loadMany(ids);
      const friends = {};
      for (const id of ids) {
        const e = live.get(id);
        if (!e?.share) continue;
        friends[id] = { today: todayOf(e), kinds: kindsOf(e), lastAnswerAt: e.lastAt };
      }
      res.json({ ...own, friends });
    } catch (err) {
      console.warn('[/api/live/friends] failed —', err.message);
      res.status(500).json({ error: 'Could not load friends.' });
    }
  });

  // ══ Direct messages ═══════════════════════════════════════════════════════
  let dmAvailable = true;
  const dmFail = (res, error, where) => {
    if (isMissing(error, 'direct_messages')) {
      dmAvailable = false;
      return res.status(503).json({ available: false, error: 'Messaging needs a one-time database setup (friends-social-migration.sql).' });
    }
    console.warn(`[messages] ${where} failed —`, error.message);
    return res.status(500).json({ error: 'Messaging is unavailable right now.' });
  };

  // Unread counts per friend: { counts: { [senderId]: n } }.
  app.get('/api/messages/unread', requireAuth, async (req, res) => {
    if (!supabase) return res.json({ available: false, counts: {} });
    const { data, error } = await supabase
      .from('direct_messages')
      .select('sender_id')
      .eq('recipient_id', req.userId)
      .is('read_at', null)
      .limit(1000);
    if (error) {
      if (isMissing(error, 'direct_messages')) return res.json({ available: false, counts: {} });
      return dmFail(res, error, 'unread');
    }
    dmAvailable = true;
    const counts = {};
    for (const r of data || []) counts[r.sender_id] = (counts[r.sender_id] || 0) + 1;
    res.json({ available: true, counts });
  });

  // The conversation with one friend: the latest 100, oldest first, or only
  // what is newer than ?after=<ISO>. Reading marks their messages as read.
  app.get('/api/messages/with/:friendId', requireAuth, rateLimit(120, 60 * 1000), async (req, res) => {
    const me = req.userId;
    const other = String(req.params.friendId || '');
    if (!supabase) return res.json({ messages: [] });
    if (!UUID_RE.test(other) || !(await areFriends(me, other))) return res.status(403).json({ error: 'You can only message friends.' });
    // One query per direction, merged: a nested or(and(...)) filter fails
    // on the live database.
    const after = String(req.query.after || '');
    const since = after && !Number.isNaN(Date.parse(after)) ? new Date(after).toISOString() : null;
    const side = (from, to) => {
      let q = supabase
        .from('direct_messages')
        // Keep chat readable before message-reactions-migration.sql is applied.
        // Only the public message fields are returned below.
        .select('*')
        .eq('sender_id', from)
        .eq('recipient_id', to)
        .order('created_at', { ascending: false })
        .limit(100);
      if (since) q = q.gt('created_at', since);
      return q;
    };
    const [mine, theirs] = await Promise.all([side(me, other), side(other, me)]);
    const error = mine.error || theirs.error;
    if (error) return dmFail(res, error, 'read');
    const messages = [...(mine.data || []), ...(theirs.data || [])]
      .sort((x, y) => (x.created_at < y.created_at ? -1 : x.created_at > y.created_at ? 1 : 0))
      .slice(-100);
    if (messages.some(m => m.sender_id === other && !m.read_at)) {
      const { error: upErr } = await supabase
        .from('direct_messages')
        .update({ read_at: new Date().toISOString() })
        .eq('sender_id', other)
        .eq('recipient_id', me)
        .is('read_at', null);
      if (upErr) console.warn('[messages] mark read failed —', upErr.message);
    }
    res.json({ available: true, messages: messages.map(m => ({
      id: m.id, sender_id: m.sender_id, recipient_id: m.recipient_id,
      body: m.body, created_at: m.created_at, read_at: m.read_at,
      sender_reaction: m.sender_reaction ?? null, recipient_reaction: m.recipient_reaction ?? null,
    })) });
  });

  // Each participant updates only their column, so simultaneous reactions coexist.
  app.put('/api/messages/:id/reaction', requireAuth, rateLimit(60, 60 * 1000), async (req, res) => {
    const me = req.userId;
    const id = req.params.id;
    const emoji = req.body?.emoji;
    if (!UUID_RE.test(id) || (emoji !== null && !REACTIONS.has(emoji))) {
      return res.status(400).json({ error: 'Invalid message or reaction.' });
    }
    if (!supabase) return res.status(503).json({ error: 'Messaging unavailable.' });
    const { data: message, error: lookupError } = await supabase.from('direct_messages')
      .select('sender_id, recipient_id').eq('id', id).maybeSingle();
    if (lookupError) return dmFail(res, lookupError, 'reaction lookup');
    if (!message || (me !== message.sender_id && me !== message.recipient_id)) {
      return res.status(404).json({ error: 'Message not found.' });
    }
    const sender = me === message.sender_id;
    const other = sender ? message.recipient_id : message.sender_id;
    if (!(await areFriends(me, other))) return res.status(403).json({ error: 'You can only react in a friend chat.' });

    const column = sender ? 'sender_reaction' : 'recipient_reaction';
    const { data, error } = await supabase.from('direct_messages')
      .update({ [column]: emoji }).eq('id', id).eq(sender ? 'sender_id' : 'recipient_id', me)
      .select('id').maybeSingle();
    if (error && isMissing(error, column)) {
      return res.status(503).json({ error: 'Reactions need a database update.' });
    }
    if (error) return dmFail(res, error, 'reaction');
    if (!data) return res.status(404).json({ error: 'Message not found.' });
    const change = { id, userId: me, emoji };
    res.json(change);
    if (io) {
      for (const userId of [me, other]) io.to(`user_${userId}`).emit('message_reaction', change);
    }
  });

  app.post('/api/messages', requireAuth, rateLimit(30, 60 * 1000), async (req, res) => {
    const me = req.userId;
    const to = String(req.body?.to || '');
    const body = String(req.body?.body ?? '').replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000b-\u001f]/g, '').trim();
    if (!body) return res.status(400).json({ error: 'Type a message first.' });
    if (body.length > MSG_MAX) return res.status(400).json({ error: `Messages are limited to ${MSG_MAX} characters.` });
    if (!supabase) return res.status(503).json({ error: 'Database not configured.' });
    if (!UUID_RE.test(to) || to === me || !(await areFriends(me, to))) return res.status(403).json({ error: 'You can only message friends.' });
    const { data, error } = await supabase
      .from('direct_messages')
      .insert({ sender_id: me, recipient_id: to, body })
      .select('id, sender_id, recipient_id, body, created_at, read_at')
      .single();
    if (error) return dmFail(res, error, 'send');
    res.json({ available: true, message: data });
    // Ping the recipient on any page they have open (top-right card).
    if (io) {
      try {
        const { data: from } = await supabase.from('users').select('id, username, avatar_url').eq('id', me).maybeSingle();
        io.to(`user_${to}`).emit('direct_message', { ...data, from: from || { id: me } });
      } catch (e) { console.warn('[messages] ping failed —', e.message); }
    }
  });

  // A game invite also lands in the chat with that friend, so it is still
  // there after the pop-up card goes. The client shows a Join button on it
  // (FriendChat parses the "Lobby CODE" ending).
  const MODE_NAMES = {
    battle_royale: 'Battle Royale', speed_race: 'Speed Race', trivia_pursuit: 'Trivia Pursuit',
    buzz_fun: 'Buzz Fun', scan_master: 'Scan Master', pvp_duel: 'PvP Duel', medjinx: 'MedJinx',
    clue_ladder: 'Clue Ladder', system_sprint: 'Psychosis', medathon: 'Medathon',
  };
  async function postInviteMessage(from, to, { lobbyCode, gameMode, fromProfile } = {}) {
    if (!supabase || !dmAvailable || !UUID_RE.test(String(from)) || !UUID_RE.test(String(to)) || !lobbyCode) return;
    const body = `🎮 Invited you to play ${MODE_NAMES[gameMode] || 'a match'} · Lobby ${lobbyCode}`;
    const { data, error } = await supabase
      .from('direct_messages')
      .insert({ sender_id: from, recipient_id: to, body })
      .select('id, sender_id, recipient_id, body, created_at, read_at')
      .single();
    if (error) {
      if (isMissing(error, 'direct_messages')) dmAvailable = false;
      else console.warn('[messages] invite message failed —', error.message);
      return;
    }
    // `invite: true`: the invite card already pinged them, so no message card.
    if (io) io.to(`user_${to}`).emit('direct_message', { ...data, invite: true, from: fromProfile || { id: from } });
  }

  return { addAnswered, postInviteMessage, get dmAvailable() { return dmAvailable; } };
};
