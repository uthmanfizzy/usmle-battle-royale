-- ─────────────────────────────────────────────────────────────────────────
-- HY Blitz: saved games  (self-contained — run this one file)
-- Paste the whole file into the Supabase SQL editor and press Run. It is safe
-- to run more than once.
--
-- HY Blitz (Story Mode → Step 1 / Step 2 CK → HY Blitz) is a two-player
-- rapid-fire game: the asker reads a question, the answerer replies out loud,
-- the asker rates it Got it / Close / Missed. Every finished game (played to
-- the end, ended early, or abandoned mid-game) is saved as one row here: who
-- asked and who answered (user ids when signed in, names always), the deck,
-- the score and every card with its rating in `cards`.
--
-- Until this table exists the game still plays; the server just logs once
-- that it could not save. After running it, finish a game and check:
--   SELECT * FROM hy_blitz_games ORDER BY created_at DESC LIMIT 5;
-- ─────────────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS hy_blitz_games (
  id             UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  started_at     TIMESTAMPTZ,
  step           TEXT        NOT NULL CHECK (step IN ('step1', 'step2')),
  source         TEXT        NOT NULL,           -- medworld | amboss_quest | inner_circle
  deck           TEXT        NOT NULL,           -- mw_pulm | ic_ob | …
  room_code      TEXT,
  host_user_id   UUID        REFERENCES users(id) ON DELETE SET NULL,  -- the asker
  host_name      TEXT        NOT NULL,
  guest_user_id  UUID        REFERENCES users(id) ON DELETE SET NULL,  -- the answerer
  guest_name     TEXT,
  planned        INT         NOT NULL DEFAULT 0, -- cards in the game
  answered       INT         NOT NULL DEFAULT 0, -- cards rated
  got_it         INT         NOT NULL DEFAULT 0,
  close          INT         NOT NULL DEFAULT 0,
  missed         INT         NOT NULL DEFAULT 0,
  score          NUMERIC(6,1) NOT NULL DEFAULT 0, -- got it = 1, close = 0.5
  ended_early    BOOLEAN     NOT NULL DEFAULT FALSE,
  show_question  BOOLEAN,
  timer_seconds  INT,
  cards          JSONB       NOT NULL DEFAULT '[]'::jsonb  -- [{id, topic, q, a, grade}]
);

CREATE INDEX IF NOT EXISTS idx_hy_blitz_games_host  ON hy_blitz_games(host_user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_hy_blitz_games_guest ON hy_blitz_games(guest_user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_hy_blitz_games_deck  ON hy_blitz_games(deck, created_at DESC);

-- Same access model as the other game tables: the server (service role) reads
-- and writes; the browser never talks to this table directly.
ALTER TABLE hy_blitz_games ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "server_full_access_hy_blitz_games" ON hy_blitz_games;
CREATE POLICY "server_full_access_hy_blitz_games"
  ON hy_blitz_games FOR ALL USING (true) WITH CHECK (true);
