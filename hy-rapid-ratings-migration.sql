-- ─────────────────────────────────────────────────────────────────────────
-- HY Fun Rapid (HY Diseases / HY Pathology / HY Pharmacology Rapid): recall ratings
-- Self-contained: paste the whole file into the Supabase SQL editor and press
-- Run. It is safe to run more than once.
--
-- The three HY Fun Rapid banks save the six recall ratings in
-- fa_question_ratings under their own modes 'hy_diseases_rapid',
-- 'hy_pathology_rapid' and 'hy_pharmacology_rapid' (question_id eg
-- 'hyr_patho_ph_sickle'). Includes MedRx Rapid's 'medrx_rapid', so running
-- this alone is enough.
--
-- This script creates fa_question_ratings if it is missing, then replaces
-- the CHECK on `mode` with one that also allows the three HY Fun Rapid modes (every mode
-- the server already uses is kept).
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

NOTIFY pgrst, 'reload schema';
