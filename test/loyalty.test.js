const test = require('node:test');
const assert = require('node:assert');
const { pointsFor, tierFor } = require('../src/services/loyalty');

const monday = new Date(2024, 0, 1);
const saturday = new Date(2024, 0, 6);
const sunday = new Date(2024, 0, 7);

test('awards one point per Rs 100 on weekdays and rounds spending down', () => {
  assert.strictEqual(pointsFor(9999, monday), 0);
  assert.strictEqual(pointsFor(10000, monday), 1);
  assert.strictEqual(pointsFor(19999, monday), 1);
});

test('awards double points on Saturdays and Sundays', () => {
  assert.strictEqual(pointsFor(10000, saturday), 2);
  assert.strictEqual(pointsFor(10000, sunday), 2);
});

test('caps points at 500 per order after applying the weekend multiplier', () => {
  assert.strictEqual(pointsFor(4999999, monday), 499);
  assert.strictEqual(pointsFor(5000000, monday), 500);
  assert.strictEqual(pointsFor(6000000, monday), 500);
  assert.strictEqual(pointsFor(2499999, saturday), 498);
  assert.strictEqual(pointsFor(2500000, saturday), 500);
  assert.strictEqual(pointsFor(3000000, saturday), 500);
});

test('assigns bronze below the silver threshold', () => {
  assert.strictEqual(tierFor(0), 'bronze');
  assert.strictEqual(tierFor(999), 'bronze');
});

test('assigns silver at 1000 points through immediately below gold', () => {
  assert.strictEqual(tierFor(1000), 'silver');
  assert.strictEqual(tierFor(4999), 'silver');
});

test('assigns gold at 5000 points', () => {
  assert.strictEqual(tierFor(5000), 'gold');
});
