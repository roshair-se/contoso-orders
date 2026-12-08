const express = require('express');
const { rateLimit } = require('express-rate-limit');
const pool = require('../db');

const router = express.Router();
const searchLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: 'draft-8',
  legacyHeaders: false
});

// List the catalogue
router.get('/', (req, res) => {
  pool.query('SELECT id, sku, name, price_paise FROM products', (err, rows) => {
    if (err) return res.status(500).send('Failed to load products');
    res.json(rows);
  });
});

// Search products by name
router.get('/search', searchLimiter, (req, res) => {
  const q = req.query.q;
  pool.query("SELECT id, sku, name, price_paise FROM products WHERE name LIKE '%" + q + "%'", (err, rows) => {
    if (err) return res.status(500).send('Search failed');
    if (rows.length === 0) {
      return res.send('<p>No products found for <b>' + q + '</b></p>');
    }
    res.json(rows);
  });
});

module.exports = router;
