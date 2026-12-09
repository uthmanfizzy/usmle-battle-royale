-- ─────────────────────────────────────────────────────────────────────────
-- Study Tracker: questions split by length (quick / medium / long)
-- Paste into the Supabase SQL editor and press Run. Safe to run more than once.
--
-- Adds a `kinds` column to live_question_counts holding today's split, eg
-- {"quick": 40, "medium": 12, "long": 5}:
--   quick  = Inner Circle Rapid Recall, Medworld Rapid, MedRx Rapid, HY Fun Rapid
--   medium = Medworld Concise, Inner Circle Clinical Application
--   long   = Medworld Original, Inner Circle Challenge
-- Until it runs, the tracker still shows the day's total, without the split.
-- Needs live_question_counts (friends-social-migration.sql) to exist first.
-- ─────────────────────────────────────────────────────────────────────────

ALTER TABLE live_question_counts
  ADD COLUMN IF NOT EXISTS kinds JSONB NOT NULL DEFAULT '{}'::jsonb;

NOTIFY pgrst, 'reload schema';
