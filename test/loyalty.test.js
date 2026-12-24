const test = require('node:test');
const assert = require('node:assert');
const { pointsFor, tierFor } = require('../src/services/loyalty');

const monday = new Date(2026, 11, 21);
const saturday = new Date(2026, 11, 26);
const sunday = new Date(2026, 11, 27);

test('awards zero points for a zero total', () => {
  assert.strictEqual(pointsFor(0, monday), 0);
});

test('rounds loyalty points down to whole points', () => {
  assert.strictEqual(pointsFor(19999, monday), 1);
});

test('awards one point per Rs 100 on weekdays', () => {
  assert.strictEqual(pointsFor(25000, monday), 2);
});

test('doubles loyalty points on Saturday', () => {
  assert.strictEqual(pointsFor(25000, saturday), 4);
});

test('doubles loyalty points on Sunday', () => {
  assert.strictEqual(pointsFor(25000, sunday), 4);
});

test('caps loyalty points at 500 per order', () => {
  assert.strictEqual(pointsFor(6000000, monday), 500);
});

test('assigns bronze immediately below the silver threshold', () => {
  assert.strictEqual(tierFor(999), 'bronze');
});

test('assigns silver at its threshold and immediately below gold', () => {
  assert.strictEqual(tierFor(1000), 'silver');
  assert.strictEqual(tierFor(4999), 'silver');
});

test('assigns gold at its threshold', () => {
  assert.strictEqual(tierFor(5000), 'gold');
});
