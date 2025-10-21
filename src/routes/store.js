const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { Store, sequelize } = require('../models');

// create store
router.post('/', auth('admin'), async (req,res,next)=>{
  try{
    const s = await Store.create(req.body);
    res.json(s);
  }catch(err){ next(err); }
});

// get all
router.get('/', async (req,res,next)=>{
  try{
    const list = await Store.findAll();
    res.json(list);
  }catch(err){ next(err); }
});

// get nearby stores within 5 km using Haversine formula
router.post('/nearby', async (req,res,next)=>{
  try{
    const { lat, lng } = req.body;
    if(!lat||!lng) return res.status(400).json({error:'lat/lng required'});
    const haversine = `(6371 * acos(cos(radians(${lat})) * cos(radians(lat)) * cos(radians(lng) - radians(${lng})) + sin(radians(${lat})) * sin(radians(lat))))`;
    const q = await sequelize.query(
      "SELECT *, " + haversine + " AS distance_km FROM Stores HAVING distance_km <= 5 ORDER BY distance_km ASC",
      { model: Store, mapToModel: true }
    );
    res.json(q);
  }catch(err){ next(err); }
});

module.exports = router;
