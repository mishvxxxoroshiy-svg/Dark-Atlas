-- Immutable revision trail for atomic research claims.
BEGIN;

CREATE TABLE research_claim_revisions (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  claim_id uuid NOT NULL REFERENCES research_claims(id) ON DELETE RESTRICT,
  prior_statement jsonb NOT NULL,
  prior_claim_kind text NOT NULL,
  prior_review_status text NOT NULL,
  prior_confidence text NOT NULL,
  changed_at timestamptz NOT NULL DEFAULT now(),
  changed_by uuid REFERENCES accounts(id) ON DELETE SET NULL
);
CREATE INDEX research_claim_revisions_timeline_idx
  ON research_claim_revisions(claim_id, changed_at DESC);

CREATE FUNCTION record_research_claim_revision() RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  INSERT INTO research_claim_revisions (
    claim_id, prior_statement, prior_claim_kind,
    prior_review_status, prior_confidence, changed_by
  ) VALUES (
    OLD.id, OLD.statement, OLD.claim_kind,
    OLD.review_status, OLD.confidence,
    nullif(current_setting('app.account_id', true), '')::uuid
  );
  RETURN NEW;
END;
$$;

CREATE TRIGGER research_claim_revision_trigger
  BEFORE UPDATE ON research_claims
  FOR EACH ROW EXECUTE FUNCTION record_research_claim_revision();

COMMIT;
