const fs = require('fs');
const path = require('path');

// Paths
const dataDir = path.join(__dirname, '../data');
const usersFile = path.join(dataDir, 'users.json');
const productsFile = path.join(dataDir, 'products.json');
const ordersFile = path.join(dataDir, 'orders.json');

// Ensure data directory + files exist
function ensureDataFiles() {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir);

  if (!fs.existsSync(usersFile)) fs.writeFileSync(usersFile, '[]');
  if (!fs.existsSync(productsFile)) fs.writeFileSync(productsFile, '[]');
  if (!fs.existsSync(ordersFile)) fs.writeFileSync(ordersFile, '[]');
}

/* ---------------- USERS ---------------- */
function getUsers() {
  return JSON.parse(fs.readFileSync(usersFile));
}

function saveUsers(data) {
  fs.writeFileSync(usersFile, JSON.stringify(data, null, 2));
}

/* ---------------- PRODUCTS ---------------- */
function getProducts() {
  return JSON.parse(fs.readFileSync(productsFile));
}

function saveProducts(data) {
  fs.writeFileSync(productsFile, JSON.stringify(data, null, 2));
}

/* ---------------- ORDERS ---------------- */
function getOrders() {
  return JSON.parse(fs.readFileSync(ordersFile));
}

function saveOrders(data) {
  fs.writeFileSync(ordersFile, JSON.stringify(data, null, 2));
}

/* ---------------- SEEDING ---------------- */

// Seed default products if empty
function seedProductsIfEmpty() {
  const products = getProducts();
  if (products.length === 0) {
    const sampleProducts = [
      { id: "1", name: "Sample Product 1", price: 100 },
      { id: "2", name: "Sample Product 2", price: 200 }
    ];
    saveProducts(sampleProducts);
    console.log("✅ Products seeded");
  }
}

// Seed admin user
function seedAdminIfEmpty() {
  const users = getUsers();
  if (!users.some(u => u.role === "admin")) {
    const admin = {
      id: "1",
      name: "Admin",
      email: "admin@example.com",
      password: "admin123",
      role: "admin"
    };
    users.push(admin);
    saveUsers(users);
    console.log("✅ Admin user seeded");
  }
}

module.exports = {
  ensureDataFiles,
  getUsers,
  saveUsers,
  getProducts,
  saveProducts,
  getOrders,
  saveOrders,
  seedProductsIfEmpty,
  seedAdminIfEmpty
};
