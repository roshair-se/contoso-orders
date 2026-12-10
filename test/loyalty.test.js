const test = require('node:test');
const assert = require('node:assert');
const { pointsFor, tierFor } = require('../src/services/loyalty');

test('weekday points round down to complete Rs 100 spent', () => {
  const monday = new Date(2026, 11, 7);

  assert.strictEqual(pointsFor(9999, monday), 0);
  assert.strictEqual(pointsFor(19999, monday), 1);
});

test('weekend points are doubled', () => {
  const saturday = new Date(2026, 11, 5);
  const sunday = new Date(2026, 11, 6);

  assert.strictEqual(pointsFor(10000, saturday), 2);
  assert.strictEqual(pointsFor(10000, sunday), 2);
});

test('points are capped at 500 per order', () => {
  const monday = new Date(2026, 11, 7);
  const saturday = new Date(2026, 11, 5);

  assert.strictEqual(pointsFor(6000000, monday), 500);
  assert.strictEqual(pointsFor(3000000, saturday), 500);
});

test('lifetime points determine bronze, silver, and gold tiers', () => {
  assert.strictEqual(tierFor(0), 'bronze');
  assert.strictEqual(tierFor(999), 'bronze');
  assert.strictEqual(tierFor(1000), 'silver');
  assert.strictEqual(tierFor(4999), 'silver');
  assert.strictEqual(tierFor(5000), 'gold');
});
