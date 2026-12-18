-- ─────────────────────────────────────────────────────────────────────────
-- HY Fun (HY Diseases, HY Pathology, HY Pharmacology): recall ratings
-- Self-contained: paste the whole file into the Supabase SQL editor and press
-- Run. It is safe to run more than once.
--
-- The HY Fun Qbanks save the same six recall ratings as the FA modes
-- (Knowledge Gap, Careless Miss, Lucky Guess, Somewhat Know, Fully
-- Understood, Long-term Memory) in fa_question_ratings, under mode
-- 'hy_diseases', 'hy_pathology' or 'hy_pharmacology'. question_id is the
-- case id (eg 'im_bruton', 'pa_coag'). One row per (user, mode, question);
-- re-rating overwrites.
--
-- This script:
--   1. creates fa_question_ratings if it is missing, with the unique key the
--      server's upsert needs and the server-access policy;
--   2. drops whatever CHECK currently limits `mode` and adds one that allows
--      every mode the server uses, including the three HY Fun ones.
-- ─────────────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS fa_question_ratings (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  mode        TEXT        NOT NULL,
  question_id TEXT        NOT NULL,
  rating      TEXT        NOT NULL CHECK (rating IN ('knowledge_gap', 'careless_miss', 'lucky_guess', 'somewhat_know', 'fully_understood', 'long_term_memory')),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- The server upserts ON CONFLICT (user_id, mode, question_id): this index must exist.
CREATE UNIQUE INDEX IF NOT EXISTS idx_fa_question_ratings_user_mode_q ON fa_question_ratings(user_id, mode, question_id);
CREATE INDEX IF NOT EXISTS idx_fa_question_ratings_user_rating ON fa_question_ratings(user_id, mode, rating);

ALTER TABLE fa_question_ratings ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "server_full_access_fa_question_ratings" ON fa_question_ratings;
CREATE POLICY "server_full_access_fa_question_ratings"
  ON fa_question_ratings FOR ALL USING (true) WITH CHECK (true);

-- Drop every CHECK constraint that mentions the mode column, whatever its name.
DO $$
DECLARE c record;
BEGIN
  FOR c IN
    SELECT con.conname
    FROM pg_constraint con
    JOIN pg_class rel ON rel.oid = con.conrelid
    WHERE rel.relname = 'fa_question_ratings'
      AND con.contype = 'c'
      AND pg_get_constraintdef(con.oid) ILIKE '%mode%'
  LOOP
    EXECUTE format('ALTER TABLE fa_question_ratings DROP CONSTRAINT %I', c.conname);
  END LOOP;
END $$;

ALTER TABLE fa_question_ratings
  ADD CONSTRAINT fa_question_ratings_mode_check
  CHECK (mode IN (
    'fa_images', 'fa_hy_qs', 'amboss_200', 'inner_circle',
    'hy_diseases', 'hy_pathology', 'hy_pharmacology',
    'uw_concise', 'hy_bigotry', 'hy_risk', 'hy_anatomy', 'mw_rapid',
    'inner_circle_ca', 'hy_screening', 'hy_prognosis', 'hy_next_step',
    'nbme_images', 'amboss_ethics', 'kaplan_ethics', 'inner_circle_ch',
    'medrx_rapid', 'hy_diseases_rapid', 'hy_pathology_rapid', 'hy_pharmacology_rapid',
    'hy_words', 'fa_journey', 'past_usmle', 'cms_forms', 'nbme_forms', 'divine_intervention'
  ));

-- Make PostgREST pick up the change straight away.
NOTIFY pgrst, 'reload schema';
