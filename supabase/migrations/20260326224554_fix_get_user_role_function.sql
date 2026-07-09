/*
  # Fix get_user_role Function

  Updates the get_user_role function to use (select auth.uid()) for better performance.
*/

CREATE OR REPLACE FUNCTION public.get_user_role()
RETURNS text
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE(
    (SELECT role FROM public.profiles WHERE id = (select auth.uid())),
    'user'
  );
$$;