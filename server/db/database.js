const { DatabaseSync } = require('node:sqlite');
const path = require('path');
const fs = require('fs');
const bcrypt = require('bcryptjs');

// On Railway, mount a volume at /app/data and set DATA_DIR=/app/data
// Locally, defaults to server/db/
const DATA_DIR = process.env.DATA_DIR || __dirname;
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

const DB_PATH = path.join(DATA_DIR, 'pure.db');
const db = new DatabaseSync(DB_PATH);

db.exec(`
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'customer', -- 'customer' | 'admin'
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  category TEXT NOT NULL, -- 'coffee' | 'matcha' | 'granola'
  description TEXT,
  price REAL NOT NULL,
  image_emoji TEXT DEFAULT '☕',
  image_url TEXT,
  in_stock INTEGER NOT NULL DEFAULT 1,
  stock_qty INTEGER NOT NULL DEFAULT 100,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_location TEXT NOT NULL,
  total REAL NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending', -- pending | paid | delivered | cancelled
  payment_status TEXT NOT NULL DEFAULT 'unpaid', -- unpaid | paid
  created_at TEXT DEFAULT (datetime('now')),
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS order_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  order_id INTEGER NOT NULL,
  product_id INTEGER NOT NULL,
  product_name TEXT NOT NULL,
  price REAL NOT NULL,
  quantity INTEGER NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id),
  FOREIGN KEY (product_id) REFERENCES products(id)
);
`);

// Migration: add image_url column if missing (for existing databases)
const cols = db.prepare("PRAGMA table_info(products)").all();
if (!cols.some(c => c.name === 'image_url')) {
  db.exec('ALTER TABLE products ADD COLUMN image_url TEXT');
}

// Seed admin user if none exists
const adminCount = db.prepare(`SELECT COUNT(*) as c FROM users WHERE role = 'admin'`).get();
if (adminCount.c === 0) {
  const hash = bcrypt.hashSync('admin123', 10);
  db.prepare(`INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, 'admin')`)
    .run('Admin', 'admin@pure.om', hash);
  console.log('Seeded admin user: admin@pure.om / admin123');
}

// Seed products if none exist
const productCount = db.prepare(`SELECT COUNT(*) as c FROM products`).get();
if (productCount.c === 0) {
  const seed = db.prepare(`
    INSERT INTO products (name, category, description, price, image_emoji, in_stock, stock_qty)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  const items = [
    ['Pure Original', 'coffee', 'A medium roast with notes of cocoa, brown sugar, and a clean finish.', 2.5, '☕', 1, 50],
    ['Pure Dark Roast', 'coffee', 'Bold and full-bodied, with deep notes of dark chocolate and toasted nuts.', 2.8, '☕', 1, 50],
    ['Cold Brew Bag (100ml)', 'coffee', 'Smooth, low-acid cold brew concentrate. Ready to pour over ice.', 1.2, '🧃', 1, 80],
    ['Espresso Beans (250g)', 'coffee', 'Whole beans roasted for espresso — syrupy body, balanced acidity.', 5.5, '☕', 1, 30],
    ['Filter Roast (250g)', 'coffee', 'Light-medium roast suited for pour-over and drip — bright and floral.', 5.0, '☕', 1, 30],
    ['Coffee Sampler Set', 'coffee', 'Three 100g bags — Original, Dark Roast, and Filter Roast.', 7.0, '🎁', 1, 20],
    ['Ceremonial Matcha', 'matcha', 'Stone-ground, vivid green, with a smooth umami finish.', 3.8, '🍵', 1, 40],
    ['Culinary Matcha', 'matcha', 'A slightly bolder grade, ideal for lattes, baking, and recipes.', 2.9, '🍵', 1, 40],
    ['Matcha Cold Brew Bag (100ml)', 'matcha', 'Pre-mixed matcha cold brew — vivid, refreshing, ready to pour.', 1.5, '🧃', 1, 60],
    ['Matcha Whisk & Bowl Set', 'matcha', 'A traditional bamboo whisk paired with a hand-finished ceramic bowl.', 9.5, '🎋', 1, 15],
    ['Matcha Latte Mix', 'matcha', 'Pre-blended with a touch of natural sweetness — just add milk.', 3.2, '🍵', 1, 35],
    ['Matcha Sampler Set', 'matcha', 'Small portions of Ceremonial, Culinary, and Latte Mix.', 8.0, '🎁', 1, 20],
    ['Classic Honey Granola', 'granola', 'Oats, honey, almonds, and a touch of cinnamon — baked until golden.', 3.0, '🥣', 1, 45],
    ['Dark Chocolate Granola', 'granola', 'Toasted oats with dark chocolate chunks and roasted hazelnuts.', 3.5, '🥣', 1, 40],
    ['Matcha Granola', 'granola', 'A green-tea twist on our classic, with white chocolate and pistachio.', 3.8, '🥣', 1, 25],
    ['Granola Sampler Pack', 'granola', 'Three small bags — Honey, Dark Chocolate, and Matcha.', 6.5, '🎁', 1, 15],
  ];
  for (const item of items) seed.run(...item);
  console.log('Seeded products');
}

module.exports = db;
