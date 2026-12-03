-- Compatibility structures required for an idempotent import from src/lib/store.ts.
BEGIN;

ALTER TABLE community_branches
  ADD COLUMN category_id text,
  ADD COLUMN is_pinned boolean NOT NULL DEFAULT false;

CREATE TABLE legacy_id_mappings (
  entity_type text NOT NULL CHECK (entity_type IN ('account','branch','post')),
  legacy_id text NOT NULL CHECK (length(legacy_id) BETWEEN 1 AND 200),
  new_id uuid NOT NULL,
  migrated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (entity_type, legacy_id),
  UNIQUE (entity_type, new_id)
);

CREATE TABLE editorial_content_status (
  content_type text NOT NULL CHECK (content_type IN ('article','investigation')),
  content_slug text NOT NULL,
  status text NOT NULL CHECK (status IN ('draft','review','published','rejected','archived')),
  note text,
  updated_by uuid REFERENCES accounts(id) ON DELETE SET NULL,
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (content_type, content_slug)
);
CREATE INDEX editorial_content_status_status_idx
  ON editorial_content_status(status, updated_at DESC);

-- Operational metadata only. This table must never contain prompts, private messages,
-- model context, or generated answer bodies.
CREATE TABLE ai_operation_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  legacy_id text UNIQUE,
  occurred_at timestamptz NOT NULL,
  module text NOT NULL,
  provider text NOT NULL,
  succeeded boolean NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX ai_operation_logs_time_idx ON ai_operation_logs(occurred_at DESC);

COMMIT;
