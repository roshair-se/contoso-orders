const test = require('node:test');
const assert = require('node:assert');
const { pointsFor, tierFor } = require('../src/services/loyalty');

test('calculates weekday points from the amount spent', () => {
  assert.strictEqual(pointsFor(1234500, new Date(2026, 11, 9)), 123);
});

test('doubles points at weekends', () => {
  assert.strictEqual(pointsFor(1234500, new Date(2026, 11, 12)), 246);
});

test('caps points at 500 per order', () => {
  assert.strictEqual(pointsFor(3000000, new Date(2026, 11, 12)), 500);
});

test('assigns bronze below 1,000 lifetime points', () => {
  assert.strictEqual(tierFor(999), 'bronze');
});

test('assigns silver from 1,000 through 4,999 lifetime points', () => {
  assert.strictEqual(tierFor(1000), 'silver');
  assert.strictEqual(tierFor(4999), 'silver');
});

test('assigns gold from 5,000 lifetime points', () => {
  assert.strictEqual(tierFor(5000), 'gold');
});
