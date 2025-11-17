const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const { getUsers, saveUsers } = require('../utils/store');
const { v4: uuidv4 } = require('uuid');

router.get('/login', (req, res) => res.render('login', { title: 'Login' }));
router.get('/register', (req, res) => res.render('register', { title: 'Register' }));

router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  const users = getUsers();
  if (users.find(u => u.email === email)) {
    return res.render('register', { title: 'Register', error: 'Email already used' });
  }
  const hash = await bcrypt.hash(password, 10);
  const user = { id: uuidv4(), name, email, passwordHash: hash, isAdmin: false };
  users.push(user);
  saveUsers(users);
  req.session.user = { id: user.id, name: user.name, email: user.email, isAdmin: false };
  res.redirect('/');
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const users = getUsers();
  const user = users.find(u => u.email === email);
  if (!user) return res.render('login', { title: 'Login', error: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.render('login', { title: 'Login', error: 'Invalid credentials' });
  req.session.user = { id: user.id, name: user.name, email: user.email, isAdmin: user.isAdmin || false };
  res.redirect('/');
});

router.post('/logout', (req, res) => {
  req.session.destroy(() => res.redirect('/'));
});

module.exports = router;
