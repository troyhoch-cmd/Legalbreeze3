/*
  # Add User Role Helper Function

  1. New Function
    - get_user_role() returns the user's role in their firm
    
  2. Purpose
    - Provides safe way to check user role without RLS recursion
*/

CREATE OR REPLACE FUNCTION public.get_user_role()
RETURNS text
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE(
    (SELECT role FROM profiles WHERE id = auth.uid()),
    'user'
  )
$$;
