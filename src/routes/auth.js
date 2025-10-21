const express = require('express');
const router = express.Router();
const { User, Customer } = require('../models');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// =============================
// ADMIN REGISTER & LOGIN
// =============================
router.post('/admin/register', async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ error: 'email+password required' });

    const hash = await bcrypt.hash(password, 10);

    // ✅ Assign role
    const user = await User.create({
      name,
      email,
      password: hash,
      role: 'admin'
    });

    res.json({ id: user.id, email: user.email });
  } catch (err) {
    next(err);
  }
});

router.post('/admin/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ error: 'invalid' });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(401).json({ error: 'invalid' });

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET
    );
    res.json({ token });
  } catch (err) {
    next(err);
  }
});

// =============================
// CUSTOMER REGISTER & LOGIN
// =============================
router.post('/customer/register', async (req, res, next) => {
  try {
    const { name, email, password, address, lat, lng } = req.body;
    const hash = await bcrypt.hash(password, 10);
    const cust = await Customer.create({
      name,
      email,
      password: hash,
      address,
      lat,
      lng
    });
    res.json({ id: cust.id, email: cust.email });
  } catch (err) {
    next(err);
  }
});

router.post('/customer/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const cust = await Customer.findOne({ where: { email } });
    if (!cust) return res.status(401).json({ error: 'invalid' });

    const ok = await bcrypt.compare(password, cust.password);
    if (!ok) return res.status(401).json({ error: 'invalid' });

    const token = jwt.sign(
      { id: cust.id, role: 'customer' },
      process.env.JWT_SECRET
    );
    res.json({ token });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
