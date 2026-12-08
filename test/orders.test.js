const test = require('node:test');
const assert = require('node:assert');
const app = require('../src/server');

test('invoice downloads stay within the invoice directory', async (t) => {
  const server = app.listen(0);
  t.after(() => server.close());
  await new Promise((resolve) => server.once('listening', resolve));

  const baseUrl = `http://127.0.0.1:${server.address().port}/api/orders/invoices`;

  const invoiceResponse = await fetch(`${baseUrl}/.gitkeep`);
  assert.strictEqual(invoiceResponse.status, 200);
  assert.strictEqual(invoiceResponse.headers.get('content-type'), 'application/pdf');

  const traversalResponse = await fetch(`${baseUrl}/..%2Fpackage.json`);
  assert.strictEqual(traversalResponse.status, 404);
});
