const test = require('node:test');
const assert = require('node:assert');
const { pointsFor, tierFor } = require('../src/services/loyalty');

test('awards one point per Rs 100 on weekdays', () => {
  const wednesday = new Date(2026, 11, 9);
  assert.strictEqual(pointsFor(1230000, wednesday), 123);
});

test('doubles points at weekends', () => {
  const saturday = new Date(2026, 11, 12);
  assert.strictEqual(pointsFor(1000000, saturday), 200);
});

test('caps points at 500 per order', () => {
  const saturday = new Date(2026, 11, 12);
  assert.strictEqual(pointsFor(3000000, saturday), 500);
});

test('uses the bronze and silver tier boundary', () => {
  assert.strictEqual(tierFor(999), 'bronze');
  assert.strictEqual(tierFor(1000), 'silver');
});

test('uses the silver and gold tier boundary', () => {
  assert.strictEqual(tierFor(4999), 'silver');
  assert.strictEqual(tierFor(5000), 'gold');
});
