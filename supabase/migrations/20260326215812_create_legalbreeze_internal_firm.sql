/*
  # Create Legalbreeze Internal Firm for Platform Team

  1. New Data
    - Creates "Legalbreeze Internal" firm for platform admin testing
    - Associates all platform admins with this internal firm

  2. Purpose
    - Allows platform admins (Troy Hoch and team) to test all features
    - Enables document uploads, AI analysis, and full platform testing
    - Internal firm has enterprise tier with active subscription

  3. Notes
    - This firm is for internal use only by Legalbreeze team members
    - Platform admins need firm association to test document features
*/

INSERT INTO firms (id, name, size, practice_areas, subscription_tier, subscription_status, trial_ends_at)
VALUES (
  '00000000-0000-0000-0000-000000000001',
  'Legalbreeze Internal',
  'midsize',
  ARRAY['Platform Testing', 'Internal Development', 'QA'],
  'enterprise',
  'active',
  NULL
)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  subscription_tier = EXCLUDED.subscription_tier,
  subscription_status = EXCLUDED.subscription_status,
  updated_at = now();

UPDATE profiles
SET firm_id = '00000000-0000-0000-0000-000000000001', updated_at = now()
WHERE is_platform_admin = true AND (firm_id IS NULL OR firm_id != '00000000-0000-0000-0000-000000000001');
