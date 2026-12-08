const test = require('node:test');
const assert = require('node:assert');
const http = require('node:http');
const { once } = require('node:events');
const app = require('../src/server');

function get(port, path) {
  return new Promise((resolve, reject) => {
    http.get({ port, path }, (res) => {
      res.resume();
      res.on('end', () => resolve(res.statusCode));
    }).on('error', reject);
  });
}

test('rate limits repeated invoice download requests', async (t) => {
  const server = app.listen(0);
  t.after(() => new Promise((resolve) => server.close(resolve)));
  await once(server, 'listening');

  const { port } = server.address();
  const invoicePath = `/api/orders/invoices/missing-${Date.now()}.pdf`;

  for (let request = 0; request < 100; request += 1) {
    assert.strictEqual(await get(port, invoicePath), 404);
  }
  assert.strictEqual(await get(port, invoicePath), 429);
});
