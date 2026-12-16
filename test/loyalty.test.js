const test = require('node:test');
const assert = require('node:assert');
const { pointsFor, tierFor } = require('../src/services/loyalty');

const monday = new Date(2024, 0, 1);
const saturday = new Date(2024, 0, 6);
const sunday = new Date(2024, 0, 7);

test('awards one point for each complete Rs 100 spent', () => {
  assert.strictEqual(pointsFor(9999, monday), 0);
  assert.strictEqual(pointsFor(10000, monday), 1);
  assert.strictEqual(pointsFor(19999, monday), 1);
});

test('doubles points on weekends', () => {
  assert.strictEqual(pointsFor(10000, saturday), 2);
  assert.strictEqual(pointsFor(10000, sunday), 2);
});

test('caps points at 500 per order', () => {
  assert.strictEqual(pointsFor(4999999, monday), 499);
  assert.strictEqual(pointsFor(5000000, monday), 500);
  assert.strictEqual(pointsFor(5010000, monday), 500);
  assert.strictEqual(pointsFor(2490000, saturday), 498);
  assert.strictEqual(pointsFor(2500000, saturday), 500);
  assert.strictEqual(pointsFor(2510000, saturday), 500);
});

test('assigns tiers at the lifetime points boundaries', () => {
  assert.strictEqual(tierFor(999), 'bronze');
  assert.strictEqual(tierFor(1000), 'silver');
  assert.strictEqual(tierFor(4999), 'silver');
  assert.strictEqual(tierFor(5000), 'gold');
});
