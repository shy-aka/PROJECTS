const express = require('express');
const Car = require('../models/Car');
const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const car = new Car(req.body);
    await car.save();
    res.status(201).json(car);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const cars = await Car.find().sort({ createdAt: 1 });
    res.json(cars);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:plateNumber', async (req, res) => {
  try {
    const car = await Car.findOne({ PlateNumber: req.params.plateNumber });
    if (!car) return res.status(404).json({ message: 'Car not found' });
    res.json(car);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
