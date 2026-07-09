/*
  # Fix Documents Policies to Use Helper Functions

  1. Problem
    - Documents policies query profiles table directly

  2. Solution
    - Update policies to use helper functions
    
  3. Changes
    - Drop and recreate SELECT policies using helpers
*/

DROP POLICY IF EXISTS "Firm members can view firm documents" ON documents;
DROP POLICY IF EXISTS "Platform admins can view all documents" ON documents;

CREATE POLICY "Firm members can view firm documents"
  ON documents
  FOR SELECT
  TO authenticated
  USING (firm_id = public.get_user_firm_id());

CREATE POLICY "Platform admins can view all documents"
  ON documents
  FOR SELECT
  TO authenticated
  USING (public.is_platform_admin() = true);
