/*
  # Expand Loyalty Program

  1. New Tables
    - `loyalty_tiers` - Membership tier definitions
    - `loyalty_rewards` - Redeemable rewards catalog
    
  2. Updates
    - Add tier_id to loyalty_points table
    
  3. Security
    - Enable RLS on all new tables
    - Add appropriate policies
*/

-- Create loyalty tiers table
CREATE TABLE IF NOT EXISTS loyalty_tiers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  min_points integer NOT NULL DEFAULT 0,
  points_multiplier numeric(3,2) NOT NULL DEFAULT 1.0,
  discount_percentage numeric(4,2) NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create loyalty rewards catalog table
CREATE TABLE IF NOT EXISTS loyalty_rewards (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  points_cost integer NOT NULL,
  reward_type text NOT NULL CHECK (reward_type IN ('discount', 'free_shipping', 'product', 'voucher')),
  reward_value numeric(10,2) NOT NULL DEFAULT 0,
  image_url text,
  active boolean NOT NULL DEFAULT true,
  stock_quantity integer,
  created_at timestamptz DEFAULT now()
);

-- Add tier_id to loyalty_points if it doesn't exist
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'loyalty_points' AND column_name = 'tier_id'
  ) THEN
    ALTER TABLE loyalty_points ADD COLUMN tier_id uuid REFERENCES loyalty_tiers(id);
  END IF;
END $$;

-- Enable RLS
ALTER TABLE loyalty_tiers ENABLE ROW LEVEL SECURITY;
ALTER TABLE loyalty_rewards ENABLE ROW LEVEL SECURITY;

-- Loyalty Tiers Policies
CREATE POLICY "Anyone can view loyalty tiers"
  ON loyalty_tiers FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Admins can insert loyalty tiers"
  ON loyalty_tiers FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND auth.users.raw_user_meta_data->>'role' = 'admin'
    )
  );

CREATE POLICY "Admins can update loyalty tiers"
  ON loyalty_tiers FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND auth.users.raw_user_meta_data->>'role' = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND auth.users.raw_user_meta_data->>'role' = 'admin'
    )
  );

CREATE POLICY "Admins can delete loyalty tiers"
  ON loyalty_tiers FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND auth.users.raw_user_meta_data->>'role' = 'admin'
    )
  );

-- Loyalty Rewards Policies
CREATE POLICY "Anyone can view active rewards"
  ON loyalty_rewards FOR SELECT
  TO authenticated
  USING (active = true OR
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND auth.users.raw_user_meta_data->>'role' = 'admin'
    )
  );

CREATE POLICY "Admins can insert rewards"
  ON loyalty_rewards FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND auth.users.raw_user_meta_data->>'role' = 'admin'
    )
  );

CREATE POLICY "Admins can update rewards"
  ON loyalty_rewards FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND auth.users.raw_user_meta_data->>'role' = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND auth.users.raw_user_meta_data->>'role' = 'admin'
    )
  );

CREATE POLICY "Admins can delete rewards"
  ON loyalty_rewards FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND auth.users.raw_user_meta_data->>'role' = 'admin'
    )
  );

-- Insert default loyalty tiers
INSERT INTO loyalty_tiers (name, min_points, points_multiplier, discount_percentage) VALUES
  ('Bronze', 0, 1.0, 0),
  ('Silver', 1000, 1.25, 5),
  ('Gold', 5000, 1.5, 10),
  ('Platinum', 10000, 2.0, 15)
ON CONFLICT (name) DO NOTHING;

-- Insert sample rewards
INSERT INTO loyalty_rewards (name, description, points_cost, reward_type, reward_value, active) VALUES
  ('$5 Off Coupon', 'Get $5 off your next purchase', 500, 'discount', 5.00, true),
  ('$10 Off Coupon', 'Get $10 off your next purchase', 900, 'discount', 10.00, true),
  ('$25 Off Coupon', 'Get $25 off your next purchase', 2000, 'discount', 25.00, true),
  ('Free Shipping', 'Free shipping on your next order', 300, 'free_shipping', 0, true),
  ('$50 Gift Card', 'Redeem for a $50 gift card', 4000, 'voucher', 50.00, true)
ON CONFLICT DO NOTHING;