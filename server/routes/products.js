const express = require('express');
const db = require('../db/database');
const { adminRequired } = require('../middleware/auth');

const router = express.Router();

const VALID_CATEGORIES = ['coffee', 'matcha', 'granola'];

// GET /api/products - list all products (public). Supports ?category= filter
router.get('/', (req, res) => {
  const { category, includeOutOfStock } = req.query;
  let query = 'SELECT * FROM products';
  const params = [];
  const conditions = [];

  if (category && VALID_CATEGORIES.includes(category)) {
    conditions.push('category = ?');
    params.push(category);
  }

  if (conditions.length) query += ' WHERE ' + conditions.join(' AND ');
  query += ' ORDER BY category, name';

  const products = db.prepare(query).all(...params);
  res.json({ products });
});

// GET /api/products/:id - single product
router.get('/:id', (req, res) => {
  const product = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json({ product });
});

// ===== ADMIN ROUTES =====

// POST /api/products - create a product (admin only)
router.post('/', adminRequired, (req, res) => {
  const { name, category, description, price, image_emoji, image_url, in_stock, stock_qty } = req.body;

  if (!name || !category || price == null) {
    return res.status(400).json({ error: 'Name, category, and price are required' });
  }
  if (!VALID_CATEGORIES.includes(category)) {
    return res.status(400).json({ error: `Category must be one of: ${VALID_CATEGORIES.join(', ')}` });
  }
  if (typeof price !== 'number' || price < 0) {
    return res.status(400).json({ error: 'Price must be a non-negative number' });
  }

  const result = db.prepare(`
    INSERT INTO products (name, category, description, price, image_emoji, image_url, in_stock, stock_qty)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    name,
    category,
    description || '',
    price,
    image_emoji || '☕',
    image_url || null,
    in_stock === undefined ? 1 : (in_stock ? 1 : 0),
    stock_qty == null ? 0 : stock_qty
  );

  const product = db.prepare('SELECT * FROM products WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json({ product });
});

// PUT /api/products/:id - update a product (admin only)
router.put('/:id', adminRequired, (req, res) => {
  const existing = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Product not found' });

  const { name, category, description, price, image_emoji, image_url, in_stock, stock_qty } = req.body;

  if (category && !VALID_CATEGORIES.includes(category)) {
    return res.status(400).json({ error: `Category must be one of: ${VALID_CATEGORIES.join(', ')}` });
  }
  if (price != null && (typeof price !== 'number' || price < 0)) {
    return res.status(400).json({ error: 'Price must be a non-negative number' });
  }

  db.prepare(`
    UPDATE products SET
      name = ?, category = ?, description = ?, price = ?,
      image_emoji = ?, image_url = ?, in_stock = ?, stock_qty = ?
    WHERE id = ?
  `).run(
    name ?? existing.name,
    category ?? existing.category,
    description ?? existing.description,
    price ?? existing.price,
    image_emoji ?? existing.image_emoji,
    image_url === undefined ? existing.image_url : image_url,
    in_stock === undefined ? existing.in_stock : (in_stock ? 1 : 0),
    stock_qty ?? existing.stock_qty,
    req.params.id
  );

  const product = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id);
  res.json({ product });
});

// PATCH /api/products/:id/stock - quick toggle in/out of stock (admin only)
router.patch('/:id/stock', adminRequired, (req, res) => {
  const existing = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Product not found' });

  const { in_stock } = req.body;
  if (in_stock === undefined) {
    return res.status(400).json({ error: 'in_stock (boolean) is required' });
  }

  db.prepare('UPDATE products SET in_stock = ? WHERE id = ?').run(in_stock ? 1 : 0, req.params.id);
  const product = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id);
  res.json({ product });
});

// DELETE /api/products/:id - delete a product (admin only)
router.delete('/:id', adminRequired, (req, res) => {
  const existing = db.prepare('SELECT * FROM products WHERE id = ?').get(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Product not found' });

  db.prepare('DELETE FROM products WHERE id = ?').run(req.params.id);
  res.json({ success: true });
});

module.exports = router;
