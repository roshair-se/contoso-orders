const test = require('node:test');
const assert = require('node:assert');
const { calculateTotal } = require('../src/services/pricing');

test('adds 18% GST to the subtotal', () => {
  const total = calculateTotal([{ sku: 'TEA-250', name: 'Assam tea 250g', pricePaise: 10000, quantity: 2 }]);
  assert.strictEqual(total, 23600);
});

test('an empty cart costs nothing', () => {
  assert.strictEqual(calculateTotal([]), 0);
});

test('an item with zero quantity costs nothing', () => {
  assert.strictEqual(calculateTotal([{ pricePaise: 10000, quantity: 0 }]), 0);
});

test('an item with missing quantity defaults to one unit', () => {
  assert.strictEqual(calculateTotal([{ pricePaise: 10000 }]), 11800);
});
