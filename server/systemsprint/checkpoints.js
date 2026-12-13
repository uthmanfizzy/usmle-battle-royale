'use strict';

const { serialize, deserialize } = require('node:v8');
const { gzipSync, gunzipSync } = require('node:zlib');
const { createCipheriv, createDecipheriv, createHash, randomBytes } = require('node:crypto');

const TTL = 180000;
const bucket = 'psychosis-checkpoints';

// Storage is server-only. Authenticated encryption also keeps questions and
// seat keys private if a bucket policy is changed outside the application.
function createStore(storage, secret) {
  if (!storage || !secret) return null;
  const key = createHash('sha256').update('psychosis-v1:' + secret).digest();
  let ready;
  async function files() {
    if (!ready) ready = (async () => {
      const { data } = await storage.getBucket(bucket);
      if (!data) {
        const { error } = await storage.createBucket(bucket, { public: false });
        if (error && !(await storage.getBucket(bucket)).data) throw error;
      }
      return storage.from(bucket);
    })().catch(e => { ready = null; throw e; });
    return ready;
  }

  async function sweep() {
    const api = await files();
    const { data, error } = await api.list('', { limit: 100, sortBy: { column: 'updated_at', order: 'asc' } });
    if (error) throw error;
    const expired = data.filter(f => /^[a-f0-9]{32}\.bin$/.test(f.name) && Date.parse(f.updated_at) < Date.now() - 2 * TTL);
    if (expired.length) await api.remove(expired.map(f => f.name));
  }

  let lastSweep = 0;
  return {
    async put(id, state) {
      const iv = randomBytes(12);
      const cipher = createCipheriv('aes-256-gcm', key, iv);
      cipher.setAAD(Buffer.from(id));
      const body = cipher.update(gzipSync(serialize(state), { level: 1 }));
      const bytes = Buffer.concat([iv, body, cipher.final(), cipher.getAuthTag()]);
      const api = await files();
      const { error } = await api.upload(id + '.bin', bytes, { upsert: true, cacheControl: '0', contentType: 'application/octet-stream' });
      if (error) throw error;
      if (Date.now() - lastSweep > TTL) {
        lastSweep = Date.now();
        sweep().catch(report);
      }
    },
    async get(id) {
      const api = await files();
      const { data, error } = await api.download(id + '.bin');
      if (error) {
        if (Number(error.statusCode || error.status) === 404 || /not found/i.test(error.message)) return null;
        throw error;
      }
      const bytes = Buffer.from(await data.arrayBuffer());
      const decipher = createDecipheriv('aes-256-gcm', key, bytes.subarray(0, 12));
      decipher.setAAD(Buffer.from(id));
      decipher.setAuthTag(bytes.subarray(-16));
      const encoded = Buffer.concat([decipher.update(bytes.subarray(12, -16)), decipher.final()]);
      const snapshot = deserialize(gunzipSync(encoded));
      return Date.now() - snapshot.savedAt <= TTL ? snapshot : null;
    },
    async remove(id) {
      const api = await files();
      const { error } = await api.remove([id + '.bin']);
      if (error) throw error;
    },
  };
}

function report(err) {
  console.warn('[Psychosis checkpoint]', err.message);
}

// Serialize writes per run, coalescing rapid bursts of answers. Never put
// socket objects, Node timers or unrelated game modes into the snapshot.
function checkpoints(store) {
  const pending = new Map();
  function write(lobby, remove = false) {
    if (!store || !lobby.ss) return;
    const s = lobby.ss;
    const id = s.run;
    const previous = pending.get(id);
    const job = Promise.resolve(previous).then(() => {
      if (pending.get(id) !== job) return;
      if (remove || lobby.ss !== s || lobby.status !== 'system_sprint') return store.remove(id);
      const { hostId, players, subject, difficulty, ssOptions, ssPicks, sessionStartedAt, createdAt } = lobby;
      return store.put(id, {
        savedAt: Date.now(), id: lobby.id, hostId, players, subject, difficulty, ssOptions, ssPicks, sessionStartedAt, createdAt,
        ss: { ...s, timer: null, botTimers: [] },
      });
    }).catch(report).finally(() => {
      if (pending.get(id) === job) pending.delete(id);
    });
    pending.set(id, job);
  }
  return { write, load: id => store?.get(id), flush: () => Promise.all(pending.values()) };
}

module.exports = { createStore, checkpoints, TTL };
