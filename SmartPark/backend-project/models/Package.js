const mongoose = require('mongoose');

const PackageSchema = new mongoose.Schema({
  PackageNumber: { type: String, required: true, unique: true },
  PackageName: { type: String, required: true },
  PackageDescription: { type: String, required: true },
  PackagePrice: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Package', PackageSchema);
