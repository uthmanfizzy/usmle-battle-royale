-- ─────────────────────────────────────────────────────────────────────────
-- HY Blitz: flagged cards  (self-contained — run this one file)
-- Paste the whole file into the Supabase SQL editor and press Run. It is safe
-- to run more than once.
--
-- In a HY Blitz game anyone (the asker / arbiter or an answerer) can press 🚩
-- on a card to report a problem: the answer is wrong, the question is unclear,
-- another answer should count, a typo, or something else, with an optional
-- note. Each report is one row here, with a copy of the card's question and
-- answer as they were when it was flagged. Admin → "HY Blitz flags" lists
-- them, open ones first, and marks them fixed.
--
-- Until this table exists the game still plays and the admin list shows the
-- flags made since the server last restarted. After running it, flag a card
-- and check:
--   SELECT * FROM hy_blitz_flags ORDER BY created_at DESC LIMIT 5;
-- ─────────────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS hy_blitz_flags (
  id           UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  step         TEXT,
  source       TEXT,
  deck         TEXT        NOT NULL,            -- mw_pulm | mw_cardio | ic_ob | …
  card_id      TEXT        NOT NULL,            -- PL-052, CA-101, ob-… (the deck's card id)
  topic        TEXT,
  question     TEXT,
  answer       TEXT,
  reason       TEXT        NOT NULL,            -- wrong_answer | unclear | more_answers | typo | other
  note         TEXT,
  role         TEXT,                            -- asker | arbiter | answerer
  user_id      UUID        REFERENCES users(id) ON DELETE SET NULL,
  user_name    TEXT,
  room_code    TEXT,
  resolved     BOOLEAN     NOT NULL DEFAULT FALSE,
  resolved_at  TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_hy_blitz_flags_open ON hy_blitz_flags(resolved, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_hy_blitz_flags_card ON hy_blitz_flags(deck, card_id);

-- Same access model as the other game tables: the server (service role) reads
-- and writes; the browser never talks to this table directly.
ALTER TABLE hy_blitz_flags ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "server_full_access_hy_blitz_flags" ON hy_blitz_flags;
CREATE POLICY "server_full_access_hy_blitz_flags"
  ON hy_blitz_flags FOR ALL USING (true) WITH CHECK (true);
