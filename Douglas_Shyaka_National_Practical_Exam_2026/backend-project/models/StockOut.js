const mongoose = require('mongoose');

const stockOutSchema = new mongoose.Schema({
  sparePartId: { type: mongoose.Schema.Types.ObjectId, ref: 'SparePart', required: true },
  stockOutQuantity: { type: Number, required: true },
  stockOutUnitPrice: { type: Number, required: true },
  stockOutTotalPrice: { type: Number, required: true },
  stockOutDate: { type: Date, required: true, default: Date.now },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('StockOut', stockOutSchema);
