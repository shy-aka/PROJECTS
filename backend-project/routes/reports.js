const express = require('express');
const Payment = require('../models/Payment');
const ServicePackage = require('../models/ServicePackage');
const Car = require('../models/Car');
const Package = require('../models/Package');
const router = express.Router();

router.get('/daily', async (req, res) => {
  try {
    const { date } = req.query;
    const queryDate = date ? new Date(date) : new Date();
    const startOfDay = new Date(Date.UTC(
      queryDate.getFullYear(), queryDate.getMonth(), queryDate.getDate(),
      0, 0, 0, 0
    ));
    const endOfDay = new Date(Date.UTC(
      queryDate.getFullYear(), queryDate.getMonth(), queryDate.getDate(),
      23, 59, 59, 999
    ));

    const records = [];
    const seenRecordNumbers = new Set();

    // 1. Services performed on this date
    const serviceRecords = await ServicePackage.find({
      ServiceDate: { $gte: startOfDay, $lte: endOfDay }
    }).sort({ createdAt: 1 });

    for (const record of serviceRecords) {
      seenRecordNumbers.add(record.RecordNumber);
      const car = await Car.findOne({ PlateNumber: record.PlateNumber });
      const pkg = await Package.findOne({ PackageNumber: record.PackageNumber });
      const payment = await Payment.findOne({
        RecordNumber: record.RecordNumber,
        PaymentDate: { $gte: startOfDay, $lte: endOfDay }
      });
      records.push({
        PlateNumber: car ? car.PlateNumber : record.PlateNumber,
        PackageName: pkg ? pkg.PackageName : 'N/A',
        PackageDescription: pkg ? pkg.PackageDescription : 'N/A',
        AmountPaid: payment ? payment.AmountPaid : 0,
        PaymentDate: payment ? payment.PaymentDate : null,
        ServiceDate: record.ServiceDate
      });
    }

    // 2. Payments received on this date for services done on other dates
    const payments = await Payment.find({
      PaymentDate: { $gte: startOfDay, $lte: endOfDay },
      RecordNumber: { $nin: [...seenRecordNumbers] }
    }).sort({ createdAt: 1 });

    for (const payment of payments) {
      const serviceRecord = await ServicePackage.findOne({ RecordNumber: payment.RecordNumber });
      if (serviceRecord) {
        const car = await Car.findOne({ PlateNumber: serviceRecord.PlateNumber });
        const pkg = await Package.findOne({ PackageNumber: serviceRecord.PackageNumber });
        records.push({
          PlateNumber: car ? car.PlateNumber : serviceRecord.PlateNumber,
          PackageName: pkg ? pkg.PackageName : 'N/A',
          PackageDescription: pkg ? pkg.PackageDescription : 'N/A',
          AmountPaid: payment.AmountPaid,
          PaymentDate: payment.PaymentDate,
          ServiceDate: serviceRecord.ServiceDate
        });
      }
    }

    res.json(records);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/bill/:recordNumber', async (req, res) => {
  try {
    const serviceRecord = await ServicePackage.findOne({ RecordNumber: req.params.recordNumber });
    if (!serviceRecord) return res.status(404).json({ message: 'Service record not found' });

    const car = await Car.findOne({ PlateNumber: serviceRecord.PlateNumber });
    const pkg = await Package.findOne({ PackageNumber: serviceRecord.PackageNumber });
    const payments = await Payment.find({ RecordNumber: req.params.recordNumber });
    const totalPaid = payments.reduce((sum, p) => sum + p.AmountPaid, 0);
    const paymentDate = payments.length > 0 ? payments[payments.length - 1].PaymentDate : null;

    res.json({
      RecordNumber: serviceRecord.RecordNumber,
      ServiceDate: serviceRecord.ServiceDate,
      DriverName: car ? car.DriverName : 'N/A',
      PlateNumber: car ? car.PlateNumber : serviceRecord.PlateNumber,
      CarType: car ? car.CarType : 'N/A',
      CarSize: car ? car.CarSize : 'N/A',
      PackageName: pkg ? pkg.PackageName : 'N/A',
      PackageDescription: pkg ? pkg.PackageDescription : 'N/A',
      PackagePrice: pkg ? pkg.PackagePrice : 0,
      AmountPaid: totalPaid,
      PaymentDate: paymentDate
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
