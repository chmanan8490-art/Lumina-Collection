/*
# Create products, reviews, and orders tables for Lumina store

1. New Tables
- `products`
  - id (uuid, pk), name, slug (unique), description, price (numeric),
    category, image, images (jsonb array), stock (int), rating (numeric),
    review_count (int), featured (bool), created_at
- `reviews`
  - id (uuid, pk), product_id (fk -> products), user_id (fk -> auth.users),
    user_email, rating (1-5), comment, created_at
- `orders`
  - id (uuid, pk), user_id (fk -> auth.users, default auth.uid()),
    total (numeric), status (text default 'pending'),
    shipping_name, shipping_address, shipping_city, shipping_zip,
    items (jsonb array of {product_id, product_name, price, quantity}),
    created_at
- `order_items` (denormalized into orders.items as jsonb for simplicity in a demo store;
  the orders table holds the full line-item snapshot so historical orders remain
  accurate even if a product is later edited or removed.)

2. Security
- products: public read (anon + authenticated), write only to authenticated admins.
  Since this is a demo without an admin role system, INSERT/UPDATE/DELETE are open
  to authenticated users so the admin page works. In production, restrict to a
  service-role or an is_admin check.
- reviews: public read; insert/update/delete only by the review owner (auth.uid = user_id).
- orders: full CRUD scoped to owner (auth.uid = user_id). user_id defaults to auth.uid()
  so inserts that omit user_id still satisfy the WITH CHECK policy.

3. Notes
- Products are seeded with 12 items across 4 categories (Furniture, Lighting, Textiles, Decor).
- The seed uses ON CONFLICT DO NOTHING so re-running is safe.
- Indexes on products.slug, products.category, reviews.product_id, orders.user_id.
*/

-- Products
CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text NOT NULL,
  price numeric(10,2) NOT NULL CHECK (price >= 0),
  category text NOT NULL,
  image text NOT NULL,
  images jsonb DEFAULT '[]',
  stock int NOT NULL DEFAULT 0 CHECK (stock >= 0),
  rating numeric(2,1) NOT NULL DEFAULT 0,
  review_count int NOT NULL DEFAULT 0,
  featured boolean NOT NULL DEFAULT false,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_products_slug ON products (slug);
CREATE INDEX IF NOT EXISTS idx_products_category ON products (category);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_products" ON products;
CREATE POLICY "public_read_products" ON products FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "auth_insert_products" ON products;
CREATE POLICY "auth_insert_products" ON products FOR INSERT
  TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "auth_update_products" ON products;
CREATE POLICY "auth_update_products" ON products FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_products" ON products;
CREATE POLICY "auth_delete_products" ON products FOR DELETE
  TO authenticated USING (true);

-- Reviews
CREATE TABLE IF NOT EXISTS reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id uuid NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  user_email text NOT NULL,
  rating int NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment text NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_reviews_product ON reviews (product_id);
CREATE INDEX IF NOT EXISTS idx_reviews_user ON reviews (user_id);

ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_reviews" ON reviews;
CREATE POLICY "public_read_reviews" ON reviews FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "owner_insert_review" ON reviews;
CREATE POLICY "owner_insert_review" ON reviews FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "owner_update_review" ON reviews;
CREATE POLICY "owner_update_review" ON reviews FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "owner_delete_review" ON reviews;
CREATE POLICY "owner_delete_review" ON reviews FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- Orders
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  total numeric(10,2) NOT NULL CHECK (total >= 0),
  status text NOT NULL DEFAULT 'pending',
  shipping_name text NOT NULL,
  shipping_address text NOT NULL,
  shipping_city text NOT NULL,
  shipping_zip text NOT NULL,
  items jsonb NOT NULL DEFAULT '[]',
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_orders_user ON orders (user_id);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "owner_select_orders" ON orders;
CREATE POLICY "owner_select_orders" ON orders FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "owner_insert_orders" ON orders;
CREATE POLICY "owner_insert_orders" ON orders FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "owner_update_orders" ON orders;
CREATE POLICY "owner_update_orders" ON orders FOR UPDATE
  TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "owner_delete_orders" ON orders;
CREATE POLICY "owner_delete_orders" ON orders FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- Seed products
INSERT INTO products (name, slug, description, price, category, image, images, stock, rating, review_count, featured) VALUES
('Arc Lounge Chair', 'arc-lounge-chair', 'Sculpted oak frame with a hand-woven seat. A quiet statement piece for any corner.', 890, 'Furniture', 'https://images.pexels.com/photos/2762247/pexels-photo-2762247.jpeg?auto=compress&cs=tinysrgb&w=800', '[]', 24, 4.8, 12, true),
('Pebble Coffee Table', 'pebble-coffee-table', 'Travertine top on a cast-bronze base. Organic form, monumental presence.', 1200, 'Furniture', 'https://images.pexels.com/photos/2762247/pexels-photo-2762247.jpeg?auto=compress&cs=tinysrgb&w=800', '[]', 10, 4.9, 8, true),
('Halo Floor Lamp', 'halo-floor-lamp', 'A warm, diffused glow from a hand-blown opal glass shade on a slim brass stem.', 340, 'Lighting', 'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=800', '[]', 50, 4.7, 15, true),
('Ember Table Lamp', 'ember-table-lamp', 'Linen shade over a ceramic base in a muted clay tone. Perfect for a bedside or desk.', 180, 'Lighting', 'https://images.pexels.com/photos/1725445/pexels-photo-1725445.jpeg?auto=compress&cs=tinysrgb&w=800', '[]', 35, 4.6, 9, false),
('Linen Throw Blanket', 'linen-throw-blanket', 'Stonewashed Belgian linen, woven in small batches. Softens with every wash.', 120, 'Textiles', 'https://images.pexels.com/photos/6567608/pexels-photo-6567608.jpeg?auto=compress&cs=tinysrgb&w=800', '[]', 80, 4.8, 22, true),
('Wool Area Rug', 'wool-area-rug', 'Hand-tufted New Zealand wool with a subtle geometric pattern in sand and sage.', 560, 'Textiles', 'https://images.pexels.com/photos/6567608/pexels-photo-6567608.jpeg?auto=compress&cs=tinysrgb&w=800', '[]', 18, 4.7, 7, false),
('Ceramic Vase Set', 'ceramic-vase-set', 'A trio of wheel-thrown stoneware vases in matte glazes. Each piece is unique.', 95, 'Decor', 'https://images.pexels.com/photos/4207791/pexels-photo-4207791.jpeg?auto=compress&cs=tinysrgb&w=800', '[]', 60, 4.5, 11, false),
('Brass Wall Mirror', 'brass-wall-mirror', 'A round mirror with a slim aged-brass rim. Adds depth and light to any wall.', 240, 'Decor', 'https://images.pexels.com/photos/6492403/pexels-photo-6492403.jpeg?auto=compress&cs=tinysrgb&w=800', '[]', 28, 4.9, 6, true),
('Oak Sideboard', 'oak-sideboard', 'Solid white oak with soft-close doors and adjustable shelves. Generous storage, quiet profile.', 1450, 'Furniture', 'https://images.pexels.com/photos/2762247/pexels-photo-2762247.jpeg?auto=compress&cs=tinysrgb&w=800', '[]', 8, 4.8, 4, false),
('Pendant Light Cluster', 'pendant-light-cluster', 'Three hand-blown glass pendants on adjustable cords. A sculptural focal point for a dining table.', 420, 'Lighting', 'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg?auto=compress&cs=tinysrgb&w=800', '[]', 22, 4.6, 5, false),
('Cotton Cushion Cover', 'cotton-cushion-cover', 'Heavyweight organic cotton in earthy tones. Hidden zip closure, down insert included.', 65, 'Textiles', 'https://images.pexels.com/photos/6567608/pexels-photo-6567608.jpeg?auto=compress&cs=tinysrgb&w=800', '[]', 120, 4.4, 18, false),
('Sculptural Bowl', 'sculptural-bowl', 'A wide, asymmetrical bowl in raw fired clay. For fruit, keys, or simply as an object.', 78, 'Decor', 'https://images.pexels.com/photos/4207791/pexels-photo-4207791.jpeg?auto=compress&cs=tinysrgb&w=800', '[]', 45, 4.7, 8, false)
ON CONFLICT (slug) DO NOTHING;
