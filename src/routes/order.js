const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Razorpay = require('razorpay');
const crypto = require('crypto');
const { CartItem, Order, OrderItem, Product } = require('../models');

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

// create order from cart
router.post('/create', auth('customer'), async (req,res,next)=>{
  try{
    const items = await CartItem.findAll({ where: { customerId: req.user.id }});
    if(!items.length) return res.status(400).json({error:'cart empty'});
    let total = 0;
    for(const it of items){
      total += it.quantity * it.price_snapshot;
    }
    const order = await Order.create({ customerId: req.user.id, total, status: 'PAYMENT_PENDING' });
    // create order items
    for(const it of items){
      const p = await Product.findByPk(it.productId);
      await OrderItem.create({ orderId: order.id, productId: p.id, quantity: it.quantity, price_snapshot: it.price_snapshot, productName: p.name });
    }
    // create razorpay order
    const rOrder = await razorpay.orders.create({ amount: Math.round(total*100), currency: 'INR', receipt: String(order.id) });
    order.razorpay_order_id = rOrder.id;
    await order.save();
    res.json({ order, razorpay: rOrder });
  }catch(err){ next(err); }
});

// webhook endpoint - verify signature
router.post('/webhook', express.raw({type: 'application/json'}), (req,res)=>{
  const secret = process.env.RAZORPAY_KEY_SECRET || '';
  const signature = req.headers['x-razorpay-signature'];
  const expected = crypto.createHmac('sha256', secret).update(req.body).digest('hex');
  if(signature === expected){
    // process event (payment.captured etc.)
    return res.status(200).send('ok');
  }else{
    return res.status(400).send('invalid signature');
  }
});

module.exports = router;
