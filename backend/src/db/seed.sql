-- Seed Data for E-commerce Database
-- Admin password: admin123 | Customer password: customer123
-- Passwords are bcrypt hashed

-- Users (admin123 and customer123 hashed with bcrypt)
INSERT INTO users (name, email, password_hash, role) VALUES
  ('Admin User', 'admin@store.com', '$2b$10$PUn2m0i7XesnXcDQcdoI1uj.n29baZ1S4P4/9KJzW1c0AFLj1F.aC', 'admin'),
  ('Jane Customer', 'jane@example.com', '$2b$10$wc8.NKzu964SqX2sqqFnGOIoOPIeEpE7Fb/ya894JmEGo9fUIhpyi', 'customer')
ON CONFLICT (email) DO NOTHING;

-- Categories
INSERT INTO categories (name, slug) VALUES
  ('Electronics', 'electronics'),
  ('Clothing', 'clothing'),
  ('Home & Living', 'home-living')
ON CONFLICT (slug) DO NOTHING;

-- Products
INSERT INTO products (name, slug, description, price, stock_quantity, category_id, image_url) VALUES
  ('Wireless Noise-Cancelling Headphones', 'wireless-noise-cancelling-headphones', 'Premium over-ear headphones with active noise cancellation, 30-hour battery life, and studio-quality sound.', 299.99, 45, 1, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600'),
  ('Smart Watch Pro', 'smart-watch-pro', 'Advanced fitness tracking, heart rate monitoring, GPS, and 5-day battery life in a sleek titanium case.', 449.99, 30, 1, 'https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=600'),
  ('Portable Bluetooth Speaker', 'portable-bluetooth-speaker', 'Waterproof portable speaker with 360° sound, 20-hour playback, and built-in microphone.', 129.99, 60, 1, 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600'),
  ('Ultra-Slim Laptop Stand', 'ultra-slim-laptop-stand', 'Ergonomic aluminum laptop stand with adjustable height and angle. Compatible with all laptops up to 17 inches.', 79.99, 100, 1, 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600'),
  ('Cashmere Blend Overcoat', 'cashmere-blend-overcoat', 'Luxurious cashmere-wool blend overcoat with satin lining. Perfect for the modern professional.', 599.99, 15, 2, 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600'),
  ('Premium Cotton T-Shirt', 'premium-cotton-tshirt', 'Ultra-soft 100% organic Pima cotton t-shirt. Relaxed fit with reinforced seams.', 49.99, 200, 2, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600'),
  ('Tailored Slim-Fit Chinos', 'tailored-slim-fit-chinos', 'Modern slim-fit chinos in stretch cotton twill. Versatile enough for office or weekend.', 89.99, 80, 2, 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600'),
  ('Merino Wool Scarf', 'merino-wool-scarf', 'Soft merino wool scarf in a timeless herringbone pattern. Lightweight yet warm.', 69.99, 50, 2, 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=600'),
  ('Handcrafted Ceramic Vase', 'handcrafted-ceramic-vase', 'Artisan-made ceramic vase with organic curves and a matte glaze finish. A statement piece for any room.', 149.99, 25, 3, 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600'),
  ('Linen Throw Blanket', 'linen-throw-blanket', 'Stonewashed French linen throw blanket. Breathable, soft, and beautifully draped.', 119.99, 40, 3, 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600'),
  ('Aromatic Soy Candle Set', 'aromatic-soy-candle-set', 'Set of three hand-poured soy candles in amber, sandalwood, and vanilla. 50-hour burn time each.', 59.99, 70, 3, 'https://images.unsplash.com/photo-1602028915047-37269d1a73f7?w=600'),
  ('Minimalist Wall Clock', 'minimalist-wall-clock', 'Silent sweep movement wall clock in brushed brass. Clean Scandinavian design, 12-inch diameter.', 89.99, 35, 3, 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=600')
ON CONFLICT (slug) DO NOTHING;

-- Sample reviews
INSERT INTO reviews (user_id, product_id, rating, comment) VALUES
  (2, 1, 5, 'Incredible sound quality and the noise cancellation is top-notch. Best headphones I have ever owned.'),
  (2, 2, 4, 'Great smartwatch with excellent battery life. The fitness tracking is very accurate.'),
  (2, 5, 5, 'The quality of this overcoat is outstanding. Fits perfectly and looks very elegant.'),
  (2, 9, 5, 'Beautiful craftsmanship. This vase is a real conversation starter in my living room.'),
  (2, 11, 4, 'Love these candles! The scents are subtle and sophisticated. Great for relaxing evenings.');
