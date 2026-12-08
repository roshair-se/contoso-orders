const express = require('express');
const products = require('./routes/products');
const cart = require('./routes/cart');
const orders = require('./routes/orders');
const account = require('./routes/account');

const app = express();
app.use(express.json());
app.use(express.static('public'));

app.use('/api/products', products);
app.use('/api/cart', cart);
app.use('/api/orders', orders);
app.use('/api/account', account);

app.get('/health', (req, res) => res.json({ status: 'ok' }));

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`Contoso Orders listening on ${port}`));
}

module.exports = app;
