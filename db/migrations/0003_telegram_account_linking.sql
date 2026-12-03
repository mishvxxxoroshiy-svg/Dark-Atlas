-- Telegram bot ↔ web account linking.
-- The raw one-time token is shown only in the deep link; only its digest is stored.
BEGIN;

CREATE TABLE telegram_link_challenges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id uuid NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  token_hash bytea NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL,
  consumed_at timestamptz,
  linked_telegram_subject text,
  CHECK (expires_at > created_at),
  CHECK (
    (consumed_at IS NULL AND linked_telegram_subject IS NULL)
    OR (consumed_at IS NOT NULL AND linked_telegram_subject IS NOT NULL)
  )
);
CREATE INDEX telegram_link_challenges_account_idx
  ON telegram_link_challenges(account_id, created_at DESC);
CREATE INDEX telegram_link_challenges_pending_idx
  ON telegram_link_challenges(expires_at)
  WHERE consumed_at IS NULL;

ALTER TABLE telegram_link_challenges ENABLE ROW LEVEL SECURITY;
CREATE POLICY telegram_link_challenges_owner_only ON telegram_link_challenges
  USING (account_id = nullif(current_setting('app.account_id', true), '')::uuid)
  WITH CHECK (account_id = nullif(current_setting('app.account_id', true), '')::uuid);

COMMIT;
