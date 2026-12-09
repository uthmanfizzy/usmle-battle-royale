-- ─────────────────────────────────────────────────────────────────────────
-- Anki "My cards": flashcards students make mid-game (floating 🃏 box)
-- Self-contained: paste the whole file into the Supabase SQL editor and press
-- Run. It is safe to run more than once. Needs anki-decks-migration.sql first.
--
-- Each student gets one personal deck (anki_decks.owner_id = their user id).
-- Shared, admin-imported decks keep owner_id NULL. Personal decks are only
-- listed and served to their owner, and never shown in the admin deck list.
-- Cards and review state reuse anki_cards / anki_card_states unchanged.
-- ─────────────────────────────────────────────────────────────────────────

ALTER TABLE anki_decks ADD COLUMN IF NOT EXISTS owner_id UUID REFERENCES users(id) ON DELETE CASCADE;

-- One personal deck per student.
CREATE UNIQUE INDEX IF NOT EXISTS idx_anki_decks_owner ON anki_decks(owner_id) WHERE owner_id IS NOT NULL;

-- Make PostgREST pick up the change straight away.
NOTIFY pgrst, 'reload schema';
