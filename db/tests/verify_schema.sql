-- Schema smoke test. Runs inside a transaction and leaves no records behind.
BEGIN;

DO $$
DECLARE
  account_id uuid;
  investigation_id uuid;
  claim_id uuid;
  source_id uuid;
  evidence_id uuid;
  assessment_id uuid;
  history_count integer;
  revision_count integer;
  protected_count integer;
BEGIN
  INSERT INTO accounts (display_name)
  VALUES ('DARK ATLAS CI fixture')
  RETURNING id INTO account_id;

  INSERT INTO investigations (slug, title, summary, created_by)
  VALUES ('ci-schema-smoke', '{"ru":"CI test","en":"CI test"}', '{}', account_id)
  RETURNING id INTO investigation_id;

  INSERT INTO research_claims (investigation_id, statement, created_by)
  VALUES (investigation_id, '{"ru":"Test claim","en":"Test claim"}', account_id)
  RETURNING id INTO claim_id;

  INSERT INTO source_records (canonical_url, title)
  VALUES ('https://example.invalid/ci-schema-smoke', 'CI source')
  RETURNING id INTO source_id;

  INSERT INTO evidence_items (
    investigation_id, source_id, evidence_type, description, created_by
  )
  VALUES (
    investigation_id, source_id, 'document', '{"ru":"Test evidence"}', account_id
  )
  RETURNING id INTO evidence_id;

  INSERT INTO claim_evidence_links (claim_id, evidence_id, relationship, created_by)
  VALUES (claim_id, evidence_id, 'supports', account_id);

  INSERT INTO claim_source_assessments (
    claim_id, source_id, stance, assessment, rationale, assessed_by
  )
  VALUES (claim_id, source_id, 'supports', 'machine_suggested', 'Initial review', account_id)
  RETURNING id INTO assessment_id;

  UPDATE claim_source_assessments
  SET assessment = 'human_reviewed', rationale = 'Human review complete',
      assessed_at = now(), assessed_by = account_id
  WHERE id = assessment_id;

  SELECT count(*) INTO history_count
  FROM claim_source_assessment_history
  WHERE assessment_id = assessment_id;

  IF history_count <> 1 THEN
    RAISE EXCEPTION 'Expected one immutable assessment history row, got %', history_count;
  END IF;

  UPDATE investigations
  SET status = 'review'
  WHERE id = investigation_id;

  SELECT count(*) INTO revision_count
  FROM investigation_revisions
  WHERE investigation_id = investigation_id;

  IF revision_count <> 1 THEN
    RAISE EXCEPTION 'Expected one investigation revision snapshot, got %', revision_count;
  END IF;

  SELECT count(*) INTO protected_count
  FROM pg_class c
  JOIN pg_namespace n ON n.oid = c.relnamespace
  WHERE n.nspname = current_schema()
    AND c.relname IN (
      'auth_sessions', 'vanta_conversations', 'vanta_messages',
      'vanta_private_memories', 'vanta_learning_consents',
      'community_branches', 'community_posts'
    )
    AND c.relrowsecurity;

  IF protected_count <> 7 THEN
    RAISE EXCEPTION 'Expected seven RLS-protected tables, got %', protected_count;
  END IF;
END;
$$;

ROLLBACK;
