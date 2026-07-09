/*
  # Set Troy Hoch as Platform Admin

  1. Changes
    - Sets is_platform_admin = true for Troy Hoch (founder)
    - Adds policies for platform admins to update profiles and firms

  2. Security
    - Platform admins can update any profile (for user management)
    - Platform admins can update any firm (for firm management)

  3. Notes
    - This enables full admin access for testing and management
    - Uses email pattern matching to handle any email address Troy uses
*/

UPDATE profiles
SET is_platform_admin = true, updated_at = now()
WHERE email ILIKE '%troy%' OR email ILIKE '%hoch%' OR email ILIKE '%legalbreeze%';

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE tablename = 'profiles'
    AND policyname = 'Platform admins can update all profiles'
  ) THEN
    CREATE POLICY "Platform admins can update all profiles"
      ON profiles FOR UPDATE
      TO authenticated
      USING (
        EXISTS (
          SELECT 1 FROM profiles p
          WHERE p.id = auth.uid()
          AND p.is_platform_admin = true
        )
      )
      WITH CHECK (
        EXISTS (
          SELECT 1 FROM profiles p
          WHERE p.id = auth.uid()
          AND p.is_platform_admin = true
        )
      );
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE tablename = 'firms'
    AND policyname = 'Platform admins can update all firms'
  ) THEN
    CREATE POLICY "Platform admins can update all firms"
      ON firms FOR UPDATE
      TO authenticated
      USING (
        EXISTS (
          SELECT 1 FROM profiles p
          WHERE p.id = auth.uid()
          AND p.is_platform_admin = true
        )
      )
      WITH CHECK (
        EXISTS (
          SELECT 1 FROM profiles p
          WHERE p.id = auth.uid()
          AND p.is_platform_admin = true
        )
      );
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE tablename = 'audit_logs'
    AND policyname = 'Platform admins can view all audit logs'
  ) THEN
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
  END IF;
END $$;
