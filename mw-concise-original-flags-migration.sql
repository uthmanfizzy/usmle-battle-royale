-- ─────────────────────────────────────────────────────────────────────────
-- MW Concise: cases flagged "better as the MW Original question".
-- An admin flags a case in the game; students who reach it are told, in the
-- bottom-right corner, that the original Medworld question is the better one.
-- Run this in the Supabase SQL editor. Safe to run more than once.
-- Until it runs, flags are kept in the server's memory (lost on restart).
-- ─────────────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS mw_concise_original_flags (
  question_id TEXT        PRIMARY KEY,          -- the Concise case id, eg uwc_np008
  note        TEXT,                             -- optional note shown to students
  flagged_by  TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE mw_concise_original_flags ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "server_full_access_mw_concise_original_flags" ON mw_concise_original_flags;
CREATE POLICY "server_full_access_mw_concise_original_flags"
  ON mw_concise_original_flags FOR ALL USING (true) WITH CHECK (true);
