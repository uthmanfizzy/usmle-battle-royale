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
-- the score and every card with its rating in `cards`. The second table,
-- hy_blitz_progress, holds each answerer's progress card by card.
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

-- ─────────────────────────────────────────────────────────────────────────
-- HY Blitz: the answerer's progress, card by card.
-- Every rating the asker gives is the ANSWERER's progress: one row per
-- (user, deck, card) holding the latest grade and running counts. The lobby
-- uses it to offer "only the cards I got wrong" (latest grade close or miss),
-- and the HY Blitz page shows it per deck.
-- ─────────────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS hy_blitz_progress (
  user_id            UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,  -- the answerer
  deck               TEXT        NOT NULL,                                          -- mw_pulm | ic_ob | …
  card_id            TEXT        NOT NULL,                                          -- PL-052 | ob-1a2b3c4d5e …
  last_grade         TEXT        NOT NULL CHECK (last_grade IN ('right', 'close', 'miss')),
  seen               INT         NOT NULL DEFAULT 0,
  got_it             INT         NOT NULL DEFAULT 0,
  close              INT         NOT NULL DEFAULT 0,
  missed             INT         NOT NULL DEFAULT 0,
  last_rated_by      UUID        REFERENCES users(id) ON DELETE SET NULL,           -- the asker
  last_rated_by_name TEXT,
  updated_at         TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, deck, card_id)   -- the server upserts ON CONFLICT on this
);

CREATE INDEX IF NOT EXISTS idx_hy_blitz_progress_review ON hy_blitz_progress(user_id, deck, last_grade);

ALTER TABLE hy_blitz_progress ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "server_full_access_hy_blitz_progress" ON hy_blitz_progress;
CREATE POLICY "server_full_access_hy_blitz_progress"
  ON hy_blitz_progress FOR ALL USING (true) WITH CHECK (true);

-- Daily Activity needs no change: HY Blitz writes ordinary activity_sessions
-- rows with game_mode = 'hy_blitz' (one per signed-in player per game).
