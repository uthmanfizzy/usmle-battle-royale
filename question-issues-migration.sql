-- ─────────────────────────────────────────────────────────────────────────
-- Faulty-question reports: MW Original + MW Concise  (self-contained)
-- Paste the whole file into the Supabase SQL editor and press Run. It is safe
-- to run more than once.
--
-- While answering, a student can press "⚠ Report & skip" on a question that is
-- broken (missing image, cut-off text, no choice that fits, ...). The question
-- is skipped without being scored and one row lands here. Admins (the owner
-- password or a moderator account) see "N questions need reviewing" on the
-- MW Original and MW Concise pages, open the list, and mark them fixed.
-- MW Original also keeps a reported question out of that student's sets until
-- it is marked fixed.
--
-- Until this table exists the reports are kept in server memory since the
-- last restart. After running it, report a question and check:
--   SELECT * FROM question_issues ORDER BY created_at DESC LIMIT 5;
-- ─────────────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS question_issues (
  id           UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  bank         TEXT        NOT NULL,            -- mw_original | mw_concise
  question_id  TEXT        NOT NULL,            -- questions.question_id, or the MW Concise case id
  subject      TEXT,
  reason       TEXT        NOT NULL,            -- missing_image | wrong_image | broken_text | bad_choices | wrong_answer | other
  note         TEXT,
  snippet      TEXT,                            -- the start of the stem, as the student saw it
  user_id      UUID        REFERENCES users(id) ON DELETE SET NULL,
  user_name    TEXT,
  resolved     BOOLEAN     NOT NULL DEFAULT FALSE,
  resolved_at  TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_question_issues_open ON question_issues(bank, resolved, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_question_issues_q    ON question_issues(bank, question_id);
CREATE INDEX IF NOT EXISTS idx_question_issues_user ON question_issues(user_id, bank) WHERE resolved = FALSE;

-- The server (service role) reads and writes; the browser never touches it.
ALTER TABLE question_issues ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "server_full_access_question_issues" ON question_issues;
CREATE POLICY "server_full_access_question_issues"
  ON question_issues FOR ALL USING (true) WITH CHECK (true);
