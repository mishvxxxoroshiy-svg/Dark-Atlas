-- DARK ATLAS follow-up migration: immutable review history and community privacy.
BEGIN;

CREATE TABLE claim_evidence_links (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  claim_id uuid NOT NULL REFERENCES research_claims(id) ON DELETE CASCADE,
  evidence_id uuid NOT NULL REFERENCES evidence_items(id) ON DELETE CASCADE,
  relationship text NOT NULL CHECK (relationship IN ('supports','refutes','contextualizes','mentions')),
  rationale text NOT NULL DEFAULT '',
  created_by uuid REFERENCES accounts(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (claim_id, evidence_id, relationship)
);
CREATE INDEX claim_evidence_claim_idx ON claim_evidence_links(claim_id);
CREATE INDEX claim_evidence_evidence_idx ON claim_evidence_links(evidence_id);

-- Preserve each prior assessment state. The current row is the latest state; this table
-- is the append-only audit trail used to reconstruct how editorial verification evolved.
CREATE TABLE claim_source_assessment_history (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  assessment_id uuid NOT NULL,
  claim_id uuid NOT NULL,
  source_id uuid NOT NULL,
  snapshot_id uuid,
  prior_stance text NOT NULL,
  prior_assessment text NOT NULL,
  prior_rationale text NOT NULL,
  prior_assessed_by uuid,
  prior_assessed_at timestamptz NOT NULL,
  changed_at timestamptz NOT NULL DEFAULT now(),
  changed_by uuid REFERENCES accounts(id) ON DELETE SET NULL,
  change_reason text
);
CREATE INDEX claim_source_history_assessment_idx
  ON claim_source_assessment_history(assessment_id, changed_at DESC);
CREATE INDEX claim_source_history_claim_idx
  ON claim_source_assessment_history(claim_id, changed_at DESC);

CREATE FUNCTION record_claim_source_assessment_history() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  INSERT INTO claim_source_assessment_history (
    assessment_id, claim_id, source_id, snapshot_id,
    prior_stance, prior_assessment, prior_rationale,
    prior_assessed_by, prior_assessed_at, changed_by
  ) VALUES (
    OLD.id, OLD.claim_id, OLD.source_id, OLD.snapshot_id,
    OLD.stance, OLD.assessment, OLD.rationale,
    OLD.assessed_by, OLD.assessed_at,
    nullif(current_setting('app.account_id', true), '')::uuid
  );
  IF TG_OP = 'DELETE' THEN
    RETURN OLD;
  END IF;
  RETURN NEW;
END;
$$;

CREATE TRIGGER claim_source_assessment_history_trigger
  BEFORE UPDATE OR DELETE ON claim_source_assessments
  FOR EACH ROW EXECUTE FUNCTION record_claim_source_assessment_history();

-- Snapshot each investigation version before it is edited. This captures the full
-- editorial state, while source and evidence records retain their own immutable history.
CREATE TABLE investigation_revisions (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  investigation_id uuid NOT NULL REFERENCES investigations(id) ON DELETE CASCADE,
  prior_snapshot jsonb NOT NULL,
  changed_at timestamptz NOT NULL DEFAULT now(),
  changed_by uuid REFERENCES accounts(id) ON DELETE SET NULL
);
CREATE INDEX investigation_revisions_timeline_idx
  ON investigation_revisions(investigation_id, changed_at DESC);

CREATE FUNCTION record_investigation_revision() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  INSERT INTO investigation_revisions (
    investigation_id, prior_snapshot, changed_by
  ) VALUES (
    OLD.id,
    jsonb_build_object(
      'slug', OLD.slug,
      'title', OLD.title,
      'summary', OLD.summary,
      'status', OLD.status,
      'visibility', OLD.visibility,
      'created_by', OLD.created_by,
      'reviewed_by', OLD.reviewed_by,
      'published_at', OLD.published_at,
      'created_at', OLD.created_at,
      'updated_at', OLD.updated_at
    ),
    nullif(current_setting('app.account_id', true), '')::uuid
  );
  RETURN NEW;
END;
$$;

CREATE TRIGGER investigation_revision_trigger
  BEFORE UPDATE ON investigations
  FOR EACH ROW EXECUTE FUNCTION record_investigation_revision();

-- Community visibility and authorship are enforced again at the database boundary.
ALTER TABLE community_branches ENABLE ROW LEVEL SECURITY;
ALTER TABLE community_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY community_branches_read ON community_branches
  FOR SELECT USING (
    visibility IN ('public','unlisted')
    OR created_by = nullif(current_setting('app.account_id', true), '')::uuid
  );

CREATE POLICY community_branches_insert ON community_branches
  FOR INSERT WITH CHECK (
    created_by = nullif(current_setting('app.account_id', true), '')::uuid
  );

CREATE POLICY community_branches_update ON community_branches
  FOR UPDATE
  USING (
    created_by = nullif(current_setting('app.account_id', true), '')::uuid
    OR EXISTS (
      SELECT 1 FROM account_roles ar
      WHERE ar.account_id = nullif(current_setting('app.account_id', true), '')::uuid
        AND ar.role IN ('moderator','admin')
    )
  )
  WITH CHECK (
    created_by = nullif(current_setting('app.account_id', true), '')::uuid
    OR EXISTS (
      SELECT 1 FROM account_roles ar
      WHERE ar.account_id = nullif(current_setting('app.account_id', true), '')::uuid
        AND ar.role IN ('moderator','admin')
    )
  );

CREATE POLICY community_posts_read ON community_posts
  FOR SELECT USING (
    status = 'visible'
    AND EXISTS (
      SELECT 1 FROM community_branches b
      WHERE b.id = branch_id
        AND (
          b.visibility IN ('public','unlisted')
          OR b.created_by = nullif(current_setting('app.account_id', true), '')::uuid
        )
    )
    OR created_by = nullif(current_setting('app.account_id', true), '')::uuid
  );

CREATE POLICY community_posts_insert ON community_posts
  FOR INSERT WITH CHECK (
    created_by = nullif(current_setting('app.account_id', true), '')::uuid
    AND EXISTS (
      SELECT 1 FROM community_branches b
      WHERE b.id = branch_id
        AND b.status = 'open'
        AND (
          b.visibility IN ('public','unlisted')
          OR b.created_by = nullif(current_setting('app.account_id', true), '')::uuid
        )
    )
  );

CREATE POLICY community_posts_update ON community_posts
  FOR UPDATE
  USING (
    created_by = nullif(current_setting('app.account_id', true), '')::uuid
    OR EXISTS (
      SELECT 1 FROM account_roles ar
      WHERE ar.account_id = nullif(current_setting('app.account_id', true), '')::uuid
        AND ar.role IN ('moderator','admin')
    )
  )
  WITH CHECK (
    created_by = nullif(current_setting('app.account_id', true), '')::uuid
    OR EXISTS (
      SELECT 1 FROM account_roles ar
      WHERE ar.account_id = nullif(current_setting('app.account_id', true), '')::uuid
        AND ar.role IN ('moderator','admin')
    )
  );

COMMIT;
