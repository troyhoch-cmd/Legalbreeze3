/*
  # Create integration connection and audit tables

  1. New Tables
    - `integration_connections`
      - `id` (uuid, primary key)
      - `firm_id` (uuid, references firms) - which firm owns this connection
      - `created_by` (uuid, references profiles) - admin who set it up
      - `provider` (text) - e.g. google_calendar, microsoft_365, stripe, clio, email_smtp
      - `display_name` (text) - human-readable name
      - `status` (text) - connected, disconnected, error
      - `config` (jsonb) - non-sensitive config (scopes granted, sync preferences)
      - `permissions` (text[]) - human-readable permission descriptions
      - `admin_only` (boolean) - whether only admins can view/manage
      - `last_sync_at` (timestamptz) - last successful sync timestamp
      - `last_error` (text) - last error message if status is error
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

    - `integration_audit_logs`
      - `id` (uuid, primary key)
      - `firm_id` (uuid, references firms)
      - `connection_id` (uuid, references integration_connections)
      - `user_id` (uuid, references profiles) - who triggered the event
      - `event_type` (text) - connected, synced, error, disconnected, config_changed
      - `provider` (text) - provider name for quick filtering
      - `details` (text) - human-readable description
      - `metadata` (jsonb) - structured event data
      - `created_at` (timestamptz)

    - `integration_sync_errors`
      - `id` (uuid, primary key)
      - `firm_id` (uuid, references firms)
      - `connection_id` (uuid, references integration_connections)
      - `provider` (text) - for quick filtering
      - `message` (text) - error message
      - `remediation` (text[]) - suggested fix steps
      - `resolved` (boolean) - whether the error has been resolved
      - `resolved_at` (timestamptz) - when it was resolved
      - `created_at` (timestamptz)

  2. Security
    - RLS enabled on all tables
    - Firm members can read their firm's connections and audit logs
    - Only firm admins can insert/update/delete connections
    - Audit logs are insert-only for admins, read for all firm members
    - Sync errors are readable by firm members, writable by admins

  3. Indexes
    - integration_connections: firm_id, provider
    - integration_audit_logs: firm_id, connection_id, created_at
    - integration_sync_errors: firm_id, resolved
*/

-- integration_connections
CREATE TABLE IF NOT EXISTS integration_connections (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  firm_id uuid NOT NULL REFERENCES firms(id) ON DELETE CASCADE,
  created_by uuid REFERENCES profiles(id) ON DELETE SET NULL,
  provider text NOT NULL DEFAULT '',
  display_name text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'disconnected' CHECK (status IN ('connected', 'disconnected', 'error')),
  config jsonb DEFAULT '{}'::jsonb,
  permissions text[] DEFAULT '{}',
  admin_only boolean DEFAULT false,
  last_sync_at timestamptz,
  last_error text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE integration_connections ENABLE ROW LEVEL SECURITY;

CREATE INDEX IF NOT EXISTS idx_integration_connections_firm_id ON integration_connections(firm_id);
CREATE INDEX IF NOT EXISTS idx_integration_connections_provider ON integration_connections(provider);

CREATE POLICY "Firm members can view their firm connections"
  ON integration_connections FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.firm_id = integration_connections.firm_id
      AND profiles.id = auth.uid()
    )
  );

CREATE POLICY "Firm admins can insert connections"
  ON integration_connections FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.firm_id = integration_connections.firm_id
      AND profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

CREATE POLICY "Firm admins can update connections"
  ON integration_connections FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.firm_id = integration_connections.firm_id
      AND profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.firm_id = integration_connections.firm_id
      AND profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

CREATE POLICY "Firm admins can delete connections"
  ON integration_connections FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.firm_id = integration_connections.firm_id
      AND profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

-- integration_audit_logs
CREATE TABLE IF NOT EXISTS integration_audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  firm_id uuid NOT NULL REFERENCES firms(id) ON DELETE CASCADE,
  connection_id uuid REFERENCES integration_connections(id) ON DELETE SET NULL,
  user_id uuid REFERENCES profiles(id) ON DELETE SET NULL,
  event_type text NOT NULL DEFAULT '' CHECK (event_type IN ('connected', 'synced', 'error', 'disconnected', 'config_changed')),
  provider text NOT NULL DEFAULT '',
  details text NOT NULL DEFAULT '',
  metadata jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE integration_audit_logs ENABLE ROW LEVEL SECURITY;

CREATE INDEX IF NOT EXISTS idx_integration_audit_logs_firm_id ON integration_audit_logs(firm_id);
CREATE INDEX IF NOT EXISTS idx_integration_audit_logs_connection_id ON integration_audit_logs(connection_id);
CREATE INDEX IF NOT EXISTS idx_integration_audit_logs_created_at ON integration_audit_logs(created_at DESC);

CREATE POLICY "Firm members can view their firm audit logs"
  ON integration_audit_logs FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.firm_id = integration_audit_logs.firm_id
      AND profiles.id = auth.uid()
    )
  );

CREATE POLICY "Firm admins can insert audit logs"
  ON integration_audit_logs FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.firm_id = integration_audit_logs.firm_id
      AND profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

-- integration_sync_errors
CREATE TABLE IF NOT EXISTS integration_sync_errors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  firm_id uuid NOT NULL REFERENCES firms(id) ON DELETE CASCADE,
  connection_id uuid REFERENCES integration_connections(id) ON DELETE CASCADE,
  provider text NOT NULL DEFAULT '',
  message text NOT NULL DEFAULT '',
  remediation text[] DEFAULT '{}',
  resolved boolean DEFAULT false,
  resolved_at timestamptz,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE integration_sync_errors ENABLE ROW LEVEL SECURITY;

CREATE INDEX IF NOT EXISTS idx_integration_sync_errors_firm_id ON integration_sync_errors(firm_id);
CREATE INDEX IF NOT EXISTS idx_integration_sync_errors_resolved ON integration_sync_errors(resolved);

CREATE POLICY "Firm members can view their firm sync errors"
  ON integration_sync_errors FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.firm_id = integration_sync_errors.firm_id
      AND profiles.id = auth.uid()
    )
  );

CREATE POLICY "Firm admins can insert sync errors"
  ON integration_sync_errors FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.firm_id = integration_sync_errors.firm_id
      AND profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

CREATE POLICY "Firm admins can update sync errors"
  ON integration_sync_errors FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.firm_id = integration_sync_errors.firm_id
      AND profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.firm_id = integration_sync_errors.firm_id
      AND profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );
