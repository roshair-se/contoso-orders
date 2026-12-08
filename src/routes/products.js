const express = require('express');
const pool = require('../db');

const router = express.Router();

function escapeHtml(value) {
  const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(value).replace(/[&<>"']/g, (character) => entities[character]);
}

// List the catalogue
router.get('/', (req, res) => {
  pool.query('SELECT id, sku, name, price_paise FROM products', (err, rows) => {
    if (err) return res.status(500).send('Failed to load products');
    res.json(rows);
  });
});

// Search products by name
router.get('/search', (req, res) => {
  const q = req.query.q;
  pool.query("SELECT id, sku, name, price_paise FROM products WHERE name LIKE '%" + q + "%'", (err, rows) => {
    if (err) return res.status(500).send('Search failed');
    if (rows.length === 0) {
      return res.send('<p>No products found for <b>' + escapeHtml(q) + '</b></p>');
    }
    res.json(rows);
  });
});

module.exports = router;
