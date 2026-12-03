\set ON_ERROR_STOP on

DO $$
DECLARE
  has_category boolean;
  has_pinned boolean;
BEGIN
  SELECT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema='public' AND table_name='community_branches' AND column_name='category_id'
  ) INTO has_category;
  SELECT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_schema='public' AND table_name='community_branches' AND column_name='is_pinned'
  ) INTO has_pinned;
  IF NOT has_category OR NOT has_pinned THEN
    RAISE EXCEPTION 'Community branch migration compatibility fields are missing';
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.tables
    WHERE table_schema='public' AND table_name='legacy_id_mappings'
  ) THEN
    RAISE EXCEPTION 'Legacy ID mapping table is missing';
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.tables
    WHERE table_schema='public' AND table_name='editorial_content_status'
  ) THEN
    RAISE EXCEPTION 'Editorial content status table is missing';
  END IF;
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.tables
    WHERE table_schema='public' AND table_name='ai_operation_logs'
  ) THEN
    RAISE EXCEPTION 'AI operation log table is missing';
  END IF;
END $$;
