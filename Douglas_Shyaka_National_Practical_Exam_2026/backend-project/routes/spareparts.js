const express = require('express');
const SparePart = require('../models/SparePart');
const auth = require('../middleware/auth');
const router = express.Router();

router.post('/', auth, async (req, res) => {
  try {
    const { name, category, quantity, unitPrice, totalPrice } = req.body;
    const sparePart = new SparePart({ name, category, quantity, unitPrice, totalPrice });
    await sparePart.save();
    res.status(201).json(sparePart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const spareParts = await SparePart.find().sort({ createdAt: -1 });
    res.json(spareParts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:id', auth, async (req, res) => {
  try {
    const sparePart = await SparePart.findById(req.params.id);
    if (!sparePart) return res.status(404).json({ message: 'Not found' });
    res.json(sparePart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const sparePart = await SparePart.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!sparePart) return res.status(404).json({ message: 'Not found' });
    res.json(sparePart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    const sparePart = await SparePart.findByIdAndDelete(req.params.id);
    if (!sparePart) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Spare part deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
