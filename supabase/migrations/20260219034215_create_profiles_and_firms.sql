/*
  # Create profiles and firms tables

  1. New Tables
    - `firms`
      - `id` (uuid, primary key)
      - `name` (text) - firm or organization name
      - `size` (text) - solo, small, midsize
      - `practice_areas` (text[]) - areas of practice
      - `subscription_tier` (text) - free, professional, enterprise
      - `subscription_status` (text) - active, trial, expired, cancelled
      - `trial_ends_at` (timestamptz) - trial expiration
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

    - `profiles`
      - `id` (uuid, primary key, references auth.users)
      - `firm_id` (uuid, references firms) - nullable for solo users
      - `email` (text)
      - `full_name` (text)
      - `role` (text) - admin, attorney, paralegal, support
      - `title` (text) - job title
      - `phone` (text)
      - `avatar_url` (text)
      - `is_platform_admin` (boolean) - Legalbreeze platform admin flag
      - `onboarding_completed` (boolean)
      - `last_active_at` (timestamptz)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS on both tables
    - Profiles: users can read/update own profile, firm members can see each other
    - Firms: members can read own firm, admins can update
*/

CREATE TABLE IF NOT EXISTS firms (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL DEFAULT '',
  size text NOT NULL DEFAULT 'solo' CHECK (size IN ('solo', 'small', 'midsize')),
  practice_areas text[] DEFAULT '{}',
  subscription_tier text NOT NULL DEFAULT 'free' CHECK (subscription_tier IN ('free', 'professional', 'enterprise')),
  subscription_status text NOT NULL DEFAULT 'trial' CHECK (subscription_status IN ('active', 'trial', 'expired', 'cancelled')),
  trial_ends_at timestamptz DEFAULT (now() + interval '30 days'),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE firms ENABLE ROW LEVEL SECURITY;

CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  firm_id uuid REFERENCES firms(id) ON DELETE SET NULL,
  email text NOT NULL DEFAULT '',
  full_name text NOT NULL DEFAULT '',
  role text NOT NULL DEFAULT 'attorney' CHECK (role IN ('admin', 'attorney', 'paralegal', 'support')),
  title text DEFAULT '',
  phone text DEFAULT '',
  avatar_url text DEFAULT '',
  is_platform_admin boolean DEFAULT false,
  onboarding_completed boolean DEFAULT false,
  last_active_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Firms policies
CREATE POLICY "Firm members can view their own firm"
  ON firms FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.firm_id = firms.id
      AND profiles.id = auth.uid()
    )
  );

CREATE POLICY "Firm admins can update their own firm"
  ON firms FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.firm_id = firms.id
      AND profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.firm_id = firms.id
      AND profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

CREATE POLICY "Authenticated users can create firms"
  ON firms FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Profiles policies
CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (id = auth.uid());

CREATE POLICY "Users can view firm member profiles"
  ON profiles FOR SELECT
  TO authenticated
  USING (
    firm_id IS NOT NULL
    AND firm_id IN (
      SELECT p.firm_id FROM profiles p WHERE p.id = auth.uid()
    )
  );

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (id = auth.uid())
  WITH CHECK (id = auth.uid());

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (id = auth.uid());

-- Platform admins can view all profiles
CREATE POLICY "Platform admins can view all profiles"
  ON profiles FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.id = auth.uid()
      AND p.is_platform_admin = true
    )
  );

-- Platform admins can view all firms
CREATE POLICY "Platform admins can view all firms"
  ON firms FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.id = auth.uid()
      AND p.is_platform_admin = true
    )
  );
