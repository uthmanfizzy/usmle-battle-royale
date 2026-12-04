-- ─────────────────────────────────────────────────────────────────────────
-- Personal Challenges: each player's own multi-day goals ("finish Inner
-- Circle in 30 days"). One row per player holding their list.
-- Run this in the Supabase SQL editor. Safe to run more than once.
-- Until it runs, challenges are kept in the player's browser only
-- (progress still works).
-- ─────────────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS personal_challenges (
  user_id    UUID        PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  challenges JSONB       NOT NULL DEFAULT '[]'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE personal_challenges ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "server_full_access_personal_challenges" ON personal_challenges;
CREATE POLICY "server_full_access_personal_challenges"
  ON personal_challenges FOR ALL USING (true) WITH CHECK (true);
