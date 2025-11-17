const express = require('express');
const router = express.Router();
const { getProducts, saveProducts } = require('../utils/store');

// Middleware: only admins can access these routes
router.use((req, res, next) => {
  if (!req.session.user || !req.session.user.isAdmin) {
    return res.status(403).send("Access denied. Admins only.");
  }
  next();
});

// Admin dashboard
router.get('/', (req, res) => {
  res.render('admin/dashboard', { title: "Admin Dashboard" });
});

// List all products
router.get('/products', (req, res) => {
  const products = getProducts();
  res.render('admin/products', { title: "Manage Products", products });
});

// Add product (GET)
router.get('/products/add', (req, res) => {
  res.render('admin/addProduct', { title: "Add Product" });
});

// Add product (POST)
router.post('/products/add', (req, res) => {
  const { name, price, image } = req.body;
  const products = getProducts();

  const newProduct = {
    id: String(products.length + 1),
    name,
    price: Number(price),
    image
  };

  products.push(newProduct);
  saveProducts(products);

  res.redirect('/admin/products');
});

// Delete product
router.post('/products/delete/:id', (req, res) => {
  let products = getProducts();
  products = products.filter(p => p.id !== req.params.id);
  saveProducts(products);
  res.redirect('/admin/products');
});

module.exports = router;
