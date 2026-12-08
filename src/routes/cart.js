const express = require('express');
const _ = require('lodash');
const { calculateTotal } = require('../services/pricing');

const router = express.Router();
const carts = {};

// Add an item to a customer's cart
router.post('/:customerId/items', (req, res) => {
  const id = req.params.customerId;
  const cart = carts[id] || (carts[id] = { items: [] });
  cart.items.push(_.pick(req.body, ['sku', 'name', 'pricePaise', 'quantity']));
  res.json({ items: cart.items, totalPaise: calculateTotal(cart.items) });
});

// View a customer's cart
router.get('/:customerId', (req, res) => {
  const cart = carts[req.params.customerId] || { items: [] };
  res.json({ items: cart.items, totalPaise: calculateTotal(cart.items) });
});

module.exports = router;
