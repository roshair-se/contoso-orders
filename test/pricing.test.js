const test = require('node:test');
const assert = require('node:assert');
const { calculateTotal } = require('../src/services/pricing');

test('adds 18% GST without a loyalty discount for non-loyalty orders', () => {
  const total = calculateTotal(
    [{ sku: 'TEA-250', name: 'Assam tea 250g', pricePaise: 10000, quantity: 2 }],
    { loyaltyMember: false }
  );
  assert.strictEqual(total, 23600);
});

test('applies the loyalty discount once before GST', () => {
  const total = calculateTotal(
    [{ sku: 'TEA-250', name: 'Assam tea 250g', pricePaise: 10000, quantity: 2 }],
    { loyaltyMember: true }
  );
  assert.strictEqual(total, 22420);
});

test('an empty cart costs nothing', () => {
  assert.strictEqual(calculateTotal([]), 0);
});
