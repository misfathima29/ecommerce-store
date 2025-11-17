const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const ordersFile = path.join(__dirname, '../data/orders.json');

// Show user's orders
router.get('/', (req, res) => {
  if (!req.session.user) {
    return res.redirect('/auth/login');
  }

  const orders = JSON.parse(fs.readFileSync(ordersFile));
  const userOrders = orders.filter(o => o.userId === req.session.user.id);

  res.render('orders', { orders: userOrders });
});

// Place order
router.post('/create', (req, res) => {
  if (!req.session.user) {
    return res.redirect('/auth/login');
  }

  const orders = JSON.parse(fs.readFileSync(ordersFile));

  const newOrder = {
    id: orders.length + 1,
    userId: req.session.user.id,
    items: req.session.cart || {},
    date: new Date().toISOString()
  };

  orders.push(newOrder);

  fs.writeFileSync(ordersFile, JSON.stringify(orders, null, 2));

  req.session.cart = {}; // clear cart

  res.redirect('/orders');
});

module.exports = router;
