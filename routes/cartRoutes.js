const express = require('express');
const router = express.Router();
const { getProducts } = require('../utils/store');

function cartInit(req) {
  if (!req.session.cart) req.session.cart = {};
  return req.session.cart;
}

router.get('/', (req, res) => {
  const cart = cartInit(req);
  const ids = Object.keys(cart);
  const products = getProducts().filter(p => ids.includes(p.id));
  const items = products.map(p => ({ product: p, quantity: cart[p.id] }));
  const total = items.reduce((s, it) => s + (it.product.price * it.quantity), 0);
  res.render('cart', { title: 'Your Cart', items, total });
});

router.post('/add/:id', (req, res) => {
  const cart = cartInit(req);
  const id = req.params.id;
  cart[id] = (cart[id] || 0) + 1;
  req.session.cart = cart;
  res.redirect('back');
});

router.post('/remove/:id', (req, res) => {
  const cart = cartInit(req);
  delete cart[req.params.id];
  req.session.cart = cart;
  res.redirect('/cart');
});

router.post('/update/:id', (req, res) => {
  const cart = cartInit(req);
  const q = parseInt(req.body.quantity) || 1;
  if (q <= 0) delete cart[req.params.id];
  else cart[req.params.id] = q;
  req.session.cart = cart;
  res.redirect('/cart');
});

module.exports = router;
