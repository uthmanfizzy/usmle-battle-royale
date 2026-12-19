// ── Study tracker sessions: request → accept → count together ──────────────
//
// A player sends a study request to a friend. Nothing is shared until the
// friend accepts; from that moment both are counted (every answered question,
// split quick / medium / long) and see each other's numbers in the Study
// Tracker box. Anyone in the session can invite another friend, who joins on
// accepting and is counted from then. Leaving drops you; a started session
// with one person left ends.
//
// Accepting a request IS consent to share your count with that session, so
// this does not need the live counter's "share" switch.
//
// Sessions live in server memory (no table to run). A redeploy forgets them,
// so the client keeps its last copy and calls /resume with it: the session is
// rebuilt under the same id with the counts so far.

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const SID_RE = /^st_[a-z0-9]{6,40}$/;
const KINDS = ['quick', 'medium', 'long'];
const MAX_MEMBERS = 8;
const INVITE_TTL = 30 * 60 * 1000;      // an unanswered request lapses after 30 minutes
const IDLE_TTL = 18 * 60 * 60 * 1000;   // a session nobody has looked at for 18 h is dropped
const BOOT = Date.now().toString(36);

const zero = () => ({ quick: 0, medium: 0, long: 0 });
const num = (v, max = 100000) => Math.max(0, Math.min(max, Math.round(Number(v) || 0)));

module.exports = function attachStudySessions({ app, supabase, requireAuth, rateLimit, areFriends }) {
  const sessions = new Map();   // sid -> { id, startedAt, members: Map(uid -> { joinedAt, count, kinds }), invites: Map(uid -> { from, at }), seenAt }
  const memberOf = new Map();   // uid -> sid
  const people = new Map();     // uid -> { id, username, avatar_url } (cache)

  const newId = () => `st_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;

  async function profiles(ids) {
    const want = ids.filter(id => !people.has(id));
    if (want.length && supabase) {
      const { data } = await supabase.from('users').select('id, username, avatar_url').in('id', want);
      for (const u of data || []) people.set(u.id, { id: u.id, username: u.username || 'Player', avatar_url: u.avatar_url || null });
    }
    return Object.fromEntries(ids.map(id => [id, people.get(id) || { id, username: 'Player', avatar_url: null }]));
  }

  function sweep() {
    const now = Date.now();
    for (const s of sessions.values()) {
      for (const [uid, inv] of s.invites) if (now - inv.at > INVITE_TTL) s.invites.delete(uid);
      const dead = now - s.seenAt > IDLE_TTL
        || (!s.startedAt && s.invites.size === 0)        // nobody accepted and nobody is still asked
        || s.members.size === 0;
      if (dead) end(s);
    }
  }
  function end(s) {
    for (const uid of s.members.keys()) if (memberOf.get(uid) === s.id) memberOf.delete(uid);
    sessions.delete(s.id);
  }
  function leave(uid) {
    const s = sessions.get(memberOf.get(uid));
    memberOf.delete(uid);
    if (!s) return;
    s.members.delete(uid);
    for (const [k, inv] of s.invites) if (inv.from === uid) s.invites.delete(k);
    if (s.members.size === 0 || (s.startedAt && s.members.size < 2)) end(s);
  }

  /** Called by the live counter for every answered batch. */
  function noteAnswered(uid, n, kinds) {
    const s = sessions.get(memberOf.get(uid));
    if (!s || !s.startedAt) return;
    const m = s.members.get(uid);
    if (!m) return;
    const add = num(n, 1000);
    m.count = num(m.count + add);
    let room = add;
    for (const k of KINDS) {
      const take = Math.min(room, num(kinds?.[k], 1000));
      m.kinds[k] = num(m.kinds[k] + take);
      room -= take;
    }
  }

  async function view(uid) {
    sweep();
    const s = sessions.get(memberOf.get(uid));
    const incoming = [];
    for (const x of sessions.values()) {
      const inv = x.invites.get(uid);
      if (inv && x.id !== s?.id) incoming.push({ x, inv });
    }
    const ids = new Set();
    if (s) { s.seenAt = Date.now(); for (const k of s.members.keys()) ids.add(k); for (const k of s.invites.keys()) ids.add(k); }
    for (const { x, inv } of incoming) { ids.add(inv.from); for (const k of x.members.keys()) ids.add(k); }
    const p = await profiles([...ids]);
    return {
      boot: BOOT,
      session: s ? {
        id: s.id,
        // Only this member's devices should reopen a dismissed tracker.
        openedAt: s.members.get(uid)?.openedAt || null,
        startedAt: s.startedAt,
        members: [...s.members].map(([id, m]) => ({ ...p[id], joinedAt: m.joinedAt, count: m.count, kinds: { ...m.kinds } })),
        invites: [...s.invites].map(([id, inv]) => ({ ...p[id], at: inv.at, from: inv.from })),
      } : null,
      incoming: incoming.map(({ x, inv }) => ({
        sessionId: x.id,
        at: inv.at,
        from: p[inv.from],
        members: [...x.members.keys()].map(id => p[id].username),
        started: Boolean(x.startedAt),
      })),
    };
  }

  app.get('/api/study/state', requireAuth, async (req, res) => {
    res.set('Cache-Control', 'private, no-store');
    try { res.json(await view(req.userId)); } catch (e) { console.warn('[study] state —', e.message); res.status(500).json({ error: 'Could not load the study tracker.' }); }
  });

  app.post('/api/study/open', requireAuth, rateLimit(30, 60 * 1000), async (req, res) => {
    sweep();
    const member = sessions.get(memberOf.get(req.userId))?.members.get(req.userId);
    if (member) member.openedAt = Math.max(Date.now(), (member.openedAt || 0) + 1);
    res.json(await view(req.userId));
  });

  // Send a request (creates your session if you have none) or invite another friend to it.
  app.post('/api/study/invite', requireAuth, rateLimit(30, 60 * 1000), async (req, res) => {
    const me = req.userId;
    const to = String(req.body?.userId || '');
    if (!UUID_RE.test(to) || to === me) return res.status(400).json({ error: 'Pick a friend to invite.' });
    if (!(await areFriends(me, to))) return res.status(403).json({ error: 'You can only send study requests to friends.' });
    sweep();
    let s = sessions.get(memberOf.get(me));
    if (!s) {
      s = { id: newId(), startedAt: null, members: new Map(), invites: new Map(), seenAt: Date.now() };
      s.members.set(me, { joinedAt: null, count: 0, kinds: zero() });
      sessions.set(s.id, s);
      memberOf.set(me, s.id);
    }
    if (s.members.has(to)) return res.status(400).json({ error: 'They are already in your study session.' });
    if (s.members.size + s.invites.size >= MAX_MEMBERS) return res.status(400).json({ error: `A study session holds up to ${MAX_MEMBERS} people.` });
    s.invites.set(to, { from: me, at: Date.now() });
    res.json(await view(me));
  });

  // Withdraw a request you (or anyone in the session) sent.
  app.post('/api/study/cancel', requireAuth, async (req, res) => {
    const s = sessions.get(memberOf.get(req.userId));
    if (s) {
      s.invites.delete(String(req.body?.userId || ''));
      if (!s.startedAt && s.invites.size === 0) leave(req.userId);
    }
    res.json(await view(req.userId));
  });

  app.post('/api/study/respond', requireAuth, rateLimit(30, 60 * 1000), async (req, res) => {
    const me = req.userId;
    const sid = String(req.body?.sessionId || '');
    const s = sessions.get(sid);
    if (!s || !s.invites.has(me)) return res.status(404).json({ error: 'That request has expired or was withdrawn.', ...(await view(me)) });
    s.invites.delete(me);
    if (req.body?.accept === true) {
      if (memberOf.get(me) && memberOf.get(me) !== sid) leave(me);
      const now = new Date().toISOString();
      if (!s.startedAt) {
        // The first acceptance starts the clock for everyone already in.
        s.startedAt = now;
        for (const m of s.members.values()) { m.joinedAt = now; m.count = 0; m.kinds = zero(); }
      }
      s.members.set(me, { joinedAt: now, openedAt: Date.now(), count: 0, kinds: zero() });
      memberOf.set(me, sid);
    } else if (!s.startedAt && s.invites.size === 0) {
      end(s);
    }
    res.json(await view(me));
  });

  app.post('/api/study/leave', requireAuth, async (req, res) => {
    leave(req.userId);
    res.json(await view(req.userId));
  });

  // Restart the counter: everyone in a running session goes back to 0 from now.
  app.post('/api/study/restart', requireAuth, rateLimit(10, 60 * 1000), async (req, res) => {
    const s = sessions.get(memberOf.get(req.userId));
    if (!s || !s.startedAt) return res.status(400).json({ error: 'There is no running session to restart.', ...(await view(req.userId)) });
    const now = new Date().toISOString();
    s.startedAt = now;
    for (const m of s.members.values()) { m.joinedAt = now; m.count = 0; m.kinds = zero(); }
    res.json(await view(req.userId));
  });

  // After a redeploy: rebuild the session the client still remembers.
  app.post('/api/study/resume', requireAuth, rateLimit(10, 60 * 1000), async (req, res) => {
    const me = req.userId;
    const b = req.body || {};
    const sid = String(b.id || '');
    const list = Array.isArray(b.members) ? b.members.slice(0, MAX_MEMBERS) : [];
    if (!SID_RE.test(sid) || !b.startedAt || Number.isNaN(Date.parse(b.startedAt))
      || !list.every(m => UUID_RE.test(String(m?.id))) || !list.some(m => m.id === me) || list.length < 2) {
      return res.status(400).json({ error: 'Nothing to resume.', ...(await view(me)) });
    }
    if (memberOf.get(me) && memberOf.get(me) !== sid) return res.json(await view(me));   // already in another
    let s = sessions.get(sid);
    if (!s) {
      s = { id: sid, startedAt: new Date(b.startedAt).toISOString(), members: new Map(), invites: new Map(), seenAt: Date.now() };
      sessions.set(sid, s);
    }
    for (const m of list) {
      const was = s.members.get(m.id);
      const kinds = zero();
      for (const k of KINDS) kinds[k] = Math.max(was?.kinds[k] || 0, num(m.kinds?.[k]));
      const busy = memberOf.get(m.id) && memberOf.get(m.id) !== sid;
      if (busy) continue;
      s.members.set(m.id, { joinedAt: was?.joinedAt || m.joinedAt || s.startedAt, count: Math.max(was?.count || 0, num(m.count)), kinds });
      memberOf.set(m.id, sid);
    }
    res.json(await view(me));
  });

  return { noteAnswered };
};
