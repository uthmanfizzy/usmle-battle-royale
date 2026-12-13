'use strict';
const { createHash } = require('node:crypto');

// One editable note per admin per question. Never put notes into game payloads,
// shared caches, rating exports or the public question bank.
module.exports = function attachNotes({ app, getSupabase, optionalAuth, moderatorFrom, rateLimit }) {
  const path = '/api/question-notes/:bank/:id';
  const limit = rateLimit(180, 60000);
  async function handle(req, res) {
    res.set('Cache-Control', 'private, no-store');
    const { bank, id } = req.params;
    if (!/^[a-z0-9_-]{1,64}$/.test(bank) || !id.trim() || id.length > 160 || /[\x00-\x1f]/.test(id)) {
      return res.sendStatus(400);
    }
    try {
      const mod = await moderatorFrom(req);
      // The password-only panel has no user ID. Bind those notes to an
      // independent random browser key, never to the shared admin password.
      const key = req.get('x-note-device');
      let author = null;
      if (mod.ok && req.userId) author = 'account:' + req.userId;
      else if (mod.via === 'owner' && /^[a-f0-9]{64}$/.test(key || '')) {
        author = 'device:' + createHash('sha256').update(key).digest('hex');
      }
      const read = req.method === 'GET' || req.method === 'HEAD';
      if (!read && !author) return res.sendStatus(403);
      const db = getSupabase();
      if (!db) return res.sendStatus(503);
      const question = { bank, question_id: id };
      const notes = () => db.from('question_notes');
      if (read) {
        let query = notes().select('author,body,shared').match(question);
        if (!author) query = query.eq('shared', true);
        const { data, error } = await query;
        if (error) throw error;
        return res.json({
          canEdit: Boolean(author), device: author?.startsWith('device:') || false,
          notes: data.filter(n => n.shared || n.author === author)
            .map(n => ({ body: n.body, shared: n.shared, mine: n.author === author })),
        });
      }
      const own = { ...question, author };
      if (req.method === 'DELETE') {
        const { error } = await notes().delete().match(own);
        if (error) throw error;
      } else {
        const { body, shared } = req.body || {};
        if (typeof body !== 'string' || !body.trim() || body.length > 3000 || typeof shared !== 'boolean') {
          return res.sendStatus(400);
        }
        const { error } = await notes().upsert({ ...own, body: body.trim(), shared },
          { onConflict: 'bank,question_id,author' });
        if (error) throw error;
      }
      return res.sendStatus(204);
    } catch (err) {
      console.warn('[question-notes]', err.code || 'unavailable');
      return res.status(503).json({ error: 'Question notes unavailable' });
    }
  }
  for (const method of ['get', 'put', 'delete']) app[method](path, limit, optionalAuth, handle);
};
