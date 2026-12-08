const express = require('express');
const rateLimit = require('express-rate-limit');
const { escape } = require('lodash');
const pool = require('../db');

const router = express.Router();

// List the catalogue
router.get('/', (req, res) => {
  pool.query('SELECT id, sku, name, price_paise FROM products', (err, rows) => {
    if (err) return res.status(500).send('Failed to load products');
    res.json(rows);
  });
});

// Search products by name
router.get('/search', rateLimit({
  windowMs: 60 * 1000,
  limit: 60,
  standardHeaders: true,
  legacyHeaders: false
}), (req, res) => {
  const q = req.query.q ?? '';
  pool.query('SELECT id, sku, name, price_paise FROM products WHERE name LIKE ?', ['%' + q + '%'], (err, rows) => {
    if (err) return res.status(500).send('Search failed');
    if (rows.length === 0) {
      return res.send('<p>No products found for <b>' + escape(q) + '</b></p>');
    }
    res.json(rows);
  });
});

module.exports = router;
