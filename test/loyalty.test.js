const test = require('node:test');
const assert = require('node:assert');
const { pointsFor, tierFor } = require('../src/services/loyalty');

test('awards one point per Rs 100 on every weekday', () => {
  for (const day of [5, 6, 7, 8, 9]) {
    assert.strictEqual(pointsFor(30000, new Date(2026, 0, day)), 3);
  }
});

test('doubles points on both Saturday and Sunday', () => {
  for (const day of [10, 11]) {
    assert.strictEqual(pointsFor(30000, new Date(2026, 0, day)), 6);
  }
});

test('awards only whole points before applying the weekend multiplier', () => {
  for (const [totalPaise, weekdayPoints, weekendPoints] of [
    [0, 0, 0],
    [9999, 0, 0],
    [10000, 1, 2],
    [19999, 1, 2],
    [20000, 2, 4],
  ]) {
    assert.strictEqual(pointsFor(totalPaise, new Date(2026, 0, 5)), weekdayPoints);
    assert.strictEqual(pointsFor(totalPaise, new Date(2026, 0, 10)), weekendPoints);
  }
});

test('caps weekday points at 500 per order', () => {
  const date = new Date(2026, 0, 5);
  assert.strictEqual(pointsFor(4990000, date), 499);
  assert.strictEqual(pointsFor(5000000, date), 500);
  assert.strictEqual(pointsFor(5010000, date), 500);
});

test('caps weekend points at 500 after doubling', () => {
  for (const day of [10, 11]) {
    const date = new Date(2026, 0, day);
    assert.strictEqual(pointsFor(2490000, date), 498);
    assert.strictEqual(pointsFor(2500000, date), 500);
    assert.strictEqual(pointsFor(2510000, date), 500);
    assert.strictEqual(pointsFor(5000000, date), 500);
  }
});

test('assigns bronze below 1000 lifetime points', () => {
  assert.strictEqual(tierFor(0), 'bronze');
  assert.strictEqual(tierFor(999), 'bronze');
});

test('assigns silver from 1000 through 4999 lifetime points', () => {
  assert.strictEqual(tierFor(1000), 'silver');
  assert.strictEqual(tierFor(1001), 'silver');
  assert.strictEqual(tierFor(4999), 'silver');
});

test('assigns gold from 5000 lifetime points onward', () => {
  assert.strictEqual(tierFor(5000), 'gold');
  assert.strictEqual(tierFor(5001), 'gold');
  assert.strictEqual(tierFor(10000), 'gold');
});
