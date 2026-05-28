const express = require('express');
const StockOut = require('../models/StockOut');
const SparePart = require('../models/SparePart');
const auth = require('../middleware/auth');
const router = express.Router();

router.post('/', auth, async (req, res) => {
  try {
    const { sparePartId, stockOutQuantity, stockOutUnitPrice, stockOutTotalPrice, stockOutDate } = req.body;
    const sparePart = await SparePart.findById(sparePartId);
    if (!sparePart) return res.status(404).json({ message: 'Spare part not found' });
    if (sparePart.quantity < Number(stockOutQuantity)) {
      return res.status(400).json({ message: 'Insufficient stock' });
    }
    sparePart.quantity -= Number(stockOutQuantity);
    await sparePart.save();
    const stockOut = new StockOut({ sparePartId, stockOutQuantity, stockOutUnitPrice, stockOutTotalPrice, stockOutDate });
    await stockOut.save();
    res.status(201).json(stockOut);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const stockOuts = await StockOut.find().populate('sparePartId').sort({ createdAt: -1 });
    res.json(stockOuts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:id', auth, async (req, res) => {
  try {
    const stockOut = await StockOut.findById(req.params.id).populate('sparePartId');
    if (!stockOut) return res.status(404).json({ message: 'Not found' });
    res.json(stockOut);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const { sparePartId, stockOutQuantity, stockOutUnitPrice, stockOutTotalPrice, stockOutDate } = req.body;
    const oldStockOut = await StockOut.findById(req.params.id);
    if (!oldStockOut) return res.status(404).json({ message: 'Not found' });
    const sparePart = await SparePart.findById(sparePartId || oldStockOut.sparePartId);
    if (!sparePart) return res.status(404).json({ message: 'Spare part not found' });
    sparePart.quantity += Number(oldStockOut.stockOutQuantity);
    if (sparePart.quantity < Number(stockOutQuantity)) {
      return res.status(400).json({ message: 'Insufficient stock' });
    }
    sparePart.quantity -= Number(stockOutQuantity);
    await sparePart.save();
    const stockOut = await StockOut.findByIdAndUpdate(
      req.params.id,
      { sparePartId, stockOutQuantity, stockOutUnitPrice, stockOutTotalPrice, stockOutDate },
      { new: true }
    );
    res.json(stockOut);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    const stockOut = await StockOut.findById(req.params.id);
    if (!stockOut) return res.status(404).json({ message: 'Not found' });
    const sparePart = await SparePart.findById(stockOut.sparePartId);
    if (sparePart) {
      sparePart.quantity += Number(stockOut.stockOutQuantity);
      await sparePart.save();
    }
    await StockOut.findByIdAndDelete(req.params.id);
    res.json({ message: 'Stock out record deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/report/daily', auth, async (req, res) => {
  try {
    const { date } = req.query;
    const queryDate = date ? new Date(date) : new Date();
    const startOfDay = new Date(queryDate.setHours(0, 0, 0, 0));
    const endOfDay = new Date(queryDate.setHours(23, 59, 59, 999));
    const stockOuts = await StockOut.find({
      stockOutDate: { $gte: startOfDay, $lte: endOfDay }
    }).populate('sparePartId').sort({ createdAt: -1 });
    res.json(stockOuts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
