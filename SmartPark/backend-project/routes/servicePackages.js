const express = require('express');
const ServicePackage = require('../models/ServicePackage');
const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const record = new ServicePackage(req.body);
    await record.save();
    res.status(201).json(record);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const records = await ServicePackage.find().sort({ createdAt: 1 });
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:recordNumber', async (req, res) => {
  try {
    const record = await ServicePackage.findOne({ RecordNumber: req.params.recordNumber });
    if (!record) return res.status(404).json({ message: 'Record not found' });
    res.json(record);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/:recordNumber', async (req, res) => {
  try {
    const record = await ServicePackage.findOneAndUpdate(
      { RecordNumber: req.params.recordNumber },
      req.body,
      { new: true }
    );
    if (!record) return res.status(404).json({ message: 'Record not found' });
    res.json(record);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete('/:recordNumber', async (req, res) => {
  try {
    const record = await ServicePackage.findOneAndDelete({ RecordNumber: req.params.recordNumber });
    if (!record) return res.status(404).json({ message: 'Record not found' });
    res.json({ message: 'Record deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
