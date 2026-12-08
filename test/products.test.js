const test = require('node:test');
const assert = require('node:assert');

test('binds the product search term as a query parameter', () => {
  const dbPath = require.resolve('../src/db');
  const productsPath = require.resolve('../src/routes/products');
  const originalDb = require.cache[dbPath];
  let query;
  let values;

  require.cache[dbPath] = {
    exports: {
      query(sql, params, callback) {
        query = sql;
        values = params;
        callback(null, []);
      }
    }
  };
  delete require.cache[productsPath];

  try {
    const router = require('../src/routes/products');
    const search = router.stack.find((layer) => layer.route.path === '/search').route.stack[0].handle;
    const term = "tea' OR 1=1 --";

    search(
      { query: { q: term } },
      { send() {} }
    );

    assert.strictEqual(query, 'SELECT id, sku, name, price_paise FROM products WHERE name LIKE ?');
    assert.deepStrictEqual(values, ['%' + term + '%']);
  } finally {
    delete require.cache[productsPath];
    if (originalDb) {
      require.cache[dbPath] = originalDb;
    } else {
      delete require.cache[dbPath];
    }
  }
});
