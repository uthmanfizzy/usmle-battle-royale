-- ─────────────────────────────────────────────────────────────────────────────
-- Medworld rename, STEP 1 of 2. Run this once in the Supabase SQL editor
-- BEFORE the code that uses the new names is deployed.
--
-- Nothing is copied and nothing is deleted: the two tables are RENAMED, so
-- every rating and every Read Later shelf stays exactly where it is.
--
--   uworld_question_ratings   -> medworld_question_ratings
--   uworld_saved_explanations -> medworld_saved_explanations
--   questions tagged uworld_adventure also get the tag medworld
--   question_bank_images mode uworld_adventure -> medworld
--
-- So the site keeps working in the minutes between this script and the deploy,
-- the old table names are left behind as plain views onto the renamed tables
-- (Postgres lets you insert, update, upsert and delete straight through a
-- simple view like this), and the old question tag stays on for now.
-- medworld-rename-cleanup.sql (step 2) removes both once the deploy is live.
-- ─────────────────────────────────────────────────────────────────────────────

-- ── Ratings ──────────────────────────────────────────────────────────────────
DO $$
BEGIN
  IF to_regclass('public.medworld_question_ratings') IS NULL
     AND to_regclass('public.uworld_question_ratings') IS NOT NULL THEN
    ALTER TABLE uworld_question_ratings RENAME TO medworld_question_ratings;
  END IF;
END $$;

ALTER INDEX IF EXISTS idx_uworld_question_ratings_user_q      RENAME TO idx_medworld_question_ratings_user_q;
ALTER INDEX IF EXISTS idx_uworld_question_ratings_user_rating RENAME TO idx_medworld_question_ratings_user_rating;

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'uworld_question_ratings_rating_check') THEN
    ALTER TABLE medworld_question_ratings
      RENAME CONSTRAINT uworld_question_ratings_rating_check TO medworld_question_ratings_rating_check;
  END IF;
  IF EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'medworld_question_ratings'
             AND policyname = 'server_full_access_uworld_question_ratings') THEN
    ALTER POLICY "server_full_access_uworld_question_ratings" ON medworld_question_ratings
      RENAME TO "server_full_access_medworld_question_ratings";
  END IF;
END $$;

-- ── Read Later shelf ─────────────────────────────────────────────────────────
DO $$
BEGIN
  IF to_regclass('public.medworld_saved_explanations') IS NULL
     AND to_regclass('public.uworld_saved_explanations') IS NOT NULL THEN
    ALTER TABLE uworld_saved_explanations RENAME TO medworld_saved_explanations;
  END IF;
END $$;

ALTER INDEX IF EXISTS idx_uworld_saved_expl_user_q  RENAME TO idx_medworld_saved_expl_user_q;
ALTER INDEX IF EXISTS idx_uworld_saved_expl_user_at RENAME TO idx_medworld_saved_expl_user_at;

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_policies WHERE tablename = 'medworld_saved_explanations'
             AND policyname = 'server_full_access_uworld_saved_explanations') THEN
    ALTER POLICY "server_full_access_uworld_saved_explanations" ON medworld_saved_explanations
      RENAME TO "server_full_access_medworld_saved_explanations";
  END IF;
END $$;

-- ── Old names as views, for the old code still running until the deploy ─────
DO $$
BEGIN
  IF to_regclass('public.uworld_question_ratings') IS NULL THEN
    CREATE VIEW uworld_question_ratings AS SELECT * FROM medworld_question_ratings;
  END IF;
  IF to_regclass('public.uworld_saved_explanations') IS NULL THEN
    CREATE VIEW uworld_saved_explanations AS SELECT * FROM medworld_saved_explanations;
  END IF;
END $$;

-- ── The question bank's tag ──────────────────────────────────────────────────
-- Added alongside the old one; the cleanup script drops the old one.
UPDATE questions
   SET game_modes = game_modes || '["medworld"]'::jsonb
 WHERE game_modes @> '["uworld_adventure"]'::jsonb
   AND NOT game_modes @> '["medworld"]'::jsonb;

-- ── The bank's picture library ───────────────────────────────────────────────
UPDATE question_bank_images SET mode = 'medworld' WHERE mode = 'uworld_adventure';

NOTIFY pgrst, 'reload schema';

-- Check: both counts should match what you had before.
SELECT (SELECT count(*) FROM medworld_question_ratings)   AS ratings,
       (SELECT count(*) FROM medworld_saved_explanations) AS saved_explanations,
       (SELECT count(*) FROM questions WHERE game_modes @> '["medworld"]'::jsonb) AS medworld_questions;
