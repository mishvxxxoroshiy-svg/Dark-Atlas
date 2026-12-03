-- Verify that a non-owner, non-BYPASSRLS application role cannot cross account boundaries.
BEGIN;

INSERT INTO accounts (id, display_name) VALUES
  ('00000000-0000-4000-8000-000000000001', 'RLS account one'),
  ('00000000-0000-4000-8000-000000000002', 'RLS account two');

INSERT INTO vanta_conversations (id, account_id, channel, title) VALUES
  ('10000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000001', 'web', 'Private one'),
  ('10000000-0000-4000-8000-000000000002', '00000000-0000-4000-8000-000000000002', 'web', 'Private two');

INSERT INTO vanta_private_memories (account_id, memory_kind, memory_ciphertext) VALUES
  ('00000000-0000-4000-8000-000000000001', 'fact', decode('01', 'hex')),
  ('00000000-0000-4000-8000-000000000002', 'fact', decode('02', 'hex'));

INSERT INTO community_branches (id, created_by, title, opening_hypothesis, visibility) VALUES
  ('20000000-0000-4000-8000-000000000001', '00000000-0000-4000-8000-000000000001', 'Public branch', 'Public test', 'public'),
  ('20000000-0000-4000-8000-000000000002', '00000000-0000-4000-8000-000000000002', 'Private branch two', 'Private test', 'private');

SET LOCAL app.account_id = '00000000-0000-4000-8000-000000000001';
SET LOCAL ROLE atlas_runtime;

DO $$
DECLARE
  memory_count integer;
  conversation_count integer;
  branch_count integer;
BEGIN
  SELECT count(*) INTO memory_count FROM vanta_private_memories;
  IF memory_count <> 1 THEN
    RAISE EXCEPTION 'Private VANTA memory isolation failed: expected 1 row, got %', memory_count;
  END IF;

  SELECT count(*) INTO conversation_count FROM vanta_conversations;
  IF conversation_count <> 1 THEN
    RAISE EXCEPTION 'Private conversation isolation failed: expected 1 row, got %', conversation_count;
  END IF;

  SELECT count(*) INTO branch_count FROM community_branches;
  IF branch_count <> 1 THEN
    RAISE EXCEPTION 'Private community branch isolation failed: expected 1 public row, got %', branch_count;
  END IF;

  BEGIN
    INSERT INTO vanta_private_memories (account_id, memory_kind, memory_ciphertext)
    VALUES ('00000000-0000-4000-8000-000000000002', 'fact', decode('03', 'hex'));
    RAISE EXCEPTION 'RLS accepted a cross-account private memory insert';
  EXCEPTION
    WHEN insufficient_privilege THEN NULL;
  END;
END;
$$;

ROLLBACK;
