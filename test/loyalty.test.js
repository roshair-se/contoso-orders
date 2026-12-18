const test = require('node:test');
const assert = require('node:assert');
const { pointsFor, tierFor } = require('../src/services/loyalty');

test('awards one point per Rs 100 spent on weekdays', () => {
  assert.strictEqual(pointsFor(2500000, new Date(2026, 11, 18)), 250);
});

test('doubles points awarded on weekends', () => {
  assert.strictEqual(pointsFor(1250000, new Date(2026, 11, 19)), 250);
});

test('caps points at 500 per order', () => {
  assert.strictEqual(pointsFor(3000000, new Date(2026, 11, 19)), 500);
});

test('assigns bronze below 1000 lifetime points', () => {
  assert.strictEqual(tierFor(999), 'bronze');
});

test('assigns silver from 1000 through 4999 lifetime points', () => {
  assert.strictEqual(tierFor(1000), 'silver');
  assert.strictEqual(tierFor(4999), 'silver');
});

test('assigns gold from 5000 lifetime points', () => {
  assert.strictEqual(tierFor(5000), 'gold');
});
