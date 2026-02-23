/*
  # Fix Products Read Policy
  
  1. Security Changes
    - Drop existing public SELECT policy
    - Add new SELECT policy that explicitly allows anon and authenticated roles
    
  This ensures both anonymous users and logged-in admins can view products.
*/

DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'products' 
    AND policyname = 'Anyone can view products'
  ) THEN
    DROP POLICY "Anyone can view products" ON products;
  END IF;
END $$;

CREATE POLICY "Public can view products"
  ON products
  FOR SELECT
  TO anon, authenticated
  USING (true);
