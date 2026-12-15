const test = require('node:test');
const assert = require('node:assert');
const { pointsFor, tierFor } = require('../src/services/loyalty');

test('awards one point per Rs 100 spent on weekdays', () => {
  const monday = new Date(2026, 0, 5);
  assert.strictEqual(pointsFor(10000, monday), 1);
});

test('doubles points at weekends', () => {
  const saturday = new Date(2026, 0, 3);
  assert.strictEqual(pointsFor(10000, saturday), 2);
});

test('caps points at 500 per order', () => {
  const saturday = new Date(2026, 0, 3);
  assert.strictEqual(pointsFor(3000000, saturday), 500);
});

test('returns bronze below 1,000 lifetime points', () => {
  assert.strictEqual(tierFor(999), 'bronze');
});

test('returns silver from 1,000 through 4,999 lifetime points', () => {
  assert.strictEqual(tierFor(1000), 'silver');
  assert.strictEqual(tierFor(4999), 'silver');
});

test('returns gold from 5,000 lifetime points', () => {
  assert.strictEqual(tierFor(5000), 'gold');
});
