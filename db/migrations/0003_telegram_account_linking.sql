-- Telegram bot ↔ web account linking.
-- The raw one-time token is shown only in the deep link; only its digest is stored.
BEGIN;

CREATE TABLE telegram_link_challenges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id uuid NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  token_hash bytea NOT NULL UNIQUE CHECK (octet_length(token_hash) = 32),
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


-- Bot webhooks cannot impersonate a website account's RLS context. This narrow,
-- SECURITY DEFINER function consumes a one-time challenge atomically and binds the
-- Telegram subject. Grant EXECUTE only to the dedicated bot service database role.
CREATE FUNCTION consume_telegram_link_challenge(
  p_token_hash bytea,
  p_telegram_subject text
) RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_challenge_id uuid;
  v_account_id uuid;
  v_existing_account_id uuid;
  v_existing_subject text;
BEGIN
  IF p_telegram_subject IS NULL OR length(p_telegram_subject) < 1 OR length(p_telegram_subject) > 64 THEN
    RAISE EXCEPTION 'invalid_telegram_subject';
  END IF;

  SELECT id, account_id
    INTO v_challenge_id, v_account_id
  FROM telegram_link_challenges
  WHERE token_hash = p_token_hash
    AND consumed_at IS NULL
    AND expires_at > now()
  FOR UPDATE;

  IF v_challenge_id IS NULL THEN
    RETURN NULL;
  END IF;

  SELECT account_id INTO v_existing_account_id
  FROM auth_identities
  WHERE provider = 'telegram'
    AND provider_subject = p_telegram_subject;

  IF v_existing_account_id IS NOT NULL AND v_existing_account_id <> v_account_id THEN
    RAISE EXCEPTION 'telegram_identity_already_linked';
  END IF;

  SELECT provider_subject INTO v_existing_subject
  FROM auth_identities
  WHERE account_id = v_account_id
    AND provider = 'telegram';

  IF v_existing_subject IS NOT NULL AND v_existing_subject <> p_telegram_subject THEN
    RAISE EXCEPTION 'account_already_has_telegram_identity';
  END IF;

  INSERT INTO auth_identities (account_id, provider, provider_subject)
  VALUES (v_account_id, 'telegram', p_telegram_subject)
  ON CONFLICT (provider, provider_subject) DO NOTHING;

  UPDATE telegram_link_challenges
  SET consumed_at = now(), linked_telegram_subject = p_telegram_subject
  WHERE id = v_challenge_id;

  RETURN v_account_id;
END;
$$;

REVOKE ALL ON FUNCTION consume_telegram_link_challenge(bytea, text) FROM PUBLIC;

COMMIT;
