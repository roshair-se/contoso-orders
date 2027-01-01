const test = require('node:test');
const assert = require('node:assert');
const { pointsFor, tierFor } = require('../src/services/loyalty');

test('awards one point per complete Rs 100 on weekdays', () => {
  for (const day of [5, 6, 7, 8, 9]) {
    const date = new Date(2026, 0, day);
    for (const [totalPaise, expected] of [
      [0, 0],
      [9999, 0],
      [10000, 1],
      [19999, 1],
      [20000, 2],
    ]) {
      assert.strictEqual(pointsFor(totalPaise, date), expected);
    }
  }
});

test('doubles whole points on both Saturday and Sunday', () => {
  for (const day of [10, 11]) {
    const date = new Date(2026, 0, day);
    for (const [totalPaise, expected] of [
      [0, 0],
      [9999, 0],
      [10000, 2],
      [19999, 2],
      [20000, 4],
    ]) {
      assert.strictEqual(pointsFor(totalPaise, date), expected);
    }
  }
});

test('caps weekday points at 500 per order', () => {
  const date = new Date(2026, 0, 5);
  assert.strictEqual(pointsFor(4999999, date), 499);
  assert.strictEqual(pointsFor(5000000, date), 500);
  assert.strictEqual(pointsFor(5010000, date), 500);
});

test('caps weekend points at 500 after doubling', () => {
  for (const day of [10, 11]) {
    const date = new Date(2026, 0, day);
    assert.strictEqual(pointsFor(2499999, date), 498);
    assert.strictEqual(pointsFor(2500000, date), 500);
    assert.strictEqual(pointsFor(2510000, date), 500);
    assert.strictEqual(pointsFor(5000000, date), 500);
  }
});

test('assigns bronze, silver, and gold at the lifetime points boundaries', () => {
  for (const [lifetimePoints, expected] of [
    [0, 'bronze'],
    [999, 'bronze'],
    [1000, 'silver'],
    [1001, 'silver'],
    [4999, 'silver'],
    [5000, 'gold'],
    [5001, 'gold'],
  ]) {
    assert.strictEqual(tierFor(lifetimePoints), expected);
  }
});
