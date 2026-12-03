-- VANTA shared character evolution is global; contribution candidates remain private.
-- Raw conversation text must never be copied into these shared tables.

BEGIN;

CREATE TABLE vanta_character_state (
  singleton boolean PRIMARY KEY DEFAULT true CHECK (singleton),
  version bigint NOT NULL DEFAULT 1 CHECK (version > 0),
  state jsonb NOT NULL DEFAULT '{}'::jsonb,
  updated_at timestamptz NOT NULL DEFAULT now()
);
INSERT INTO vanta_character_state (singleton, version, state)
VALUES (true, 1, '{}'::jsonb)
ON CONFLICT (singleton) DO NOTHING;

CREATE TABLE vanta_character_development_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  from_version bigint NOT NULL CHECK (from_version > 0),
  to_version bigint NOT NULL CHECK (to_version > from_version),
  decision text NOT NULL CHECK (decision IN (
    'adopt_interest','dormant_interest','defer','reject','reflect','update_state','correction'
  )),
  summary text NOT NULL CHECK (length(summary) BETWEEN 1 AND 1000),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (to_version)
);
CREATE INDEX vanta_character_events_time_idx
  ON vanta_character_development_events(created_at DESC);

CREATE FUNCTION prevent_vanta_development_event_mutation()
RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  RAISE EXCEPTION 'VANTA development history is append-only';
END;
$$;

CREATE TRIGGER vanta_development_events_immutable
  BEFORE UPDATE OR DELETE ON vanta_character_development_events
  FOR EACH ROW EXECUTE FUNCTION prevent_vanta_development_event_mutation();

-- Only minimized, independently reviewed knowledge belongs here. There is
-- intentionally no account/user/contributor foreign key or raw transcript field.
CREATE TABLE vanta_shared_knowledge_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  item_type text NOT NULL CHECK (item_type IN ('concept','public_fact','language_pattern','generalized_experience')),
  content jsonb NOT NULL,
  public_provenance jsonb NOT NULL DEFAULT '[]'::jsonb,
  confidence text NOT NULL DEFAULT 'unverified'
    CHECK (confidence IN ('unverified','low','medium','high','verified')),
  review_status text NOT NULL DEFAULT 'pending'
    CHECK (review_status IN ('pending','approved','rejected','superseded')),
  policy_version text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  reviewed_at timestamptz
);
CREATE INDEX vanta_shared_knowledge_review_idx
  ON vanta_shared_knowledge_items(review_status, created_at DESC);

-- Temporary, encrypted candidates are owner-scoped and expire. candidate_ciphertext
-- must be encrypted by the application before insert; this table is not a transcript archive.
CREATE TABLE vanta_contribution_candidates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id uuid NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  candidate_ciphertext bytea NOT NULL,
  candidate_digest bytea NOT NULL CHECK (octet_length(candidate_digest) = 32),
  destination text NOT NULL CHECK (destination IN ('shared_knowledge','character_experience')),
  status text NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending','accepted','rejected','expired')),
  policy_version text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL,
  processed_at timestamptz,
  CHECK (expires_at > created_at)
);
CREATE INDEX vanta_contribution_candidates_owner_idx
  ON vanta_contribution_candidates(account_id, status, created_at DESC);
CREATE INDEX vanta_contribution_candidates_expiry_idx
  ON vanta_contribution_candidates(expires_at)
  WHERE status = 'pending';

-- Minimal, separately protected audit link. Never join this into model retrieval
-- or public knowledge APIs. Deleting an account removes the linkage, not accepted
-- VANTA-owned development events or shared knowledge items.
CREATE TABLE vanta_contribution_audit_links (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  candidate_id uuid REFERENCES vanta_contribution_candidates(id) ON DELETE SET NULL,
  account_id uuid REFERENCES accounts(id) ON DELETE CASCADE,
  accepted_knowledge_id uuid REFERENCES vanta_shared_knowledge_items(id) ON DELETE SET NULL,
  accepted_development_event_id uuid REFERENCES vanta_character_development_events(id) ON DELETE SET NULL,
  policy_version text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (accepted_knowledge_id IS NOT NULL OR accepted_development_event_id IS NOT NULL)
);

ALTER TABLE vanta_contribution_candidates ENABLE ROW LEVEL SECURITY;
ALTER TABLE vanta_contribution_audit_links ENABLE ROW LEVEL SECURITY;

CREATE POLICY vanta_contribution_candidates_owner_only
  ON vanta_contribution_candidates
  USING (account_id = nullif(current_setting('app.account_id', true), '')::uuid)
  WITH CHECK (account_id = nullif(current_setting('app.account_id', true), '')::uuid);

CREATE POLICY vanta_contribution_audit_links_owner_only
  ON vanta_contribution_audit_links
  USING (account_id = nullif(current_setting('app.account_id', true), '')::uuid)
  WITH CHECK (account_id = nullif(current_setting('app.account_id', true), '')::uuid);

COMMIT;
