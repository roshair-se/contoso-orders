const test = require('node:test');
const assert = require('node:assert');
const { pointsFor, tierFor } = require('../src/services/loyalty');

test('awards regular points on weekdays', () => {
  assert.strictEqual(pointsFor(25000, new Date(2026, 11, 21)), 2);
});

test('awards double points at weekends', () => {
  assert.strictEqual(pointsFor(25000, new Date(2026, 11, 20)), 4);
});

test('caps points at 500 per order', () => {
  assert.strictEqual(pointsFor(3000000, new Date(2026, 11, 20)), 500);
});

test('returns bronze below the silver boundary', () => {
  assert.strictEqual(tierFor(999), 'bronze');
});

test('returns silver from 1,000 points to below the gold boundary', () => {
  assert.strictEqual(tierFor(1000), 'silver');
  assert.strictEqual(tierFor(4999), 'silver');
});

test('returns gold at the gold boundary', () => {
  assert.strictEqual(tierFor(5000), 'gold');
});
