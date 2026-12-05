-- DARK ATLAS private case workspaces.
-- Separate from public editorial investigations. No private case is ever public by default.
-- Apply only after 0001. Runtime adoption is blocked until PostgreSQL, RLS and object storage
-- are provisioned and verified. Sensitive content is application-encrypted before insertion.

BEGIN;

CREATE TABLE private_cases (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_account_id uuid NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  title_ciphertext bytea NOT NULL,
  case_kind text NOT NULL CHECK (case_kind IN (
    'missing_person','criminal_matter','family_history','historical_research','other'
  )),
  workflow_status text NOT NULL DEFAULT 'open'
    CHECK (workflow_status IN ('open','paused','review','closed','archived')),
  ai_processing_consent_at timestamptz,
  ai_processing_provider text,
  retention_until timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  closed_at timestamptz,
  CHECK (
    (ai_processing_consent_at IS NULL AND ai_processing_provider IS NULL)
    OR (ai_processing_consent_at IS NOT NULL AND ai_processing_provider IS NOT NULL)
  )
);
CREATE INDEX private_cases_owner_updated_idx
  ON private_cases(owner_account_id, updated_at DESC);

CREATE TABLE private_case_people (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  case_id uuid NOT NULL REFERENCES private_cases(id) ON DELETE CASCADE,
  owner_account_id uuid NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  role text NOT NULL CHECK (role IN (
    'case_owner','missing_person','relative','witness','official','reported_subject','other'
  )),
  display_label text NOT NULL DEFAULT '',
  sensitive_profile_ciphertext bytea,
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (length(display_label) <= 120)
);
CREATE INDEX private_case_people_case_idx ON private_case_people(case_id);

CREATE TABLE private_case_timeline (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  case_id uuid NOT NULL REFERENCES private_cases(id) ON DELETE CASCADE,
  owner_account_id uuid NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  occurred_at_ciphertext bytea,
  date_precision text NOT NULL DEFAULT 'unknown'
    CHECK (date_precision IN ('exact','day','month','year','approximate','unknown')),
  entry_ciphertext bytea NOT NULL,
  source_reference_ciphertext bytea,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX private_case_timeline_case_created_idx
  ON private_case_timeline(case_id, created_at DESC);

CREATE TABLE private_case_evidence (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  case_id uuid NOT NULL REFERENCES private_cases(id) ON DELETE CASCADE,
  owner_account_id uuid NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  evidence_type text NOT NULL CHECK (evidence_type IN (
    'document','photograph','audio','video','message','official_record','other'
  )),
  object_key text NOT NULL,
  content_sha256 bytea NOT NULL CHECK (octet_length(content_sha256) = 32),
  media_type text NOT NULL,
  byte_size bigint NOT NULL CHECK (byte_size BETWEEN 1 AND 52428800),
  description_ciphertext bytea,
  provenance_ciphertext bytea,
  authenticity_status text NOT NULL DEFAULT 'unverified'
    CHECK (authenticity_status IN ('unverified','verified','disputed','rejected')),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (case_id, content_sha256)
);
CREATE INDEX private_case_evidence_case_idx ON private_case_evidence(case_id);

CREATE TABLE private_case_sources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  case_id uuid NOT NULL REFERENCES private_cases(id) ON DELETE CASCADE,
  owner_account_id uuid NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  canonical_url_ciphertext bytea,
  source_title_ciphertext bytea,
  source_type text NOT NULL CHECK (source_type IN (
    'official','archive','media','book','dataset','interview','user_supplied','other'
  )),
  note_ciphertext bytea,
  retrieved_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (canonical_url_ciphertext IS NOT NULL OR source_title_ciphertext IS NOT NULL)
);
CREATE INDEX private_case_sources_case_idx ON private_case_sources(case_id);

CREATE TABLE private_case_claims (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  case_id uuid NOT NULL REFERENCES private_cases(id) ON DELETE CASCADE,
  owner_account_id uuid NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  claim_kind text NOT NULL CHECK (claim_kind IN (
    'fact','allegation','interpretation','question','hypothesis'
  )),
  statement_ciphertext bytea NOT NULL,
  review_status text NOT NULL DEFAULT 'unverified'
    CHECK (review_status IN ('unverified','under_review','supported','disputed','refuted')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX private_case_claims_case_idx ON private_case_claims(case_id);

CREATE TABLE private_case_hypotheses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  case_id uuid NOT NULL REFERENCES private_cases(id) ON DELETE CASCADE,
  owner_account_id uuid NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  title_ciphertext bytea NOT NULL,
  explanation_ciphertext bytea NOT NULL,
  status text NOT NULL DEFAULT 'proposed'
    CHECK (status IN ('proposed','testing','plausible','disputed','rejected','superseded')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX private_case_hypotheses_case_idx ON private_case_hypotheses(case_id);

CREATE TABLE private_case_ai_runs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  case_id uuid NOT NULL REFERENCES private_cases(id) ON DELETE CASCADE,
  owner_account_id uuid NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  task_type text NOT NULL CHECK (task_type IN (
    'timeline_review','source_assessment','contradiction_scan','hypothesis_review','next_steps'
  )),
  provider text NOT NULL,
  model text NOT NULL,
  status text NOT NULL CHECK (status IN ('queued','running','completed','failed','cancelled')),
  -- IDs/field selectors only: never store prompts, raw case text or personal data here.
  input_manifest jsonb NOT NULL DEFAULT '{}'::jsonb,
  result_ciphertext bytea,
  cost_units numeric(12,4) NOT NULL DEFAULT 0 CHECK (cost_units >= 0),
  created_at timestamptz NOT NULL DEFAULT now(),
  completed_at timestamptz
);
CREATE INDEX private_case_ai_runs_case_idx ON private_case_ai_runs(case_id, created_at DESC);

-- Audit metadata must contain only operational fields; never include case text, names or document contents.
CREATE TABLE private_case_access_events (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  case_id uuid NOT NULL REFERENCES private_cases(id) ON DELETE CASCADE,
  owner_account_id uuid NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  actor_account_id uuid REFERENCES accounts(id) ON DELETE SET NULL,
  action text NOT NULL,
  occurred_at timestamptz NOT NULL DEFAULT now(),
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb
);
CREATE INDEX private_case_access_events_case_idx
  ON private_case_access_events(case_id, occurred_at DESC);

CREATE TRIGGER private_cases_updated_at BEFORE UPDATE ON private_cases
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER private_case_claims_updated_at BEFORE UPDATE ON private_case_claims
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
CREATE TRIGGER private_case_hypotheses_updated_at BEFORE UPDATE ON private_case_hypotheses
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

-- Every child row carries owner_account_id so RLS can reject cross-account access
-- without trusting a client-supplied case id. Service code must still verify ownership.
ALTER TABLE private_cases ENABLE ROW LEVEL SECURITY;
ALTER TABLE private_case_people ENABLE ROW LEVEL SECURITY;
ALTER TABLE private_case_timeline ENABLE ROW LEVEL SECURITY;
ALTER TABLE private_case_evidence ENABLE ROW LEVEL SECURITY;
ALTER TABLE private_case_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE private_case_claims ENABLE ROW LEVEL SECURITY;
ALTER TABLE private_case_hypotheses ENABLE ROW LEVEL SECURITY;
ALTER TABLE private_case_ai_runs ENABLE ROW LEVEL SECURITY;
ALTER TABLE private_case_access_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY private_cases_owner_only ON private_cases
  USING (owner_account_id = nullif(current_setting('app.account_id', true), '')::uuid)
  WITH CHECK (owner_account_id = nullif(current_setting('app.account_id', true), '')::uuid);

CREATE POLICY private_case_people_owner_only ON private_case_people
  USING (
    owner_account_id = nullif(current_setting('app.account_id', true), '')::uuid
    AND EXISTS (SELECT 1 FROM private_cases c WHERE c.id = case_id AND c.owner_account_id = private_case_people.owner_account_id)
  )
  WITH CHECK (
    owner_account_id = nullif(current_setting('app.account_id', true), '')::uuid
    AND EXISTS (SELECT 1 FROM private_cases c WHERE c.id = case_id AND c.owner_account_id = private_case_people.owner_account_id)
  );

CREATE POLICY private_case_timeline_owner_only ON private_case_timeline
  USING (
    owner_account_id = nullif(current_setting('app.account_id', true), '')::uuid
    AND EXISTS (SELECT 1 FROM private_cases c WHERE c.id = case_id AND c.owner_account_id = private_case_timeline.owner_account_id)
  )
  WITH CHECK (
    owner_account_id = nullif(current_setting('app.account_id', true), '')::uuid
    AND EXISTS (SELECT 1 FROM private_cases c WHERE c.id = case_id AND c.owner_account_id = private_case_timeline.owner_account_id)
  );

CREATE POLICY private_case_evidence_owner_only ON private_case_evidence
  USING (
    owner_account_id = nullif(current_setting('app.account_id', true), '')::uuid
    AND EXISTS (SELECT 1 FROM private_cases c WHERE c.id = case_id AND c.owner_account_id = private_case_evidence.owner_account_id)
  )
  WITH CHECK (
    owner_account_id = nullif(current_setting('app.account_id', true), '')::uuid
    AND EXISTS (SELECT 1 FROM private_cases c WHERE c.id = case_id AND c.owner_account_id = private_case_evidence.owner_account_id)
  );

CREATE POLICY private_case_sources_owner_only ON private_case_sources
  USING (
    owner_account_id = nullif(current_setting('app.account_id', true), '')::uuid
    AND EXISTS (SELECT 1 FROM private_cases c WHERE c.id = case_id AND c.owner_account_id = private_case_sources.owner_account_id)
  )
  WITH CHECK (
    owner_account_id = nullif(current_setting('app.account_id', true), '')::uuid
    AND EXISTS (SELECT 1 FROM private_cases c WHERE c.id = case_id AND c.owner_account_id = private_case_sources.owner_account_id)
  );

CREATE POLICY private_case_claims_owner_only ON private_case_claims
  USING (
    owner_account_id = nullif(current_setting('app.account_id', true), '')::uuid
    AND EXISTS (SELECT 1 FROM private_cases c WHERE c.id = case_id AND c.owner_account_id = private_case_claims.owner_account_id)
  )
  WITH CHECK (
    owner_account_id = nullif(current_setting('app.account_id', true), '')::uuid
    AND EXISTS (SELECT 1 FROM private_cases c WHERE c.id = case_id AND c.owner_account_id = private_case_claims.owner_account_id)
  );

CREATE POLICY private_case_hypotheses_owner_only ON private_case_hypotheses
  USING (
    owner_account_id = nullif(current_setting('app.account_id', true), '')::uuid
    AND EXISTS (SELECT 1 FROM private_cases c WHERE c.id = case_id AND c.owner_account_id = private_case_hypotheses.owner_account_id)
  )
  WITH CHECK (
    owner_account_id = nullif(current_setting('app.account_id', true), '')::uuid
    AND EXISTS (SELECT 1 FROM private_cases c WHERE c.id = case_id AND c.owner_account_id = private_case_hypotheses.owner_account_id)
  );

CREATE POLICY private_case_ai_runs_owner_only ON private_case_ai_runs
  USING (
    owner_account_id = nullif(current_setting('app.account_id', true), '')::uuid
    AND EXISTS (SELECT 1 FROM private_cases c WHERE c.id = case_id AND c.owner_account_id = private_case_ai_runs.owner_account_id)
  )
  WITH CHECK (
    owner_account_id = nullif(current_setting('app.account_id', true), '')::uuid
    AND EXISTS (SELECT 1 FROM private_cases c WHERE c.id = case_id AND c.owner_account_id = private_case_ai_runs.owner_account_id)
  );

CREATE POLICY private_case_access_events_owner_only ON private_case_access_events
  USING (
    owner_account_id = nullif(current_setting('app.account_id', true), '')::uuid
    AND EXISTS (
      SELECT 1 FROM private_cases c
      WHERE c.id = case_id AND c.owner_account_id = private_case_access_events.owner_account_id
    )
  )
  WITH CHECK (
    owner_account_id = nullif(current_setting('app.account_id', true), '')::uuid
    AND EXISTS (
      SELECT 1 FROM private_cases c
      WHERE c.id = case_id AND c.owner_account_id = private_case_access_events.owner_account_id
    )
  );

COMMIT;
