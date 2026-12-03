\set ON_ERROR_STOP on

DO $$
DECLARE
  state_count integer;
  has_contributor_column boolean;
  immutable_trigger boolean;
BEGIN
  SELECT count(*) INTO state_count FROM vanta_character_state WHERE singleton = true;
  IF state_count <> 1 THEN
    RAISE EXCEPTION 'Expected exactly one global VANTA character state';
  END IF;

  SELECT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'vanta_shared_knowledge_items'
      AND column_name IN ('account_id','user_id','contributor_id','raw_message','transcript')
  ) INTO has_contributor_column;
  IF has_contributor_column THEN
    RAISE EXCEPTION 'Shared VANTA knowledge must not contain contributor or raw transcript columns';
  END IF;

  SELECT EXISTS (
    SELECT 1 FROM pg_trigger
    WHERE tgname = 'vanta_development_events_immutable'
      AND NOT tgisinternal
  ) INTO immutable_trigger;
  IF NOT immutable_trigger THEN
    RAISE EXCEPTION 'VANTA development history must be append-only';
  END IF;

  IF NOT (
    SELECT relrowsecurity FROM pg_class WHERE oid = 'vanta_contribution_candidates'::regclass
  ) THEN
    RAISE EXCEPTION 'VANTA contribution candidates must have RLS enabled';
  END IF;

  IF NOT (
    SELECT relrowsecurity FROM pg_class WHERE oid = 'vanta_contribution_audit_links'::regclass
  ) THEN
    RAISE EXCEPTION 'VANTA contribution audit links must have RLS enabled';
  END IF;
END $$;

INSERT INTO vanta_character_development_events
  (from_version, to_version, decision, summary)
VALUES (1, 2, 'adopt_interest', 'VANTA generalized interest test');

DO $$
BEGIN
  BEGIN
    UPDATE vanta_character_development_events
    SET summary = 'tampered'
    WHERE to_version = 2;
    RAISE EXCEPTION 'Expected immutable VANTA development event update to fail';
  EXCEPTION WHEN raise_exception THEN
    IF SQLERRM = 'Expected immutable VANTA development event update to fail' THEN
      RAISE;
    END IF;
  END;
END $$;
