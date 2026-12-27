const test = require('node:test');
const assert = require('node:assert');
const { pointsFor, tierFor } = require('../src/services/loyalty');

test('awards one point per Rs 100 spent on a weekday', () => {
  assert.strictEqual(pointsFor(2500000, new Date(2026, 0, 5)), 250);
});

test('doubles points at weekends', () => {
  assert.strictEqual(pointsFor(2500000, new Date(2026, 0, 3)), 500);
});

test('caps points at 500 per order', () => {
  assert.strictEqual(pointsFor(5010000, new Date(2026, 0, 5)), 500);
});

test('changes from bronze to silver at 1,000 lifetime points', () => {
  assert.strictEqual(tierFor(999), 'bronze');
  assert.strictEqual(tierFor(1000), 'silver');
});

test('changes from silver to gold at 5,000 lifetime points', () => {
  assert.strictEqual(tierFor(4999), 'silver');
  assert.strictEqual(tierFor(5000), 'gold');
});
