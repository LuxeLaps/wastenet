const mongoose = require('mongoose');

const WasteSchema = new mongoose.Schema({
  itemType: {
    type: String,
    required: true,
  },
  weight: {
    type: Number,
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
  binId: {
    type: String,
    required: true,
  },
  mockTransactionHash: {
    type: String,
    required: true,
  },
});

module.exports = mongoose.model('Waste', WasteSchema);
