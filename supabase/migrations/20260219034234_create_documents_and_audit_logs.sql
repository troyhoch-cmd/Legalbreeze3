/*
  # Create documents and audit_logs tables

  1. New Tables
    - `documents`
      - `id` (uuid, primary key)
      - `firm_id` (uuid, references firms)
      - `uploaded_by` (uuid, references profiles)
      - `name` (text) - document name
      - `type` (text) - contract, brief, memo, discovery, intake, other
      - `status` (text) - uploaded, processing, analyzed, error
      - `file_url` (text)
      - `file_size` (bigint) - bytes
      - `page_count` (integer)
      - `ai_summary` (text) - AI-generated summary
      - `ai_risk_score` (integer) - 0-100 risk score
      - `metadata` (jsonb) - flexible metadata
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

    - `audit_logs`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references profiles)
      - `firm_id` (uuid, references firms)
      - `action` (text) - login, logout, document_upload, document_view, ai_query, etc.
      - `resource_type` (text) - document, profile, firm, query
      - `resource_id` (uuid)
      - `details` (jsonb)
      - `ip_address` (text)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on both tables
    - Documents: firm members can read, uploaders can insert/update
    - Audit logs: users can read own, firm admins can read firm logs
*/

CREATE TABLE IF NOT EXISTS documents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  firm_id uuid REFERENCES firms(id) ON DELETE CASCADE,
  uploaded_by uuid REFERENCES profiles(id) ON DELETE SET NULL,
  name text NOT NULL DEFAULT '',
  type text NOT NULL DEFAULT 'other' CHECK (type IN ('contract', 'brief', 'memo', 'discovery', 'intake', 'other')),
  status text NOT NULL DEFAULT 'uploaded' CHECK (status IN ('uploaded', 'processing', 'analyzed', 'error')),
  file_url text DEFAULT '',
  file_size bigint DEFAULT 0,
  page_count integer DEFAULT 0,
  ai_summary text DEFAULT '',
  ai_risk_score integer DEFAULT 0 CHECK (ai_risk_score >= 0 AND ai_risk_score <= 100),
  metadata jsonb DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE documents ENABLE ROW LEVEL SECURITY;

CREATE TABLE IF NOT EXISTS audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES profiles(id) ON DELETE SET NULL,
  firm_id uuid REFERENCES firms(id) ON DELETE SET NULL,
  action text NOT NULL DEFAULT '',
  resource_type text DEFAULT '',
  resource_id uuid,
  details jsonb DEFAULT '{}',
  ip_address text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Documents policies
CREATE POLICY "Firm members can view firm documents"
  ON documents FOR SELECT
  TO authenticated
  USING (
    firm_id IN (
      SELECT p.firm_id FROM profiles p WHERE p.id = auth.uid()
    )
  );

CREATE POLICY "Authenticated users can upload documents"
  ON documents FOR INSERT
  TO authenticated
  WITH CHECK (uploaded_by = auth.uid());

CREATE POLICY "Document uploaders can update their documents"
  ON documents FOR UPDATE
  TO authenticated
  USING (uploaded_by = auth.uid())
  WITH CHECK (uploaded_by = auth.uid());

CREATE POLICY "Document uploaders can delete their documents"
  ON documents FOR DELETE
  TO authenticated
  USING (uploaded_by = auth.uid());

CREATE POLICY "Platform admins can view all documents"
  ON documents FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.id = auth.uid()
      AND p.is_platform_admin = true
    )
  );

-- Audit logs policies
CREATE POLICY "Users can view own audit logs"
  ON audit_logs FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Firm admins can view firm audit logs"
  ON audit_logs FOR SELECT
  TO authenticated
  USING (
    firm_id IN (
      SELECT p.firm_id FROM profiles p
      WHERE p.id = auth.uid()
      AND p.role = 'admin'
    )
  );

CREATE POLICY "Authenticated users can insert audit logs"
  ON audit_logs FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Platform admins can view all audit logs"
  ON audit_logs FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.id = auth.uid()
      AND p.is_platform_admin = true
    )
  );

-- Add indexes for common queries
CREATE INDEX IF NOT EXISTS idx_documents_firm_id ON documents(firm_id);
CREATE INDEX IF NOT EXISTS idx_documents_uploaded_by ON documents(uploaded_by);
CREATE INDEX IF NOT EXISTS idx_documents_status ON documents(status);
CREATE INDEX IF NOT EXISTS idx_documents_type ON documents(type);
CREATE INDEX IF NOT EXISTS idx_audit_logs_user_id ON audit_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_firm_id ON audit_logs(firm_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_action ON audit_logs(action);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created_at ON audit_logs(created_at);
CREATE INDEX IF NOT EXISTS idx_profiles_firm_id ON profiles(firm_id);
