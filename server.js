const express = require('express');
const path = require('path');
const session = require('express-session');
const bodyParser = require('body-parser');

const {
  ensureDataFiles,
  seedProductsIfEmpty,
  seedAdminIfEmpty
} = require('./utils/store');

// ROUTES
const mainRoutes = require('./routes/mainRoutes');
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();
const PORT = 5000;

/* -------------------- MIDDLEWARE -------------------- */

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.use(
  session({
    secret: "secret-key",
    resave: false,
    saveUninitialized: true
  })
);

// Public folder
app.use(express.static(path.join(__dirname, 'public')));

// Views (EJS)
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

/* -------------------- INITIAL DATA -------------------- */

ensureDataFiles();
seedProductsIfEmpty();
seedAdminIfEmpty();

/* -------------------- ROUTES -------------------- */

// Home (renders home page)
app.use("/", mainRoutes);

// Auth (login / register)
app.use("/auth", authRoutes);

// Products
app.use("/products", productRoutes);

// Cart
app.use("/cart", cartRoutes);

// Orders
app.use("/orders", orderRoutes);

// Admin Panel
app.use("/admin", adminRoutes);

/* -------------------- 404 PAGE -------------------- */
app.use((req, res) => {
  res.status(404).send("404 - Page Not Found");
});

/* -------------------- START SERVER -------------------- */
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
