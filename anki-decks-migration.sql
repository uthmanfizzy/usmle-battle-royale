-- ─────────────────────────────────────────────────────────────────────────
-- Anki decks (Story Mode → Step 2 CK → Anki)
-- Self-contained: paste the whole file into the Supabase SQL editor and press
-- Run. It is safe to run more than once.
--
--   anki_decks        one row per imported deck (admin → Anki Decks)
--   anki_cards        every card, rendered from the deck's own templates
--   anki_card_states  each student's rating + spaced-repetition schedule per
--                     card. The rating is one of the six recall ratings
--                     (Knowledge Gap … Long-term Memory); re-rating
--                     overwrites and reschedules.
--
-- Media lives in the public question-images bucket under anki/<deck id>/.
-- ─────────────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS anki_decks (
  id          UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  name        TEXT        NOT NULL,
  description TEXT        NOT NULL DEFAULT '',
  step        TEXT        NOT NULL DEFAULT 'step2' CHECK (step IN ('step1', 'step2', 'both')),
  icon        TEXT        NOT NULL DEFAULT '🃏',
  color       TEXT        NOT NULL DEFAULT '#7c5cff',
  published   BOOLEAN     NOT NULL DEFAULT TRUE,
  sort_order  INTEGER     NOT NULL DEFAULT 0,
  card_count  INTEGER     NOT NULL DEFAULT 0,
  subdecks    JSONB       NOT NULL DEFAULT '[]'::jsonb,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS anki_cards (
  id           UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  deck_id      UUID        NOT NULL REFERENCES anki_decks(id) ON DELETE CASCADE,
  note_id      BIGINT      NOT NULL,
  ord          INTEGER     NOT NULL DEFAULT 0,
  subdeck      TEXT,
  front_html   TEXT        NOT NULL,
  back_html    TEXT        NOT NULL DEFAULT '',
  tags         TEXT[]      NOT NULL DEFAULT '{}',
  position     INTEGER     NOT NULL DEFAULT 0,
  import_batch TEXT,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
-- Re-importing a deck upserts on (deck, note, card ordinal), so students keep
-- their progress on every card that is still in the deck.
CREATE UNIQUE INDEX IF NOT EXISTS idx_anki_cards_deck_note_ord ON anki_cards(deck_id, note_id, ord);
CREATE INDEX IF NOT EXISTS idx_anki_cards_deck_position ON anki_cards(deck_id, position);

CREATE TABLE IF NOT EXISTS anki_card_states (
  user_id       UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  card_id       UUID        NOT NULL REFERENCES anki_cards(id) ON DELETE CASCADE,
  deck_id       UUID        NOT NULL REFERENCES anki_decks(id) ON DELETE CASCADE,
  rating        TEXT        NOT NULL CHECK (rating IN ('knowledge_gap', 'careless_miss', 'lucky_guess', 'somewhat_know', 'fully_understood', 'long_term_memory')),
  interval_days REAL        NOT NULL DEFAULT 0,
  ease          REAL        NOT NULL DEFAULT 2.5,
  reps          INTEGER     NOT NULL DEFAULT 0,
  lapses        INTEGER     NOT NULL DEFAULT 0,
  due_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, card_id)
);
CREATE INDEX IF NOT EXISTS idx_anki_card_states_user_deck ON anki_card_states(user_id, deck_id, due_at);

ALTER TABLE anki_decks       ENABLE ROW LEVEL SECURITY;
ALTER TABLE anki_cards       ENABLE ROW LEVEL SECURITY;
ALTER TABLE anki_card_states ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "server_full_access_anki_decks" ON anki_decks;
CREATE POLICY "server_full_access_anki_decks" ON anki_decks FOR ALL USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "server_full_access_anki_cards" ON anki_cards;
CREATE POLICY "server_full_access_anki_cards" ON anki_cards FOR ALL USING (true) WITH CHECK (true);
DROP POLICY IF EXISTS "server_full_access_anki_card_states" ON anki_card_states;
CREATE POLICY "server_full_access_anki_card_states" ON anki_card_states FOR ALL USING (true) WITH CHECK (true);

-- Make PostgREST pick up the change straight away.
NOTIFY pgrst, 'reload schema';
