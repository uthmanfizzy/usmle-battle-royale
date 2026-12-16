// ── Share a question with a friend ──────────────────────────────────────────
// A student sends the question they are looking at to a friend. The friend
// gets a card (socket `question_share`, or the pending list on load); if they
// accept, the question opens over whatever they are doing, and the sender is
// told how they did (`question_share_result`). Shares live in memory for a
// day: a redeploy drops unanswered ones, which is acceptable for a nudge.

const crypto = require('crypto');

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const TTL_MS = 24 * 60 * 60 * 1000;
const MAX_PENDING = 20;
const clean = (v, max) => String(v ?? '').replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000b-\u001f]/g, '').trim().slice(0, max);

function sanitize(q) {
  if (!q || typeof q !== 'object') return null;
  const stem = clean(q.stem, 8000);
  const choices = Array.isArray(q.choices) ? q.choices.slice(0, 12).map(c => clean(c, 800)) : [];
  const correct = Number(q.correct);
  if (!stem || choices.length < 2 || choices.some(c => !c) || !Number.isInteger(correct) || correct < 0 || correct >= choices.length) return null;
  const image = /^https:\/\/[^\s"'<>]{1,1000}$/i.test(String(q.image || '')) ? String(q.image) : null;
  return { stem, choices, correct, explanation: clean(q.explanation, 8000) || null, image, source: clean(q.source, 80) || null };
}

module.exports = function attachQuestionShares({ app, supabase, requireAuth, rateLimit, areFriends, io }) {
  const shares = new Map();   // id -> { id, from, to, question, at }

  const sweep = () => { const now = Date.now(); for (const [id, s] of shares) if (now - s.at > TTL_MS) shares.delete(id); };
  async function profile(id) {
    if (!supabase) return { id };
    const { data } = await supabase.from('users').select('id, username, avatar_url').eq('id', id).maybeSingle();
    return data || { id };
  }
  const view = (s, from) => ({ id: s.id, at: new Date(s.at).toISOString(), from, question: s.question });

  app.post('/api/question-shares', requireAuth, rateLimit(20, 60 * 1000), async (req, res) => {
    const me = req.userId;
    const to = String(req.body?.to || '');
    const question = sanitize(req.body?.question);
    if (!question) return res.status(400).json({ error: 'This question cannot be shared.' });
    if (!UUID_RE.test(to) || to === me || !(await areFriends(me, to))) return res.status(403).json({ error: 'You can only share questions with friends.' });
    sweep();
    if ([...shares.values()].filter(s => s.to === to).length >= MAX_PENDING) return res.status(429).json({ error: 'They already have a lot of questions waiting.' });
    const s = { id: crypto.randomUUID(), from: me, to, question, at: Date.now() };
    shares.set(s.id, s);
    res.json({ ok: true, id: s.id });
    if (io) io.to(`user_${to}`).emit('question_share', view(s, await profile(me)));
  });

  // Questions waiting for you (for a page load, or a reconnect).
  app.get('/api/question-shares/pending', requireAuth, async (req, res) => {
    sweep();
    const mine = [...shares.values()].filter(s => s.to === req.userId).sort((a, b) => a.at - b.at);
    const people = new Map();
    for (const s of mine) if (!people.has(s.from)) people.set(s.from, await profile(s.from));
    res.json({ shares: mine.map(s => view(s, people.get(s.from))) });
  });

  // Answer or decline. The sender hears which, and whether the answer was right.
  app.post('/api/question-shares/:id/respond', requireAuth, rateLimit(60, 60 * 1000), async (req, res) => {
    const s = shares.get(String(req.params.id || ''));
    if (!s || s.to !== req.userId) return res.status(404).json({ error: 'That question is no longer available.' });
    shares.delete(s.id);
    const choice = Number(req.body?.choice);
    const answered = req.body?.action === 'answer' && Number.isInteger(choice) && choice >= 0 && choice < s.question.choices.length;
    res.json({ ok: true, correct: answered ? choice === s.question.correct : null });
    if (io) {
      io.to(`user_${s.from}`).emit('question_share_result', {
        id: s.id,
        by: await profile(s.to),
        declined: !answered,
        correct: answered ? choice === s.question.correct : null,
        stem: s.question.stem.slice(0, 140),
      });
    }
  });
};
