-- Mehlman Recall / Supabase. Run this whole file once in the SQL editor.
-- Requires the app's public.users table. The authenticated API uses the
-- service role. This migration adds no anonymous access or public policies.
-- Existing ratings, RLS policies and unrelated constraints are preserved.
BEGIN;

CREATE TABLE IF NOT EXISTS public.fa_question_ratings (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID        NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  mode        TEXT        NOT NULL CHECK (mode IN (
    'fa_images', 'fa_hy_qs', 'amboss_200', 'inner_circle',
    'hy_diseases', 'hy_pathology', 'hy_pharmacology',
    'uw_concise', 'hy_bigotry', 'hy_risk', 'hy_anatomy', 'mw_rapid',
    'inner_circle_ca', 'hy_screening', 'hy_prognosis', 'hy_next_step',
    'nbme_images', 'amboss_ethics', 'kaplan_ethics', 'inner_circle_ch',
    'medrx_rapid', 'hy_diseases_rapid', 'hy_pathology_rapid', 'hy_pharmacology_rapid',
    'hy_words', 'fa_journey', 'past_usmle', 'cms_forms', 'nbme_forms', 'divine_intervention',
    'fa_algorithms', 'mehlman_recall'
  )),
  question_id TEXT        NOT NULL,
  rating      TEXT        NOT NULL CHECK (rating IN ('knowledge_gap', 'careless_miss', 'lucky_guess', 'somewhat_know', 'fully_understood', 'long_term_memory')),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_fa_question_ratings_user_mode_q ON public.fa_question_ratings(user_id, mode, question_id);
CREATE INDEX IF NOT EXISTS idx_fa_question_ratings_user_rating ON public.fa_question_ratings(user_id, mode, rating);

ALTER TABLE public.fa_question_ratings ENABLE ROW LEVEL SECURITY;

-- Extend only single-column mode allowlists. Retain modes added outside this repo.
DO $migration$
DECLARE
  c record;
BEGIN
  FOR c IN
    SELECT con.conname, pg_get_expr(con.conbin, con.conrelid) AS predicate
    FROM pg_constraint AS con
    JOIN pg_attribute AS a ON a.attrelid = con.conrelid AND a.attname = 'mode'
    WHERE con.conrelid = 'public.fa_question_ratings'::regclass
      AND con.contype = 'c' AND con.conkey = ARRAY[a.attnum]
  LOOP
    IF position(quote_literal('mehlman_recall') IN c.predicate) = 0 THEN
      EXECUTE format(
        'ALTER TABLE public.fa_question_ratings DROP CONSTRAINT %I, ADD CONSTRAINT %I CHECK ((%s) OR mode = %L)',
        c.conname, c.conname, c.predicate, 'mehlman_recall'
      );
    END IF;
  END LOOP;
END
$migration$;

NOTIFY pgrst, 'reload schema';
COMMIT;
