-- Run after friends-social-migration.sql. Existing messages and privacy policies stay in place.
BEGIN;
ALTER TABLE public.direct_messages
  ADD COLUMN IF NOT EXISTS sender_reaction text
    CHECK (sender_reaction IN ('👍','❤️','😂','😮','😢','🔥','👏','💪')),
  ADD COLUMN IF NOT EXISTS recipient_reaction text
    CHECK (recipient_reaction IN ('👍','❤️','😂','😮','😢','🔥','👏','💪'));
NOTIFY pgrst, 'reload schema';
COMMIT;
