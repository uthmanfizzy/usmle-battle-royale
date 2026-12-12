-- ─────────────────────────────────────────────────────────────────────────
-- ChatGPT connection keys ("Ask ChatGPT about my gaps from my phone")
-- Run this once in the Supabase SQL editor.
--
-- One read-only key per user, for a Custom GPT Action that calls
-- GET /api/gpt/gaps. Only a SHA-256 hash of the key is stored: the key
-- itself is shown to the student once, when it is made. Making a new key
-- replaces the old one (so the old one stops working); deleting the row
-- disconnects ChatGPT.
--
-- The key is NOT a login token: it can only read that student's weak
-- ratings through /api/gpt/*, nothing else.
-- ─────────────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS gpt_keys (
  user_id      UUID        PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  key_hash     TEXT        NOT NULL UNIQUE,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_used_at TIMESTAMPTZ
);

ALTER TABLE gpt_keys ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "server_full_access_gpt_keys" ON gpt_keys;
CREATE POLICY "server_full_access_gpt_keys"
  ON gpt_keys FOR ALL USING (true) WITH CHECK (true);
