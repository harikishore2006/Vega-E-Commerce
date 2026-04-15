-- ==========================================
-- VEGA PREMIUM HARVEST - SUPABASE SETUP SQL
-- ==========================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. CREATE ALL TABLES
-- Users Table (extends Supabase auth)
CREATE TABLE IF NOT EXISTS public.users (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  name TEXT,
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Products Table
CREATE TABLE IF NOT EXISTS public.products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  price_per_kg NUMERIC NOT NULL,
  category TEXT,
  image_url TEXT,
  stock INTEGER DEFAULT 0,
  is_organic BOOLEAN DEFAULT false,
  type TEXT,
  description TEXT,
  origin TEXT,
  nutrients TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Cart Table
CREATE TABLE IF NOT EXISTS public.cart (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  product_id TEXT REFERENCES products(id) ON DELETE CASCADE,
  quantity DECIMAL(10,2) NOT NULL DEFAULT 1,
  UNIQUE(user_id, product_id)
);

-- Addresses Table
CREATE TABLE IF NOT EXISTS public.addresses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  mobile TEXT NOT NULL,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  pincode TEXT NOT NULL,
  is_default BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Orders Table
CREATE TABLE IF NOT EXISTS public.orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  total_amount NUMERIC NOT NULL,
  status TEXT DEFAULT 'pending',
  items JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Order Items Table
CREATE TABLE IF NOT EXISTS public.order_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id TEXT REFERENCES products(id),
  quantity DECIMAL(10,2) NOT NULL,
  price DECIMAL(10,2) NOT NULL
);


-- 3. ENABLE ROW LEVEL SECURITY (RLS)
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cart ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;


-- 4. ALLOW ALL PERMISSIONS (PUBLIC ACCESS FOR TESTING)
-- Users
CREATE POLICY "Allow all actions on users" ON public.users FOR ALL USING (true) WITH CHECK (true);

-- Products
CREATE POLICY "Allow all actions on products" ON public.products FOR ALL USING (true) WITH CHECK (true);

-- Cart
CREATE POLICY "Allow all actions on cart" ON public.cart FOR ALL USING (true) WITH CHECK (true);

-- Addresses
CREATE POLICY "Allow all actions on addresses" ON public.addresses FOR ALL USING (true) WITH CHECK (true);

-- Orders
CREATE POLICY "Allow all actions on orders" ON public.orders FOR ALL USING (true) WITH CHECK (true);

-- Order Items
CREATE POLICY "Allow all actions on order items" ON public.order_items FOR ALL USING (true) WITH CHECK (true);


-- 5. SEED PREMIUM PRODUCT DATA
INSERT INTO public.products (id, name, price_per_kg, category, type, image_url, stock, is_organic, description, origin, nutrients)
VALUES 
  ('1', 'Heritage Tomato', 45, 'Vegetables', 'Vegetables', 'https://images.unsplash.com/photo-1518977676601-b53f02ac6d31?q=80&w=1000&auto=format&fit=crop', 100, true, 'Sun-ripened heritage tomatoes with a perfect balance of sweetness and acidity.', 'Himachal Pradesh, India', ARRAY['Vitamin C', 'Lycopene', 'Potassium']),
  ('2', 'Crimson Red Onion', 35, 'Roots', 'Root Vegetables', 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?q=80&w=1000&auto=format&fit=crop', 150, false, 'Crisp and pungent red onions, essential for every culinary masterpiece.', 'Maharashtra, India', ARRAY['Quercetin', 'Chromium', 'Vitamin C']),
  ('3', 'Garden Fresh Potato', 28, 'Roots', 'Root Vegetables', 'https://images.unsplash.com/photo-1518977676601-b53f02ac6d31?q=80&w=1000&auto=format&fit=crop', 200, true, 'Versatile, earthy potatoes perfect for roasting, mashing, or frying.', 'Punjab, India', ARRAY['Vitamin B6', 'Fiber', 'Magnesium']),
  ('4', 'Crown Broccoli', 135, 'Green', 'Leafy Greens', 'https://images.unsplash.com/photo-1584270354949-c26b0d5b4a0c?q=80&w=1000&auto=format&fit=crop', 80, true, 'Premium broccoli crowns, packed with vitamins and a satisfying crunch.', 'Ooty, India', ARRAY['Vitamin K', 'Folate', 'Fiber']),
  ('5', 'Organic Nantes Carrot', 55, 'Roots', 'Root Vegetables', 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?q=80&w=1000&auto=format&fit=crop', 120, true, 'Sweet and slender carrots, locally grown using sustainable organic methods.', 'Nilgiris, India', ARRAY['Beta-carotene', 'Vitamin K1', 'Biotin']),
  ('7', 'Baby Spinach', 60, 'Leafy', 'Leafy Greens', 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?q=80&w=1000&auto=format&fit=crop', 50, true, 'Tender baby spinach leaves, rich in iron and perfect for healthy smoothies.', 'Maharashtra, India', ARRAY['Iron', 'Calcium', 'Vitamin A']),
  ('8', 'Purple Eggplant', 70, 'Vegetables', 'Vegetables', 'https://images.unsplash.com/photo-1574316071802-0d684efa7bf5?q=80&w=1000&auto=format&fit=crop', 60, true, 'Glossy purple eggplants with a meaty texture, ideal for global cuisines.', 'Andhra Pradesh, India', ARRAY['Manganese', 'Folate', 'Fiber']),
  ('9', 'Fresh Garlic', 240, 'Herbs', 'Daily Essentials', 'https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?q=80&w=1000&auto=format&fit=crop', 40, true, 'Aromatic and pungent garlic bulbs to elevate any dish''s flavor profile.', 'Madhya Pradesh, India', ARRAY['Manganese', 'Vitamin B6', 'Vitamin C']),
  ('10', 'English Cucumber', 50, 'Salads', 'Daily Essentials', 'https://images.unsplash.com/photo-1449300079323-02e209d9d02e?q=80&w=1000&auto=format&fit=crop', 100, false, 'Cool and hydrating cucumbers with thin skin and minimal seeds.', 'Karnataka, India', ARRAY['Vitamin K', 'Potassium', 'Vitamin C']),
  ('11', 'Snowy Cauliflower', 110, 'Green', 'Vegetables', 'https://images.unsplash.com/photo-1568584711075-3d021a7c3ec3?q=80&w=1000&auto=format&fit=crop', 70, true, 'Fresh, white cauliflower florets, a versatile low-carb favorite.', 'Haryana, India', ARRAY['Vitamin C', 'Vitamin K', 'Folate']),
  ('12', 'Zesty Lemon', 180, 'Essentials', 'Daily Essentials', 'https://images.unsplash.com/photo-1585059895316-1e6383693512?q=80&w=1000&auto=format&fit=crop', 100, true, 'Juicy, bright lemons to add a burst of freshness to your meals.', 'Gujarat, India', ARRAY['Vitamin C', 'Soluble Fiber', 'Citric Acid']),
  ('13', 'Organic Honeycrisp Apple', 280, 'Fruits', 'Organic Fruits', 'https://images.unsplash.com/photo-1560806887-1e4807db0dfc?q=80&w=1000&auto=format&fit=crop', 50, true, 'Extraordinarily crisp and sweet apples, the ultimate healthy snack.', 'Kashmir, India', ARRAY['Fiber', 'Vitamin C', 'Antioxidants']),
  ('14', 'Alphonso Mango', 450, 'Fruits', 'Organic Fruits', 'https://images.unsplash.com/photo-1553279768-865429fa0078?q=80&w=1000&auto=format&fit=crop', 30, true, 'The ''King of Mangoes'' – rich, creamy, and intensely aromatic.', 'Ratnagiri, India', ARRAY['Vitamin A', 'Vitamin C', 'Potassium']),
  ('15', 'Fresh Ginger Root', 320, 'Herbs', 'Daily Essentials', 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?q=80&w=1000&auto=format&fit=crop', 45, true, 'Pungent and spicy ginger, perfect for teas, curries, and health elixirs.', 'Kerala, India', ARRAY['Gingerol', 'Magnesium', 'Vitamin C'])
ON CONFLICT (id) DO UPDATE SET 
  name = EXCLUDED.name,
  price_per_kg = EXCLUDED.price_per_kg,
  category = EXCLUDED.category,
  type = EXCLUDED.type,
  image_url = EXCLUDED.image_url,
  is_organic = EXCLUDED.is_organic,
  description = EXCLUDED.description,
  origin = EXCLUDED.origin,
  nutrients = EXCLUDED.nutrients;
