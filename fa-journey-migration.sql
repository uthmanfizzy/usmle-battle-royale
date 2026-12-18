-- ─────────────────────────────────────────────────────────────────────────
-- FA Clinical Journeys (First Aid Journey -> Step 2 CK -> FA Qbank)
-- Self-contained: paste the whole file into the Supabase SQL editor and press
-- Run. It is safe to run more than once.
--
-- 1. fa_journey_progress: per-layer progress for each student and journey.
--    state JSONB = { l1: {first,last,tries}, l2: ..., l3: {first:{right,total},
--    last, tries, explored}, l4: ..., completed_at }. The server keeps the
--    FIRST attempt write-once, so retries never overwrite first-attempt accuracy.
-- 2. fa_question_ratings: the six recall ratings, one per journey, under mode
--    'fa_journey' (question_id = journey id, eg 'neuro-acute-stroke'). The
--    CHECK on mode is replaced with one that keeps every earlier mode.
-- ─────────────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS fa_journey_progress (
  user_id     UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  journey_id  TEXT        NOT NULL,
  state       JSONB       NOT NULL DEFAULT '{}'::jsonb,
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, journey_id)
);

ALTER TABLE fa_journey_progress ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "server_full_access_fa_journey_progress" ON fa_journey_progress;
CREATE POLICY "server_full_access_fa_journey_progress"
  ON fa_journey_progress FOR ALL USING (true) WITH CHECK (true);

-- ── Recall ratings ──────────────────────────────────────────────────────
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
