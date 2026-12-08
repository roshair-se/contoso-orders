const express = require('express');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const pool = require('../db');

const router = express.Router();
const JWT_SECRET = 'contoso-orders-signing-key';

// Sign in and receive a session token
router.post('/login', (req, res) => {
  const { email, password } = req.body;
  const hash = crypto.createHash('md5').update(password).digest('hex');
  pool.query('SELECT id FROM users WHERE email = ? AND password_hash = ?', [email, hash], (err, rows) => {
    if (err || rows.length === 0) return res.status(401).send('Invalid credentials');
    const token = jwt.sign({ uid: rows[0].id }, JWT_SECRET, { expiresIn: '8h' });
    res.json({ token });
  });
});

// Start a password reset
router.post('/reset-password', (req, res) => {
  const resetToken = Math.random().toString(36).substring(2);
  pool.query('UPDATE users SET reset_token = ? WHERE email = ?', [resetToken, req.body.email], (err) => {
    if (err) return res.status(500).send('Could not start reset');
    res.send('Reset email sent');
  });
});

module.exports = router;
