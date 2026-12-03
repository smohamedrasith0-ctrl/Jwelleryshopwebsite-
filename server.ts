import express from 'express';
import Database from 'better-sqlite3';
import path from 'path';
import cors from 'cors';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.resolve(__dirname, 'database.sqlite');
const db = new Database(dbPath);

// Initialize Database Tables
db.exec(`
  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT
  );

  CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    image TEXT,
    description TEXT
  );

  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    category_id INTEGER,
    metal_type TEXT,
    purity TEXT,
    weight_grams REAL,
    diamond_carat REAL DEFAULT 0,
    diamond_details TEXT,
    making_charges REAL DEFAULT 0,
    stone_charges REAL DEFAULT 0,
    fixed_price REAL DEFAULT 0,
    is_pricing_formula BOOLEAN DEFAULT 1,
    discount_price REAL DEFAULT 0,
    stock INTEGER DEFAULT 10,
    is_featured BOOLEAN DEFAULT 0,
    is_bestselling BOOLEAN DEFAULT 0,
    images TEXT, -- JSON array of image URLs
    sizes TEXT, -- JSON array of available sizes e.g. ["6", "7", "8"]
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT DEFAULT 'customer', -- 'customer' or 'admin'
    phone TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS addresses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    full_name TEXT,
    phone TEXT,
    address_line1 TEXT,
    city TEXT,
    state TEXT,
    pincode TEXT,
    is_default BOOLEAN DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_number TEXT UNIQUE,
    user_id INTEGER,
    customer_name TEXT,
    customer_email TEXT,
    customer_phone TEXT,
    shipping_address TEXT, -- JSON
    items TEXT, -- JSON array of ordered items
    subtotal REAL,
    tax REAL,
    shipping REAL,
    discount REAL,
    total REAL,
    payment_method TEXT,
    payment_status TEXT DEFAULT 'Paid',
    order_status TEXT DEFAULT 'Confirmed', -- Pending -> Confirmed -> Processing -> Shipped -> Delivered
    tracking_number TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS coupons (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT UNIQUE,
    discount_type TEXT, -- 'percentage' or 'fixed'
    discount_value REAL,
    min_order_value REAL DEFAULT 0,
    is_active BOOLEAN DEFAULT 1
  );

  CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER,
    user_id INTEGER,
    user_name TEXT,
    rating INTEGER,
    comment TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS cart (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    session_id TEXT,
    product_id INTEGER,
    quantity INTEGER DEFAULT 1,
    size TEXT,
    metal_purity TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS wishlist (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    product_id INTEGER,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS banners (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    subtitle TEXT,
    image_url TEXT,
    button_text TEXT,
    button_link TEXT,
    is_active BOOLEAN DEFAULT 1
  );
`);

// Seed default settings if empty
const settingsCount = db.prepare('SELECT COUNT(*) as count FROM settings').get() as { count: number };
if (settingsCount.count === 0) {
  const insertSetting = db.prepare('INSERT INTO settings (key, value) VALUES (?, ?)');
  insertSetting.run('gold_rate_24k', '7250');
  insertSetting.run('gold_rate_22k', '6650');
  insertSetting.run('gold_rate_18k', '5450');
  insertSetting.run('silver_rate', '920');
  insertSetting.run('gst_pct', '3');
  insertSetting.run('shipping_charge', '0');
  insertSetting.run('store_name', 'Aurelia Luxe');
  insertSetting.run('whatsapp', '+919876543210');
  insertSetting.run('support_email', 'concierge@aurelialuxe.com');
  insertSetting.run('banner_title', 'The Royal Heritage Collection');
  insertSetting.run('banner_subtitle', 'Exquisite 22K Gold & Certified VVS Diamonds crafted for eternity.');
  insertSetting.run('admin_password', 'admin123');
}

// Seed categories if empty
const categoriesCount = db.prepare('SELECT COUNT(*) as count FROM categories').get() as { count: number };
if (categoriesCount.count === 0) {
  const insertCat = db.prepare('INSERT INTO categories (name, slug, image, description) VALUES (?, ?, ?, ?)');
  const defaultCats = [
    ['Gold Jewellery', 'gold-jewellery', 'https://images.unsplash.com/photo-1611591475280-49658e3f9408?auto=format&fit=crop&q=80&w=800', 'Timeless 22K and 18K gold masterworks'],
    ['Diamond Jewellery', 'diamond-jewellery', 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800', 'Certified VVS solitaire and pave diamonds'],
    ['Silver Jewellery', 'silver-jewellery', 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800', 'Sterling 925 silver contemporary elegance'],
    ['Platinum Jewellery', 'platinum-jewellery', 'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&q=80&w=800', 'Pure platinum rings and bands for vows'],
    ['Gold Chains', 'gold-chains', 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&q=80&w=800', 'Handcrafted heavy and delicate gold chains'],
    ['Necklaces', 'necklaces', 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800', 'Statement bridal necklaces and choker sets'],
    ['Earrings', 'earrings', 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&q=80&w=800', 'Jhumkas, drops, studs, and chandeliers'],
    ['Rings', 'rings', 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800', 'Engagement rings, cocktail rings & bands'],
    ['Bangles & Bracelets', 'bangles-bracelets', 'https://images.unsplash.com/photo-1611591475280-49658e3f9408?auto=format&fit=crop&q=80&w=800', 'Traditional kadas and delicate tennis bracelets'],
    ['Wedding Jewellery', 'wedding-jewellery', 'https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?auto=format&fit=crop&q=80&w=800', 'Complete bridal sets for your special day'],
    ["Men's Jewellery", 'mens-jewellery', 'https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&q=80&w=800', 'Executive rings, chains, and bracelets for men'],
    ["Children's Jewellery", 'children-jewellery', 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800', 'Safe, gentle and delightful gold pieces for kids']
  ];
  for (const cat of defaultCats) {
    insertCat.run(cat[0], cat[1], cat[2], cat[3]);
  }
}

// Seed admin and customer accounts if empty
const usersCount = db.prepare('SELECT COUNT(*) as count FROM users').get() as { count: number };
if (usersCount.count === 0) {
  const insertUser = db.prepare('INSERT INTO users (name, email, password_hash, role, phone) VALUES (?, ?, ?, ?, ?)');
  insertUser.run('Aurelia Admin', 'admin@aurelialuxe.com', 'admin123', 'admin', '+919876543210');
  insertUser.run('Priya Sharma', 'priya@example.com', 'password123', 'customer', '+919811122233');
}

// Seed products if empty
const productsCount = db.prepare('SELECT COUNT(*) as count FROM products').get() as { count: number };
if (productsCount.count === 0) {
  const insertProd = db.prepare(`
    INSERT INTO products (name, slug, description, category_id, metal_type, purity, weight_grams, diamond_carat, diamond_details, making_charges, stone_charges, fixed_price, is_pricing_formula, discount_price, stock, is_featured, is_bestselling, images, sizes)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const sampleProducts = [
    [
      'Maharani Kundan Diamond Necklace Set',
      'maharani-kundan-diamond-necklace-set',
      'An exquisite masterpiece crafted in 22K yellow gold adorned with uncut polki diamonds, emerald drops, and intricate kundan setting.',
      6,
      'Gold',
      '22K',
      48.5,
      2.4,
      'VVS-EF Certified Polki & Emeralds',
      12000,
      8500,
      0,
      1,
      0,
      5,
      1,
      1,
      JSON.stringify([
        'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1611591475280-49658e3f9408?auto=format&fit=crop&q=80&w=800'
      ]),
      JSON.stringify(['Standard'])
    ],
    [
      'Solitaire Diamond Engagement Ring',
      'solitaire-diamond-engagement-ring',
      'A breathtaking 1.5 carat certified VVS1 solitaire diamond set in pure 18K white gold with pave shoulder diamonds.',
      8,
      'Diamond',
      '18K',
      4.2,
      1.5,
      'GIA Certified 1.5ct VVS1 Ex/Ex/Ex',
      4500,
      15000,
      0,
      1,
      0,
      8,
      1,
      1,
      JSON.stringify([
        'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&q=80&w=800'
      ]),
      JSON.stringify(['US 6', 'US 7', 'US 8', 'US 9'])
    ],
    [
      'Royal Antique Gold Bangles (Set of 4)',
      'royal-antique-gold-bangles',
      'Traditional Temple-inspired 22K gold kadas with detailed goddess motifs and antique matte finish.',
      9,
      'Gold',
      '22K',
      36.0,
      0,
      'None',
      8500,
      0,
      0,
      1,
      0,
      6,
      1,
      0,
      JSON.stringify([
        'https://images.unsplash.com/photo-1611591475280-49658e3f9408?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&q=80&w=800'
      ]),
      JSON.stringify(['2.4 (Medium)', '2.6 (Large)', '2.8 (Extra Large)'])
    ],
    [
      'Platinum Eternity Wedding Band',
      'platinum-eternity-wedding-band',
      'Channel set brilliant round diamonds spanning the entire circumference of a pure 950 platinum band.',
      4,
      'Platinum',
      'Platinum 950',
      6.8,
      0.75,
      'VS clarity round diamonds 0.75ct total',
      3000,
      7500,
      0,
      1,
      0,
      12,
      0,
      1,
      JSON.stringify([
        'https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800'
      ]),
      JSON.stringify(['US 6', 'US 7', 'US 8', 'US 10'])
    ],
    [
      'Cascading Diamond Chandelier Earrings',
      'cascading-diamond-chandelier-earrings',
      'Dazzling cluster and pear-cut diamonds cascading in floral motifs, set in 18K white gold.',
      7,
      'Diamond',
      '18K',
      12.5,
      1.8,
      '1.8ct VS-SI Diamond Clusters',
      5500,
      11000,
      0,
      1,
      0,
      4,
      1,
      0,
      JSON.stringify([
        'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800'
      ]),
      JSON.stringify(['Standard Push Back'])
    ],
    [
      'Imperial Heavy Gold Rope Chain',
      'imperial-heavy-gold-rope-chain',
      'Bold and sturdy 22K gold rope chain with supreme luster and lobster clasp. Ideal for pendants or solo wear.',
      5,
      'Gold',
      '22K',
      28.0,
      0,
      'None',
      4500,
      0,
      0,
      1,
      0,
      10,
      0,
      1,
      JSON.stringify([
        'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1611591475280-49658e3f9408?auto=format&fit=crop&q=80&w=800'
      ]),
      JSON.stringify(['20 inch', '22 inch', '24 inch'])
    ],
    [
      'Sterling Silver Cubic Zirconia Tennis Bracelet',
      'sterling-silver-cubic-zirconia-tennis-bracelet',
      'A classic line of dazzling precision-cut cubic zirconia stones set in rhodium-plated 925 sterling silver.',
      3,
      'Silver',
      '925 Sterling',
      16.0,
      0,
      'AAA Grade Zirconia',
      1200,
      400,
      4500,
      0,
      3999,
      15,
      0,
      0,
      JSON.stringify([
        'https://images.unsplash.com/photo-1611591475280-49658e3f9408?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=800'
      ]),
      JSON.stringify(['6.5 inch', '7.0 inch', '7.5 inch'])
    ],
    [
      'Men\'s Heavy Gold Signet Ring',
      'mens-heavy-gold-signet-ring',
      'Distinguished 22K gold executive signet ring with brushed finish and diamond accent.',
      11,
      'Gold',
      '22K',
      14.2,
      0.1,
      'Single Accent Diamond 0.1ct',
      2800,
      1200,
      0,
      1,
      0,
      7,
      0,
      0,
      JSON.stringify([
        'https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800'
      ]),
      JSON.stringify(['US 9', 'US 10', 'US 11', 'US 12'])
    ]
  ];

  for (const p of sampleProducts) {
    insertProd.run(p[0], p[1], p[2], p[3], p[4], p[5], p[6], p[7], p[8], p[9], p[10], p[11], p[12], p[13], p[14], p[15], p[16], p[17], p[18]);
  }
}

// Seed banners if empty
const bannersCount = db.prepare('SELECT COUNT(*) as count FROM banners').get() as { count: number };
if (bannersCount.count === 0) {
  const insertBanner = db.prepare('INSERT INTO banners (title, subtitle, image_url, button_text, button_link, is_active) VALUES (?, ?, ?, ?, ?, ?)');
  insertBanner.run(
    'The Royal Heritage Collection',
    'Exquisite 22K Gold & Certified VVS Diamonds crafted for eternity.',
    'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=1600',
    'Explore Collection',
    '/shop',
    1
  );
  insertBanner.run(
    'Bridal Splendor & Solitaires',
    'Begin your forever with world-class certified solitaire rings and bespoke wedding sets.',
    'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=1600',
    'Discover Bridal',
    '/category/wedding-jewellery',
    1
  );
}

// Seed coupons if empty
const couponsCount = db.prepare('SELECT COUNT(*) as count FROM coupons').get() as { count: number };
if (couponsCount.count === 0) {
  const insertCoupon = db.prepare('INSERT INTO coupons (code, discount_type, discount_value, min_order_value, is_active) VALUES (?, ?, ?, ?, ?)');
  insertCoupon.run('LUXE10', 'percentage', 10, 5000, 1);
  insertCoupon.run('WELCOME2000', 'fixed', 2000, 25000, 1);
}

const app = express();
app.use(cors());
app.use(express.json());

// Helper function to calculate product price based on live gold/silver rates
function calculateProductPrice(product: any, settings: Record<string, string>) {
  if (!product.is_pricing_formula || product.fixed_price === 0) {
    let rate = Number(settings.gold_rate_22k) || 6650;
    if (product.purity === '24K') rate = Number(settings.gold_rate_24k) || 7250;
    if (product.purity === '18K') rate = Number(settings.gold_rate_18k) || 5450;
    if (product.metal_type === 'Silver') rate = Number(settings.silver_rate) || 920;
    if (product.metal_type === 'Platinum') rate = 4500;

    const metalValue = (product.weight_grams || 0) * rate;
    const making = product.making_charges || 0;
    const stones = product.stone_charges || 0;
    const subtotal = metalValue + making + stones;
    const gstPct = Number(settings.gst_pct) || 3;
    const tax = subtotal * (gstPct / 100);
    const finalPrice = Math.round(subtotal + tax);
    return {
      metalValue: Math.round(metalValue),
      makingCharges: making,
      stoneCharges: stones,
      subtotal: Math.round(subtotal),
      tax: Math.round(tax),
      finalPrice
    };
  } else {
    const subtotal = product.fixed_price;
    const gstPct = Number(settings.gst_pct) || 3;
    const tax = subtotal * (gstPct / 100);
    const finalPrice = Math.round(subtotal + tax);
    return {
      metalValue: 0,
      makingCharges: 0,
      stoneCharges: 0,
      subtotal: Math.round(subtotal),
      tax: Math.round(tax),
      finalPrice
    };
  }
}

// API Routes
app.get('/api/settings', (req, res) => {
  const rows = db.prepare('SELECT key, value FROM settings').all() as { key: string; value: string }[];
  const settings: Record<string, string> = {};
  rows.forEach(r => settings[r.key] = r.value);
  res.json(settings);
});

app.put('/api/settings', (req, res) => {
  const updates = req.body;
  const updateStmt = db.prepare('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)');
  const transaction = db.transaction((data) => {
    for (const [key, value] of Object.entries(data)) {
      updateStmt.run(key, String(value));
    }
  });
  transaction(updates);
  res.json({ success: true, message: 'Settings updated successfully' });
});

app.get('/api/categories', (req, res) => {
  const cats = db.prepare('SELECT * FROM categories').all();
  res.json(cats);
});

app.post('/api/categories', (req, res) => {
  const { name, slug, image, description } = req.body;
  const stmt = db.prepare('INSERT INTO categories (name, slug, image, description) VALUES (?, ?, ?, ?)');
  const info = stmt.run(name, slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), image, description);
  res.json({ success: true, id: info.lastInsertRowid });
});

app.get('/api/products', (req, res) => {
  const { category, search, metal, featured, bestselling } = req.query;
  let query = 'SELECT * FROM products WHERE 1=1';
  const params: any[] = [];

  if (category) {
    query += ' AND category_id = (SELECT id FROM categories WHERE slug = ?)';
    params.push(category);
  }
  if (metal) {
    query += ' AND metal_type = ?';
    params.push(metal);
  }
  if (featured === 'true') {
    query += ' AND is_featured = 1';
  }
  if (bestselling === 'true') {
    query += ' AND is_bestselling = 1';
  }
  if (search) {
    query += ' AND (name LIKE ? OR description LIKE ?)';
    params.push(`%${search}%`, `%${search}%`);
  }

  const products = db.prepare(query).all(...params);
  const settingsRows = db.prepare('SELECT key, value FROM settings').all() as { key: string; value: string }[];
  const settings: Record<string, string> = {};
  settingsRows.forEach(r => settings[r.key] = r.value);

  const enriched = products.map((p: any) => {
    const pricing = calculateProductPrice(p, settings);
    return {
      ...p,
      images: JSON.parse(p.images || '[]'),
      sizes: JSON.parse(p.sizes || '[]'),
      pricing
    };
  });

  res.json(enriched);
});

app.get('/api/products/:id', (req, res) => {
  const idOrSlug = req.params.id;
  const isNumeric = /^\d+$/.test(idOrSlug);
  const query = isNumeric ? 'SELECT * FROM products WHERE id = ?' : 'SELECT * FROM products WHERE slug = ?';
  const product = db.prepare(query).get(idOrSlug) as any;

  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  const settingsRows = db.prepare('SELECT key, value FROM settings').all() as { key: string; value: string }[];
  const settings: Record<string, string> = {};
  settingsRows.forEach(r => settings[r.key] = r.value);

  const pricing = calculateProductPrice(product, settings);
  const reviews = db.prepare('SELECT * FROM reviews WHERE product_id = ? ORDER BY id DESC').all(product.id);

  res.json({
    ...product,
    images: JSON.parse(product.images || '[]'),
    sizes: JSON.parse(product.sizes || '[]'),
    pricing,
    reviews
  });
});

app.post('/api/products', (req, res) => {
  const {
    name, slug, description, category_id, metal_type, purity, weight_grams,
    diamond_carat, diamond_details, making_charges, stone_charges, fixed_price,
    is_pricing_formula, discount_price, stock, is_featured, is_bestselling, images, sizes
  } = req.body;

  const productSlug = slug || name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const stmt = db.prepare(`
    INSERT INTO products (name, slug, description, category_id, metal_type, purity, weight_grams, diamond_carat, diamond_details, making_charges, stone_charges, fixed_price, is_pricing_formula, discount_price, stock, is_featured, is_bestselling, images, sizes)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const info = stmt.run(
    name, productSlug, description, category_id, metal_type, purity, weight_grams || 0,
    diamond_carat || 0, diamond_details || '', making_charges || 0, stone_charges || 0,
    fixed_price || 0, is_pricing_formula !== undefined ? is_pricing_formula : 1,
    discount_price || 0, stock || 10, is_featured ? 1 : 0, is_bestselling ? 1 : 0,
    JSON.stringify(images || []), JSON.stringify(sizes || ['Standard'])
  );

  res.json({ success: true, id: info.lastInsertRowid });
});

app.put('/api/products/:id', (req, res) => {
  const id = req.params.id;
  const {
    name, slug, description, category_id, metal_type, purity, weight_grams,
    diamond_carat, diamond_details, making_charges, stone_charges, fixed_price,
    is_pricing_formula, discount_price, stock, is_featured, is_bestselling, images, sizes
  } = req.body;

  const stmt = db.prepare(`
    UPDATE products SET
      name = ?, slug = ?, description = ?, category_id = ?, metal_type = ?, purity = ?,
      weight_grams = ?, diamond_carat = ?, diamond_details = ?, making_charges = ?,
      stone_charges = ?, fixed_price = ?, is_pricing_formula = ?, discount_price = ?,
      stock = ?, is_featured = ?, is_bestselling = ?, images = ?, sizes = ?
    WHERE id = ?
  `);

  stmt.run(
    name, slug, description, category_id, metal_type, purity, weight_grams,
    diamond_carat, diamond_details, making_charges, stone_charges, fixed_price,
    is_pricing_formula, discount_price, stock, is_featured ? 1 : 0, is_bestselling ? 1 : 0,
    JSON.stringify(images || []), JSON.stringify(sizes || []), id
  );

  res.json({ success: true, message: 'Product updated successfully' });
});

app.delete('/api/products/:id', (req, res) => {
  const id = req.params.id;
  console.log(`[DELETE /api/products/${id}] Request received`);
  try {
    const transaction = db.transaction((prodId) => {
      db.prepare('DELETE FROM products WHERE id = ?').run(prodId);
      db.prepare('DELETE FROM reviews WHERE product_id = ?').run(prodId);
      db.prepare('DELETE FROM cart WHERE product_id = ?').run(prodId);
      db.prepare('DELETE FROM wishlist WHERE product_id = ?').run(prodId);
    });
    transaction(id);
    console.log(`[DELETE /api/products/${id}] Successfully deleted product and relations`);
    res.json({ success: true, message: 'Product permanently deleted' });
  } catch (err: any) {
    console.error(`[DELETE /api/products/${id}] Error:`, err);
    res.status(500).json({ error: err.message || 'Failed to delete product' });
  }
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = db.prepare('SELECT * FROM users WHERE email = ? AND password_hash = ?').get(email, password) as any;
  if (!user) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }
  res.json({
    success: true,
    user: { id: user.id, name: user.name, email: user.email, role: user.role, phone: user.phone }
  });
});

app.post('/api/auth/register', (req, res) => {
  const { name, email, password, phone } = req.body;
  try {
    const stmt = db.prepare('INSERT INTO users (name, email, password_hash, role, phone) VALUES (?, ?, ?, ?, ?)');
    const info = stmt.run(name, email, password, 'customer', phone || '');
    const user = { id: info.lastInsertRowid, name, email, role: 'customer', phone };
    res.json({ success: true, user });
  } catch (err: any) {
    res.status(400).json({ error: 'Email already registered or invalid details' });
  }
});

app.get('/api/orders', (req, res) => {
  const { userId, email } = req.query;
  let query = 'SELECT * FROM orders WHERE 1=1';
  const params: any[] = [];
  if (userId) {
    query += ' AND user_id = ?';
    params.push(userId);
  } else if (email) {
    query += ' AND customer_email = ?';
    params.push(email);
  }
  query += ' ORDER BY id DESC';
  const orders = db.prepare(query).all(...params);
  const parsed = orders.map((o: any) => ({
    ...o,
    shipping_address: JSON.parse(o.shipping_address || '{}'),
    items: JSON.parse(o.items || '[]')
  }));
  res.json(parsed);
});

// Admin get all orders
app.get('/api/admin/orders', (req, res) => {
  const orders = db.prepare('SELECT * FROM orders ORDER BY id DESC').all();
  const parsed = orders.map((o: any) => ({
    ...o,
    shipping_address: JSON.parse(o.shipping_address || '{}'),
    items: JSON.parse(o.items || '[]')
  }));
  res.json(parsed);
});

app.post('/api/orders', (req, res) => {
  const {
    userId, customerName, customerEmail, customerPhone, shippingAddress,
    items, subtotal, tax, shipping, discount, total, paymentMethod
  } = req.body;

  const orderNumber = 'AL-' + Math.floor(100000 + Math.random() * 900000);
  const stmt = db.prepare(`
    INSERT INTO orders (order_number, user_id, customer_name, customer_email, customer_phone, shipping_address, items, subtotal, tax, shipping, discount, total, payment_method, payment_status, order_status, tracking_number)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const tracking = 'TRK-' + Math.floor(10000000 + Math.random() * 90000000);
  const info = stmt.run(
    orderNumber, userId || null, customerName, customerEmail, customerPhone || '',
    JSON.stringify(shippingAddress || {}), JSON.stringify(items || []),
    subtotal, tax, shipping || 0, discount || 0, total,
    paymentMethod || 'Online UPI/Card', 'Paid', 'Confirmed', tracking
  );

  for (const item of (items || [])) {
    if (item.id) {
      db.prepare('UPDATE products SET stock = MAX(0, stock - ?) WHERE id = ?').run(item.quantity || 1, item.id);
    }
  }

  res.json({
    success: true,
    orderId: info.lastInsertRowid,
    orderNumber,
    trackingNumber: tracking
  });
});

app.put('/api/orders/:id/status', (req, res) => {
  const orderId = req.params.id;
  const { orderStatus, trackingNumber } = req.body;
  if (trackingNumber) {
    db.prepare('UPDATE orders SET order_status = ?, tracking_number = ? WHERE id = ?').run(orderStatus, trackingNumber, orderId);
  } else {
    db.prepare('UPDATE orders SET order_status = ? WHERE id = ?').run(orderStatus, orderId);
  }
  res.json({ success: true, message: 'Order status updated' });
});

app.get('/api/admin/stats', (req, res) => {
  const totalSalesQuery = db.prepare("SELECT SUM(total) as total FROM orders WHERE payment_status = 'Paid'").get() as any;
  const totalOrdersQuery = db.prepare('SELECT COUNT(*) as count FROM orders').get() as any;
  const totalCustomersQuery = db.prepare("SELECT COUNT(*) as count FROM users WHERE role = 'customer'").get() as any;
  const totalProductsQuery = db.prepare('SELECT COUNT(*) as count FROM products').get() as any;
  const pendingOrdersQuery = db.prepare("SELECT COUNT(*) as count FROM orders WHERE order_status IN ('Pending', 'Confirmed', 'Processing')").get() as any;
  const lowStockQuery = db.prepare('SELECT COUNT(*) as count FROM products WHERE stock <= 3').get() as any;

  res.json({
    totalSales: totalSalesQuery?.total || 0,
    totalOrders: totalOrdersQuery?.count || 0,
    totalCustomers: totalCustomersQuery?.count || 0,
    totalProducts: totalProductsQuery?.count || 0,
    pendingOrders: pendingOrdersQuery?.count || 0,
    lowStockProducts: lowStockQuery?.count || 0
  });
});

app.get('/api/admin/customers', (req, res) => {
  const customers = db.prepare("SELECT id, name, email, phone, role, created_at FROM users WHERE role = 'customer' ORDER BY id DESC").all();
  res.json(customers);
});

app.get('/api/banners', (req, res) => {
  const banners = db.prepare('SELECT * FROM banners WHERE is_active = 1').all();
  res.json(banners);
});

app.post('/api/coupons/verify', (req, res) => {
  const { code, orderAmount } = req.body;
  const coupon = db.prepare('SELECT * FROM coupons WHERE code = ? AND is_active = 1').get(code) as any;
  if (!coupon) {
    return res.status(404).json({ error: 'Invalid coupon code' });
  }
  if (orderAmount < coupon.min_order_value) {
    return res.status(400).json({ error: `Minimum order value for this coupon is ₹${coupon.min_order_value}` });
  }

  let discountAmount = 0;
  if (coupon.discount_type === 'percentage') {
    discountAmount = (orderAmount * coupon.discount_value) / 100;
  } else {
    discountAmount = coupon.discount_value;
  }

  res.json({
    success: true,
    code: coupon.code,
    discountType: coupon.discount_type,
    discountValue: coupon.discount_value,
    discountAmount: Math.round(discountAmount)
  });
});

app.post('/api/products/:id/reviews', (req, res) => {
  const productId = req.params.id;
  const { userId, userName, rating, comment } = req.body;
  db.prepare('INSERT INTO reviews (product_id, user_id, user_name, rating, comment) VALUES (?, ?, ?, ?, ?)').run(
    productId, userId || null, userName || 'Verified Buyer', rating || 5, comment || ''
  );
  res.json({ success: true, message: 'Review added successfully' });
});

// API 404 handler to ensure API calls never return HTML index.html
app.all('/api/*', (req, res) => {
  res.status(404).json({ error: `API endpoint not found: ${req.method} ${req.originalUrl}` });
});

// Setup Vite middleware in development
async function startServer() {
  const PORT = 3000;

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Aurelia Luxe luxury server running at http://localhost:${PORT}`);
  });
}

startServer();
