const express = require('express');
const router = express.Router();
const { getProducts } = require('../utils/store');

router.get('/', (req, res) => {
  const all = getProducts();
  const featured = all.slice(0, 6);
  res.render('home', { title: 'misfathima - Home', featured });
});

module.exports = router;
