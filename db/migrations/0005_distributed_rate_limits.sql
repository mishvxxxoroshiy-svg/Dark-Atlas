-- Shared, atomic rate-limit counters for horizontally scaled application instances.
BEGIN;

CREATE TABLE rate_limit_counters (
  scope text NOT NULL,
  subject_hash bytea NOT NULL CHECK (octet_length(subject_hash) = 32),
  window_started_at timestamptz NOT NULL,
  hit_count integer NOT NULL CHECK (hit_count > 0),
  expires_at timestamptz NOT NULL,
  PRIMARY KEY (scope, subject_hash, window_started_at)
);
CREATE INDEX rate_limit_counters_expiry_idx ON rate_limit_counters(expires_at);

CREATE FUNCTION consume_rate_limit(
  p_scope text,
  p_subject_hash bytea,
  p_window_seconds integer,
  p_limit integer
) RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_window_start timestamptz;
  v_hits integer;
BEGIN
  IF p_scope IS NULL OR p_scope NOT IN (
    'auth_register','auth_login','oauth_start','oauth_callback',
    'ai_ask','forum_write','forum_report','captcha_verify'
  ) THEN
    RAISE EXCEPTION 'invalid_rate_limit_scope';
  END IF;
  IF p_subject_hash IS NULL OR octet_length(p_subject_hash) <> 32 THEN
    RAISE EXCEPTION 'invalid_rate_limit_subject';
  END IF;
  IF p_window_seconds < 1 OR p_window_seconds > 86400
    OR p_limit < 1 OR p_limit > 10000 THEN
    RAISE EXCEPTION 'invalid_rate_limit_parameters';
  END IF;

  v_window_start := to_timestamp(
    floor(extract(epoch FROM clock_timestamp()) / p_window_seconds) * p_window_seconds
  );

  INSERT INTO rate_limit_counters (
    scope, subject_hash, window_started_at, hit_count, expires_at
  ) VALUES (
    p_scope, p_subject_hash, v_window_start, 1,
    v_window_start + make_interval(secs => p_window_seconds * 2)
  )
  ON CONFLICT (scope, subject_hash, window_started_at)
  DO UPDATE SET hit_count = rate_limit_counters.hit_count + 1
  RETURNING hit_count INTO v_hits;

  RETURN v_hits <= p_limit;
END;
$$;

REVOKE ALL ON FUNCTION consume_rate_limit(text, bytea, integer, integer) FROM PUBLIC;

COMMIT;
