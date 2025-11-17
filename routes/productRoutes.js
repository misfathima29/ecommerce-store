const express = require('express');
const router = express.Router();
const { getProducts } = require('../utils/store');

router.get('/', (req, res) => {
  const products = getProducts();
  res.render('products', { title: 'Products - misfathima', products });
});

router.get('/:id', (req, res) => {
  const products = getProducts();
  const p = products.find(x => x.id === req.params.id);
  if (!p) return res.status(404).send('Product not found');
  res.render('product', { title: p.name, product: p });
});

module.exports = router;
