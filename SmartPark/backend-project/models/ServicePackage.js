const mongoose = require('mongoose');

const ServicePackageSchema = new mongoose.Schema({
  RecordNumber: { type: String, required: true, unique: true },
  ServiceDate: { type: Date, required: true, default: Date.now },
  PlateNumber: { type: String, required: true },
  PackageNumber: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('ServicePackage', ServicePackageSchema);
