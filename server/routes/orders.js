const express = require('express');
const db = require('../db/database');
const { authRequired, adminRequired, optionalAuth } = require('../middleware/auth');

const router = express.Router();

// POST /api/orders - place an order (cart checkout)
// Works for both guests and logged-in users (optionalAuth)
router.post('/', optionalAuth, (req, res) => {
  const { customer_name, customer_phone, customer_location, items } = req.body;

  if (!customer_name || !customer_phone || !customer_location) {
    return res.status(400).json({ error: 'Name, phone, and location are required' });
  }
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Cart is empty' });
  }

  // Validate products and compute total server-side (don't trust client prices)
  let total = 0;
  const resolvedItems = [];
  for (const item of items) {
    const product = db.prepare('SELECT * FROM products WHERE id = ?').get(item.product_id);
    if (!product) {
      return res.status(400).json({ error: `Product ${item.product_id} not found` });
    }
    if (!product.in_stock) {
      return res.status(400).json({ error: `${product.name} is currently out of stock` });
    }
    const qty = Math.max(1, parseInt(item.quantity) || 1);
    if (qty > product.stock_qty) {
      return res.status(400).json({ error: `Only ${product.stock_qty} of ${product.name} available` });
    }
    total += product.price * qty;
    resolvedItems.push({ product, qty });
  }

  const userId = req.user ? req.user.id : null;

  const orderResult = db.prepare(`
    INSERT INTO orders (user_id, customer_name, customer_phone, customer_location, total, status, payment_status)
    VALUES (?, ?, ?, ?, ?, 'pending', 'unpaid')
  `).run(userId, customer_name, customer_phone, customer_location, total);

  const orderId = orderResult.lastInsertRowid;

  const insertItem = db.prepare(`
    INSERT INTO order_items (order_id, product_id, product_name, price, quantity)
    VALUES (?, ?, ?, ?, ?)
  `);
  const updateStock = db.prepare(`UPDATE products SET stock_qty = stock_qty - ? WHERE id = ?`);
  const setOutOfStock = db.prepare(`UPDATE products SET in_stock = 0 WHERE id = ? AND stock_qty <= 0`);

  for (const { product, qty } of resolvedItems) {
    insertItem.run(orderId, product.id, product.name, product.price, qty);
    updateStock.run(qty, product.id);
    setOutOfStock.run(product.id);
  }

  const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
  const orderItems = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(orderId);

  res.status(201).json({ order, items: orderItems });
});

// GET /api/orders/mine - logged-in customer's order history
router.get('/mine', authRequired, (req, res) => {
  const orders = db.prepare('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC').all(req.user.id);
  const itemsStmt = db.prepare('SELECT * FROM order_items WHERE order_id = ?');
  const withItems = orders.map(o => ({ ...o, items: itemsStmt.all(o.id) }));
  res.json({ orders: withItems });
});

// ===== ADMIN ROUTES =====

// GET /api/orders - all orders (admin only)
router.get('/', adminRequired, (req, res) => {
  const orders = db.prepare('SELECT * FROM orders ORDER BY created_at DESC').all();
  const itemsStmt = db.prepare('SELECT * FROM order_items WHERE order_id = ?');
  const withItems = orders.map(o => ({ ...o, items: itemsStmt.all(o.id) }));
  res.json({ orders: withItems });
});

// PATCH /api/orders/:id - update status / payment_status (admin only)
router.patch('/:id', adminRequired, (req, res) => {
  const existing = db.prepare('SELECT * FROM orders WHERE id = ?').get(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Order not found' });

  const { status, payment_status } = req.body;
  const validStatus = ['pending', 'paid', 'delivered', 'cancelled'];
  const validPayment = ['unpaid', 'paid'];

  if (status && !validStatus.includes(status)) {
    return res.status(400).json({ error: `status must be one of: ${validStatus.join(', ')}` });
  }
  if (payment_status && !validPayment.includes(payment_status)) {
    return res.status(400).json({ error: `payment_status must be one of: ${validPayment.join(', ')}` });
  }

  db.prepare('UPDATE orders SET status = ?, payment_status = ? WHERE id = ?').run(
    status ?? existing.status,
    payment_status ?? existing.payment_status,
    req.params.id
  );

  const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(req.params.id);
  res.json({ order });
});

module.exports = router;
