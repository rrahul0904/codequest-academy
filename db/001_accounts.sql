BEGIN;
CREATE TABLE IF NOT EXISTS cq_users (
 id uuid PRIMARY KEY, email text NOT NULL UNIQUE CHECK(length(email)<=254),
 password_hash text NOT NULL, role text NOT NULL DEFAULT 'learner' CHECK(role IN ('learner','educator','admin')),
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS cq_sessions (
 token_hash text PRIMARY KEY, user_id uuid NOT NULL REFERENCES cq_users(id) ON DELETE CASCADE,
 expires_at timestamptz NOT NULL, created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS cq_sessions_expiry ON cq_sessions(expires_at);
CREATE TABLE IF NOT EXISTS cq_practice_snapshots (
 user_id uuid PRIMARY KEY REFERENCES cq_users(id) ON DELETE CASCADE,
 version integer NOT NULL CHECK(version>0), snapshot jsonb NOT NULL, updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS cq_auth_attempts (
 key text PRIMARY KEY, attempts integer NOT NULL CHECK(attempts>0), window_start timestamptz NOT NULL
);
COMMIT;
