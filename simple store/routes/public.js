const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '..', 'data');

function htmlWrapper(title, content) {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <title>${title}</title>
        <style>
          body { font-family: sans-serif; background-color: #f4f4f4; color: #333; }
          .container { max-width: 800px; margin: 2rem auto; padding: 1rem; background-color: #fff; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
          h1 { color: #0056b3; }
          ul { list-style: none; padding: 0; }
          li { background-color: #e9ecef; margin-bottom: 0.5rem; padding: 0.75rem; border-radius: 4px; }
          a { text-decoration: none; color: #0056b3; font-weight: bold; }
          a:hover { color: #003d82; }
          p { line-height: 1.6; }
          .back-link { display: block; margin-top: 1rem; }
        </style>
      </head>
      <body>
        <div class="container">
          ${content}
        </div>
      </body>
    </html>
  `;
}

router.get('/products', (req, res) => {
  const products = JSON.parse(fs.readFileSync(path.join(dataPath, 'products.json'), 'utf8'));
  let content = '<h1>Products</h1>';
  content += '<ul>';
  products.forEach(product => {
    content += `<li><a href="/products/${product.id}">${product.name}</a></li>`;
  });
  content += '</ul>';
  res.send(htmlWrapper('Products', content));
});

router.get('/products/:id', (req, res) => {
  const products = JSON.parse(fs.readFileSync(path.join(dataPath, 'products.json'), 'utf8'));
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (product) {
    const content = `<h1>${product.name}</h1><p>Price: ${product.price}</p><a href="/products" class="back-link">&larr; Back to Products</a>`;
    res.send(htmlWrapper(product.name, content));
  } else {
    res.status(404).send(htmlWrapper('Not Found', '<h1>Product not found</h1>'));
  }
});

router.get('/users', (req, res) => {
  const users = JSON.parse(fs.readFileSync(path.join(dataPath, 'users.json'), 'utf8'));
  let content = '<h1>Users</h1>';
  content += '<ul>';
  users.forEach(user => {
    content += `<li><a href="/users/${user.id}">${user.name}</a></li>`;
  });
  content += '</ul>';
  res.send(htmlWrapper('Users', content));
});

router.get('/users/:id', (req, res) => {
  const users = JSON.parse(fs.readFileSync(path.join(dataPath, 'users.json'), 'utf8'));
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (user) {
    const content = `<h1>${user.name}</h1><p>Email: ${user.email}</p><a href="/users" class="back-link">&larr; Back to Users</a>`;
    res.send(htmlWrapper(user.name, content));
  } else {
    res.status(404).send(htmlWrapper('Not Found', '<h1>User not found</h1>'));
  }
});

router.get('/orders', (req, res) => {
    const orders = JSON.parse(fs.readFileSync(path.join(dataPath, 'orders.json'), 'utf8'));
    let content = '<h1>Orders</h1>';
    content += '<ul>';
    orders.forEach(order => {
        content += `<li><a href="/orders/${order.id}">Order #${order.id}</a></li>`;
    });
    content += '</ul>';
    res.send(htmlWrapper('Orders', content));
});

router.get('/orders/:id', (req, res) => {
    const orders = JSON.parse(fs.readFileSync(path.join(dataPath, 'orders.json'), 'utf8'));
    const order = orders.find(o => o.id === parseInt(req.params.id));
    if (order) {
        const content = `<h1>Order #${order.id}</h1><p>User ID: ${order.userId}</p><p>Product ID: ${order.productId}</p><p>Quantity: ${order.quantity}</p><a href="/orders" class="back-link">&larr; Back to Orders</a>`;
        res.send(htmlWrapper(`Order #${order.id}`, content));
    } else {
        res.status(404).send(htmlWrapper('Not Found', '<h1>Order not found</h1>'));
    }
});

// Add a root route
router.get('/', (req, res) => {
  const content = `
    <h1>Welcome to the Simple Store</h1>
    <p>Please select a category to browse:</p>
    <ul>
      <li><a href="/products">Products</a></li>
      <li><a href="/users">Users</a></li>
      <li><a href="/orders">Orders</a></li>
    </ul>
  `;
  res.send(htmlWrapper('Simple Store', content));
});

module.exports = router;
