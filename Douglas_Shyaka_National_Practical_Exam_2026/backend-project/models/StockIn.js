const mongoose = require('mongoose');

const stockInSchema = new mongoose.Schema({
  sparePartId: { type: mongoose.Schema.Types.ObjectId, ref: 'SparePart', required: true },
  stockInQuantity: { type: Number, required: true },
  stockInDate: { type: Date, required: true, default: Date.now },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('StockIn', stockInSchema);
