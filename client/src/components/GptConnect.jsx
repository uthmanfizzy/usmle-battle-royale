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
// ChatGPT plugins connect to an MCP server and can not send a typed-in key,
// so the key travels in the URL: POST /mcp/<key> (server/gaps).
const mcpUrl = (key) => `${SERVER_URL}/mcp/${key}`;

export const GPT_INSTRUCTIONS = `You are my USMLE tutor. I study on Medvale, where after every question I rate how well I knew it. You can read those ratings with the get_my_knowledge_gaps tool.

Ratings: Knowledge Gap = I did not know it; Careless Miss = I knew it but slipped; Lucky Guess = right without knowing why; Somewhat Know = shaky.

How to work with me:
- Whenever I ask about my gaps, weak areas, what to study, or to be quizzed, call get_my_knowledge_gaps first. Narrow it with area (e.g. "cardio"), search (e.g. "anemia"), days (e.g. 7) or rating when my question is specific. Never invent gaps I don't have.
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
      <p className="gc-lead">Set up once on a computer: add Medvale to ChatGPT as a plugin with your private connection URL. After that, open ChatGPT on your phone anytime (type or talk) and ask things like <i>“what are my weakest cardio topics this week? quiz me”</i>.</p>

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
          <CopyRow label="Your connection URL (shown only now: paste it in step 3 below)" value={mcpUrl(key)} />
          <p className="mg-small">Treat it like a password: your key is inside it. It can only read your weak ratings, nothing else, and Disconnect (or a new key) turns it off.</p>
        </div>
      )}

      <details className="mg-preview gc-steps" open={Boolean(key)}>
        <summary>How to set it up (about 5 minutes, on a computer)</summary>
        <ol>
          <li>Press <b>Make my ChatGPT key</b> above and copy the <b>connection URL</b>.</li>
          <li>On <a href="https://chatgpt.com" target="_blank" rel="noopener noreferrer">chatgpt.com</a>, open <b>Plugins</b> and press <b>+</b> → <b>Add custom MCP server</b>.</li>
          <li>Name it <b>Medvale</b>, paste the connection URL as the server URL, choose <b>No authentication</b>, and save. (Your key is in the URL, so ChatGPT needs nothing else.)</li>
          <li>If the plugin lets you add instructions (a skill), paste these; otherwise skip this step, the server tells ChatGPT how to tutor you:
            <CopyRow label="Instructions" value={GPT_INSTRUCTIONS} multiline />
          </li>
          <li>Start a chat, turn the <b>Medvale</b> plugin on (or type @Medvale) and ask <i>“what are my biggest gaps?”</i>. Allow it when ChatGPT asks to use it.</li>
          <li>On your phone, the plugin is in the ChatGPT app too. Ask away, by typing or with voice.</li>
        </ol>
        <p className="mg-small">ChatGPT only sees your weak-rated questions, their answers and topics. Not your name, email or anything else. Menu names in ChatGPT change often; if one is different, look for “custom MCP server” or “connector”.</p>
      </details>
    </section>
  );
}
