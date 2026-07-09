/*
  # Update get_user_firm_id for Platform Admins

  1. Changes
    - Modifies the helper function to return Legalbreeze Internal firm ID
      for platform admins who don't have a firm_id set

  2. Purpose
    - Allows platform admins to upload documents even if their profile
      wasn't updated with the internal firm ID
    - Provides fallback for testing purposes
*/

CREATE OR REPLACE FUNCTION public.get_user_firm_id()
RETURNS uuid
LANGUAGE sql
SECURITY DEFINER
STABLE
AS $$
  SELECT COALESCE(
    (SELECT firm_id FROM profiles WHERE id = auth.uid()),
    CASE 
      WHEN (SELECT is_platform_admin FROM profiles WHERE id = auth.uid()) = true 
      THEN '00000000-0000-0000-0000-000000000001'::uuid
      ELSE NULL
    END
  );
$$;
