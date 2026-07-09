/*
  # Fix Profiles RLS Infinite Recursion

  1. Problem
    - Two SELECT policies on profiles table query profiles itself
    - This causes infinite recursion when any profile query runs

  2. Solution
    - Create helper functions with SECURITY DEFINER to bypass RLS
    - Update policies to use these functions instead of subqueries
    
  3. Changes
    - Drop problematic policies
    - Create get_user_firm_id() function
    - Create is_platform_admin() function  
    - Recreate policies using the new functions
*/

CREATE OR REPLACE FUNCTION public.get_user_firm_id()
RETURNS uuid
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT firm_id FROM profiles WHERE id = auth.uid()
$$;

CREATE OR REPLACE FUNCTION public.is_platform_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE(
    (SELECT is_platform_admin FROM profiles WHERE id = auth.uid()),
    false
  )
$$;

DROP POLICY IF EXISTS "Platform admins can view all profiles" ON profiles;
DROP POLICY IF EXISTS "Users can view firm member profiles" ON profiles;

CREATE POLICY "Platform admins can view all profiles"
  ON profiles
  FOR SELECT
  TO authenticated
  USING (public.is_platform_admin() = true);

CREATE POLICY "Users can view firm member profiles"
  ON profiles
  FOR SELECT
  TO authenticated
  USING (
    firm_id IS NOT NULL 
    AND firm_id = public.get_user_firm_id()
  );
