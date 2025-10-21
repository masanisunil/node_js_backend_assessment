const express = require('express');
const router = express.Router();
const { Op } = require('sequelize');
const auth = require('../middleware/auth');
const { Product, Brand, Category } = require('../models');

// CREATE PRODUCT (ADMIN ONLY)
router.post('/', auth('admin'), async (req, res, next) => {
  try {
    const { name, sku, description, price, brandId, categoryIds, status } = req.body;

    const brand = await Brand.findByPk(brandId);
    if (!brand) return res.status(400).json({ error: 'Invalid brandId. Brand not found.' });

    if (!Array.isArray(categoryIds) || categoryIds.length === 0)
      return res.status(400).json({ error: 'At least one categoryId is required.' });

    const validCategories = await Category.findAll({ where: { id: categoryIds } });
    if (validCategories.length !== categoryIds.length)
      return res.status(400).json({ error: 'One or more categoryIds are invalid.' });

    const product = await Product.create({
      name,
      sku,
      description,
      price,
      brandId,
      status: status || 'ACTIVE',
    });

    await product.setCategories(validCategories);
    res.status(201).json({ message: 'Product created successfully', product });
  } catch (err) {
    next(err);
  }
});

// PUBLIC PRODUCT LISTING (PAGINATION + SEARCH + FILTER)
router.get('/', async (req, res, next) => {
  try {
    const { search, category, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    const where = {};
    if (search) where.name = { [Op.like]: `%${search}%` };

    const include = [
      { model: Brand, attributes: ['id', 'name'] },
      {
        model: Category,
        attributes: ['id', 'name'],
        through: { attributes: [] },
      },
    ];

    if (category) include[1].where = { id: category };

    const { count, rows } = await Product.findAndCountAll({
      where,
      include,
      offset: parseInt(offset),
      limit: parseInt(limit),
      distinct: true,
      order: [['createdAt', 'DESC']],
    });

    res.json({
      total: count,
      page: parseInt(page),
      totalPages: Math.ceil(count / limit),
      data: rows,
    });
  } catch (err) {
    next(err);
  }
});

// GET PRODUCT BY ID
router.get('/:id', async (req, res, next) => {
  try {
    const p = await Product.findByPk(req.params.id, {
      include: [Brand, Category],
    });
    if (!p) return res.status(404).json({ error: 'Product not found' });
    res.json(p);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
