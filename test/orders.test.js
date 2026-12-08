const test = require('node:test');
const assert = require('node:assert');
const http = require('node:http');
const pool = require('../src/db');
const app = require('../src/server');

function postOrder(body) {
  const server = app.listen(0);

  return new Promise((resolve, reject) => {
    const request = http.request(
      {
        port: server.address().port,
        path: '/api/orders',
        method: 'POST',
        headers: { 'content-type': 'application/json' }
      },
      (response) => {
        let responseBody = '';
        response.setEncoding('utf8');
        response.on('data', (chunk) => {
          responseBody += chunk;
        });
        response.on('end', () => {
          server.close();
          resolve({ statusCode: response.statusCode, body: responseBody });
        });
      }
    );

    request.on('error', (err) => {
      server.close();
      reject(err);
    });
    request.end(JSON.stringify(body));
  });
}

test('creates an order', async (t) => {
  const originalQuery = pool.query;
  const originalDateNow = Date.now;
  t.after(() => {
    pool.query = originalQuery;
    Date.now = originalDateNow;
  });

  Date.now = () => 1700000000000;
  pool.query = (sql, values, callback) => {
    assert.strictEqual(sql, 'INSERT INTO orders (ref, customer_id, total_paise) VALUES (?, ?, ?)');
    assert.deepStrictEqual(values, ['Y3VzdG9tZXItMToxNzAwMDAwMDAwMDAw', 'customer-1', 11800]);
    callback(null);
  };

  const response = await postOrder({
    customerId: 'customer-1',
    items: [{ pricePaise: 10000, quantity: 1 }],
    loyaltyMember: false
  });

  assert.strictEqual(response.statusCode, 201);
  assert.deepStrictEqual(JSON.parse(response.body), {
    ref: 'Y3VzdG9tZXItMToxNzAwMDAwMDAwMDAw',
    totalPaise: 11800
  });
});

test('returns an error when order creation fails', async (t) => {
  const originalQuery = pool.query;
  t.after(() => {
    pool.query = originalQuery;
  });

  pool.query = (sql, values, callback) => callback(new Error('database unavailable'));

  const response = await postOrder({
    customerId: 'customer-1',
    items: [],
    loyaltyMember: false
  });

  assert.strictEqual(response.statusCode, 500);
  assert.strictEqual(response.body, 'Order failed');
});
