const { randomBytes, randomUUID } = require('node:crypto');
const { taskPush, allowedEndpoint } = require('./taskPush');

const token = () => randomBytes(32).toString('base64url');
const next = minutes => minutes ? new Date(Date.now() + minutes * 60000).toISOString() : null;

function submission({ text, deadline } = {}) {
  if (typeof text !== 'string' || !text.trim() || text.length > 160) return null;
  if (deadline != null && (typeof deadline !== 'string' ||
      !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(deadline) ||
      !(Date.parse(deadline) > Date.now()))) return null;
  return { id: randomUUID(), body: text.trim(), deadline: deadline ?? null, next_at: next(30) };
}

function change(task, action) {
  if (typeof action.done === 'boolean') {
    return { done: action.done, next_at: action.done ? null : next(task.minutes) };
  }
  if (!task.done && [0, 5, 15, 30, 60, 120].includes(action.minutes)) {
    return { minutes: action.minutes, next_at: next(action.minutes) };
  }
  return null;
}

async function read(query) {
  const { data, error } = await query;
  if (error) throw error;
  return data;
}

function attach({ app, io, supabase, requireAuth, verifyToken, rateLimit, secret, subject }) {
  const api = '/api/task-inbox';
  const events = io.of('/task-inbox');
  events.use((socket, accept) => {
    const id = verifyToken(socket.handshake.auth?.token)?.userId;
    if (!id) return accept(new Error('Sign in required'));
    socket.data.owner = String(id);
    accept();
  });
  events.on('connection', socket => socket.join(socket.data.owner));
  const push = taskPush(secret, subject);
  const links = () => supabase.from('task_links');
  const tasks = () => supabase.from('task_requests');
  const devices = () => supabase.from('task_devices');
  const route = handler => async (req, res) => {
    res.set('Cache-Control', 'no-store');
    try {
      await handler(req, res, String(req.userId));
    } catch (error) {
      console.warn('[Tasks] Request failed', error.code || 'storage unavailable');
      res.status(503).json({ error: 'Task inbox unavailable. Please try again later.' });
    }
  };

  function notify(owner, id) {
    events.to(owner).emit('changed', id);
    read(devices().select('endpoint').eq('owner', owner)).then(rows =>
      Promise.all(rows.map(async ({ endpoint }) => {
        if (!await push.send(endpoint)) await read(devices().delete().eq('owner', owner).eq('endpoint', endpoint));
      }))
    ).catch(() => console.warn('[Tasks] Device delivery failed'));
  }

  app.get(api, requireAuth, route(async (req, res, owner) => {
    const link = await read(links().select('token').eq('owner', owner).maybeSingle());
    const items = link ? await read(tasks().select('id,body,deadline,done,minutes,next_at,reminded_at')
      .eq('owner', owner).order('done').order('created_at', { ascending: false })) : [];
    res.json({ items, token: link?.token, publicKey: push.publicKey });
  }));

  app.post(api + '/link', requireAuth, route(async (req, res, owner) => {
    const link = await read(links().upsert({ owner, token: token() }).select('token').single());
    events.to(owner).emit('changed');
    res.json(link);
  }));

  app.post(api + '/submit', rateLimit(10, 60000), route(async (req, res) => {
    const task = submission(req.body);
    if (!task) return res.status(400).json({ error: 'Enter a task and leave the deadline blank or choose a future time.' });
    const key = req.body.token;
    const link = typeof key === 'string' && /^[\w-]{43}$/.test(key) &&
      await read(links().select('owner').eq('token', key).maybeSingle());
    if (!link) return res.status(404).json({ error: 'This link is no longer valid. Ask for a new one.' });
    await read(tasks().insert({ ...task, owner: link.owner }));
    notify(link.owner, task.id);
    res.status(201).json({ sent: true });
  }));

  app.post(api + '/device', requireAuth, rateLimit(20, 60000), route(async (req, res, owner) => {
    const { endpoint, enabled } = req.body;
    if (!allowedEndpoint(endpoint) || typeof enabled !== 'boolean')
      return res.status(400).json({ error: 'This push service is unsupported.' });
    await read(enabled ? devices().upsert({ endpoint, owner }) :
      devices().delete().eq('owner', owner).eq('endpoint', endpoint));
    res.json({ enabled });
  }));

  app.patch(api + '/:id', requireAuth, route(async (req, res, owner) => {
    const mine = query => query.eq('owner', owner).eq('id', req.params.id);
    const task = await read(mine(tasks().select('*')).maybeSingle());
    if (!task) return res.sendStatus(404);
    if (req.body.remove === true) {
      await read(mine(tasks().delete()));
    } else {
      const patch = change(task, req.body);
      if (!patch) return res.sendStatus(400);
      const updated = await read(mine(tasks().update(patch)).eq('done', task.done)
        .eq('minutes', task.minutes).select('id').maybeSingle());
      if (!updated) return res.sendStatus(409);
    }
    events.to(owner).emit('changed');
    res.json({ saved: true });
  }));

  // Claim each due reminder once. Completion or rescheduling invalidates a stale claim.
  if (supabase && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    setInterval(async () => {
      try {
        const due = await read(tasks().select('id,owner,minutes,next_at').eq('done', false)
          .lte('next_at', new Date().toISOString()).order('next_at').limit(100));
        await Promise.all(due.map(async task => {
          const claimed = await read(tasks().update({ next_at: next(task.minutes), reminded_at: new Date().toISOString() })
            .eq('id', task.id).eq('done', false).eq('next_at', task.next_at).select('id').maybeSingle());
          if (claimed) notify(task.owner, task.id);
        }));
      } catch (error) {
        console.warn('[Tasks] Reminder scan failed', error.code || 'storage unavailable');
      }
    }, 15000).unref();
  }
}

module.exports = { attach, submission, change };
