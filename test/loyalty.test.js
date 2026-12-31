const test = require('node:test');
const assert = require('node:assert');
const { pointsFor, tierFor } = require('../src/services/loyalty');

test('awards one point per Rs 100 spent on a weekday', () => {
  assert.strictEqual(pointsFor(25000, new Date(2026, 0, 5)), 2);
});

test('doubles points at the weekend', () => {
  assert.strictEqual(pointsFor(25000, new Date(2026, 0, 3)), 4);
});

test('caps points at 500 per order', () => {
  assert.strictEqual(pointsFor(3000000, new Date(2026, 0, 3)), 500);
});

test('assigns bronze immediately below the silver threshold', () => {
  assert.strictEqual(tierFor(999), 'bronze');
});

test('assigns silver at the silver threshold', () => {
  assert.strictEqual(tierFor(1000), 'silver');
});

test('assigns silver immediately below the gold threshold', () => {
  assert.strictEqual(tierFor(4999), 'silver');
});

test('assigns gold at the gold threshold', () => {
  assert.strictEqual(tierFor(5000), 'gold');
});
