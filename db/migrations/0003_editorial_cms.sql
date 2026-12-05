-- DARK ATLAS editorial CMS foundation.
-- The current seed articles remain code-backed until the PostgreSQL repository is adopted.
-- This migration prepares revisioned editorial documents and media metadata for that cutover.

BEGIN;

CREATE TABLE editorial_documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL,
  locale text NOT NULL CHECK (locale IN ('ru','en','kk')),
  content_kind text NOT NULL CHECK (content_kind IN ('article','public_investigation','research_guide')),
  category text NOT NULL,
  title text NOT NULL,
  excerpt text NOT NULL DEFAULT '',
  body_blocks jsonb NOT NULL DEFAULT '[]'::jsonb,
  source_manifest jsonb NOT NULL DEFAULT '[]'::jsonb,
  confidence text NOT NULL DEFAULT 'unverified'
    CHECK (confidence IN ('confirmed','documented','disputed','unverified')),
  status text NOT NULL DEFAULT 'draft'
    CHECK (status IN ('draft','review','published','rejected','archived')),
  visibility text NOT NULL DEFAULT 'public'
    CHECK (visibility IN ('public','unlisted','private')),
  current_revision integer NOT NULL DEFAULT 1 CHECK (current_revision > 0),
  created_by uuid REFERENCES accounts(id) ON DELETE SET NULL,
  updated_by uuid REFERENCES accounts(id) ON DELETE SET NULL,
  reviewed_by uuid REFERENCES accounts(id) ON DELETE SET NULL,
  published_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (slug, locale),
  CHECK (status <> 'published' OR published_at IS NOT NULL)
);
CREATE INDEX editorial_documents_public_idx
  ON editorial_documents(category, published_at DESC)
  WHERE status = 'published' AND visibility = 'public';
CREATE INDEX editorial_documents_author_idx
  ON editorial_documents(created_by, updated_at DESC);

CREATE TABLE editorial_revisions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  document_id uuid NOT NULL REFERENCES editorial_documents(id) ON DELETE CASCADE,
  revision integer NOT NULL CHECK (revision > 0),
  snapshot jsonb NOT NULL,
  change_note text NOT NULL DEFAULT '',
  changed_by uuid REFERENCES accounts(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (document_id, revision)
);
CREATE INDEX editorial_revisions_document_idx
  ON editorial_revisions(document_id, revision DESC);

CREATE TABLE editorial_media_assets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  document_id uuid NOT NULL REFERENCES editorial_documents(id) ON DELETE CASCADE,
  storage_key text NOT NULL UNIQUE,
  media_role text NOT NULL CHECK (media_role IN ('cover','inline','attachment')),
  media_type text NOT NULL,
  byte_size bigint NOT NULL CHECK (byte_size BETWEEN 1 AND 52428800),
  content_sha256 bytea NOT NULL CHECK (octet_length(content_sha256) = 32),
  alt_text jsonb NOT NULL DEFAULT '{}'::jsonb,
  attribution text NOT NULL DEFAULT '',
  license text NOT NULL DEFAULT '',
  created_by uuid REFERENCES accounts(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX editorial_media_document_idx ON editorial_media_assets(document_id);

CREATE FUNCTION da_can_edit_editorial() RETURNS boolean
LANGUAGE sql STABLE
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM account_roles r
    WHERE r.account_id = nullif(current_setting('app.account_id', true), '')::uuid
      AND r.role IN ('admin','editor')
  );
$$;

ALTER TABLE editorial_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE editorial_revisions ENABLE ROW LEVEL SECURITY;
ALTER TABLE editorial_media_assets ENABLE ROW LEVEL SECURITY;

CREATE POLICY editorial_documents_read ON editorial_documents
  FOR SELECT
  USING (
    (status = 'published' AND visibility = 'public')
    OR da_can_edit_editorial()
  );
CREATE POLICY editorial_documents_write ON editorial_documents
  FOR ALL
  USING (da_can_edit_editorial())
  WITH CHECK (da_can_edit_editorial());

CREATE POLICY editorial_revisions_read ON editorial_revisions
  FOR SELECT
  USING (
    da_can_edit_editorial()
    OR EXISTS (
      SELECT 1 FROM editorial_documents d
      WHERE d.id = document_id AND d.status = 'published' AND d.visibility = 'public'
    )
  );
CREATE POLICY editorial_revisions_write ON editorial_revisions
  FOR ALL
  USING (da_can_edit_editorial())
  WITH CHECK (da_can_edit_editorial());

CREATE POLICY editorial_media_read ON editorial_media_assets
  FOR SELECT
  USING (
    da_can_edit_editorial()
    OR EXISTS (
      SELECT 1 FROM editorial_documents d
      WHERE d.id = document_id AND d.status = 'published' AND d.visibility = 'public'
    )
  );
CREATE POLICY editorial_media_write ON editorial_media_assets
  FOR ALL
  USING (da_can_edit_editorial())
  WITH CHECK (da_can_edit_editorial());

CREATE TRIGGER editorial_documents_updated_at BEFORE UPDATE ON editorial_documents
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

COMMIT;
