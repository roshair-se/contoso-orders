const test = require('node:test');
const assert = require('node:assert');

test('binds the product search term as a query parameter', () => {
  const dbPath = require.resolve('../src/db');
  const productsPath = require.resolve('../src/routes/products');
  const originalDb = require.cache[dbPath];
  let query;
  let values;
  let error;

  require.cache[dbPath] = {
    exports: {
      query(sql, params, callback) {
        query = sql;
        values = params;
        callback(error, []);
      }
    }
  };
  delete require.cache[productsPath];

  try {
    const router = require('../src/routes/products');
    const search = router.stack.find((layer) => layer.route.path === '/search').route.stack.at(-1).handle;
    const term = "tea' OR 1=1 --";
    const res = {
      status(code) {
        this.statusCode = code;
        return this;
      },
      send(body) {
        this.body = body;
        return this;
      },
      json(body) {
        this.body = body;
        return this;
      }
    };

    search({ query: { q: term } }, res);

    assert.strictEqual(query, 'SELECT id, sku, name, price_paise FROM products WHERE name LIKE ?');
    assert.deepStrictEqual(values, ['%' + term + '%']);

    search({ query: {} }, res);
    assert.deepStrictEqual(values, ['%%']);
    assert.strictEqual(res.body, '<p>No products found for <b></b></p>');

    search({ query: { q: '' } }, res);
    assert.deepStrictEqual(values, ['%%']);

    const markup = '<img src=x onerror="alert(1)">';
    search({ query: { q: markup } }, res);
    assert.deepStrictEqual(values, ['%' + markup + '%']);
    assert.strictEqual(res.body, '<p>No products found for <b>&lt;img src=x onerror=&quot;alert(1)&quot;&gt;</b></p>');

    error = new Error('database unavailable');
    search({ query: { q: term } }, res);
    assert.strictEqual(res.statusCode, 500);
    assert.strictEqual(res.body, 'Search failed');
  } finally {
    delete require.cache[productsPath];
    if (originalDb) {
      require.cache[dbPath] = originalDb;
    } else {
      delete require.cache[dbPath];
    }
  }
});

test('limits product searches before querying the database', async () => {
  const dbPath = require.resolve('../src/db');
  const productsPath = require.resolve('../src/routes/products');
  const originalDb = require.cache[dbPath];
  let queries = 0;
  let server;

  require.cache[dbPath] = {
    exports: {
      query(sql, params, callback) {
        queries++;
        callback(null, []);
      }
    }
  };
  delete require.cache[productsPath];

  try {
    const app = require('express')();
    app.use('/products', require('../src/routes/products'));
    server = app.listen(0);
    await new Promise((resolve) => server.once('listening', resolve));
    const url = `http://127.0.0.1:${server.address().port}/products/search?q=tea`;

    for (let i = 0; i < 60; i++) {
      const response = await fetch(url);
      assert.strictEqual(response.status, 200);
      await response.text();
    }
    const response = await fetch(url);
    assert.strictEqual(response.status, 429);
    await response.text();
    assert.strictEqual(queries, 60);
  } finally {
    if (server) await new Promise((resolve, reject) => server.close((err) => err ? reject(err) : resolve()));
    delete require.cache[productsPath];
    if (originalDb) {
      require.cache[dbPath] = originalDb;
    } else {
      delete require.cache[dbPath];
    }
  }
});
