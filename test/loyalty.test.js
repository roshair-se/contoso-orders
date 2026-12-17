const test = require('node:test');
const assert = require('node:assert');
const { pointsFor, tierFor } = require('../src/services/loyalty');

test('awards one point per Rs 100 on every weekday', () => {
  for (const day of [8, 9, 10, 11, 12]) {
    assert.strictEqual(pointsFor(123400, new Date(2026, 5, day)), 12);
  }
});

test('doubles points on both Saturday and Sunday', () => {
  for (const day of [13, 14]) {
    assert.strictEqual(pointsFor(123400, new Date(2026, 5, day)), 24);
  }
});

test('rounds down to whole points before applying the weekend bonus', () => {
  for (const [totalPaise, points] of [
    [0, 0],
    [9999, 0],
    [10000, 1],
    [10001, 1],
    [19999, 1],
    [20000, 2],
  ]) {
    assert.strictEqual(pointsFor(totalPaise, new Date(2026, 5, 8)), points);
    assert.strictEqual(pointsFor(totalPaise, new Date(2026, 5, 13)), points * 2);
  }
});

test('caps weekday points at 500 per order', () => {
  const weekday = new Date(2026, 5, 8);
  assert.strictEqual(pointsFor(4990000, weekday), 499);
  assert.strictEqual(pointsFor(5000000, weekday), 500);
  assert.strictEqual(pointsFor(5010000, weekday), 500);
});

test('caps weekend points at 500 after doubling', () => {
  for (const day of [13, 14]) {
    const weekend = new Date(2026, 5, day);
    assert.strictEqual(pointsFor(2490000, weekend), 498);
    assert.strictEqual(pointsFor(2500000, weekend), 500);
    assert.strictEqual(pointsFor(2510000, weekend), 500);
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
