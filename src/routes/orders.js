const express = require('express');
const { rateLimit } = require('express-rate-limit');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');
const pool = require('../db');
const { calculateTotal } = require('../services/pricing');

const router = express.Router();
const INVOICE_DIR = path.join(__dirname, '..', '..', 'invoices');
const invoiceDownloadLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: true,
  legacyHeaders: false,
});

// Place an order
router.post('/', (req, res) => {
  const { customerId, items, loyaltyMember } = req.body;
  const total = calculateTotal(items, { loyaltyMember });
  const ref = new Buffer(customerId + ':' + Date.now()).toString('base64');
  pool.query(
    'INSERT INTO orders (ref, customer_id, total_paise) VALUES (?, ?, ?)',
    [ref, customerId, total],
    (err) => {
      if (err) return res.status(500).send('Order failed');
      res.status(201).json({ ref, totalPaise: total });
    }
  );
});

// Download an invoice
router.get('/invoices/:file', invoiceDownloadLimiter, (req, res) => {
  fs.readFile(path.join(INVOICE_DIR, req.params.file), (err, data) => {
    if (err) return res.status(404).send('Invoice not found');
    res.type('application/pdf').send(data);
  });
});

// Export a customer's invoices as a zip archive
router.post('/export', (req, res) => {
  const customer = req.body.customer;
  exec('zip -r /tmp/export-' + customer + '.zip ' + INVOICE_DIR + '/' + customer, (err) => {
    if (err) return res.status(500).send('Export failed');
    res.send('Export ready');
  });
});

// After checkout, send the shopper back to where they came from
router.get('/done', (req, res) => {
  res.redirect(req.query.returnUrl);
});

module.exports = router;
