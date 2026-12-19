-- ─────────────────────────────────────────────────────────────────────────
-- FA Clinical Algorithms (First Aid Journey → Step 2 CK): recall ratings
-- Self-contained: paste the whole file into the Supabase SQL editor and press
-- Run. It is safe to run more than once.
--
-- FA Clinical Algorithms saves the same six recall ratings as the other qbanks
-- in fa_question_ratings, under its own mode 'fa_algorithms'.
-- question_id is <chapter>-<algorithm>-<n>, eg 'neu-05-03'.
--
-- This script creates fa_question_ratings if it is missing, then adds
-- 'fa_algorithms' to the CHECK on mode, keeping every mode already allowed.
-- ─────────────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS fa_question_ratings (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  mode        TEXT        NOT NULL,
  question_id TEXT        NOT NULL,
  rating      TEXT        NOT NULL CHECK (rating IN ('knowledge_gap', 'careless_miss', 'lucky_guess', 'somewhat_know', 'fully_understood', 'long_term_memory')),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_fa_question_ratings_user_mode_q ON fa_question_ratings(user_id, mode, question_id);
CREATE INDEX IF NOT EXISTS idx_fa_question_ratings_user_rating ON fa_question_ratings(user_id, mode, rating);

ALTER TABLE fa_question_ratings ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "server_full_access_fa_question_ratings" ON fa_question_ratings;
CREATE POLICY "server_full_access_fa_question_ratings"
  ON fa_question_ratings FOR ALL USING (true) WITH CHECK (true);

-- Add 'fa_algorithms' to the existing mode allowlist without dropping any
-- other mode (newer migrations, eg Mehlman Recall, add their own). No rows
-- are rewritten.
DO $$
DECLARE c record;
BEGIN
  FOR c IN
    SELECT con.conname, pg_get_expr(con.conbin, con.conrelid) AS expr
    FROM pg_constraint con
    JOIN pg_attribute a ON a.attrelid = con.conrelid AND a.attname = 'mode'
    WHERE con.conrelid = 'public.fa_question_ratings'::regclass
      AND con.contype = 'c' AND con.conkey = ARRAY[a.attnum]
  LOOP
    IF position(quote_literal('fa_algorithms') in c.expr) = 0 THEN
      EXECUTE format('ALTER TABLE public.fa_question_ratings DROP CONSTRAINT %I', c.conname);
      EXECUTE format('ALTER TABLE public.fa_question_ratings ADD CONSTRAINT %I CHECK ((%s) OR mode = %L)',
                     c.conname, c.expr, 'fa_algorithms');
    END IF;
  END LOOP;
END $$;

NOTIFY pgrst, 'reload schema';
