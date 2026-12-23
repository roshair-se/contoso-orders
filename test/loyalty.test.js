const test = require('node:test');
const assert = require('node:assert');
const { pointsFor, tierFor } = require('../src/services/loyalty');

test('awards one point per Rs 100 spent on weekdays', () => {
  assert.strictEqual(pointsFor(123400, new Date(2024, 0, 8)), 12);
});

test('awards double points on weekends', () => {
  assert.strictEqual(pointsFor(123400, new Date(2024, 0, 6)), 24);
});

test('caps points at 500 per order', () => {
  assert.strictEqual(pointsFor(3000000, new Date(2024, 0, 6)), 500);
});

test('assigns bronze below the silver boundary', () => {
  assert.strictEqual(tierFor(999), 'bronze');
});

test('assigns silver at its lower boundary', () => {
  assert.strictEqual(tierFor(1000), 'silver');
});

test('assigns silver below the gold boundary', () => {
  assert.strictEqual(tierFor(4999), 'silver');
});

test('assigns gold at its lower boundary', () => {
  assert.strictEqual(tierFor(5000), 'gold');
});
