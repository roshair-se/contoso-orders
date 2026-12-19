const test = require('node:test');
const assert = require('node:assert');
const { pointsFor, tierFor } = require('../src/services/loyalty');

test('awards one point per Rs 100 spent on weekdays', () => {
  const monday = new Date(2024, 0, 1);

  assert.strictEqual(pointsFor(25000, monday), 2);
});

test('doubles points awarded at weekends', () => {
  const saturday = new Date(2024, 0, 6);

  assert.strictEqual(pointsFor(25000, saturday), 4);
});

test('rounds spending down to complete Rs 100 amounts', () => {
  const monday = new Date(2024, 0, 1);

  assert.strictEqual(pointsFor(9999, monday), 0);
  assert.strictEqual(pointsFor(10000, monday), 1);
  assert.strictEqual(pointsFor(19999, monday), 1);
});

test('caps points at 500 per order', () => {
  const monday = new Date(2024, 0, 1);
  const saturday = new Date(2024, 0, 6);

  assert.strictEqual(pointsFor(5000000, monday), 500);
  assert.strictEqual(pointsFor(3000000, saturday), 500);
});

test('assigns bronze below the silver threshold', () => {
  assert.strictEqual(tierFor(0), 'bronze');
  assert.strictEqual(tierFor(999), 'bronze');
});

test('assigns silver from 1,000 through 4,999 points', () => {
  assert.strictEqual(tierFor(1000), 'silver');
  assert.strictEqual(tierFor(4999), 'silver');
});

test('assigns gold from 5,000 points', () => {
  assert.strictEqual(tierFor(5000), 'gold');
});
