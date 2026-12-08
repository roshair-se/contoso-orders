const test = require('node:test');
const assert = require('node:assert');
const express = require('express');
const pool = require('../src/db');
const products = require('../src/routes/products');

test('limits product searches before querying the database', async () => {
  const originalQuery = pool.query;
  let queryCount = 0;
  pool.query = (sql, callback) => {
    queryCount += 1;
    callback(null, [{ id: 1, sku: 'TEA-250', name: 'Assam tea 250g', price_paise: 10000 }]);
  };

  const app = express();
  app.use('/api/products', products);
  const server = app.listen(0);
  const url = `http://127.0.0.1:${server.address().port}/api/products/search?q=tea`;

  try {
    for (let request = 0; request < 100; request += 1) {
      const response = await fetch(url);
      assert.strictEqual(response.status, 200);
      await response.json();
    }

    const response = await fetch(url);
    assert.strictEqual(response.status, 429);
    assert.strictEqual(queryCount, 100);
  } finally {
    pool.query = originalQuery;
    await new Promise((resolve) => server.close(resolve));
  }
});
