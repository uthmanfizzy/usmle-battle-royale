-- ─────────────────────────────────────────────────────────────────────────────
-- Medworld rename, STEP 2 of 2. Run this once in the Supabase SQL editor
-- AFTER the deploy that uses the new names is live (medworld-rename-migration.sql
-- must have run first).
--
-- Removes the temporary leftovers of the old name: the two compatibility views
-- and the old uworld_adventure tag on questions. No ratings are touched; they
-- live in the renamed tables, not in the views.
-- ─────────────────────────────────────────────────────────────────────────────

DROP VIEW IF EXISTS uworld_question_ratings;
DROP VIEW IF EXISTS uworld_saved_explanations;

-- Anything imported under the old tag in between gets the new one too.
UPDATE questions
   SET game_modes = CASE WHEN game_modes @> '["medworld"]'::jsonb
                         THEN game_modes - 'uworld_adventure'
                         ELSE (game_modes - 'uworld_adventure') || '["medworld"]'::jsonb END
 WHERE game_modes @> '["uworld_adventure"]'::jsonb;

UPDATE question_bank_images SET mode = 'medworld' WHERE mode = 'uworld_adventure';

NOTIFY pgrst, 'reload schema';
