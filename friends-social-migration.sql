-- ─────────────────────────────────────────────────────────────────────────
-- Friends: the friends table, direct messages + the live "questions today" counter.
-- Run this in the Supabase SQL editor. Safe to run more than once.
-- Until it runs, Chat says it needs setup and the live counter stays off.
--
-- PRIVATE tables: unlike most tables here, these are NOT opened with a
-- `USING (true)` policy, because that would let anyone holding the public
-- anon key (it ships in the client) read everyone's messages. Only the
-- service role (the server's SUPABASE_SERVICE_ROLE_KEY) can touch them.
-- If the server runs on the anon key instead, messaging will not work —
-- give the server the service-role key rather than opening these tables.
-- ─────────────────────────────────────────────────────────────────────────

-- The friendships themselves. This table was never created in the live
-- database (PGRST205), so friend requests had been failing silently.
-- One row per pair: user_id sent the request to friend_id.
CREATE TABLE IF NOT EXISTS friends (
  id         UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  friend_id  UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  status     TEXT        NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (user_id <> friend_id),
  UNIQUE (user_id, friend_id)
);
CREATE INDEX IF NOT EXISTS friends_friend_idx ON friends (friend_id, status);

CREATE TABLE IF NOT EXISTS direct_messages (
  id           UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id    UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  recipient_id UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  body         TEXT        NOT NULL CHECK (char_length(body) BETWEEN 1 AND 1000),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  read_at      TIMESTAMPTZ
);
CREATE INDEX IF NOT EXISTS direct_messages_pair_idx
  ON direct_messages (sender_id, recipient_id, created_at DESC);
CREATE INDEX IF NOT EXISTS direct_messages_unread_idx
  ON direct_messages (recipient_id) WHERE read_at IS NULL;

-- One row per player: whether they share, and their count for their own
-- local day (day + tz_offset = getTimezoneOffset() minutes).
CREATE TABLE IF NOT EXISTS live_question_counts (
  user_id        UUID        PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  share          BOOLEAN     NOT NULL DEFAULT FALSE,
  day            DATE,
  count          INT         NOT NULL DEFAULT 0,
  tz_offset      INT,
  last_answer_at TIMESTAMPTZ,
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE friends              ENABLE ROW LEVEL SECURITY;
ALTER TABLE direct_messages      ENABLE ROW LEVEL SECURITY;
ALTER TABLE live_question_counts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "service_only_friends" ON friends;
CREATE POLICY "service_only_friends"
  ON friends FOR ALL TO service_role USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "service_only_direct_messages" ON direct_messages;
CREATE POLICY "service_only_direct_messages"
  ON direct_messages FOR ALL TO service_role USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "service_only_live_question_counts" ON live_question_counts;
CREATE POLICY "service_only_live_question_counts"
  ON live_question_counts FOR ALL TO service_role USING (true) WITH CHECK (true);

-- Make the API see the new tables straight away.
NOTIFY pgrst, 'reload schema';
