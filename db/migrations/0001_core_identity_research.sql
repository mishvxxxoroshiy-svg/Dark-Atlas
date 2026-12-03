-- DARK ATLAS PostgreSQL foundation
-- PostgreSQL 15+. Apply through the migration runner, never by editing a live DB manually.
-- This migration defines the durable domain boundary. Runtime adoption is a separate,
-- verified step; the JSON prototype remains active until repository services are migrated.

BEGIN;

CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE EXTENSION IF NOT EXISTS citext;

CREATE TABLE accounts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  username citext UNIQUE,
  display_name text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'active'
    CHECK (status IN ('active','suspended','pending_deletion','deleted')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  deleted_at timestamptz,
  CHECK (username IS NULL OR length(username) BETWEEN 3 AND 32)
);

CREATE TABLE account_roles (
  account_id uuid NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  role text NOT NULL CHECK (role IN ('member','researcher','editor','moderator','admin')),
  granted_by uuid REFERENCES accounts(id) ON DELETE SET NULL,
  granted_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (account_id, role)
);
CREATE INDEX account_roles_role_idx ON account_roles(role);

CREATE FUNCTION assign_default_member_role() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  INSERT INTO account_roles (account_id, role) VALUES (NEW.id, 'member');
  RETURN NEW;
END;
$$;

CREATE TRIGGER accounts_default_member_role
  AFTER INSERT ON accounts
  FOR EACH ROW EXECUTE FUNCTION assign_default_member_role();

CREATE TABLE auth_identities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id uuid NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  provider text NOT NULL CHECK (provider IN ('password','telegram','google','yandex','apple')),
  provider_subject text NOT NULL,
  email text,
  email_verified boolean NOT NULL DEFAULT false,
  profile_json jsonb NOT NULL DEFAULT '{}'::jsonb,
  linked_at timestamptz NOT NULL DEFAULT now(),
  last_used_at timestamptz,
  UNIQUE (provider, provider_subject),
  UNIQUE (account_id, provider)
);
CREATE INDEX auth_identities_account_idx ON auth_identities(account_id);

CREATE TABLE password_credentials (
  account_id uuid PRIMARY KEY REFERENCES accounts(id) ON DELETE CASCADE,
  password_hash text NOT NULL,
  password_changed_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE auth_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id uuid NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  token_hash bytea NOT NULL UNIQUE CHECK (octet_length(token_hash) = 32),
  csrf_hash bytea CHECK (csrf_hash IS NULL OR octet_length(csrf_hash) = 32),
  user_agent text,
  ip_prefix inet,
  created_at timestamptz NOT NULL DEFAULT now(),
  last_seen_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL,
  revoked_at timestamptz,
  rotated_from uuid REFERENCES auth_sessions(id) ON DELETE SET NULL,
  CHECK (expires_at > created_at)
);
CREATE INDEX auth_sessions_account_active_idx ON auth_sessions(account_id, expires_at)
  WHERE revoked_at IS NULL;

CREATE TABLE auth_transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  provider text NOT NULL CHECK (provider IN ('telegram','google','yandex','apple')),
  state_hash bytea NOT NULL UNIQUE CHECK (octet_length(state_hash) = 32),
  nonce_hash bytea CHECK (nonce_hash IS NULL OR octet_length(nonce_hash) = 32),
  pkce_verifier_ciphertext bytea,
  intent text NOT NULL DEFAULT 'sign_in' CHECK (intent IN ('sign_in','link_identity')),
  account_id uuid REFERENCES accounts(id) ON DELETE CASCADE,
  redirect_path text NOT NULL DEFAULT '/',
  created_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL,
  consumed_at timestamptz,
  CHECK (expires_at > created_at),
  CHECK ((intent = 'sign_in' AND account_id IS NULL) OR intent = 'link_identity')
);
CREATE INDEX auth_transactions_expiry_idx ON auth_transactions(expires_at);

CREATE TABLE registration_verifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  provider text NOT NULL CHECK (provider IN ('turnstile','internal')),
  action text NOT NULL CHECK (action IN ('register','login_recovery','link_identity')),
  token_digest bytea NOT NULL UNIQUE CHECK (octet_length(token_digest) = 32),
  hostname text,
  issued_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL,
  consumed_at timestamptz,
  risk_metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  CHECK (expires_at > issued_at)
);
CREATE INDEX registration_verifications_expiry_idx ON registration_verifications(expires_at);

CREATE TABLE audit_events (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  actor_account_id uuid REFERENCES accounts(id) ON DELETE SET NULL,
  action text NOT NULL,
  target_type text,
  target_id text,
  occurred_at timestamptz NOT NULL DEFAULT now(),
  request_id text,
  ip_prefix inet,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb
);
CREATE INDEX audit_events_actor_time_idx ON audit_events(actor_account_id, occurred_at DESC);
CREATE INDEX audit_events_target_idx ON audit_events(target_type, target_id, occurred_at DESC);

-- Editorial and research domain. Claims are atomic statements; sources are not proof by
-- themselves. Claim/source relationships record the actual stance and review state.
CREATE TABLE investigations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title jsonb NOT NULL,
  summary jsonb NOT NULL DEFAULT '{}'::jsonb,
  status text NOT NULL DEFAULT 'draft'
    CHECK (status IN ('draft','review','published','archived','rejected')),
  visibility text NOT NULL DEFAULT 'public'
    CHECK (visibility IN ('private','unlisted','public')),
  created_by uuid REFERENCES accounts(id) ON DELETE SET NULL,
  reviewed_by uuid REFERENCES accounts(id) ON DELETE SET NULL,
  published_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX investigations_status_idx ON investigations(status, updated_at DESC);

CREATE TABLE research_claims (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  investigation_id uuid NOT NULL REFERENCES investigations(id) ON DELETE CASCADE,
  statement jsonb NOT NULL,
  claim_kind text NOT NULL DEFAULT 'factual'
    CHECK (claim_kind IN ('factual','interpretation','hypothesis','quote','allegation')),
  review_status text NOT NULL DEFAULT 'unverified'
    CHECK (review_status IN ('unverified','under_review','supported','disputed','rejected')),
  confidence text NOT NULL DEFAULT 'unverified'
    CHECK (confidence IN ('confirmed','documented','disputed','unverified')),
  created_by uuid REFERENCES accounts(id) ON DELETE SET NULL,
  reviewed_by uuid REFERENCES accounts(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX research_claims_investigation_idx ON research_claims(investigation_id, created_at);

CREATE TABLE source_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  canonical_url text NOT NULL,
  title text,
  publisher text,
  source_type text NOT NULL DEFAULT 'web'
    CHECK (source_type IN ('web','document','book','archive','dataset','interview','media','other')),
  language_code text,
  license text,
  attribution text,
  reliability_note text,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (canonical_url)
);

CREATE TABLE source_snapshots (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  source_id uuid NOT NULL REFERENCES source_records(id) ON DELETE CASCADE,
  retrieved_at timestamptz NOT NULL DEFAULT now(),
  content_hash text,
  archived_url text,
  excerpt text,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  retrieval_status text NOT NULL DEFAULT 'ok'
    CHECK (retrieval_status IN ('ok','blocked','not_found','error','removed')),
  UNIQUE (source_id, content_hash)
);
CREATE INDEX source_snapshots_source_time_idx ON source_snapshots(source_id, retrieved_at DESC);

CREATE TABLE claim_source_assessments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  claim_id uuid NOT NULL REFERENCES research_claims(id) ON DELETE CASCADE,
  source_id uuid NOT NULL REFERENCES source_records(id) ON DELETE RESTRICT,
  snapshot_id uuid REFERENCES source_snapshots(id) ON DELETE SET NULL,
  stance text NOT NULL CHECK (stance IN ('supports','refutes','contextualizes','mentions')),
  assessment text NOT NULL DEFAULT 'unreviewed'
    CHECK (assessment IN ('unreviewed','machine_suggested','human_reviewed','rejected')),
  rationale text NOT NULL DEFAULT '',
  assessed_by uuid REFERENCES accounts(id) ON DELETE SET NULL,
  assessed_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (claim_id, source_id, stance)
);
CREATE INDEX claim_source_claim_idx ON claim_source_assessments(claim_id);
CREATE INDEX claim_source_source_idx ON claim_source_assessments(source_id);

CREATE TABLE evidence_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  investigation_id uuid NOT NULL REFERENCES investigations(id) ON DELETE CASCADE,
  source_id uuid REFERENCES source_records(id) ON DELETE SET NULL,
  snapshot_id uuid REFERENCES source_snapshots(id) ON DELETE SET NULL,
  evidence_type text NOT NULL
    CHECK (evidence_type IN ('document','photograph','recording','object','testimony','dataset','other')),
  description jsonb NOT NULL,
  provenance jsonb NOT NULL DEFAULT '{}'::jsonb,
  authenticity_status text NOT NULL DEFAULT 'unverified'
    CHECK (authenticity_status IN ('unverified','verified','disputed','rejected')),
  created_by uuid REFERENCES accounts(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX evidence_items_investigation_idx ON evidence_items(investigation_id);

CREATE TABLE hypotheses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  investigation_id uuid NOT NULL REFERENCES investigations(id) ON DELETE CASCADE,
  title jsonb NOT NULL,
  explanation jsonb NOT NULL DEFAULT '{}'::jsonb,
  status text NOT NULL DEFAULT 'proposed'
    CHECK (status IN ('proposed','under_review','plausible','disputed','rejected','superseded')),
  origin text NOT NULL DEFAULT 'editorial'
    CHECK (origin IN ('editorial','community','ai_draft')),
  created_by uuid REFERENCES accounts(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX hypotheses_investigation_idx ON hypotheses(investigation_id, created_at);

CREATE TABLE hypothesis_revisions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  hypothesis_id uuid NOT NULL REFERENCES hypotheses(id) ON DELETE CASCADE,
  revision integer NOT NULL,
  title jsonb NOT NULL,
  explanation jsonb NOT NULL,
  change_note text,
  changed_by uuid REFERENCES accounts(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (hypothesis_id, revision)
);

CREATE TABLE hypothesis_claims (
  hypothesis_id uuid NOT NULL REFERENCES hypotheses(id) ON DELETE CASCADE,
  claim_id uuid NOT NULL REFERENCES research_claims(id) ON DELETE CASCADE,
  relationship text NOT NULL CHECK (relationship IN ('uses','explains','challenges')),
  PRIMARY KEY (hypothesis_id, claim_id, relationship)
);

CREATE TABLE contradictions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  investigation_id uuid NOT NULL REFERENCES investigations(id) ON DELETE CASCADE,
  left_claim_id uuid NOT NULL REFERENCES research_claims(id) ON DELETE CASCADE,
  right_claim_id uuid NOT NULL REFERENCES research_claims(id) ON DELETE CASCADE,
  description jsonb NOT NULL DEFAULT '{}'::jsonb,
  status text NOT NULL DEFAULT 'open' CHECK (status IN ('open','explained','dismissed')),
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (left_claim_id <> right_claim_id),
  UNIQUE (investigation_id, left_claim_id, right_claim_id)
);

-- Knowledge graph: entities and explicit, provenance-bearing edges.
CREATE TABLE graph_entities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_type text NOT NULL
    CHECK (entity_type IN ('person','organization','place','event','document','investigation','location','object')),
  names jsonb NOT NULL,
  description jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE graph_relationships (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  from_entity_id uuid NOT NULL REFERENCES graph_entities(id) ON DELETE CASCADE,
  to_entity_id uuid NOT NULL REFERENCES graph_entities(id) ON DELETE CASCADE,
  relation_type text NOT NULL,
  description jsonb NOT NULL DEFAULT '{}'::jsonb,
  confidence text NOT NULL DEFAULT 'unverified'
    CHECK (confidence IN ('confirmed','documented','disputed','unverified')),
  source_assessment_id uuid REFERENCES claim_source_assessments(id) ON DELETE SET NULL,
  created_by uuid REFERENCES accounts(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (from_entity_id <> to_entity_id)
);
CREATE INDEX graph_relationships_from_idx ON graph_relationships(from_entity_id);
CREATE INDEX graph_relationships_to_idx ON graph_relationships(to_entity_id);

CREATE TABLE investigation_entities (
  investigation_id uuid NOT NULL REFERENCES investigations(id) ON DELETE CASCADE,
  entity_id uuid NOT NULL REFERENCES graph_entities(id) ON DELETE CASCADE,
  PRIMARY KEY (investigation_id, entity_id)
);

-- Community branches are not editorial truth. Each branch and post retains attribution.
CREATE TABLE community_branches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  investigation_id uuid REFERENCES investigations(id) ON DELETE SET NULL,
  parent_branch_id uuid REFERENCES community_branches(id) ON DELETE SET NULL,
  created_by uuid NOT NULL REFERENCES accounts(id) ON DELETE RESTRICT,
  title text NOT NULL,
  opening_hypothesis text NOT NULL,
  visibility text NOT NULL DEFAULT 'public'
    CHECK (visibility IN ('private','unlisted','public')),
  status text NOT NULL DEFAULT 'open'
    CHECK (status IN ('open','locked','archived','removed')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX community_branches_parent_idx ON community_branches(parent_branch_id);
CREATE INDEX community_branches_creator_idx ON community_branches(created_by, created_at DESC);

CREATE TABLE community_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  branch_id uuid NOT NULL REFERENCES community_branches(id) ON DELETE CASCADE,
  parent_post_id uuid REFERENCES community_posts(id) ON DELETE SET NULL,
  created_by uuid NOT NULL REFERENCES accounts(id) ON DELETE RESTRICT,
  body text NOT NULL CHECK (length(body) BETWEEN 1 AND 12000),
  status text NOT NULL DEFAULT 'visible'
    CHECK (status IN ('visible','hidden','removed','under_review')),
  created_at timestamptz NOT NULL DEFAULT now(),
  edited_at timestamptz
);
CREATE INDEX community_posts_branch_time_idx ON community_posts(branch_id, created_at);

CREATE TABLE community_reactions (
  post_id uuid NOT NULL REFERENCES community_posts(id) ON DELETE CASCADE,
  account_id uuid NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  reaction text NOT NULL CHECK (reaction IN ('up','down','insightful')),
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (post_id, account_id)
);

CREATE TABLE moderation_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reporter_id uuid NOT NULL REFERENCES accounts(id) ON DELETE RESTRICT,
  target_type text NOT NULL CHECK (target_type IN ('branch','post','account','investigation')),
  target_id uuid NOT NULL,
  reason text NOT NULL,
  status text NOT NULL DEFAULT 'open'
    CHECK (status IN ('open','reviewing','actioned','dismissed')),
  assigned_to uuid REFERENCES accounts(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  resolved_at timestamptz
);
CREATE INDEX moderation_reports_status_idx ON moderation_reports(status, created_at);

-- VANTA: global persona/configuration is separate from per-account private memory.
CREATE TABLE vanta_persona_versions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  version text NOT NULL UNIQUE,
  persona_config jsonb NOT NULL,
  change_note text NOT NULL,
  published_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  created_by uuid REFERENCES accounts(id) ON DELETE SET NULL
);

CREATE TABLE vanta_conversations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id uuid NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  channel text NOT NULL CHECK (channel IN ('web','telegram')),
  external_conversation_ref text,
  title text,
  created_at timestamptz NOT NULL DEFAULT now(),
  last_message_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (channel, external_conversation_ref)
);
CREATE INDEX vanta_conversations_account_idx ON vanta_conversations(account_id, last_message_at DESC);

CREATE TABLE vanta_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id uuid NOT NULL REFERENCES vanta_conversations(id) ON DELETE CASCADE,
  account_id uuid NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  speaker text NOT NULL CHECK (speaker IN ('user','vanta','system')),
  body_ciphertext bytea NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb
);
CREATE INDEX vanta_messages_conversation_idx ON vanta_messages(conversation_id, created_at);

CREATE TABLE vanta_private_memories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id uuid NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  memory_kind text NOT NULL
    CHECK (memory_kind IN ('preference','fact','promise','conflict','interest','relationship_context','other')),
  memory_ciphertext bytea NOT NULL,
  source_message_ids uuid[] NOT NULL DEFAULT '{}',
  confidence text NOT NULL DEFAULT 'inferred'
    CHECK (confidence IN ('user_stated','confirmed','inferred')),
  status text NOT NULL DEFAULT 'active'
    CHECK (status IN ('active','superseded','forgotten')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz
);
CREATE INDEX vanta_private_memories_account_idx ON vanta_private_memories(account_id, status, updated_at DESC);

CREATE TABLE vanta_learning_consents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id uuid NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  scope text NOT NULL CHECK (scope IN ('aggregate_feedback','persona_research')),
  granted_at timestamptz NOT NULL DEFAULT now(),
  revoked_at timestamptz,
  policy_version text NOT NULL,
  UNIQUE (account_id, scope, granted_at)
);

CREATE TABLE shared_knowledge_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  item_type text NOT NULL CHECK (item_type IN ('editorial_pattern','public_fact','persona_feedback','research_note')),
  content jsonb NOT NULL,
  provenance jsonb NOT NULL DEFAULT '{}'::jsonb,
  review_status text NOT NULL DEFAULT 'pending'
    CHECK (review_status IN ('pending','approved','rejected')),
  created_by uuid REFERENCES accounts(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  reviewed_by uuid REFERENCES accounts(id) ON DELETE SET NULL,
  reviewed_at timestamptz
);
CREATE INDEX shared_knowledge_review_idx ON shared_knowledge_items(review_status, created_at);

-- updated_at helper for mutable domain rows.
CREATE FUNCTION set_updated_at() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER accounts_updated_at BEFORE UPDATE ON accounts
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER investigations_updated_at BEFORE UPDATE ON investigations
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER research_claims_updated_at BEFORE UPDATE ON research_claims
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER hypotheses_updated_at BEFORE UPDATE ON hypotheses
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER graph_entities_updated_at BEFORE UPDATE ON graph_entities
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER community_branches_updated_at BEFORE UPDATE ON community_branches
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER vanta_private_memories_updated_at BEFORE UPDATE ON vanta_private_memories
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- Row-level privacy boundary. Application transactions must set:
-- SET LOCAL app.account_id = '<authenticated-account-uuid>';
ALTER TABLE auth_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE vanta_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE vanta_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE vanta_private_memories ENABLE ROW LEVEL SECURITY;
ALTER TABLE vanta_learning_consents ENABLE ROW LEVEL SECURITY;

CREATE POLICY sessions_owner_only ON auth_sessions
  USING (account_id = nullif(current_setting('app.account_id', true), '')::uuid)
  WITH CHECK (account_id = nullif(current_setting('app.account_id', true), '')::uuid);

CREATE POLICY vanta_conversations_owner_only ON vanta_conversations
  USING (account_id = nullif(current_setting('app.account_id', true), '')::uuid)
  WITH CHECK (account_id = nullif(current_setting('app.account_id', true), '')::uuid);

CREATE POLICY vanta_messages_owner_only ON vanta_messages
  USING (account_id = nullif(current_setting('app.account_id', true), '')::uuid)
  WITH CHECK (
    account_id = nullif(current_setting('app.account_id', true), '')::uuid
    AND EXISTS (
      SELECT 1 FROM vanta_conversations c
      WHERE c.id = conversation_id
        AND c.account_id = nullif(current_setting('app.account_id', true), '')::uuid
    )
  );

CREATE POLICY vanta_memories_owner_only ON vanta_private_memories
  USING (account_id = nullif(current_setting('app.account_id', true), '')::uuid)
  WITH CHECK (account_id = nullif(current_setting('app.account_id', true), '')::uuid);

CREATE POLICY vanta_consents_owner_only ON vanta_learning_consents
  USING (account_id = nullif(current_setting('app.account_id', true), '')::uuid)
  WITH CHECK (account_id = nullif(current_setting('app.account_id', true), '')::uuid);

COMMIT;
