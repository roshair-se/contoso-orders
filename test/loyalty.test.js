const test = require('node:test');
const assert = require('node:assert');
const { pointsFor, tierFor } = require('../src/services/loyalty');

test('awards one point per complete Rs 100 on weekdays', () => {
  for (let day = 2; day <= 6; day++) {
    const date = new Date(2026, 2, day);
    assert.strictEqual(pointsFor(0, date), 0);
    assert.strictEqual(pointsFor(9999, date), 0);
    assert.strictEqual(pointsFor(10000, date), 1);
    assert.strictEqual(pointsFor(19999, date), 1);
    assert.strictEqual(pointsFor(20000, date), 2);
  }
});

test('doubles whole points on both Saturday and Sunday', () => {
  for (const day of [7, 8]) {
    const date = new Date(2026, 2, day);
    assert.strictEqual(pointsFor(0, date), 0);
    assert.strictEqual(pointsFor(9999, date), 0);
    assert.strictEqual(pointsFor(10000, date), 2);
    assert.strictEqual(pointsFor(19999, date), 2);
    assert.strictEqual(pointsFor(20000, date), 4);
  }
});

test('caps weekday points at 500 per order', () => {
  const date = new Date(2026, 2, 2);
  assert.strictEqual(pointsFor(4990000, date), 499);
  assert.strictEqual(pointsFor(5000000, date), 500);
  assert.strictEqual(pointsFor(5010000, date), 500);
});

test('caps weekend points at 500 after doubling', () => {
  for (const day of [7, 8]) {
    const date = new Date(2026, 2, day);
    assert.strictEqual(pointsFor(2490000, date), 498);
    assert.strictEqual(pointsFor(2500000, date), 500);
    assert.strictEqual(pointsFor(2510000, date), 500);
    assert.strictEqual(pointsFor(5010000, date), 500);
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
});
