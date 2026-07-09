/*
  # Fix Security and Performance Issues

  This migration addresses multiple security and performance concerns:

  1. Missing Foreign Key Indexes
    - analytics_events.user_id
    - document_drafts.user_id
    - integration_audit_logs.user_id
    - integration_connections.created_by
    - integration_sync_errors.connection_id
    - research_queries.user_id

  2. RLS Policy Optimization
    - Replace auth.uid() with (select auth.uid()) for better performance
    - Affects policies on: documents, firms, profiles, audit_logs, integration_connections,
      integration_audit_logs, document_drafts, integration_sync_errors, analytics_events, research_queries

  3. Function Security
    - Fix get_user_firm_id function to have immutable search_path

  4. Policy Restriction
    - Restrict "Authenticated users can create firms" policy to prevent unrestricted access
*/

-- ============================================================================
-- PART 1: Add Missing Foreign Key Indexes
-- ============================================================================

CREATE INDEX IF NOT EXISTS idx_analytics_events_user_id 
  ON public.analytics_events(user_id);

CREATE INDEX IF NOT EXISTS idx_document_drafts_user_id 
  ON public.document_drafts(user_id);

CREATE INDEX IF NOT EXISTS idx_integration_audit_logs_user_id 
  ON public.integration_audit_logs(user_id);

CREATE INDEX IF NOT EXISTS idx_integration_connections_created_by 
  ON public.integration_connections(created_by);

CREATE INDEX IF NOT EXISTS idx_integration_sync_errors_connection_id 
  ON public.integration_sync_errors(connection_id);

CREATE INDEX IF NOT EXISTS idx_research_queries_user_id 
  ON public.research_queries(user_id);

-- ============================================================================
-- PART 2: Fix get_user_firm_id Function Search Path
-- ============================================================================

CREATE OR REPLACE FUNCTION public.get_user_firm_id()
RETURNS uuid
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE(
    (SELECT firm_id FROM public.profiles WHERE id = (select auth.uid())),
    CASE 
      WHEN (SELECT is_platform_admin FROM public.profiles WHERE id = (select auth.uid())) = true 
      THEN '00000000-0000-0000-0000-000000000001'::uuid
      ELSE NULL
    END
  );
$$;

-- ============================================================================
-- PART 3: Fix RLS Policies on documents table
-- ============================================================================

DROP POLICY IF EXISTS "Authenticated users can upload documents" ON public.documents;
CREATE POLICY "Authenticated users can upload documents"
  ON public.documents FOR INSERT
  TO authenticated
  WITH CHECK (
    firm_id = (select public.get_user_firm_id())
    AND uploaded_by = (select auth.uid())
  );

DROP POLICY IF EXISTS "Document uploaders can delete their documents" ON public.documents;
CREATE POLICY "Document uploaders can delete their documents"
  ON public.documents FOR DELETE
  TO authenticated
  USING (uploaded_by = (select auth.uid()));

DROP POLICY IF EXISTS "Document uploaders can update their documents" ON public.documents;
CREATE POLICY "Document uploaders can update their documents"
  ON public.documents FOR UPDATE
  TO authenticated
  USING (uploaded_by = (select auth.uid()))
  WITH CHECK (uploaded_by = (select auth.uid()));

-- ============================================================================
-- PART 4: Fix RLS Policies on firms table
-- ============================================================================

DROP POLICY IF EXISTS "Firm admins can update their own firm" ON public.firms;
CREATE POLICY "Firm admins can update their own firm"
  ON public.firms FOR UPDATE
  TO authenticated
  USING (
    id = (select public.get_user_firm_id())
    AND (select public.get_user_role()) IN ('admin', 'platform_admin')
  )
  WITH CHECK (
    id = (select public.get_user_firm_id())
    AND (select public.get_user_role()) IN ('admin', 'platform_admin')
  );

DROP POLICY IF EXISTS "Firm members can view their own firm" ON public.firms;
CREATE POLICY "Firm members can view their own firm"
  ON public.firms FOR SELECT
  TO authenticated
  USING (id = (select public.get_user_firm_id()));

DROP POLICY IF EXISTS "Platform admins can update all firms" ON public.firms;
CREATE POLICY "Platform admins can update all firms"
  ON public.firms FOR UPDATE
  TO authenticated
  USING ((select public.get_user_role()) = 'platform_admin')
  WITH CHECK ((select public.get_user_role()) = 'platform_admin');

DROP POLICY IF EXISTS "Platform admins can view all firms" ON public.firms;
CREATE POLICY "Platform admins can view all firms"
  ON public.firms FOR SELECT
  TO authenticated
  USING ((select public.get_user_role()) = 'platform_admin');

DROP POLICY IF EXISTS "Authenticated users can create firms" ON public.firms;
CREATE POLICY "Users without a firm can create one"
  ON public.firms FOR INSERT
  TO authenticated
  WITH CHECK (
    NOT EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE id = (select auth.uid()) 
      AND firm_id IS NOT NULL
    )
  );

-- ============================================================================
-- PART 5: Fix RLS Policies on profiles table
-- ============================================================================

DROP POLICY IF EXISTS "Platform admins can update all profiles" ON public.profiles;
CREATE POLICY "Platform admins can update all profiles"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING ((select public.get_user_role()) = 'platform_admin')
  WITH CHECK ((select public.get_user_role()) = 'platform_admin');

DROP POLICY IF EXISTS "Users can insert own profile" ON public.profiles;
CREATE POLICY "Users can insert own profile"
  ON public.profiles FOR INSERT
  TO authenticated
  WITH CHECK (id = (select auth.uid()));

DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (id = (select auth.uid()))
  WITH CHECK (id = (select auth.uid()));

DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;
CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (id = (select auth.uid()));

-- ============================================================================
-- PART 6: Fix RLS Policies on audit_logs table
-- ============================================================================

DROP POLICY IF EXISTS "Authenticated users can insert audit logs" ON public.audit_logs;
CREATE POLICY "Authenticated users can insert audit logs"
  ON public.audit_logs FOR INSERT
  TO authenticated
  WITH CHECK (
    firm_id = (select public.get_user_firm_id())
    AND user_id = (select auth.uid())
  );

DROP POLICY IF EXISTS "Firm admins can view firm audit logs" ON public.audit_logs;
CREATE POLICY "Firm admins can view firm audit logs"
  ON public.audit_logs FOR SELECT
  TO authenticated
  USING (
    firm_id = (select public.get_user_firm_id())
    AND (select public.get_user_role()) IN ('admin', 'platform_admin')
  );

DROP POLICY IF EXISTS "Platform admins can view all audit logs" ON public.audit_logs;
CREATE POLICY "Platform admins can view all audit logs"
  ON public.audit_logs FOR SELECT
  TO authenticated
  USING ((select public.get_user_role()) = 'platform_admin');

DROP POLICY IF EXISTS "Users can view own audit logs" ON public.audit_logs;
CREATE POLICY "Users can view own audit logs"
  ON public.audit_logs FOR SELECT
  TO authenticated
  USING (user_id = (select auth.uid()));

-- ============================================================================
-- PART 7: Fix RLS Policies on integration_connections table
-- ============================================================================

DROP POLICY IF EXISTS "Firm admins can delete connections" ON public.integration_connections;
CREATE POLICY "Firm admins can delete connections"
  ON public.integration_connections FOR DELETE
  TO authenticated
  USING (
    firm_id = (select public.get_user_firm_id())
    AND (select public.get_user_role()) IN ('admin', 'platform_admin')
  );

DROP POLICY IF EXISTS "Firm admins can insert connections" ON public.integration_connections;
CREATE POLICY "Firm admins can insert connections"
  ON public.integration_connections FOR INSERT
  TO authenticated
  WITH CHECK (
    firm_id = (select public.get_user_firm_id())
    AND (select public.get_user_role()) IN ('admin', 'platform_admin')
  );

DROP POLICY IF EXISTS "Firm admins can update connections" ON public.integration_connections;
CREATE POLICY "Firm admins can update connections"
  ON public.integration_connections FOR UPDATE
  TO authenticated
  USING (
    firm_id = (select public.get_user_firm_id())
    AND (select public.get_user_role()) IN ('admin', 'platform_admin')
  )
  WITH CHECK (
    firm_id = (select public.get_user_firm_id())
    AND (select public.get_user_role()) IN ('admin', 'platform_admin')
  );

DROP POLICY IF EXISTS "Firm members can view their firm connections" ON public.integration_connections;
CREATE POLICY "Firm members can view their firm connections"
  ON public.integration_connections FOR SELECT
  TO authenticated
  USING (firm_id = (select public.get_user_firm_id()));

-- ============================================================================
-- PART 8: Fix RLS Policies on integration_audit_logs table
-- ============================================================================

DROP POLICY IF EXISTS "Firm admins can insert audit logs" ON public.integration_audit_logs;
CREATE POLICY "Firm admins can insert audit logs"
  ON public.integration_audit_logs FOR INSERT
  TO authenticated
  WITH CHECK (
    firm_id = (select public.get_user_firm_id())
    AND (select public.get_user_role()) IN ('admin', 'platform_admin')
  );

DROP POLICY IF EXISTS "Firm members can view their firm audit logs" ON public.integration_audit_logs;
CREATE POLICY "Firm members can view their firm audit logs"
  ON public.integration_audit_logs FOR SELECT
  TO authenticated
  USING (firm_id = (select public.get_user_firm_id()));

-- ============================================================================
-- PART 9: Fix RLS Policies on document_drafts table
-- ============================================================================

DROP POLICY IF EXISTS "Authenticated users can insert drafts" ON public.document_drafts;
CREATE POLICY "Authenticated users can insert drafts"
  ON public.document_drafts FOR INSERT
  TO authenticated
  WITH CHECK (
    firm_id = (select public.get_user_firm_id())
    AND user_id = (select auth.uid())
  );

DROP POLICY IF EXISTS "Firm members can view their firm drafts" ON public.document_drafts;
CREATE POLICY "Firm members can view their firm drafts"
  ON public.document_drafts FOR SELECT
  TO authenticated
  USING (firm_id = (select public.get_user_firm_id()));

DROP POLICY IF EXISTS "Users can delete their own drafts" ON public.document_drafts;
CREATE POLICY "Users can delete their own drafts"
  ON public.document_drafts FOR DELETE
  TO authenticated
  USING (user_id = (select auth.uid()));

DROP POLICY IF EXISTS "Users can update their own drafts" ON public.document_drafts;
CREATE POLICY "Users can update their own drafts"
  ON public.document_drafts FOR UPDATE
  TO authenticated
  USING (user_id = (select auth.uid()))
  WITH CHECK (user_id = (select auth.uid()));

-- ============================================================================
-- PART 10: Fix RLS Policies on integration_sync_errors table
-- ============================================================================

DROP POLICY IF EXISTS "Firm admins can insert sync errors" ON public.integration_sync_errors;
CREATE POLICY "Firm admins can insert sync errors"
  ON public.integration_sync_errors FOR INSERT
  TO authenticated
  WITH CHECK (
    firm_id = (select public.get_user_firm_id())
    AND (select public.get_user_role()) IN ('admin', 'platform_admin')
  );

DROP POLICY IF EXISTS "Firm admins can update sync errors" ON public.integration_sync_errors;
CREATE POLICY "Firm admins can update sync errors"
  ON public.integration_sync_errors FOR UPDATE
  TO authenticated
  USING (
    firm_id = (select public.get_user_firm_id())
    AND (select public.get_user_role()) IN ('admin', 'platform_admin')
  )
  WITH CHECK (
    firm_id = (select public.get_user_firm_id())
    AND (select public.get_user_role()) IN ('admin', 'platform_admin')
  );

DROP POLICY IF EXISTS "Firm members can view their firm sync errors" ON public.integration_sync_errors;
CREATE POLICY "Firm members can view their firm sync errors"
  ON public.integration_sync_errors FOR SELECT
  TO authenticated
  USING (firm_id = (select public.get_user_firm_id()));

-- ============================================================================
-- PART 11: Fix RLS Policies on analytics_events table
-- ============================================================================

DROP POLICY IF EXISTS "Authenticated users can insert analytics for their firm" ON public.analytics_events;
CREATE POLICY "Authenticated users can insert analytics for their firm"
  ON public.analytics_events FOR INSERT
  TO authenticated
  WITH CHECK (
    firm_id = (select public.get_user_firm_id())
    AND user_id = (select auth.uid())
  );

DROP POLICY IF EXISTS "Firm members can view their firm analytics" ON public.analytics_events;
CREATE POLICY "Firm members can view their firm analytics"
  ON public.analytics_events FOR SELECT
  TO authenticated
  USING (firm_id = (select public.get_user_firm_id()));

-- ============================================================================
-- PART 12: Fix RLS Policies on research_queries table
-- ============================================================================

DROP POLICY IF EXISTS "Authenticated users can insert research queries" ON public.research_queries;
CREATE POLICY "Authenticated users can insert research queries"
  ON public.research_queries FOR INSERT
  TO authenticated
  WITH CHECK (
    firm_id = (select public.get_user_firm_id())
    AND user_id = (select auth.uid())
  );

DROP POLICY IF EXISTS "Firm members can view their firm research queries" ON public.research_queries;
CREATE POLICY "Firm members can view their firm research queries"
  ON public.research_queries FOR SELECT
  TO authenticated
  USING (firm_id = (select public.get_user_firm_id()));