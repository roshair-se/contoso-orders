const test = require('node:test');
const assert = require('node:assert');
const { pointsFor, tierFor } = require('../src/services/loyalty');

const monday = new Date(2024, 0, 1);
const saturday = new Date(2024, 0, 6);

test('awards one weekday point for each Rs 100 spent', () => {
  assert.strictEqual(pointsFor(9999, monday), 0);
  assert.strictEqual(pointsFor(10000, monday), 1);
  assert.strictEqual(pointsFor(29999, monday), 2);
});

test('doubles points at weekends', () => {
  assert.strictEqual(pointsFor(10000, saturday), 2);
});

test('caps points at 500 per order', () => {
  assert.strictEqual(pointsFor(5010000, monday), 500);
  assert.strictEqual(pointsFor(2510000, saturday), 500);
});

test('assigns bronze immediately below the silver boundary', () => {
  assert.strictEqual(tierFor(999), 'bronze');
});

test('assigns silver at its lower boundary', () => {
  assert.strictEqual(tierFor(1000), 'silver');
});

test('assigns silver immediately below the gold boundary', () => {
  assert.strictEqual(tierFor(4999), 'silver');
});

test('assigns gold at its lower boundary', () => {
  assert.strictEqual(tierFor(5000), 'gold');
});
