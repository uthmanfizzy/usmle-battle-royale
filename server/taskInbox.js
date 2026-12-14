const { randomBytes, randomUUID } = require('node:crypto');
const { taskPush, allowedEndpoint } = require('./taskPush');

const token = () => randomBytes(32).toString('base64url');
// Keep the original clock time even if a scan fires late or the server was down.
function next(minutes, previous = null, now = Date.now()) {
  if (!minutes) return null;
  const interval = minutes * 60000;
  const anchor = previous ? Date.parse(previous) : now;
  return new Date(anchor + (Math.floor((now - anchor) / interval) + 1) * interval).toISOString();
}

function submission({ text, deadline } = {}) {
  if (typeof text !== 'string' || !text.trim() || text.length > 160) return null;
  if (deadline != null && (typeof deadline !== 'string' ||
      !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(deadline) ||
      !(Date.parse(deadline) > Date.now()))) return null;
  return { id: randomUUID(), body: text.trim(), deadline: deadline ?? null, next_at: next(30) };
}

function change(task, action) {
  // Received tasks store the sender on the first line. Only edit the title.
  if (typeof action.text === 'string') {
    const title = action.text.trim();
    const prefix = /^From [^\r\n]{1,40}\n/.exec(task.body)?.[0] || '';
    if (!title || /[\r\n]/.test(title) || prefix.length + title.length > 160) return null;
    return { body: prefix + title };
  }
  if (typeof action.done === 'boolean') {
    return { done: action.done, next_at: action.done ? null : next(task.minutes) };
  }
  if (!task.done && Number.isInteger(action.minutes) && action.minutes >= 0 && action.minutes <= 525600) {
    const first = action.firstAt;
    if (first != null && (typeof first !== 'string' || !(Date.parse(first) > Date.now()) ||
        new Date(first).toISOString() !== first)) return null;
    return { minutes: action.minutes, next_at: first ?? next(action.minutes) };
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

  app.post(api + '/friend', requireAuth, rateLimit(10, 60000), route(async (req, res, sender) => {
    const { recipient, text, deadline } = req.body;
    if (typeof recipient !== 'string' || recipient === sender || !/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(recipient))
      return res.status(403).json({ error: 'Choose a friend.' });
    // Either party may have initiated the friendship. An invitation alone
    // never grants permission to send a task.
    const accepted = (a, b) => read(supabase.from('friends').select('id')
      .eq('user_id', a).eq('friend_id', b).eq('status', 'accepted').limit(1));
    const pairs = await Promise.all([accepted(sender, recipient), accepted(recipient, sender)]);
    if (!pairs.some(rows => rows.length))
      return res.status(403).json({ error: 'You can only send tasks to accepted friends.' });
    const profile = await read(supabase.from('users').select('username').eq('id', sender).single());
    const name = (profile.username || 'Friend').trim().replace(/\s+/g, ' ').slice(0, 40);
    const task = submission({ text, deadline });
    if (!task) return res.status(400).json({ error: 'Enter a task and use a future deadline or leave it blank.' });
    task.body = 'From ' + name + '\n' + task.body;
    if (task.body.length > 160)
      return res.status(400).json({ error: 'Shorten the task by ' + (task.body.length - 160) + ' characters.' });

    // Create a recipient inbox if needed without rotating or exposing any link.
    await read(links().upsert({ owner: recipient, token: token() }, { onConflict: 'owner', ignoreDuplicates: true }));
    await read(tasks().insert({ ...task, owner: recipient }));
    notify(recipient, task.id);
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
      const update = mine(tasks().update(patch)).eq('done', task.done).eq('minutes', task.minutes);
      if (patch.body) update.eq('body', task.body);
      const current = task.next_at ? update.eq('next_at', task.next_at) : update.is('next_at', null);
      const { data: updated, error } = await current.select('id').maybeSingle();
      if (error?.code === '23514') return res.status(409).json({ error: 'This interval needs the task reminder database update.' });
      if (error) throw error;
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
          const claimed = await read(tasks().update({ next_at: next(task.minutes, task.next_at), reminded_at: new Date().toISOString() })
            .eq('id', task.id).eq('done', false).eq('next_at', task.next_at).select('id').maybeSingle());
          if (claimed) notify(task.owner, task.id);
        }));
      } catch (error) {
        console.warn('[Tasks] Reminder scan failed', error.code || 'storage unavailable');
      }
    }, 15000).unref();
  }
}

module.exports = { attach, submission, change, next };
