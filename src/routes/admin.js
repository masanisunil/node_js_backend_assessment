const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { Brand, Category } = require('../models');

// =============================
// CREATE BRAND
// =============================
router.post('/brands', auth('admin'), async (req, res, next) => {
  try {
    const { name } = req.body;

    if (!name) return res.status(400).json({ error: "Brand name is required" });

    const existing = await Brand.findOne({ where: { name } });
    if (existing) {
      return res.status(400).json({ error: "Brand name already exists" });
    }

    const brand = await Brand.create({ name });
    res.json(brand);
  } catch (err) {
    next(err);
  }
});

// GET BRANDS WITH PAGINATION
router.get('/brands', auth('admin'), async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const { count, rows } = await Brand.findAndCountAll({
      offset,
      limit,
      order: [['id', 'ASC']]
    });

    res.json({
      total: count,
      page,
      totalPages: Math.ceil(count / limit),
      data: rows
    });
  } catch (err) {
    next(err);
  }
});

// =============================
// CREATE CATEGORY
// =============================
router.post('/categories', auth('admin'), async (req, res, next) => {
  try {
    const { name } = req.body;

    if (!name) return res.status(400).json({ error: "Category name is required" });

    const existing = await Category.findOne({ where: { name } });
    if (existing) {
      return res.status(400).json({ error: "Category name already exists" });
    }

    const c = await Category.create({ name });
    res.json(c);
  } catch (err) {
    next(err);
  }
});

// GET CATEGORIES WITH PAGINATION
router.get('/categories', auth('admin'), async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const { count, rows } = await Category.findAndCountAll({
      offset,
      limit,
      order: [['id', 'ASC']]
    });

    res.json({
      total: count,
      page,
      totalPages: Math.ceil(count / limit),
      data: rows
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
