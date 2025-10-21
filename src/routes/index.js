const express = require('express');
const router = express.Router();

const auth = require('./auth');
const admin = require('./admin');
const customer = require('./customer');
const product = require('./product');
const store = require('./store');
const order = require('./order');

router.use('/auth', auth);
router.use('/admin', admin);
router.use('/customer', customer);
router.use('/products', product);
router.use('/stores', store);
router.use('/orders', order);

module.exports = router;
