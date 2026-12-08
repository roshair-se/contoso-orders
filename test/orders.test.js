const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const http = require('http');
const { once } = require('events');
const app = require('../src/server');

function request(server, pathname) {
  return new Promise((resolve, reject) => {
    const req = http.get({
      host: '127.0.0.1',
      port: server.address().port,
      path: pathname,
    }, (res) => {
      const chunks = [];
      res.on('data', (chunk) => chunks.push(chunk));
      res.on('end', () => resolve({
        body: Buffer.concat(chunks).toString(),
        contentType: res.headers['content-type'],
        statusCode: res.statusCode,
      }));
    });
    req.on('error', reject);
  });
}

test('limits invoice downloads before reading from the filesystem', async (t) => {
  const originalReadFile = fs.readFile;
  let reads = 0;
  fs.readFile = (...args) => {
    reads += 1;
    process.nextTick(() => args.at(-1)(null, Buffer.from('%PDF-1.4')));
  };

  const server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(async () => {
    fs.readFile = originalReadFile;
    await new Promise((resolve) => server.close(resolve));
  });

  for (let requestNumber = 0; requestNumber < 100; requestNumber += 1) {
    const response = await request(server, '/api/orders/invoices/invoice.pdf');
    assert.strictEqual(response.statusCode, 200);
    assert.strictEqual(response.contentType, 'application/pdf');
    assert.strictEqual(response.body, '%PDF-1.4');
  }
  const limitedResponse = await request(server, '/api/orders/invoices/invoice.pdf');
  assert.strictEqual(limitedResponse.statusCode, 429);
  assert.strictEqual(reads, 100);
});
