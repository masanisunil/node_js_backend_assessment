const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { Customer, CartItem, Product } = require('../models');

// profile
router.get('/profile', auth('customer'), async (req,res,next)=>{
  try{
    const c = await Customer.findByPk(req.user.id, { attributes: { exclude: ['password'] }});
    res.json(c);
  }catch(err){ next(err); }
});

// update address
router.put('/address', auth('customer'), async (req,res,next)=>{
  try{
    const { address, lat, lng } = req.body;
    await Customer.update({ address, lat, lng }, { where: { id: req.user.id }});
    res.json({ ok: true });
  }catch(err){ next(err); }
});

// cart CRUD
router.post('/cart', auth('customer'), async (req,res,next)=>{
  try{
    const { productId, quantity } = req.body;
    const p = await Product.findByPk(productId);
    if(!p) return res.status(400).json({error:'invalid product'});
    const price_snapshot = p.price;
    const item = await CartItem.create({ customerId: req.user.id, productId, quantity, price_snapshot });
    res.json(item);
  }catch(err){ next(err); }
});

router.get('/cart', auth('customer'), async (req,res,next)=>{
  try{
    const items = await CartItem.findAll({ where: { customerId: req.user.id }, include: Product });
    res.json(items);
  }catch(err){ next(err); }
});

router.delete('/cart/:id', auth('customer'), async (req,res,next)=>{
  try{
    await CartItem.destroy({ where: { id: req.params.id, customerId: req.user.id }});
    res.json({ ok:true });
  }catch(err){ next(err); }
});

module.exports = router;
