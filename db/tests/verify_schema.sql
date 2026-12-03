-- Schema smoke test. Runs inside a transaction and leaves no records behind.
BEGIN;

DO $$
DECLARE
  v_account_id uuid;
  v_investigation_id uuid;
  v_claim_id uuid;
  v_source_id uuid;
  v_evidence_id uuid;
  v_assessment_id uuid;
  v_history_count integer;
  v_claim_revision_count integer;
  v_revision_count integer;
  v_protected_count integer;
  v_member_role_count integer;
  v_linked_account_id uuid;
  v_rate_allowed boolean;
BEGIN
  INSERT INTO accounts (display_name)
  VALUES ('DARK ATLAS CI fixture')
  RETURNING id INTO v_account_id;

  SELECT count(*) INTO v_member_role_count
  FROM account_roles
  WHERE account_id = v_account_id AND role = 'member';

  IF v_member_role_count <> 1 THEN
    RAISE EXCEPTION 'New accounts must receive exactly one member role';
  END IF;

  INSERT INTO investigations (slug, title, summary, created_by)
  VALUES ('ci-schema-smoke', '{"ru":"CI test","en":"CI test"}', '{}', v_account_id)
  RETURNING id INTO v_investigation_id;

  INSERT INTO research_claims (investigation_id, statement, created_by)
  VALUES (v_investigation_id, '{"ru":"Test claim","en":"Test claim"}', v_account_id)
  RETURNING id INTO v_claim_id;

  UPDATE research_claims
  SET confidence = 'documented', review_status = 'under_review'
  WHERE id = v_claim_id;

  SELECT count(*) INTO v_claim_revision_count
  FROM research_claim_revisions r
  WHERE r.claim_id = v_claim_id;

  IF v_claim_revision_count <> 1 THEN
    RAISE EXCEPTION 'Expected one claim revision snapshot, got %', v_claim_revision_count;
  END IF;

  INSERT INTO source_records (canonical_url, title)
  VALUES ('https://example.invalid/ci-schema-smoke', 'CI source')
  RETURNING id INTO v_source_id;

  INSERT INTO evidence_items (
    investigation_id, source_id, evidence_type, description, created_by
  )
  VALUES (
    v_investigation_id, v_source_id, 'document', '{"ru":"Test evidence"}', v_account_id
  )
  RETURNING id INTO v_evidence_id;

  INSERT INTO claim_evidence_links (claim_id, evidence_id, relationship, created_by)
  VALUES (v_claim_id, v_evidence_id, 'supports', v_account_id);

  INSERT INTO claim_source_assessments (
    claim_id, source_id, stance, assessment, rationale, assessed_by
  )
  VALUES (v_claim_id, v_source_id, 'supports', 'machine_suggested', 'Initial review', v_account_id)
  RETURNING id INTO v_assessment_id;

  UPDATE claim_source_assessments
  SET assessment = 'human_reviewed', rationale = 'Human review complete',
      assessed_at = now(), assessed_by = v_account_id
  WHERE id = v_assessment_id;

  SELECT count(*) INTO v_history_count
  FROM claim_source_assessment_history h
  WHERE h.assessment_id = v_assessment_id;

  IF v_history_count <> 1 THEN
    RAISE EXCEPTION 'Expected one immutable assessment history row, got %', v_history_count;
  END IF;

  DELETE FROM claim_source_assessments WHERE id = v_assessment_id;
  SELECT count(*) INTO v_history_count
  FROM claim_source_assessment_history h
  WHERE h.assessment_id = v_assessment_id;

  IF v_history_count <> 2 THEN
    RAISE EXCEPTION 'Expected delete to preserve a second history row, got %', v_history_count;
  END IF;

  UPDATE investigations
  SET status = 'review'
  WHERE id = v_investigation_id;

  SELECT count(*) INTO v_revision_count
  FROM investigation_revisions r
  WHERE r.investigation_id = v_investigation_id;

  IF v_revision_count <> 1 THEN
    RAISE EXCEPTION 'Expected one investigation revision snapshot, got %', v_revision_count;
  END IF;

  INSERT INTO telegram_link_challenges (account_id, token_hash, expires_at)
  VALUES (v_account_id, digest('ci-telegram-link-token', 'sha256'), now() + interval '5 minutes');

  SELECT consume_telegram_link_challenge(
    digest('ci-telegram-link-token', 'sha256'), '987654321'
  ) INTO v_linked_account_id;

  IF v_linked_account_id IS DISTINCT FROM v_account_id THEN
    RAISE EXCEPTION 'Telegram challenge did not bind to the expected account';
  END IF;

  SELECT consume_telegram_link_challenge(
    digest('ci-telegram-link-token', 'sha256'), '987654321'
  ) INTO v_linked_account_id;

  IF v_linked_account_id IS NOT NULL THEN
    RAISE EXCEPTION 'Telegram challenge was replayable';
  END IF;

  SELECT consume_rate_limit('ai_ask', digest('ci-rate-limit-subject', 'sha256'), 60, 1)
    INTO v_rate_allowed;
  IF NOT v_rate_allowed THEN
    RAISE EXCEPTION 'First rate-limit request should be allowed';
  END IF;

  SELECT consume_rate_limit('ai_ask', digest('ci-rate-limit-subject', 'sha256'), 60, 1)
    INTO v_rate_allowed;
  IF v_rate_allowed THEN
    RAISE EXCEPTION 'Second rate-limit request should be blocked';
  END IF;

  SELECT count(*) INTO v_protected_count
  FROM pg_class c
  JOIN pg_namespace n ON n.oid = c.relnamespace
  WHERE n.nspname = current_schema()
    AND c.relname IN (
      'auth_sessions', 'vanta_conversations', 'vanta_messages',
      'vanta_private_memories', 'vanta_learning_consents',
      'community_branches', 'community_posts', 'telegram_link_challenges'
    )
    AND c.relrowsecurity;

  IF v_protected_count <> 8 THEN
    RAISE EXCEPTION 'Expected eight RLS-protected tables, got %', v_protected_count;
  END IF;
END;
$$;

ROLLBACK;
