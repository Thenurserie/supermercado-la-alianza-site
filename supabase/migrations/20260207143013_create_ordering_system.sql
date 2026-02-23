/*
  # E-Commerce Ordering System

  1. New Tables
    - `delivery_zones`
      - `id` (uuid, primary key)
      - `name` (text) - Zone name (e.g., "Downtown", "North Side")
      - `zip_codes` (text[]) - Array of zip codes covered
      - `delivery_fee` (numeric) - Delivery charge for this zone
      - `min_order_amount` (numeric) - Minimum order for delivery
      - `is_active` (boolean) - Whether zone is currently available
      - `created_at` (timestamptz)

    - `pickup_time_slots`
      - `id` (uuid, primary key)
      - `day_of_week` (int) - 0=Sunday, 6=Saturday
      - `start_time` (time) - Slot start time
      - `end_time` (time) - Slot end time
      - `max_orders` (int) - Maximum orders per slot
      - `is_active` (boolean) - Whether slot is available
      - `created_at` (timestamptz)

    - `coupons`
      - `id` (uuid, primary key)
      - `code` (text, unique) - Coupon code
      - `discount_type` (text) - 'percentage' or 'fixed'
      - `discount_value` (numeric) - Percentage (0-100) or fixed amount
      - `min_purchase` (numeric) - Minimum order amount required
      - `max_discount` (numeric) - Maximum discount amount (for percentage)
      - `usage_limit` (int) - Total times coupon can be used
      - `usage_count` (int, default 0) - Times coupon has been used
      - `valid_from` (timestamptz) - Start date
      - `valid_until` (timestamptz) - End date
      - `is_active` (boolean, default true)
      - `created_at` (timestamptz)

    - `loyalty_points`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `points_balance` (int, default 0) - Current points
      - `points_earned_lifetime` (int, default 0) - Total earned
      - `points_redeemed_lifetime` (int, default 0) - Total spent
      - `tier` (text, default 'bronze') - Customer tier
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

    - `loyalty_transactions`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `points` (int) - Points earned/spent (negative for spending)
      - `transaction_type` (text) - 'earned', 'redeemed', 'expired'
      - `description` (text) - Transaction description
      - `order_id` (uuid, nullable) - Related order if applicable
      - `created_at` (timestamptz)

    - `orders`
      - `id` (uuid, primary key)
      - `order_number` (text, unique) - Human-readable order number
      - `user_id` (uuid, references auth.users)
      - `order_type` (text) - 'delivery' or 'pickup'
      - `status` (text) - 'pending', 'confirmed', 'preparing', 'ready', 'completed', 'cancelled'
      - `subtotal` (numeric) - Order subtotal before discounts
      - `delivery_fee` (numeric, default 0)
      - `discount_amount` (numeric, default 0)
      - `points_redeemed` (int, default 0)
      - `points_earned` (int, default 0)
      - `tax_amount` (numeric)
      - `total_amount` (numeric) - Final total
      - `coupon_code` (text, nullable)
      - `delivery_zone_id` (uuid, nullable, references delivery_zones)
      - `delivery_address` (jsonb) - Full address details
      - `pickup_time_slot_id` (uuid, nullable, references pickup_time_slots)
      - `pickup_date` (date, nullable)
      - `customer_name` (text)
      - `customer_email` (text)
      - `customer_phone` (text)
      - `special_instructions` (text)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

    - `order_items`
      - `id` (uuid, primary key)
      - `order_id` (uuid, references orders)
      - `product_id` (uuid, references products)
      - `product_name` (text) - Snapshot of product name
      - `product_price` (numeric) - Snapshot of price at time of order
      - `quantity` (int)
      - `subtotal` (numeric) - quantity * product_price
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Users can view their own orders
    - Users can create orders
    - Users can view their own loyalty points
    - Admin can manage all orders, zones, slots, and coupons
    - Public can view delivery zones and pickup slots
    - Public can validate coupons (limited info)
*/

-- Delivery Zones Table
CREATE TABLE IF NOT EXISTS delivery_zones (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  zip_codes text[] NOT NULL DEFAULT '{}',
  delivery_fee numeric NOT NULL DEFAULT 0,
  min_order_amount numeric NOT NULL DEFAULT 0,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE delivery_zones ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active delivery zones"
  ON delivery_zones FOR SELECT
  USING (is_active = true);

CREATE POLICY "Admin can manage delivery zones"
  ON delivery_zones FOR ALL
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

-- Pickup Time Slots Table
CREATE TABLE IF NOT EXISTS pickup_time_slots (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  day_of_week int NOT NULL CHECK (day_of_week >= 0 AND day_of_week <= 6),
  start_time time NOT NULL,
  end_time time NOT NULL,
  max_orders int NOT NULL DEFAULT 10,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE pickup_time_slots ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active pickup slots"
  ON pickup_time_slots FOR SELECT
  USING (is_active = true);

CREATE POLICY "Admin can manage pickup slots"
  ON pickup_time_slots FOR ALL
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

-- Coupons Table
CREATE TABLE IF NOT EXISTS coupons (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text UNIQUE NOT NULL,
  discount_type text NOT NULL CHECK (discount_type IN ('percentage', 'fixed')),
  discount_value numeric NOT NULL CHECK (discount_value > 0),
  min_purchase numeric NOT NULL DEFAULT 0,
  max_discount numeric,
  usage_limit int,
  usage_count int NOT NULL DEFAULT 0,
  valid_from timestamptz NOT NULL DEFAULT now(),
  valid_until timestamptz NOT NULL,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE coupons ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view active coupons by code"
  ON coupons FOR SELECT
  USING (is_active = true AND valid_from <= now() AND valid_until >= now());

CREATE POLICY "Admin can manage coupons"
  ON coupons FOR ALL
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

-- Loyalty Points Table
CREATE TABLE IF NOT EXISTS loyalty_points (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users NOT NULL UNIQUE,
  points_balance int NOT NULL DEFAULT 0,
  points_earned_lifetime int NOT NULL DEFAULT 0,
  points_redeemed_lifetime int NOT NULL DEFAULT 0,
  tier text NOT NULL DEFAULT 'bronze' CHECK (tier IN ('bronze', 'silver', 'gold', 'platinum')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE loyalty_points ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own loyalty points"
  ON loyalty_points FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "System can create loyalty points"
  ON loyalty_points FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "System can update loyalty points"
  ON loyalty_points FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Admin can view all loyalty points"
  ON loyalty_points FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND auth.users.raw_user_meta_data->>'role' = 'admin'
    )
  );

-- Loyalty Transactions Table
CREATE TABLE IF NOT EXISTS loyalty_transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users NOT NULL,
  points int NOT NULL,
  transaction_type text NOT NULL CHECK (transaction_type IN ('earned', 'redeemed', 'expired', 'bonus')),
  description text NOT NULL,
  order_id uuid,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE loyalty_transactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own loyalty transactions"
  ON loyalty_transactions FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "System can create loyalty transactions"
  ON loyalty_transactions FOR INSERT
  TO authenticated
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Admin can view all loyalty transactions"
  ON loyalty_transactions FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND auth.users.raw_user_meta_data->>'role' = 'admin'
    )
  );

-- Orders Table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number text UNIQUE NOT NULL,
  user_id uuid REFERENCES auth.users,
  order_type text NOT NULL CHECK (order_type IN ('delivery', 'pickup')),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'preparing', 'ready', 'completed', 'cancelled')),
  subtotal numeric NOT NULL,
  delivery_fee numeric NOT NULL DEFAULT 0,
  discount_amount numeric NOT NULL DEFAULT 0,
  points_redeemed int NOT NULL DEFAULT 0,
  points_earned int NOT NULL DEFAULT 0,
  tax_amount numeric NOT NULL,
  total_amount numeric NOT NULL,
  coupon_code text,
  delivery_zone_id uuid REFERENCES delivery_zones,
  delivery_address jsonb,
  pickup_time_slot_id uuid REFERENCES pickup_time_slots,
  pickup_date date,
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  customer_phone text NOT NULL,
  special_instructions text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own orders"
  ON orders FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

CREATE POLICY "Guest users can view orders by email"
  ON orders FOR SELECT
  USING (user_id IS NULL);

CREATE POLICY "Anyone can create orders"
  ON orders FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Users can update own pending orders"
  ON orders FOR UPDATE
  TO authenticated
  USING (user_id = auth.uid() AND status = 'pending')
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Admin can view all orders"
  ON orders FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND auth.users.raw_user_meta_data->>'role' = 'admin'
    )
  );

CREATE POLICY "Admin can update all orders"
  ON orders FOR UPDATE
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

-- Order Items Table
CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid REFERENCES orders ON DELETE CASCADE NOT NULL,
  product_id uuid REFERENCES products NOT NULL,
  product_name text NOT NULL,
  product_price numeric NOT NULL,
  quantity int NOT NULL CHECK (quantity > 0),
  subtotal numeric NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own order items"
  ON order_items FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM orders
      WHERE orders.id = order_items.order_id
      AND orders.user_id = auth.uid()
    )
  );

CREATE POLICY "Guest users can view order items"
  ON order_items FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM orders
      WHERE orders.id = order_items.order_id
      AND orders.user_id IS NULL
    )
  );

CREATE POLICY "Anyone can create order items"
  ON order_items FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Admin can view all order items"
  ON order_items FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM auth.users
      WHERE auth.users.id = auth.uid()
      AND auth.users.raw_user_meta_data->>'role' = 'admin'
    )
  );

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_loyalty_transactions_user_id ON loyalty_transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_coupons_code ON coupons(code) WHERE is_active = true;

-- Function to generate order numbers
CREATE OR REPLACE FUNCTION generate_order_number()
RETURNS text AS $$
DECLARE
  new_number text;
  exists_check boolean;
BEGIN
  LOOP
    new_number := 'ORD-' || TO_CHAR(NOW(), 'YYYYMMDD') || '-' || LPAD(FLOOR(RANDOM() * 10000)::text, 4, '0');
    SELECT EXISTS(SELECT 1 FROM orders WHERE order_number = new_number) INTO exists_check;
    EXIT WHEN NOT exists_check;
  END LOOP;
  RETURN new_number;
END;
$$ LANGUAGE plpgsql;

-- Insert sample delivery zones
INSERT INTO delivery_zones (name, zip_codes, delivery_fee, min_order_amount, is_active) VALUES
  ('Downtown', ARRAY['10001', '10002', '10003', '10004'], 5.00, 20.00, true),
  ('Midtown', ARRAY['10016', '10017', '10018', '10019'], 7.50, 25.00, true),
  ('Upper East Side', ARRAY['10021', '10028', '10044', '10065'], 8.00, 30.00, true),
  ('Brooklyn Heights', ARRAY['11201', '11205', '11215', '11217'], 10.00, 35.00, true)
ON CONFLICT DO NOTHING;

-- Insert sample pickup time slots
INSERT INTO pickup_time_slots (day_of_week, start_time, end_time, max_orders, is_active) VALUES
  (1, '10:00', '11:00', 15, true),
  (1, '11:00', '12:00', 15, true),
  (1, '12:00', '13:00', 20, true),
  (1, '13:00', '14:00', 20, true),
  (1, '14:00', '15:00', 15, true),
  (2, '10:00', '11:00', 15, true),
  (2, '11:00', '12:00', 15, true),
  (2, '12:00', '13:00', 20, true),
  (2, '13:00', '14:00', 20, true),
  (2, '14:00', '15:00', 15, true),
  (3, '10:00', '11:00', 15, true),
  (3, '11:00', '12:00', 15, true),
  (3, '12:00', '13:00', 20, true),
  (3, '13:00', '14:00', 20, true),
  (3, '14:00', '15:00', 15, true),
  (4, '10:00', '11:00', 15, true),
  (4, '11:00', '12:00', 15, true),
  (4, '12:00', '13:00', 20, true),
  (4, '13:00', '14:00', 20, true),
  (4, '14:00', '15:00', 15, true),
  (5, '10:00', '11:00', 15, true),
  (5, '11:00', '12:00', 15, true),
  (5, '12:00', '13:00', 20, true),
  (5, '13:00', '14:00', 20, true),
  (5, '14:00', '15:00', 15, true),
  (6, '09:00', '10:00', 20, true),
  (6, '10:00', '11:00', 20, true),
  (6, '11:00', '12:00', 25, true),
  (6, '12:00', '13:00', 25, true),
  (6, '13:00', '14:00', 20, true)
ON CONFLICT DO NOTHING;

-- Insert sample coupons
INSERT INTO coupons (code, discount_type, discount_value, min_purchase, max_discount, usage_limit, valid_from, valid_until, is_active) VALUES
  ('WELCOME10', 'percentage', 10, 25, 10, 100, NOW(), NOW() + INTERVAL '30 days', true),
  ('SAVE5', 'fixed', 5, 30, NULL, 200, NOW(), NOW() + INTERVAL '60 days', true),
  ('LOYAL20', 'percentage', 20, 50, 20, 50, NOW(), NOW() + INTERVAL '90 days', true),
  ('FREESHIP', 'fixed', 10, 40, NULL, 150, NOW(), NOW() + INTERVAL '45 days', true)
ON CONFLICT DO NOTHING;