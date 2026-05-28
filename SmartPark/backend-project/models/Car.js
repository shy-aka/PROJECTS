const mongoose = require('mongoose');

const CarSchema = new mongoose.Schema({
  PlateNumber: { type: String, required: true, unique: true },
  CarType: { type: String, required: true },
  CarSize: { type: String, required: true },
  DriverName: { type: String, required: true },
  PhoneNumber: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Car', CarSchema);
