const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
  type: { 
    type: String, 
    required: true // e.g., 'High Rainfall', 'Cloudburst Warning'
  },
  level: { 
    type: String, 
    enum: ['Safe', 'Warning', 'Danger', 'Critical'],
    required: true
  },
  description: { type: String, required: true },
  locationId: { type: mongoose.Schema.Types.ObjectId, ref: 'Location', required: true },
  isActive: { type: Boolean, default: true },
  generatedBy: { type: String, enum: ['System', 'Admin', 'Weather Officer'], default: 'System' }
}, { timestamps: true });

module.exports = mongoose.model('Alert', alertSchema);
