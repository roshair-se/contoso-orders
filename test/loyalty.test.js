const test = require('node:test');
const assert = require('node:assert');
const { pointsFor, tierFor } = require('../src/services/loyalty');

const monday = new Date(2024, 0, 1);
const saturday = new Date(2024, 0, 6);

test('calculates weekday loyalty points from whole hundreds of rupees', () => {
  assert.strictEqual(pointsFor(0, monday), 0);
  assert.strictEqual(pointsFor(9999, monday), 0);
  assert.strictEqual(pointsFor(10000, monday), 1);
  assert.strictEqual(pointsFor(1234500, monday), 123);
});

test('doubles loyalty points at weekends', () => {
  assert.strictEqual(pointsFor(10000, saturday), 2);
  assert.strictEqual(pointsFor(1234500, saturday), 246);
});

test('caps loyalty points at 500 per order', () => {
  assert.strictEqual(pointsFor(4999999, monday), 499);
  assert.strictEqual(pointsFor(5000000, monday), 500);
  assert.strictEqual(pointsFor(10000000, saturday), 500);
});

test('assigns loyalty tiers at their boundaries', () => {
  assert.strictEqual(tierFor(0), 'bronze');
  assert.strictEqual(tierFor(999), 'bronze');
  assert.strictEqual(tierFor(1000), 'silver');
  assert.strictEqual(tierFor(4999), 'silver');
  assert.strictEqual(tierFor(5000), 'gold');
});
