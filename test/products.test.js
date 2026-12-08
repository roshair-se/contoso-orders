const test = require('node:test');
const assert = require('node:assert');
const app = require('../src/server');
const pool = require('../src/db');

test('escapes search text in the empty result response', async (t) => {
  const originalQuery = pool.query;
  pool.query = (_sql, callback) => callback(null, []);

  const server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  t.after(() => {
    pool.query = originalQuery;
    server.close();
  });

  const baseUrl = `http://127.0.0.1:${server.address().port}/api/products/search`;
  const maliciousResponse = await fetch(`${baseUrl}?q=${encodeURIComponent('</b><script>alert("xss")</script>')}`);
  assert.strictEqual(
    await maliciousResponse.text(),
    '<p>No products found for <b>&lt;/b&gt;&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;</b></p>'
  );

  const validResponse = await fetch(`${baseUrl}?q=${encodeURIComponent('green tea')}`);
  assert.strictEqual(await validResponse.text(), '<p>No products found for <b>green tea</b></p>');
});
