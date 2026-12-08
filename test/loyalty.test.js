const test = require('node:test');
const assert = require('node:assert');
const { pointsFor, tierFor } = require('../src/services/loyalty');

test('earns one point per Rs 100, rounded down', () => {
  const weekday = new Date(2026, 11, 7);

  assert.strictEqual(pointsFor(9999, weekday), 0);
  assert.strictEqual(pointsFor(10000, weekday), 1);
  assert.strictEqual(pointsFor(19999, weekday), 1);
});

test('earns double points at weekends', () => {
  const saturday = new Date(2026, 11, 5);
  const sunday = new Date(2026, 11, 6);

  assert.strictEqual(pointsFor(10000, saturday), 2);
  assert.strictEqual(pointsFor(10000, sunday), 2);
});

test('caps points at 500 per order', () => {
  const saturday = new Date(2026, 11, 5);

  assert.strictEqual(pointsFor(3000000, saturday), 500);
});

test('assigns tiers at the lifetime point thresholds', () => {
  assert.strictEqual(tierFor(999), 'bronze');
  assert.strictEqual(tierFor(1000), 'silver');
  assert.strictEqual(tierFor(4999), 'silver');
  assert.strictEqual(tierFor(5000), 'gold');
});
