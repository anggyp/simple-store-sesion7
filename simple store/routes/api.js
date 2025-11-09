const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '..', 'data');

router.get('/products', (req, res) => {
  const products = JSON.parse(fs.readFileSync(path.join(dataPath, 'products.json'), 'utf8'));
  res.json(products);
});

router.get('/products/:id', (req, res) => {
  const products = JSON.parse(fs.readFileSync(path.join(dataPath, 'products.json'), 'utf8'));
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});

router.get('/users', (req, res) => {
  const users = JSON.parse(fs.readFileSync(path.join(dataPath, 'users.json'), 'utf8'));
  res.json(users);
});

router.get('/users/:id', (req, res) => {
  const users = JSON.parse(fs.readFileSync(path.join(dataPath, 'users.json'), 'utf8'));
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (user) {
    res.json(user);
  } else {
    res.status(404).json({ message: 'User not found' });
  }
});

router.get('/orders', (req, res) => {
  const orders = JSON.parse(fs.readFileSync(path.join(dataPath, 'orders.json'), 'utf8'));
  res.json(orders);
});

router.get('/orders/:id', (req, res) => {
  const orders = JSON.parse(fs.readFileSync(path.join(dataPath, 'orders.json'), 'utf8'));
  const order = orders.find(o => o.id === parseInt(req.params.id));
  if (order) {
    res.json(order);
  } else {
    res.status(404).json({ message: 'Order not found' });
  }
});

module.exports = router;
