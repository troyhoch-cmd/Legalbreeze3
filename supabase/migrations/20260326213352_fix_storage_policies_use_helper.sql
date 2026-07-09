/*
  # Fix Storage Policies to Use Helper Function

  1. Problem
    - Storage policies query profiles table directly
    - This can cause issues with RLS chain

  2. Solution
    - Update policies to use get_user_firm_id() helper function
    
  3. Changes
    - Drop existing storage policies
    - Recreate using the helper function
*/

DROP POLICY IF EXISTS "Authenticated users can upload to their firm folder" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can view their firm files" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can delete their firm files" ON storage.objects;

CREATE POLICY "Authenticated users can upload to their firm folder"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'documents' 
    AND (storage.foldername(name))[1] = public.get_user_firm_id()::text
  );

CREATE POLICY "Authenticated users can view their firm files"
  ON storage.objects
  FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'documents' 
    AND (storage.foldername(name))[1] = public.get_user_firm_id()::text
  );

CREATE POLICY "Authenticated users can delete their firm files"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'documents' 
    AND (storage.foldername(name))[1] = public.get_user_firm_id()::text
  );
