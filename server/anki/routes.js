'use strict';
/**
 * Anki decks: the admin imports .apkg packages, students study them with the
 * six recall ratings driving spaced repetition (schedule.js).
 *
 * Tables (anki-decks-migration.sql): anki_decks, anki_cards, anki_card_states.
 * Media goes to the public question-images bucket under anki/<deck id>/.
 *
 * Imports run in the background: the upload returns a job id at once and the
 * admin page polls it for progress, so a deck of thousands of cards never
 * hangs a request until the proxy times it out.
 */

const fs = require('fs');
const os = require('os');
const crypto = require('crypto');
const multer = require('multer');
const { readApkg, buildCards, mediaInUse, commonRoot } = require('./parse');
const { schedule, RATINGS } = require('./schedule');

const BUCKET = 'question-images';
const STEPS = ['step1', 'step2', 'both'];
const MIME = {
  jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', gif: 'image/gif', webp: 'image/webp',
  svg: 'image/svg+xml', bmp: 'image/bmp', avif: 'image/avif',
  mp3: 'audio/mpeg', ogg: 'audio/ogg', oga: 'audio/ogg', wav: 'audio/wav', m4a: 'audio/mp4',
  mp4: 'video/mp4', webm: 'video/webm',
};
const MAX_MEDIA_BYTES = 15 * 1024 * 1024;

const upload = multer({
  storage: multer.diskStorage({
    destination: os.tmpdir(),
    filename: (_req, _file, cb) => cb(null, `anki-deck-${Date.now()}-${crypto.randomBytes(4).toString('hex')}.apkg`),
  }),
  limits: { fileSize: 500 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (/\.(apkg|colpkg)$/i.test(file.originalname) || file.mimetype === 'application/zip') cb(null, true);
    else cb(new Error('Only Anki .apkg files can be imported.'));
  },
});

module.exports = function registerAnki(app, { getSupabase, adminAuth, requireAuth, optionalAuth, isMissingTable, isMissingColumn }) {
  const db = () => getSupabase();
  const missing = (err) => isMissingTable(err, 'anki_decks') || isMissingTable(err, 'anki_cards') || isMissingTable(err, 'anki_card_states');
  const MIGRATION_MSG = 'The Anki tables are missing. Run anki-decks-migration.sql in the Supabase SQL editor.';
  // Personal decks (anki-my-cards-migration.sql adds anki_decks.owner_id).
  // Until it runs, every query falls back to the shared-decks-only behaviour.
  const noOwnerCol = (err) => {
    if (!err) return false;
    const msg = `${err.message || ''} ${err.details || ''}`.toLowerCase();
    return msg.includes('owner_id') && (msg.includes('does not exist') || msg.includes('could not find') || err.code === '42703' || err.code === 'PGRST204');
  };
  const OWNER_MSG = 'Run anki-my-cards-migration.sql in Supabase to turn on your own flashcards.';

  async function fetchAll(build) {
    const out = [];
    for (let from = 0; ; from += 1000) {
      const { data, error } = await build().range(from, from + 999);
      if (error) throw error;
      out.push(...(data || []));
      if (!data || data.length < 1000) break;
    }
    return out;
  }

  async function userStates(userId, deckIds, cols = 'card_id, deck_id, rating, due_at, interval_days, ease, reps, lapses, updated_at') {
    if (!userId || !deckIds.length) return [];
    return fetchAll(() => db().from('anki_card_states').select(cols).eq('user_id', userId).in('deck_id', deckIds));
  }

  function statsFor(deck, states, now = Date.now()) {
    const ratings = Object.fromEntries(RATINGS.map(r => [r, 0]));
    let due = 0, mature = 0;
    for (const s of states) {
      if (s.rating) ratings[s.rating] = (ratings[s.rating] || 0) + 1;
      if (new Date(s.due_at).getTime() <= now) due++;
      if (Number(s.interval_days) >= 21) mature++;
    }
    const seen = states.length;
    return { due, seen, new: Math.max(0, (deck.card_count || 0) - seen), mature, ratings };
  }

  // ── Student ─────────────────────────────────────────────────────────────

  app.get('/api/anki/decks', optionalAuth, async (req, res) => {
    if (!db()) return res.json({ decks: [] });
    const step = STEPS.includes(req.query.step) ? req.query.step : null;
    try {
      const build = (withOwner) => {
        let q = db().from('anki_decks')
          .select(`id, name, description, step, icon, color, card_count, subdecks, sort_order, updated_at${withOwner ? ', owner_id' : ''}`)
          .eq('published', true)
          .order('sort_order', { ascending: true })
          .order('created_at', { ascending: true });
        if (step && step !== 'both') q = q.in('step', [step, 'both']);
        if (withOwner) q = req.userId ? q.or(`owner_id.is.null,owner_id.eq.${req.userId}`) : q.is('owner_id', null);
        return q;
      };
      let { data: decks, error } = await build(true);
      if (error && noOwnerCol(error)) ({ data: decks, error } = await build(false));
      if (error) throw error;
      // Your own deck first, marked so the page can label it.
      decks = (decks || []).map(({ owner_id, ...d }) => ({ ...d, mine: !!owner_id && owner_id === req.userId }))
        .sort((a, b) => Number(b.mine) - Number(a.mine));
      const states = await userStates(req.userId, (decks || []).map(d => d.id), 'deck_id, rating, due_at, interval_days');
      const byDeck = new Map();
      for (const s of states) {
        if (!byDeck.has(s.deck_id)) byDeck.set(s.deck_id, []);
        byDeck.get(s.deck_id).push(s);
      }
      res.json({
        decks: (decks || []).map(d => ({ ...d, stats: statsFor(d, byDeck.get(d.id) || []) })),
        signedIn: !!req.userId,
      });
    } catch (err) {
      if (missing(err)) return res.json({ decks: [], reason: 'missing_table' });
      console.warn('[anki decks] failed —', err.message);
      res.status(500).json({ error: 'Could not load decks.' });
    }
  });

  /**
   * GET /api/anki/decks/:id/session?pile=&subdeck=&limit=&order=
   *   pile:  smart (due, then new) | due | new | all | <rating key>
   *   order: deck | random
   */
  app.get('/api/anki/decks/:id/session', optionalAuth, async (req, res) => {
    if (!db()) return res.status(503).json({ error: 'Database not configured.' });
    const deckId = req.params.id;
    const pile = String(req.query.pile || 'smart');
    const subdeck = req.query.subdeck ? String(req.query.subdeck) : '';
    const limit = Math.max(1, Math.min(500, Number(req.query.limit) || 30));
    const random = req.query.order === 'random';
    const validPile = ['smart', 'due', 'new', 'all', 'rated', ...RATINGS].includes(pile);
    if (!validPile) return res.status(400).json({ error: 'Unknown pile.' });
    if (!req.userId && pile !== 'new' && pile !== 'all' && pile !== 'smart') {
      return res.status(401).json({ error: 'Sign in to study by rating.' });
    }
    try {
      let { data: deck, error: dErr } = await db().from('anki_decks').select('id, name, published, owner_id').eq('id', deckId).maybeSingle();
      if (dErr && noOwnerCol(dErr)) ({ data: deck, error: dErr } = await db().from('anki_decks').select('id, name, published').eq('id', deckId).maybeSingle());
      if (dErr) throw dErr;
      if (!deck || !deck.published || (deck.owner_id && deck.owner_id !== req.userId)) return res.status(404).json({ error: 'Deck not found.' });

      let index = await fetchAll(() => db().from('anki_cards').select('id, position, subdeck').eq('deck_id', deckId).order('position', { ascending: true }));
      if (subdeck) index = index.filter(c => c.subdeck === subdeck || (c.subdeck || '').startsWith(subdeck + '::'));
      const inScope = new Set(index.map(c => c.id));
      const states = (await userStates(req.userId, [deckId])).filter(s => inScope.has(s.card_id));
      const stateOf = new Map(states.map(s => [s.card_id, s]));
      const now = Date.now();

      const newIds = index.filter(c => !stateOf.has(c.id)).map(c => c.id);
      const dueIds = states.filter(s => new Date(s.due_at).getTime() <= now)
        .sort((a, b) => new Date(a.due_at) - new Date(b.due_at)).map(s => s.card_id);
      const posOf = new Map(index.map(c => [c.id, c.position]));
      const byPos = (ids) => ids.sort((a, b) => (posOf.get(a) ?? 0) - (posOf.get(b) ?? 0));

      let chosen;
      if (pile === 'smart') {
        const d = random ? shuffle(dueIds) : dueIds;
        const n = random ? shuffle(newIds) : newIds;
        chosen = [...d, ...n];
      } else if (pile === 'due') chosen = random ? shuffle(dueIds) : dueIds;
      else if (pile === 'new') chosen = random ? shuffle(newIds) : newIds;
      else if (pile === 'all') chosen = random ? shuffle(index.map(c => c.id)) : index.map(c => c.id);
      else {
        const ids = states.filter(s => pile === 'rated' ? RATINGS.includes(s.rating) : s.rating === pile).map(s => s.card_id);
        chosen = random ? shuffle(ids) : byPos(ids);
      }
      const offset = pile === 'rated' || pile === 'all' ? Math.max(0, Math.trunc(Number(req.query.offset) || 0)) : 0;
      chosen = chosen.slice(offset, offset + limit);

      const rows = [];
      for (let i = 0; i < chosen.length; i += 200) {
        const { data, error } = await db().from('anki_cards')
          .select('id, subdeck, front_html, back_html, tags, position')
          .in('id', chosen.slice(i, i + 200));
        if (error) throw error;
        rows.push(...(data || []));
      }
      const byId = new Map(rows.map(r => [r.id, r]));
      const cards = chosen.map(id => byId.get(id)).filter(Boolean).map(c => {
        const s = stateOf.get(c.id);
        return { ...c, state: s ? { rating: s.rating, updated_at: s.updated_at, interval_days: s.interval_days, ease: s.ease, reps: s.reps, lapses: s.lapses, due_at: s.due_at } : null };
      });
      res.json({ deck: { id: deck.id, name: deck.name }, cards, counts: { due: dueIds.length, new: newIds.length, total: index.length } });
    } catch (err) {
      if (missing(err)) return res.status(503).json({ error: MIGRATION_MSG, reason: 'missing_table' });
      console.warn('[anki session] failed —', err.message);
      res.status(500).json({ error: 'Could not load cards.' });
    }
  });

  app.post('/api/anki/cards/:id/rate', requireAuth, async (req, res) => {
    const rating = String(req.body?.rating || '');
    if (!RATINGS.includes(rating)) return res.status(400).json({ error: 'Unknown rating.' });
    if (!db()) return res.json({ ok: false });
    try {
      const { data: card, error: cErr } = await db().from('anki_cards').select('id, deck_id').eq('id', req.params.id).maybeSingle();
      if (cErr) throw cErr;
      if (!card) return res.status(404).json({ error: 'Card not found.' });
      const { data: prev, error: pErr } = await db().from('anki_card_states')
        .select('interval_days, ease, reps, lapses').eq('user_id', req.userId).eq('card_id', card.id).maybeSingle();
      if (pErr) throw pErr;
      const next = schedule(prev, rating);
      const { error } = await db().from('anki_card_states').upsert({
        user_id: req.userId, card_id: card.id, deck_id: card.deck_id, ...next, updated_at: new Date().toISOString(),
      }, { onConflict: 'user_id,card_id' });
      if (error) throw error;
      res.json({ ok: true, state: next });
    } catch (err) {
      if (missing(err)) return res.json({ ok: false, reason: 'missing_table' });
      console.warn('[anki rate] failed —', err.message);
      res.json({ ok: false });
    }
  });

  // ── My cards: flashcards a student makes mid-game (FlashcardBox.jsx) ────
  // One personal deck per user (owner_id), studied like any other deck.

  const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const toHtml = (t) => esc(t.trim()).replace(/\r?\n/g, '<br>');
  const MAX_SIDE = 4000;

  async function myDeck(userId, create) {
    const { data, error } = await db().from('anki_decks').select('id, card_count').eq('owner_id', userId).maybeSingle();
    if (error) throw error;
    if (data || !create) return data;
    const { data: made, error: mErr } = await db().from('anki_decks').insert({
      name: 'My cards', description: 'Flashcards you made while studying.', step: 'both',
      icon: '✍️', color: '#22c58b', published: true, sort_order: -1, owner_id: userId,
    }).select('id, card_count').single();
    if (!mErr) return made;
    // Two saves at once: the other one made it (unique index on owner_id).
    const again = await db().from('anki_decks').select('id, card_count').eq('owner_id', userId).maybeSingle();
    if (again.data) return again.data;
    throw mErr;
  }

  async function recountMyDeck(deckId) {
    const { count, error } = await db().from('anki_cards').select('id', { count: 'exact', head: true }).eq('deck_id', deckId);
    if (error) throw error;
    await db().from('anki_decks').update({ card_count: count || 0, updated_at: new Date().toISOString() }).eq('id', deckId);
    return count || 0;
  }

  function myFail(res, err, what) {
    if (noOwnerCol(err)) return res.status(503).json({ error: OWNER_MSG, reason: 'missing_column' });
    if (missing(err)) return res.status(503).json({ error: MIGRATION_MSG, reason: 'missing_table' });
    console.warn(`[anki my-cards ${what}] failed —`, err.message);
    return res.status(500).json({ error: 'Something went wrong. Try again.' });
  }

  /** GET /api/anki/my-cards → { deck: { id, card_count, stats } | null, recent: [...] } */
  app.get('/api/anki/my-cards', requireAuth, async (req, res) => {
    if (!db()) return res.status(503).json({ error: 'Database not configured.' });
    try {
      const deck = await myDeck(req.userId, false);
      if (!deck) return res.json({ deck: null, recent: [] });
      const [states, recent] = await Promise.all([
        userStates(req.userId, [deck.id], 'deck_id, rating, due_at, interval_days'),
        db().from('anki_cards').select('id, front_html, back_html, created_at').eq('deck_id', deck.id)
          .order('created_at', { ascending: false }).limit(20),
      ]);
      if (recent.error) throw recent.error;
      res.json({ deck: { ...deck, stats: statsFor(deck, states) }, recent: recent.data || [] });
    } catch (err) { myFail(res, err, 'list'); }
  });

  /** POST /api/anki/my-cards { front, back, source? } */
  app.post('/api/anki/my-cards', requireAuth, async (req, res) => {
    if (!db()) return res.status(503).json({ error: 'Database not configured.' });
    const front = typeof req.body?.front === 'string' ? req.body.front : '';
    const back = typeof req.body?.back === 'string' ? req.body.back : '';
    if (!front.trim()) return res.status(400).json({ error: 'The front of the card is empty.' });
    if (front.length > MAX_SIDE || back.length > MAX_SIDE) return res.status(400).json({ error: 'That card is too long.' });
    const source = typeof req.body?.source === 'string' ? req.body.source.replace(/[^\w/-]/g, '').slice(0, 60) : '';
    try {
      const deck = await myDeck(req.userId, true);
      const { data: card, error } = await db().from('anki_cards').insert({
        deck_id: deck.id,
        note_id: Date.now() * 1000 + crypto.randomInt(1000),
        ord: 0,
        front_html: toHtml(front),
        back_html: back.trim() ? toHtml(back) : '',
        tags: source ? ['made-in-game', `from:${source}`] : ['made-in-game'],
        position: (deck.card_count || 0),
      }).select('id, front_html, back_html, created_at').single();
      if (error) throw error;
      const count = await recountMyDeck(deck.id);
      res.json({ ok: true, card, deckId: deck.id, count });
    } catch (err) { myFail(res, err, 'add'); }
  });

  /** PUT /api/anki/my-cards/:id { front, back } — fix a card you made. */
  app.put('/api/anki/my-cards/:id', requireAuth, async (req, res) => {
    if (!db()) return res.status(503).json({ error: 'Database not configured.' });
    const front = typeof req.body?.front === 'string' ? req.body.front : '';
    const back = typeof req.body?.back === 'string' ? req.body.back : '';
    if (!front.trim()) return res.status(400).json({ error: 'The front of the card is empty.' });
    if (front.length > MAX_SIDE || back.length > MAX_SIDE) return res.status(400).json({ error: 'That card is too long.' });
    try {
      const deck = await myDeck(req.userId, false);
      if (!deck) return res.status(404).json({ error: 'Card not found.' });
      const { data, error } = await db().from('anki_cards')
        .update({ front_html: toHtml(front), back_html: back.trim() ? toHtml(back) : '' })
        .eq('id', req.params.id).eq('deck_id', deck.id).select('id, front_html, back_html, created_at').maybeSingle();
      if (error) throw error;
      if (!data) return res.status(404).json({ error: 'Card not found.' });
      res.json({ ok: true, card: data });
    } catch (err) { myFail(res, err, 'edit'); }
  });

  /** DELETE /api/anki/my-cards/:id */
  app.delete('/api/anki/my-cards/:id', requireAuth, async (req, res) => {
    if (!db()) return res.status(503).json({ error: 'Database not configured.' });
    try {
      const deck = await myDeck(req.userId, false);
      if (!deck) return res.status(404).json({ error: 'Card not found.' });
      const { error } = await db().from('anki_cards').delete().eq('id', req.params.id).eq('deck_id', deck.id);
      if (error) throw error;
      const count = await recountMyDeck(deck.id);
      res.json({ ok: true, count });
    } catch (err) { myFail(res, err, 'delete'); }
  });

  // ── Admin ───────────────────────────────────────────────────────────────

  app.get('/api/admin/anki/decks', adminAuth, async (_req, res) => {
    if (!db()) return res.json({ decks: [] });
    try {
      const build = (withOwner) => {
        const q = db().from('anki_decks').select('*')
          .order('sort_order', { ascending: true }).order('created_at', { ascending: true });
        return withOwner ? q.is('owner_id', null) : q;
      };
      let { data, error } = await build(true);
      if (error && noOwnerCol(error)) ({ data, error } = await build(false));
      if (error) throw error;
      res.json({ decks: data || [] });
    } catch (err) {
      if (missing(err)) return res.json({ decks: [], reason: 'missing_table', error: MIGRATION_MSG });
      res.status(500).json({ error: err.message });
    }
  });

  function deckMeta(body) {
    const out = {};
    if (typeof body.name === 'string' && body.name.trim()) out.name = body.name.trim().slice(0, 120);
    if (typeof body.description === 'string') out.description = body.description.trim().slice(0, 500);
    if (STEPS.includes(body.step)) out.step = body.step;
    if (typeof body.icon === 'string' && body.icon.trim()) out.icon = body.icon.trim().slice(0, 8);
    if (typeof body.color === 'string' && /^#[0-9a-f]{6}$/i.test(body.color)) out.color = body.color;
    if (body.published !== undefined) out.published = body.published === true || body.published === 'true';
    if (body.sort_order !== undefined && Number.isFinite(Number(body.sort_order))) out.sort_order = Number(body.sort_order);
    return out;
  }

  app.put('/api/admin/anki/decks/:id', adminAuth, async (req, res) => {
    if (!db()) return res.status(503).json({ error: 'Database not configured.' });
    try {
      const { data, error } = await db().from('anki_decks')
        .update({ ...deckMeta(req.body || {}), updated_at: new Date().toISOString() })
        .eq('id', req.params.id).select().maybeSingle();
      if (error) throw error;
      res.json({ ok: true, deck: data });
    } catch (err) { res.status(500).json({ error: err.message }); }
  });

  app.delete('/api/admin/anki/decks/:id', adminAuth, async (req, res) => {
    if (!db()) return res.status(503).json({ error: 'Database not configured.' });
    try {
      const { error } = await db().from('anki_decks').delete().eq('id', req.params.id);
      if (error) throw error;
      removeMediaFolder(req.params.id).catch(() => {});
      res.json({ ok: true });
    } catch (err) { res.status(500).json({ error: err.message }); }
  });

  app.get('/api/admin/anki/decks/:id/cards', adminAuth, async (req, res) => {
    if (!db()) return res.json({ cards: [], total: 0 });
    const page = Math.max(1, Number(req.query.page) || 1);
    const size = 25;
    try {
      let q = db().from('anki_cards').select('id, subdeck, front_html, back_html, tags, position', { count: 'exact' })
        .eq('deck_id', req.params.id).order('position', { ascending: true }).range((page - 1) * size, page * size - 1);
      const search = String(req.query.q || '').trim();
      if (search) q = q.or(`front_html.ilike.%${search.replace(/[%,()]/g, ' ')}%,back_html.ilike.%${search.replace(/[%,()]/g, ' ')}%`);
      const { data, error, count } = await q;
      if (error) throw error;
      res.json({ cards: data || [], total: count || 0, pageSize: size });
    } catch (err) { res.status(500).json({ error: err.message }); }
  });

  app.put('/api/admin/anki/cards/:id', adminAuth, async (req, res) => {
    if (!db()) return res.status(503).json({ error: 'Database not configured.' });
    const patch = {};
    if (typeof req.body?.front_html === 'string') patch.front_html = req.body.front_html;
    if (typeof req.body?.back_html === 'string') patch.back_html = req.body.back_html;
    if (Array.isArray(req.body?.tags)) patch.tags = req.body.tags.map(String).slice(0, 60);
    try {
      const { error } = await db().from('anki_cards').update(patch).eq('id', req.params.id);
      if (error) throw error;
      res.json({ ok: true });
    } catch (err) { res.status(500).json({ error: err.message }); }
  });

  app.delete('/api/admin/anki/cards/:id', adminAuth, async (req, res) => {
    if (!db()) return res.status(503).json({ error: 'Database not configured.' });
    try {
      const { data: card } = await db().from('anki_cards').select('deck_id').eq('id', req.params.id).maybeSingle();
      const { error } = await db().from('anki_cards').delete().eq('id', req.params.id);
      if (error) throw error;
      if (card) await refreshDeckCounts(card.deck_id);
      res.json({ ok: true });
    } catch (err) { res.status(500).json({ error: err.message }); }
  });

  // ── Import (background job) ─────────────────────────────────────────────

  const jobs = new Map();
  const JOB_TTL = 60 * 60 * 1000;

  app.post('/api/admin/anki/import', adminAuth, (req, res, next) => {
    upload.single('apkg')(req, res, (err) => {
      if (err) return res.status(400).json({ error: err.message });
      next();
    });
  }, async (req, res) => {
    if (!req.file) return res.status(400).json({ error: 'Choose an .apkg file to import.' });
    if (!db()) { fs.unlink(req.file.path, () => {}); return res.status(503).json({ error: 'Database not configured.' }); }
    const id = crypto.randomUUID();
    const job = {
      id, status: 'running', phase: 'reading', done: 0, total: 0,
      message: 'Reading the package…', fileName: req.file.originalname, startedAt: Date.now(),
    };
    jobs.set(id, job);
    for (const [k, j] of jobs) if (Date.now() - j.startedAt > JOB_TTL) jobs.delete(k);
    res.status(202).json({ job });
    runImport(job, req.file.path, req.body || {}).catch((err) => {
      job.status = 'error';
      job.error = err.userFacing || missing(err) ? (missing(err) ? MIGRATION_MSG : err.message) : `Import failed: ${err.message}`;
      console.error('[anki import] failed —', err);
    }).finally(() => fs.unlink(req.file.path, () => {}));
  });

  app.get('/api/admin/anki/import/:id', adminAuth, (req, res) => {
    const job = jobs.get(req.params.id);
    if (!job) return res.status(404).json({ error: 'That import is no longer tracked.' });
    res.json({ job });
  });

  async function runImport(job, filePath, body) {
    const pkg = await readApkg(filePath);
    job.message = `Found ${pkg.notes.length.toLocaleString()} notes and ${pkg.cards.length.toLocaleString()} cards.`;

    // Deck row: re-import into an existing deck (keeps everyone's progress on
    // cards that are still there) or create a new one.
    let deck;
    const meta = deckMeta(body);
    if (body.deck_id) {
      const { data, error } = await db().from('anki_decks').select('*').eq('id', body.deck_id).maybeSingle();
      if (error) throw error;
      if (!data) { const e = new Error('The deck to update no longer exists.'); e.userFacing = true; throw e; }
      deck = data;
      if (Object.keys(meta).length) await db().from('anki_decks').update(meta).eq('id', deck.id);
    } else {
      const deckNames = [...new Set(pkg.cards.map(c => pkg.decks.get(Number(c.did)) || ''))];
      const root = commonRoot(deckNames);
      const fallbackName = root.length ? root[root.length - 1] : job.fileName.replace(/\.\w+$/, '');
      const { data, error } = await db().from('anki_decks').insert({
        name: meta.name || fallbackName,
        description: meta.description || '',
        step: meta.step || 'step2',
        icon: meta.icon || '🃏',
        color: meta.color || '#7c5cff',
        published: meta.published ?? true,
        card_count: 0,
      }).select().single();
      if (error) throw error;
      deck = data;
    }
    job.deckId = deck.id;

    // Media referenced by these notes, uploaded once each.
    const names = mediaInUse(pkg);
    job.phase = 'media'; job.done = 0; job.total = names.length;
    job.message = names.length ? `Uploading ${names.length.toLocaleString()} images and sounds…` : 'No media to upload.';
    const urls = new Map();
    let mediaFailed = 0;
    await pool(names, 8, async (name) => {
      try {
        const buf = pkg.media.get(name)();
        if (buf.length > MAX_MEDIA_BYTES) { mediaFailed++; return; }
        const ext = (name.split('.').pop() || '').toLowerCase();
        const key = `anki/${deck.id}/${crypto.createHash('sha1').update(name).digest('hex').slice(0, 12)}-${name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(-80)}`;
        const { error } = await db().storage.from(BUCKET).upload(key, buf, {
          contentType: MIME[ext] || 'application/octet-stream', upsert: true, cacheControl: '31536000',
        });
        if (error) throw error;
        urls.set(name, db().storage.from(BUCKET).getPublicUrl(key).data.publicUrl);
      } catch (e) {
        mediaFailed++;
        if (mediaFailed <= 3) console.warn('[anki import] media failed —', name, e.message);
      } finally { job.done++; }
    });

    job.phase = 'cards';
    const built = buildCards(pkg, { urlFor: (n) => urls.get(n) || null });
    const batch = crypto.randomUUID();
    job.done = 0; job.total = built.cards.length;
    job.message = `Saving ${built.cards.length.toLocaleString()} cards…`;
    for (let i = 0; i < built.cards.length; i += 400) {
      const rows = built.cards.slice(i, i + 400).map(c => ({ ...c, deck_id: deck.id, import_batch: batch }));
      const { error } = await db().from('anki_cards').upsert(rows, { onConflict: 'deck_id,note_id,ord' });
      if (error) throw error;
      job.done = Math.min(built.cards.length, i + 400);
    }

    job.phase = 'finishing';
    job.message = 'Tidying up…';
    // Cards that were in the deck before but not in this package are gone.
    const { error: delErr } = await db().from('anki_cards').delete().eq('deck_id', deck.id).neq('import_batch', batch);
    if (delErr) throw delErr;
    const counts = await refreshDeckCounts(deck.id);

    job.status = 'done';
    job.phase = 'done';
    job.result = {
      deckId: deck.id, cards: counts.card_count, subdecks: counts.subdecks.length,
      media: urls.size, mediaFailed, skipped: built.skipped,
    };
    job.message = `Imported ${counts.card_count.toLocaleString()} cards.`;
  }

  async function refreshDeckCounts(deckId) {
    const index = await fetchAll(() => db().from('anki_cards').select('subdeck').eq('deck_id', deckId));
    const bySub = new Map();
    for (const c of index) {
      const parts = (c.subdeck || '').split('::').filter(Boolean);
      // Count every level, so a parent shows the total of its children.
      for (let i = 1; i <= parts.length; i++) {
        const k = parts.slice(0, i).join('::');
        bySub.set(k, (bySub.get(k) || 0) + 1);
      }
    }
    const subdecks = [...bySub.entries()].sort((a, b) => a[0].localeCompare(b[0], undefined, { numeric: true }))
      .map(([name, count]) => ({ name, count }));
    const patch = { card_count: index.length, subdecks, updated_at: new Date().toISOString() };
    await db().from('anki_decks').update(patch).eq('id', deckId);
    return patch;
  }

  async function removeMediaFolder(deckId) {
    const prefix = `anki/${deckId}`;
    for (;;) {
      const { data, error } = await db().storage.from(BUCKET).list(prefix, { limit: 1000 });
      if (error || !data?.length) return;
      await db().storage.from(BUCKET).remove(data.map(f => `${prefix}/${f.name}`));
      if (data.length < 1000) return;
    }
  }
};

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

async function pool(items, size, fn) {
  let i = 0;
  const workers = Array.from({ length: Math.min(size, items.length) }, async () => {
    while (i < items.length) await fn(items[i++]);
  });
  await Promise.all(workers);
}

