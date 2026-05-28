const express = require('express');
const Car = require('../models/Car');
const Package = require('../models/Package');
const ServicePackage = require('../models/ServicePackage');
const Payment = require('../models/Payment');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const [cars, packages, servicePackages, payments] = await Promise.all([
      Car.countDocuments(),
      Package.countDocuments(),
      ServicePackage.countDocuments(),
      Payment.countDocuments()
    ]);
    res.json({ cars, packages, servicePackages, payments });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
