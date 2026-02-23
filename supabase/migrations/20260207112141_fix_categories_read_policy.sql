/*
  # Fix Categories Read Policy
  
  1. Security Changes
    - Drop existing public SELECT policy
    - Add new SELECT policy that explicitly allows anon and authenticated roles
    
  This ensures both anonymous users and logged-in admins can view categories.
*/

DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'categories' 
    AND policyname = 'Anyone can view categories'
  ) THEN
    DROP POLICY "Anyone can view categories" ON categories;
  END IF;
END $$;

CREATE POLICY "Public can view categories"
  ON categories
  FOR SELECT
  TO anon, authenticated
  USING (true);
