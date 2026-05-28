const express = require('express');
const StockIn = require('../models/StockIn');
const SparePart = require('../models/SparePart');
const auth = require('../middleware/auth');
const router = express.Router();

router.post('/', auth, async (req, res) => {
  try {
    const { sparePartId, stockInQuantity, stockInDate } = req.body;
    const sparePart = await SparePart.findById(sparePartId);
    if (!sparePart) return res.status(404).json({ message: 'Spare part not found' });
    sparePart.quantity += Number(stockInQuantity);
    await sparePart.save();
    const stockIn = new StockIn({ sparePartId, stockInQuantity, stockInDate });
    await stockIn.save();
    res.status(201).json(stockIn);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const stockIns = await StockIn.find().populate('sparePartId').sort({ createdAt: -1 });
    res.json(stockIns);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
