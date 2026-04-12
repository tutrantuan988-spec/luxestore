-- Seed 30 premium products for LuxeStore
-- Categories: Watches, Accessories, Bags, Jewelry

-- Clear existing data (optional, for fresh start)
-- TRUNCATE products CASCADE;

-- Insert Watches (10 products)
INSERT INTO products (name, description, price, category, image_url, stock, featured, rating, reviews_count) VALUES
('Chronograph Elite', 'Swiss-made automatic chronograph with sapphire crystal and leather strap. Water resistant to 100m.', 2499.00, 'watches', 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800', 15, true, 4.8, 127),
('Minimalist Steel', 'Ultra-thin stainless steel watch with Japanese movement. Perfect for everyday elegance.', 899.00, 'watches', 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=800', 24, true, 4.9, 203),
('Diver Pro', 'Professional diving watch with 300m water resistance. Luminous hands and unidirectional bezel.', 1899.00, 'watches', 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=800', 8, false, 4.7, 89),
('Gold Heritage', 'Vintage-inspired gold-plated watch with Roman numerals. Limited edition.', 3299.00, 'watches', 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=800', 5, true, 4.9, 156),
('Sport Titanium', 'Lightweight titanium sports watch with GPS and heart rate monitor.', 1599.00, 'watches', 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800', 18, false, 4.6, 94),
('Classic Leather', 'Timeless design with genuine Italian leather strap and Swiss quartz movement.', 1299.00, 'watches', 'https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=800', 22, false, 4.8, 178),
('Moonphase Master', 'Sophisticated moonphase complication with exhibition caseback.', 4599.00, 'watches', 'https://images.unsplash.com/photo-1622434641406-a158123450f9?w=800', 3, false, 5.0, 67),
('Pilot Navigator', 'Aviation-inspired watch with large crown and luminous markers.', 1799.00, 'watches', 'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=800', 12, false, 4.7, 112),
('Rose Gold Elegance', 'Feminine rose gold watch with diamond hour markers.', 2899.00, 'watches', 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=800', 9, false, 4.9, 145),
('Smart Hybrid', 'Hybrid smartwatch combining classic design with modern technology.', 999.00, 'watches', 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800', 28, false, 4.5, 201);

-- Insert Accessories (8 products)
INSERT INTO products (name, description, price, category, image_url, stock, featured, rating, reviews_count) VALUES
('Leather Wallet', 'Handcrafted full-grain leather wallet with RFID protection. 8 card slots.', 189.00, 'accessories', 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=800', 45, false, 4.7, 234),
('Silk Tie Collection', 'Premium Italian silk tie with hand-rolled edges. Available in 5 colors.', 129.00, 'accessories', 'https://images.unsplash.com/photo-1589756823695-278bc8356c60?w=800', 67, false, 4.6, 156),
('Cufflinks Set', 'Sterling silver cufflinks with onyx stone. Comes in luxury gift box.', 249.00, 'accessories', 'https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=800', 32, false, 4.8, 89),
('Sunglasses Aviator', 'Polarized aviator sunglasses with titanium frame. UV400 protection.', 399.00, 'accessories', 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800', 28, true, 4.9, 312),
('Leather Belt', 'Reversible leather belt with brushed steel buckle. Black and brown.', 159.00, 'accessories', 'https://images.unsplash.com/photo-1624222247344-550fb60583bb?w=800', 54, false, 4.7, 178),
('Pocket Square', 'Hand-rolled silk pocket square. Multiple patterns available.', 79.00, 'accessories', 'https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?w=800', 89, false, 4.5, 92),
('Key Holder', 'Compact leather key holder with 6 hooks. Minimalist design.', 99.00, 'accessories', 'https://images.unsplash.com/photo-1582719471137-c3967ffb1c42?w=800', 76, false, 4.6, 145),
('Card Holder', 'Slim aluminum card holder with carbon fiber inlay. Holds 12 cards.', 149.00, 'accessories', 'https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?w=800', 43, false, 4.8, 267);

-- Insert Bags (7 products)
INSERT INTO products (name, description, price, category, image_url, stock, featured, rating, reviews_count) VALUES
('Leather Briefcase', 'Full-grain leather briefcase with laptop compartment. Fits 15" laptop.', 899.00, 'bags', 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800', 18, true, 4.9, 189),
('Weekender Duffle', 'Canvas and leather weekender bag. Perfect for short trips.', 549.00, 'bags', 'https://images.unsplash.com/photo-1547949003-9792a18a2601?w=800', 25, false, 4.7, 134),
('Backpack Pro', 'Premium leather backpack with USB charging port. Water-resistant.', 699.00, 'bags', 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800', 31, false, 4.8, 201),
('Messenger Bag', 'Vintage-style canvas messenger bag with leather trim.', 399.00, 'bags', 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800', 22, false, 4.6, 156),
('Tote Luxury', 'Structured leather tote with gold hardware. Multiple compartments.', 799.00, 'bags', 'https://images.unsplash.com/photo-1564422170194-896b89110ef8?w=800', 14, false, 4.9, 178),
('Crossbody Mini', 'Compact crossbody bag in premium leather. Perfect for essentials.', 449.00, 'bags', 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=800', 36, false, 4.7, 223),
('Travel Carry-On', 'Hard-shell carry-on luggage with 360° spinner wheels.', 599.00, 'bags', 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=800', 19, false, 4.8, 167);

-- Insert Jewelry (5 products)
INSERT INTO products (name, description, price, category, image_url, stock, featured, rating, reviews_count) VALUES
('Silver Chain Necklace', 'Sterling silver chain necklace. 20 inch length. Hypoallergenic.', 299.00, 'jewelry', 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800', 42, false, 4.8, 234),
('Gold Ring Band', '14K gold wedding band with brushed finish. Available in multiple sizes.', 899.00, 'jewelry', 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800', 27, false, 4.9, 189),
('Diamond Studs', '0.5 carat diamond stud earrings in white gold setting.', 1899.00, 'jewelry', 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800', 15, true, 5.0, 156),
('Leather Bracelet', 'Braided leather bracelet with sterling silver clasp.', 149.00, 'jewelry', 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800', 58, false, 4.6, 267),
('Pearl Necklace', 'Freshwater pearl necklace with 14K gold clasp. 18 inch strand.', 699.00, 'jewelry', 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800', 23, false, 4.9, 201);

-- Verify insertion
SELECT 
  category,
  COUNT(*) as product_count,
  AVG(price) as avg_price,
  SUM(stock) as total_stock
FROM products
GROUP BY category
ORDER BY category;
