import { useEffect, useState } from 'react';
import { authFetch } from '../auth';
import { SERVER_URL } from '../serverUrl';

/**
 * "Use it from your phone": connect a Custom GPT to your gaps.
 *
 * Makes one read-only key (POST /api/gpt/key) that a Custom GPT Action sends
 * as a Bearer key to GET /api/gpt/gaps. The key is shown once; the server
 * keeps only its hash. Making a new one replaces the old; Disconnect deletes it.
 */
const SCHEMA_URL = `${SERVER_URL}/api/gpt/openapi.json`;

export const GPT_INSTRUCTIONS = `You are my USMLE tutor. I study on Medvale, where after every question I rate how well I knew it. You can read those ratings with the getMyKnowledgeGaps action.

Ratings: Knowledge Gap = I did not know it; Careless Miss = I knew it but slipped; Lucky Guess = right without knowing why; Somewhat Know = shaky.

How to work with me:
- Whenever I ask about my gaps, weak areas, what to study, or to be quizzed, call getMyKnowledgeGaps first. Narrow it with area (e.g. "cardio"), search (e.g. "anemia"), days (e.g. 7) or rating when my question is specific. Never invent gaps I don't have.
- Start with the patterns: which concepts keep coming up and what they have in common.
- Teach the weakest area first: core mechanism in plain words, classic presentation, and the look-alikes I'm likely confusing.
- Quiz me ONE short question at a time and wait for my answer. Correct me clearly when I'm wrong.
- Keep it high-yield and exam-focused. I'm often studying in bed or by voice, so keep replies short and conversational unless I ask for detail.`;

async function copyText(t) {
  try { await navigator.clipboard.writeText(t); return true; } catch { return false; }
}

function CopyRow({ label, value, multiline }) {
  const [done, setDone] = useState(null);
  return (
    <div className="gc-copyrow">
      <div className="gc-copyhead">
        <span>{label}</span>
        <button type="button" className="mg-copy gc-mini" onClick={async () => { setDone(await copyText(value) ? 'ok' : 'fail'); setTimeout(() => setDone(null), 3000); }}>
          {done === 'ok' ? 'Copied ✓' : done === 'fail' ? 'Select & copy' : 'Copy'}
        </button>
      </div>
      {multiline
        ? <textarea readOnly value={value} rows={7} onFocus={e => e.target.select()} />
        : <input readOnly value={value} onFocus={e => e.target.select()} />}
    </div>
  );
}

const when = (iso) => (iso ? new Date(iso).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }) : 'never');

export default function GptConnect() {
  const [status, setStatus] = useState({ loading: true });
  const [key, setKey] = useState(null);          // shown once, right after making it
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState(null);

  const refresh = () => authFetch('/api/gpt/key')
    .then(r => (r.status === 404 ? { not_deployed: true } : r.json()))
    .then(j => setStatus({ loading: false, ...j }))
    .catch(() => setStatus({ loading: false, failed: true }));
  useEffect(() => { refresh(); }, []);

  const make = async () => {
    if (status.connected && !window.confirm('Make a new key? The old one stops working, so you will need to paste the new one into your GPT.')) return;
    setBusy(true); setErr(null);
    try {
      const r = await authFetch('/api/gpt/key', { method: 'POST' });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.key) throw new Error(j.error === 'setup_needed' ? 'setup' : 'failed');
      setKey(j.key);
      refresh();
    } catch (e) {
      setErr(e.message === 'setup' ? 'The server is not set up for ChatGPT keys yet (gpt-keys-migration.sql has to be run in Supabase).' : 'Could not make a key. Please try again.');
    } finally { setBusy(false); }
  };
  const disconnect = async () => {
    if (!window.confirm('Disconnect ChatGPT? Your GPT will no longer be able to read your gaps until you make a new key.')) return;
    setBusy(true); setErr(null);
    const r = await authFetch('/api/gpt/key', { method: 'DELETE' }).catch(() => null);
    if (!r?.ok) setErr('Could not disconnect. Please try again.');
    setKey(null); setBusy(false); refresh();
  };

  return (
    <section className="mg-card gc">
      <h2>📱 Ask ChatGPT from your phone <small>(it reads your gaps live)</small></h2>
      <p className="gc-lead">Set up once on a computer: make your own GPT in ChatGPT and connect it with a private key. After that, open it in the ChatGPT app anytime (type or talk) and ask things like <i>“what are my weakest cardio topics this week? quiz me”</i>.</p>

      {status.loading ? <p className="mg-small">Checking…</p>
        : status.not_deployed ? <p className="mg-warn">This needs the latest server update. Try again once it has been deployed.</p>
        : status.setup_needed ? <p className="mg-warn">The server is not set up for ChatGPT keys yet (gpt-keys-migration.sql has to be run in Supabase).</p>
        : (
          <div className="gc-status">
            {status.connected
              ? <p className="mg-ok">✓ Connected. Key made {when(status.created_at)} · last used by ChatGPT: {when(status.last_used_at)}</p>
              : <p className="mg-small">Not connected yet.</p>}
            <div className="mg-actions">
              <button type="button" className="mg-go" onClick={make} disabled={busy}>{status.connected ? 'Make a new key' : 'Make my ChatGPT key'}</button>
              {status.connected && <button type="button" className="mg-copy" onClick={disconnect} disabled={busy}>Disconnect</button>}
            </div>
          </div>
        )}
      {err && <p className="mg-warn">{err}</p>}

      {key && (
        <div className="gc-key">
          <CopyRow label="Your key (shown only now: copy it into step 4 below)" value={key} />
          <p className="mg-small">Treat it like a password. It can only read your weak ratings, nothing else, and you can disconnect it here anytime.</p>
        </div>
      )}

      <details className="mg-preview gc-steps" open={Boolean(key)}>
        <summary>How to set it up (about 5 minutes, needs ChatGPT Plus)</summary>
        <ol>
          <li>On a computer, go to <a href="https://chatgpt.com/gpts/editor" target="_blank" rel="noopener noreferrer">chatgpt.com/gpts/editor</a> and open the <b>Configure</b> tab.</li>
          <li>Name it e.g. <b>Medvale Tutor</b>. Paste this into <b>Instructions</b>:
            <CopyRow label="Instructions" value={GPT_INSTRUCTIONS} multiline />
          </li>
          <li>At the bottom, press <b>Create new action</b>, then <b>Import from URL</b> and paste:
            <CopyRow label="Schema URL" value={SCHEMA_URL} />
          </li>
          <li>Click <b>Authentication</b> → <b>API Key</b> → Auth type <b>Bearer</b>, paste your key from above, and save.</li>
          <li>Press <b>Test</b> next to getMyKnowledgeGaps (allow it when asked), then <b>Create</b> → share: <b>Only me</b>.</li>
          <li>On your phone, open the ChatGPT app → <b>GPTs</b> → Medvale Tutor (pin it to the sidebar). Ask away, by typing or with voice.</li>
        </ol>
        <p className="mg-small">ChatGPT only sees your weak-rated questions, their answers and topics. Not your name, email or anything else.</p>
      </details>
    </section>
  );
}
