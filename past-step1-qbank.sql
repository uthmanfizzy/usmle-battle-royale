-- Past USMLE Step 1 QBank. Run once in the Supabase SQL editor.
-- The backend should use SUPABASE_SERVICE_ROLE_KEY. Browser roles do not
-- need database access. Existing policies and ratings are left intact.
-- Content and system counts come from the versioned Step 1 index.
BEGIN;

CREATE TABLE IF NOT EXISTS public.fa_question_ratings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  mode text NOT NULL,
  question_id text NOT NULL,
  rating text NOT NULL CHECK (rating IN (
    'knowledge_gap','careless_miss','lucky_guess',
    'somewhat_know','fully_understood','long_term_memory'
  )),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_fa_question_ratings_user_mode_q
  ON public.fa_question_ratings (user_id, mode, question_id);
CREATE INDEX IF NOT EXISTS idx_fa_question_ratings_user_rating
  ON public.fa_question_ratings (user_id, mode, rating);

ALTER TABLE public.fa_question_ratings ENABLE ROW LEVEL SECURITY;
GRANT SELECT, INSERT, UPDATE ON public.fa_question_ratings TO service_role;

-- Extend only existing mode-only allowlists. Preserve all other modes,
-- including ones added by newer migrations. No rows are rewritten.
DO $migration$
DECLARE
  c record;
BEGIN
  FOR c IN
    SELECT con.conname, pg_get_expr(con.conbin, con.conrelid) AS expr
    FROM pg_constraint con
    JOIN pg_attribute a ON a.attrelid = con.conrelid AND a.attname = 'mode'
    WHERE con.conrelid = 'public.fa_question_ratings'::regclass
      AND con.contype = 'c' AND con.conkey = ARRAY[a.attnum]
  LOOP
    IF position(quote_literal('past_usmle') in c.expr) = 0
       AND position('fa_images' in c.expr) > 0 THEN
      EXECUTE format('ALTER TABLE public.fa_question_ratings DROP CONSTRAINT %I', c.conname);
      EXECUTE format('ALTER TABLE public.fa_question_ratings ADD CONSTRAINT %I CHECK ((%s) OR mode = %L)',
                     c.conname, c.expr, 'past_usmle');
    END IF;
  END LOOP;
END;
$migration$;

NOTIFY pgrst, 'reload schema';
COMMIT;
